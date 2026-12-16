(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Spanish text (English lives in the HTML) ---------- */
  const ES = {
    skip:'Ir al contenido', n_services:'Servicios', n_process:'Cómo trabajamos', n_work:'Trabajos', n_faq:'Preguntas', quote:'Cotizar',
    h_eyebrow:'Siding y exteriores · Utah', h1a:'El exterior de la casa.', h1b:'Bien', h1d:'hecho.',
    h_lead:'Cedar shake, cedro vertical, lap siding, aleros y sofitos de madera para casas a la medida. Trabajamos con constructores y dueños de casa, desde el house wrap hasta la última moldura.',
    h_quote:'Pide una cotización gratis', h_work:'Ver nuestro trabajo', t_1:'Casas a la medida', t_2:'Constructores y dueños de casa', t_3:'Fotos de cada paso, enviadas a ti',
    tri_h:'¿Quién eres?', tri_p:'Elige una opción. Esto nos ayuda a darte un número rápido y honesto.',
    s_builder:'Constructor o GC', s_home:'Dueño de casa, siding nuevo', s_cedar:'Cedro o look de madera', s_repair:'Reparar o cambiar una sección',
    sv_k:'Lo que hacemos', sv_h:'Desde el house wrap hasta la última moldura.',
    tg_1:'Cedro', tg_2:'Vertical', tg_3:'Lap siding', tg_4:'Aleros', tg_5:'Preparación',
    sv1_h:'Siding de cedar shake', sv1_p:'Tejas de cedro de verdad, puestas derechas y apretadas hilera por hilera, con esquinas limpias en cada ventana.',
    sv2_h:'Siding de cedro vertical', sv2_p:'Tablas verticales cortadas y ajustadas en obra para un look moderno de granja o de montaña.',
    sv3_h:'Lap siding y molduras', sv3_p:'Lap siding, molduras de ventana y esquinas a nivel, con las separaciones y el flashing correctos para que no entre agua.',
    sv4_h:'Aleros y sofitos de madera', sv4_p:'Aleros, sofitos y volados de madera en casas modernas y de montaña, cortados a la medida de cada luz y ventila.',
    sv5_h:'House wrap y preparación', sv5_p:'Barrera de clima, flashing y furring bien hechos primero, para que el siding de encima dure.',
    sv6_h:'¿Tienes planos o especificaciones?', sv6_p:'Mándanos las elevaciones o unas fotos. Te decimos lo que lleva, por escrito.', sv6_b:'Pide una cotización gratis',
    pr_k:'Cómo trabajamos', pr_h:'Cinco pasos, sin sorpresas.',
    p1_h:'Mandas planos o fotos', p1_p:'Elevaciones, el siding que escogiste y tus tiempos. Las fotos nos ayudan a contestar más rápido.',
    p2_h:'Caminamos la casa', p2_p:'Medimos, revisamos el wrap y las aberturas, y tomamos fotos de lo que encontramos.',
    p3_h:'Cotización clara y por escrito', p3_p:'Material, mano de obra y tiempos en palabras simples. La apruebas desde tu celular.',
    p4_h:'Instalación, pared por pared', p4_p:'Wrap, molduras, siding, aleros. Ves cada pared terminada en tu página del trabajo.',
    p5_h:'Revisión final y limpieza', p5_p:'Revisamos el exterior contigo, arreglamos cualquier detalle y dejamos la obra limpia.',
    wk_k:'Nuestro trabajo', wk_h:'Casas reales de nuestro equipo.', g1:'Casa a la medida, piedra y siding', g2:'Cedar shake', g3:'Exterior de dos tonos', g4:'Siding oscuro, vista a la montaña', g5:'Con wrap y lista', g6:'Cedro vertical', g7:'Aleros de madera', g8:'Casas nuevas',
    ph_t:'Casa a la medida, cedar shake', ph_1:'House wrap y flashing', ph_2:'Molduras de ventanas y esquinas', ph_3:'Cedar shake: paredes este y sur', ph_4:'Aleros, sofitos y revisión final', ph_m:'La pared sur ya está lista. Las fotos ya están arriba. Los aleros empiezan el lunes.',
    po_k:'Tu trabajo, en vivo', po_h:'Sabe exactamente cómo va el exterior.',
    po_p:'Cada constructor y dueño de casa recibe un enlace privado. Ve el avance pared por pared, fotos de la obra, pagos y lo que sigue. Escríbele al equipo con un toque. Sin descargar apps, sin contraseña.',
    po_0:'Cada visita abre con lo nuevo desde la última vez', po_1:'Fotos y avances diarios de la obra', po_2:'Pagos y saldo en números claros', po_3:'Aprueba cambios desde tu celular', po_4:'English y español', po_b:'Ver una página de ejemplo',
    tm_k:'El equipo', tm_h:'Los del siding, en la obra todos los días.', rv_q:'¡Los mejores en todo Utah!', rv_by:'@grovehomesutah, comentario en nuestro Instagram',
    f_k:'Cotización gratis', f_h:'Cuéntanos de la casa. Te contestamos el mismo día.', f_1:'Sin compromiso', f_2:'Constructores: manden planos y su calendario', f_3:'Una cotización por escrito que apruebas desde tu celular',
    q_name:'Nombre o compañía', q_phone:'Teléfono', q_city:'Ciudad', q_what:'¿Qué necesitas?', c_1:'Cedar shake', c_2:'Cedro vertical', c_3:'Lap siding', c_4:'Aleros y sofitos', c_5:'Reparación',
    q_msg:'Cuéntanos de la casa (opcional)', q_photos:'Agregar fotos o planos (opcional)',
    q_sms:'Acepto recibir mensajes de texto sobre mi solicitud. Pueden aplicar cargos por mensajes y datos. Responde STOP para cancelar.', q_send:'Pedir mi cotización gratis', q_fine:'Al enviar aceptas nuestra', privacy:'política de privacidad',
    ok_h:'Listo. Gracias.', ok_p:'Alguien de H&H Pro Construction te contactará hoy.',
    ar_k:'Dónde trabajamos', ar_h:'Casas a la medida en todo Utah.', ar_p:'Dinos dónde está la casa y cuándo nos necesitas en la obra.',
    ex_h:'¿Tienes equipo o subcontratistas?', ex_p:'La app del equipo también le da a cada encargado y subcontratista su propia vista: solo ven los trabajos que les asignas, nunca tus precios.',
    q1:'¿Trabajan para constructores o dueños de casa?', a1:'Para los dos. La mayor parte de nuestro trabajo es en casas nuevas a la medida para constructores, y también cambiamos y reparamos siding para dueños de casa.',
    q2:'¿Qué siding instalan?', a2:'Cedar shake, cedro vertical, lap siding, molduras, aleros y sofitos de madera. Si tus planos piden otra cosa, pregúntanos.',
    q3:'¿También ponen el house wrap?', a3:'Sí. Una buena barrera de clima y flashing debajo del siding es lo que mantiene la pared seca por años.',
    q4:'¿Cuánto tarda una casa?', a4:'Depende del tamaño y del material. Recibes los tiempos con la cotización y puedes seguir cada pared en tu página del trabajo.',
    q5:'¿Cuánto cuesta?', a5:'Depende del material, el tamaño y los detalles. La cotización es gratis y por escrito antes de empezar.',
    q6:'¿Hablan español?', a6:'Sí. Nuestra página, tu página del trabajo y las actualizaciones funcionan en inglés y en español.',
    fn_h:'¿Construyendo una casa a la medida? Hablemos de siding.', ft_1:'Siding y acabados exteriores para casas a la medida en Utah. Construyamos un mejor mañana.', ft_team:'Acceso del equipo', privacy2:'Privacidad', terms:'Términos'
  };
  const TRI = {
    en: {
      builder: ['Send the elevations and the siding spec (material, color, profile).', 'Tell us the lot address and when the house is ready for siding.', 'You get a written quote and a job page where you see every wall finished.'],
      home: ['Tell us what is on the house now and what you want instead.', 'Send a few photos from the ground: all sides of the house.', 'We give you options by material and price, in writing.'],
      cedar: ['Tell us the look: cedar shake, vertical boards or a mix with stone.', 'If you have a photo of a house you like, send it.', 'We tell you how real wood weathers and how to keep it looking good.'],
      repair: ['Take photos of the damaged section and a wide photo of the whole wall.', 'Tell us if you know the siding brand or have leftover boards.', 'We match it as close as we can and show you before we start.']
    },
    es: {
      builder: ['Manda las elevaciones y la especificación del siding (material, color, perfil).', 'Dinos la dirección del lote y cuándo está lista la casa para siding.', 'Recibes una cotización por escrito y una página del trabajo donde ves cada pared terminada.'],
      home: ['Dinos qué tiene la casa ahora y qué quieres poner.', 'Manda unas fotos desde el suelo: todos los lados de la casa.', 'Te damos opciones por material y precio, por escrito.'],
      cedar: ['Dinos el look: cedar shake, tablas verticales o mezcla con piedra.', 'Si tienes la foto de una casa que te gusta, mándala.', 'Te explicamos cómo envejece la madera real y cómo mantenerla bonita.'],
      repair: ['Toma fotos de la sección dañada y una foto amplia de toda la pared.', 'Dinos si sabes la marca del siding o si te sobraron tablas.', 'Lo igualamos lo más posible y te mostramos antes de empezar.']
    }
  };

  const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
  /* ---------- language ---------- */
  const EN = {};
  $$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  $$('[data-href-es]').forEach(a => a.dataset.hrefEn = a.getAttribute('href'));
  let lang = 'en';
  try { lang = localStorage.getItem('hhp_lang') || 'en'; } catch (_) {}   // English first, Spanish only when picked
  function applyLang(l) {
    lang = l; document.documentElement.lang = l;
    const d = l === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-href-es]').forEach(a => a.setAttribute('href', l === 'es' ? a.dataset.hrefEs : a.dataset.hrefEn));
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    renderTri(curTri);
    try { localStorage.setItem('hhp_lang', l); } catch (_) {}
  }
  $$('#lang button').forEach(btn => btn.addEventListener('click', () => {
    const next = btn.dataset.l; if (next === lang) return;
    if (document.startViewTransition && !reduce) document.startViewTransition(() => applyLang(next)); else applyLang(next);
  }));

  /* ---------- triage ---------- */
  let curTri = 'builder';
  function renderTri(k) {
    curTri = k;
    const tips = TRI[lang][k];
    $('#triBody').innerHTML = tips.map((t, i) => `<div class="tip"><span class="n">${i + 1}</span><p>${t}</p></div>`).join('') +
      `<a class="btn btn-gold" href="#estimate">${lang === 'es' ? 'Pedir cotización' : 'Get my quote'}</a> <a class="btn btn-ghost-d" href="#work">${lang === 'es' ? 'Ver trabajos' : 'See our work'}</a>`;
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
