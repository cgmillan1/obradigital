/* Obra Digital: avisa cuando alguien abre un demo.
   Uso: <script src="../assets/obra-track.js" data-demo="t-miller" data-name="T. Miller Construction" data-page="wrapper" defer></script>
   Con ?prueba=1 la visita se marca como prueba y no cuenta en el resumen.
   Abre cualquier demo con ?yo=1 una vez para que tus visitas no cuenten en ese navegador (?yo=0 lo quita). */
(function () {
  var EXEC = 'https://script.google.com/macros/s/AKfycbyIUvRR1l4k5IlVVgFW4C2TjQ7ZUOY2uCIbwUJ5Yhzqxjw1iZiSq3EOK-CNOBirIC_1/exec';
  var s = document.currentScript;
  if (!s) return;
  try {
    var q = new URLSearchParams(location.search);
    if (q.get('yo') === '1') localStorage.setItem('obra_me', '1');
    if (q.get('yo') === '0') localStorage.removeItem('obra_me');
    if (localStorage.getItem('obra_me') === '1') return;
  } catch (e) {}
  if (window.self !== window.top) return;

  var demo = s.dataset.demo || '';
  var name = s.dataset.name || '';
  var page = s.dataset.page || 'wrapper';
  if (page === 'book') {
    demo = (q && q.get('from')) || 'general';
    name = (q && q.get('n')) || (demo === 'general' ? 'Sin demo' : demo);
  }
  if (!/^[a-z0-9-]{1,40}$/.test(demo)) return;

  var vid = '';
  try {
    vid = localStorage.getItem('obra_vid');
    if (!vid) {
      vid = Math.random().toString(36).slice(2, 12);
      localStorage.setItem('obra_vid', vid);
    }
  } catch (e) { vid = 'anon' + Math.random().toString(36).slice(2, 8); }

  var ref = '';
  try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
  var lang = (q && q.get('lang')) === 'es' ? 'es' : 'en';
  var dev = window.matchMedia && matchMedia('(pointer:coarse)').matches ? 'm' : 'd';

  var params = { d: demo, n: name, p: page, v: vid, dev: dev, l: lang, r: ref };
  if (q && q.get('prueba') === '1') params.test = '1';
  var url = EXEC + '?' + new URLSearchParams(params).toString();
  try {
    fetch(url, { mode: 'no-cors', keepalive: true }).catch(function () { new Image().src = url; });
  } catch (e) {
    new Image().src = url;
  }
})();
