/* Estudio Doce · demo de sitio (kit de marca 2026): menú, timecode REC, video del hero, aparecer al hacer scroll, portal de ejemplo, formulario y reel. */
(function () {
  const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* menú y barra fija */
  const nav = $('#nav'), mbar = $('#mbar'), burger = $('#burger'), mnav = $('#mnav');
  const onScroll = () => { const y = scrollY; nav.classList.toggle('solid', y > 40); mbar.classList.toggle('show', y > innerHeight * .7); };
  addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', o); mnav.hidden = !o; nav.classList.add('solid'); });
  mnav.addEventListener('click', e => { if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); mnav.hidden = true; } });

  /* hero: tomas reales de su reel 2025 en 4K, en movimiento. Cada pantalla baja su versión:
     celular vertical 772x1372 (2 MB), computadora 2560 px (4,8 MB), pantallas grandes o retina 3456 px (7 MB).
     El video empieza a bajar cuando la página ya cargó; mientras tanto se ve la portada. */
  const vid = $('#heroVid'), himg = $('#heroImg'), tags = $$('.hero-tags li');
  const CUTS = [1.04, 2.04, 3.0, 3.76, 4.76, 5.76, 6.6];   // fin de cada toma: viñedos, cordillera, rajo, maquinaria, nieve, dique, equipo
  const setTag = i => tags.forEach((li, k) => li.classList.toggle('on', k === i));
  const save = navigator.connection && (navigator.connection.saveData || /(^|-)2g$/.test(navigator.connection.effectiveType || ''));
  const still = () => { if (innerWidth > 620) himg.src = 'assets/photos/hero-last.webp'; setTag(6); };
  const pick = () => innerWidth <= 620 ? 'hero-m.mp4' : (screen.width * (devicePixelRatio || 1) >= 3000 && innerWidth >= 1200 ? 'hero-k.mp4' : 'hero-d.mp4');
  if (reduce || save) { vid.remove(); still(); }
  else {
    const start = () => {
      vid.src = 'assets/photos/' + pick();
      vid.addEventListener('playing', () => vid.classList.add('on'), { once: true });
      vid.addEventListener('timeupdate', () => { const t = vid.currentTime; setTag(Math.max(0, CUTS.findIndex(c => t < c))); });
      vid.addEventListener('error', () => { vid.remove(); still(); }, { once: true });
      const pr = vid.play(); if (pr && pr.catch) pr.catch(() => { vid.remove(); still(); });
      setTag(0);
    };
    if (document.readyState === 'complete') setTimeout(start, 150); else addEventListener('load', () => setTimeout(start, 150), { once: true });
  }

  /* portal de ejemplo: el anillo cuenta hasta 57 */
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return; o.disconnect();
    const pct = 57; $('#ring').style.strokeDashoffset = 314 * (1 - pct / 100);
    const n = $('#ringN'), t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / 2000); n.textContent = Math.round(pct * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    reduce ? (n.textContent = pct) : requestAnimationFrame(tick);
  }), { threshold: .4 }).observe($('.phone'));

  /* formulario: en la demo la consulta llega al panel del estudio (pestaña Leads) */
  const f = $('#qform');
  f.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    [['q_name', v => v.trim().length > 1], ['q_phone', v => v.replace(/\D/g, '').length >= 10]].forEach(([id, test]) => {
      const el = $('#' + id), good = test(el.value); el.closest('.fld').classList.toggle('err', !good); if (!good && ok) { el.focus(); ok = false; }
    });
    if (!ok) return;
    const d = Object.fromEntries(new FormData(f));
    const lead = { name: d.name.trim(), phone: d.phone.replace(/\D/g, ''), email: (d.email || '').trim(), city: 'San Juan', service: d.service, message: (d.company ? 'Empresa: ' + d.company.trim() + '. ' : '') + (d.message || '').trim(), lang: 'es' };
    try { const k = 'doce-demo-newleads', a = JSON.parse(localStorage.getItem(k) || '[]'); a.push(lead); localStorage.setItem(k, JSON.stringify(a)); } catch (_) {}
    $('#qok').hidden = false; $('#qok b').focus?.();
  });

  /* reel 2025 en una ventana */
  const dlg = $('#reel'), rv = $('#reelVid');
  $$('[data-reel]').forEach(b => b.addEventListener('click', () => { if (!rv.src) rv.src = rv.dataset.src; dlg.showModal(); rv.play().catch(() => {}); }));
  const close = () => { rv.pause(); dlg.close(); };
  $('#closeReel').addEventListener('click', close);
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => rv.pause());
  rv.addEventListener('error', () => { dlg.close(); location.hash = 'trabajos'; }, { once: true });

  /* REC: el timecode del hero corre como el de una cámara (24 cuadros por segundo) */
  const tc = $('#tc');
  if (tc && !reduce) {
    const t0 = performance.now(), p2 = n => String(n).padStart(2, '0');
    let last = -1;
    const run = now => {
      const f = Math.floor((now - t0) / 1000 * 24) + 1;
      if (f !== last) { last = f; const s = Math.floor(f / 24); tc.textContent = `${p2(Math.floor(s / 3600))}:${p2(Math.floor(s / 60) % 60)}:${p2(s % 60)}:${p2(f % 24)}`; }
      if (scrollY < innerHeight) requestAnimationFrame(run);
      else { const back = () => { if (scrollY < innerHeight) { removeEventListener('scroll', back); requestAnimationFrame(run); } }; addEventListener('scroll', back, { passive: true }); }
    };
    requestAnimationFrame(run);
  }

  /* cámara colgante: péndulo + scroll elige el proyecto */
  const sw = $('#swing');
  if (sw) {
    const arm = $('#swArm'), scr = $('#swScreen'), simgs = [...scr.querySelectorAll('img')], flash = $('#swFlash');
    const n = simgs.length, p2 = x => String(x).padStart(2, '0');
    let cur = 0, kick = 0, lastY = scrollY, vis = false, t0 = performance.now();
    const setProj = i => {
      if (i === cur) return;
      simgs[cur].classList.remove('on'); simgs[i].classList.add('on'); cur = i;
      const k = simgs[i].dataset.k, c = (window.CASES || {})[k] || {};
      $('#swS').textContent = c.s || ''; $('#swC').textContent = c.c || ''; $('#swP').textContent = c.p || '';
      $('#swN').textContent = `${p2(i + 1)} / ${p2(n)}`;
      scr.href = '#' + k; scr.dataset.case = k;
      flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
      kick += (i % 2 ? -1 : 1) * 5;
    };
    const loop = now => {
      if (!vis) return;
      const y = scrollY; kick += (y - lastY) * .025; lastY = y; kick *= .95; kick = Math.max(-14, Math.min(14, kick));
      const ang = reduce ? 0 : 4.5 * Math.sin((now - t0) / 1000 * 1.9) + kick;
      arm.style.transform = `translateX(-50%) rotate(${ang.toFixed(2)}deg)`;
      const dx = -Math.sin(ang * Math.PI / 180) * 14;
      simgs[cur].style.transform = `translate3d(${dx.toFixed(2)}%,0,0)`;
      const r = sw.getBoundingClientRect(), pr = Math.min(.999, Math.max(0, -r.top / (r.height - innerHeight)));
      setProj(Math.floor(pr * n));
      requestAnimationFrame(loop);
    };
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { lastY = scrollY; requestAnimationFrame(loop); } }).observe(sw);
  }

  /* ficha de cada proyecto */
  const cd = $('#case');
  const openCase = k => {
    const c = (window.CASES || {})[k]; if (!c || !cd) return;
    $('#caseS').textContent = c.s; $('#caseT').textContent = c.c; $('#caseP').textContent = c.p; $('#caseD').textContent = c.d;
    $('#caseImgs').innerHTML = c.imgs.map((f, i) => `<img src="v2/media/${f}${i ? '-s' : ''}.webp" alt="">`).join('');
    cd.showModal(); cd.querySelector('.case-in').scrollTop = 0; history.replaceState(null, '', '#' + k);
  };
  const closeCase = () => { cd.close(); history.replaceState(null, '', location.pathname + location.search); };
  if (cd) {
    $$('[data-case]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openCase(a.dataset.case); }));
    $('#closeCase').addEventListener('click', closeCase);
    cd.addEventListener('cancel', e => { e.preventDefault(); closeCase(); });
    cd.addEventListener('click', e => { if (e.target === cd) closeCase(); });
    cd.querySelector('[data-close]').addEventListener('click', () => cd.close());
    if (window.CASES && CASES[location.hash.slice(1)]) openCase(location.hash.slice(1));
  }

  onScroll();
})();
