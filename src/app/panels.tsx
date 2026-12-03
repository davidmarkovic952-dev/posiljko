import { useRef, useState, type ReactNode } from 'react';
import * as D from '../domain/orders';
import type { Order, Status } from '../domain/orders';
import { Badge, COURIERS, GRADOVI, GRAD_LIST, Icon, STATUS_ORDER, place, rsd, shortDate, telIntl, useT } from './shared';

export type Profile = { ime?: string; prezime?: string; firma?: string; telefon?: string; adresa?: string; pib?: string; mb?: string; ziro?: string };

function Head({ title, onClose }: { title: ReactNode; onClose: () => void }) {
  const { t } = useT();
  return <div className="dhead"><h2>{title}</h2><button className="close" onClick={onClose} aria-label={t('d.close')}>×</button></div>;
}
const Wide = ({ children, brand, onClick, style }: { children: ReactNode; brand?: boolean; onClick: () => void; style?: React.CSSProperties }) =>
  <button className={`btn ${brand ? 'brand' : ''}`} style={{ width: '100%', marginTop: 8, justifyContent: 'center', ...style }} onClick={onClick}>{children}</button>;

/* ---------- detalji porudžbine ---------- */
export function OrderDetail({ o, ordNo, prevReturns, onClose, act }: {
  o: Order; ordNo: string; prevReturns: number; onClose: () => void;
  act: { copy: () => void; tracking: () => void; label: () => void; invoice: () => void; toggleCod: () => void; status: (s: Status) => void; edit: () => void; remove: () => void };
}) {
  const { t, locale } = useT();
  const row = (l: string, v: ReactNode) => <div className="drow" key={l}><dt>{l}</dt><dd>{v}</dd></div>;
  const ti = telIntl(o.tel);
  return (
    <>
      <Head title={<>{t('d.order')} <span style={{ color: 'var(--muted)', fontWeight: 600, fontSize: 15 }}>{ordNo}</span></>} onClose={onClose} />
      <div style={{ marginBottom: 14 }}><Badge status={o.status} /> <span style={{ color: 'var(--muted)', fontSize: 13, marginLeft: 6 }}>{shortDate(o.created_at, locale)}</span></div>
      {prevReturns > 0 && <div className="flag"><Icon name="warn" stroke={2.2} /><span>{t('d.flagPre')}{prevReturns}{t('d.flagPost')}</span></div>}
      {o.tel && (
        <div className="contactrow">
          <a className="btn sm" href={`tel:${ti}`}><Icon name="phone" size={15} /> {t('d.call')}</a>
          <a className="btn sm" href={`viber://chat?number=${encodeURIComponent(ti)}`}>Viber</a>
          <a className="btn sm" href={`https://wa.me/${ti.replace(/\D/g, '')}`}>WhatsApp</a>
        </div>
      )}
      <dl>
        {row(t('d.customer'), o.kupac)}{row(t('d.phone'), o.tel || '—')}{row(t('d.address'), o.adresa || '—')}
        {row(t('d.city'), place(o) || '—')}{row(t('d.item'), o.artikal)}{row(t('d.amount'), <b>{rsd(o.iznos)}</b>)}
        {row(t('d.courier'), o.kurir || '—')}
        {row(t('d.tracking'), o.tracking || <span style={{ color: 'var(--muted)' }}>{t('d.notEntered')}</span>)}
        {o.status === 'preuzeto' && row(t('d.cod'), o.cod_paid ? <span className="pill paid">{t('d.paid')}</span> : <span className="pill due">{t('d.toCollect')}</span>)}
        {o.napomena && o.napomena !== '[demo]' && row(t('d.note'), o.napomena)}
      </dl>
      <Wide onClick={act.copy} style={{ marginTop: 14 }}><Icon name="copy" size={15} /> {t('d.copyCourier')}</Wide>
      <Wide onClick={act.tracking}>{t('d.setTracking')}</Wide>
      <Wide brand onClick={act.label}>{t('d.printLabel')}</Wide>
      <Wide onClick={act.invoice}><Icon name="file" size={15} /> {t('d.makeInvoice')}</Wide>
      {o.status === 'preuzeto' && <Wide onClick={act.toggleCod}>{o.cod_paid ? t('d.codNotPaid') : t('d.codPaid')}</Wide>}
      <div className="steplbl">{t('d.changeStatus')}</div>
      <div className="rowbtns">{(['poslato', 'preuzeto', 'vraceno', 'otkazano'] as Status[]).map(s => <button key={s} className="btn sm" onClick={() => act.status(s)}>{t(`s.${s}`)}</button>)}</div>
      <div className="steplbl">{t('d.other')}</div>
      <div className="rowbtns">
        <button className="btn sm" onClick={act.edit}>{t('d.edit')}</button>
        <button className="btn sm" style={{ color: 'var(--vra-tx)' }} onClick={act.remove}>{t('d.delete')}</button>
      </div>
    </>
  );
}

