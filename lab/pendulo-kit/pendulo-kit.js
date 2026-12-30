/* Pendulo Kit (Obra Digital): objeto colgado de una soga con física que barre entre imágenes.
   La soga, la luz y el corte son la misma línea. Se puede agarrar y tirar. Probado en Estudio Doce y Obra Digital.
   Uso: PenduloKit.mount(document.getElementById('pk'), { items:[...], model:'3d/camara.glb', three:'3d/three-mount.js' }) */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const afterLoad = fn => { const go = () => setTimeout(() => (window.requestIdleCallback || setTimeout)(fn, { timeout: 1500 }), 300); document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }); };

  function mount(pd, o) {
    o = Object.assign({ speed: 2.2, size: 118, sizeMobile: 80, baseYaw: -0.55, centerY: .45, centerYMobile: .3, onTap: null, labelEl: null }, o);
    const items = o.items; if (!items || items.length < 2) return;
    pd.classList.add('pk');
    pd.insertAdjacentHTML('afterbegin', `<div class="pk-layer"></div><div class="pk-layer"></div>
      <svg class="pk-rope" aria-hidden="true"><defs><filter id="pkBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter></defs>
      <path class="pk-glow" d=""/><path class="pk-core" d=""/><path class="pk-line" d=""/></svg>
      <button class="pk-bob" type="button" aria-label="${o.bobLabel || 'Arrastrá el objeto para cambiar de imagen'}">${o.bobHTML || '<span class="pk-dot"></span>'}</button>`);
    const L = [...pd.querySelectorAll('.pk-layer')], bob = pd.querySelector('.pk-bob'), svg = pd.querySelector('.pk-rope');
    const line = svg.querySelector('.pk-line'), eg = svg.querySelector('.pk-glow'), ec = svg.querySelector('.pk-core'), lab = o.labelEl;
    const txt = it => `<span class="pk-tag">${it.tag || ''}</span><b>${it.title || ''}</b><span>${it.sub || ''}</span>`;
    const fill = (el, i) => {
      const it = items[i]; el.dataset.i = i;
      el.innerHTML = `<img src="${it.img}" ${it.srcset ? `srcset="${it.srcset}" sizes="100vw"` : ''} alt="" draggable="false">` + (it.video ? '<video muted playsinline loop preload="none"></video>' : '');
      if (it.video) { const v = el.querySelector('video'); afterLoad(() => { v.src = innerWidth <= 620 && it.videoMobile ? it.videoMobile : it.video; v.play().catch(() => {}); }); }
    };
    const setLabel = () => { if (!lab) return; lab.classList.add('swap'); setTimeout(() => { lab.innerHTML = txt(items[+L[base].dataset.i]); lab.classList.remove('swap'); }, 180); };
    let cur = 0, base = 0, dir = 1;
    fill(L[0], 0); fill(L[1], 1); setLabel();
    const setRoles = () => { L[base].style.zIndex = 1; L[base].style.clipPath = 'none'; L[1 - base].style.zIndex = 2; };
    setRoles();

    /* 3D opcional (three.js empaquetado, carga después del load) */
    let cam3d = null, tried = false, W = 0, H = 0, px = 0, py = 0, R = 0, A = .5;
    const sz = () => W < 700 ? o.sizeMobile : o.size;
    const load3d = () => {
      if (!o.model || tried || reduce || !window.WebGLRenderingContext) return; tried = true;
      import(o.three).then(m => { cam3d = m.mount(pd, o.model, { size: sz(), baseYaw: o.baseYaw, onReady: () => pd.classList.add('has3d') }); }).catch(() => {});
    };
    const size = () => {
      const r = pd.getBoundingClientRect(); W = r.width; H = r.height; px = W / 2;
      /* largo de soga y punto de cuelgue para que el objeto llegue a las esquinas de arriba */
      const a = .45 * W / H, m = W < 700 ? o.centerYMobile : o.centerY;
      const p = Math.max(.05, (a * a + .0036 - m * m) / (2 * m - .12));
      py = -p * H; R = (m + p) * H; A = Math.asin(Math.min(.98, a * H / R));
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      if (cam3d) { cam3d.resize(); cam3d.set(sz()); }
    };
    size(); addEventListener('resize', size);

    const g = o.speed;
    let th = .02, om = 0, t0 = 0, drag = false, lastT = 0, vis = false, ent = null;

    /* soga con física + corte por la misma soga */
    const RN = 14, rp = [], rq = []; let cutPts = [], cutE = [0, 0], ropeD = '';
    const rope = (x0, y0, x1, y1, dt) => {
      const seg = Math.hypot(x1 - x0, y1 - y0) * 1.035 / RN;
      if (!rp.length || Math.abs(rp[0][0] - x0) > 400) for (let i = 0; i <= RN; i++) { const t = i / RN; rp[i] = [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]; rq[i] = rp[i].slice(); }
      const gy = 1400 * dt * dt;
      for (let i = 1; i < RN; i++) { const p = rp[i], q = rq[i], vx = (p[0] - q[0]) * .985, vy = (p[1] - q[1]) * .985; q[0] = p[0]; q[1] = p[1]; p[0] += vx; p[1] += vy + gy; }
      rp[0] = [x0, y0]; rp[RN] = [x1, y1];
      for (let k = 0; k < 10; k++) for (let i = 0; i < RN; i++) {
        const a = rp[i], b = rp[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, f = (d - seg) / d / 2;
        if (i === 0) { b[0] -= dx * f * 2; b[1] -= dy * f * 2; continue; }
        a[0] += dx * f; a[1] += dy * f;
        if (i + 1 < RN) { b[0] -= dx * f; b[1] -= dy * f; } else { a[0] += dx * f; a[1] += dy * f; }
      }
      let d = `M${x0.toFixed(1)} ${y0.toFixed(1)}`;
      for (let i = 1; i < RN; i++) d += ` Q${rp[i][0].toFixed(1)} ${rp[i][1].toFixed(1)} ${((rp[i][0] + rp[i + 1][0]) / 2).toFixed(1)} ${((rp[i][1] + rp[i + 1][1]) / 2).toFixed(1)}`;
      ropeD = d + ` L${x1.toFixed(1)} ${y1.toFixed(1)}`; line.setAttribute('d', ropeD);
      cutPts = rp.map(p => [p[0], p[1]]);
      const ux = x1 - x0, uy = y1 - y0, ul = Math.hypot(ux, uy) || 1, far = (W + H) * 3;
      cutE = [x1 + ux / ul * far, y1 + uy / ul * far];
    };
    const clip = () => {
      const s = dir > 0 ? -10 : W + 10, top = Math.min(cutPts[0][1], 0) - 10;
      return 'polygon(' + [[s, top], ...cutPts, cutE, [s, cutE[1]]].map(p => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ')';
    };
    const commit = bx => {
      const far = dir > 0 ? bx > W * .8 && om <= 0 : bx < W * .2 && om >= 0;
      if (!far || ent) return;
      base = 1 - base; cur = (cur + 1) % items.length; dir = -dir; setLabel();
      fill(L[1 - base], (cur + 1) % items.length); setRoles();
    };

    const step = now => {
      if (!vis) { lastT = 0; return; }
      const dt = lastT ? Math.min(.033, (now - lastT) / 1000) : .016; lastT = now;
      let eo = null;
      if (ent) {   /* entrada desde una intro: aparece donde estaba el objeto real, gira y sube a la soga sin frenar */
        const u = Math.min(1, (now - ent.t0) / (o.entryMs || 1100));
        th = 0; om = 0; t0 = 0;
        const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
        const e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2, k = 1 - e;
        const d = cam3d.dims(), sMid = W < 700 ? 1.9 : 2.3, yEnd = o.baseYaw + Math.PI * 2;
        const bz = (a, b, c) => k * k * a + 2 * k * e * b + e * e * c;
        eo = { x: bz(ent.x0, W / 2, px), y: bz(ent.y0, H * .46 - d.h * sMid / 2, py + R), scale: bz(ent.s0, sMid, 1),
               yaw: ent.yaw0 + (yEnd - ent.yaw0) * sm(0, .8, u), mix: sm(.55, 1, u), rope: sm(.55, 1, u) };
        if (u >= 1) { const cv = cam3d.canvas; cv.classList.remove('pk-lift', 'in'); cv.removeAttribute('style'); pd.appendChild(cv); ent = null; eo = null; }
      }
      if (!drag && !reduce && !ent) {
        om += -g * Math.sin(th) * dt; om *= .9995; th += om * dt;
        const E = .5 * om * om + g * (1 - Math.cos(th)), Et = g * (1 - Math.cos(A));
        if (!t0) t0 = now;
        const ramp = Math.min(1, (now - t0) / 2500), Er = Et * (.12 + .88 * ramp * ramp);   /* arranca suave y toma vuelo */
        if (Math.abs(th) < .35 && E < Er) om += Math.sign(om || 1) * Math.min(.05, Er - E);
        if (E > Et * 1.6) om *= .985;
      }
      const bx = px + R * Math.sin(th), by = py + R * Math.cos(th);
      commit(bx);
      rope(px, py, eo ? eo.x : bx, eo ? eo.y : by, dt);
      line.style.opacity = eo ? eo.rope : '';
      bob.style.transform = `translate(${bx - bob.offsetWidth / 2}px,${by}px) rotate(${(-th * 180 / Math.PI).toFixed(2)}deg)`;
      const ed = ropeD + ` L${cutE[0].toFixed(1)} ${cutE[1].toFixed(1)}`;
      eg.setAttribute('d', ed); ec.setAttribute('d', ed);
      eg.style.opacity = eo ? .55 * eo.rope : ''; ec.style.opacity = eo ? .85 * eo.rope : '';
      if (cam3d) eo ? cam3d.frame(eo.x, eo.y, 0, 0, now / 1000, eo) : cam3d.frame(bx, by, th, om, now / 1000);
      L[1 - base].style.clipPath = clip();
      requestAnimationFrame(step);
    };
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { size(); afterLoad(load3d); requestAnimationFrame(step); } }, { rootMargin: '100px' }).observe(pd);

    /* agarrar y tirar */
    let lastA = 0, lastAT = 0;
    const angAt = e => { const r = pd.getBoundingClientRect(); return Math.atan2(e.clientX - r.left - px, e.clientY - r.top - py); };
    bob.addEventListener('pointerdown', e => { drag = true; bob.setPointerCapture(e.pointerId); lastA = angAt(e); lastAT = performance.now(); om = 0; pd.classList.add('pk-touched'); });
    bob.addEventListener('pointermove', e => {
      if (!drag) return;
      const a = Math.max(-1.35, Math.min(1.35, angAt(e))), t = performance.now(), d = (t - lastAT) / 1000;
      if (d > 0) om = om * .5 + ((a - lastA) / d) * .5;
      th = a; lastA = a; lastAT = t;
    });
    const up = () => { if (!drag) return; drag = false; om = Math.max(-6, Math.min(6, om)); };
    bob.addEventListener('pointerup', up); bob.addEventListener('pointercancel', up);

    /* tocar la imagen: avisa cuál (del lado de la soga donde tocaste) */
    pd.addEventListener('click', e => {
      if (!o.onTap || e.target.closest('.pk-bob,a,button')) return;
      const r = pd.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      const bx = px + R * Math.sin(th), by = py + R * Math.cos(th), cr = (bx - px) * (y - py) - (by - py) * (x - px);
      o.onTap(items[+L[(dir > 0 ? cr > 0 : cr < 0) ? 1 - base : base].dataset.i]);
    });

    return {
      ready: () => !!(cam3d && cam3d.ready),
      /* para una intro: x,y = arriba al centro del objeto real en pantalla, h = su alto en px, yaw0 = ángulo */
      entry(x, y, h, yaw0, dx = .2, k = .82) {
        const r = pd.getBoundingClientRect(), d = cam3d.dims(), cv = cam3d.canvas;
        th = 0; om = 0; t0 = 0;
        cv.classList.add('pk-lift', 'in'); Object.assign(cv.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
        document.body.appendChild(cv); requestAnimationFrame(() => cv.classList.remove('in'));
        ent = { t0: performance.now(), x0: x - r.left - dx * h, y0: y - r.top, s0: h / d.h * k, yaw0 };
      }
    };
  }
  window.PenduloKit = { mount };
})();
