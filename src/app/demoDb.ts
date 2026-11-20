/**
 * Demo baza za isprobavanje bez naloga: isti API podskup kao Supabase klijent
 * (from/select/insert/update/delete/eq/in/order + auth), podaci u localStorage.
 */
type Row = Record<string, any>;
type Res<T> = { data: T; error: null } | { data: null; error: { message: string } };
const KEY = 'posiljko_demo_orders';
const load = (): Row[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const save = (rows: Row[]) => localStorage.setItem(KEY, JSON.stringify(rows));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + Date.now().toString(36));

class Query implements PromiseLike<Res<Row[]>> {
  private filters: ((r: Row) => boolean)[] = [];
  private sortBy: { col: string; asc: boolean } | null = null;
  private op: 'select' | 'insert' | 'update' | 'delete' = 'select';
  private payload: Row | Row[] | null = null;

  select(_cols = '*') { if (this.op === 'select') this.op = 'select'; return this; }
  insert(rows: Row | Row[]) { this.op = 'insert'; this.payload = rows; return this; }
  update(patch: Row) { this.op = 'update'; this.payload = patch; return this; }
  delete() { this.op = 'delete'; return this; }
  eq(col: string, v: unknown) { this.filters.push(r => r[col] === v); return this; }
  in(col: string, vs: unknown[]) { this.filters.push(r => vs.includes(r[col])); return this; }
  order(col: string, o: { ascending?: boolean } = {}) { this.sortBy = { col, asc: o.ascending !== false }; return this; }

  private run(): Res<Row[]> {
    let rows = load();
    const match = (r: Row) => this.filters.every(f => f(r));
    if (this.op === 'insert') {
      const add = ([] as Row[]).concat(this.payload as Row).map(r => ({ id: uid(), created_at: new Date().toISOString(), cod_paid: false, ...r }));
      save([...rows, ...add]);
      return { data: add, error: null };
    }
    if (this.op === 'update') {
      const changed: Row[] = [];
      rows = rows.map(r => match(r) ? (changed.push({ ...r, ...this.payload }), { ...r, ...this.payload }) : r);
      save(rows);
      return { data: changed, error: null };
    }
    if (this.op === 'delete') {
      save(rows.filter(r => !match(r)));
      return { data: [], error: null };
    }
    let out = rows.filter(match);
    if (this.sortBy) {
      const { col, asc } = this.sortBy;
      out = out.sort((a, b) => String(a[col] ?? '').localeCompare(String(b[col] ?? '')) * (asc ? 1 : -1));
    }
    return { data: out, error: null };
  }
  then<A, B>(ok?: ((v: Res<Row[]>) => A | PromiseLike<A>) | null, bad?: ((e: unknown) => B | PromiseLike<B>) | null) {
    return Promise.resolve().then(() => this.run()).then(ok, bad);
  }
}

const DEMO_USER = { id: 'demo', email: 'demo@posiljko.rs', user_metadata: { ime: 'Demo', prezime: 'Prodavac', firma: 'Demo shop' } };

export function createDemoClient() {
  return {
    from: (_table: string) => new Query(),
    auth: {
      getSession: async () => ({ data: { session: { user: DEMO_USER } }, error: null }),
      signInWithPassword: async () => ({ data: { user: DEMO_USER, session: { user: DEMO_USER } }, error: null }),
      signUp: async () => ({ data: { user: DEMO_USER, session: { user: DEMO_USER } }, error: null }),
      updateUser: async ({ data }: { data: Row }) => { Object.assign(DEMO_USER.user_metadata, data); return { data: { user: DEMO_USER }, error: null }; },
      signOut: async () => { localStorage.removeItem('posiljko_demo'); location.reload(); return { error: null }; }
    }
  };
}
