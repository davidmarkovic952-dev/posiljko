import { createContext, useContext, type ReactNode } from 'react';
import type { Order, Status } from '../domain/orders';
import { translate, type Lang } from './i18n';

export const COURIERS = ['D Express', 'BEX', 'Post Express', 'AKS', 'City Express', 'Daily'];
export const STATUS_ORDER: Status[] = ['nova', 'poslato', 'preuzeto', 'vraceno', 'otkazano'];
export const STATUS_CLS: Record<Status, string> = { nova: 'b-nova', poslato: 'b-poslato', preuzeto: 'b-preuzeto', vraceno: 'b-vraceno', otkazano: 'b-otkazano' };
export const STATUS_COLOR: Record<Status, string> = { nova: '#4f9bff', poslato: '#f97316', preuzeto: '#16b48a', vraceno: '#ef4444', otkazano: '#8a9bb0' };

export const GRADOVI: Record<string, string> = {
  'Beograd': '11000', 'Novi Sad': '21000', 'Niš': '18000', 'Kragujevac': '34000', 'Subotica': '24000', 'Zrenjanin': '23000',
  'Pančevo': '26000', 'Čačak': '32000', 'Kraljevo': '36000', 'Novi Pazar': '36300', 'Kruševac': '37000', 'Užice': '31000',
  'Vranje': '17500', 'Šabac': '15000', 'Sombor': '25000', 'Požarevac': '12000', 'Pirot': '18300', 'Zaječar': '19000',
  'Kikinda': '23300', 'Sremska Mitrovica': '22000', 'Jagodina': '35000', 'Vršac': '26300', 'Valjevo': '14000', 'Loznica': '15300',
  'Smederevo': '11300', 'Leskovac': '16000', 'Bor': '19210', 'Prokuplje': '18400', 'Gornji Milanovac': '32300', 'Ivanjica': '32250',
  'Arilje': '31230', 'Požega': '31210', 'Aranđelovac': '34300', 'Lazarevac': '11550', 'Obrenovac': '11500', 'Mladenovac': '11400',
  'Ćuprija': '35230', 'Paraćin': '35250', 'Bačka Palanka': '21400', 'Vrbas': '21460', 'Ruma': '22400', 'Inđija': '22320',
  'Stara Pazova': '22300', 'Bečej': '21220', 'Senta': '24400', 'Apatin': '25260', 'Kula': '25230', 'Temerin': '21235',
  'Negotin': '19300', 'Aleksinac': '18220', 'Knjaževac': '19350', 'Trstenik': '37240', 'Vrnjačka Banja': '36210', 'Raška': '36350',
  'Sjenica': '36310', 'Tutin': '36320', 'Prijepolje': '31300', 'Nova Varoš': '31320', 'Priboj': '31330', 'Bajina Bašta': '31250',
  'Ub': '14210', 'Smederevska Palanka': '11420', 'Despotovac': '35213', 'Svilajnac': '35210', 'Bujanovac': '17520', 'Vlasotince': '16210',
  'Sokobanja': '18230', 'Odžaci': '25250', 'Bačka Topola': '24300', 'Kovin': '26220', 'Velika Plana': '11320', 'Surdulica': '17530'
};
export const GRAD_LIST = Object.keys(GRADOVI).sort((a, b) => a.localeCompare(b, 'sr'));

export const fmt = (n?: number | null) => Math.round(n || 0).toLocaleString('sr-RS');
export const rsd = (n?: number | null) => `${fmt(n)} RSD`;
export const place = (o: Order) => [o.postanski, o.grad].filter(Boolean).join(' ');
export function telIntl(tel?: string | null) {
  if (!tel) return '';
  const d = String(tel).replace(/[^\d+]/g, '');
  if (d.startsWith('+')) return d;
  if (d.startsWith('00')) return `+${d.slice(2)}`;
  if (d.startsWith('0')) return `+381${d.slice(1)}`;
  return `+${d}`;
}

