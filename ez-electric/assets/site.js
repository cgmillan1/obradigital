(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Spanish text (English lives in the HTML) ---------- */
  const ES = {
    skip:'Ir al contenido', n_services:'Servicios', n_process:'Cómo trabajamos', n_work:'Trabajos', n_faq:'Preguntas',
    callnow:'Llámanos', h_eyebrow:'Electricistas con licencia · Salt Lake y Utah County',
    h1a:'Electricistas con licencia.', h1b:'Trabajo honesto.', h1c:'Hecho', h1d:'EZ.',
    h_lead:'Paneles, cargadores para autos eléctricos, reparaciones, luces de exterior y jacuzzis para casas y negocios. Estimado gratis, precio claro desde el inicio y un equipo que llega cuando dice.',
    h_call:'Llama (385) 284-0394', h_free:'Estimado gratis', t_lic:'Electricistas con licencia', t_price:'Precio claro desde el inicio', t_res:'Casas y negocios',
    sg1:'Luces de exterior', sg2:'Cableado nuevo', sg3:'Paneles',
    tri_h:'¿Qué está pasando?', tri_p:'Elige una opción. Esto es lo que puedes revisar con seguridad antes de llamar, para ayudarte más rápido.',
    tr_trip:'Se bota el breaker', tr_flicker:'Las luces parpadean', tr_warm:'Enchufe caliente o con zumbido', tr_plan:'Quiero hacer una mejora',
    st_1:'años dando luz a casas de Utah', st_2:'condados: Salt Lake y Utah', st_3:'por tu estimado', st_4:'tipos de trabajo, un solo equipo',
    sv_k:'Lo que hacemos', sv_h:'Desde un enchufe que no sirve hasta un panel nuevo de 200 amperes.',
    s_panel:'Paneles', s_repair:'Reparaciones', s_outdoor:'Exteriores', s_ev:'Autos eléctricos y jacuzzis', s_comm:'Comercial',
    sv1_h:'Cambio y mejora de paneles', sv1_p:'Paneles de 200 amperes, cambio de paneles Federal Pacific y Zinsco, breakers nuevos y protección contra picos para toda la casa.',
    sv2_h:'Reparaciones, recableado y circuitos nuevos', sv2_p:'Breakers que se botan, enchufes muertos, luces que parpadean, cableado de sótanos y recableado completo, todo según el código.',
    sv3_h:'Luces de exterior y jardín', sv3_p:'Luces para caminos, patios, seguridad y jardín que hacen tu casa más segura y bonita de noche.',
    sv4_h:'Cargadores EV, jacuzzis y generadores', sv4_p:'Un circuito dedicado para tu cargador nivel 2, cableado de jacuzzi con su desconectador y conexión de generadores.',
    sv5_h:'Comercial y mejoras de locales', sv5_p:'Mantenimiento, cambio de iluminación, mejoras de locales y cableado de obra nueva, con lo mínimo de tiempo sin luz.',
    sv6_h:'¿No sabes qué necesitas?', sv6_p:'Mándanos una foto del panel o del problema. Un electricista con licencia la revisa y te dice con honestidad qué necesita.', sv6_b:'Pide un estimado gratis',
    pr_k:'Cómo trabajamos', pr_h:'Cinco pasos. Sin sorpresas en la cuenta.',
    p1_h:'Cuéntanos qué necesitas', p1_p:'Llama, manda el formulario o una foto. Te contesta una persona real.',
    p2_h:'Estimado gratis, precio claro', p2_p:'Ves el precio antes de empezar. Nada de cobrar por hora sin saber cuánto será.',
    p3_h:'Permiso y fecha', p3_p:'Sacamos el permiso cuando el trabajo lo necesita y coordinamos con la compañía de luz.',
    p4_h:'Trabajo limpio y según el código', p4_p:'Electricistas con licencia, el lugar ordenado y actualizaciones en tu celular.',
    p5_h:'Inspección y revisión contigo', p5_p:'Marcamos cada circuito y lo revisamos contigo antes de darlo por terminado.',
    ba_k:'Nuestro trabajo', ba_h:'Trabajos reales del equipo EZ.', ba_p:'Desde mejoras de servicio en casas viejas de Utah hasta luces de jardín en la montaña. Cada trabajo con el mismo cuidado.',
    wk_cap:'Luces de jardín en terrazas de piedra',
    ph_t:'Cambio de panel', ph_1:'Permiso aprobado', ph_2:'Compañía de luz agendada', ph_3:'Día del panel: jueves', ph_4:'Inspección de la ciudad', ph_m:'La luz estará apagada unas 6 horas. Te avisamos cuando regrese.',
    po_k:'Nuevo: tu trabajo en vivo', po_h:'Sabe exactamente cómo va tu proyecto.',
    po_p:'Cada cliente de EZ Electric recibe un enlace privado. Ve las fechas, fotos, lo pagado y lo que sigue. Escríbele a tu electricista con un toque. Sin descargar apps, sin contraseña.',
    po_0:'Cada visita abre con lo nuevo desde la última vez', po_1:'Actualizaciones y fotos del equipo', po_2:'Precio, pagos y saldo en números claros', po_3:'Aprueba cambios desde tu celular', po_4:'English y español', po_b:'Ver una página de ejemplo',
    wy_k:'Por qué EZ', wy_h:'Contratar a un electricista debería ser fácil.',
    wy1_h:'Precio claro desde el inicio', wy1_p:'Sabes el precio antes de que empecemos.', wy2_h:'Con licencia y según el código', wy2_p:'Bien hecho, para que pase la inspección a la primera.',
    wy3_h:'Respuesta rápida', wy3_p:'Te contestamos pronto y llegamos a tiempo.', wy4_h:'Casas y negocios', wy4_p:'Trabajo residencial, comercial, de exteriores y especial.',
    tm_k:'El equipo', tm_h:'Electricistas locales. No un call center.',
    f_k:'Estimado gratis', f_h:'Cuéntanos de tu proyecto. Te llamamos con un plan.', f_1:'Sin compromiso', f_2:'Electricistas con licencia', f_3:'Precio claro antes de cualquier trabajo',
    f_urgent:'¿Prefieres hablar? Lun a Vie, 8 AM a 6 PM.', q_name:'Nombre completo', q_phone:'Teléfono', q_city:'Ciudad', q_what:'¿Qué necesitas?', q_msg:'Cuéntanos un poco (opcional)', q_photos:'Agregar fotos (opcional)',
    s_repair2:'Reparación', s_panel2:'Panel', s_ev2:'Cargador EV', s_outdoor2:'Exterior o jacuzzi', s_comm2:'Comercial',
    q_sms:'Acepto recibir mensajes de texto sobre mi solicitud. Pueden aplicar cargos por mensajes y datos. Responde STOP para cancelar.', q_send:'Pedir mi estimado gratis', q_fine:'Al enviar aceptas nuestra', privacy:'política de privacidad',
    ok_h:'Listo. ¡Gracias!', ok_p:'Alguien de EZ Electric te llamará pronto para hablar de tu proyecto.',
    ar_k:'Zona de servicio', ar_h:'Salt Lake County y Utah County.', hr_h:'Horario', hr_1:'Lun a Vie, 8 AM a 6 PM', hr_e:'Llama o escribe',
    q1:'¿Necesito permiso para cambiar el panel?', a1:'Casi siempre sí. Nosotros sacamos el permiso, agendamos la inspección de la ciudad y coordinamos con la compañía de luz, para que tú no tengas que hacerlo.',
    q2:'¿Debo cambiar mi panel Federal Pacific o Zinsco?', a2:'Muchos de esos breakers pueden no botarse cuando deberían. Lo revisamos y te decimos con honestidad si hay que cambiarlo.',
    q3:'¿Pueden instalar mi cargador de auto eléctrico?', a3:'Sí. Revisamos la capacidad de tu panel, llevamos un circuito dedicado al garaje o la entrada e instalamos el cargador o el enchufe que necesita.',
    q4:'¿También trabajan en negocios?', a4:'Sí. Mantenimiento, cambio de iluminación, mejoras de locales y cableado de obra nueva.',
    q5:'¿Cuánto cuesta?', a5:'Depende del trabajo. El estimado es gratis y recibes un precio claro antes de empezar.',
    q6:'¿Tienen la página en español?', a6:'Sí. Esta página y la página de tu trabajo funcionan en inglés y en español. Toca ES arriba.',
    fn_h:'¿Listo para hacerlo EZ? Pide tu estimado gratis.', ft_1:'Electricistas con licencia para casas y negocios en Salt Lake County y Utah County.', ft_team:'Acceso del equipo', privacy2:'Privacidad', terms:'Términos',
    ft_extra:'¿Tienes equipo o subcontratistas? Pueden tener su propia vista en la app: solo los trabajos que les asignas, nunca tus precios.'
  };
  const TRI = {
    en: {
      trip: ['Unplug a few things on that circuit, then reset the breaker all the way off and back on.', 'If it trips again right away with nothing plugged in, leave it off. That points to a wiring problem.', 'Note which outlets and lights lost power. It helps us find the cause faster.'],
      flicker: ['Try a new bulb first. If only one light flickers, it is often the bulb or the fixture.', 'If many lights flicker or dim when something big turns on, the problem may be in the panel or the service.', 'Write down when it happens (washer, AC, windy days). That tells us where to look.'],
      warm: ['Stop using that outlet and unplug what is in it.', 'If you smell burning or see scorch marks, turn off its breaker. If there is smoke, get out and call 911.', 'Do not open the outlet yourself. A warm outlet usually means a loose or damaged connection.'],
      plan: ['Take a photo of your panel with the door open, so we can see the brand and free spaces.', 'Tell us what you want to add: EV charger, hot tub, basement, new lights.', 'We give you a free estimate and an upfront price before any work starts.']
    },
    es: {
      trip: ['Desconecta algunas cosas de ese circuito y luego apaga el breaker por completo y vuelve a prenderlo.', 'Si se bota otra vez enseguida sin nada conectado, déjalo apagado. Eso indica un problema en el cableado.', 'Anota qué enchufes y luces se quedaron sin luz. Nos ayuda a encontrar la causa más rápido.'],
      flicker: ['Prueba primero con un foco nuevo. Si solo parpadea una luz, muchas veces es el foco o la lámpara.', 'Si parpadean muchas luces o bajan cuando prende algo grande, el problema puede estar en el panel o en el servicio.', 'Anota cuándo pasa (lavadora, aire acondicionado, días de viento). Eso nos dice dónde buscar.'],
      warm: ['Deja de usar ese enchufe y desconecta lo que tenga.', 'Si huele a quemado o ves marcas negras, apaga su breaker. Si hay humo, sal de la casa y llama al 911.', 'No abras el enchufe tú mismo. Un enchufe caliente casi siempre es una conexión floja o dañada.'],
      plan: ['Toma una foto de tu panel con la puerta abierta, para ver la marca y los espacios libres.', 'Dinos qué quieres agregar: cargador EV, jacuzzi, sótano, luces nuevas.', 'Te damos un estimado gratis y un precio claro antes de empezar.']
    }
  };

  const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
  /* ---------- language ---------- */
  const EN = {};
  $$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  $$('[data-href-es]').forEach(a => a.dataset.hrefEn = a.getAttribute('href'));
  let lang = 'en';
  try { lang = localStorage.getItem('ez_lang') || 'en'; } catch (_) {}   // English first, Spanish only when picked
  function applyLang(l) {
    lang = l; document.documentElement.lang = l;
    const d = l === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-href-es]').forEach(a => a.setAttribute('href', l === 'es' ? a.dataset.hrefEs : a.dataset.hrefEn));
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    renderTri(curTri);
    try { localStorage.setItem('ez_lang', l); } catch (_) {}
  }
  $$('#lang button').forEach(btn => btn.addEventListener('click', () => {
    const next = btn.dataset.l; if (next === lang) return;
    if (document.startViewTransition && !reduce) document.startViewTransition(() => applyLang(next)); else applyLang(next);
  }));

  /* ---------- triage ---------- */
  let curTri = 'trip';
  function renderTri(k) {
    curTri = k;
    const tips = TRI[lang][k];
    $('#triBody').innerHTML = tips.map((t, i) => `<div class="tip"><span class="n">${i + 1}</span><p>${t}</p></div>`).join('') +
      `<a class="btn btn-gold" href="#estimate">${lang === 'es' ? 'Pedir estimado gratis' : 'Get a free estimate'}</a>`;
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

  /* ---------- portal ring ---------- */
  new IntersectionObserver((es, o) => es.forEach(e => {
    if (!e.isIntersecting) return; o.disconnect();
    const pct = 68; $('#ring').style.strokeDashoffset = 314 * (1 - pct / 100);
    const n = $('#ringN'), t0 = performance.now();
    const tick = t => { const p = Math.min(1, (t - t0) / 2000); n.textContent = Math.round(pct * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .5 }).observe($('.phone'));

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

  /* ---------- hero film: their own job photos, crew last ---------- */
  const vid = $('#heroVid'), himg = $('#heroImg'), stages = $$('#stages li');
  const SEG = 3.3; // seconds per shot in hero.mp4 (3 shots: landscape lighting, new conduit, panel job with the crew)
  const setStage = i => stages.forEach((li, k) => { li.classList.toggle('on', k === i); li.classList.toggle('done', k < i); });
  const save = navigator.connection && navigator.connection.saveData;
  const still = () => { himg.src = 'assets/photos/hero-last.jpg'; setStage(2); };
  if (reduce || save) { vid.remove(); still(); }
  else {
    vid.src = vid.dataset.src;
    vid.addEventListener('playing', () => vid.classList.add('on'), { once: true });
    vid.addEventListener('timeupdate', () => setStage(Math.min(2, Math.floor((vid.currentTime + .45) / SEG))));
    vid.addEventListener('ended', () => setStage(2));
    vid.addEventListener('error', () => { vid.remove(); still(); }, { once: true });
    const pr = vid.play(); if (pr && pr.catch) pr.catch(() => { vid.remove(); still(); });
    setStage(0);
  }

  /* ---------- go ---------- */
  applyLang(lang);
  onScroll();
})();
