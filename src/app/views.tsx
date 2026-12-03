import { useMemo } from 'react';
import * as D from '../domain/orders';
import type { Order, SortKey, Status } from '../domain/orders';
import { Badge, BarChart, Donut, Empty, Icon, Legend, LineChart, STATUS_COLOR, fmt, rsd, shortDate, useT, type Segment } from './shared';

type Common = { all: Order[]; list: Order[]; ordNo: Record<string, string>; onDemo: () => void };

function Kpi({ icon, color, label, value, unit, foot }: { icon: string; color: string; label: string; value: React.ReactNode; unit?: string; foot: React.ReactNode }) {
  return (
    <div className="kpi">
      <div className="khead"><span className={`kico ${color}`}><Icon name={icon} /></span><span className="kl">{label}</span></div>
      <div className="kv">{value}{unit && <> <span className="ku">{unit}</span></>}</div>
      <div className="ktr">{foot}</div>
    </div>
  );
}
const Trend = ({ v, invert }: { v: number; invert?: boolean }) =>
  <span className={`trend ${(invert ? v <= 0 : v >= 0) ? 'up' : 'down'}`}>{v >= 0 ? '↑' : '↓'} {Math.abs(v)}%</span>;

function segments(c: Record<Status | 'sve', number>, order: Status[], label: (s: Status) => string): Segment[] {
  return order.map(s => ({ label: label(s), val: c[s], color: STATUS_COLOR[s] }));
}

/* ---------- Početna ---------- */
export function Dashboard({ all, list, ordNo, onDemo, onOpen }: Common & { onOpen: (id: string) => void }) {
  const { t, locale } = useT();
  const series = useMemo(() => {
    const now = new Date();
    const arr = Array.from({ length: 30 }, (_, k) => {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (29 - k));
      return { key: d.toDateString(), n: 0, label: `${d.getDate()}.${d.getMonth() + 1}.` };
    });
    const idx = new Map(arr.map((a, i) => [a.key, i]));
    for (const o of all) { if (!o.created_at) continue; const i = idx.get(new Date(o.created_at).toDateString()); if (i !== undefined) arr[i].n++; }
    return arr;
  }, [all]);

  if (!all.length) return (
    <div className="dash"><div><div className="panel"><div className="phead"><h3>{t('dash.recent')}</h3></div><Empty text={t('dash.empty')} onDemo={onDemo} /></div></div></div>
  );

  const now = new Date(), td = now.toDateString(), yd = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1).toDateString();
  let todayN = 0, yestN = 0;
  for (const o of all) { if (!o.created_at) continue; const k = new Date(o.created_at).toDateString(); if (k === td) todayN++; else if (k === yd) yestN++; }
  const trToday = yestN ? Math.round(((todayN - yestN) / yestN) * 100) : todayN ? 100 : 0;
  let due = 0, paid = 0, pre = 0, vra = 0;
  for (const o of list) { if (o.status === 'preuzeto') { pre++; if (o.cod_paid) paid += o.iznos; else due += o.iznos; } if (o.status === 'vraceno') vra++; }
  const resolved = pre + vra, rr = resolved ? Math.round((vra / resolved) * 1000) / 10 : 0;
  const c = D.countByStatus(list);
  const segs = segments(c, ['preuzeto', 'poslato', 'nova', 'vraceno', 'otkazano'], s => t(`s.${s}`));
  const recent = [...all].sort((a, b) => (b.created_at || '').localeCompare(a.created_at || '')).slice(0, 6);
  const quick: [string, string, string, React.ReactNode][] = [
    ['blue', 'box', t('dash.newOrders'), c.nova], ['orange', 'cash', t('dash.codToCollect'), rsd(due)],
    ['green', 'check', t('dash.deliveredOrders'), pre], ['red', 'ret', t('dash.returns'), vra]
  ];

  return (
    <>
      <div className="kpis">
        <Kpi icon="box" color="teal" label={t('dash.today')} value={todayN} foot={<><Trend v={trToday} /> {t('dash.vsYesterday')}</>} />
        <Kpi icon="cash" color="orange" label={t('dash.codPending')} value={fmt(due)} unit="RSD" foot={`${pre} ${t('cod.delivered')}`} />
        <Kpi icon="wallet" color="green" label={t('dash.paidPeriod')} value={fmt(paid)} unit="RSD" foot={t('cod.collected')} />
        <Kpi icon="ret" color="red" label={t('dash.returnRate')} value={`${String(rr).replace('.', ',')}%`} foot={`${vra} ${t('an.returnedUnit')} / ${resolved}`} />
      </div>
      <div className="dash">
        <div>
          <div className="panel"><div className="phead"><h3>{t('dash.trend')}</h3></div><LineChart series={series} /></div>
          <div className="panel">
            <div className="phead"><h3>{t('dash.recent')}</h3></div>
            <div className="scroll"><table>
              <thead><tr><th>{t('th.orderno')}</th><th>{t('th.date')}</th><th>{t('th.customer')}</th><th>{t('th.value')}</th><th>{t('th.method')}</th><th>{t('th.status')}</th></tr></thead>
              <tbody>{recent.map(o => (
                <tr key={o.id} onClick={() => onOpen(o.id)}>
                  <td className="ono">{ordNo[o.id]}</td><td className="datecol">{shortDate(o.created_at, locale)}</td><td className="kupac">{o.kupac}</td>
                  <td className="val">{rsd(o.iznos)}</td><td className="art">{t('pay.cod')}</td><td><Badge status={o.status} /></td>
                </tr>
              ))}</tbody>
            </table></div>
          </div>
        </div>
        <div>
          <div className="panel"><div className="phead"><h3>{t('dash.quick')}</h3></div>
            {quick.map(([col, ic, label, v]) => <div className="qrow" key={label}><span className={`qi kico ${col}`}><Icon name={ic} /></span><span className="qt">{label}</span><span className="qv">{v}</span></div>)}
          </div>
          <div className="panel"><div className="phead"><h3>{t('dash.statusDist')}</h3></div>
            <div className="donutwrap"><Donut segs={segs} total={list.length} /><Legend segs={segs} total={list.length} showPct /></div>
          </div>
        </div>
      </div>
    </>
  );
}

