import { describe, it, expect } from 'vitest';
import {
  normalizePhone, orderNumbers, inPeriod, codByCourier, customerStats, previousReturns,
  analytics, statusPatch, validateOrder, filterAndSort, toCsv, codState, type Order
} from '../src/domain/orders';

let n = 0;
const o = (p: Partial<Order>): Order => ({ id: `o${++n}`, kupac: 'Kupac', artikal: 'Artikal', iznos: 1000, status: 'nova', created_at: `2026-11-${String(n).padStart(2, '0')}T10:00:00Z`, ...p });

describe('telefoni', () => {
  it('prepoznaje isti broj u različitim formatima', () => {
    const forms = ['064/123-4567', '+381 64 123 4567', '00381641234567', '0641234567'];
    expect(new Set(forms.map(normalizePhone))).toEqual(new Set(['641234567']));
  });
});

describe('usaglašavanje pouzeća po kuriru', () => {
  const orders = [
    o({ kurir: 'BEX', status: 'preuzeto', iznos: 2000, cod_paid: false }),
    o({ kurir: 'BEX', status: 'preuzeto', iznos: 3000, cod_paid: true }),
    o({ kurir: 'D Express', status: 'preuzeto', iznos: 5000, cod_paid: false }),
    o({ kurir: 'BEX', status: 'poslato', iznos: 9999 }),     // još nije preuzeto → ne ulazi
    o({ kurir: 'BEX', status: 'vraceno', iznos: 9999 })      // vraćeno → nema novca
  ];
  const r = codByCourier(orders);
  it('računa samo preuzete pošiljke i razdvaja duguje/isplaćeno', () => {
    const bex = r.find(x => x.courier === 'BEX')!;
    expect(bex).toMatchObject({ due: 2000, paid: 3000, dueCount: 1, paidCount: 1 });
    expect(bex.dueOrderIds).toEqual([orders[0].id]);
  });
  it('kurir koji najviše duguje je prvi', () => {
    expect(r.map(x => x.courier)).toEqual(['D Express', 'BEX']);
  });
  it('zbir duga + isplaćenog = zbir svih preuzetih', () => {
    const total = r.reduce((a, x) => a + x.due + x.paid, 0);
    expect(total).toBe(orders.filter(x => x.status === 'preuzeto').reduce((a, x) => a + x.iznos, 0));
  });
  it('stanje pouzeća po porudžbini', () => {
    expect(orders.map(codState)).toEqual(['due', 'paid', 'due', 'n/a', 'n/a']);
  });
});

describe('rizik mušterija', () => {
  it('2 vraćanja = visok rizik, i kad je broj drugačije napisan', () => {
    const list = [
      o({ kupac: 'Pera', tel: '0641112222', status: 'vraceno' }),
      o({ kupac: 'Pera P.', tel: '+381 64 111 2222', status: 'vraceno' }),
      o({ kupac: 'Mika', tel: '0653334444', status: 'preuzeto' })
    ];
    const s = customerStats(list);
    expect(s[0]).toMatchObject({ name: 'Pera P.', returns: 2, risk: 'high' });
    expect(s[1].risk).toBe('ok');
  });
  it('1 vraćena bez ijedne preuzete = visok; uz preuzete = praćenje', () => {
    expect(customerStats([o({ tel: '0601', status: 'vraceno' })])[0].risk).toBe('high');
    expect(customerStats([o({ tel: '0611111111', status: 'vraceno' }), o({ tel: '0611111111', status: 'preuzeto' })])[0].risk).toBe('watch');
  });
  it('prethodna vraćanja ne broje trenutnu porudžbinu', () => {
    const a = o({ tel: '0631234567', status: 'vraceno' });
    expect(previousReturns([a], '063 123 4567', a.id)).toBe(0);
    expect(previousReturns([a], '063 123 4567')).toBe(1);
  });
});

describe('ostalo', () => {
  it('brojevi porudžbina su stabilni po datumu', () => {
    const a = o({ created_at: '2026-01-02T00:00:00Z' }), b = o({ created_at: '2026-01-01T00:00:00Z' });
    expect(orderNumbers([a, b])).toEqual({ [b.id]: '#PO-10001', [a.id]: '#PO-10002' });
  });
  it('period "30" ne uključuje porudžbine iz budućnosti ni starije od 30 dana', () => {
    const now = new Date('2026-11-20T12:00:00Z');
    expect(inPeriod(o({ created_at: '2026-11-01T00:00:00Z' }), '30', now)).toBe(true);
    expect(inPeriod(o({ created_at: '2026-10-01T00:00:00Z' }), '30', now)).toBe(false);
    expect(inPeriod(o({ created_at: null }), 'mesec', now)).toBe(false);
  });
  it('analitika: uspešnost se računa samo od završenih (preuzeto + vraćeno)', () => {
    const a = analytics([o({ status: 'preuzeto', iznos: 3000, cod_paid: true }), o({ status: 'preuzeto', iznos: 1000 }), o({ status: 'vraceno' }), o({ status: 'nova' })]);
    expect(a).toMatchObject({ successRate: 67, returnRate: 33, revenue: 4000, collected: 3000, averageOrderValue: 2000, inProgress: 1 });
  });
  it('promena statusa sa "preuzeto" poništava isplatu pouzeća', () => {
    expect(statusPatch('vraceno')).toEqual({ status: 'vraceno', cod_paid: false });
    expect(statusPatch('preuzeto')).toEqual({ status: 'preuzeto' });
  });
  it('validacija porudžbine', () => {
    expect(validateOrder({ kupac: '', artikal: 'x', iznos: 0 })).toEqual(['kupac', 'iznos']);
    expect(validateOrder({ kupac: 'A', artikal: 'x', iznos: 100, tel: '064' })).toEqual(['tel']);
  });
  it('pretraga po telefonu radi bez obzira na format', () => {
    const a = o({ kupac: 'Ana', tel: '064 555 1234' });
    expect(filterAndSort([a, o({ kupac: 'Bob' })], { search: '0645551234' })).toEqual([a]);
  });
  it('CSV za Excel (BOM, ;)', () => {
    const a = o({ kupac: 'Ana; Petrović', status: 'preuzeto', cod_paid: false });
    const csv = toCsv([a], { [a.id]: '#PO-10001' });
    expect(csv.startsWith('﻿')).toBe(true);
    expect(csv).toContain('"Ana; Petrović"');
    expect(csv).toContain('duguje');
  });
});
