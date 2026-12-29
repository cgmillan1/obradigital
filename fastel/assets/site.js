(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const ease = t => 1 - Math.pow(1 - t, 3);

  /* ================= language ================= */
  const ES = {
    skip: 'Ir al contenido', n1: 'Planes', n2: 'Apartamentos y HOAs', n3: 'Mi Fastel', n4: 'Ayuda', n_login: 'Entrar',
    live0: 'Midiendo tu conexión', h1a: 'Tu hogar.', h1b: 'Siempre conectado.',
    lede: 'Internet de fibra de un equipo local en Draper. Escribe tu dirección y mira cómo llega la luz a tu puerta.',
    c_lbl: 'Tu dirección', c_ph: '12300 S Fort St, Draper', c_unit: 'Unidad', c_btn: 'Revisar', c_small: 'Sin cuenta y sin revisión de crédito. Prueba una de las direcciones sugeridas.',
    lg1: 'Fibra activa', lg2: 'En construcción', lg3: 'Oficina de Fastel, Draper',
    focus: 'La luz sale de nuestro edificio en Wadsworth Park Drive y llega a tu sala. Nadie en el camino la comparte, la frena de noche ni le pone límite.',
    c2a: '<b>La misma velocidad de subida y bajada.</b> Las videollamadas se ven nítidas aunque alguien en la casa esté subiendo un video o respaldando su teléfono.',
    c2b: '<b>Un equipo al que puedes ir a ver.</b> Si algo falla llamas al 801-322-3278 y contesta alguien en Draper, no un centro de llamadas de otro estado.',
    r_h: 'El mismo trabajo, otra línea.', r_t1: 'Película 4K, 25 GB', r_t2: 'Subir un video de 2 GB', r_t3: 'Respaldar 100 GB de fotos',
    r_l1: '1,000 bajada / 1,000 subida', r_c: 'Cable 300', r_l2: '300 bajada / 20 subida', r_5: '5G en casa', r_l3: 'unos 150 bajada / 25 subida',
    r_note: 'Sigue bajando para correr el reloj. Los tiempos son cuentas simples con las velocidades indicadas, sin contar límites del Wi-Fi o del aparato. Las de cable y 5G son ejemplos de planes comunes, no de una compañía en particular.',
    k_h: 'Lo que llega a tu casa es un hilo de vidrio.', k_p: 'Arrástralo para girarlo. Al bajar, las capas se abren para que veas qué mantiene firme tu conexión en los inviernos de Utah.', k_n: 'No está a escala. El núcleo de vidrio real es más fino que un cabello.', k_hint: 'Arrastra para girar',
    p_h: 'Elige una velocidad.', p_sub: 'Todos los planes son de fibra con la misma velocidad en ambos sentidos, sin límite de datos, sin contrato y con router Wi-Fi incluido. Gira el dial y mira qué aguanta cada uno en casa.',
    t_house: 'Casa', t_apt: 'Apartamento o condo', p_fine: 'Velocidades y precios de ejemplo para esta demo. Fastel pone los reales en su app del equipo y esta página se actualiza.', p_go: 'Pedir este plan',
    m_h: 'Integrado al edificio.', m_r: 'Si vives en un edificio con Fastel', m_rp: 'Tu unidad puede tener fibra ya. Actívala en la app, recibe tu nombre y contraseña de Wi-Fi y listo, muchas veces el mismo día que te mudas. Tu red es privada aunque la propiedad tenga Wi-Fi en las áreas comunes.', m_act: 'Activar mi unidad',
    m_o: 'Si eres dueño o administras uno', m_op: 'Un internet rápido es de lo primero que preguntan los inquilinos. Diseñamos la red, la construimos y atendemos las llamadas de los residentes, para que tu oficina no tenga que hacerlo.',
    w1: 'Visita', w1p: 'Recorremos la propiedad y planeamos la ruta a cada unidad.', w2: 'Obra', w2p: 'Fibra a cada unidad, en construcciones nuevas o existentes.', w3: 'Día de mudanza', w3p: 'Los residentes activan en la app. Sin técnico en la mayoría de las unidades.', w4: 'Cada día después', w4p: 'Los residentes nos llaman a nosotros, y tú ves el tiempo en línea y los reportes de tu edificio.',
    ph_name: 'Tu nombre', ph_phone: 'Teléfono', ph_units: 'Unidades', ph_prop: 'Nombre de la propiedad y ciudad', m_send: 'Pedir una propuesta', m_ok: 'Gracias. Alguien de nuestro equipo de comunidades te llamará en un día hábil.',
    a_h: 'Tu cuenta cabe en tu bolsillo.', a1: 'Pagar y activar pago automático', a1s: 'Recibos por correo', a2: 'Compartir tu Wi-Fi con un código', a2s: 'Tus visitas escanean, sin escribir', a3: 'Pausar un aparato a la hora de dormir', a3s: 'Horarios por aparato', a4: 'Ver fallas cerca de ti', a4s: 'Con hora de arreglo', a5: 'Resolverlo tú primero', a5s: 'Prueba de velocidad y reinicio', a_open: 'Abrir en pantalla completa',
    st: 'Todas las redes de Fastel funcionan normal', tv: 'Agregar TV con DIRECTV',
    fq_h: 'Antes de cambiarte', fq1: '¿Hay contrato o límite de datos?', fq1a: 'No hay contrato anual ni límite de datos. Usa lo que quieras y cancela cuando quieras.', fq2: '¿Cuánto tarda la instalación?', fq2a: 'La mayoría de las casas quedan conectadas en 2 a 4 horas el día de la instalación. En edificios con Fastel la fibra muchas veces ya está en tu unidad y solo la activas.', fq3: '¿Necesito mi propio router?', fq3a: 'No. Todos los planes traen un router Wi-Fi. Puedes usar el tuyo si quieres.', fq4: '¿Qué pasa si se cae mi internet?', fq4a: 'Abre la app Mi Fastel. Si hay una falla cerca de ti, muestra la hora en que esperamos arreglarla. Si no, te guía en una revisión rápida y puede agendar un técnico. O llámanos cuando quieras.', fq5: 'Me mudo. ¿Fastel puede venir conmigo?', fq5a: 'Sí, si hay Fastel en tu nueva dirección. Empieza la mudanza en la app y elige la fecha.', fq6: '¿Dónde están todos los detalles del plan?', fq6a: 'Cada plan tiene una etiqueta Broadband Facts con el precio, cargos y velocidades típicas, como pide la FCC. Ábrela desde el dial de arriba.',
    ct_k: 'Llámanos cuando quieras. Estamos para ayudarte.', ct_t: 'Sin costo', ct_o: 'Oficina',
    ft_p: 'Internet de fibra para casas, apartamentos y comunidades en Utah.', ft_c: 'Clientes', ft_tv: 'Contratar TV', ft_nm: 'Manejo de la red', ft_pr: 'Aviso de privacidad', ft_ac: 'Accesibilidad',
    ft_x: 'Demo preparada por Obra Digital, con la app del equipo y la app del cliente de Fastel. Los técnicos de instalación y agentes de soporte pueden tener su propia vista, que solo muestra los trabajos y reportes que les asignas, nunca la facturación.',
    mb_call: 'Llamar', mb_check: 'Revisar dirección'
  };
  const EN = {};
  $$('[data-i18n]').forEach(e => { EN[e.dataset.i18n] = e.innerHTML; });
  $$('[data-i18n-ph]').forEach(e => { EN[e.dataset.i18nPh] = e.placeholder; });
  let lang = 'en';
  try { lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('fastel_lang') || 'en'; } catch (_) {}
  const T = (en, es) => lang === 'es' ? es : en;
  const listeners = [];
  function applyLang(l) {
    lang = l === 'es' ? 'es' : 'en'; document.documentElement.lang = lang;
    const D = lang === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(e => { const v = D[e.dataset.i18n] ?? EN[e.dataset.i18n]; if (v != null) e.innerHTML = v; });
    $$('[data-i18n-ph]').forEach(e => { const v = D[e.dataset.i18nPh] ?? EN[e.dataset.i18nPh]; if (v != null) e.placeholder = v; });
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
    $$('a[href^="app/"]').forEach(a => { const u = new URL(a.getAttribute('href'), location.href); u.searchParams.set('lang', lang); a.setAttribute('href', 'app/' + u.pathname.split('/app/')[1] + u.search); });
    const fr = $('#appFrame'); if (fr) { const s = fr.dataset.src.replace(/&lang=\w+/, '') + '&lang=' + lang; fr.dataset.src = s; if (fr.getAttribute('src')) fr.src = s; }
    try { localStorage.setItem('fastel_lang', lang); } catch (_) {}
    splitFocus(); listeners.forEach(f => f());
  }
  $$('#lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.l)));

  /* ================= live response time (real, measured in this browser) ================= */
  async function measure() {
    const t = [];
    for (let i = 0; i < 5; i++) {
      const s = performance.now();
      try { await fetch('app/icons/favicon-48.png?r=' + Math.random(), { cache: 'no-store' }); } catch (_) { return null; }
      t.push(performance.now() - s);
    }
    t.sort((a, b) => a - b); return Math.round(t[2]);
  }
  let ms = null;
  const liveTxt = () => { const el = $('#liveTxt'); if (!el) return; el.textContent = ms == null ? T('Measuring your connection', 'Midiendo tu conexión') : T(`Your connection right now: ${ms} ms response time`, `Tu conexión ahora: ${ms} ms de respuesta`); };
  listeners.push(liveTxt);
  (async function tick() { const m = await measure(); if (m != null) { ms = m; liveTxt(); } if (!document.hidden) setTimeout(tick, 12000); else document.addEventListener('visibilitychange', tick, { once: true }); })();

  /* ================= map: real geography, drawn from code ================= */
  const LON0 = -112.16, LON1 = -111.70, LAT0 = 40.36, LAT1 = 40.64;
  const P = (lat, lon) => [(lon - LON0) / (LON1 - LON0) * 1000, (LAT1 - lat) / (LAT1 - LAT0) * 800];
  const map = $('#map');
  const el = (tag, at, parent) => { const n = document.createElementNS(NS, tag); for (const k in at) n.setAttribute(k, at[k]); (parent || map).appendChild(n); return n; };
  const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const vn = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
  const fbm = (x, y) => vn(x, y) * .55 + vn(x * 2.1, y * 2.1) * .28 + vn(x * 4.3, y * 4.3) * .17;
  function height(lat, lon) {
    const n = fbm(lon * 60, lat * 60);
    const wx = -111.805 + 0.012 * Math.sin(lat * 55);
    let h = Math.pow(clamp((lon - wx) / 0.07, 0, 1), 1.25) * (0.85 + 0.3 * n);
    h += 0.45 * Math.exp(-(((lon + 111.755) / 0.022) ** 2 + ((lat - 40.528) / 0.03) ** 2));
    const tl = 40.468 + 0.008 * Math.sin(lon * 70);
    const win = clamp((lon + 111.995) / 0.03, 0, 1) * clamp((-111.79 - lon) / 0.02, 0, 1);
    h += 0.5 * Math.exp(-(((lat - tl) / 0.016) ** 2)) * win * (0.8 + 0.4 * n);
    h += Math.pow(clamp((-112.075 - lon) / 0.07, 0, 1), 1.25) * (0.85 + 0.3 * n);
    if (h > 0.04) h += (n - 0.5) * 0.08;
    return h;
  }
  function drawTopo() {
    const nx = 170, ny = 136, g = [];
    for (let j = 0; j <= ny; j++) { g[j] = []; for (let i = 0; i <= nx; i++) { const lon = LON0 + (LON1 - LON0) * i / nx, lat = LAT1 - (LAT1 - LAT0) * j / ny; g[j][i] = height(lat, lon); } }
    const sx = 1000 / nx, sy = 800 / ny;
    for (let L = 1; L <= 9; L++) {
      const lv = 0.1 * L; let d = '';
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const a = g[j][i], b = g[j][i + 1], c = g[j + 1][i + 1], e = g[j + 1][i];
        const idx = (a > lv) * 8 + (b > lv) * 4 + (c > lv) * 2 + (e > lv);
        if (idx === 0 || idx === 15) continue;
        const x = i * sx, y = j * sy, t = (p, q) => (lv - p) / (q - p);
        const top = [x + sx * t(a, b), y], rt = [x + sx, y + sy * t(b, c)], bot = [x + sx * t(e, c), y + sy], lf = [x, y + sy * t(a, e)];
        const segs = { 1: [lf, bot], 2: [bot, rt], 3: [lf, rt], 4: [top, rt], 5: [lf, top, bot, rt], 6: [top, bot], 7: [lf, top], 8: [lf, top], 9: [top, bot], 10: [lf, bot, top, rt], 11: [top, rt], 12: [lf, rt], 13: [bot, rt], 14: [lf, bot] }[idx];
        for (let k = 0; k < segs.length; k += 2) d += `M${segs[k][0].toFixed(1)} ${segs[k][1].toFixed(1)}L${segs[k + 1][0].toFixed(1)} ${segs[k + 1][1].toFixed(1)}`;
      }
      el('path', { d, class: 'topo' + (L % 3 === 0 ? ' hi' : '') });
    }
  }
  const line = pts => pts.map((p, i) => { const [x, y] = P(p[0], p[1]); return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }).join('');
  const ROADS = {
    i15: [[40.645, -111.903], [40.60, -111.899], [40.56, -111.895], [40.53, -111.893], [40.50, -111.893], [40.475, -111.905], [40.45, -111.892], [40.42, -111.868], [40.39, -111.848], [40.355, -111.83]],
    bang: [[40.645, -111.985], [40.60, -111.985], [40.56, -111.983], [40.53, -111.965], [40.508, -111.94], [40.505, -111.91], [40.507, -111.893]],
    mvc: [[40.645, -112.048], [40.58, -112.045], [40.52, -112.035], [40.47, -112.02], [40.43, -111.98], [40.405, -111.93]],
    s123: [[40.523, -112.03], [40.523, -111.95], [40.523, -111.89], [40.523, -111.84]],
    s106: [[40.556, -112.0], [40.556, -111.93], [40.556, -111.86], [40.556, -111.83]],
    pio: [[40.39, -111.95], [40.39, -111.86]]
  };
  const CITIES = { draper: [40.525, -111.866], sandy: [40.572, -111.86], sj: [40.56, -111.935], riverton: [40.522, -111.94], herriman: [40.513, -112.025], bluffdale: [40.49, -111.94], lehi: [40.40, -111.86], midvale: [40.612, -111.9] };
  const LIVE = [['draper', 74], ['sandy', 62], ['sj', 58]], BUILD = [['lehi', 66], ['riverton', 38], ['herriman', 46]];
  const OFFICE = P(40.5235, -111.8905);
  let liveDots = [], pulseLayer, routeLayer;
  function drawMap() {
    if (!map) return;
    map.innerHTML = '';
    map.setAttribute('viewBox', innerWidth < 700 ? '230 40 660 690' : '0 0 1000 800');
    const defs = el('defs', {});
    const rg = (id, c, a) => { const g = el('radialGradient', { id }, defs); el('stop', { offset: '0', 'stop-color': c, 'stop-opacity': a }, g); el('stop', { offset: '.55', 'stop-color': c, 'stop-opacity': a * .35 }, g); el('stop', { offset: '1', 'stop-color': c, 'stop-opacity': 0 }, g); };
    rg('glL', '#2E9BFF', .55); rg('glB', '#8FA8C8', .14); rg('glO', '#FF7A00', .7);
    el('path', { d: line([[40.645, -111.918], [40.61, -111.915], [40.58, -111.925], [40.55, -111.92], [40.52, -111.93], [40.49, -111.925], [40.47, -111.915]]), class: 'river' });
    drawTopo();
    const glow = el('g', {});
    LIVE.forEach(([c, r]) => { const [x, y] = P(...CITIES[c]); el('circle', { cx: x, cy: y, r: r * 1.9, fill: 'url(#glL)', class: 'cglow' }, glow); });
    BUILD.forEach(([c, r]) => { const [x, y] = P(...CITIES[c]); el('circle', { cx: x, cy: y, r: r * 1.6, fill: 'url(#glB)' }, glow); });
    Object.entries(ROADS).forEach(([k, r]) => { el('path', { d: line(r), class: 'road' + (k === 'i15' ? ' f' : '') }); el('path', { d: line(r), class: 'road-c' }); });
    const dots = el('g', {});
    liveDots = [];
    for (let y = 8; y < 800; y += 15) for (let x = 8 + (y % 30 ? 7 : 0); x < 1000; x += 15) {
      const lon = LON0 + x / 1000 * (LON1 - LON0), lat = LAT1 - y / 800 * (LAT1 - LAT0);
      if (height(lat, lon) > 0.12) continue;
      const near = (list) => list.some(([c, r]) => { const [cx, cy] = P(...CITIES[c]); return Math.hypot(x - cx, y - cy) < r + vn(x * .05, y * .05) * 14; });
      if (near(LIVE)) { const tw = hash(x, y) < .22; const c = el('circle', { cx: x, cy: y, r: 2.6, class: 'home' + (tw ? ' tw' : '') }, dots); if (tw) c.style.animationDelay = (hash(y, x) * 4).toFixed(2) + 's'; liveDots.push([x, y]); }
      else if (near(BUILD)) el('circle', { cx: x, cy: y, r: 2.6, class: 'home b' }, dots);
    }
    const lab = (k, t, big, dx = 0, dy = 0) => { const [x, y] = P(...CITIES[k]); el('text', { x: x + dx, y: y + dy, class: 'city' + (big ? '' : ' s'), 'text-anchor': 'middle', 'data-k': k }).textContent = t; };
    lab('draper', 'Draper', 1, 0, -2); lab('sandy', 'Sandy', 1); lab('sj', 'South Jordan', 1, -20, -6); lab('lehi', 'Lehi', 1, 0, 30); lab('riverton', 'Riverton', 0, -40, -22); lab('herriman', 'Herriman', 0); lab('bluffdale', 'Bluffdale', 0, -8, 4); lab('midvale', 'Midvale', 0);
    const shield = (lat, lon, t) => { const [x, y] = P(lat, lon); const g = el('g', { class: 'shd' }); el('rect', { x: x - 18, y: y - 12, width: 36, height: 22, rx: 5, class: 'shr' }, g); el('text', { x, y: y + 5, class: 'hwy', 'text-anchor': 'middle' }, g).textContent = t; };
    shield(40.59, -111.898, '15'); shield(40.585, -111.985, '154'); shield(40.6, -112.047, '85');
    const [wx, wy] = P(40.5, -111.73); el('text', { x: wx, y: wy, class: 'city s', 'text-anchor': 'middle', transform: `rotate(-74 ${wx} ${wy})` }).textContent = 'WASATCH';
    const [tx, ty] = P(40.457, -111.86); el('text', { x: tx, y: ty, class: 'city s', 'text-anchor': 'middle' }).textContent = 'TRAVERSE MTNS';
    el('circle', { cx: OFFICE[0], cy: OFFICE[1], r: 46, fill: 'url(#glO)' });
    el('circle', { cx: OFFICE[0], cy: OFFICE[1], r: 10, class: 'ofc-r' });
    el('circle', { cx: OFFICE[0], cy: OFFICE[1], r: 7, class: 'ofc' });
    pulseLayer = el('g', {}); routeLayer = el('g', {});
  }
  const route = (x, y) => { const mx = OFFICE[0], my = OFFICE[1]; return `M${mx} ${my}L${mx} ${(my + y) / 2}L${x} ${(my + y) / 2}L${x} ${y}`; };
  const pulses = [];
  function spawnPulse() {
    if (!liveDots.length || reduce) return;
    const [x, y] = liveDots[(Math.random() * liveDots.length) | 0];
    const p = el('path', { d: route(x, y), class: 'pulse', 'stroke-dasharray': '26 4000' }, pulseLayer);
    const h = el('circle', { r: 3, class: 'ph' }, pulseLayer);
    pulses.push({ p, h, len: p.getTotalLength(), t0: performance.now(), dur: 1400 + Math.random() * 600 });
  }
  let target = null;
  function stepMap(now) {
    for (let i = pulses.length - 1; i >= 0; i--) {
      const q = pulses[i], k = (now - q.t0) / q.dur;
      if (k >= 1) { q.p.remove(); q.h.remove(); pulses.splice(i, 1); continue; }
      const d = ease(k) * q.len; q.p.setAttribute('stroke-dashoffset', -d + 26); const pt = q.p.getPointAtLength(d); q.h.setAttribute('cx', pt.x); q.h.setAttribute('cy', pt.y);
      q.p.style.opacity = q.h.style.opacity = k > .85 ? (1 - k) / .15 : 1;
    }
    if (target && target.anim) {
      const k = clamp((now - target.t0) / 1700, 0, 1), d = ease(k) * target.len;
      target.p.setAttribute('stroke-dasharray', `${d} 4000`); const pt = target.p.getPointAtLength(d); target.h.setAttribute('cx', pt.x); target.h.setAttribute('cy', pt.y);
      if (k >= 1) { target.anim = false; target.pin.style.opacity = 1; }
    }
  }
  function showTarget(kind, city, seed) {
    routeLayer.innerHTML = ''; target = null; map.querySelectorAll('.city.away').forEach(n => n.classList.remove('away')); if (!city) return;
    const cl = map.querySelector(`.city[data-k="${city}"]`); if (cl) cl.classList.add('away');
    const [cx, cy] = P(...CITIES[city]); const a = seed * 6.28, r = 10 + seed * 26;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .8;
    const p = el('path', { d: route(x, y), class: 'pulse', 'stroke-width': 3, 'stroke-dasharray': kind === 'ok' ? '0 4000' : '6 7', style: kind === 'ok' ? '' : 'stroke:#6B7586' }, routeLayer);
    const h = el('circle', { r: 4.5, class: 'ph', style: kind === 'ok' ? '' : 'display:none' }, routeLayer);
    const pin = el('g', { style: 'opacity:0;transition:opacity .4s' }, routeLayer);
    el('circle', { cx: x, cy: y, r: 8, class: 'pin' }, pin); el('circle', { cx: x, cy: y, r: 3.5, fill: '#FF7A00' }, pin);
    const tx = el('text', { x: x + 14, y: y - 12, class: 'pin-t' }, pin); tx.textContent = kind === 'ok' ? T('Your home', 'Tu casa') : T('Your home, soon', 'Tu casa, pronto');
    target = { p, h, pin, len: p.getTotalLength(), t0: performance.now(), anim: kind === 'ok' && !reduce };
    if (!target.anim) { p.setAttribute('stroke-dasharray', kind === 'ok' ? '4000 0' : '6 7'); pin.style.opacity = 1; h.style.display = 'none'; }
  }

  /* ================= availability ================= */
  const CITY_RX = [['draper', /draper|84020/i, 'ok'], ['sandy', /sandy|8409[24]|84070/i, 'ok'], ['sj', /south jordan|84095|84009/i, 'ok'], ['lehi', /lehi|8404[23]|traverse/i, 'soon'], ['riverton', /riverton|84065/i, 'soon'], ['herriman', /herriman|84096/i, 'soon'], ['bluffdale', /bluffdale/i, 'no'], ['midvale', /midvale|84047/i, 'no']];
  function saveLead(x) { try { const k = 'fastel-demo-leads'; const a = JSON.parse(localStorage.getItem(k) || '[]'); a.unshift({ ...x, at: new Date().toISOString(), lang }); localStorage.setItem(k, JSON.stringify(a.slice(0, 40))); } catch (_) {} }
  $('#checkForm').addEventListener('submit', e => {
    e.preventDefault();
    const a = $('#addr').value.trim(), u = $('#unit').value.trim(), full = a + (u ? ', ' + T('Unit ', 'Unidad ') + u : '');
    const m = CITY_RX.find(c => c[1].test(a)), kind = m ? m[2] : 'no', seed = [...a].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 997, 7) / 997;
    showTarget(kind, m && kind !== 'no' ? m[0] : null, seed);
    const r = $('#result'); let h;
    if (innerWidth < 900) setTimeout(() => r.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 60);
    if (kind === 'ok') h = `<h3>${T('Fiber is at your address.', 'Hay fibra en tu dirección.')}</h3><p>${full}. ${T('The line is already built to your street. Pick a speed and an install time.', 'La línea ya llega a tu calle. Elige una velocidad y una hora de instalación.')}</p><div class="row"><a class="btn btn-o" href="#plans">${T('Pick a speed', 'Elegir velocidad')}</a><a class="more" href="tel:+18013223278">${T('Or talk to someone in Draper', 'O habla con alguien en Draper')}</a></div>`;
    else if (kind === 'soon') h = `<h3>${T('We are building near you.', 'Estamos construyendo cerca de ti.')}</h3><p>${T('Fiber is planned for your area. Leave a number and you get the first install dates.', 'Hay fibra planeada para tu zona. Deja un número y te avisamos las primeras fechas de instalación.')}</p><form class="row" data-lead="waitlist"><input type="tel" required placeholder="${T('Mobile number', 'Celular')}"><button class="btn btn-k" type="submit">${T('Save my spot', 'Guardar mi lugar')}</button></form>`;
    else h = `<h3>${T('Not at your address yet.', 'Todavía no llegamos a tu dirección.')}</h3><p>${T('We decide where to build next from requests like yours. If you rent, tell us your building and we will reach out to the owner.', 'Decidimos dónde construir según pedidos como el tuyo. Si rentas, dinos tu edificio y contactamos al dueño.')}</p><form class="row" data-lead="request"><input type="text" required placeholder="${T('Phone or email', 'Teléfono o correo')}"><button class="btn btn-k" type="submit">${T('Let me know', 'Avísenme')}</button></form>`;
    r.className = 'res on'; r.innerHTML = h;
    saveLead({ type: 'check', address: full, result: kind });
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-lead]'); if (!f) return; e.preventDefault();
    saveLead({ type: f.dataset.lead, contact: $('input', f).value, address: $('#addr').value });
    f.outerHTML = `<p class="done">${T('Saved. You will hear from us first.', 'Guardado. Te avisamos primero.')}</p>`;
  });

  /* ================= plans dial ================= */
  const PLANS = [
    { id: 'p500', spd: 500, price: { house: 55, apt: 45 }, en: 'Streaming, school and video calls for 1 to 3 people.', es: 'Streaming, escuela y videollamadas para 1 a 3 personas.' },
    { id: 'gig', spd: 1000, pop: 1, price: { house: 70, apt: 60 }, en: 'A busy house: two people gaming, a work call and 4K on the TV, all at once.', es: 'Una casa ocupada: dos jugando en línea, una llamada de trabajo y 4K en la tele, todo a la vez.' },
    { id: 'g2', spd: 2000, price: { house: 95, apt: 85 }, en: 'Creators and smart homes. Backing up 100 GB of photos takes about 7 minutes.', es: 'Creadores y casas inteligentes. Respaldar 100 GB de fotos toma unos 7 minutos.' }
  ];
  try { const ov = JSON.parse(localStorage.getItem('fastel-demo-plans') || 'null'); if (ov) PLANS.forEach(p => { const o = ov.find(x => x.id === p.id); if (o) { p.price = { house: o.house, apt: o.apt }; p.pop = o.pop; p.off = !o.on; } }); } catch (_) {}
  const plans = () => PLANS.filter(p => !p.off);
  let home = 'house', sel = Math.max(0, plans().findIndex(p => p.pop)), pos = 0, drag = false, posGoal = 0;
  const spdTxt = s => s >= 1000 ? `${s / 1000} <small>Gig</small>` : `${s} <small>Mbps</small>`;
  const dial = $('#dial'), CX = 250, CY = 268, R = 205;
  const frac = i => { const n = plans().length; return n === 1 ? .5 : .1 + .8 * i / (n - 1); };
  const angAt = f => Math.PI * (1 - f);
  const pt = (f, r) => [CX + Math.cos(angAt(f)) * r, CY - Math.sin(angAt(f)) * r];
  function drawDial() {
    dial.innerHTML = '';
    const arc = (r) => `M${pt(0, r).join(' ')}A${r} ${r} 0 0 1 ${pt(1, r).join(' ')}`;
    const mk = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); dial.appendChild(n); return n; };
    mk('path', { d: arc(R), class: 'arc' });
    for (let i = 0; i <= 40; i++) { const f = i / 40, a = pt(f, R - 10), b = pt(f, R - (i % 5 ? 16 : 24)); mk('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'tick', opacity: i % 5 ? .35 : .8 }); }
    const on = mk('path', { d: arc(R), class: 'arc-on', pathLength: 1, 'stroke-dasharray': '1 1' });
    plans().forEach((p, i) => { const [x, y] = pt(frac(i), R + 30); const t = mk('text', { x, y: y + 5, class: 'stop', 'text-anchor': 'middle', 'data-i': i }); t.textContent = p.spd >= 1000 ? p.spd / 1000 + ' Gig' : p.spd; });
    const nd = mk('line', { class: 'needle' }), knob = mk('circle', { r: 13, class: 'knob' });
    dial._on = on; dial._nd = nd; dial._knob = knob;
    $('#stopsA').innerHTML = plans().map((p, i) => `<button type="button" role="radio" data-i="${i}" aria-checked="${i === sel}" aria-pressed="${i === sel}">${p.spd >= 1000 ? p.spd / 1000 + ' Gig' : p.spd + ' Mbps'}</button>`).join('');
    pos = posGoal = frac(sel); placeKnob(); readout();
  }
  function placeKnob() {
    const [x, y] = pt(pos, R), [a, b] = pt(pos, R - 62), [c, d] = pt(pos, R - 30);
    dial._knob.setAttribute('cx', x); dial._knob.setAttribute('cy', y);
    dial._nd.setAttribute('x1', a); dial._nd.setAttribute('y1', b); dial._nd.setAttribute('x2', c); dial._nd.setAttribute('y2', d);
    dial._on.setAttribute('stroke-dasharray', `${pos} 1`);
  }
  function readout() {
    const p = plans()[sel]; if (!p) return;
    $('#dSpd').innerHTML = spdTxt(p.spd);
    $('#dPr').innerHTML = `$${p.price[home]}<small>/${T('month', 'mes')} · ${T('no contract', 'sin contrato')}</small>`;
    $('#dUse').textContent = p[lang];
    $$('.dial .stop').forEach(t => t.classList.toggle('on', +t.dataset.i === sel));
    $$('#stopsA button').forEach(b => { const on = +b.dataset.i === sel; b.setAttribute('aria-checked', on); b.setAttribute('aria-pressed', on); });
  }
  function choose(i) { sel = i; posGoal = frac(i); readout(); }
  function fracFromEvent(e) { const r = dial.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 500, y = (e.clientY - r.top) / r.height * 300; let a = Math.atan2(CY - y, x - CX); if (a < 0) a = x < CX ? Math.PI : 0; return clamp(1 - a / Math.PI, 0, 1); }
  function nearest() { let b = 0, d = 9; plans().forEach((_, i) => { const k = Math.abs(frac(i) - pos); if (k < d) { d = k; b = i; } }); if (b !== sel) { sel = b; readout(); if (navigator.vibrate) navigator.vibrate(8); } }
  dial.addEventListener('pointerdown', e => { const t = e.target.closest('.stop'); if (t) { choose(+t.dataset.i); return; } drag = true; dial.setPointerCapture(e.pointerId); pos = posGoal = fracFromEvent(e); nearest(); placeKnob(); });
  dial.addEventListener('pointermove', e => { if (!drag) return; pos = posGoal = fracFromEvent(e); nearest(); placeKnob(); });
  const endDrag = () => { if (!drag) return; drag = false; posGoal = frac(sel); };
  dial.addEventListener('pointerup', endDrag); dial.addEventListener('pointercancel', endDrag);
  $('#stopsA').addEventListener('click', e => { const b = e.target.closest('button'); if (b) choose(+b.dataset.i); });
  $$('.home-t button').forEach(b => b.addEventListener('click', () => { home = b.dataset.home; $$('.home-t button').forEach(x => x.setAttribute('aria-pressed', x === b)); readout(); }));
  listeners.push(readout);

  /* ================= side panel: order + Broadband Facts (view transitions) ================= */
  const panel = $('#panel'), pbody = $('#pbody'), dialW = $('#dialW');
  const vt = fn => (document.startViewTransition && !reduce) ? document.startViewTransition(fn) : fn();
  function openPanel(html, after) { vt(() => { dialW.style.viewTransitionName = 'none'; pbody.innerHTML = html; panel.classList.add('on'); document.body.style.overflow = 'hidden'; after && after(); }); setTimeout(() => $('.x', panel).focus(), 60); }
  function closePanel() { vt(() => { panel.classList.remove('on'); dialW.style.viewTransitionName = ''; document.body.style.overflow = ''; }); }
  $('.x', panel).addEventListener('click', closePanel); $('.bg', panel).addEventListener('click', closePanel);
  addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('on')) closePanel(); });
  const name = p => p.spd >= 1000 ? p.spd / 1000 + ' Gig' : p.spd + ' Mbps';
  function facts() {
    const p = plans()[sel], typ = Math.round(p.spd * .94);
    openPanel(`<h3>Broadband Facts</h3><p class="meta">${T('The label the FCC asks every internet company to publish for each plan.', 'La etiqueta que la FCC pide publicar para cada plan.')}</p><div class="bf"><h4>Broadband Facts</h4><div class="r k"><b>Fastel Fiber</b></div><div class="r"><span>${T('Fixed Broadband Consumer Disclosure', 'Aviso al consumidor de banda ancha fija')}</span></div><div class="r k"><b>${name(p)} ${T('Fiber Internet', 'Internet de fibra')}</b></div>
      <div class="r"><b>${T('Monthly price', 'Precio mensual')}</b><b>$${p.price[home]}.00</b></div><div class="r in"><span>${T('This monthly price is not an introductory rate.', 'Este precio mensual no es de introducción.')}</span></div><div class="r in"><span>${T('This monthly price does not require a contract.', 'Este precio mensual no requiere contrato.')}</span></div>
      <div class="r k"><b>${T('One-time fees', 'Cargos únicos')}</b><span></span></div><div class="r in"><span>${T('Installation', 'Instalación')}</span><span>$0.00</span></div><div class="r in"><span>${T('Early termination fee', 'Cargo por cancelar antes')}</span><span>$0.00</span></div>
      <div class="r k"><b>${T('Typical speed', 'Velocidad típica')}</b><span></span></div><div class="r in"><span>${T('Download', 'Bajada')}</span><span>${typ} Mbps</span></div><div class="r in"><span>${T('Upload', 'Subida')}</span><span>${typ} Mbps</span></div><div class="r in"><span>${T('Typical latency', 'Latencia típica')}</span><span>4 ms</span></div>
      <div class="r k"><b>${T('Data included', 'Datos incluidos')}</b><span>${T('Unlimited', 'Ilimitados')}</span></div><div class="r"><span>${T('Customer support', 'Atención al cliente')}</span><span>801-322-3278</span></div><div class="r"><span>${T('Unique plan identifier', 'Identificador único del plan')}</span><span>F00${PLANS.indexOf(p) + 1}FASTEL${p.spd}</span></div></div>
      <p class="fine">${T('Sample numbers for the demo. Fastel enters the real values once and every plan gets its label and link.', 'Números de ejemplo para la demo. Fastel pone los valores reales una vez y cada plan tiene su etiqueta y enlace.')}</p>`);
  }
  function order() {
    const p = plans()[sel], addr = $('#addr').value.trim();
    const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; }).filter(d => d.getDay() !== 0).slice(0, 3);
    const dl = d => d.toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    openPanel(`<div class="steps-l"><i class="on"></i><i></i><i></i></div>
      <div data-s="1"><h3>${name(p)} · $${p.price[home]}/${T('mo', 'mes')}</h3><p class="meta">${T('Pick a 2 hour window for the install.', 'Elige una ventana de 2 horas para la instalación.')}</p>
        <div class="f"><input type="text" id="oAddr" value="${addr.replace(/"/g, '&quot;')}" placeholder="${T('Service address', 'Dirección de servicio')}" aria-label="${T('Service address', 'Dirección de servicio')}"></div>
        ${days.map(d => `<p class="day">${dl(d)}</p><div class="slots">${['8-10 am', '12-2 pm', '3-5 pm'].map(s => `<button type="button" aria-pressed="false" data-slot="${dl(d)}, ${s}">${s}</button>`).join('')}</div>`).join('')}
        <p style="margin-top:22px"><button class="btn btn-o" type="button" id="oNext">${T('Continue', 'Continuar')}</button></p></div>
      <form data-s="2" hidden id="oForm"><h3>${T('Who should we text?', '¿A quién le escribimos?')}</h3><p class="meta">${T('We text install updates: booked, tech on the way, you are online.', 'Te mandamos avisos de la instalación: agendada, técnico en camino, ya estás conectado.')}</p>
        <div class="f"><input type="text" name="name" required placeholder="${T('Full name', 'Nombre completo')}" aria-label="${T('Full name', 'Nombre completo')}"><input type="tel" name="phone" required placeholder="${T('Mobile phone', 'Celular')}" aria-label="${T('Mobile phone', 'Celular')}"><input type="email" name="email" placeholder="Email" aria-label="Email"><label class="ck"><input type="checkbox" checked> ${T('Autopay and paperless bill', 'Pago automático y factura sin papel')}</label></div>
        <p style="margin-top:22px"><button class="btn btn-o" type="submit">${T('Place my order', 'Hacer mi pedido')}</button></p></form>
      <div data-s="3" hidden><p class="ok-big">✓</p><h3>${T('You are on the schedule.', 'Quedaste agendado.')}</h3><p class="meta" id="oSum"></p><a class="btn btn-k" href="app/cuenta.html?demo&lang=${lang}">${T('See it in My Fastel', 'Verlo en Mi Fastel')}</a></div>`, () => {
      let slot = '';
      $$('.slots button', pbody).forEach(b => b.addEventListener('click', () => { $$('.slots button', pbody).forEach(x => x.setAttribute('aria-pressed', x === b)); slot = b.dataset.slot; }));
      const go = n => { $$('[data-s]', pbody).forEach(s => s.hidden = s.dataset.s != n); $$('.steps-l i', pbody).forEach((x, i) => x.classList.toggle('on', i < n)); $('.sh', panel).scrollTop = 0; };
      $('#oNext', pbody).addEventListener('click', () => { if (!slot) { $('.slots button', pbody).focus(); return; } go(2); });
      $('#oForm', pbody).addEventListener('submit', e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); const a = $('#oAddr', pbody).value;
        saveLead({ type: 'order', name: f.name, phone: f.phone, email: f.email, address: a, plan: p.id, slot });
        $('#oSum', pbody).textContent = T(`Install ${slot}. We will text ${f.phone} when your tech is on the way.`, `Instalación ${slot}. Te escribimos al ${f.phone} cuando tu técnico vaya en camino.`); go(3); });
    });
  }
  $('#orderBtn').addEventListener('click', order);
  $('#factsBtn').addEventListener('click', facts);
  document.addEventListener('click', e => { if (e.target.closest('[data-bf]')) { e.preventDefault(); facts(); } });

  /* ================= property form ================= */
  $('#pmForm').addEventListener('submit', e => { e.preventDefault(); saveLead({ type: 'property', ...Object.fromEntries(new FormData(e.target)) }); $('.okm', e.target).style.display = 'block'; $('button', e.target).disabled = true; });

  /* ================= focus words ================= */
  let words = [];
  function splitFocus() { const f = $('#focus'); if (!f) return; f.innerHTML = f.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' '); words = $$('.w', f); }

  /* ================= race ================= */
  const TASKS = { movie: { bits: 25 * 8e9, dir: 'down' }, upload: { bits: 2 * 8e9, dir: 'up' }, backup: { bits: 100 * 8e9, dir: 'up' } };
  const LANES = { fiber: { down: 1000e6, up: 1000e6 }, cable: { down: 300e6, up: 20e6 }, g5: { down: 150e6, up: 25e6 } };
  let task = 'movie';
  $$('.task button').forEach(b => b.addEventListener('click', () => { task = b.dataset.task; $$('.task button').forEach(x => x.setAttribute('aria-pressed', x === b)); }));
  const fmt = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return h ? `${h}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}` : `${m}:${String(ss).padStart(2, '0')}`; };
  function stepRace(p) {
    const t = TASKS[task], times = Object.fromEntries(Object.entries(LANES).map(([k, v]) => [k, t.bits / v[t.dir]]));
    const max = Math.max(...Object.values(times)), now = max * Math.pow(p, 2.2);
    $$('.lane').forEach(l => { const tt = times[l.dataset.l], k = clamp(now / tt, 0, 1); $('.track i', l).style.width = (k * 100) + '%'; $('.clock', l).textContent = fmt(Math.min(now, tt)); l.classList.toggle('done', k >= 1); });
  }

  /* ================= 3D cable (loaded when you get close) ================= */
  let fiber = null;
  const f3 = $('#f3');
  const tags = () => [
    T('<b>Outer jacket</b>Rated for underground and poles.', '<b>Cubierta exterior</b>Hecha para ir bajo tierra y en postes.'),
    T('<b>Aramid yarn</b>Takes the pull when we install it.', '<b>Hilo de aramida</b>Aguanta el tirón al instalarla.'),
    T('<b>Buffer tube</b>Keeps out water and cold.', '<b>Tubo protector</b>No deja pasar agua ni frío.'),
    T('<b>Colored coating</b>Tells our techs which fiber is yours.', '<b>Capa de color</b>Le dice al técnico cuál fibra es la tuya.'),
    T('<b>Glass cladding</b>Keeps the light inside the core.', '<b>Revestimiento de vidrio</b>Mantiene la luz dentro del núcleo.'),
    T('<b>Light</b>Your data, at about two thirds the speed of light.', '<b>Luz</b>Tus datos, a cerca de dos tercios de la velocidad de la luz.')
  ];
  const webgl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (_) { return false; } })();
  if (f3) {
    if (!webgl || reduce || (navigator.connection && navigator.connection.saveData)) f3.classList.add('fb');
    else new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect();
      const s = document.createElement('script'); s.src = 'assets/3d/fiber3d.js?v=1'; s.onload = () => { try { fiber = window.FastelFiber.mountFiber(f3, { labels: tags() }); window.__fiber = fiber; } catch (_) { f3.classList.add('fb'); } }; s.onerror = () => f3.classList.add('fb'); document.head.appendChild(s);
    }, { rootMargin: '700px' }).observe(f3);
    const leg = () => { const l = $('#f3leg'); if (l) l.innerHTML = tags().map(t => `<li><span>${t}</span></li>`).join(''); };
    leg(); listeners.push(() => { fiber && fiber.setLabels(tags()); leg(); });
  }

  /* ================= app iframe, loaded only when near ================= */
  const fr = $('#appFrame');
  if (fr) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { fr.src = fr.dataset.src; o.disconnect(); } }, { rootMargin: '400px' }).observe(fr);

  /* ================= fiber thread through the page ================= */
  const th = $('#thread'), base = $('#thread .base'), lit = $('#thread .lit'), head = $('#thread .head');
  let samples = [], thLen = 0, lastH = 0;
  function buildThread() {
    const W = document.documentElement.clientWidth, H = document.documentElement.scrollHeight, m = W < 760 ? 7 : 16;
    th.setAttribute('width', W); th.setAttribute('height', H); th.style.height = H + 'px'; th.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const secs = $$('[data-thread]'); let d = '', px, py;
    secs.forEach((s, i) => {
      const top = s.getBoundingClientRect().top + scrollY, x = s.dataset.thread === 'r' ? W - m : m;
      if (i === 0) { d = `M${x} ${top + 20}`; px = x; py = top + 20; }
      else { const y = top, c = Math.min(90, (y - py) / 2); d += `L${px} ${y - c}C${px} ${y - c * .2} ${x} ${y - c * .8} ${x} ${y + c * .4}`; px = x; py = y + c * .4; }
      if (i === secs.length - 1) d += `L${x} ${top + s.offsetHeight - 30}`;
    });
    base.setAttribute('d', d); lit.setAttribute('d', d);
    $('#litg').setAttribute('y2', H);
    thLen = base.getTotalLength(); samples = [];
    for (let l = 0; l <= thLen; l += 24) { const p = base.getPointAtLength(l); samples.push([l, p.y, p.x]); }
    lastH = H;
  }
  function stepThread() {
    if (document.documentElement.scrollHeight !== lastH) buildThread();
    if (!samples.length) return;
    const y = scrollY + innerHeight * .62; let lo = 0, hi = samples.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (samples[mid][1] < y) lo = mid + 1; else hi = mid; }
    const s = samples[lo]; lit.setAttribute('stroke-dasharray', `${s[0]} ${thLen}`); head.setAttribute('cx', s[2]); head.setAttribute('cy', s[1]);
  }

  /* ================= one loop for everything on scroll ================= */
  const race = $('#race'), cab = $('#cable'), mbar = $('#mbar'), hero = $('#top'), focusEl = $('#focus');
  let lastSpawn = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    if (!reduce && now - lastSpawn > 520 && hero.getBoundingClientRect().bottom > 0) { lastSpawn = now; spawnPulse(); }
    stepMap(now);
    if (!drag && Math.abs(pos - posGoal) > .0005) { pos += (posGoal - pos) * .18; placeKnob(); }
    stepThread();
    const fr2 = focusEl.getBoundingClientRect(), fp = reduce ? 1 : clamp((innerHeight * .85 - fr2.top) / (innerHeight * .55), 0, 1), on = Math.round(fp * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < on));
    if (race) { const r = race.getBoundingClientRect(); stepRace(reduce ? 1 : clamp(-r.top / (r.height - innerHeight), 0, 1)); }
    if (fiber && cab) { const r = cab.getBoundingClientRect(); fiber.setProgress(clamp((innerHeight * .7 - r.top) / (r.height * .7), 0, 1)); }
    if (mbar) mbar.classList.toggle('on', hero.getBoundingClientRect().bottom < 0);
  }

  drawMap(); drawDial(); applyLang(lang);
  { const hz = $('#top'); if (hz && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => document.body.classList.toggle('at-top', e.isIntersecting), { rootMargin: '-68px 0px 0px 0px' }).observe(hz); else document.body.classList.add('at-top'); }
  addEventListener('resize', buildThread);
  buildThread(); requestAnimationFrame(frame);
})();
