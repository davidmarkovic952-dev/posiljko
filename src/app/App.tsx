import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import * as D from '../domain/orders';
import type { Order, Period, SortKey, Status } from '../domain/orders';
import { translate, type Lang } from './i18n';
import { Icon, LangContext, rsd, place, useT } from './shared';
import { Analytics, Cod, Customers, Dashboard, Orders } from './views';
import { InvoiceSheet, LabelSheet, OrderDetail, OrderForm, Settings, type Profile } from './panels';

/* Minimalni podskup Supabase klijenta koji koristimo (pravi klijent ili demo baza). */
type Res<T> = { data: T; error: { message: string } | null };
type User = { id: string; email?: string; user_metadata?: Profile };
type Query = PromiseLike<Res<Order[]>> & {
  select(c?: string): Query; insert(r: unknown): Query; update(p: unknown): Query; delete(): Query;
  eq(c: string, v: unknown): Query; in(c: string, v: unknown[]): Query; order(c: string, o?: { ascending?: boolean }): Query;
};
export type Db = {
  from(table: string): Query;
  auth: {
    getSession(): Promise<{ data: { session: { user: User } | null } }>;
    signInWithPassword(c: { email: string; password: string }): Promise<{ data: { user: User | null }; error: { message: string } | null }>;
    signUp(c: { email: string; password: string; options: { data: Profile } }): Promise<{ data: { session: { user: User } | null }; error: { message: string } | null }>;
    updateUser(c: { data: Profile }): Promise<{ error: { message: string } | null }>;
    signOut(): Promise<unknown>;
  };
};

type Tab = 'pocetna' | 'orders' | 'cod' | 'customers' | 'analitika';
type Drawer = { kind: 'detail'; id: string } | { kind: 'new' } | { kind: 'edit'; id: string } | { kind: 'settings' } | null;

function useLang() {
  const [lang, setLang] = useState<Lang>(() => { try { const v = localStorage.getItem('posiljko_lang'); return v === 'en' ? 'en' : 'sr'; } catch { return 'sr'; } });
  useEffect(() => { document.documentElement.lang = lang; try { localStorage.setItem('posiljko_lang', lang); } catch { /* */ } }, [lang]);
  return useMemo(() => ({ lang, t: (k: string) => translate(lang, k), locale: lang === 'en' ? 'en-GB' : 'sr-RS', toggle: () => setLang(l => (l === 'sr' ? 'en' : 'sr')) }), [lang]);
}

function LangButton({ id }: { id?: string }) {
  const { lang, toggle } = useT();
  return <button className={id === 'auth' ? 'langbtn' : 'sb-btn'} onClick={toggle} type="button" aria-label="Language"><Icon name="globe" size={id === 'auth' ? 16 : 17} /><span>{lang === 'sr' ? 'EN' : 'SR'}</span></button>;
}

export default function App({ db }: { db: Db }) {
  const lang = useLang();
  const [user, setUser] = useState<User | null | undefined>(undefined);
  useEffect(() => { db.auth.getSession().then(r => setUser(r?.data?.session?.user ?? null)); }, [db]);
  return (
    <LangContext.Provider value={lang}>
      {user === undefined ? null : user ? <Shell db={db} user={user} onSignOut={() => setUser(null)} /> : <Auth db={db} onIn={setUser} />}
    </LangContext.Provider>
  );
}

