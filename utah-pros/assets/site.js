(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Spanish text (English lives in the HTML) ---------- */
  const ES = {
    skip:'Ir al contenido', n_services:'Servicios', n_process:'Cómo trabajamos', n_work:'Trabajos', n_ins:'Seguros', n_faq:'Preguntas',
    call247:'Llama 24/7', h_eyebrow:'Equipos disponibles ahora · Utah County',
    h1a:'¿Daño por agua en', h1b:'Utah County?', h1c:'Ya vamos', h1d:'en camino.',
    h_lead:'Equipo local certificado por IICRC en tu casa rápido, de día o de noche. Paramos el daño, secamos bien, reconstruimos y te ayudamos con el papeleo del seguro.',
    h_call:'Llama ya (385) 360-4121', h_free:'Inspección gratis', t_reviews:'60+ reseñas en Google', t_iicrc:'Certificados IICRC', t_ins:'Cobramos directo al seguro',
    tri_h:'¿Qué pasó?', tri_p:'Elige una opción. Esto es lo que debes hacer en los próximos 10 minutos mientras el equipo va en camino.',
    s_water:'Agua / inundación', s_fire:'Fuego / humo', s_mold:'Moho / olor a humedad', s_sewage:'Aguas negras',
    st_1:'línea de emergencia, todos los días', st_2:'promedio en 60+ reseñas', st_3:'ciudades de Utah County', st_4:'aseguradoras con las que trabajamos',
    sv_k:'Lo que hacemos', sv_h:'Un solo equipo desde la primera llamada hasta la última mano de pintura.',
    s_water2:'Daño por agua', s_mold2:'Moho', s_fire2:'Fuego y humo', s_rebuild:'Reconstrucción', s_pack:'Contenidos',
    sv1_h:'Extracción y secado estructural', sv1_p:'Tuberías rotas, calentadores, inundaciones. Sacamos el agua, medimos la humedad y secamos la estructura hasta el estándar, con lecturas diarias que tú puedes ver.',
    sv2_h:'Remediación de moho', sv2_p:'Contención sellada, filtración HEPA y remoción para que las esporas no lleguen al resto de tu casa.',
    sv3_h:'Limpieza de fuego y humo', sv3_p:'Quitamos el hollín, eliminamos el olor y limpiamos tus cosas. Luego reconstruimos.',
    sv4_h:'Reconstrucción y remodelación', sv4_p:'Drywall, pintura, pisos, gabinetes. La misma empresa que secó tu casa la deja como nueva, sin que nada se pierda en el camino.',
    sv5_h:'Pack-out y restauración de contenidos', sv5_p:'Hacemos inventario, empacamos, limpiamos y guardamos tus cosas mientras restauramos la casa.',
    sv6_h:'¿No sabes qué necesitas?', sv6_p:'Mándanos una foto. Un técnico certificado la revisa y te dice con honestidad si nos necesitas.', sv6_b:'Pide una inspección gratis',
    pr_k:'Cómo trabajamos', pr_h:'De la crisis a la calma en cinco pasos.',
    p1_h:'Llamas y contestamos', p1_p:'Te contesta una persona real, de día o de noche, y mandamos un equipo.',
    p2_h:'Inspección y documentación', p2_p:'Mapa de humedad, fotos y notas, listos para tu reclamo al seguro.',
    p3_h:'Paramos y secamos', p3_p:'Extracción, contención y equipo de secado, revisado cada día hasta que esté seco.',
    p4_h:'El seguro, resuelto', p4_p:'Trabajamos con tu ajustador y le cobramos directo a la aseguradora. Tú pagas tu deducible.',
    p5_h:'Reconstrucción y revisión final', p5_p:'La dejamos mejor que antes y la revisamos contigo antes de darla por terminada.',
    ba_k:'Nuestro trabajo', ba_h:'La misma cocina del sótano. Semanas después.', ba_p:'Mueve la barra. A la izquierda la limpieza del daño por agua, a la derecha la reconstrucción terminada por Utah Pros.',
    before:'Antes', after:'Después',
    ph_t:'Inundación en el sótano', ph_1:'Agua extraída', ph_2:'Mapa de humedad enviado al seguro', ph_3:'Secado: día 4 de 5', ph_4:'Reconstrucción', ph_m:'Las lecturas se ven muy bien hoy. Mañana recogemos el equipo.',
    po_k:'Nuevo: tu trabajo en vivo', po_h:'Sabe exactamente cómo va tu restauración.',
    po_p:'Cada cliente de Utah Pros recibe un enlace privado. Ve el avance, las actualizaciones diarias del secado, fotos, lo que ha pagado el seguro y lo que sigue. Escríbele a tu team lead con un toque. Sin descargar apps, sin contraseña.',
    po_1:'Actualizaciones y fotos diarias del equipo', po_2:'Seguro y deducible en números claros', po_3:'Aprueba cambios desde tu celular', po_4:'English y español', po_b:'Ver una página de ejemplo',
    in_k:'Seguros', in_h:'Le cobramos directo a tu aseguradora.', in_p:'La mayoría de las restauraciones las cubre el seguro de casa. Documentamos todo como lo necesitan los ajustadores y trabajamos con las aseguradoras principales.',
    tm_k:'El equipo', tm_h:'Tus vecinos en Orem. No un call center.',
    f_k:'Inspección gratis', f_h:'Cuéntanos qué pasó. Un técnico certificado te llama rápido.', f_1:'Sin compromiso, nunca', f_2:'Técnicos certificados por IICRC', f_3:'Cobramos directo a tu seguro',
    f_urgent:'¿Sigue saliendo agua? No esperes un formulario.', q_name:'Nombre completo', q_phone:'Teléfono', q_city:'Ciudad', q_what:'¿Con qué necesitas ayuda?', q_msg:'¿Qué pasó? (opcional)', q_photos:'Agregar fotos (opcional)',
    q_sms:'Acepto recibir mensajes de texto sobre mi solicitud. Pueden aplicar cargos por mensajes y datos. Responde STOP para cancelar.', q_send:'Pedir mi inspección gratis', q_fine:'Al enviar aceptas nuestra', privacy:'política de privacidad',
    ok_h:'Listo. Ya vamos con eso.', ok_p:'Alguien de Utah Pros te llamará en breve. Si sigue saliendo agua, llámanos ahora.',
    ar_k:'Zona de servicio', ar_h:'Todo Utah County, desde Orem.', hr_h:'Horario de oficina', hr_1:'Lun a Vie 9 a 5 · Sáb 9 a 2', hr_e:'Línea de emergencia', hr_2:'24 horas, 7 días',
    q1:'¿Qué tan rápido pueden llegar?', a1:'Contestamos 24/7 y mandamos un equipo de inmediato. La hora de llegada depende de dónde estés en Utah County y de la hora; te damos un tiempo honesto por teléfono.',
    q2:'¿Mi seguro lo cubre?', a2:'La mayoría de los daños repentinos por agua, fuego y humo los cubre el seguro de casa. Documentamos el daño, hablamos con tu ajustador y le cobramos directo a la aseguradora. Tú pagas tu deducible.',
    q3:'¿Qué hago primero si hay daño por agua?', a3:'Si es seguro: cierra el agua, apaga la luz en las áreas mojadas, sube tus cosas de valor y toma fotos. Luego llámanos. El moho puede empezar en 24 a 48 horas, así que la rapidez importa.',
    q4:'¿Sus técnicos están certificados?', a4:'Sí. Nuestros técnicos están certificados por IICRC en restauración por agua, remediación de moho y limpieza de fuego y humo.',
    q5:'¿Cuánto cuesta?', a5:'Depende del daño y de lo que cubra el seguro. La inspección es gratis y recibes un estimado claro antes de empezar cualquier trabajo después de la mitigación de emergencia.',
    q6:'¿Hablan español?', a6:'Sí. Nuestra página, tu página de trabajo y las actualizaciones funcionan en inglés y en español. Pide hablar con alguien en español cuando llames.',
    sg1:'Inundación', sg2:'Secado', sg3:'Contención', sg4:'Demolición', sg5:'Reconstruido',
    fn_h:'¿Estás parado en agua? Contestamos 24/7.', ft_1:'Restauración y reconstrucción por agua, moho, fuego y humo en Utah County.', ft_team:'Acceso del equipo', privacy2:'Privacidad', terms:'Términos', ft_brand:'Kit de marca'
  };
  const TRI = {
    en: {
      water: ['Shut off the main water valve if you can reach it safely.', 'Turn off power to wet rooms at the breaker. Do not walk through water near outlets.', 'Move valuables up and take photos of everything for insurance.'],
      fire: ['Get everyone out and wait for the fire department to clear the home.', 'Do not turn on HVAC; it spreads soot through the house.', 'Do not wipe soot off walls or furniture; it smears and sets in.'],
      mold: ['Keep the area closed and avoid disturbing it.', 'Turn off fans or HVAC blowing through that room.', 'Fix or note any leak, then take photos. Do not bleach and paint over it.'],
      sewage: ['Keep kids and pets away. Sewage water carries bacteria.', 'Do not use sinks, toilets or the washer until it is checked.', 'Do not try to clean it yourself without protective gear.']
    },
    es: {
      water: ['Cierra la llave principal del agua si puedes llegar a ella con seguridad.', 'Apaga la luz de los cuartos mojados en el breaker. No camines por el agua cerca de enchufes.', 'Sube tus cosas de valor y toma fotos de todo para el seguro.'],
      fire: ['Saca a todos y espera a que los bomberos den el visto bueno.', 'No prendas la calefacción ni el aire; reparten el hollín por toda la casa.', 'No limpies el hollín de paredes o muebles; se embarra y se queda.'],
      mold: ['Mantén el área cerrada y no la toques.', 'Apaga ventiladores o aire que soplen en ese cuarto.', 'Arregla o anota cualquier fuga y toma fotos. No le pongas cloro ni lo pintes encima.'],
      sewage: ['Aleja a niños y mascotas. El agua negra trae bacterias.', 'No uses lavabos, baños ni la lavadora hasta que lo revisemos.', 'No intentes limpiarlo sin equipo de protección.']
    }
  };

  const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
  /* ---------- language ---------- */
  const EN = {};
  $$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  $$('[data-href-es]').forEach(a => a.dataset.hrefEn = a.getAttribute('href'));
  let lang = 'en';
  try { lang = localStorage.getItem('upr_lang') || (navigator.language || '').startsWith('es') && 'es' || 'en'; } catch (_) {}
  function applyLang(l) {
    lang = l; document.documentElement.lang = l;
    const d = l === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-href-es]').forEach(a => a.setAttribute('href', l === 'es' ? a.dataset.hrefEs : a.dataset.hrefEn));
    $('#lang').innerHTML = GLOBE + '<span>' + (l === 'es' ? 'English' : 'Español') + '</span>'; $('#lang').setAttribute('aria-label', l === 'es' ? 'Switch to English' : 'Cambiar a español');
    renderTri(curTri);
    try { localStorage.setItem('upr_lang', l); } catch (_) {}
  }
  $('#lang').addEventListener('click', () => {
    const next = lang === 'es' ? 'en' : 'es';
    if (document.startViewTransition && !reduce) document.startViewTransition(() => applyLang(next)); else applyLang(next);
  });

  /* ---------- triage ---------- */
  let curTri = 'water';
  function renderTri(k) {
    curTri = k;
    const tips = TRI[lang][k];
    $('#triBody').innerHTML = tips.map((t, i) => `<div class="tip"><span class="n">${i + 1}</span><p>${t}</p></div>`).join('') +
      `<a class="btn btn-gold" href="tel:+13853604121">${lang === 'es' ? 'Llamar ahora' : 'Call now'}</a>`;
  }
  $$('.tt').forEach(b => b.addEventListener('click', () => {
    $$('.tt').forEach(x => x.setAttribute('aria-selected', x === b));
    renderTri(b.dataset.tri);
  }));

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.rv').forEach(el => io.observe(el));

  /* ---------- count up ---------- */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.to, dec = +(el.dataset.dec || 0), t0 = performance.now(), dur = reduce ? 1 : 1400;
    const tick = t => { const p = Math.min(1, (t - t0) / dur), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = v.toFixed(dec); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('.count').forEach(el => cio.observe(el));

  /* ---------- nav: solid after hero, hide on scroll down ---------- */
  const nav = $('#nav'), mbar = $('#mbar'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('solid', y > 40);
    nav.classList.toggle('hide', y > 600 && y > lastY + 4);
    if (y < lastY - 4) nav.classList.remove('hide');
    mbar.classList.toggle('show', y > innerHeight * .7);
    lastY = y;
    stepsProgress();
  };
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- process line fills with scroll ---------- */
  const steps = $('#steps'), fill = $('#stepsFill'), stepEls = $$('.step');
  function stepsProgress() {
    const r = steps.getBoundingClientRect(), mid = innerHeight * .6;
    const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
    fill.style.height = (p * 100) + '%';
    stepEls.forEach(s => { const sr = s.getBoundingClientRect(); s.classList.toggle('on', sr.top + 30 < mid); });
  }

  /* ---------- before / after ---------- */
  const ba = $('#ba'), range = $('#baRange');
  range.addEventListener('input', () => ba.style.setProperty('--p', range.value + '%'));
  // gentle hint sweep the first time it shows
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting || reduce) return; o.disconnect();
    const t0 = performance.now();
    const sweep = t => { const p = Math.min(1, (t - t0) / 1600); const v = 50 + Math.sin(p * Math.PI * 2) * 18 * (1 - p); ba.style.setProperty('--p', v + '%'); range.value = v; if (p < 1) requestAnimationFrame(sweep); };
    setTimeout(() => requestAnimationFrame(sweep), 500);
  }), { threshold: .6 }).observe(ba);

  /* ---------- portal ring ---------- */
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return; o.disconnect();
    const pct = 68; $('#ring').style.strokeDashoffset = 314 * (1 - pct / 100);
    const n = $('#ringN'), t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / 2000); n.textContent = Math.round(pct * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .5 }).observe($('.phone'));

  /* ---------- insurance marquee ---------- */
  const logos = [['state-farm', 'State Farm'], ['allstate', 'Allstate'], ['geico', 'GEICO'], ['usaa', 'USAA'], ['farmers', 'Farmers'], ['nationwide', 'Nationwide'], ['liberty-mutual', 'Liberty Mutual'], ['travelers', 'Travelers'], ['american-family', 'American Family'], ['the-hartford', 'The Hartford'], ['safeco', 'Safeco'], ['farm-bureau', 'Farm Bureau'], ['state-auto', 'State Auto']];
  const cell = ([f, n]) => `<span><img loading="lazy" src="assets/photos/ins/${f}.png" alt="${n}"></span>`;
  $('#mq').innerHTML = logos.map(cell).join('') + logos.map(cell).join('').replace(/alt="/g, 'aria-hidden="true" alt="');

  /* ---------- quote form ---------- */
  const f = $('#qform');
  $('#q_photos').addEventListener('change', e => { const n = e.target.files.length; $('#q_count').textContent = n ? n + (lang === 'es' ? ' foto(s)' : ' photo(s)') : ''; });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    let ok = true;
    [['q_name', v => v.trim().length > 1], ['q_phone', v => v.replace(/\D/g, '').length >= 10]].forEach(([id, test]) => {
      const el = $('#' + id), good = test(el.value); el.parentElement.classList.toggle('err', !good); if (!good && ok) { el.focus(); ok = false; }
    });
    if (!ok) return;
    const data = Object.fromEntries(new FormData(f)); data.sms = $('#q_sms').checked; data.lang = lang;
    // Production: window.API.submitLead(data, photos) from the team app (leads land in the Leads tab).
    if (window.API && API.submitLead) { try { await API.submitLead(data, [...$('#q_photos').files]); } catch (_) {} }
    $('#qok').hidden = false;
  });

  /* ---------- hero film: real job photos, flood to finished ---------- */
  const vid = $('#heroVid'), himg = $('#heroImg'), stages = $$('#stages li');
  const SEG = 3.0; // seconds per shot in hero-restore.mp4 (7 shots: flood, drying, containment, tear out, kitchen done, basement done, the crew)
  const setStage = i => stages.forEach((li, k) => { li.classList.toggle('on', k === i); li.classList.toggle('done', k < i); });
  const save = navigator.connection && navigator.connection.saveData;
  if (reduce || save) { himg.src = 'assets/photos/hero-team.webp'; vid.remove(); setStage(5); }
  else {
    vid.src = vid.dataset.src;
    vid.addEventListener('playing', () => vid.classList.add('on'), { once: true });
    vid.addEventListener('timeupdate', () => { const i = Math.floor((vid.currentTime + .45) / SEG); setStage(i >= 6 ? 5 : Math.min(4, i)); });
    vid.addEventListener('ended', () => setStage(5));
    vid.addEventListener('error', () => vid.remove(), { once: true });
    const pr = vid.play(); if (pr && pr.catch) pr.catch(() => { vid.remove(); himg.src = 'assets/photos/hero-team.webp'; setStage(5); });
    setStage(0);
  }

  /* ---------- go ---------- */
  applyLang(lang);
  onScroll();
})();
