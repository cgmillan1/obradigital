/* Obra Digital: barra fija de contacto en celular (Llamar, WhatsApp, Concepto gratis).
   Uso: <script src="/assets/contact-bar.js" data-from="trade-roofers" defer></script> */
(function(){
  var s=document.currentScript,from=(s&&s.dataset.from)||'site';
  var PHONE='+18017194237',WA='18017194237';
  var css='.obar{display:none}@media(max-width:760px){.obar{display:grid;grid-template-columns:1fr 1fr 1.35fr;gap:8px;position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:80;background:rgba(28,28,30,.94);backdrop-filter:blur(10px);border-radius:18px;padding:8px;box-shadow:0 14px 34px rgba(0,0,0,.35)}'+
   '.obar a{display:flex;align-items:center;justify-content:center;gap:7px;min-height:48px;border-radius:12px;font:700 15px Inter,system-ui,sans-serif;text-decoration:none;color:#fff;background:#2c2c30}'+
   '.obar a.wa{background:#1F8A4C}.obar a.go{background:#F26B1D;color:#1C1C1E}.obar svg{width:18px;height:18px;flex:none}'+
   '.obar a:focus-visible{outline:2px solid #fff;outline-offset:2px}body.has-obar{padding-bottom:88px}.has-obar .stickycta{display:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function es(){return (document.documentElement.lang||'en').indexOf('es')===0}
  var msgEn='Hi Cristian, I saw obradigitalutah.com and I would like a free concept for my business.';
  var msgEs='Hola Cristian, vi obradigitalutah.com y quiero un concepto gratis para mi negocio.';
  var root=location.pathname.split('/').length>2?'/':'';
  var bar=document.createElement('nav');bar.className='obar';bar.setAttribute('aria-label','Contact');
  function draw(){var e=es();
    bar.innerHTML='<a href="tel:'+PHONE+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>'+(e?'Llamar':'Call')+'</a>'+
     '<a class="wa" href="https://wa.me/'+WA+'?text='+encodeURIComponent(e?msgEs:msgEn)+'" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg>WhatsApp</a>'+
     '<a class="go" href="/book/?from='+encodeURIComponent(from)+'">'+(e?'Concepto gratis':'Free concept')+'</a>'}
  function mount(){draw();document.body.appendChild(bar);document.body.classList.add('has-obar');
    new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();