/* ---------- prijava / registracija ---------- */
function Auth({ db, onIn }: { db: Db; onIn: (u: User) => void }) {
  const { t } = useT();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [f, setF] = useState({ ime: '', prezime: '', firma: '', tel: '', email: '', pass: '' });
  const [msg, setMsg] = useState<{ text: string; kind: '' | 'bad' | 'good' }>({ text: '', kind: '' });
  const [busy, setBusy] = useState(false);
  const up = mode === 'signup';
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF(p => ({ ...p, [k]: e.target.value }));

  const submit = async () => {
    const email = f.email.trim();
    if (!email || !f.pass) return setMsg({ text: t('auth.needCreds'), kind: 'bad' });
    setBusy(true);
    try {
      if (up) {
        if (!f.ime.trim() || !f.prezime.trim() || !f.tel.trim()) return setMsg({ text: t('auth.needFields'), kind: 'bad' });
        if (f.pass.length < 6) return setMsg({ text: t('auth.pass6'), kind: 'bad' });
        const r = await db.auth.signUp({ email, password: f.pass, options: { data: { ime: f.ime.trim(), prezime: f.prezime.trim(), firma: f.firma.trim(), telefon: f.tel.trim() } } });
        if (r.error) setMsg({ text: r.error.message, kind: 'bad' });
        else if (r.data.session) onIn(r.data.session.user);
        else setMsg({ text: t('auth.confirm'), kind: 'good' });
      } else {
        const r = await db.auth.signInWithPassword({ email, password: f.pass });
        if (r.error || !r.data.user) setMsg({ text: r.error?.message || 'Error', kind: 'bad' }); else onIn(r.data.user);
      }
    } catch (e) {
      setMsg({ text: t('t.err') + ((e as Error).message || e), kind: 'bad' });
    } finally { setBusy(false); }
  };

  return (
    <div className="authwrap">
      <div className="authcard">
        <div className="authlang"><LangButton id="auth" /></div>
        <div className="mark">P</div>
        <h2>{up ? t('auth.signupTitle') : t('auth.signinTitle')}</h2>
        <p className="sub">{up ? t('auth.signupSub') : t('auth.signinSub')}</p>
        <div className={`msg ${msg.kind}`}>{msg.text}</div>
        {up && (
          <div>
            <div className="two">
              <div className="field"><label>{t('au.ime')}</label><input value={f.ime} onChange={set('ime')} autoComplete="given-name" /></div>
              <div className="field"><label>{t('au.prezime')}</label><input value={f.prezime} onChange={set('prezime')} autoComplete="family-name" /></div>
            </div>
            <div className="field"><label>{t('au.firma').replace(/<[^>]+>/g, '')}</label><input value={f.firma} onChange={set('firma')} autoComplete="organization" /></div>
            <div className="field"><label>{t('au.tel')}</label><input type="tel" value={f.tel} onChange={set('tel')} autoComplete="tel" placeholder="+381 6x xxx xxxx" /></div>
          </div>
        )}
        <div className="field"><label>{t('au.email')}</label><input type="email" value={f.email} onChange={set('email')} autoComplete="email" /></div>
        <div className="field"><label>{t('au.pass')}</label><input type="password" value={f.pass} onChange={set('pass')} autoComplete={up ? 'new-password' : 'current-password'} placeholder={t('au.passph')}
          onKeyDown={e => e.key === 'Enter' && submit()} /></div>
        <button className="btn brand" disabled={busy} onClick={submit}>{up ? t('auth.signupBtn') : t('auth.signinBtn')}</button>
        <button className="btn" type="button" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}
          onClick={() => { localStorage.setItem('posiljko_demo', '1'); location.reload(); }}>Isprobaj demo bez naloga →</button>
        <div className="switch">
          <span>{up ? t('auth.hasAcc') : t('auth.noAcc')}</span>{' '}
          <button className="btn link" onClick={() => { setMode(up ? 'signin' : 'signup'); setMsg({ text: '', kind: '' }); }}>{up ? t('auth.toSignin') : t('auth.toSignup')}</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- glavna aplikacija ---------- */
function Shell({ db, user, onSignOut }: { db: Db; user: User; onSignOut: () => void }) {
  const { t } = useT();
  const [profile, setProfile] = useState<Profile>(user.user_metadata || {});
  const [orders, setOrders] = useState<Order[]>([]);
  const [tab, setTab] = useState<Tab>('pocetna');
  const [period, setPeriod] = useState<Period>('sve');
  const [filter, setFilter] = useState<Status | 'sve'>('sve');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortKey>('new');
  const [drawer, setDrawer] = useState<Drawer>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [invoice, setInvoice] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState('');

  const toast = useCallback((m: string) => setToastMsg(m), []);
  useEffect(() => { if (!toastMsg) return; const x = setTimeout(() => setToastMsg(''), 2800); return () => clearTimeout(x); }, [toastMsg]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDrawer(null); setLabel(null); setInvoice(null); } };
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  }, []);

  const load = useCallback(async () => {
    const r = await db.from('orders').select('*').order('created_at', { ascending: false });
    if (r.error) return toast(t('t.err') + r.error.message);
    setOrders(r.data || []);
  }, [db, t, toast]);
  useEffect(() => { load(); }, [load]);

  const run = async (q: Query, okMsg?: string) => {
    const r = await q;
    if (r.error) { toast(t('t.err') + r.error.message); return false; }
    await load(); if (okMsg) toast(okMsg); return true;
  };

  const ordNo = useMemo(() => D.orderNumbers(orders), [orders]);
  const list = useMemo(() => orders.filter(o => D.inPeriod(o, period)), [orders, period]);
  const find = (id: string) => orders.find(o => o.id === id);

  /* akcije */
  const addDemo = async () => {
    const now = new Date();
    const mk = (mAgo: number, d: number) => new Date(now.getFullYear(), now.getMonth() - mAgo, d, 12).toISOString();
    const td = (dAgo: number) => new Date(now.getFullYear(), now.getMonth(), now.getDate() - dAgo, 10).toISOString();
    const rows: Partial<Order>[] = [
      { kupac: 'Marko Jovanović', tel: '0641234567', adresa: 'Kralja Petra 12', grad: 'Čačak', postanski: '32000', artikal: 'Bluetooth slušalice', iznos: 2490, kurir: 'D Express', status: 'preuzeto', cod_paid: true, tracking: 'DE123456789', created_at: mk(4, 8) },
      { kupac: 'Ana Petrović', tel: '0652223344', adresa: 'Bulevar oslobođenja 5', grad: 'Novi Sad', postanski: '21000', artikal: 'Ženska torba', iznos: 3990, kurir: 'BEX', status: 'preuzeto', cod_paid: false, tracking: 'BEX55512', created_at: mk(2, 14) },
      { kupac: 'Jelena Marić', tel: '0698887766', adresa: 'Cara Dušana 8', grad: 'Kragujevac', postanski: '34000', artikal: 'Set šolja', iznos: 1890, kurir: 'AKS', status: 'vraceno', cod_paid: false, tracking: 'AKS99001', created_at: mk(1, 20) },
      { kupac: 'Nikola Ilić', tel: '0603334455', adresa: 'Nemanjina 22', grad: 'Beograd', postanski: '11000', artikal: 'Pametni sat', iznos: 5900, kurir: 'Post Express', status: 'poslato', cod_paid: false, tracking: '', created_at: td(3) },
      { kupac: 'Milica Đorđević', tel: '0605556677', adresa: 'Zmaj Jovina 3', grad: 'Zrenjanin', postanski: '23000', artikal: 'Parfem 50ml', iznos: 3490, kurir: 'BEX', status: 'preuzeto', cod_paid: true, tracking: 'BEX77820', created_at: td(1) },
      { kupac: 'Vladimir Simić', tel: '0647778899', adresa: 'Kneza Miloša 17', grad: 'Beograd', postanski: '11000', artikal: 'Powerbank 20000mAh', iznos: 2790, kurir: 'City Express', status: 'otkazano', cod_paid: false, tracking: '', created_at: td(2) },
      { kupac: 'Stefan Nikolić', tel: '0641119988', adresa: 'Vojvode Stepe 40', grad: 'Niš', postanski: '18000', artikal: 'Muški novčanik (koža)', iznos: 2290, kurir: 'D Express', status: 'nova', cod_paid: false, tracking: '', created_at: td(0) },
      { kupac: 'Ivana Kostić', tel: '0651239988', adresa: 'Glavna 5', grad: 'Užice', postanski: '31000', artikal: 'Patike', iznos: 4590, kurir: 'AKS', status: 'preuzeto', cod_paid: true, tracking: 'AKS22110', created_at: td(0) }
    ];
    await run(db.from('orders').insert(rows.map(r => ({ ...r, user_id: user.id, napomena: '[demo]' }))), t('demo.added'));
  };
  const removeDemo = () => run(db.from('orders').delete().eq('napomena', '[demo]').eq('user_id', user.id), t('demo.removed'));
  const patch = (id: string, p: Partial<Order>) => run(db.from('orders').update(p).eq('id', id));
  const saveOrder = async (id: string | null, data: Partial<Order>) => {
    const ok = id ? await patch(id, data) : await run(db.from('orders').insert({ ...data, user_id: user.id }), t('t.saved'));
    if (ok) setDrawer(null);
    return ok;
  };
  const askTracking = async (id: string) => {
    const o = find(id); if (!o) return false;
    const val = prompt(t('t.promptTracking'), o.tracking || '');
    if (val === null) return false;
    return patch(id, { tracking: val.trim() });
  };
  const openLabel = async (id: string) => {
    const o = find(id); if (!o) return;
    if (!o.tracking && !(await askTracking(id))) return;
    setLabel(id);
  };
  const copyForCourier = (o: Order) => {
    const mesto = place(o);
    const txt = [t('cc.recipient') + (o.kupac || ''), t('cc.phone') + (o.tel || ''), t('cc.address') + (o.adresa || ''),
      ...(mesto ? [t('cc.city') + mesto] : []), t('cc.contents') + (o.artikal || ''), t('cc.cod') + rsd(o.iznos), t('cc.courier') + (o.kurir || '')].join('\n');
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).then(() => toast(t('cc.copied')), () => toast(t('cc.copyFail')));
    else toast(t('cc.copyNo'));
  };
  const markCourierPaid = async (courier: string) => {
    const bal = D.codByCourier(list).find(b => b.courier === courier);
    if (!bal?.dueOrderIds.length) return;
    await run(db.from('orders').update({ cod_paid: true }).in('id', bal.dueOrderIds), t('t.markedPaid') + courier);
  };
  const exportCsv = () => {
    try {
      const url = URL.createObjectURL(new Blob([D.toCsv(orders, ordNo)], { type: 'text/csv;charset=utf-8' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: 'posiljko-porudzbine.csv' });
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { toast(t('t.csvFail')); }
  };
  const bulkLabels = () => {
    const first = list.find(o => o.tracking && (o.status === 'poslato' || o.status === 'preuzeto'));
    if (!first) return toast(t('bulk.noLabels'));
    setLabel(first.id);
  };
  const signOut = async () => { await db.auth.signOut(); onSignOut(); };

  const name = `${profile.ime || ''} ${profile.prezime || ''}`.trim() || user.email || '';
  const nav: [Tab, string, string][] = [['pocetna', 'home', 'nav.pocetna'], ['orders', 'orders', 'tab.orders'], ['cod', 'cod', 'tab.cod'], ['customers', 'users', 'tab.customers'], ['analitika', 'chart', 'nav.analitika']];
  const common = { all: orders, list, ordNo, onDemo: addDemo };
  const openDetail = (id: string) => setDrawer({ kind: 'detail', id });

  let drawerBody: ReactNode = null;
  if (drawer?.kind === 'new') drawerBody = <OrderForm toast={toast} onClose={() => setDrawer(null)} onSave={d => saveOrder(null, d)} />;
  if (drawer?.kind === 'edit') { const o = find(drawer.id); if (o) drawerBody = <OrderForm key={o.id} o={o} toast={toast} onClose={() => setDrawer(null)} onSave={d => saveOrder(o.id, d)} />; }
  if (drawer?.kind === 'settings') drawerBody = (
    <Settings profile={profile} email={user.email || ''} onClose={() => setDrawer(null)} onSave={async p => {
      const r = await db.auth.updateUser({ data: p });
      if (r.error) { toast(t('t.err') + r.error.message); return false; }
      setProfile(x => ({ ...x, ...p })); setDrawer(null); toast(t('set.saved')); return true;
    }} />
  );
  if (drawer?.kind === 'detail') {
    const o = find(drawer.id);
    if (o) drawerBody = (
      <OrderDetail o={o} ordNo={ordNo[o.id]} prevReturns={D.previousReturns(orders, o.tel, o.id)} onClose={() => setDrawer(null)} act={{
        copy: () => copyForCourier(o), tracking: () => askTracking(o.id), label: () => openLabel(o.id), invoice: () => setInvoice(o.id),
        toggleCod: () => patch(o.id, { cod_paid: !o.cod_paid }), status: s => patch(o.id, D.statusPatch(s)),
        edit: () => setDrawer({ kind: 'edit', id: o.id }),
        remove: async () => { if (!confirm(t('t.confirmDelete'))) return; if (await run(db.from('orders').delete().eq('id', o.id), t('t.deleted'))) setDrawer(null); }
      }} />
    );
  }
  const labelOrder = label ? find(label) : undefined;
  const invOrder = invoice ? find(invoice) : undefined;

  return (
    <>
      <div id="app">
        <div className="layout">
          <aside className="sidebar">
            <div className="sb-brand"><div className="mark">P</div><span>Pošiljko</span></div>
            <nav className="sb-nav">
              {nav.map(([k, ic, label]) => <button key={k} className={`sb-item ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}><Icon name={ic} /><span>{t(label)}</span></button>)}
            </nav>
            <div className="sb-foot">
              <button className="sb-btn" onClick={() => setDrawer({ kind: 'settings' })}><Icon name="settings" size={17} /><span>{t('settings.title')}</span></button>
              <LangButton />
              <div className="sb-user"><div className="av">{(profile.ime?.[0] || user.email?.[0] || 'P').toUpperCase()}</div><span className="nm">{name}</span></div>
              <button className="sb-btn" onClick={signOut}><Icon name="logout" size={17} /><span>{t('nav.signout')}</span></button>
            </div>
          </aside>

          <main className="main">
            <div className="topbar2">
              <div>
                <h1>{t(`title.${tab}`)}</h1>
                {tab === 'pocetna' && <p className="wl">{t('welcome')} {(profile.ime || '').trim() || user.email?.split('@')[0]} 👋 · {t('welcome.sub')}</p>}
              </div>
              <div className="tb-actions">
                {tab !== 'cod' && tab !== 'customers' && (
                  <div className="selwrap"><select value={period} onChange={e => setPeriod(e.target.value as Period)}>
                    <option value="sve">{t('an.all')}</option><option value="30">{t('an.30')}</option><option value="mesec">{t('an.month')}</option>
                  </select></div>
                )}
                {(tab === 'orders' || tab === 'pocetna') && (
                  <button className="btn brand" onClick={() => { setTab('orders'); setDrawer({ kind: 'new' }); }}><Icon name="plus" size={16} stroke={2.4} /> <span>{t('tb.new')}</span></button>
                )}
              </div>
            </div>
            <div className="wrap2">
              {tab === 'pocetna' && <Dashboard {...common} onOpen={id => { setTab('orders'); openDetail(id); }} />}
              {tab === 'orders' && <Orders {...common} onOpen={openDetail} filter={filter} setFilter={setFilter} search={search} setSearch={setSearch}
                sort={sort} setSort={setSort} onCsv={exportCsv} onLabels={bulkLabels} onRemoveDemo={removeDemo} />}
              {tab === 'cod' && <Cod list={list} onMarkPaid={markCourierPaid} />}
              {tab === 'customers' && <Customers all={orders} />}
              {tab === 'analitika' && <Analytics {...common} />}
            </div>
          </main>
        </div>
      </div>

      <div className={`dim ${drawerBody ? 'on' : ''}`} onClick={() => setDrawer(null)} />
      <aside className={`drawer ${drawerBody ? 'on' : ''}`}>{drawerBody}</aside>
      {labelOrder && <LabelSheet o={labelOrder} onClose={() => setLabel(null)} />}
      {invOrder && <InvoiceSheet o={invOrder} profile={profile} email={user.email || ''} onClose={() => setInvoice(null)} />}
      <div id="toast" className={toastMsg ? 'on' : ''}>{toastMsg}</div>
    </>
  );
}