/* ---------- glasovni unos ---------- */
type SR = { lang: string; interimResults: boolean; maxAlternatives: number; continuous: boolean; start(): void; stop(): void;
  onresult: (e: { results: { 0: { 0: { transcript: string } } } }) => void; onerror: (e: { error: string }) => void; onend: () => void };
const SpeechCtor = (window as unknown as { SpeechRecognition?: new () => SR; webkitSpeechRecognition?: new () => SR }).SpeechRecognition
  || (window as unknown as { webkitSpeechRecognition?: new () => SR }).webkitSpeechRecognition;
export const VOICE_OK = !!SpeechCtor;

function useDictation(toast: (m: string) => void) {
  const { t, lang } = useT();
  const rec = useRef<SR | null>(null);
  const [active, setActive] = useState<string | null>(null);
  const start = (field: string, onText: (txt: string) => void) => {
    if (!SpeechCtor) return toast(t('v.noSupport'));
    if (rec.current) { try { rec.current.stop(); } catch { /* */ } return; }
    const r = new SpeechCtor();
    r.lang = lang === 'en' ? 'en-US' : 'sr-RS'; r.interimResults = false; r.maxAlternatives = 1; r.continuous = false;
    r.onresult = e => onText(e.results[0][0].transcript);
    r.onerror = e => toast(t('v.voice') + (e.error === 'not-allowed' ? t('v.allowMic') : e.error));
    r.onend = () => { rec.current = null; setActive(null); };
    rec.current = r; setActive(field);
    try { r.start(); } catch { rec.current = null; setActive(null); }
  };
  return { active, start };
}

/* ---------- forma porudžbine ---------- */
type FormVals = Pick<Order, 'kupac' | 'artikal' | 'status'> & { tel: string; adresa: string; grad: string; postanski: string; iznos: string; kurir: string; tracking: string; napomena: string };

export function OrderForm({ o, onClose, onSave, toast }: { o?: Order; onClose: () => void; onSave: (data: Partial<Order>) => Promise<boolean>; toast: (m: string) => void }) {
  const { t } = useT();
  const [v, setV] = useState<FormVals>(() => ({
    kupac: o?.kupac ?? '', tel: o?.tel ?? '', adresa: o?.adresa ?? '', grad: o?.grad ?? '', postanski: o?.postanski ?? '',
    artikal: o?.artikal ?? '', iznos: o ? String(o.iznos) : '', kurir: o?.kurir ?? COURIERS[0], status: o?.status ?? 'nova',
    tracking: o?.tracking ?? '', napomena: o?.napomena === '[demo]' ? '' : (o?.napomena ?? '')
  }));
  const [err, setErr] = useState(false);
  const [saving, setSaving] = useState(false);
  const dict = useDictation(toast);
  const set = (k: keyof FormVals) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV(p => ({ ...p, [k]: e.target.value }));
  const mic = (k: keyof FormVals) => VOICE_OK && (
    <button type="button" className={`mic ${dict.active === k ? 'rec' : ''}`} title={t('form.dictate')}
      onClick={() => dict.start(k, txt => setV(p => ({ ...p, [k]: p[k] ? `${String(p[k]).trim()} ${txt}` : txt })))}><Icon name="mic" size={17} /></button>
  );

  const save = async () => {
    const iznos = parseInt(v.iznos, 10);
    if (D.validateOrder({ kupac: v.kupac.trim(), artikal: v.artikal.trim(), iznos }).length) return setErr(true);
    setSaving(true);
    const ok = await onSave({
      kupac: v.kupac.trim(), tel: v.tel.trim(), adresa: v.adresa.trim(), grad: v.grad.trim(), postanski: v.postanski.trim(),
      artikal: v.artikal.trim(), iznos, kurir: v.kurir, status: v.status, tracking: v.tracking.trim(), napomena: v.napomena.trim()
    });
    if (!ok) setSaving(false);
  };

  return (
    <>
      <Head title={o ? t('form.editTitle') : t('form.newTitle')} onClose={onClose} />
      {VOICE_OK && <p className="muted" style={{ margin: '-4px 0 12px' }}>{t('form.voiceHint')}</p>}
      <p className="err" style={{ display: err ? 'block' : undefined }}>{t('form.err')}</p>
      <div className="field hasmic"><label>{t('form.customer')}</label><div className="inputwrap"><input value={v.kupac} onChange={set('kupac')} />{mic('kupac')}</div></div>
      <div className="two">
        <div className="field"><label>{t('form.phone')}</label><input type="tel" value={v.tel} onChange={set('tel')} /></div>
        <div className="field"><label>{t('form.amount')}</label><input type="number" inputMode="numeric" value={v.iznos} onChange={set('iznos')} /></div>
      </div>
      <div className="field hasmic"><label>{t('form.street')}</label><div className="inputwrap"><input value={v.adresa} onChange={set('adresa')} placeholder={t('form.streetPh')} />{mic('adresa')}</div></div>
      <div className="two">
        <div className="field"><label>{t('form.city')}</label>
          <input list="gradovi-list" value={v.grad} placeholder={t('form.cityPh')}
            onChange={e => { const g = e.target.value; setV(p => ({ ...p, grad: g, postanski: !p.postanski.trim() && GRADOVI[g.trim()] ? GRADOVI[g.trim()] : p.postanski })); }} /></div>
        <div className="field"><label>{t('form.postal')}</label><input value={v.postanski} onChange={set('postanski')} placeholder={t('form.postalPh')} /></div>
      </div>
      <datalist id="gradovi-list">{GRAD_LIST.map(g => <option key={g} value={g}>{GRADOVI[g]}</option>)}</datalist>
      <div className="field hasmic"><label>{t('form.item')}</label><div className="inputwrap"><input value={v.artikal} onChange={set('artikal')} />{mic('artikal')}</div></div>
      <div className="two">
        <div className="field"><label>{t('form.courier')}</label><select value={v.kurir} onChange={set('kurir')}>{COURIERS.map(c => <option key={c}>{c}</option>)}</select></div>
        <div className="field"><label>{t('form.status')}</label><select value={v.status} onChange={set('status')}>{STATUS_ORDER.map(s => <option key={s} value={s}>{t(`s.${s}`)}</option>)}</select></div>
      </div>
      <div className="field"><label>{t('d.tracking')}</label><input value={v.tracking} onChange={set('tracking')} placeholder={t('form.trackingPh')} /></div>
      <div className="field hasmic"><label>{t('form.note')}</label><div className="inputwrap"><textarea value={v.napomena} onChange={set('napomena')} />{mic('napomena')}</div></div>
      <button className="btn brand" style={{ width: '100%', marginTop: 6, justifyContent: 'center' }} disabled={saving} onClick={save}>{t('form.save')}</button>
    </>
  );
}

