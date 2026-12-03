import { useEffect, useState, type MouseEvent } from 'react';
import { DemoModal } from './DemoModal';

/** Efekti pri skrolu: senka navigacije, pojavljivanje sekcija, paralaksa heroja i "zoom" naslov. */
function useScrollEffects() {
  useEffect(() => {
    const reduce = matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const nav = document.getElementById('nav');
    const hv = document.getElementById('herovis');
    const zsec = document.getElementById('zoomsec'), zword = document.getElementById('zoomword'), zsub = document.getElementById('zoomsub');

    const els = document.querySelectorAll('.reveal');
    let io: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window && !reduce) {
      io = new IntersectionObserver(en => en.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io!.unobserve(e.target); } }), { threshold: 0.14 });
      els.forEach(el => io!.observe(el));
    } else els.forEach(el => el.classList.add('in'));

    let raf = 0;
    const onScroll = () => {
      nav?.classList.toggle('scrolled', scrollY > 8);
      if (reduce || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = scrollY;
        if (hv) hv.style.transform = `translateY(${Math.min(y * 0.05, 34)}px) scale(${Math.max(1 - y * 0.0001, 0.95).toFixed(3)})`;
        if (zsec && zword && zsub) {
          const r = zsec.getBoundingClientRect(), total = zsec.offsetHeight - innerHeight;
          const p = Math.min(Math.max(-r.top / total, 0), 1);
          const scale = 0.34 + Math.min(p / 0.55, 1) * (1 - 0.34) + Math.max(p - 0.55, 0) * 0.5;
          zword.style.transform = `scale(${scale.toFixed(3)})`;
          zword.style.opacity = (0.3 + Math.min(p / 0.4, 1) * 0.7).toFixed(3);
          zsub.style.opacity = Math.max(0, (p - 0.5) / 0.3).toFixed(3);
        }
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { removeEventListener('scroll', onScroll); io?.disconnect(); cancelAnimationFrame(raf); };
  }, []);
}