/* ---------- jezik ---------- */
type LangCtx = { lang: Lang; t: (k: string) => string; locale: string; toggle: () => void };
export const LangContext = createContext<LangCtx>({ lang: 'sr', t: k => translate('sr', k), locale: 'sr-RS', toggle: () => {} });
export const useT = () => useContext(LangContext);

export function shortDate(iso: string | null | undefined, locale: string) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: '2-digit' });
}

/* ---------- male komponente ---------- */
export function Badge({ status }: { status: Status }) {
  const { t } = useT();
  return <span className={`badge ${STATUS_CLS[status] ?? 'b-nova'}`}><i />{t(`s.${status}`)}</span>;
}

const ICONS: Record<string, ReactNode> = {
  box: <path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" />,
  cash: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.5" /></>,
  wallet: <><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4M4 6v12a2 2 0 0 0 2 2h14v-4" /><circle cx="16" cy="14" r="1.4" /></>,
  ret: <path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3" />,
  check: <path d="M20 6 9 17l-5-5" />,
  home: <path d="M3 12l9-9 9 9M5 10v10h14V10" />,
  orders: <path d="M3 3h18v4H3zM3 7v14h18V7M8 12h8M8 16h5" />,
  cod: <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />,
  users: <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />,
  chart: <path d="M3 3v18h18M8 16v-5M13 16V8M18 16v-8" />,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 6.8 19l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 6.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></>,
  logout: <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>,
  download: <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />,
  printer: <><rect x="6" y="9" width="12" height="8" /><path d="M6 18v2h12v-2M6 9V4h12v5" /><path d="M9 4V2h6v2" /></>,
  trash: <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />,
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z" />,
  copy: <><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M9 13h6M9 17h6" /></>,
  warn: <><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" /><path d="M12 9v4M12 17h.01" /></>,
  mic: <><rect x="9" y="2" width="6" height="12" rx="3" /><path d="M5 10a7 7 0 0 0 14 0M12 17v4" /></>
};
export function Icon({ name, size = 18, stroke = 2 }: { name: keyof typeof ICONS | string; size?: number; stroke?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} style={{ flex: '0 0 auto' }}>{ICONS[name] ?? ICONS.box}</svg>;
}

export function Empty({ text, onDemo }: { text: string; onDemo?: () => void }) {
  const { t } = useT();
  return (
    <div className="empty">
      <div className="eic"><Icon name="orders" size={24} stroke={1.8} /></div>
      <div style={{ maxWidth: 380, margin: '0 auto 16px' }}>{text}</div>
      {onDemo && <button className="btn brand" onClick={onDemo}><Icon name="plus" size={16} stroke={2.2} /> {t('demo.add')}</button>}
    </div>
  );
}

/* ---------- grafikoni (čist SVG) ---------- */
const CH_GRID = 'rgba(255,255,255,.08)', CH_TX = '#e8eef6', CH_MUT = '#8aa0b6', CH_RING = 'rgba(255,255,255,.10)';

export function LineChart({ series }: { series: { label: string; n: number }[] }) {
  const W = 680, H = 240, padL = 32, padR = 14, padT = 14, padB = 28, iW = W - padL - padR, iH = H - padT - padB, n = series.length;
  const max = Math.max(1, ...series.map(s => s.n));
  const X = (i: number) => padL + (n <= 1 ? iW / 2 : i * (iW / (n - 1)));
  const Y = (v: number) => padT + iH - (v / max) * iH;
  const pts = series.map((s, i) => `${X(i).toFixed(1)},${Y(s.n).toFixed(1)}`);
  const step = Math.ceil(n / 8);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(45,212,191,.35)" /><stop offset="1" stopColor="rgba(45,212,191,0)" /></linearGradient></defs>
      {[0, 1, 2, 3, 4].map(i => {
        const gy = padT + iH * (i / 4);
        return <g key={i}><line x1={padL} y1={gy} x2={W - padR} y2={gy} stroke={CH_GRID} /><text x={padL - 8} y={gy + 4} textAnchor="end" fontSize="11" fill={CH_MUT}>{Math.round(max * (1 - i / 4))}</text></g>;
      })}
      <path d={`M${X(0).toFixed(1)},${padT + iH} L${pts.join(' L')} L${X(n - 1).toFixed(1)},${padT + iH} Z`} fill="url(#lg)" />
      <path d={`M${pts.join(' L')}`} fill="none" stroke="#2dd4bf" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {series.map((s, i) => <circle key={i} cx={X(i)} cy={Y(s.n)} r="2.6" fill="#2dd4bf"><title>{`${s.label}: ${s.n}`}</title></circle>)}
      {series.map((s, i) => (i % step === 0 || i === n - 1) && <text key={`x${i}`} x={X(i)} y={H - 8} textAnchor="middle" fontSize="10.5" fill={CH_MUT}>{s.label}</text>)}
    </svg>
  );
}

