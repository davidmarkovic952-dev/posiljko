import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Landing from './Landing';
import '../landing.css';

document.documentElement.classList.add('js');
createRoot(document.getElementById('root')!).render(<StrictMode><Landing /></StrictMode>);
