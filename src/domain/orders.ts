/**
 * Poslovna logika Pošiljka — čiste funkcije bez DOM-a i baze, pokrivene testovima.
 * React UI (src/app) samo prikazuje ono što ovde izračunamo.
 */

export type Status = 'nova' | 'poslato' | 'preuzeto' | 'vraceno' | 'otkazano';
export const STATUSES: Status[] = ['nova', 'poslato', 'preuzeto', 'vraceno', 'otkazano'];

export interface Order {
  id: string;
  created_at?: string | null;
  kupac: string;
  tel?: string | null;
  adresa?: string | null;
  grad?: string | null;
  postanski?: string | null;
  artikal: string;
  iznos: number;            // RSD, ceo broj
  kurir?: string | null;
  status: Status;
  cod_paid?: boolean | null;
  tracking?: string | null;
  napomena?: string | null;
}

export type Period = 'sve' | '30' | 'mesec';

/** Broj telefona u kanonski oblik da se 064/123-4567, +381641234567 i 0641234567 prepoznaju kao isti kupac. */
export function normalizePhone(tel?: string | null): string {
  if (!tel) return '';
  let d = tel.replace(/\D/g, '');
  if (d.startsWith('00381')) d = d.slice(5);
  else if (d.startsWith('381')) d = d.slice(3);
  if (d.startsWith('0')) d = d.slice(1);
  return d;
}

/** Stabilni brojevi porudžbina #PO-10001… po redosledu kreiranja. */
export function orderNumbers(orders: Order[]): Record<string, string> {
  const sorted = [...orders].sort((a, b) => (a.created_at || '').localeCompare(b.created_at || '') || a.id.localeCompare(b.id));
  const out: Record<string, string> = {};
  sorted.forEach((o, i) => { out[o.id] = `#PO-${10001 + i}`; });
  return out;
}

export function inPeriod(o: Order, period: Period, now = new Date()): boolean {
  if (period === 'sve') return true;
  if (!o.created_at) return false;
  const d = new Date(o.created_at);
  if (period === '30') return now.getTime() - d.getTime() <= 30 * 864e5 && d <= now;
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
}

export function countByStatus(orders: Order[]) {
  const c: Record<Status | 'sve', number> = { sve: orders.length, nova: 0, poslato: 0, preuzeto: 0, vraceno: 0, otkazano: 0 };
  for (const o of orders) c[o.status] = (c[o.status] || 0) + 1;
  return c;
}

export type SortKey = 'new' | 'old' | 'amount' | 'name';
export function filterAndSort(orders: Order[], opts: { status?: Status | 'sve'; search?: string; sort?: SortKey }): Order[] {
  const s = (opts.search || '').trim().toLowerCase();
  const sDigits = normalizePhone(s);
  const list = orders.filter(o => {
    if (opts.status && opts.status !== 'sve' && o.status !== opts.status) return false;
    if (!s) return true;
    return (o.kupac || '').toLowerCase().includes(s)
      || (o.tel || '').toLowerCase().includes(s)
      || (sDigits.length >= 4 && normalizePhone(o.tel).includes(sDigits));
  });
  const sort = opts.sort || 'new';
  return list.sort((a, b) => {
    if (sort === 'amount') return (b.iznos || 0) - (a.iznos || 0);
    if (sort === 'name') return (a.kupac || '').localeCompare(b.kupac || '', 'sr');
    if (sort === 'old') return (a.created_at || '').localeCompare(b.created_at || '');
    return (b.created_at || '').localeCompare(a.created_at || '');
  });
}

/** Stanje novca od pouzeća za jednu porudžbinu. */
export type CodState = 'n/a' | 'due' | 'paid';
export function codState(o: Order): CodState {
  if (o.status !== 'preuzeto') return 'n/a';
  return o.cod_paid ? 'paid' : 'due';
}

export interface CourierBalance {
  courier: string;
  due: number; paid: number;      // RSD
  dueCount: number; paidCount: number;
  dueOrderIds: string[];
}

/**
 * Usaglašavanje pouzeća po kuriru: koliko novca je kurir naplatio od kupaca,
 * a još nije uplatio prodavcu. Računa se samo za preuzete pošiljke.
 */
export function codByCourier(orders: Order[]): CourierBalance[] {
  const g = new Map<string, CourierBalance>();
  for (const o of orders) {
    if (o.status !== 'preuzeto') continue;
    const k = o.kurir || '—';
    const b = g.get(k) || { courier: k, due: 0, paid: 0, dueCount: 0, paidCount: 0, dueOrderIds: [] };
    if (o.cod_paid) { b.paid += o.iznos; b.paidCount++; }
    else { b.due += o.iznos; b.dueCount++; b.dueOrderIds.push(o.id); }
    g.set(k, b);
  }
  return [...g.values()].sort((a, b) => b.due - a.due || a.courier.localeCompare(b.courier));
}

