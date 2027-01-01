/* Obra Digital: sello "Creado con Obra Digital", abajo a la izquierda.
   Uso, antes de </body>:  <script src="https://obradigitalutah.com/assets/badge.js" data-site="nombre-del-cliente" defer></script>
   data-theme="light" para fondos oscuros. data-bottom="88" si el sitio tiene una barra fija abajo (si no, la detecta sola).
   El texto vive aquí: al cambiarlo, cambia en todos los sitios a la vez. */
(function(){
  var s=document.currentScript;if(!s||window.__obraBadge)return;window.__obraBadge=1;
  var site=(s.dataset.site||'sitio').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,40),light=s.dataset.theme==='light';
  var TXT={en:['Made with Obra Digital','Want one too?'],es:['Creado con Obra Digital','¿Quieres una también?']};
  function es(){return /^es/i.test(document.documentElement.lang||'')}
  function mount(){
    var host=document.createElement('div');host.id='obra-badge';
    host.style.cssText='position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:70;line-height:0';
    var r=host.attachShadow({mode:'open'});
    r.innerHTML='<style>a{display:inline-flex;align-items:center;gap:9px;min-height:44px;padding:5px 14px 5px 6px;border-radius:12px;text-decoration:none;font:500 12px/1.25 system-ui,-apple-system,"Segoe UI",sans-serif;box-sizing:border-box;'+
      (light?'background:#fff;color:#1C1C1E':'background:#1C1C1E;color:#F7F5F2')+';box-shadow:0 1px 2px rgba(0,0,0,.25),0 8px 22px -8px rgba(0,0,0,.45);transition:padding .25s}'+
      'svg{width:34px;height:34px;flex:none;border-radius:8px;background:#1C1C1E}b{display:block;font-weight:700;color:'+(light?'#A8430F':'#FF9A5C')+'}'+
      '.t{overflow:hidden;white-space:nowrap;max-width:190px;transition:max-width .3s,opacity .2s}a.min{padding-right:6px;gap:0}a.min .t{max-width:0;opacity:0}'+
      'a.min:hover,a.min:focus-visible{padding-right:14px;gap:9px}a.min:hover .t,a.min:focus-visible .t{max-width:190px;opacity:1}'+
      'a:focus-visible{outline:3px solid #F26B1D;outline-offset:2px}@media(prefers-reduced-motion:reduce){a,.t{transition:none}}@media print{a{display:none}}</style>'+
      '<a target="_blank" rel="noopener nofollow"><svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(6.4 6.4) scale(.8)"><rect x="5.5" y="19.5" width="53" height="25" rx="12.5" fill="none" stroke="#F26B1D" stroke-width="5"/><circle cx="32" cy="32" r="6.5" fill="#F26B1D"/><path d="M18 24h3v16h-3zM43 24h3v16h-3z" fill="#F26B1D"/></g></svg><span class="t"><span class="l1"></span><b class="l2"></b></span></a>';
    var a=r.querySelector('a');
    function draw(){var t=TXT[es()?'es':'en'];r.querySelector('.l1').textContent=t[0];r.querySelector('.l2').textContent=t[1];
      a.setAttribute('aria-label',t[0]+'. '+t[1]);a.href='https://obradigitalutah.com/free/?ref='+site+'&lang='+(es()?'es':'en')}
    draw();document.body.appendChild(host);
    new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    // No tapa una barra fija del sitio: si hay una abajo, se pone encima.
    function dodge(){var b=+s.dataset.bottom||0;
      if(!b){host.style.display='none';var e=document.elementFromPoint(30,innerHeight-30);host.style.display='';
        while(e&&e!==document.body&&e!==document.documentElement){if(getComputedStyle(e).position==='fixed'){var q=e.getBoundingClientRect();if(q.height<160)b=innerHeight-q.top+8;break}e=e.parentElement}}
      host.style.bottom=b?b+'px':'calc(12px + env(safe-area-inset-bottom,0px))'}
    dodge();setTimeout(dodge,1500);addEventListener('resize',dodge);
    // Al bajar se recoge al logo; arriba y al final de la página se ve completo.
    function fold(){var d=document.documentElement,end=d.scrollHeight-innerHeight;a.classList.toggle('min',scrollY>240&&scrollY<end-240)}
    addEventListener('scroll',fold,{passive:true});fold();
  }
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();
