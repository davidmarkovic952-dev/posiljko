var D = window.PosiljkoDomain;

  var LANG = 'sr';
  try{ var _sv=localStorage.getItem('posiljko_lang'); if(_sv==='en'||_sv==='sr') LANG=_sv; }catch(e){}
  var I18N = {
    'setup.title':{sr:'Još jedan korak 👋', en:'One more step 👋'},
    'setup.body':{sr:'Upiši <code>SUPABASE_URL</code> i <code>SUPABASE_ANON_KEY</code> na vrhu skripte.', en:'Enter <code>SUPABASE_URL</code> and <code>SUPABASE_ANON_KEY</code> at the top of the script.'},
    'nav.signout':{sr:'Odjava', en:'Log out'},
    'nav.pocetna':{sr:'Početna', en:'Home'},
    'nav.analitika':{sr:'Izveštaji', en:'Reports'},
    'settings.title':{sr:'Podešavanja', en:'Settings'},
    'tab.orders':{sr:'Porudžbine', en:'Orders'},
    'tab.cod':{sr:'Pouzeće', en:'COD'},
    'tab.customers':{sr:'Mušterije', en:'Customers'},
    'tb.search':{sr:'Pretraga po imenu ili telefonu…', en:'Search by name or phone…'},
    'sort.new':{sr:'Najnovije', en:'Newest'},
    'sort.old':{sr:'Najstarije', en:'Oldest'},
    'sort.amount':{sr:'Iznos ↓', en:'Amount ↓'},
    'sort.name':{sr:'Ime A–Ž', en:'Name A–Z'},
    'tb.csv':{sr:'CSV', en:'CSV'},
    'tb.new':{sr:'Nova porudžbina', en:'New order'},
    'tb.labels':{sr:'Štampaj nalepnice', en:'Print labels'},
    'th.orderno':{sr:'Br. porudžbine', en:'Order no.'},
    'th.customer':{sr:'Kupac', en:'Customer'},
    'th.city':{sr:'Grad', en:'City'},
    'th.value':{sr:'Vrednost', en:'Value'},
    'col.pouzece':{sr:'Pouzeće', en:'COD'},
    'th.courier':{sr:'Kurir', en:'Courier'},
    'th.status':{sr:'Status', en:'Status'},
    'th.date':{sr:'Datum', en:'Date'},
    'th.method':{sr:'Način plaćanja', en:'Payment'},
    'pay.cod':{sr:'Pouzeće', en:'COD'},
    'kpi.total':{sr:'Ukupno porudžbina', en:'Total orders'},
    'kpi.cod':{sr:'Pouzeće — ukupno', en:'COD — total'},
    'kpi.paid':{sr:'Isplaćeno', en:'Paid out'},
    'dash.today':{sr:'Porudžbine danas', en:'Orders today'},
    'dash.codPending':{sr:'Pouzeće na čekanju', en:'COD pending'},
    'dash.paidPeriod':{sr:'Isplaćeno (period)', en:'Paid out (period)'},
    'dash.returnRate':{sr:'Stopa povraćaja', en:'Return rate'},
    'dash.vsYesterday':{sr:'u odnosu na juče', en:'vs yesterday'},
    'dash.vsPrev':{sr:'u odnosu na prošli period', en:'vs previous period'},
    'dash.trend':{sr:'Porudžbine u poslednjih 30 dana', en:'Orders in the last 30 days'},
    'dash.recent':{sr:'Skorije porudžbine', en:'Recent orders'},
    'dash.viewAll':{sr:'Pogledaj sve →', en:'View all →'},
    'dash.quick':{sr:'Danas — brzi pregled', en:'Today — quick view'},
    'dash.statusDist':{sr:'Status porudžbina', en:'Order status'},
    'dash.newOrders':{sr:'Nove porudžbine', en:'New orders'},
    'dash.codToCollect':{sr:'Pouzeće za preuzimanje', en:'COD to collect'},
    'dash.deliveredOrders':{sr:'Isporučene porudžbine', en:'Delivered orders'},
    'dash.returns':{sr:'Povraćaji', en:'Returns'},
    'dash.total':{sr:'ukupno', en:'total'},
    'dash.empty':{sr:'Još nema podataka. Ubaci demo porudžbine da vidiš kako izgleda:', en:'No data yet. Add demo orders to see how it looks:'},
    'cod.h':{sr:'Usaglašavanje pouzeća po kuriru', en:'COD reconciliation by courier'},
    'cod.desc':{sr:'Preuzete porudžbine čije pouzeće kurir treba da ti vrati. Označi „uplaćeno" kad ti pare stvarno legnu.', en:'Delivered orders whose COD the courier still owes you. Mark "paid" when the money actually lands.'},
    'cust.h':{sr:'Mušterije', en:'Customers'},
    'cust.desc':{sr:'Automatski markira ko je već vraćao pošiljku — signal da tražiš avans pre slanja.', en:'Automatically flags who has returned a package before — a signal to ask for a deposit.'},
    'an.all':{sr:'Sve vreme', en:'All time'},
    'an.30':{sr:'Poslednjih 30 dana', en:'Last 30 days'},
    'an.month':{sr:'Ovaj mesec', en:'This month'},
    'au.ime':{sr:'Ime *', en:'First name *'},
    'au.prezime':{sr:'Prezime *', en:'Last name *'},
    'au.firma':{sr:'Naziv firme / radnje <span style="font-weight:400">(opciono)</span>', en:'Company / shop name <span style="font-weight:400">(optional)</span>'},
    'au.tel':{sr:'Telefon *', en:'Phone *'},
    'au.email':{sr:'Email *', en:'Email *'},
    'au.pass':{sr:'Lozinka *', en:'Password *'},
    'au.passph':{sr:'min. 6 karaktera', en:'min. 6 characters'},
    'auth.signinTitle':{sr:'Prijava', en:'Sign in'},
    'auth.signupTitle':{sr:'Registracija', en:'Sign up'},
    'auth.signinSub':{sr:'Uđi u svoj Pošiljko nalog.', en:'Sign in to your Pošiljko account.'},
    'auth.signupSub':{sr:'Napravi svoj Pošiljko nalog.', en:'Create your Pošiljko account.'},
    'auth.signinBtn':{sr:'Prijavi se', en:'Sign in'},
    'auth.signupBtn':{sr:'Registruj se', en:'Sign up'},
    'auth.noAcc':{sr:'Nemaš nalog?', en:'No account?'},
    'auth.hasAcc':{sr:'Već imaš nalog?', en:'Already have an account?'},
    'auth.toSignup':{sr:'Registruj se', en:'Sign up'},
    'auth.toSignin':{sr:'Prijavi se', en:'Sign in'},
    'auth.needCreds':{sr:'Unesi email i lozinku.', en:'Enter email and password.'},
    'auth.needFields':{sr:'Popuni ime, prezime i telefon.', en:'Fill in first name, last name and phone.'},
    'auth.pass6':{sr:'Lozinka mora imati bar 6 karaktera.', en:'Password must be at least 6 characters.'},
    'auth.confirm':{sr:'Poslali smo ti mejl za potvrdu naloga. Potvrdi pa se prijavi.', en:'We\'ve sent you a confirmation email. Confirm it, then sign in.'},
    'orders.empty':{sr:'Nema porudžbina za izabrani filter.', en:'No orders for the selected filter.'},
    'warn.returned':{sr:'Ranije vraćao', en:'Returned before'},
    'f.sve':{sr:'Sve', en:'All'},
    's.nova':{sr:'Nova', en:'New'},
    's.poslato':{sr:'Poslato', en:'Sent'},
    's.preuzeto':{sr:'Preuzeto', en:'Delivered'},
    's.vraceno':{sr:'Vraćeno', en:'Returned'},
    's.otkazano':{sr:'Otkazano', en:'Cancelled'},
    'cod.emptyList':{sr:'Još nema preuzetih porudžbina za usaglašavanje.', en:'No delivered orders to reconcile yet.'},
    'cod.due':{sr:'Za naplatu', en:'To collect'},
    'cod.markPaid':{sr:'Označi uplaćeno', en:'Mark as paid'},
    'cod.allPaid':{sr:'Sve uplaćeno', en:'All paid'},
    'cod.settled':{sr:'Isplaćeno', en:'Paid'},
    'cod.delivered':{sr:'preuzeto', en:'delivered'},
    'cod.collected':{sr:'naplaćeno', en:'collected'},
    'cust.empty':{sr:'Još nema mušterija.', en:'No customers yet.'},
    'cust.orders':{sr:'porudžbina', en:'orders'},
    'cust.returnedX':{sr:'x vraćao', en:'x returned'},
    'an.totalOrders':{sr:'Ukupno porudžbina', en:'Total orders'},
    'an.success':{sr:'Uspešnost isporuke', en:'Delivery success'},
    'an.deliveredReturned':{sr:'{a} isporučeno / {b} vraćeno', en:'{a} delivered / {b} returned'},
    'an.returnRate':{sr:'Stopa vraćanja', en:'Return rate'},
    'an.ofCompleted':{sr:'od završenih pošiljki', en:'of completed shipments'},
    'an.aov':{sr:'Prosečna porudžbina', en:'Average order'},
    'an.perDelivered':{sr:'po isporučenoj', en:'per delivered'},
    'an.revenue':{sr:'Promet (isporučeno)', en:'Revenue (delivered)'},
    'an.codCollected':{sr:'Naplaćeno pouzeće', en:'COD collected'},
    'an.inProgress':{sr:'U toku', en:'In progress'},
    'an.newPlusSent':{sr:'nove + poslato', en:'new + sent'},
    'an.cancelled':{sr:'Otkazano', en:'Cancelled'},
    'an.couriers':{sr:'Kuriri', en:'Couriers'},
    'an.couriersDesc':{sr:'Učinak po kuriru — isporuke, vraćanja i naplaćeno pouzeće.', en:'Performance by courier — deliveries, returns and COD collected.'},
    'an.ordersUnit':{sr:'porudžbina', en:'orders'},
    'an.deliveredUnit':{sr:'isporučeno', en:'delivered'},
    'an.returnedUnit':{sr:'vraćeno', en:'returned'},
    'an.returnPct':{sr:'vraćanje', en:'returns'},
    'an.noData':{sr:'Nema podataka.', en:'No data.'},
    'an.trend':{sr:'Trend porudžbina (6 meseci)', en:'Order trend (6 months)'},
    'an.topCities':{sr:'Top gradovi', en:'Top cities'},
    'an.noCityData':{sr:'Nema podataka o gradovima.', en:'No city data yet.'},
    'an.statusDist':{sr:'Raspodela statusa', en:'Status breakdown'},
    'an.emptyHint':{sr:'Još nema podataka za izveštaje. Ubaci demo porudžbine da vidiš grafikone:', en:'No data for reports yet. Add demo orders to see the charts:'},
    'welcome':{sr:'Dobrodošao,', en:'Welcome,'},
    'welcome.sub':{sr:'Prati porudžbine, pouzeće i isporuke na jednom mestu.', en:'Track orders, COD and deliveries in one place.'},
    'demo.add':{sr:'Ubaci demo porudžbine', en:'Add demo orders'},
    'demo.remove':{sr:'Ukloni demo', en:'Remove demo'},
    'demo.hint':{sr:'Nemaš još porudžbina. Dodaj prvu ručno ili ubaci demo da vidiš kako sve izgleda:', en:'No orders yet. Add your first one manually, or load demo data to see how it all looks:'},
    'demo.added':{sr:'Ubačene demo porudžbine — probaj sve funkcije.', en:'Demo orders added — try out every feature.'},
    'demo.removed':{sr:'Demo porudžbine uklonjene.', en:'Demo orders removed.'},
    'bulk.noLabels':{sr:'Nema preuzetih/poslatih porudžbina sa tracking brojem za štampu.', en:'No delivered/sent orders with a tracking number to print.'},
    'd.order':{sr:'Porudžbina', en:'Order'},
    'd.flagPre':{sr:'Ova mušterija je već ', en:'This customer has already returned '},
    'd.flagPost':{sr:'x vratila pošiljku — razmisli o avansu.', en:'x — consider asking for a deposit.'},
    'd.cod':{sr:'Pouzeće', en:'COD'},
    'd.paid':{sr:'Uplaćeno', en:'Paid'},
    'd.toCollect':{sr:'Za naplatu', en:'To collect'},
    'd.call':{sr:'Pozovi', en:'Call'},
    'd.customer':{sr:'Kupac', en:'Customer'},
    'd.phone':{sr:'Telefon', en:'Phone'},
    'd.address':{sr:'Adresa', en:'Address'},
    'd.city':{sr:'Grad', en:'City'},
    'd.item':{sr:'Artikal', en:'Item'},
    'd.amount':{sr:'Iznos', en:'Amount'},
    'd.courier':{sr:'Kurir', en:'Courier'},
    'd.tracking':{sr:'Tracking broj (kurir)', en:'Tracking number (courier)'},
    'd.notEntered':{sr:'— nije upisan —', en:'— not entered —'},
    'd.note':{sr:'Napomena', en:'Note'},
    'd.copyCourier':{sr:'Kopiraj podatke za kurira', en:'Copy details for courier'},
    'd.setTracking':{sr:'Upiši tracking broj (kurir)', en:'Enter tracking number (courier)'},
    'd.printLabel':{sr:'Štampaj nalepnicu', en:'Print label'},
    'd.makeInvoice':{sr:'Napravi račun / profakturu', en:'Create invoice / proforma'},
    'd.codNotPaid':{sr:'Označi pouzeće kao NE uplaćeno', en:'Mark COD as NOT paid'},
    'd.codPaid':{sr:'Označi pouzeće kao uplaćeno', en:'Mark COD as paid'},
    'd.changeStatus':{sr:'Promeni status', en:'Change status'},
    'd.other':{sr:'Ostalo', en:'Other'},
    'd.edit':{sr:'Izmeni', en:'Edit'},
    'd.delete':{sr:'Obriši', en:'Delete'},
    'd.close':{sr:'Zatvori', en:'Close'},
    'cc.recipient':{sr:'Primalac: ', en:'Recipient: '},
    'cc.phone':{sr:'Telefon: ', en:'Phone: '},
    'cc.address':{sr:'Adresa: ', en:'Address: '},
    'cc.city':{sr:'Grad: ', en:'City: '},
    'cc.contents':{sr:'Sadržaj: ', en:'Contents: '},
    'cc.cod':{sr:'Otkup (pouzeće): ', en:'COD amount: '},
    'cc.courier':{sr:'Kurir: ', en:'Courier: '},
    'cc.copied':{sr:'Podaci kopirani — nalepi na kurirski sajt.', en:'Details copied — paste into the courier site.'},
    'cc.copyFail':{sr:'Kopiranje nije uspelo.', en:'Copy failed.'},
    'cc.copyNo':{sr:'Kopiranje nije podržano u ovom pregledaču.', en:'Copy not supported in this browser.'},
    'form.dictate':{sr:'Diktiraj', en:'Dictate'},
    'form.editTitle':{sr:'Izmeni porudžbinu', en:'Edit order'},
    'form.newTitle':{sr:'Nova porudžbina', en:'New order'},
    'form.voiceHint':{sr:'Klikni mikrofon pored polja da diktiraš glasom.', en:'Click the mic next to a field to dictate by voice.'},
    'form.err':{sr:'Popuni ime, artikal i iznos.', en:'Fill in name, item and amount.'},
    'form.customer':{sr:'Kupac *', en:'Customer *'},
    'form.phone':{sr:'Telefon', en:'Phone'},
    'form.amount':{sr:'Iznos (RSD) *', en:'Amount (RSD) *'},
    'form.street':{sr:'Ulica i broj', en:'Street and number'},
    'form.streetPh':{sr:'npr. Kralja Petra 12', en:'e.g. Kralja Petra 12'},
    'form.city':{sr:'Grad', en:'City'},
    'form.cityPh':{sr:'Izaberi ili upiši', en:'Choose or type'},
    'form.postal':{sr:'Poštanski broj', en:'Postal code'},
    'form.postalPh':{sr:'npr. 32250', en:'e.g. 32250'},
    'form.item':{sr:'Artikal *', en:'Item *'},
    'form.courier':{sr:'Kurir', en:'Courier'},
    'form.status':{sr:'Status', en:'Status'},
    'form.trackingPh':{sr:'broj koji ti da kurir', en:'number the courier gives you'},
    'form.note':{sr:'Napomena', en:'Note'},
    'form.save':{sr:'Sačuvaj', en:'Save'},
    't.saved':{sr:'Porudžbina sačuvana.', en:'Order saved.'},
    't.err':{sr:'Greška: ', en:'Error: '},
    't.markedPaid':{sr:'Označeno kao uplaćeno: ', en:'Marked as paid: '},
    't.confirmDelete':{sr:'Obrisati ovu porudžbinu?', en:'Delete this order?'},
    't.deleted':{sr:'Porudžbina obrisana.', en:'Order deleted.'},
    't.promptTracking':{sr:'Upiši tracking broj koji ti je dao kurir (D Express, BEX…):', en:'Enter the tracking number the courier gave you (D Express, BEX…):'},
    't.csvFail':{sr:'Izvoz nije uspeo.', en:'Export failed.'},
    'lbl.head':{sr:'POŠILJKA · POUZEĆE', en:'SHIPMENT · COD'},
    'lbl.recipient':{sr:'Primalac', en:'Recipient'},
    'lbl.phone':{sr:'Telefon', en:'Phone'},
    'lbl.address':{sr:'Adresa', en:'Address'},
    'lbl.city':{sr:'Grad', en:'City'},
    'lbl.contents':{sr:'Sadržaj', en:'Contents'},
    'lbl.courier':{sr:'Kurir', en:'Courier'},
    'lbl.cod':{sr:'Otkup (pouzeće)', en:'COD amount'},
    'lbl.print':{sr:'Štampaj', en:'Print'},
    'lbl.close':{sr:'Zatvori', en:'Close'},
    'inv.yourCompany':{sr:'Vaša firma', en:'Your company'},
    'inv.contact':{sr:'Kontakt: ', en:'Contact: '},
    'inv.tel':{sr:'Tel: ', en:'Tel: '},
    'inv.bank':{sr:'Žiro račun: ', en:'Bank account: '},
    'inv.tip':{sr:'Savet: popuni podatke firme u Podešavanjima da se prikažu na računu.', en:'Tip: fill in your company details in Settings to show them on the invoice.'},
    'inv.title':{sr:'RAČUN', en:'INVOICE'},
    'inv.no':{sr:'Broj: ', en:'No: '},
    'inv.date':{sr:'Datum: ', en:'Date: '},
    'inv.buyer':{sr:'Kupac', en:'Bill to'},
    'inv.rbr':{sr:'R.br.', en:'#'},
    'inv.name':{sr:'Naziv', en:'Description'},
    'inv.qty':{sr:'Kol.', en:'Qty'},
    'inv.price':{sr:'Cena', en:'Price'},
    'inv.amount':{sr:'Iznos', en:'Amount'},
    'inv.subtotal':{sr:'Osnovica', en:'Subtotal'},
    'inv.totalCod':{sr:'Ukupno (pouzeće)', en:'Total (COD)'},
    'inv.payMethod':{sr:'Način plaćanja', en:'Payment method'},
    'inv.cod':{sr:'Pouzećem', en:'Cash on delivery'},
    'inv.trk':{sr:'br. ', en:'no. '},
    'inv.note':{sr:'Ovo je interni dokument (račun/profaktura) za evidenciju i uz pošiljku. Nije poreska faktura ni elektronska faktura u smislu propisa o fiskalizaciji i e-fakturisanju. Za zvaničnu fakturu obratite se svom knjigovođi.', en:'This is an internal document (invoice/proforma) for records and to accompany the shipment. It is not a tax invoice or an e-invoice under Serbian rules. For an official invoice, consult your accountant.'},
    'inv.printPdf':{sr:'Štampaj / PDF', en:'Print / PDF'},
    'inv.close':{sr:'Zatvori', en:'Close'},
    'set.title':{sr:'Podešavanja', en:'Settings'},
    'set.sub':{sr:'Tvoji podaci (prikazuju se u nalogu i na nalepnici).', en:'Your details (shown in your account and on the label).'},
    'set.err':{sr:'Popuni ime i prezime.', en:'Fill in first and last name.'},
    'set.ime':{sr:'Ime', en:'First name'},
    'set.prezime':{sr:'Prezime', en:'Last name'},
    'set.firma':{sr:'Naziv firme / radnje', en:'Company / shop name'},
    'set.tel':{sr:'Telefon', en:'Phone'},
    'set.email':{sr:'Email', en:'Email'},
    'set.invHead':{sr:'Podaci za račun (izdavalac)', en:'Invoice details (issuer)'},
    'set.adresa':{sr:'Adresa firme', en:'Company address'},
    'set.adresaPh':{sr:'Ulica i broj, grad', en:'Street and number, city'},
    'set.pib':{sr:'PIB', en:'Tax ID (PIB)'},
    'set.mb':{sr:'Matični broj', en:'Company no. (MB)'},
    'set.ziro':{sr:'Žiro račun', en:'Bank account'},
    'set.save':{sr:'Sačuvaj izmene', en:'Save changes'},
    'set.saved':{sr:'Podaci sačuvani.', en:'Details saved.'},
    'v.noSupport':{sr:'Glasovni unos nije podržan u ovom pregledaču.', en:'Voice input is not supported in this browser.'},
    'v.voice':{sr:'Glas: ', en:'Voice: '},
    'v.allowMic':{sr:'dozvoli mikrofon', en:'allow microphone'},
    'title.pocetna':{sr:'Početna', en:'Home'},
    'title.orders':{sr:'Porudžbine', en:'Orders'},
    'title.cod':{sr:'Pouzeće', en:'Cash on delivery'},
    'title.customers':{sr:'Mušterije', en:'Customers'},
    'title.analitika':{sr:'Izveštaji', en:'Reports'}
  };
  function t(key){ var e=I18N[key]; if(!e) return key; return e[LANG]!=null?e[LANG]:e.sr; }
  function locale(){ return LANG==='en' ? 'en-GB' : 'sr-RS'; }
  var CH_GRID='rgba(255,255,255,.08)', CH_TX='#e8eef6', CH_MUT='#8aa0b6', CH_RING='rgba(255,255,255,.10)';

  function applyStatic(){
    document.documentElement.lang = LANG;
    document.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = t(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){ el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function(el){ el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    var lt=LANG==='sr'?'EN':'SR';
    var a=document.getElementById('langTxt'); if(a) a.textContent=lt;
    var b=document.getElementById('authLangTxt'); if(b) b.textContent=lt;
    setPageTitle();
  }
  function toggleLang(){
    LANG = (LANG==='sr') ? 'en' : 'sr';
    try{ localStorage.setItem('posiljko_lang', LANG); }catch(e){}
    closeDrawer(); closeLabel(); closeInv();
    applyStatic(); applyAuthLang();
    if(currentUser){ renderAll(); }
  }

  var COURIERS = ['D Express','BEX','Post Express','AKS','City Express','Daily'];
  var META = {
    nova:{key:'s.nova',cls:'b-nova'}, poslato:{key:'s.poslato',cls:'b-poslato'},
    preuzeto:{key:'s.preuzeto',cls:'b-preuzeto'}, vraceno:{key:'s.vraceno',cls:'b-vraceno'},
    otkazano:{key:'s.otkazano',cls:'b-otkazano'}
  };
  function statusLabel(s){ var m=META[s]||META.nova; return t(m.key); }
  var STATUS_ORDER = ['nova','poslato','preuzeto','vraceno','otkazano'];
  var CURTAB='pocetna';
  var VOICE_OK = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  var GRADOVI = {
    'Beograd':'11000','Novi Sad':'21000','Niš':'18000','Kragujevac':'34000','Subotica':'24000','Zrenjanin':'23000',
    'Pančevo':'26000','Čačak':'32000','Kraljevo':'36000','Novi Pazar':'36300','Kruševac':'37000','Užice':'31000',
    'Vranje':'17500','Šabac':'15000','Sombor':'25000','Požarevac':'12000','Pirot':'18300','Zaječar':'19000',
    'Kikinda':'23300','Sremska Mitrovica':'22000','Jagodina':'35000','Vršac':'26300','Valjevo':'14000','Loznica':'15300',
    'Smederevo':'11300','Leskovac':'16000','Bor':'19210','Prokuplje':'18400','Gornji Milanovac':'32300','Ivanjica':'32250',
    'Arilje':'31230','Požega':'31210','Aranđelovac':'34300','Lazarevac':'11550','Obrenovac':'11500','Mladenovac':'11400',
    'Ćuprija':'35230','Paraćin':'35250','Bačka Palanka':'21400','Vrbas':'21460','Ruma':'22400','Inđija':'22320',
    'Stara Pazova':'22300','Bečej':'21220','Senta':'24400','Apatin':'25260','Kula':'25230','Temerin':'21235',
    'Negotin':'19300','Aleksinac':'18220','Knjaževac':'19350','Trstenik':'37240','Vrnjačka Banja':'36210','Raška':'36350',
    'Sjenica':'36310','Tutin':'36320','Prijepolje':'31300','Nova Varoš':'31320','Priboj':'31330','Bajina Bašta':'31250',
    'Ub':'14210','Smederevska Palanka':'11420','Despotovac':'35213','Svilajnac':'35210','Bujanovac':'17520','Vlasotince':'16210',
    'Sokobanja':'18230','Odžaci':'25250','Bačka Topola':'24300','Kovin':'26220','Velika Plana':'11320','Surdulica':'17530'
  };
  var GRAD_LIST = Object.keys(GRADOVI).sort(function(a,b){return a.localeCompare(b,'sr');});

  function fmt(n){ return Math.round(n||0).toLocaleString('sr-RS'); }
  function rsd(n){ return fmt(n)+' RSD'; }
  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function q(s){ return String(s).replace(/'/g,"\\'"); }
  function badge(s){ var m=META[s]||META.nova; return '<span class="badge '+m.cls+'"><i></i>'+statusLabel(s)+'</span>'; }
  var CHECK='<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d="M20 6 9 17l-5-5"/></svg>';
  function toast(msg){ var t2=document.getElementById('toast'); t2.textContent=msg; t2.classList.add('on'); clearTimeout(t2._t); t2._t=setTimeout(function(){ t2.classList.remove('on'); },2800); }
  function shortDate(iso){ if(!iso) return '—'; var d=new Date(iso); return d.toLocaleDateString(locale(),{day:'2-digit',month:'2-digit',year:'2-digit'}); }
  function telIntl(t2){ if(!t2) return ''; var d=String(t2).replace(/[^\d+]/g,''); if(d.indexOf('+')===0) return d; if(d.indexOf('00')===0) return '+'+d.slice(2); if(d.indexOf('0')===0) return '+381'+d.slice(1); return '+'+d; }
  var MICSVG='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/></svg>';

  var db=null, currentUser=null, profile={}, orders=[], filter='sve', authMode='signin', ORDNO={};

  applyStatic();

  db = window.createPosiljkoDb();
  if(window.POSILJKO_DEMO){ var _dm=document.getElementById('demoBadge'); if(_dm) _dm.classList.remove('hide'); }
  initAuth();

  async function initAuth(){
    var res = await db.auth.getSession();
    var session = res && res.data ? res.data.session : null;
    if(session){ enterApp(session.user); } else { showAuth(); }
  }
  function showAuth(){ document.getElementById('authView').classList.remove('hide'); document.getElementById('app').classList.add('hide'); applyAuthLang(); }
  async function enterApp(user){
    currentUser=user; profile=(user&&user.user_metadata)?user.user_metadata:{};
    document.getElementById('authView').classList.add('hide');
    document.getElementById('app').classList.remove('hide');
    refreshWho();
    await loadOrders();
  }
  function refreshWho(){
    var nm=((profile.ime||'')+' '+(profile.prezime||'')).trim() || (currentUser.email||'');
    document.getElementById('userName').textContent=nm;
    document.getElementById('avatar').textContent=(profile.ime?profile.ime[0]:(currentUser.email?currentUser.email[0]:'P')).toUpperCase();
  }

  function applyAuthLang(){
    var s = authMode==='signup';
    document.getElementById('authTitle').textContent = s?t('auth.signupTitle'):t('auth.signinTitle');
    document.getElementById('authSub').textContent = s?t('auth.signupSub'):t('auth.signinSub');
    document.getElementById('authBtn').textContent = s?t('auth.signupBtn'):t('auth.signinBtn');
    document.getElementById('switchTxt').textContent = s?t('auth.hasAcc'):t('auth.noAcc');
    document.getElementById('switchBtn').textContent = s?t('auth.toSignin'):t('auth.toSignup');
  }
  function toggleAuthMode(){
    authMode = authMode==='signin' ? 'signup' : 'signin';
    var s = authMode==='signup';
    document.querySelector('.signup-only').classList.toggle('hide', !s);
    document.getElementById('au-pass').setAttribute('autocomplete', s?'new-password':'current-password');
    applyAuthLang(); authMsg('','');
  }
  function authMsg(text, kind){ var m=document.getElementById('authMsg'); m.textContent=text; m.className='msg'+(kind?(' '+kind):''); }

  async function doAuth(){
    var email=document.getElementById('au-email').value.trim();
    var pass=document.getElementById('au-pass').value;
    if(!email || !pass){ authMsg(t('auth.needCreds'),'bad'); return; }
    document.getElementById('authBtn').disabled=true;
    try{
      if(authMode==='signup'){
        var ime=document.getElementById('au-ime').value.trim();
        var prezime=document.getElementById('au-prezime').value.trim();
        var firma=document.getElementById('au-firma').value.trim();
        var tel=document.getElementById('au-tel').value.trim();
        if(!ime||!prezime||!tel){ authMsg(t('auth.needFields'),'bad'); document.getElementById('authBtn').disabled=false; return; }
        if(pass.length<6){ authMsg(t('auth.pass6'),'bad'); document.getElementById('authBtn').disabled=false; return; }
        var r=await db.auth.signUp({ email:email, password:pass, options:{ data:{ ime:ime, prezime:prezime, firma:firma, telefon:tel } } });
        if(r.error){ authMsg(r.error.message,'bad'); }
        else if(r.data.session){ await enterApp(r.data.session.user); }
        else { authMsg(t('auth.confirm'),'good'); }
      } else {
        var sgn=await db.auth.signInWithPassword({ email:email, password:pass });
        if(sgn.error){ authMsg(sgn.error.message,'bad'); } else { await enterApp(sgn.data.user); }
      }
    } catch(e){ authMsg(t('t.err')+(e.message||e),'bad'); }
    document.getElementById('authBtn').disabled=false;
  }
  async function signOut(){ await db.auth.signOut(); currentUser=null; orders=[]; document.getElementById('au-pass').value=''; showAuth(); }

  async function loadOrders(){
    var r=await db.from('orders').select('*').order('created_at',{ascending:false});
    if(r.error){ toast(t('t.err')+r.error.message); return; }
    orders=r.data||[]; renderAll();
  }
  async function createOrder(p){ p.user_id=currentUser.id; var r=await db.from('orders').insert(p); if(r.error){ toast(t('t.err')+r.error.message); return false; } await loadOrders(); toast(t('t.saved')); return true; }
  async function patchOrder(id,patch){ var r=await db.from('orders').update(patch).eq('id',id); if(r.error){ toast(t('t.err')+r.error.message); return false; } await loadOrders(); return true; }
  async function removeOrder(id){ var r=await db.from('orders').delete().eq('id',id); if(r.error){ toast(t('t.err')+r.error.message); return false; } await loadOrders(); return true; }
  function returnsForPhone(tel,ex){ return D.previousReturns(orders,tel,ex); }

  function buildOrdNos(){ ORDNO=D.orderNumbers(orders); }
  function orderNo(o){ return ORDNO[o.id]||'#PO-—'; }

  function inPeriod(o,sel){ return D.inPeriod(o,sel); }
  function periodList(){ var sel=(document.getElementById('ordPeriod')||{}).value||'sve'; return orders.filter(function(o){return inPeriod(o,sel);}); }
  function counts(){ return D.countByStatus(periodList()); }

  /* ---------- DASHBOARD ---------- */
  function statusColor(s){ return {nova:'#4f9bff',poslato:'#f97316',preuzeto:'#16b48a',vraceno:'#ef4444',otkazano:'#8a9bb0'}[s]||'#8a9bb0'; }
  function dailySeries(nDays){
    var arr=[], now=new Date(), i;
    for(i=nDays-1;i>=0;i--){ var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i); arr.push({key:d.toDateString(), n:0, label:d.getDate()+'.'+(d.getMonth()+1)+'.'}); }
    var map={}; arr.forEach(function(a,idx){ map[a.key]=idx; });
    orders.forEach(function(o){ if(!o.created_at) return; var k=new Date(o.created_at).toDateString(); if(k in map) arr[map[k]].n++; });
    return arr;
  }
  function lineSVG(series){
    var W=680,H=240,padL=32,padR=14,padT=14,padB=28,iW=W-padL-padR,iH=H-padT-padB,n=series.length;
    var max=1; series.forEach(function(s){ if(s.n>max) max=s.n; });
    var X=function(i){ return padL + (n<=1?iW/2:i*(iW/(n-1))); };
    var Y=function(v){ return padT + iH - (v/max)*iH; };
    var grid='',L=4,i;
    for(i=0;i<=L;i++){ var gy=padT+iH*(i/L); var val=Math.round(max*(1-i/L)); grid+='<line x1="'+padL+'" y1="'+gy.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+gy.toFixed(1)+'" stroke="'+CH_GRID+'" stroke-width="1"></line><text x="'+(padL-8)+'" y="'+(gy+4).toFixed(1)+'" text-anchor="end" font-size="11" fill="'+CH_MUT+'">'+val+'</text>'; }
    var pts=series.map(function(s,idx){ return X(idx).toFixed(1)+','+Y(s.n).toFixed(1); });
    var line='M'+pts.join(' L');
    var area='M'+X(0).toFixed(1)+','+(padT+iH)+' L'+pts.join(' L')+' L'+X(n-1).toFixed(1)+','+(padT+iH)+' Z';
    var dots=series.map(function(s,idx){ return '<circle cx="'+X(idx).toFixed(1)+'" cy="'+Y(s.n).toFixed(1)+'" r="2.6" fill="#2dd4bf"><title>'+esc(s.label)+': '+s.n+'</title></circle>'; }).join('');
    var xlab=''; var step=Math.ceil(n/8);
    series.forEach(function(s,idx){ if(idx%step===0||idx===n-1){ xlab+='<text x="'+X(idx).toFixed(1)+'" y="'+(H-8)+'" text-anchor="middle" font-size="10.5" fill="'+CH_MUT+'">'+esc(s.label)+'</text>'; } });
    return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block" role="img">'+
      '<defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(45,212,191,.35)"/><stop offset="1" stop-color="rgba(45,212,191,0)"/></linearGradient></defs>'+
      grid+'<path d="'+area+'" fill="url(#lg)"></path><path d="'+line+'" fill="none" stroke="#2dd4bf" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path>'+dots+xlab+'</svg>';
  }
  function donutSVG(segs,total){
    var size=168,sw=26,r=(size-sw)/2,cx=size/2,cy=size/2,C=2*Math.PI*r,off=0;
    var arcs=segs.filter(function(s){return s.val>0;}).map(function(s){
      var len=total?(s.val/total)*C:0;
      var el='<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+s.color+'" stroke-width="'+sw+'" stroke-dasharray="'+len.toFixed(2)+' '+(C-len).toFixed(2)+'" stroke-dashoffset="'+(-off).toFixed(2)+'" transform="rotate(-90 '+cx+' '+cy+')"></circle>';
      off+=len; return el;
    }).join('');
    return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" role="img">'+
      '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="'+CH_RING+'" stroke-width="'+sw+'"></circle>'+arcs+
      '<text x="'+cx+'" y="'+(cy-2)+'" text-anchor="middle" font-size="30" font-weight="800" fill="'+CH_TX+'">'+total+'</text>'+
      '<text x="'+cx+'" y="'+(cy+19)+'" text-anchor="middle" font-size="12" fill="'+CH_MUT+'">'+t('dash.total')+'</text></svg>';
  }
  function ICON(kind){
    var m={
      box:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8"/></svg>',
      cash:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
      wallet:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12V8H6a2 2 0 0 1 0-4h12v4M4 6v12a2 2 0 0 0 2 2h14v-4"/><circle cx="16" cy="14" r="1.4"/></svg>',
      ret:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
      check:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>',
      clock:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
    };
    return m[kind]||m.box;
  }
  function renderDashboard(){
    var kp=document.getElementById('dashKpis'); if(!kp) return;
    var L=periodList();
    if(!orders.length){ kp.innerHTML=''; document.getElementById('dashLine').innerHTML=''; document.getElementById('dashQuick').innerHTML=''; document.getElementById('dashDonut').innerHTML='';
      document.getElementById('dashRecent').innerHTML='<div class="empty"><div class="eic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3h18v4H3zM3 7v14h18V7"/></svg></div><div style="max-width:380px;margin:0 auto 16px">'+esc(t('dash.empty'))+'</div><button class="btn brand" onclick="addDemo()">'+esc(t('demo.add'))+'</button></div>';
      return;
    }
    var now=new Date(); var td=now.toDateString(); var yd=new Date(now.getFullYear(),now.getMonth(),now.getDate()-1).toDateString();
    var todayN=0,yestN=0; orders.forEach(function(o){ if(!o.created_at)return; var k=new Date(o.created_at).toDateString(); if(k===td)todayN++; else if(k===yd)yestN++; });
    var trToday = yestN? Math.round((todayN-yestN)/yestN*100) : (todayN?100:0);
    var due=0,paid=0,pre=0,vra=0; L.forEach(function(o){ if(o.status==='preuzeto'){ pre++; if(o.cod_paid)paid+=o.iznos; else due+=o.iznos; } if(o.status==='vraceno')vra++; });
    var resolved=pre+vra, rr=resolved?Math.round(vra/resolved*1000)/10:0;
    var trg=function(v,inv){ var cls=(inv? v<=0 : v>=0)?'up':'down'; return '<span class="trend '+cls+'">'+(v>=0?'↑':'↓')+' '+Math.abs(v)+'%</span>'; };
    kp.innerHTML=
      '<div class="kpi"><div class="khead"><span class="kico teal">'+ICON('box')+'</span><span class="kl">'+t('dash.today')+'</span></div><div class="kv">'+todayN+'</div><div class="ktr">'+trg(trToday,false)+' '+t('dash.vsYesterday')+'</div></div>'+
      '<div class="kpi"><div class="khead"><span class="kico orange">'+ICON('cash')+'</span><span class="kl">'+t('dash.codPending')+'</span></div><div class="kv">'+fmt(due)+' <span class="ku">RSD</span></div><div class="ktr">'+pre+' '+t('cod.delivered')+'</div></div>'+
      '<div class="kpi"><div class="khead"><span class="kico green">'+ICON('wallet')+'</span><span class="kl">'+t('dash.paidPeriod')+'</span></div><div class="kv">'+fmt(paid)+' <span class="ku">RSD</span></div><div class="ktr">'+t('cod.collected')+'</div></div>'+
      '<div class="kpi"><div class="khead"><span class="kico red">'+ICON('ret')+'</span><span class="kl">'+t('dash.returnRate')+'</span></div><div class="kv">'+String(rr).replace('.',',')+'%</div><div class="ktr">'+vra+' '+t('an.returnedUnit')+' / '+resolved+'</div></div>';
    document.getElementById('dashLine').innerHTML=lineSVG(dailySeries(30));
    // quick
    var c=counts();
    var q1=[['blue','box',t('dash.newOrders'),c.nova],['orange','cash',t('dash.codToCollect'),rsd(due)],['green','check',t('dash.deliveredOrders'),pre],['red','ret',t('dash.returns'),vra]];
    document.getElementById('dashQuick').innerHTML=q1.map(function(x){ return '<div class="qrow"><span class="qi kico '+x[0]+'">'+ICON(x[1])+'</span><span class="qt">'+x[2]+'</span><span class="qv">'+x[3]+'</span></div>'; }).join('');
    // donut
    var segs=[
      {label:statusLabel('preuzeto'),val:c.preuzeto,color:statusColor('preuzeto')},
      {label:statusLabel('poslato'),val:c.poslato,color:statusColor('poslato')},
      {label:statusLabel('nova'),val:c.nova,color:statusColor('nova')},
      {label:statusLabel('vraceno'),val:c.vraceno,color:statusColor('vraceno')},
      {label:statusLabel('otkazano'),val:c.otkazano,color:statusColor('otkazano')}
    ];
    var tot=L.length;
    var legend='<div class="legend">'+segs.map(function(s){ var p=tot?Math.round(s.val/tot*1000)/10:0; return '<div class="leg"><span class="dot" style="background:'+s.color+'"></span>'+s.label+' <b>'+String(p).replace('.',',')+'%</b></div>'; }).join('')+'</div>';
    document.getElementById('dashDonut').innerHTML=donutSVG(segs,tot)+legend;
    // recent
    var recent=orders.slice().sort(function(a,b){return (b.created_at||'').localeCompare(a.created_at||'');}).slice(0,6);
    document.getElementById('dashRecent').innerHTML='<table><thead><tr><th>'+t('th.orderno')+'</th><th>'+t('th.date')+'</th><th>'+t('th.customer')+'</th><th>'+t('th.value')+'</th><th>'+t('th.method')+'</th><th>'+t('th.status')+'</th></tr></thead><tbody>'+
      recent.map(function(o){ return '<tr onclick="switchTab(\'orders\');openDrawer(\''+q(o.id)+'\')"><td class="ono">'+orderNo(o)+'</td><td class="datecol">'+shortDate(o.created_at)+'</td><td class="kupac">'+esc(o.kupac)+'</td><td class="val">'+rsd(o.iznos)+'</td><td class="art">'+t('pay.cod')+'</td><td>'+badge(o.status)+'</td></tr>'; }).join('')+'</tbody></table>';
  }

  /* KPIs (orders tab) */
  function renderKPIs(){
    var L=periodList();
    var due=0,paid=0; L.forEach(function(o){ if(o.status==='preuzeto'){ if(o.cod_paid) paid+=o.iznos; else due+=o.iznos; } });
    var cod=due+paid, pct=cod?Math.round(paid/cod*100):0;
    var now=new Date(), tc=0, lc=0, lm=new Date(now.getFullYear(),now.getMonth()-1,1);
    orders.forEach(function(o){ if(!o.created_at) return; var d=new Date(o.created_at);
      if(d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth()) tc++;
      else if(d.getFullYear()===lm.getFullYear()&&d.getMonth()===lm.getMonth()) lc++; });
    var tr = lc? Math.round((tc-lc)/lc*100) : (tc?100:0);
    var trHtml = '<span class="trend '+(tr>=0?'up':'down')+'">'+(tr>=0?'↑':'↓')+' '+Math.abs(tr)+'%</span>';
    document.getElementById('kpis').innerHTML=
      '<div class="kpi"><div class="khead"><span class="kico teal">'+ICON('box')+'</span><span class="kl">'+t('kpi.total')+'</span></div><div class="kv">'+L.length+'</div><div class="ktr">'+trHtml+' '+t('dash.vsPrev')+'</div></div>'+
      '<div class="kpi"><div class="khead"><span class="kico orange">'+ICON('cash')+'</span><span class="kl">'+t('kpi.cod')+'</span></div><div class="kv">'+fmt(cod)+' <span class="ku">RSD</span></div><div class="ktr">'+rsd(due)+' '+t('cod.due').toLowerCase()+'</div></div>'+
      '<div class="kpi"><div class="khead"><span class="kico green">'+ICON('wallet')+'</span><span class="kl">'+t('kpi.paid')+'</span></div><div class="kv">'+fmt(paid)+' <span class="ku">RSD</span></div><div class="ktr"><span class="trend up">'+pct+'%</span></div></div>';
  }

  function metricFilter(s){ filter=(filter===s?'sve':s); switchTab('orders'); renderFilters(); renderOrders(); }
  function renderFilters(){
    var c=counts();
    var fs=[['sve','f.sve',c.sve],['nova','s.nova',c.nova],['poslato','s.poslato',c.poslato],['preuzeto','s.preuzeto',c.preuzeto],['vraceno','s.vraceno',c.vraceno],['otkazano','s.otkazano',c.otkazano]];
    document.getElementById('filters').innerHTML=fs.map(function(f){
      return '<button class="chip'+(filter===f[0]?' on':'')+'" onclick="setFilter(\''+f[0]+'\')">'+t(f[1])+'<span class="cnt">'+f[2]+'</span></button>';
    }).join('');
  }
  function currentList(){
    return D.filterAndSort(periodList(), { status: filter, search: document.getElementById('search').value||'', sort: (document.getElementById('sortSel')||{}).value||'new' });
  }
  function codCell(o){
    if(o.status!=='preuzeto') return '<span class="pill none">—</span>';
    return o.cod_paid ? '<span class="pill paid">'+CHECK+' '+t('cod.settled')+'</span>' : '<span class="pill due">'+t('cod.due')+'</span>';
  }
  function renderOrders(){
    var rows=currentList();
    var rd=document.getElementById('rmDemoBtn'); if(rd) rd.classList.toggle('hide', !hasDemo());
    var eic='<div class="eic"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3h18v4H3zM3 7v14h18V7"/></svg></div>';
    var body;
    if(rows.length){
      body=rows.map(function(o){
        var warn=returnsForPhone(o.tel,o.id)>0?'<span class="warn" title="'+esc(t('warn.returned'))+'">⚠</span>':'';
        var grad=[o.postanski,o.grad].filter(Boolean).join(' ')||(o.grad||'—');
        return '<tr onclick="openDrawer(\''+q(o.id)+'\')">'+
          '<td class="ono">'+orderNo(o)+'</td>'+
          '<td class="kupac">'+esc(o.kupac)+warn+'<div class="subt">'+esc(o.tel||'')+'</div></td>'+
          '<td class="art">'+esc(o.grad||'—')+'</td>'+
          '<td class="val">'+rsd(o.iznos)+'</td>'+
          '<td>'+codCell(o)+'</td>'+
          '<td class="art">'+esc(o.kurir||'')+'</td>'+
          '<td>'+badge(o.status)+'</td>'+
          '<td class="datecol">'+shortDate(o.created_at)+'</td></tr>';
      }).join('');
    } else if(orders.length===0){
      body='<tr><td colspan="8" class="empty">'+eic+'<div style="max-width:380px;margin:0 auto 16px">'+esc(t('demo.hint'))+'</div><button class="btn brand" onclick="addDemo()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg> '+esc(t('demo.add'))+'</button></td></tr>';
    } else {
      body='<tr><td colspan="8" class="empty">'+eic+esc(t('orders.empty'))+'</td></tr>';
    }
    document.getElementById('tbody').innerHTML=body;
  }
  function renderCOD(){
    var g={};
    D.codByCourier(periodList()).forEach(function(b){ g[b.courier]={due:b.due,paid:b.paid,dueN:b.dueCount,paidN:b.paidCount}; });
    var keys=Object.keys(g), el=document.getElementById('codList');
    if(!keys.length){ el.innerHTML='<p class="muted">'+t('cod.emptyList')+'</p>'; return; }
    el.innerHTML=keys.sort(function(a,b){return g[b].due-g[a].due;}).map(function(k){
      var x=g[k];
      var right = x.due>0 ? '<span class="pill due">'+t('cod.due')+' '+rsd(x.due)+'</span> <button class="btn sm" onclick="markCourierPaid(\''+q(k)+'\')">'+t('cod.markPaid')+'</button>' : '<span class="pill paid">'+t('cod.allPaid')+'</span>';
      return '<div class="crow"><div><div class="cw">'+esc(k)+'</div><div class="meta">'+(x.dueN+x.paidN)+' '+t('cod.delivered')+' · '+t('cod.collected')+' '+rsd(x.paid)+'</div></div><div style="text-align:right">'+right+'</div></div>';
    }).join('');
  }
  function renderCustomers(){
    var list=D.customerStats(orders), el=document.getElementById('custList');
    if(!list.length){ el.innerHTML='<p class="muted">'+t('cust.empty')+'</p>'; return; }
    el.innerHTML=list.map(function(c){
      var flag=c.risk!=='ok'?' <span class="warn" title="'+esc(c.riskReason)+'" style="color:'+(c.risk==='high'?'var(--vra-tx)':'#f59e0b')+';font-weight:700">⚠ '+c.returns+t('cust.returnedX')+(c.risk==='high'?' · '+esc(c.riskReason.split('—')[1]||'').trim():'')+'</span>':'';
      return '<div class="crow"><div><div class="cw">'+esc(c.name)+flag+'</div><div class="meta">'+esc(c.tel||'')+' · '+c.orders+' '+t('cust.orders')+'</div></div><div class="amt">'+rsd(c.spent)+'</div></div>';
    }).join('');
  }

  function anList(){ var sel=(document.getElementById('ordPeriod')||{}).value||'sve'; return orders.filter(function(o){return inPeriod(o,sel);}); }
  function cityOf(o){ if(o && o.grad) return o.grad; var a=o?o.adresa:''; if(!a) return '—'; var p=String(a).split(','); return (p[0]||'—').trim()||'—'; }
  function trendSVG(months,maxN){
    var W=520,H=210,padL=6,padR=6,padT=24,padB=28,innerW=W-padL-padR,innerH=H-padT-padB,n=months.length,gap=16,bw=(innerW-gap*(n-1))/n,grid='',L=3,i;
    for(i=0;i<=L;i++){ var gy=padT+innerH*(i/L); grid+='<line x1="'+padL+'" y1="'+gy.toFixed(1)+'" x2="'+(W-padR)+'" y2="'+gy.toFixed(1)+'" stroke="'+CH_GRID+'" stroke-width="1"></line>'; }
    var bars=months.map(function(m,idx){
      var h=maxN?(m.n/maxN)*innerH:0; if(m.n>0) h=Math.max(h,6);
      var x=padL+idx*(bw+gap), yy=padT+innerH-h;
      return '<g><rect x="'+x.toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="8" fill="url(#pgrad)"><title>'+esc(m.label)+': '+m.n+'</title></rect>'+
        '<text x="'+(x+bw/2).toFixed(1)+'" y="'+(yy-8).toFixed(1)+'" text-anchor="middle" font-size="13" font-weight="700" fill="'+CH_TX+'">'+(m.n||'')+'</text>'+
        '<text x="'+(x+bw/2).toFixed(1)+'" y="'+(H-9)+'" text-anchor="middle" font-size="12" fill="'+CH_MUT+'">'+esc(m.label)+'</text></g>';
    }).join('');
    return '<svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:auto;display:block" role="img">'+
      '<defs><linearGradient id="pgrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2dd4bf"/><stop offset="1" stop-color="#0e7c66"/></linearGradient></defs>'+grid+bars+'</svg>';
  }
  function renderAnalytics(){
    var el=document.getElementById('anBody'); if(!el) return;
    var list=anList();
    if(!list.length){ el.innerHTML='<div class="sect" style="text-align:center;padding:42px 20px"><p class="muted" style="margin:0 0 16px">'+t('an.emptyHint')+'</p><button class="btn brand" style="margin:0 auto" onclick="addDemo()">'+t('demo.add')+'</button></div>'; return; }
    var A=D.analytics(list), c=A.counts, promet=A.revenue, naplaceno=A.collected, uspeh=A.successRate, vrat=A.returnRate, aov=A.averageOrderValue, uput=A.inProgress;
    var stat=function(l,v,s){ return '<div class="an-stat"><div class="l">'+l+'</div><div class="v">'+v+'</div>'+(s?'<div class="s">'+s+'</div>':'')+'</div>'; };
    var sub1=t('an.deliveredReturned').replace('{a}',c.preuzeto).replace('{b}',c.vraceno);
    var cards='<div class="an-grid">'+
      stat(t('an.totalOrders'), list.length, '')+ stat(t('an.success'), uspeh+'%', sub1)+
      stat(t('an.returnRate'), vrat+'%', t('an.ofCompleted'))+ stat(t('an.aov'), rsd(aov), t('an.perDelivered'))+
      stat(t('an.revenue'), rsd(promet), '')+ stat(t('an.codCollected'), rsd(naplaceno), '')+
      stat(t('an.inProgress'), uput, t('an.newPlusSent'))+ stat(t('an.cancelled'), c.otkazano, '')+'</div>';
    var segs=[
      {label:statusLabel('nova'),val:c.nova,color:statusColor('nova')},
      {label:statusLabel('poslato'),val:c.poslato,color:statusColor('poslato')},
      {label:statusLabel('preuzeto'),val:c.preuzeto,color:statusColor('preuzeto')},
      {label:statusLabel('vraceno'),val:c.vraceno,color:statusColor('vraceno')},
      {label:statusLabel('otkazano'),val:c.otkazano,color:statusColor('otkazano')}
    ];
    var legend='<div class="legend">'+segs.map(function(s){ return '<div class="leg"><span class="dot" style="background:'+s.color+'"></span>'+s.label+' <b>'+s.val+'</b></div>'; }).join('')+'</div>';
    var donut='<div class="sect"><h3>'+t('an.statusDist')+'</h3><div class="donutwrap">'+donutSVG(segs,list.length)+legend+'</div></div>';
    var g={};
    list.forEach(function(o){ var k=o.kurir||'—'; if(!g[k]) g[k]={uk:0,pre:0,vra:0,napl:0}; g[k].uk++; if(o.status==='preuzeto'){ g[k].pre++; if(o.cod_paid) g[k].napl+=o.iznos; } if(o.status==='vraceno') g[k].vra++; });
    var kkeys=Object.keys(g).sort(function(a,b){return g[b].uk-g[a].uk;});
    var kur = kkeys.length ? kkeys.map(function(k){
      var x=g[k]; var res=x.pre+x.vra; var rr=res?Math.round(x.vra/res*100):0;
      return '<div class="crow"><div style="flex:1"><div class="cw">'+esc(k)+'</div><div class="meta">'+x.uk+' '+t('an.ordersUnit')+' · '+x.pre+' '+t('an.deliveredUnit')+' · '+x.vra+' '+t('an.returnedUnit')+'</div>'+
        '<div class="mini"><div class="mini-in" style="width:'+rr+'%"></div></div></div>'+
        '<div style="text-align:right;min-width:110px"><div class="amt">'+rsd(x.napl)+'</div><div class="meta">'+t('an.returnPct')+' '+rr+'%</div></div></div>';
    }).join('') : '<p class="muted">'+t('an.noData')+'</p>';
    var cg={};
    list.forEach(function(o){ var ci=cityOf(o); if(!cg[ci]) cg[ci]={uk:0,promet:0}; cg[ci].uk++; if(o.status==='preuzeto') cg[ci].promet+=o.iznos; });
    var ckeys=Object.keys(cg).filter(function(k){return k!=='—';}).sort(function(a,b){return cg[b].uk-cg[a].uk;}).slice(0,6);
    var grad = ckeys.length ? ckeys.map(function(k){ return '<div class="crow"><div class="cw">'+esc(k)+'</div><div style="text-align:right"><div class="amt">'+cg[k].uk+' '+t('an.ordersUnit')+'</div><div class="meta">'+rsd(cg[k].promet)+' '+t('an.deliveredUnit')+'</div></div></div>'; }).join('') : '<p class="muted">'+t('an.noCityData')+'</p>';
    var now=new Date(); var months=[];
    for(var i=5;i>=0;i--){ var d=new Date(now.getFullYear(),now.getMonth()-i,1); months.push({y:d.getFullYear(),m:d.getMonth(),label:d.toLocaleDateString(locale(),{month:'short'}),n:0}); }
    orders.forEach(function(o){ if(!o.created_at) return; var d=new Date(o.created_at); for(var j=0;j<months.length;j++){ if(d.getFullYear()===months[j].y && d.getMonth()===months[j].m){ months[j].n++; break; } } });
    var maxN=1; months.forEach(function(m){ if(m.n>maxN) maxN=m.n; });
    var trend='<div class="sect"><h3>'+t('an.trend')+'</h3><div class="trend-wrap">'+trendSVG(months,maxN)+'</div></div>';
    el.innerHTML=cards+'<div class="an-two">'+donut+trend+'</div>'+
      '<div class="sect"><h3>'+t('an.couriers')+'</h3><p class="desc">'+t('an.couriersDesc')+'</p>'+kur+'</div>'+
      '<div class="sect"><h3>'+t('an.topCities')+'</h3>'+grad+'</div>';
  }

  function renderWelcome(){
    var el=document.getElementById('welcomeLine'); if(!el||!currentUser) return;
    if(CURTAB==='pocetna'){
      var nm=(profile.ime||'').trim() || (currentUser.email?currentUser.email.split('@')[0]:'');
      el.textContent=t('welcome')+' '+nm+' 👋 · '+t('welcome.sub');
    } else { el.textContent=''; }
  }
  function setPageTitle(){ var el=document.getElementById('pageTitle'); if(el) el.textContent=t('title.'+CURTAB); }

  function renderAll(){ buildOrdNos(); renderKPIs(); renderFilters(); renderOrders(); renderCOD(); renderCustomers(); renderWelcome();
    if(!document.getElementById('view-pocetna').classList.contains('hide')) renderDashboard();
    if(!document.getElementById('view-analitika').classList.contains('hide')) renderAnalytics(); }
  function setFilter(f){ filter=f; renderFilters(); renderOrders(); }
  function switchTab(tb){
    CURTAB=tb;
    document.querySelectorAll('.sb-item').forEach(function(b){ b.classList.toggle('active', b.dataset.tab===tb); });
    document.getElementById('view-pocetna').classList.toggle('hide', tb!=='pocetna');
    document.getElementById('view-orders').classList.toggle('hide', tb!=='orders');
    document.getElementById('view-cod').classList.toggle('hide', tb!=='cod');
    document.getElementById('view-customers').classList.toggle('hide', tb!=='customers');
    document.getElementById('view-analitika').classList.toggle('hide', tb!=='analitika');
    document.getElementById('newBtn').classList.toggle('hide', !(tb==='orders'||tb==='pocetna'));
    document.getElementById('periodWrap').classList.toggle('hide', tb==='cod'||tb==='customers');
    setPageTitle(); renderWelcome();
    if(tb==='pocetna') renderDashboard();
    if(tb==='analitika') renderAnalytics();
  }

  function hasDemo(){ return orders.some(function(o){ return (o.napomena||'').indexOf('[demo]')===0; }); }
  async function addDemo(){
    var now=new Date();
    var mk=function(mAgo,d){ return new Date(now.getFullYear(),now.getMonth()-mAgo,d,12,0,0).toISOString(); };
    var td=function(dago){ return new Date(now.getFullYear(),now.getMonth(),now.getDate()-dago,10,0,0).toISOString(); };
    var rows=[
      {kupac:'Marko Jovanović',tel:'0641234567',adresa:'Kralja Petra 12',grad:'Čačak',postanski:'32000',artikal:'Bluetooth slušalice',iznos:2490,kurir:'D Express',status:'preuzeto',cod_paid:true,tracking:'DE123456789',created_at:mk(4,8)},
      {kupac:'Ana Petrović',tel:'0652223344',adresa:'Bulevar oslobođenja 5',grad:'Novi Sad',postanski:'21000',artikal:'Ženska torba',iznos:3990,kurir:'BEX',status:'preuzeto',cod_paid:false,tracking:'BEX55512',created_at:mk(2,14)},
      {kupac:'Jelena Marić',tel:'0698887766',adresa:'Cara Dušana 8',grad:'Kragujevac',postanski:'34000',artikal:'Set šolja',iznos:1890,kurir:'AKS',status:'vraceno',cod_paid:false,tracking:'AKS99001',created_at:mk(1,20)},
      {kupac:'Nikola Ilić',tel:'0603334455',adresa:'Nemanjina 22',grad:'Beograd',postanski:'11000',artikal:'Pametni sat',iznos:5900,kurir:'Post Express',status:'poslato',cod_paid:false,tracking:'',created_at:td(3)},
      {kupac:'Milica Đorđević',tel:'0605556677',adresa:'Zmaj Jovina 3',grad:'Zrenjanin',postanski:'23000',artikal:'Parfem 50ml',iznos:3490,kurir:'BEX',status:'preuzeto',cod_paid:true,tracking:'BEX77820',created_at:td(1)},
      {kupac:'Vladimir Simić',tel:'0647778899',adresa:'Kneza Miloša 17',grad:'Beograd',postanski:'11000',artikal:'Powerbank 20000mAh',iznos:2790,kurir:'City Express',status:'otkazano',cod_paid:false,tracking:'',created_at:td(2)},
      {kupac:'Stefan Nikolić',tel:'0641119988',adresa:'Vojvode Stepe 40',grad:'Niš',postanski:'18000',artikal:'Muški novčanik (koža)',iznos:2290,kurir:'D Express',status:'nova',cod_paid:false,tracking:'',created_at:td(0)},
      {kupac:'Ivana Kostić',tel:'0651239988',adresa:'Glavna 5',grad:'Užice',postanski:'31000',artikal:'Patike',iznos:4590,kurir:'AKS',status:'preuzeto',cod_paid:true,tracking:'AKS22110',created_at:td(0)}
    ];
    rows.forEach(function(r){ r.user_id=currentUser.id; r.napomena='[demo]'; });
    var r=await db.from('orders').insert(rows);
    if(r.error){ toast(t('t.err')+r.error.message); return; }
    await loadOrders(); toast(t('demo.added'));
  }
  async function removeDemo(){
    var r=await db.from('orders').delete().eq('napomena','[demo]').eq('user_id',currentUser.id);
    if(r.error){ toast(t('t.err')+r.error.message); return; }
    await loadOrders(); toast(t('demo.removed'));
  }
  function bulkLabels(){
    var list=periodList().filter(function(o){ return o.tracking && (o.status==='poslato'||o.status==='preuzeto'); });
    if(!list.length){ toast(t('bulk.noLabels')); return; }
    genLabel(list[0].id);
  }

  function openDrawer(id){
    var o=orders.find(function(x){return x.id===id;}); if(!o) return;
    var pr=returnsForPhone(o.tel,o.id);
    var flag=pr>0?'<div class="flag"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="flex:0 0 auto"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/></svg><span>'+t('d.flagPre')+pr+t('d.flagPost')+'</span></div>':'';
    var dr=function(l,v){ return '<div class="drow"><dt>'+l+'</dt><dd>'+v+'</dd></div>'; };
    var codLine=o.status==='preuzeto'?dr(t('d.cod'), o.cod_paid?'<span class="pill paid">'+t('d.paid')+'</span>':'<span class="pill due">'+t('d.toCollect')+'</span>'):'';
    var contact='';
    if(o.tel){ var ti=telIntl(o.tel);
      contact='<div class="contactrow">'+
        '<a class="btn sm" href="tel:'+esc(ti)+'"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/></svg> '+t('d.call')+'</a>'+
        '<a class="btn sm" href="viber://chat?number='+encodeURIComponent(ti)+'">Viber</a>'+
        '<a class="btn sm" href="https://wa.me/'+esc(ti.replace(/\D/g,''))+'">WhatsApp</a>'+
        '</div>';
    }
    var html='<div class="dhead"><h2>'+t('d.order')+' <span style="color:var(--muted);font-weight:600;font-size:15px">'+orderNo(o)+'</span></h2><button class="close" onclick="closeDrawer()" aria-label="'+esc(t('d.close'))+'">×</button></div>'+
      '<div style="margin-bottom:14px">'+badge(o.status)+' <span style="color:var(--muted);font-size:13px;margin-left:6px">'+shortDate(o.created_at)+'</span></div>'+flag+contact+
      '<dl>'+dr(t('d.customer'),esc(o.kupac))+dr(t('d.phone'),esc(o.tel||'—'))+dr(t('d.address'),esc(o.adresa||'—'))+
        dr(t('d.city'), esc([o.postanski,o.grad].filter(Boolean).join(' ')||'—'))+
        dr(t('d.item'),esc(o.artikal))+dr(t('d.amount'),'<b>'+rsd(o.iznos)+'</b>')+dr(t('d.courier'),esc(o.kurir||'—'))+
        dr(t('d.tracking'), o.tracking?esc(o.tracking):'<span style="color:var(--muted)">'+t('d.notEntered')+'</span>')+codLine+(o.napomena&&o.napomena!=='[demo]'?dr(t('d.note'),esc(o.napomena)):'')+'</dl>'+
      '<button class="btn" style="width:100%;margin-top:14px;justify-content:center" onclick="copyForCourier(\''+q(o.id)+'\')"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg> '+t('d.copyCourier')+'</button>'+
      '<button class="btn" style="width:100%;margin-top:8px;justify-content:center" onclick="setTracking(\''+q(o.id)+'\')">'+t('d.setTracking')+'</button>'+
      '<button class="btn brand" style="width:100%;margin-top:8px;justify-content:center" onclick="genLabel(\''+q(o.id)+'\')">'+t('d.printLabel')+'</button>'+
      '<button class="btn" style="width:100%;margin-top:8px;justify-content:center" onclick="makeInvoice(\''+q(o.id)+'\')"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/></svg> '+t('d.makeInvoice')+'</button>';
    if(o.status==='preuzeto'){ html+='<button class="btn" style="width:100%;margin-top:8px;justify-content:center" onclick="toggleCodPaid(\''+q(o.id)+'\')">'+(o.cod_paid?t('d.codNotPaid'):t('d.codPaid'))+'</button>'; }
    html+='<div class="steplbl">'+t('d.changeStatus')+'</div><div class="rowbtns">'+
      '<button class="btn sm" onclick="changeStatus(\''+q(o.id)+'\',\'poslato\')">'+t('s.poslato')+'</button>'+
      '<button class="btn sm" onclick="changeStatus(\''+q(o.id)+'\',\'preuzeto\')">'+t('s.preuzeto')+'</button>'+
      '<button class="btn sm" onclick="changeStatus(\''+q(o.id)+'\',\'vraceno\')">'+t('s.vraceno')+'</button>'+
      '<button class="btn sm" onclick="changeStatus(\''+q(o.id)+'\',\'otkazano\')">'+t('s.otkazano')+'</button></div>'+
      '<div class="steplbl">'+t('d.other')+'</div><div class="rowbtns">'+
      '<button class="btn sm" onclick="openEdit(\''+q(o.id)+'\')">'+t('d.edit')+'</button>'+
      '<button class="btn sm" style="color:var(--vra-tx)" onclick="deleteOrder(\''+q(o.id)+'\')">'+t('d.delete')+'</button></div>';
    showDrawer(html);
  }
  function copyForCourier(id){
    var o=orders.find(function(x){return x.id===id;}); if(!o) return;
    var mesto=[o.postanski,o.grad].filter(Boolean).join(' ');
    var txt=t('cc.recipient')+(o.kupac||'')+'\n'+t('cc.phone')+(o.tel||'')+'\n'+t('cc.address')+(o.adresa||'')+(mesto?'\n'+t('cc.city')+mesto:'')+'\n'+t('cc.contents')+(o.artikal||'')+'\n'+t('cc.cod')+rsd(o.iznos)+'\n'+t('cc.courier')+(o.kurir||'');
    if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(function(){ toast(t('cc.copied')); },function(){ toast(t('cc.copyFail')); }); }
    else { toast(t('cc.copyNo')); }
  }

  function micBtn(tid){ return VOICE_OK ? '<button type="button" class="mic" title="'+esc(t('form.dictate'))+'" onclick="dictate(\''+tid+'\',this)">'+MICSVG+'</button>' : ''; }
  function orderForm(o){
    var isEdit=!!o;
    o=o||{kupac:'',tel:'',adresa:'',grad:'',postanski:'',artikal:'',iznos:'',kurir:COURIERS[0],status:'nova',napomena:''};
    var cOpts=COURIERS.map(function(c){return '<option'+(o.kurir===c?' selected':'')+'>'+c+'</option>';}).join('');
    var sOpts=STATUS_ORDER.map(function(s){return '<option value="'+s+'"'+(o.status===s?' selected':'')+'>'+statusLabel(s)+'</option>';}).join('');
    var hint=VOICE_OK?'<p class="muted" style="margin:-4px 0 12px">'+t('form.voiceHint')+'</p>':'';
    var nap = (o.napomena==='[demo]')?'':o.napomena;
    return '<div class="dhead"><h2>'+(isEdit?t('form.editTitle'):t('form.newTitle'))+'</h2><button class="close" onclick="closeDrawer()" aria-label="'+esc(t('d.close'))+'">×</button></div>'+hint+
      '<p class="err" id="formErr">'+t('form.err')+'</p>'+
      '<div class="field hasmic"><label>'+t('form.customer')+'</label><div class="inputwrap"><input id="f-kupac" value="'+esc(o.kupac)+'">'+micBtn('f-kupac')+'</div></div>'+
      '<div class="two"><div class="field"><label>'+t('form.phone')+'</label><input id="f-tel" type="tel" value="'+esc(o.tel)+'"></div><div class="field"><label>'+t('form.amount')+'</label><input id="f-iznos" type="number" inputmode="numeric" value="'+esc(o.iznos)+'"></div></div>'+
      '<div class="field hasmic"><label>'+t('form.street')+'</label><div class="inputwrap"><input id="f-adresa" value="'+esc(o.adresa)+'" placeholder="'+esc(t('form.streetPh'))+'">'+micBtn('f-adresa')+'</div></div>'+
      '<div class="two"><div class="field"><label>'+t('form.city')+'</label><input id="f-grad" list="gradovi-list" value="'+esc(o.grad||'')+'" placeholder="'+esc(t('form.cityPh'))+'" oninput="onGradInput()"></div>'+
        '<div class="field"><label>'+t('form.postal')+'</label><input id="f-postanski" value="'+esc(o.postanski||'')+'" placeholder="'+esc(t('form.postalPh'))+'"></div></div>'+
      '<datalist id="gradovi-list">'+GRAD_LIST.map(function(g){return '<option value="'+esc(g)+'">'+esc(GRADOVI[g])+'</option>';}).join('')+'</datalist>'+
      '<div class="field hasmic"><label>'+t('form.item')+'</label><div class="inputwrap"><input id="f-artikal" value="'+esc(o.artikal)+'">'+micBtn('f-artikal')+'</div></div>'+
      '<div class="two"><div class="field"><label>'+t('form.courier')+'</label><select id="f-kurir">'+cOpts+'</select></div><div class="field"><label>'+t('form.status')+'</label><select id="f-status">'+sOpts+'</select></div></div>'+
      '<div class="field"><label>'+t('d.tracking')+'</label><input id="f-tracking" value="'+esc(o.tracking||'')+'" placeholder="'+esc(t('form.trackingPh'))+'"></div>'+
      '<div class="field hasmic"><label>'+t('form.note')+'</label><div class="inputwrap"><textarea id="f-napomena">'+esc(nap)+'</textarea>'+micBtn('f-napomena')+'</div></div>'+
      '<button class="btn brand" style="width:100%;margin-top:6px;justify-content:center" id="saveBtn" onclick="saveOrder('+(isEdit?("\'"+q(o.id)+"\'"):'null')+')">'+t('form.save')+'</button>';
  }
  function onGradInput(){ var g=document.getElementById('f-grad'); var pb=document.getElementById('f-postanski'); if(!g||!pb) return; var v=g.value.trim(); if(GRADOVI[v] && !pb.value.trim()) pb.value=GRADOVI[v]; }
  function openNew(){ switchTab('orders'); showDrawer(orderForm(null)); }
  function openEdit(id){ var o=orders.find(function(x){return x.id===id;}); if(o) showDrawer(orderForm(o)); }
  async function saveOrder(id){
    var kupac=document.getElementById('f-kupac').value.trim();
    var artikal=document.getElementById('f-artikal').value.trim();
    var iznos=parseInt(document.getElementById('f-iznos').value,10);
    if(D.validateOrder({kupac:kupac,artikal:artikal,iznos:iznos}).length){ document.getElementById('formErr').style.display='block'; return; }
    var data={ kupac:kupac, tel:document.getElementById('f-tel').value.trim(), adresa:document.getElementById('f-adresa').value.trim(), grad:document.getElementById('f-grad').value.trim(), postanski:document.getElementById('f-postanski').value.trim(), artikal:artikal, iznos:iznos, kurir:document.getElementById('f-kurir').value, status:document.getElementById('f-status').value, tracking:document.getElementById('f-tracking').value.trim(), napomena:document.getElementById('f-napomena').value.trim() };
    document.getElementById('saveBtn').disabled=true;
    var ok=(id===null||id===undefined)?await createOrder(data):await patchOrder(id,data);
    if(ok) closeDrawer(); else document.getElementById('saveBtn').disabled=false;
  }
  async function changeStatus(id,s){ var patch=D.statusPatch(s); var ok=await patchOrder(id,patch); if(ok) openDrawer(id); }
  async function toggleCodPaid(id){ var o=orders.find(function(x){return x.id===id;}); if(!o) return; var ok=await patchOrder(id,{cod_paid:!o.cod_paid}); if(ok) openDrawer(id); }
  async function markCourierPaid(k){ var bal=D.codByCourier(periodList()).find(function(b){return b.courier===k;}); if(!bal||!bal.dueOrderIds.length) return; var r=await db.from('orders').update({cod_paid:true}).in('id',bal.dueOrderIds); if(r.error){ toast(t('t.err')+r.error.message); return; } await loadOrders(); toast(t('t.markedPaid')+k); }
  async function deleteOrder(id){ if(!confirm(t('t.confirmDelete'))) return; var ok=await removeOrder(id); if(ok){ closeDrawer(); toast(t('t.deleted')); } }

  async function setTracking(id){
    var o=orders.find(function(x){return x.id===id;}); if(!o) return false;
    var val=prompt(t('t.promptTracking'), o.tracking||'');
    if(val===null) return false;
    var ok=await patchOrder(id,{tracking:val.trim()}); if(ok) openDrawer(id); return ok;
  }
  async function genLabel(id){
    var o=orders.find(function(x){return x.id===id;}); if(!o) return;
    if(!o.tracking){ if(!await setTracking(id)) return; o=orders.find(function(x){return x.id===id;}); if(!o||!o.tracking) return; }
    var bars=''; for(var i=0;i<40;i++){ bars+='<span style="height:'+(18+Math.round(Math.random()*26))+'px"></span>'; }
    var lr=function(k,v){ return '<div class="lr"><span class="k">'+k+'</span><span>'+v+'</span></div>'; };
    document.getElementById('labelSheet').innerHTML=
      '<h4>'+t('lbl.head')+'</h4><div class="lbrand">Pošiljko</div>'+
      '<div class="lgrid">'+lr(t('lbl.recipient'),esc(o.kupac))+lr(t('lbl.phone'),esc(o.tel||'—'))+lr(t('lbl.address'),esc(o.adresa||'—'))+lr(t('lbl.city'),esc([o.postanski,o.grad].filter(Boolean).join(' ')||'—'))+lr(t('lbl.contents'),esc(o.artikal))+lr(t('lbl.courier'),esc(o.kurir||'—'))+lr(t('lbl.cod'),'<b>'+rsd(o.iznos)+'</b>')+'</div>'+
      '<div class="bars">'+bars+'</div><div class="code">'+esc(o.tracking||'—')+'</div>'+
      '<div class="label-actions"><button class="btn brand" style="flex:1;justify-content:center" onclick="window.print()">'+t('lbl.print')+'</button><button class="btn" style="flex:1;justify-content:center" onclick="closeLabel()">'+t('lbl.close')+'</button></div>';
    document.getElementById('printOverlay').classList.add('open');
  }
  function closeLabel(){ document.getElementById('printOverlay').classList.remove('open'); }

  function invNumber(o){
    var d=o.created_at?new Date(o.created_at):new Date();
    var idpart=String(o.id).replace(/-/g,'').slice(0,4).toUpperCase();
    return 'RN-'+d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+idpart;
  }
  function makeInvoice(id){
    var o=orders.find(function(x){return x.id===id;}); if(!o) return;
    var p=profile||{};
    var issName = p.firma || ((p.ime||'')+' '+(p.prezime||'')).trim() || t('inv.yourCompany');
    var issLines=[];
    if(p.firma && ((p.ime||'')||(p.prezime||''))) issLines.push(t('inv.contact')+((p.ime||'')+' '+(p.prezime||'')).trim());
    if(p.adresa) issLines.push(esc(p.adresa));
    if(p.telefon) issLines.push(t('inv.tel')+esc(p.telefon));
    if(currentUser.email) issLines.push(esc(currentUser.email));
    var reg=[]; if(p.pib) reg.push('PIB: '+esc(p.pib)); if(p.mb) reg.push('MB: '+esc(p.mb));
    if(reg.length) issLines.push(reg.join(' · '));
    if(p.ziro) issLines.push(t('inv.bank')+esc(p.ziro));
    var setupHint = (!p.firma && !p.adresa && !p.pib) ? '<div style="background:#fdf1da;color:#9a6a12;font-size:12px;padding:8px 10px;border-radius:8px;margin-bottom:14px">'+t('inv.tip')+'</div>' : '';
    var datum = shortDate(o.created_at) === '—' ? shortDate(new Date().toISOString()) : shortDate(o.created_at);
    document.getElementById('invSheet').innerHTML=
      setupHint+
      '<div class="inv-top">'+
        '<div class="inv-iss"><div class="nm">'+esc(issName)+'</div>'+issLines.map(function(l){return '<div class="mut">'+l+'</div>';}).join('')+'</div>'+
        '<div class="inv-meta"><h3>'+t('inv.title')+'</h3><div>'+t('inv.no')+'<b>'+invNumber(o)+'</b></div><div>'+t('inv.date')+'<b>'+datum+'</b></div></div>'+
      '</div>'+
      '<div class="inv-buyer"><div class="lbl">'+t('inv.buyer')+'</div><div><b>'+esc(o.kupac)+'</b></div>'+(o.adresa?'<div>'+esc(o.adresa)+'</div>':'')+([o.postanski,o.grad].filter(Boolean).length?'<div>'+esc([o.postanski,o.grad].filter(Boolean).join(' '))+'</div>':'')+(o.tel?'<div>'+t('inv.tel')+esc(o.tel)+'</div>':'')+'</div>'+
      '<table class="inv"><thead><tr><th style="width:36px">'+t('inv.rbr')+'</th><th>'+t('inv.name')+'</th><th class="r" style="width:70px">'+t('inv.qty')+'</th><th class="r" style="width:110px">'+t('inv.price')+'</th><th class="r" style="width:120px">'+t('inv.amount')+'</th></tr></thead>'+
      '<tbody><tr><td>1.</td><td>'+esc(o.artikal)+'</td><td class="r">1</td><td class="r">'+rsd(o.iznos)+'</td><td class="r">'+rsd(o.iznos)+'</td></tr></tbody></table>'+
      '<div class="inv-tot"><div class="box">'+
        '<div class="row"><span>'+t('inv.subtotal')+'</span><span>'+rsd(o.iznos)+'</span></div>'+
        '<div class="row grand"><span>'+t('inv.totalCod')+'</span><span>'+rsd(o.iznos)+'</span></div>'+
      '</div></div>'+
      '<div class="inv-buyer" style="margin-bottom:8px"><span class="lbl">'+t('inv.payMethod')+'</span> &nbsp; '+t('inv.cod')+(o.kurir?' — '+esc(o.kurir):'')+(o.tracking?' ('+t('inv.trk')+esc(o.tracking)+')':'')+'</div>'+
      '<div class="inv-note">'+t('inv.note')+'</div>'+
      '<div class="inv-actions"><button class="btn brand" style="flex:1;justify-content:center" onclick="window.print()">'+t('inv.printPdf')+'</button><button class="btn" style="flex:1;justify-content:center" onclick="closeInv()">'+t('inv.close')+'</button></div>';
    document.getElementById('invOverlay').classList.add('open');
  }
  function closeInv(){ document.getElementById('invOverlay').classList.remove('open'); }

  function exportCSV(){
    var csv=D.toCsv(orders, ORDNO);
    try{ var blob=new Blob([csv],{type:'text/csv;charset=utf-8'}); var url=URL.createObjectURL(blob); var a=document.createElement('a'); a.href=url; a.download='posiljko-porudzbine.csv'; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(function(){ URL.revokeObjectURL(url); },1000); }catch(e){ toast(t('t.csvFail')); }
  }

  function openSettings(){
    var p=profile||{};
    var html='<div class="dhead"><h2>'+t('set.title')+'</h2><button class="close" onclick="closeDrawer()" aria-label="'+esc(t('d.close'))+'">×</button></div>'+
      '<p class="muted" style="margin:-6px 0 14px">'+t('set.sub')+'</p>'+
      '<p class="err" id="setErr">'+t('set.err')+'</p>'+
      '<div class="two"><div class="field"><label>'+t('set.ime')+'</label><input id="s-ime" value="'+esc(p.ime||'')+'"></div><div class="field"><label>'+t('set.prezime')+'</label><input id="s-prezime" value="'+esc(p.prezime||'')+'"></div></div>'+
      '<div class="field"><label>'+t('set.firma')+'</label><input id="s-firma" value="'+esc(p.firma||'')+'"></div>'+
      '<div class="field"><label>'+t('set.tel')+'</label><input id="s-tel" value="'+esc(p.telefon||'')+'"></div>'+
      '<div class="field"><label>'+t('set.email')+'</label><input value="'+esc(currentUser.email||'')+'" disabled style="opacity:.6"></div>'+
      '<div class="steplbl" style="margin-top:6px">'+t('set.invHead')+'</div>'+
      '<div class="field"><label>'+t('set.adresa')+'</label><input id="s-adresa" value="'+esc(p.adresa||'')+'" placeholder="'+esc(t('set.adresaPh'))+'"></div>'+
      '<div class="two"><div class="field"><label>'+t('set.pib')+'</label><input id="s-pib" value="'+esc(p.pib||'')+'"></div><div class="field"><label>'+t('set.mb')+'</label><input id="s-mb" value="'+esc(p.mb||'')+'"></div></div>'+
      '<div class="field"><label>'+t('set.ziro')+'</label><input id="s-ziro" value="'+esc(p.ziro||'')+'" placeholder="xxx-xxxxxxxxxx-xx"></div>'+
      '<button class="btn brand" style="width:100%;margin-top:6px;justify-content:center" id="setSave" onclick="saveSettings()">'+t('set.save')+'</button>';
    showDrawer(html);
  }
  async function saveSettings(){
    var ime=document.getElementById('s-ime').value.trim();
    var prezime=document.getElementById('s-prezime').value.trim();
    if(!ime||!prezime){ document.getElementById('setErr').style.display='block'; return; }
    var data={ ime:ime, prezime:prezime, firma:document.getElementById('s-firma').value.trim(), telefon:document.getElementById('s-tel').value.trim(),
      adresa:document.getElementById('s-adresa').value.trim(), pib:document.getElementById('s-pib').value.trim(), mb:document.getElementById('s-mb').value.trim(), ziro:document.getElementById('s-ziro').value.trim() };
    document.getElementById('setSave').disabled=true;
    var r=await db.auth.updateUser({ data:data });
    if(r.error){ toast(t('t.err')+r.error.message); document.getElementById('setSave').disabled=false; return; }
    profile=Object.assign({},profile,data); refreshWho(); renderWelcome(); closeDrawer(); toast(t('set.saved'));
  }

  var _rec=null,_recBtn=null;
  function dictate(targetId,btn){
    if(!VOICE_OK){ toast(t('v.noSupport')); return; }
    if(_rec){ try{_rec.stop();}catch(e){} return; }
    var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
    var rec=new SR(); rec.lang = (LANG==='en'?'en-US':'sr-RS'); rec.interimResults=false; rec.maxAlternatives=1; rec.continuous=false;
    _rec=rec; _recBtn=btn; btn.classList.add('rec');
    rec.onresult=function(ev){ var txt=ev.results[0][0].transcript; var el=document.getElementById(targetId); if(!el) return; el.value=el.value?(el.value.trim()+' '+txt):txt; el.dispatchEvent(new Event('input')); };
    rec.onerror=function(ev){ toast(t('v.voice')+(ev.error==='not-allowed'?t('v.allowMic'):ev.error)); };
    rec.onend=function(){ if(_recBtn) _recBtn.classList.remove('rec'); _rec=null; _recBtn=null; };
    try{ rec.start(); }catch(e){ btn.classList.remove('rec'); _rec=null; }
  }

  function showDrawer(html){ var d=document.getElementById('drawer'); d.innerHTML=html; d.classList.add('on'); document.getElementById('dim').classList.add('on'); }
  function closeDrawer(){ if(_rec){ try{_rec.stop();}catch(e){} } document.getElementById('drawer').classList.remove('on'); document.getElementById('dim').classList.remove('on'); }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ closeDrawer(); closeLabel(); closeInv(); } });

  // inline onclick handleri traže globalne funkcije
  Object.assign(window, { addDemo, changeStatus, closeDrawer, closeInv, closeLabel, copyForCourier, deleteOrder, dictate, genLabel, makeInvoice, markCourierPaid, onGradInput, openDrawer, openEdit, saveOrder, saveSettings, setFilter, setTracking, switchTab, toggleCodPaid, bulkLabels, doAuth, exportCSV, openNew, openSettings, removeDemo, renderAll, renderOrders, signOut, toggleAuthMode, toggleLang });
export {};