/* ---------- podešavanja ---------- */
export function Settings({ profile, email, onClose, onSave }: { profile: Profile; email: string; onClose: () => void; onSave: (p: Profile) => Promise<boolean> }) {
  const { t } = useT();
  const [p, setP] = useState<Profile>({ ...profile });
  const [err, setErr] = useState(false);
  const [saving, setSaving] = useState(false);
  const f = (k: keyof Profile, label: string, ph?: string) =>
    <div className="field"><label>{label}</label><input value={p[k] || ''} placeholder={ph} onChange={e => setP(x => ({ ...x, [k]: e.target.value }))} /></div>;
  const save = async () => {
    const clean = Object.fromEntries(Object.entries(p).map(([k, v]) => [k, String(v ?? '').trim()])) as Profile;
    if (!clean.ime || !clean.prezime) return setErr(true);
    setSaving(true);
    if (!(await onSave(clean))) setSaving(false);
  };
  return (
    <>
      <Head title={t('set.title')} onClose={onClose} />
      <p className="muted" style={{ margin: '-6px 0 14px' }}>{t('set.sub')}</p>
      <p className="err" style={{ display: err ? 'block' : undefined }}>{t('set.err')}</p>
      <div className="two">{f('ime', t('set.ime'))}{f('prezime', t('set.prezime'))}</div>
      {f('firma', t('set.firma'))}{f('telefon', t('set.tel'))}
      <div className="field"><label>{t('set.email')}</label><input value={email} disabled style={{ opacity: 0.6 }} /></div>
      <div className="steplbl" style={{ marginTop: 6 }}>{t('set.invHead')}</div>
      {f('adresa', t('set.adresa'), t('set.adresaPh'))}
      <div className="two">{f('pib', t('set.pib'))}{f('mb', t('set.mb'))}</div>
      {f('ziro', t('set.ziro'), 'xxx-xxxxxxxxxx-xx')}
      <button className="btn brand" style={{ width: '100%', marginTop: 6, justifyContent: 'center' }} disabled={saving} onClick={save}>{t('set.save')}</button>
    </>
  );
}

