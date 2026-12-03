import { useEffect, useState } from 'react';

const ENDPOINT = 'https://formsubmit.co/ajax/davidmarkovic952@gmail.com';
type Fields = { name: string; shop: string; phone: string; email: string; msg: string };

export function DemoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [f, setF] = useState<Fields>({ name: '', shop: '', phone: '', email: '', msg: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [err, setErr] = useState('');

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [onClose]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF(p => ({ ...p, [k]: e.target.value }));
  const submit = async () => {
    const v = Object.fromEntries(Object.entries(f).map(([k, x]) => [k, x.trim()])) as Fields;
    if (!v.name || !v.shop || !v.phone) return setErr('Popuni ime, radnju i telefon.');
    setErr(''); setState('sending');
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: 'Nova prijava — Pošiljko demo', Ime: v.name, Radnja: v.shop, Telefon: v.phone,
          Email: v.email || '(nije uneto)', Poruka: v.msg || '(nema)', _template: 'table',
          _autoresponse: 'Hvala na prijavi za Pošiljko! Javimo se uskoro da zakažemo demo (5 min). - Pošiljko'
        })
      });
      if (!r.ok) throw new Error('fail');
      setState('done');
    } catch {
      setState('idle'); setErr('Nešto nije uspelo. Probaj ponovo ili nam piši na Viber.');
    }
  };

  return (
    <>
      <div className={`demodim ${open ? 'on' : ''}`} onClick={onClose} />
      <div className={`demomodal ${open ? 'on' : ''}`} role="dialog" aria-modal="true">
        <button className="democlose" onClick={onClose} aria-label="Zatvori">×</button>
        {state === 'done' ? (
          <div className="demookok">
            <div className="okmark">✓</div>
            <h3>Hvala!</h3>
            <p className="demosub" style={{ marginTop: 8 }}>Primili smo tvoju prijavu i javimo se uskoro da zakažemo demo.</p>
            <button className="btn ghost" onClick={onClose} style={{ marginTop: 4 }}>Zatvori</button>
          </div>
        ) : (
          <div>
            <h3>Zakaži besplatan demo</h3>
            <p className="demosub">Ostavi podatke — javimo se da ti pokažemo Pošiljko (5 min) i predložimo šta ti se najviše isplati.</p>
            <div className="dfield"><label>Ime i prezime *</label><input type="text" value={f.name} onChange={set('name')} /></div>
            <div className="dfield"><label>Naziv radnje / Instagram *</label><input type="text" value={f.shop} onChange={set('shop')} /></div>
            <div className="dfield"><label>Telefon *</label><input type="tel" value={f.phone} onChange={set('phone')} /></div>
            <div className="dfield"><label>Email</label><input type="email" value={f.email} onChange={set('email')} /></div>
            <div className="dfield"><label>Šta prodaješ / koliko porudžbina mesečno? (opciono)</label><textarea value={f.msg} onChange={set('msg')} /></div>
            {err && <p className="derr" style={{ display: 'block' }}>{err}</p>}
            <button className="btn primary big" style={{ width: '100%' }} disabled={state === 'sending'} onClick={submit}>
              {state === 'sending' ? 'Šaljem…' : 'Pošalji prijavu'}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