export type Segment = { label: string; val: number; color: string };
export function Donut({ segs, total }: { segs: Segment[]; total: number }) {
  const { t } = useT();
  const size = 168, sw = 26, r = (size - sw) / 2, c = size / 2, C = 2 * Math.PI * r;
  let off = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img">
      <circle cx={c} cy={c} r={r} fill="none" stroke={CH_RING} strokeWidth={sw} />
      {segs.filter(s => s.val > 0).map(s => {
        const len = total ? (s.val / total) * C : 0;
        const el = <circle key={s.label} cx={c} cy={c} r={r} fill="none" stroke={s.color} strokeWidth={sw}
          strokeDasharray={`${len.toFixed(2)} ${(C - len).toFixed(2)}`} strokeDashoffset={(-off).toFixed(2)} transform={`rotate(-90 ${c} ${c})`} />;
        off += len;
        return el;
      })}
      <text x={c} y={c - 2} textAnchor="middle" fontSize="30" fontWeight="800" fill={CH_TX}>{total}</text>
      <text x={c} y={c + 19} textAnchor="middle" fontSize="12" fill={CH_MUT}>{t('dash.total')}</text>
    </svg>
  );
}

export function BarChart({ months }: { months: { label: string; n: number }[] }) {
  const W = 520, H = 210, padL = 6, padR = 6, padT = 24, padB = 28, innerW = W - padL - padR, innerH = H - padT - padB, n = months.length, gap = 16;
  const bw = (innerW - gap * (n - 1)) / n, maxN = Math.max(1, ...months.map(m => m.n));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }} role="img">
      <defs><linearGradient id="pgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2dd4bf" /><stop offset="1" stopColor="#0e7c66" /></linearGradient></defs>
      {[0, 1, 2, 3].map(i => { const gy = padT + innerH * (i / 3); return <line key={i} x1={padL} y1={gy} x2={W - padR} y2={gy} stroke={CH_GRID} />; })}
      {months.map((m, i) => {
        let h = (m.n / maxN) * innerH; if (m.n > 0) h = Math.max(h, 6);
        const x = padL + i * (bw + gap), y = padT + innerH - h;
        return (
          <g key={i}>
            <rect x={x} y={y} width={bw} height={h} rx="8" fill="url(#pgrad)"><title>{`${m.label}: ${m.n}`}</title></rect>
            <text x={x + bw / 2} y={y - 8} textAnchor="middle" fontSize="13" fontWeight="700" fill={CH_TX}>{m.n || ''}</text>
            <text x={x + bw / 2} y={H - 9} textAnchor="middle" fontSize="12" fill={CH_MUT}>{m.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function Legend({ segs, total, showPct }: { segs: Segment[]; total: number; showPct?: boolean }) {
  return (
    <div className="legend">
      {segs.map(s => (
        <div className="leg" key={s.label}><span className="dot" style={{ background: s.color }} />{s.label}{' '}
          <b>{showPct ? `${String(total ? Math.round((s.val / total) * 1000) / 10 : 0).replace('.', ',')}%` : s.val}</b></div>
      ))}
    </div>
  );
}