/* ---------- nalepnica ---------- */
export function LabelSheet({ o, onClose }: { o: Order; onClose: () => void }) {
  const { t } = useT();
  const [bars] = useState(() => Array.from({ length: 40 }, () => 18 + Math.round(Math.random() * 26)));
  const lr = (k: string, v: ReactNode) => <div className="lr" key={k}><span className="k">{k}</span><span>{v}</span></div>;
  return (
    <div id="printOverlay" className="open">
      <div className="dim2" onClick={onClose} />
      <div className="label-sheet">
        <h4>{t('lbl.head')}</h4><div className="lbrand">Pošiljko</div>
        <div className="lgrid">
          {lr(t('lbl.recipient'), o.kupac)}{lr(t('lbl.phone'), o.tel || '—')}{lr(t('lbl.address'), o.adresa || '—')}
          {lr(t('lbl.city'), place(o) || '—')}{lr(t('lbl.contents'), o.artikal)}{lr(t('lbl.courier'), o.kurir || '—')}{lr(t('lbl.cod'), <b>{rsd(o.iznos)}</b>)}
        </div>
        <div className="bars">{bars.map((h, i) => <span key={i} style={{ height: h }} />)}</div>
        <div className="code">{o.tracking || '—'}</div>
        <div className="label-actions">
          <button className="btn brand" style={{ flex: 1, justifyContent: 'center' }} onClick={() => window.print()}>{t('lbl.print')}</button>
          <button className="btn" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>{t('lbl.close')}</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- račun / profaktura ---------- */
function invNumber(o: Order) {
  const d = o.created_at ? new Date(o.created_at) : new Date();
  return `RN-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(o.id).replace(/-/g, '').slice(0, 4).toUpperCase()}`;
}

export function InvoiceSheet({ o, profile, email, onClose }: { o: Order; profile: Profile; email: string; onClose: () => void }) {
  const { t, locale } = useT();
  const p = profile;
  const person = `${p.ime || ''} ${p.prezime || ''}`.trim();
  const issName = p.firma || person || t('inv.yourCompany');
  const lines = [
    p.firma && person ? t('inv.contact') + person : '', p.adresa || '', p.telefon ? t('inv.tel') + p.telefon : '', email,
    [p.pib && `PIB: ${p.pib}`, p.mb && `MB: ${p.mb}`].filter(Boolean).join(' · '), p.ziro ? t('inv.bank') + p.ziro : ''
  ].filter(Boolean);
  const datum = shortDate(o.created_at || new Date().toISOString(), locale);
  return (
    <div id="invOverlay" className="open">
      <div className="dim2" onClick={onClose} />
      <div className="inv-sheet">
        {!p.firma && !p.adresa && !p.pib && <div className="inv-tip">{t('inv.tip')}</div>}
        <div className="inv-top">
          <div className="inv-iss"><div className="nm">{issName}</div>{lines.map(l => <div className="mut" key={l}>{l}</div>)}</div>
          <div className="inv-meta"><h3>{t('inv.title')}</h3><div>{t('inv.no')}<b>{invNumber(o)}</b></div><div>{t('inv.date')}<b>{datum}</b></div></div>
        </div>
        <div className="inv-buyer">
          <div className="lbl">{t('inv.buyer')}</div><div><b>{o.kupac}</b></div>
          {o.adresa && <div>{o.adresa}</div>}{place(o) && <div>{place(o)}</div>}{o.tel && <div>{t('inv.tel')}{o.tel}</div>}
        </div>
        <table className="inv">
          <thead><tr><th style={{ width: 36 }}>{t('inv.rbr')}</th><th>{t('inv.name')}</th><th className="r" style={{ width: 70 }}>{t('inv.qty')}</th><th className="r" style={{ width: 110 }}>{t('inv.price')}</th><th className="r" style={{ width: 120 }}>{t('inv.amount')}</th></tr></thead>
          <tbody><tr><td>1.</td><td>{o.artikal}</td><td className="r">1</td><td className="r">{rsd(o.iznos)}</td><td className="r">{rsd(o.iznos)}</td></tr></tbody>
        </table>
        <div className="inv-tot"><div className="box">
          <div className="row"><span>{t('inv.subtotal')}</span><span>{rsd(o.iznos)}</span></div>
          <div className="row grand"><span>{t('inv.totalCod')}</span><span>{rsd(o.iznos)}</span></div>
        </div></div>
        <div className="inv-buyer" style={{ marginBottom: 8 }}>
          <span className="lbl">{t('inv.payMethod')}</span> &nbsp; {t('inv.cod')}{o.kurir && ` — ${o.kurir}`}{o.tracking && ` (${t('inv.trk')}${o.tracking})`}
        </div>
        <div className="inv-note">{t('inv.note')}</div>
        <div className="inv-actions">
          <button className="btn brand" style={{ flex: 1, justifyContent: 'center' }} onClick={() => window.print()}>{t('inv.printPdf')}</button>
          <button className="btn" style={{ flex: 1, justifyContent: 'center' }} onClick={onClose}>{t('inv.close')}</button>
        </div>
      </div>
    </div>
  );
}
