/* Estudio Doce · demo de sitio (kit de marca 2026): menú, timecode REC, video del hero, aparecer al hacer scroll, portal de ejemplo, formulario y reel. */
(function () {
  const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* lo pesado (video del reel y cámara 3D) espera a que la página termine de cargar */
  const afterLoad = fn => { const go = () => setTimeout(() => (window.requestIdleCallback || setTimeout)(fn, { timeout: 1500 }), 300); document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }); };

  /* menú y barra fija */
  const nav = $('#nav'), mbar = $('#mbar'), burger = $('#burger'), mnav = $('#mnav');
  const onScroll = () => { const y = scrollY; nav.classList.toggle('solid', y > 40); mbar.classList.toggle('show', y > innerHeight * .7); };
  addEventListener('scroll', onScroll, { passive: true });
  burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', o); mnav.hidden = !o; nav.classList.add('solid'); });
  mnav.addEventListener('click', e => { if (e.target.tagName === 'A') { burger.setAttribute('aria-expanded', 'false'); mnav.hidden = true; } });

  /* intro: la cámara colgada de Higgsfield; termina en el lente y el sitio se abre como un diafragma desde ahí */
  const intro = $('#intro');
  if (intro && !intro.hidden) {
    const iv = $('#introVid'); let done = false;
    const vert = innerWidth / innerHeight < .9;
    iv.poster = 'assets/intro/' + (vert ? 'intro-poster-m.webp' : 'intro-poster.webp');
    iv.src = 'assets/intro/' + (vert ? 'intro-m.mp4' : 'intro-d.mp4');
    const iris = () => {                              /* respaldo: el sitio se abre como un diafragma */
      intro.classList.add('open'); dispatchEvent(new Event('doce-intro-done'));
      document.documentElement.classList.remove('intro-on');
      setTimeout(() => intro.remove(), 1300);
    };
    const finish = skip => {
      if (done) return; done = true;
      try { sessionStorage.setItem('doce-intro', '1'); } catch (_) {}
      /* la cámara real del último cuadro pasa a ser la cámara 3D: mismo lugar, mismo tamaño, mismo ángulo */
      const api = window.__doceCam;
      if (skip !== true && api && api.ready()) {
        const nw = iv.videoWidth || (vert ? 540 : 1280), nh = iv.videoHeight || (vert ? 960 : 720);
        const sc = Math.max(innerWidth / nw, innerHeight / nh), ox = (innerWidth - nw * sc) / 2, oy = (innerHeight - nh * sc) / 2;
        const T = vert ? { x: .559, y: .296, h: .297 } : { x: .539, y: .056, h: .64 };   /* arriba de la cámara real en el último cuadro (x, y) y su alto */
        api.entry(ox + T.x * nw * sc, oy + T.y * nh * sc, T.h * nh * sc, -2.2);
        intro.classList.add('dark');                   /* el video se apaga y queda el fondo negro: zoom out con la cámara girando */
        setTimeout(() => { document.documentElement.classList.remove('intro-on'); intro.classList.add('fade'); }, 1650);
        setTimeout(() => intro.remove(), 2700);
      } else iris();
    };
    iv.addEventListener('timeupdate', () => { if (iv.duration && iv.currentTime > iv.duration - .08) { iv.pause(); finish(); } });
    iv.addEventListener('ended', () => finish()); iv.addEventListener('error', () => finish(true));
    $('#introSkip').addEventListener('click', () => finish(true));
    const p = iv.play(); if (p && p.catch) p.catch(() => finish(true));
    setTimeout(() => finish(true), 9000);                          /* por si el video tarda en bajar */
  }

  /* áreas: al bajar, cada objeto 3D se achica a la esquina y desde él se abre lo real (foto, portal o rodaje) */
  const morphs = $$('[data-morph]');
  if (morphs.length && !reduce) {
    let ticking = false;
    const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const upd = () => {
      ticking = false; const vh = innerHeight;
      morphs.forEach(m => {
        const r = m.getBoundingClientRect(), c = r.top + r.height / 2;
        const raw = Math.min(1, Math.max(0, (vh * .85 - c) / (vh * .4)));   /* 0 al entrar, 1 cuando llega a la mitad de la pantalla */
        const p = ease(raw); m.style.setProperty('--p', p.toFixed(3));
        const v = m.querySelector('video');
        if (v) { if (p > .3 && r.bottom > 0 && r.top < vh) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else if (!v.paused) v.pause(); }
      });
    };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); upd();
    /* en computadora la tarjeta se inclina un poco siguiendo el mouse */
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) morphs.forEach(m => {
      m.addEventListener('pointermove', e => { const r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; m.style.setProperty('--ry', (x * 10).toFixed(1) + 'deg'); m.style.setProperty('--rx', (-y * 8).toFixed(1) + 'deg'); });
      m.addEventListener('pointerleave', () => { m.style.setProperty('--ry', '0deg'); m.style.setProperty('--rx', '0deg'); });
    });
  } else morphs.forEach(m => { const v = m.querySelector('video'); if (v) { v.src = v.dataset.src; } });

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
  $$('[data-reel]').forEach(b => b.addEventListener('click', () => { if (!rv.src) { rv.poster = rv.dataset.poster; rv.src = rv.dataset.src; } dlg.showModal(); rv.play().catch(() => {}); }));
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
        cam3d = m.mount(pd, 'assets/3d/camara-real.glb', { size: W < 700 ? 80 : 118, baseYaw: -0.55, onReady: () => pd.classList.add('has3d') });
      }).catch(() => {});
    };
    const fill = (el, k) => {
      if (k === 'reel') {                            /* primera toma: el reel 2025 en movimiento */
        el.dataset.k = k;
        const src = innerWidth <= 620 ? 'hero-l-m.mp4' : 'hero-l-d.mp4', pos = innerWidth <= 620 ? 'hero-poster-m.webp' : 'hero-poster.webp';
        el.innerHTML = `<img src="assets/photos/${pos}" alt="" draggable="false" fetchpriority="high"><video muted playsinline loop preload="none"></video><div class="pd-txt"><span class="mono">Reel 2025</span><b>Filmamos donde se construye</b><span>Minería, obra e industria en San Juan</span></div>`;
        const v = el.querySelector('video');
        afterLoad(() => { v.src = 'assets/photos/' + src; v.play().catch(() => {}); });   /* el video baja cuando la página ya cargó */
        return;
      }
      const c = (window.CASES || {})[k] || {};
      el.dataset.k = k;
      el.innerHTML = `<img src="v2/media/${imgs[k]}-s.webp" srcset="v2/media/${imgs[k]}-s.webp 800w, v2/media/${imgs[k]}.webp 1600w" sizes="(max-width:700px) 92vw, 1180px" alt="" draggable="false"><div class="pd-txt"><span class="mono">${c.s || ''}</span><b>${c.c || ''}</b><span>${c.p || ''}</span></div>`;
    };
    const lab = $('#pdLabel');
    const setLabel = () => {                         /* un solo título arriba a la derecha, cambia con un fundido */
      if (!lab) return; const t = L[base].querySelector('.pd-txt'); if (!t) return;
      lab.classList.add('swap'); setTimeout(() => { lab.innerHTML = t.innerHTML; lab.classList.remove('swap'); }, 180);
    };
    let cur = 0, base = 0, dir = 1;               /* base: capa de abajo; dir: hacia dónde barre */
    fill(L[0], order[0]); fill(L[1], order[1]); setLabel();
    const setRoles = () => { L[base].style.zIndex = 1; L[base].style.clipPath = 'none'; L[1 - base].style.zIndex = 2; };
    setRoles();
    let W = 0, H = 0, px = 0, py = 0, R = 0, Afull = 30;
    const size = () => {
      const r = pd.getBoundingClientRect(); W = r.width; H = r.height;
      const hero = pd.classList.contains('pd-hero');
      px = W / 2;
      if (hero) {                                    /* portada: la cámara llega hasta las esquinas de arriba */
        const a = .45 * W / H, m = W < 700 ? .3 : .45;   /* a: distancia a la esquina; m: altura en el centro */
        const p = Math.max(.05, (a * a + .0036 - m * m) / (2 * m - .12));
        py = -p * H; R = (m + p) * H;
        Afull = Math.asin(Math.min(.98, a * H / R)) * 180 / Math.PI;
      } else {
        py = -0.35 * H; R = (W < 700 ? 0.78 : 0.95) * H;
        Afull = Math.atan((W * .66) / (H - py)) * 180 / Math.PI + 3;
      }
      $('#pdRope').setAttribute('viewBox', `0 0 ${W} ${H}`);
      if (cam3d) { cam3d.resize(); cam3d.set(W < 700 ? 80 : 118); }
    };
    size(); addEventListener('resize', size);
    const g = 2.2;                                 /* ritmo tranquilo: una pasada en unos 2,5 s */
    let th = 0.02, om = 0, t0pump = 0, drag = false, lastT = 0, vis = false, moved = 0;
    addEventListener('doce-intro-done', () => { if (!drag) { th = 0.02; om = 0; t0pump = 0; } });
    /* entrada desde la intro: la cámara 3D aparece exactamente donde estaba la real y sube hasta la soga */
    let ent = null;
    window.__doceCam = {
      ready: () => !!(cam3d && cam3d.ready && pd.getBoundingClientRect().top > -10),
      entry(cx, topY, hScreen, yaw0) {
        const r = pd.getBoundingClientRect(), d = cam3d.dims();
        const s0 = hScreen / d.h * .82;                     /* escala para que mida lo mismo que la real */
        th = 0; om = 0; t0pump = 0;
        const cv = cam3d.canvas;                       /* el lienzo 3D pasa por encima de la intro mientras dura el cambio */
        cv.classList.add('lift', 'in'); cv.style.left = r.left + 'px'; cv.style.top = r.top + 'px'; cv.style.width = r.width + 'px'; cv.style.height = r.height + 'px';
        document.body.appendChild(cv); requestAnimationFrame(() => cv.classList.remove('in'));
        ent = { t0: performance.now(), x0: cx - r.left - .2 * hScreen, y0: topY - r.top, s0, yaw0 };   /* el modelo cuelga del centro; la caja de arriba queda un poco a la derecha */
      }
    };
    const amp = () => Afull * Math.PI / 180;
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
      base = 1 - base; cur = (cur + 1) % order.length; dir = -dir; setLabel();
      fill(L[1 - base], order[(cur + 1) % order.length]); setRoles();
    };
    const step = now => {
      if (!vis) { lastT = 0; return; }
      const dt = lastT ? Math.min(.033, (now - lastT) / 1000) : .016; lastT = now;
      let eo = null;
      if (ent) {                                       /* 2,6 s: cámara real → 3D, zoom out girando, y a la soga */
        const u = window.__doceU != null ? window.__doceU : Math.min(1, (now - ent.t0) / 2600);
        const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
        th = 0; om = 0; t0pump = 0;
        const d = cam3d.dims(), sMid = W < 700 ? 1.9 : 2.3, yEnd = -0.55 + Math.PI * 2;   /* termina mirando igual que en el balanceo */
        const cx = W / 2, cyTop = H * .46 - d.h * sMid / 2;
        if (u < .12) eo = { x: ent.x0, y: ent.y0, scale: ent.s0, yaw: ent.yaw0, mix: 0 };
        else if (u < .6) {                             /* zoom out al centro mientras gira una vuelta */
          const b = io((u - .12) / .48);
          eo = { x: ent.x0 + (cx - ent.x0) * b, y: ent.y0 + (cyTop - ent.y0) * b, scale: ent.s0 + (sMid - ent.s0) * b, yaw: ent.yaw0 + (yEnd - ent.yaw0) * b, mix: 0 };
        } else {                                       /* sube a la soga y empieza el balanceo */
          const c = io((u - .6) / .4);
          eo = { x: cx + (px - cx) * c, y: cyTop + (py + R - cyTop) * c, scale: sMid + (1 - sMid) * c, yaw: yEnd, mix: c, rope: c };
        }
        if (u >= 1) { const cv = cam3d.canvas; cv.classList.remove('lift', 'in'); cv.removeAttribute('style'); pd.appendChild(cv); ent = null; eo = null; dispatchEvent(new Event('doce-intro-done')); }
      }
      if (!drag && !reduce && !ent) {
        om += -g * Math.sin(th) * dt; om *= .9995; th += om * dt;
        /* mantiene la energía para que siempre complete la pasada */
        const A = amp(), E = .5 * om * om + g * (1 - Math.cos(th)), Et = g * (1 - Math.cos(A));
        if (!t0pump) t0pump = now;
        const ramp = Math.min(1, (now - t0pump) / 2500);   /* arranca quieta en el centro y va tomando vuelo de a poco */
        const Er = Et * (.12 + .88 * ramp * ramp);
        if (Math.abs(th) < .35 && E < Er) om += Math.sign(om || 1) * Math.min(.05, Er - E);
        if (E > Et * 1.6) om *= .985;
      }
      if (om * dir < -0.05 && !drag) { /* invirtió antes de terminar: la barrida vuelve */ }
      commitIfDone();
      const bx = px + R * Math.sin(th), by = py + R * Math.cos(th);
      line.setAttribute('x1', px); line.setAttribute('y1', py); line.setAttribute('x2', eo ? eo.x : bx); line.setAttribute('y2', eo ? eo.y : by);
      line.style.opacity = eo ? (eo.rope || 0) : '';
      bob.style.transform = `translate(${bx - bob.offsetWidth / 2}px,${by}px) rotate(${(-th * 180 / Math.PI).toFixed(2)}deg)`;
      const [e0, e1, ek] = edges(th), on = ek < 1 ? 1 : 0;   /* borde de luz donde la imagen nueva entra */
      eg.setAttribute('x1', e0); eg.setAttribute('y1', 0); eg.setAttribute('x2', e1); eg.setAttribute('y2', H);
      ec.setAttribute('x1', e0); ec.setAttribute('y1', 0); ec.setAttribute('x2', e1); ec.setAttribute('y2', H);
      eg.style.opacity = on * .55; ec.style.opacity = on * .85;
      if (cam3d) eo ? cam3d.frame(eo.x, eo.y, 0, 0, now / 1000, eo) : cam3d.frame(bx, by, th, om, now / 1000);
      L[1 - base].style.clipPath = clipFor(th);
      requestAnimationFrame(step);
    };
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { size(); afterLoad(load3d); requestAnimationFrame(step); } }, { rootMargin: '100px' }).observe(pd);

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
      const kk = L[onNext ? 1 - base : base].dataset.k;
      if (kk === 'reel') { const rb = document.querySelector('.hero-in [data-reel]'); rb && rb.click(); } else openCase(kk);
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
