import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createClient } from '@supabase/supabase-js';
import App, { type Db } from './App';
import { createDemoClient } from './demoDb';
import './styles.css';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const demo = new URLSearchParams(location.search).has('demo') || localStorage.getItem('posiljko_demo') === '1' || !url || !key;
if (demo) localStorage.setItem('posiljko_demo', '1');

const db = (demo ? createDemoClient() : createClient(url!, key!)) as unknown as Db;

createRoot(document.getElementById('root')!).render(<StrictMode><App db={db} /></StrictMode>);
