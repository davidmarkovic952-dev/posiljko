
var nav=document.getElementById('nav');
  addEventListener('scroll',function(){ nav.classList.toggle('scrolled', window.scrollY>8); },{passive:true});

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(en){ en.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }); },{threshold:.14});
    els.forEach(function(el){ io.observe(el); });
  } else { els.forEach(function(el){ el.classList.add('in'); }); }

  // hero subtle parallax
  var hv=document.getElementById('herovis'), ticking=false;
  if(hv && !reduce){
    addEventListener('scroll',function(){
      if(ticking) return; ticking=true;
      requestAnimationFrame(function(){
        var y=window.scrollY;
        hv.style.transform='translateY('+Math.min(y*0.05,34)+'px) scale('+Math.max(1-y*0.0001,0.95).toFixed(3)+')';
        ticking=false;
      });
    },{passive:true});
  }

  // scroll-zoom pinned moment
  var zsec=document.getElementById('zoomsec'), zword=document.getElementById('zoomword'), zsub=document.getElementById('zoomsub'), zt=false;
  if(zsec && zword && !reduce){
    var onZoom=function(){
      if(zt) return; zt=true;
      requestAnimationFrame(function(){
        var r=zsec.getBoundingClientRect(), vh=window.innerHeight;
        var total=zsec.offsetHeight - vh;
        var p=Math.min(Math.max((-r.top)/total,0),1);
        var scale=0.34 + Math.min(p/0.55,1)*(1-0.34) + Math.max(p-0.55,0)*0.5;
        zword.style.transform='scale('+scale.toFixed(3)+')';
        zword.style.opacity=(0.3+Math.min(p/0.4,1)*0.7).toFixed(3);
        zsub.style.opacity=(Math.max(0,(p-0.5)/0.3)).toFixed(3);
        zt=false;
      });
    };
    addEventListener('scroll',onZoom,{passive:true}); onZoom();
  }

  // compare toggle
  function setCompare(mode){
    document.querySelectorAll('.cpanel').forEach(function(p){ p.classList.toggle('on', p.dataset.panel===mode); });
    document.querySelectorAll('.cbtn').forEach(function(b){ b.classList.toggle('on', b.dataset.mode===mode); });
  }

  // demo form
  function openDemo(){document.getElementById('demodim').classList.add('on');document.getElementById('demomodal').classList.add('on');}
  function closeDemo(){document.getElementById('demodim').classList.remove('on');document.getElementById('demomodal').classList.remove('on');}
  async function submitDemo(){
    var name=document.getElementById('d-name').value.trim();
    var shop=document.getElementById('d-shop').value.trim();
    var phone=document.getElementById('d-phone').value.trim();
    var email=document.getElementById('d-email').value.trim();
    var msg=document.getElementById('d-msg').value.trim();
    var err=document.getElementById('d-err');
    if(!name||!shop||!phone){ err.textContent='Popuni ime, radnju i telefon.'; err.style.display='block'; return; }
    err.style.display='none';
    var btn=document.getElementById('d-submit'); btn.disabled=true; btn.textContent='Šaljem...';
    try{
      var r=await fetch("https://formsubmit.co/ajax/davidmarkovic952@gmail.com",{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify({
          _subject:"Nova prijava — Posiljko demo",
          Ime:name, Radnja:shop, Telefon:phone, Email:(email||"(nije uneto)"), Poruka:(msg||"(nema)"),
          _template:"table",
          _autoresponse:"Hvala na prijavi za Posiljko! Javimo se uskoro da zakazemo demo (5 min). - Posiljko"
        })
      });
      if(r.ok){ document.getElementById('demoform').style.display='none'; document.getElementById('demookok').style.display='block'; }
      else { throw new Error('fail'); }
    }catch(e){
      btn.disabled=false; btn.textContent='Pošalji prijavu';
      err.textContent='Nešto nije uspelo. Probaj ponovo ili nam piši na Viber.'; err.style.display='block';
    }
  }

  Object.assign(window, { openDemo, closeDemo, setCompare, submitDemo });
export {};