/* ---------- Porudžbine ---------- */
export function Orders({ all, list, ordNo, onDemo, onOpen, filter, setFilter, search, setSearch, sort, setSort, onCsv, onLabels, onRemoveDemo }: Common & {
  onOpen: (id: string) => void; filter: Status | 'sve'; setFilter: (f: Status | 'sve') => void;
  search: string; setSearch: (s: string) => void; sort: SortKey; setSort: (s: SortKey) => void;
  onCsv: () => void; onLabels: () => void; onRemoveDemo: () => void;
}) {
  const { t, locale } = useT();
  const rows = D.filterAndSort(list, { status: filter, search, sort });
  const c = D.countByStatus(list);
  const hasDemo = all.some(o => (o.napomena || '').startsWith('[demo]'));

  let due = 0, paid = 0;
  for (const o of list) if (o.status === 'preuzeto') { if (o.cod_paid) paid += o.iznos; else due += o.iznos; }
  const cod = due + paid, pct = cod ? Math.round((paid / cod) * 100) : 0;
  const now = new Date(), lm = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  let tc = 0, lc = 0;
  for (const o of all) {
    if (!o.created_at) continue; const d = new Date(o.created_at);
    if (d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()) tc++;
    else if (d.getFullYear() === lm.getFullYear() && d.getMonth() === lm.getMonth()) lc++;
  }
  const tr = lc ? Math.round(((tc - lc) / lc) * 100) : tc ? 100 : 0;
  const chips: [Status | 'sve', string][] = [['sve', 'f.sve'], ['nova', 's.nova'], ['poslato', 's.poslato'], ['preuzeto', 's.preuzeto'], ['vraceno', 's.vraceno'], ['otkazano', 's.otkazano']];

  return (
    <>
      <div className="kpis">
        <Kpi icon="box" color="teal" label={t('kpi.total')} value={list.length} foot={<><Trend v={tr} /> {t('dash.vsPrev')}</>} />
        <Kpi icon="cash" color="orange" label={t('kpi.cod')} value={fmt(cod)} unit="RSD" foot={`${rsd(due)} ${t('cod.due').toLowerCase()}`} />
        <Kpi icon="wallet" color="green" label={t('kpi.paid')} value={fmt(paid)} unit="RSD" foot={<span className="trend up">{pct}%</span>} />
      </div>
      <div className="toolbar">
        <div className="search"><span className="si"><Icon name="search" size={16} /></span>
          <input type="text" placeholder={t('tb.search')} value={search} onChange={e => setSearch(e.target.value)} /></div>
        <div className="selwrap"><select value={sort} onChange={e => setSort(e.target.value as SortKey)}>
          {(['new', 'old', 'amount', 'name'] as SortKey[]).map(s => <option key={s} value={s}>{t(`sort.${s}`)}</option>)}
        </select></div>
        <button className="btn sm" onClick={onCsv}><Icon name="download" size={15} /> {t('tb.csv')}</button>
        <button className="btn orange sm" onClick={onLabels}><Icon name="printer" size={15} /> {t('tb.labels')}</button>
        {hasDemo && <button className="btn sm" onClick={onRemoveDemo}><Icon name="trash" size={15} /> {t('demo.remove')}</button>}
      </div>
      <div className="filters">
        {chips.map(([k, label]) => <button key={k} className={`chip ${filter === k ? 'on' : ''}`} onClick={() => setFilter(k)}>{t(label)}<span className="cnt">{c[k]}</span></button>)}
      </div>
      <div className="tablecard"><div className="scroll"><table>
        <thead><tr>{['th.orderno', 'th.customer', 'th.city', 'th.value', 'col.pouzece', 'th.courier', 'th.status', 'th.date'].map(k => <th key={k}>{t(k)}</th>)}</tr></thead>
        <tbody>
          {rows.length ? rows.map(o => (
            <tr key={o.id} onClick={() => onOpen(o.id)}>
              <td className="ono">{ordNo[o.id]}</td>
              <td className="kupac">{o.kupac}{D.previousReturns(all, o.tel, o.id) > 0 && <span className="warn" title={t('warn.returned')}>⚠</span>}<div className="subt">{o.tel || ''}</div></td>
              <td className="art">{o.grad || '—'}</td>
              <td className="val">{rsd(o.iznos)}</td>
              <td>{o.status !== 'preuzeto' ? <span className="pill none">—</span> : o.cod_paid
                ? <span className="pill paid"><Icon name="check" size={11} stroke={3.2} /> {t('cod.settled')}</span>
                : <span className="pill due">{t('cod.due')}</span>}</td>
              <td className="art">{o.kurir || ''}</td>
              <td><Badge status={o.status} /></td>
              <td className="datecol">{shortDate(o.created_at, locale)}</td>
            </tr>
          )) : (
            <tr><td colSpan={8}>{all.length === 0 ? <Empty text={t('demo.hint')} onDemo={onDemo} /> : <Empty text={t('orders.empty')} />}</td></tr>
          )}
        </tbody>
      </table></div></div>
    </>
  );
}