export interface CustomerStats {
  key: string; name: string; tel: string;
  orders: number; returns: number; delivered: number; spent: number;
  risk: 'ok' | 'watch' | 'high';
  riskReason: string;
}

/**
 * Mušterije i rizik odbijanja pošiljke. Pravilo je namerno jednostavno i objašnjivo:
 *  - high: 2+ vraćene pošiljke, ili 1 vraćena a nijedna preuzeta
 *  - watch: 1 vraćena uz bar jednu preuzetu
 */
export function customerStats(orders: Order[]): CustomerStats[] {
  const g = new Map<string, CustomerStats>();
  for (const o of orders) {
    const key = normalizePhone(o.tel) || (o.kupac || '').trim().toLowerCase();
    if (!key) continue;
    const c = g.get(key) || { key, name: o.kupac, tel: o.tel || '', orders: 0, returns: 0, delivered: 0, spent: 0, risk: 'ok', riskReason: '' };
    c.orders++;
    if (o.status === 'vraceno') c.returns++;
    if (o.status === 'preuzeto') { c.delivered++; c.spent += o.iznos; }
    if (o.kupac) c.name = o.kupac;
    g.set(key, c);
  }
  for (const c of g.values()) {
    if (c.returns >= 2 || (c.returns === 1 && c.delivered === 0)) {
      c.risk = 'high';
      c.riskReason = `${c.returns} vraćen${c.returns === 1 ? 'a' : 'e'}, ${c.delivered} preuzet${c.delivered === 1 ? 'a' : 'ih'} — traži avans`;
    } else if (c.returns === 1) {
      c.risk = 'watch';
      c.riskReason = `1 vraćena od ${c.orders} porudžbina`;
    }
  }
  const rank = { high: 2, watch: 1, ok: 0 };
  return [...g.values()].sort((a, b) => rank[b.risk] - rank[a.risk] || b.returns - a.returns || b.orders - a.orders);
}

/** Broj ranijih vraćanja za isti telefon (bez trenutne porudžbine). */
export function previousReturns(orders: Order[], tel: string | null | undefined, excludeId?: string): number {
  const n = normalizePhone(tel);
  if (!n) return 0;
  return orders.filter(o => o.id !== excludeId && o.status === 'vraceno' && normalizePhone(o.tel) === n).length;
}

export function analytics(orders: Order[]) {
  const c = countByStatus(orders);
  let revenue = 0, collected = 0;
  for (const o of orders) if (o.status === 'preuzeto') { revenue += o.iznos; if (o.cod_paid) collected += o.iznos; }
  const resolved = c.preuzeto + c.vraceno;
  return {
    total: orders.length,
    counts: c,
    successRate: resolved ? Math.round((c.preuzeto / resolved) * 100) : 0,
    returnRate: resolved ? Math.round((c.vraceno / resolved) * 100) : 0,
    averageOrderValue: c.preuzeto ? Math.round(revenue / c.preuzeto) : 0,
    revenue, collected,
    inProgress: c.nova + c.poslato
  };
}

/** Pri promeni statusa: ako pošiljka više nije preuzeta, pouzeće ne može biti "isplaćeno". */
export function statusPatch(next: Status): Partial<Order> {
  return next === 'preuzeto' ? { status: next } : { status: next, cod_paid: false };
}

export function validateOrder(o: Partial<Order>): string[] {
  const errs: string[] = [];
  if (!o.kupac?.trim()) errs.push('kupac');
  if (!o.artikal?.trim()) errs.push('artikal');
  if (!Number.isInteger(o.iznos) || (o.iznos as number) <= 0) errs.push('iznos');
  if (o.tel && normalizePhone(o.tel).length < 8) errs.push('tel');
  if (o.status && !STATUSES.includes(o.status)) errs.push('status');
  return errs;
}

export function toCsv(orders: Order[], numbers: Record<string, string>): string {
  const esc = (v: unknown) => { const s = String(v ?? ''); return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  const head = ['Br.', 'Datum', 'Kupac', 'Telefon', 'Adresa', 'Grad', 'Poštanski', 'Artikal', 'Iznos (RSD)', 'Kurir', 'Status', 'Pouzeće', 'Tracking'];
  const rows = orders.map(o => [numbers[o.id] || '', (o.created_at || '').slice(0, 10), o.kupac, o.tel, o.adresa, o.grad, o.postanski, o.artikal, o.iznos, o.kurir, o.status,
    codState(o) === 'paid' ? 'isplaćeno' : codState(o) === 'due' ? 'duguje' : '', o.tracking]);
  return '﻿' + [head, ...rows].map(r => r.map(esc).join(';')).join('\n');
}
