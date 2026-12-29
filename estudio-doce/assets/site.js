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

  /* péndulo: la cámara colgada barre de un proyecto al siguiente; se puede agarrar y tirar */
  const pd = $('#pd');
  if (pd) {
    const order = JSON.parse(pd.dataset.order), imgs = JSON.parse(pd.dataset.imgs);
    const L = [...pd.querySelectorAll('.pd-layer')], bob = $('#pdBob'), line = $('#pdLine'), hint = $('#pdHint'), eg = $('#pdEdge'), ec = $('#pdEdgeCore');
    let cam3d = null, tried3d = false;
    const load3d = () => {                          /* la cámara 3D se carga solo cuando se ve la sección */
      if (tried3d || reduce || !window.WebGLRenderingContext) return; tried3d = true;
      import('./3d/doce3d.js').then(m => {
        cam3d = m.mount(pd, 'assets/3d/camara.glb', { size: W < 700 ? 92 : 128, baseYaw: -0.3, onReady: () => pd.classList.add('has3d') });
      }).catch(() => {});
    };
    const fill = (el, k) => {
      const c = (window.CASES || {})[k] || {};
      el.dataset.k = k;
      el.innerHTML = `<img src="v2/media/${imgs[k]}-s.webp" srcset="v2/media/${imgs[k]}-s.webp 800w, v2/media/${imgs[k]}.webp 1600w" sizes="(max-width:700px) 92vw, 1180px" alt="" draggable="false"><div class="pd-txt"><span class="mono">${c.s || ''}</span><b>${c.c || ''}</b><span>${c.p || ''}</span></div>`;
    };
    let cur = 0, base = 0, dir = 1;               /* base: capa de abajo; dir: hacia dónde barre */
    fill(L[0], order[0]); fill(L[1], order[1]);
    const setRoles = () => { L[base].style.zIndex = 1; L[base].style.clipPath = 'none'; L[1 - base].style.zIndex = 2; };
    setRoles();
    let W = 0, H = 0, px = 0, py = 0, R = 0, Afull = 30;
    const size = () => {
      const r = pd.getBoundingClientRect(); W = r.width; H = r.height;
      px = W / 2; py = -0.35 * H; R = (W < 700 ? 0.78 : 0.95) * H;
      Afull = Math.atan((W * .66) / (H - py)) * 180 / Math.PI;
      $('#pdRope').setAttribute('viewBox', `0 0 ${W} ${H}`);
      if (cam3d) { cam3d.resize(); cam3d.set(W < 700 ? 92 : 128); }
    };
    size(); addEventListener('resize', size);
    const g = 1.95;                                /* período de unos 4,5 s */
    let th = -(Afull + 3) * Math.PI / 180, om = 0, drag = false, lastT = 0, vis = false, moved = 0;
    const amp = () => (Afull + 3) * Math.PI / 180;
    /* la soga barre: abajo pasa primero; cuando pasó la esquina de abajo, la de arriba la sigue hasta cubrir todo */
    const edges = t => {
      const tn = Math.tan(t), x0 = px + (0 - py) * tn, x1 = px + (H - py) * tn;
      if (dir > 0) { const k = Math.max(0, Math.min(1, (x1 - W) / (W * .12))); return [x0 + (Math.max(x0, W) - x0) * k, x1, k]; }
      const k = Math.max(0, Math.min(1, (0 - x1) / (W * .12))); return [x0 - (x0 - Math.min(x0, 0)) * k, x1, k];
    };
    const clipFor = t => {
      const [x0, x1] = edges(t);
      return dir > 0 ? `polygon(-2px -2px,${x0}px -2px,${x1}px ${H + 2}px,-2px ${H + 2}px)` : `polygon(${x0}px -2px,${W + 2}px -2px,${W + 2}px ${H + 2}px,${x1}px ${H + 2}px)`;
    };
    const commitIfDone = () => {
      if (edges(th)[2] < 1) return;
      base = 1 - base; cur = (cur + 1) % order.length; dir = -dir;
      fill(L[1 - base], order[(cur + 1) % order.length]); setRoles();
    };
    const step = now => {
      if (!vis) { lastT = 0; return; }
      const dt = lastT ? Math.min(.033, (now - lastT) / 1000) : .016; lastT = now;
      if (!drag && !reduce) {
        om += -g * Math.sin(th) * dt; om *= .9995; th += om * dt;
        /* mantiene la energía para que siempre complete la pasada */
        const A = amp(), E = .5 * om * om + g * (1 - Math.cos(th)), Et = g * (1 - Math.cos(A));
        if (Math.abs(th) < .25 && E < Et) om += Math.sign(om || 1) * Math.min(.06, Et - E);
        if (E > Et * 1.6) om *= .985;
      }
      if (om * dir < -0.05 && !drag) { /* invirtió antes de terminar: la barrida vuelve */ }
      commitIfDone();
      const bx = px + R * Math.sin(th), by = py + R * Math.cos(th);
      line.setAttribute('x1', px); line.setAttribute('y1', py); line.setAttribute('x2', bx); line.setAttribute('y2', by);
      bob.style.transform = `translate(${bx - bob.offsetWidth / 2}px,${by}px) rotate(${(-th * 180 / Math.PI).toFixed(2)}deg)`;
      const [e0, e1, ek] = edges(th), on = ek < 1 ? 1 : 0;   /* borde de luz donde la imagen nueva entra */
      eg.setAttribute('x1', e0); eg.setAttribute('y1', 0); eg.setAttribute('x2', e1); eg.setAttribute('y2', H);
      ec.setAttribute('x1', e0); ec.setAttribute('y1', 0); ec.setAttribute('x2', e1); ec.setAttribute('y2', H);
      eg.style.opacity = on * .55; ec.style.opacity = on * .85;
      if (cam3d) cam3d.frame(bx, by, th, om, now / 1000);
      L[1 - base].style.clipPath = clipFor(th);
      requestAnimationFrame(step);
    };
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { size(); load3d(); requestAnimationFrame(step); } }, { rootMargin: '100px' }).observe(pd);

    /* agarrar y tirar */
    let lastA = 0, lastAT = 0;
    const angAt = e => { const r = pd.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - px, e.clientY - r.top - py); };
    bob.addEventListener('pointerdown', e => {
      drag = true; moved = 0; bob.setPointerCapture(e.pointerId); lastA = angAt(e); lastAT = performance.now(); om = 0; hint.classList.add('off');
    });
    bob.addEventListener('pointermove', e => {
      if (!drag) return;
      const a = Math.max(-1.35, Math.min(1.35, angAt(e))), t = performance.now(), d = (t - lastAT) / 1000;
      if (d > 0) om = om * .5 + ((a - lastA) / d) * .5;
      moved += Math.abs(a - th); th = a; lastA = a; lastAT = t;
      if (om * dir < 0 && Math.abs(om) > .5) { /* lo tiran hacia el otro lado: barrida en esa dirección */ }
    });
    const up = () => { if (!drag) return; drag = false; om = Math.max(-6, Math.min(6, om)); };
    bob.addEventListener('pointerup', up); bob.addEventListener('pointercancel', up);

    /* tocar el proyecto abre su ficha (el del lado que se ve en ese punto) */
    pd.addEventListener('click', e => {
      if (e.target.closest('.pd-bob')) return;
      const r = pd.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const [e0, e1] = edges(th), lx = e0 + (e1 - e0) * (y / H), onNext = dir > 0 ? x < lx : x > lx;
      openCase(L[onNext ? 1 - base : base].dataset.k);
    });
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