export default function Landing() {
  const [mode, setMode] = useState<'soft' | 'ops'>('soft');
  const [demo, setDemo] = useState(false);
  const openDemo = (e: MouseEvent) => { e.preventDefault(); setDemo(true); };
  useScrollEffects();

  return (
    <>
      <nav id="nav"><div className="wrap inner">
        <div className="logo"><span className="m">P</span><span>Pošiljko</span></div>
        <div className="sp">
          <a className="nl hidem" href="#izbor">Softver ili Ops</a>
          <a className="nl hidem" href="#cene">Cene</a>
          <a className="nl" href="app/">Prijava</a>
          <a className="btn primary" href="#kontakt" onClick={openDemo}>Zakaži demo</a>
        </div>
      </div></nav>

      <header className="hero"><div className="wrap">
        <div className="eyebrow anim">POŠILJKO</div>
        <h1 className="anim a2">Porudžbine i pouzeće.<br />Konačno rešeno.</h1>
        <p className="sub anim a3">Softver koji sređuje haos — ili nas pustite da vodimo sve umesto vas. Za webshopove u Srbiji koji šalju pouzećem.</p>
        <div className="cta-row anim a4">
          <a className="btn primary big" href="#kontakt" onClick={openDemo}>Zakaži besplatan demo</a>
          <a className="btn ghost big" href="#kako">Pogledaj kako radi</a>
        </div>
      </div>
      <div className="heroviswrap">
        <div className="herovis anim a4" id="herovis">
          <div className="device">
            <div className="dchrome"><i></i><i></i><i></i><div className="durl">posiljko.rs</div></div>
            <div className="dbody">
              <div className="apptabs"><span className="on">Porudžbine</span><span>Pouzeće</span><span>Mušterije</span></div>
              <div className="mm">
                <div><div className="l">Nove</div><div className="v">7</div></div>
                <div><div className="l">Poslato</div><div className="v">12</div></div>
                <div><div className="l">Preuzeto</div><div className="v">9</div></div>
                <div><div className="l">Vraćeno</div><div className="v">1</div></div>
              </div>
              <div className="cod"><span>Pouzeće za naplatu</span><span>18.400 RSD</span></div>
              <div className="mtab">
                <div className="mrow"><div><div className="nm">Marko Jovanović</div><div className="s2">D Express · 1.890 RSD</div></div><span className="tag n">Nova</span></div>
                <div className="mrow"><div><div className="nm">Ana Petrović</div><div className="s2">BEX · 2.450 RSD</div></div><span className="tag s">Poslato</span></div>
                <div className="mrow"><div><div className="nm">Nikola Ilić</div><div className="s2">Post Express · 2.980 RSD</div></div><span className="tag p">Preuzeto</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </header>


      <section className="soft"><div className="wrap">
        <p className="stmt reveal"><span className="dim">Svaka izgubljena porudžbina je novac koji tiho curi.</span> <span className="g">Pošiljko to zaustavlja.</span></p>
      </div></section>


      <section className="zoom" id="zoomsec">
        <div className="zoomsticky">
          <div className="zoomword" id="zoomword">Sve <span className="g">pod kontrolom.</span></div>
          <div className="zoomsub" id="zoomsub">Porudžbine, kuriri i pouzeće — na jednom mestu.</div>
        </div>
      </section>


      <section id="kako"><div className="wrap">
        <div className="center" style={{ marginBottom: 'clamp(50px,8vw,90px)' }}>
          <div className="kick reveal">KAKO RADI</div>
          <h2 className="reveal">Tri stvari koje ti vraćaju pare.</h2>
        </div>

        <div className="feat">
          <div className="ftext reveal">
            <h3>Sve na jednom ekranu.</h3>
            <p>Porudžbine sa sajta, Instagrama, poruka ili ručno — sve na jednoj listi. Uvek znaš šta čeka slanje, šta je na putu, a šta je gotovo. Nijedna se više ne gubi.</p>
          </div>
          <div className="fvis reveal d1">
            <div className="mtab">
              <div className="mrow"><div><div className="nm">Marko Jovanović</div><div className="s2">HEDA balzam 100ml · 1.890 RSD</div></div><span className="tag n">Nova</span></div>
              <div className="mrow"><div><div className="nm">Ana Petrović</div><div className="s2">Drveni voz · 2.450 RSD</div></div><span className="tag s">Poslato</span></div>
              <div className="mrow"><div><div className="nm">Nikola Ilić</div><div className="s2">Poklon set · 2.980 RSD</div></div><span className="tag p">Preuzeto</span></div>
              <div className="mrow"><div><div className="nm">Milica Đorđević</div><div className="s2">Plišani meda · 1.750 RSD</div></div><span className="tag v">Vraćeno</span></div>
            </div>
          </div>
        </div>

        <div className="feat rev">
          <div className="ftext reveal">
            <h3>Znaš tačno koliko ti kurir duguje.</h3>
            <p>Pošiljko sabira pouzeće po svakom kuriru — koliko je za naplatu, a koliko već uplaćeno. Nema više „mislim da fali nešto". Vidiš svaki dinar.</p>
          </div>
          <div className="fvis tint reveal d1">
            <div className="cod" style={{ marginBottom: '16px' }}><span>Pouzeće za naplatu ovog meseca</span><span>18.400 RSD</span></div>
            <div className="barrow"><span>D Express</span><b>7.200 RSD</b></div>
            <div className="barrow"><span>BEX</span><b>6.100 RSD</b></div>
            <div className="barrow"><span>AKS</span><b>5.100 RSD</b></div>
            <div className="barrow"><span>Post Express</span><b style={{ color: 'var(--brand)' }}>Uplaćeno ✓</b></div>
          </div>
        </div>

        <div className="feat">
          <div className="ftext reveal">
            <h3>Znaš ko vraća — pre nego što pošalješ.</h3>
            <p>Mušterija koja je već vraćala pošiljku se automatski markira. Tražiš avans i ne šalješ na slepo. Manje vraćene robe o tvom trošku.</p>
          </div>
          <div className="fvis reveal d1">
            <div className="crow"><div><div className="nm" style={{ fontWeight: '600' }}>Jelena Marković</div><div className="s2" style={{ color: 'var(--ink2)', fontSize: '12.5px' }}>4 porudžbine · Čačak</div></div><span className="tag n">Nova</span></div>
            <div className="warnrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg> Već 2x vratila pošiljku — razmisli o avansu.</div>
          </div>
        </div>
      </div></section>


      <section className="soft"><div className="wrap center">
        <div className="kick reveal">POGLED IZNUTRA</div>
        <h2 className="reveal">Ovako izgleda Pošiljko.</h2>
        <div className="gal" style={{ textAlign: 'left' }}>
          <div className="gcard reveal d1">
            <div className="gt"><span className="dot"></span> Porudžbine</div>
            <div className="gb">
              <div className="mm" style={{ gridTemplateColumns: 'repeat(2,1fr)', marginBottom: '10px' }}>
                <div><div className="l">Nove</div><div className="v">7</div></div>
                <div><div className="l">Poslato</div><div className="v">12</div></div>
              </div>
              <div className="mtab">
                <div className="mrow"><div className="nm">Marko J.</div><span className="tag n">Nova</span></div>
                <div className="mrow"><div className="nm">Ana P.</div><span className="tag s">Poslato</span></div>
                <div className="mrow"><div className="nm">Nikola I.</div><span className="tag p">Preuzeto</span></div>
              </div>
            </div>
          </div>
          <div className="gcard reveal d2">
            <div className="gt"><span className="dot"></span> Pouzeće</div>
            <div className="gb">
              <div className="cod" style={{ marginBottom: '12px' }}><span>Za naplatu</span><span>18.400 RSD</span></div>
              <div className="crow"><div><div className="nm">D Express</div><div className="s2" style={{ fontSize: '11.5px', color: 'var(--ink2)' }}>3 preuzeto</div></div><span className="pill due">7.200 RSD</span></div>
              <div className="crow"><div><div className="nm">BEX</div><div className="s2" style={{ fontSize: '11.5px', color: 'var(--ink2)' }}>2 preuzeto</div></div><span className="pill due">6.100 RSD</span></div>
              <div className="crow"><div><div className="nm">Post Express</div><div className="s2" style={{ fontSize: '11.5px', color: 'var(--ink2)' }}>4 preuzeto</div></div><span className="pill paid">Uplaćeno</span></div>
            </div>
          </div>
          <div className="gcard reveal d3">
            <div className="gt"><span className="dot"></span> Mušterije</div>
            <div className="gb">
              <div className="crow"><div><div className="nm">Jelena M. <span style={{ color: 'var(--vra-tx)' }}>⚠ 2x</span></div><div className="s2" style={{ fontSize: '11.5px', color: 'var(--ink2)' }}>Čačak</div></div><b>0 RSD</b></div>
              <div className="crow"><div><div className="nm">Nikola I.</div><div className="s2" style={{ fontSize: '11.5px', color: 'var(--ink2)' }}>Kragujevac</div></div><b>5.960 RSD</b></div>
              <div className="crow"><div><div className="nm">Milica Đ.</div><div className="s2" style={{ fontSize: '11.5px', color: 'var(--ink2)' }}>Beograd</div></div><b>3.500 RSD</b></div>
            </div>
          </div>
        </div>
      </div></section>


      <section id="izbor"><div className="wrap center">
        <div className="kick reveal">DVA NAČINA</div>
        <h2 className="reveal">Radi sam — ili pusti nas.</h2>
        <p className="h2sub reveal d1">Pređi mišem preko opcije (ili je dodirni) da vidiš kako to izgleda.</p>

        <div className="compare reveal d1">
          <div className="cstage">

            <div className={`cpanel ${mode === 'soft' ? 'on' : ''}`}>
              <div className="cvis">
                <div className="device">
                  <div className="dchrome"><i></i><i></i><i></i><div className="durl">posiljko.rs/app</div></div>
                  <div className="dbody">
                    <div className="apptabs"><span className="on">Porudžbine</span><span>Pouzeće</span></div>
                    <div className="mtab">
                      <div className="mrow"><div className="nm">Marko J.</div><span className="tag n">Nova</span></div>
                      <div className="mrow"><div className="nm">Ana P.</div><span className="tag s">Poslato</span></div>
                      <div className="mrow"><div className="nm">Nikola I.</div><span className="tag p">Preuzeto</span></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="cinfo">
                <h4>Koristiš sam</h4>
                <p>Ti unosiš porudžbine, praviš nalepnice i pratiš pouzeće — sve na jednom mestu, u par klikova. Alat radi, ti ga vodiš.</p>
                <div className="big">€29 / mesec</div>
              </div>
            </div>

            <div className={`cpanel ${mode === 'ops' ? 'on' : ''}`}>
              <div className="cvis">
                <div className="report">
                  <div className="rh">NEDELJNI IZVEŠTAJ · PONEDELJAK</div>
                  <div className="rrow"><span>Uneto porudžbina</span><b>84</b></div>
                  <div className="rrow"><span>Poslato</span><b>71</b></div>
                  <div className="rrow"><span>Preuzeto</span><b style={{ color: 'var(--brand)' }}>63</b></div>
                  <div className="rrow"><span>Vraćeno</span><b style={{ color: 'var(--vra-tx)' }}>5</b></div>
                  <div className="rrow"><span>Naplaćeno pouzeće</span><b>218.400 RSD</b></div>
                  <div className="warnrow" style={{ marginTop: '14px' }}>Sve smo uradili umesto tebe.</div>
                </div>
              </div>
              <div className="cinfo">
                <h4>Vodimo mi</h4>
                <p>Ti se baviš samo prodajom. Mi unosimo porudžbine, pravimo nalepnice, pratimo pošiljke i pouzeće, i šaljemo ti nedeljni izveštaj o novcu.</p>
                <div className="big">€150 / mesec</div>
              </div>
            </div>
          </div>

          <div className="cswitch">
            <button className={`cbtn ${mode === 'soft' ? 'on' : ''}`} onMouseEnter={() => setMode('soft')} onClick={() => setMode('soft')}>
              <div className="ct">Softver</div><div className="cn">Koristim sam</div><div className="cd">Ti vodiš alat · €29/mes</div>
            </button>
            <button className={`cbtn ${mode === 'ops' ? 'on' : ''}`} onMouseEnter={() => setMode('ops')} onClick={() => setMode('ops')}>
              <div className="ct">Usluga</div><div className="cn">Pošiljko Ops</div><div className="cd">Mi vodimo sve · €150/mes</div>
            </button>
          </div>
          <p className="hint">Pređi preko kartice da promeniš prikaz.</p>
        </div>
      </div></section>


      <section className="soft center"><div className="wrap narrow">
        <div className="kick reveal">POŠILJKO OPS</div>
        <h2 className="reveal">Šta sve radimo umesto tebe.</h2>
        <div className="ba" style={{ marginTop: '40px' }}>
          <div className="col after" style={{ gridColumn: '1/-1', textAlign: 'left' }}>
            <ul style={{ gridTemplateColumns: '1fr 1fr', display: 'grid', gap: '14px 30px' }}>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Unos porudžbina sa Instagrama, Facebooka, Excela ili Shopifyja</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Priprema i štampa nalepnica</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Praćenje statusa svake pošiljke</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Pregled neuručenih i vraćenih paketa</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Oznaka kupaca koji često ne preuzimaju</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Nedeljni izveštaj: poslato, vraćeno, naplaćeno</li>
            </ul>
          </div>
        </div>
        <div className="cta-row reveal" style={{ justifyContent: 'center', marginTop: '36px' }}>
          <a className="btn primary big" href="#kontakt" onClick={openDemo}>Zakaži besplatan pregled</a>
        </div>
      </div></section>


      <section id="cene"><div className="wrap center">
        <div className="kick reveal">CENE</div>
        <h2 className="reveal">Izaberi kako ti odgovara.</h2>
        <p className="h2sub reveal d1">Koristi alat sam, ili pusti nas da vodimo sve umesto tebe.</p>
        <div className="prices reveal d1">
          <div className="pcard">
            <div className="pt">Softver</div>
            <div className="pn">Pošiljko</div>
            <div className="pp">€29<span> / mesec</span></div>
            <div className="pmeta">Ti koristiš alat sam · 14 dana besplatno</div>
            <ul>
              <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Neograničeno porudžbina i mušterija</li>
              <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Pouzeće po svakom kuriru</li>
              <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Nalepnice, izveštaji, izvoz</li>
              <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Besplatno postavljanje</li>
            </ul>
            <a className="btn outline" href="#kontakt" onClick={openDemo}>Probaj besplatno</a>
          </div>
          <div className="pcard hot">
            <div className="pribbon">MI RADIMO SVE</div>
            <div className="pt">Usluga</div>
            <div className="pn">Pošiljko Ops</div>
            <div className="pp">€150<span> / mesec</span></div>
            <div className="pmeta">po web-shopu · + jednokratno podešavanje od €99</div>
            <ul>
              <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Sve iz softvera — plus mi to vodimo</li>
              <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Unosimo porudžbine i pravimo nalepnice</li>
              <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Pratimo pošiljke i pouzeće umesto tebe</li>
              <li><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Nedeljni izveštaj o novcu i paketima</li>
            </ul>
            <a className="btn primary" href="#kontakt" onClick={openDemo}>Zakaži pregled</a>
          </div>
        </div>
        <p className="pilotnote reveal">Za prve klijente: pilot period po specijalnoj ceni. Bez ugovora — prekineš kad hoćeš.</p>
      </div></section>


      <section className="soft"><div className="wrap center">
        <div className="kick reveal">PRE I POSLE</div>
        <h2 className="reveal">Isti posao, upola manje nerava.</h2>
        <div className="ba reveal d1">
          <div className="col before">
            <h4>BEZ POŠILJKA</h4>
            <ul>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b23a2e" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg> Porudžbine razbacane po porukama</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b23a2e" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg> Ručno prekucavanje za svaku pošiljku</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b23a2e" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg> Ne znaš koliko pouzeća fali</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#b23a2e" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg> Šalješ vraćačima na slepo</li>
            </ul>
          </div>
          <div className="col after">
            <h4>SA POŠILJKOM</h4>
            <ul>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Sve porudžbine na jednom ekranu</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Pouzeće tačno, po svakom kuriru</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Vraćači automatski markirani</li>
              <li><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--brand)" strokeWidth="2.5"><path d="M20 6 9 17l-5-5"/></svg> Ili — mi vodimo sve umesto tebe</li>
            </ul>
          </div>
        </div>
      </div></section>


      <section><div className="wrap narrow">
        <div className="center" style={{ marginBottom: '40px' }}>
          <div className="kick reveal">PITANJA</div>
          <h2 className="reveal">Ono što te verovatno zanima.</h2>
        </div>
        <div className="reveal d1">
          <details open><summary>Koja je razlika između softvera i Ops usluge?</summary><div className="a">Softver koristiš sam — ti unosiš porudžbine i vodiš sve kroz Pošiljko. Kod Ops usluge to radimo mi umesto tebe: unos, nalepnice, praćenje, pouzeće i nedeljni izveštaj. Ti se baviš samo prodajom.</div></details>
          <details><summary>Treba li mi sajt?</summary><div className="a">Ne. Radi i ako prodaješ preko Instagrama, Facebooka ili poruka — porudžbine se jednostavno unose, a Pošiljko drži evidenciju.</div></details>
          <details><summary>Radi li sa mojim kurirom?</summary><div className="a">Da, sa svakim. Pošiljku praviš (ili mi pravimo) kod tvog kurira, a tracking broj se upisuje u Pošiljko da sve stoji na jednom mestu.</div></details>
          <details><summary>Za koga se Ops isplati?</summary><div className="a">Za shopove sa realnim obimom porudžbina, gde vođenje pouzeća i pošiljki oduzima sate svakog dana. Njima Ops vraća vreme i sprečava gubitke. Za sasvim male, softver za €29 je dovoljan.</div></details>
          <details><summary>Šta je sa mojim podacima?</summary><div className="a">Svaki nalog vidi isključivo svoje porudžbine. Podaci su odvojeni i dostupni samo tebi (i nama, ako biraš Ops uslugu).</div></details>
        </div>
      </div></section>


      <section className="final center" id="kontakt"><div className="wrap narrow">
        <h2 className="reveal">Pokažemo ti uživo za 5 minuta.</h2>
        <p className="h2sub reveal d1">Vidiš kako radi na primeru svoje prodavnice, pa biraš: koristiš sam ili vodimo mi. Ostavi podatke ili nas kontaktiraj direktno.</p>
        <div className="cta-row reveal d1" style={{ justifyContent: 'center', marginTop: '32px' }}>
          <a className="btn primary big" href="#" onClick={openDemo}>Zakaži besplatan demo</a>
        </div>
        <div className="contact-btns reveal d2">
          <a className="btn ghost" href="viber://chat?number=%2B381642494445">Viber</a>
          <a className="btn ghost" href="https://wa.me/381642494445">WhatsApp</a>
          <a className="btn ghost" href="mailto:davidmarkovic952@gmail.com?subject=Pošiljko%20demo">Email</a>
        </div>
      </div></section>

      <footer><div className="wrap inner">
        <div className="logo"><span className="m">P</span><span>Pošiljko</span></div>
        <span>Porudžbine i pouzeće za webshopove u Srbiji · Provento Solutions</span>
      </div></footer>
      <DemoModal open={demo} onClose={() => setDemo(false)} />
    </>
  );
}
