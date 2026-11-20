import { createClient } from '@supabase/supabase-js';
import * as Domain from '../domain/orders';
import { createDemoClient } from './demoDb';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const demo = new URLSearchParams(location.search).has('demo') || localStorage.getItem('posiljko_demo') === '1' || !url || !key;
if (demo) localStorage.setItem('posiljko_demo', '1');

declare global { interface Window { PosiljkoDomain: typeof Domain; createPosiljkoDb: () => unknown; POSILJKO_DEMO: boolean } }
window.PosiljkoDomain = Domain;
window.POSILJKO_DEMO = demo;
window.createPosiljkoDb = () => (demo ? createDemoClient() : createClient(url!, key!));

await import('./ui.js');