/* ---------- Pouzeće ---------- */
export function Cod({ list, onMarkPaid }: { list: Order[]; onMarkPaid: (courier: string) => void }) {
  const { t } = useT();
  const balances = D.codByCourier(list).sort((a, b) => b.due - a.due);
  return (
    <div className="sect">
      <h3>{t('cod.h')}</h3>
      <p className="desc">{t('cod.desc')}</p>
      {!balances.length ? <p className="muted">{t('cod.emptyList')}</p> : balances.map(b => (
        <div className="crow" key={b.courier}>
          <div><div className="cw">{b.courier}</div><div className="meta">{b.dueCount + b.paidCount} {t('cod.delivered')} · {t('cod.collected')} {rsd(b.paid)}</div></div>
          <div style={{ textAlign: 'right' }}>
            {b.due > 0
              ? <><span className="pill due">{t('cod.due')} {rsd(b.due)}</span> <button className="btn sm" onClick={() => onMarkPaid(b.courier)}>{t('cod.markPaid')}</button></>
              : <span className="pill paid">{t('cod.allPaid')}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Mušterije ---------- */
export function Customers({ all }: { all: Order[] }) {
  const { t } = useT();
  const list = D.customerStats(all);
  return (
    <div className="sect">
      <h3>{t('cust.h')}</h3>
      <p className="desc">{t('cust.desc')}</p>
      {!list.length ? <p className="muted">{t('cust.empty')}</p> : list.map(c => (
        <div className="crow" key={c.key}>
          <div>
            <div className="cw">{c.name}
              {c.risk !== 'ok' && <span className="warn" title={c.riskReason} style={{ color: c.risk === 'high' ? 'var(--vra-tx)' : '#f59e0b', fontWeight: 700 }}>
                {' '}⚠ {c.returns}{t('cust.returnedX')}{c.risk === 'high' && ` · ${(c.riskReason.split('—')[1] || '').trim()}`}</span>}
            </div>
            <div className="meta">{c.tel || ''} · {c.orders} {t('cust.orders')}</div>
          </div>
          <div className="amt">{rsd(c.spent)}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Izveštaji ---------- */
const cityOf = (o: Order) => o.grad || (o.adresa ? (String(o.adresa).split(',')[0] || '—').trim() || '—' : '—');

export function Analytics({ all, list, onDemo }: Common) {
  const { t, locale } = useT();
  if (!list.length) return (
    <div className="sect" style={{ textAlign: 'center', padding: '42px 20px' }}>
      <p className="muted" style={{ margin: '0 0 16px' }}>{t('an.emptyHint')}</p>
      <button className="btn brand" style={{ margin: '0 auto' }} onClick={onDemo}>{t('demo.add')}</button>
    </div>
  );
  const A = D.analytics(list), c = A.counts;
  const segs = segments(c, ['nova', 'poslato', 'preuzeto', 'vraceno', 'otkazano'], s => t(`s.${s}`));
  const stats: [string, React.ReactNode, string][] = [
    [t('an.totalOrders'), list.length, ''], [t('an.success'), `${A.successRate}%`, t('an.deliveredReturned').replace('{a}', String(c.preuzeto)).replace('{b}', String(c.vraceno))],
    [t('an.returnRate'), `${A.returnRate}%`, t('an.ofCompleted')], [t('an.aov'), rsd(A.averageOrderValue), t('an.perDelivered')],
    [t('an.revenue'), rsd(A.revenue), ''], [t('an.codCollected'), rsd(A.collected), ''],
    [t('an.inProgress'), A.inProgress, t('an.newPlusSent')], [t('an.cancelled'), c.otkazano, '']
  ];

  const couriers = new Map<string, { uk: number; pre: number; vra: number; napl: number }>();
  const cities = new Map<string, { uk: number; promet: number }>();
  for (const o of list) {
    const k = o.kurir || '—', g = couriers.get(k) || { uk: 0, pre: 0, vra: 0, napl: 0 };
    g.uk++; if (o.status === 'preuzeto') { g.pre++; if (o.cod_paid) g.napl += o.iznos; } if (o.status === 'vraceno') g.vra++;
    couriers.set(k, g);
    const ci = cityOf(o), cg = cities.get(ci) || { uk: 0, promet: 0 };
    cg.uk++; if (o.status === 'preuzeto') cg.promet += o.iznos; cities.set(ci, cg);
  }
  const topCities = [...cities].filter(([k]) => k !== '—').sort((a, b) => b[1].uk - a[1].uk).slice(0, 6);

  const now = new Date();
  const months = Array.from({ length: 6 }, (_, k) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - k), 1);
    return { y: d.getFullYear(), m: d.getMonth(), label: d.toLocaleDateString(locale, { month: 'short' }), n: 0 };
  });
  for (const o of all) {
    if (!o.created_at) continue; const d = new Date(o.created_at);
    const m = months.find(x => x.y === d.getFullYear() && x.m === d.getMonth()); if (m) m.n++;
  }

  return (
    <>
      <div className="an-grid">
        {stats.map(([l, v, s]) => <div className="an-stat" key={l}><div className="l">{l}</div><div className="v">{v}</div>{s && <div className="s">{s}</div>}</div>)}
      </div>
      <div className="an-two">
        <div className="sect"><h3>{t('an.statusDist')}</h3><div className="donutwrap"><Donut segs={segs} total={list.length} /><Legend segs={segs} total={list.length} /></div></div>
        <div className="sect"><h3>{t('an.trend')}</h3><div className="trend-wrap"><BarChart months={months} /></div></div>
      </div>
      <div className="sect"><h3>{t('an.couriers')}</h3><p className="desc">{t('an.couriersDesc')}</p>
        {[...couriers].sort((a, b) => b[1].uk - a[1].uk).map(([k, x]) => {
          const res = x.pre + x.vra, rr = res ? Math.round((x.vra / res) * 100) : 0;
          return (
            <div className="crow" key={k}>
              <div style={{ flex: 1 }}><div className="cw">{k}</div>
                <div className="meta">{x.uk} {t('an.ordersUnit')} · {x.pre} {t('an.deliveredUnit')} · {x.vra} {t('an.returnedUnit')}</div>
                <div className="mini"><div className="mini-in" style={{ width: `${rr}%` }} /></div></div>
              <div style={{ textAlign: 'right', minWidth: 110 }}><div className="amt">{rsd(x.napl)}</div><div className="meta">{t('an.returnPct')} {rr}%</div></div>
            </div>
          );
        })}
      </div>
      <div className="sect"><h3>{t('an.topCities')}</h3>
        {topCities.length ? topCities.map(([k, x]) => (
          <div className="crow" key={k}><div className="cw">{k}</div>
            <div style={{ textAlign: 'right' }}><div className="amt">{x.uk} {t('an.ordersUnit')}</div><div className="meta">{rsd(x.promet)} {t('an.deliveredUnit')}</div></div></div>
        )) : <p className="muted">{t('an.noCityData')}</p>}
      </div>
    </>
  );
}
