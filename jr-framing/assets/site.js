(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Spanish text (English lives in the HTML) ---------- */
  const ES = {
    skip:'Ir al contenido', n_services:'Servicios', n_process:'Cómo trabajamos', n_work:'Trabajos', n_faq:'Preguntas', call:'Pedir cotización', call_s:'Cotizar',
    h_eyebrow:'Toronto y el GTA', h1a:'Bien enmarcado.', h1b:'Hecho para', h1d:'durar.',
    h_lead:'Casas a medida, multiplex, garden suites y ampliaciones. Pisos, paredes, escaleras y techos a plomo, a escuadra y a tiempo.',
    h_call:'Pedir cotización de framing', h_ig:'Míranos en Instagram', t_1:'Residencial · Multiplex · Ampliaciones', t_2:'Garden suites', t_3:'Fotos del avance para constructores y dueños',
    c1:'Multiplex de 4 pisos', c2:'Casa a medida', c3:'Techo de cúpula',
    tri_h:'¿Qué vas a construir?', tri_p:'Elige una opción. Esto nos ayuda a cotizar rápido y bien.',
    s_home:'Casa a medida', s_multi:'Multiplex', s_garden:'Garden suite', s_add:'Ampliación', s_floor:'Pisos', s_roof:'Techos',
    sv_k:'Lo que hacemos', sv_h:'Desde la primera vigueta hasta el último cabio.',
    sv1_h:'Casas a medida', sv1_p:'Estructura completa de casas nuevas, desde el sistema de piso hasta el techo.',
    sv2_h:'Multiplex', sv2_p:'Multiplex de tres y cuatro pisos, piso por piso, con revestimiento y barrera.',
    sv3_h:'Garden suites', sv3_p:'Suites en el patio trasero en lotes chicos, con buen acceso y la obra ordenada.',
    sv4_h:'Pisos, paredes y escaleras', sv4_p:'Sistemas de piso, revestimiento, paredes interiores y escaleras, según los planos.',
    sv5_h:'Techos y detalles especiales', sv5_p:'Cabios, buhardillas y detalles como techos de cúpula, antes de que llegue el drywall.',
    sv6_h:'¿Tienes planos?', sv6_p:'Mándanoslos. Revisamos los planos y te damos una cotización clara con fechas.', sv6_b:'Enviar mis planos',
    pr_k:'Cómo trabajamos', pr_h:'Cinco pasos de los planos a la estructura terminada.',
    p1_h:'Mandas los planos', p1_p:'Planos, dirección y fechas. Constructor o dueño, trabajamos con los dos.',
    p2_h:'Cotización clara', p2_p:'Alcance, materiales y fechas por escrito. Lo apruebas desde tu celular.',
    p3_h:'Pisos y paredes', p3_p:'Sistemas de piso, paredes y revestimiento, nivel por nivel, con fotos diarias.',
    p4_h:'Techo y detalles', p4_p:'Cabios o cerchas, buhardillas, escaleras y detalles especiales.',
    p5_h:'Lista para inspección', p5_p:'La revisamos contigo, arreglamos los pendientes y la entregamos para la inspección.',
    wk_k:'Nuestro trabajo', wk_h:'Proyectos reales de nuestro equipo.', g1:'Techo de multiplex', g2:'Garden suite', g3:'Levantando paredes', g4:'Sistema de piso',
    ph_t:'Framing de garden suite', ph_1:'Sistema de piso', ph_2:'Paredes y revestimiento', ph_3:'Vigas del techo: 70%', ph_4:'Lista para inspección', ph_m:'Ya estamos subiendo las vigas del techo. Las fotos están en tu página.',
    po_k:'Tu proyecto, en vivo', po_h:'Sabe exactamente cómo va tu estructura.',
    po_p:'Cada constructor y dueño recibe un enlace privado. Ve el avance por etapa, fotos diarias, pagos y lo que sigue. Escríbele al equipo con un toque. Sin descargar apps, sin contraseña.',
    po_1:'Fotos diarias de la obra', po_2:'Pagos y saldo en números claros', po_3:'Aprueba extras desde tu celular', po_4:'Lista para inspección, a tiempo', po_b:'Ver una página de ejemplo',
    f_k:'Cotización de framing', f_h:'Cuéntanos de tu proyecto. Te mandamos una cotización clara.', f_1:'Constructores y dueños', f_2:'Adjunta planos o fotos', f_3:'Una cotización por escrito que apruebas desde tu celular',
    f_urgent:'¿Prefieres Instagram? Mándanos un DM.', q_name:'Nombre completo', q_phone:'Teléfono', q_city:'Ciudad', q_what:'¿Qué vas a construir?', q_msg:'Tamaño, fechas, lo que debamos saber (opcional)', q_photos:'Agregar planos o fotos (opcional)',
    q_sms:'Acepto recibir mensajes de texto sobre mi solicitud. Pueden aplicar cargos por mensajes y datos. Responde STOP para cancelar.', q_send:'Pedir mi cotización', q_fine:'Al enviar aceptas nuestra', privacy:'política de privacidad',
    ok_h:'Listo. Gracias.', ok_p:'Alguien de J&R Framing te contestará pronto.',
    ar_k:'Zona de servicio', ar_h:'Toronto y el Gran Toronto (GTA).',
    ex_h:'¿Trabajas con equipos o subcontratistas?', ex_p:'La app del equipo también le da a cada encargado y subcontratista su propia vista: solo ven los trabajos que les asignas, nunca tus precios.',
    q1:'¿Trabajan con constructores o con dueños?', a1:'Con los dos. Hacemos framing para contratistas generales y constructores, y directo para dueños que construyen una casa, un multiplex o una garden suite.',
    q2:'¿Hacen multiplex y garden suites?', a2:'Sí. Los multiplex y garden suites son gran parte de nuestro trabajo en Toronto, junto con casas a medida y ampliaciones.',
    q3:'¿Qué necesitan para cotizar?', a3:'Los planos, la dirección y tus fechas. Fotos del terreno también ayudan.',
    q4:'¿Cuánto tarda el framing?', a4:'Depende del tamaño y de los pisos. Recibes las fechas con la cotización y puedes seguir cada etapa en tu página del proyecto.',
    q5:'¿Ustedes ponen la madera?', a5:'Cotizamos de las dos formas: solo mano de obra, o mano de obra y materiales. Queda claro por escrito.',
    fn_h:'¿Tienes los planos? Hagamos la estructura.', ft_1:'Framing y construcción de casas en Toronto y el GTA.', ft_team:'Acceso del equipo', privacy2:'Privacidad', terms:'Términos'
  };
  const TRI = {
    en: {
      home: ['Send the architectural and structural drawings.', 'Tell us if you want labour only or labour and materials.', 'Share your target start date and who the builder is.'],
      multi: ['Send the drawings for every storey and the unit count.', 'Tell us where the project is: lot access and crane space matter.', 'Share the schedule for foundation and inspections.'],
      garden: ['Send the drawings and a photo of the backyard access.', 'Tell us the lot width and where materials can be dropped.', 'Share your permit status and start date.'],
      add: ['Send the drawings and photos of the existing house.', 'Tell us which walls or roof sections tie into the new part.', 'Share if the family lives in the house during the work.']
    },
    es: {
      home: ['Manda los planos arquitectónicos y estructurales.', 'Dinos si quieres solo mano de obra o mano de obra y materiales.', 'Comparte la fecha de inicio y quién es el constructor.'],
      multi: ['Manda los planos de cada piso y el número de unidades.', 'Dinos dónde es el proyecto: el acceso y el espacio para grúa importan.', 'Comparte las fechas de cimientos e inspecciones.'],
      garden: ['Manda los planos y una foto del acceso al patio.', 'Dinos el ancho del lote y dónde se puede dejar el material.', 'Comparte el estado del permiso y la fecha de inicio.'],
      add: ['Manda los planos y fotos de la casa actual.', 'Dinos qué paredes o partes del techo se unen con lo nuevo.', 'Dinos si la familia vive en la casa durante la obra.']
    }
  };

  const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
  /* ---------- language ---------- */
  const EN = {};
  $$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  $$('[data-href-es]').forEach(a => a.dataset.hrefEn = a.getAttribute('href'));
  let lang = 'en';
  try { lang = localStorage.getItem('jrf_lang') || (navigator.language || '').startsWith('es') && 'es' || 'en'; } catch (_) {}
  function applyLang(l) {
    lang = l; document.documentElement.lang = l;
    const d = l === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-href-es]').forEach(a => a.setAttribute('href', l === 'es' ? a.dataset.hrefEs : a.dataset.hrefEn));
    $('#lang').innerHTML = GLOBE + '<span>' + (l === 'es' ? 'English' : 'Español') + '</span>'; $('#lang').setAttribute('aria-label', l === 'es' ? 'Switch to English' : 'Cambiar a español');
    renderTri(curTri);
    try { localStorage.setItem('jrf_lang', l); } catch (_) {}
  }
  $('#lang').addEventListener('click', () => {
    const next = lang === 'es' ? 'en' : 'es';
    if (document.startViewTransition && !reduce) document.startViewTransition(() => applyLang(next)); else applyLang(next);
  });

  /* ---------- triage ---------- */
  let curTri = 'home';
  function renderTri(k) {
    curTri = k;
    const tips = TRI[lang][k];
    $('#triBody').innerHTML = tips.map((t, i) => `<div class="tip"><span class="n">${i + 1}</span><p>${t}</p></div>`).join('') +
      `<a class="btn btn-gold" href="#quote">${lang === 'es' ? 'Pedir cotización' : 'Get my quote'}</a> <a class="btn btn-ghost-d" href="https://www.instagram.com/jr.framing/" target="_blank" rel="noopener">Instagram</a>`;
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

  /* ---------- go ---------- */
  applyLang(lang);
  onScroll();
})();
