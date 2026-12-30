/* Morph Kit: al bajar, un objeto 3D se achica a la esquina y desde él se abre lo real (foto o video).
   HTML: <div class="morph" data-morph><img class="real" ...> o <video class="real" data-src="..."><img class="obj" ...><span class="morph-cap"><i></i>Texto</span></div> */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ms = [...document.querySelectorAll('[data-morph]')]; if (!ms.length) return;
  if (reduce) { ms.forEach(m => { const v = m.querySelector('video'); if (v) v.src = v.dataset.src; }); return; }
  let tick = false;
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const upd = () => {
    tick = false; const vh = innerHeight;
    ms.forEach(m => {
      const r = m.getBoundingClientRect(), raw = Math.min(1, Math.max(0, (vh * .85 - (r.top + r.height / 2)) / (vh * .4))), p = ease(raw);
      m.style.setProperty('--p', p.toFixed(3));
      const v = m.querySelector('video');
      if (v) { if (p > .3 && r.bottom > 0 && r.top < vh) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else if (!v.paused) v.pause(); }
    });
  };
  const req = () => { if (!tick) { tick = true; requestAnimationFrame(upd); } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); upd();
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) ms.forEach(m => {
    m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(); m.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 10).toFixed(1) + 'deg'); m.style.setProperty('--rx', (-((e.clientY - r.top) / r.height - .5) * 8).toFixed(1) + 'deg'); });
    m.addEventListener('pointerleave', () => { m.style.setProperty('--ry', '0deg'); m.style.setProperty('--rx', '0deg'); });
  });
})();
