(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Spanish text (English lives in the HTML) ---------- */
  const ES = {
    skip:'Ir al contenido', n_services:'Servicios', n_process:'Cómo trabajamos', n_work:'Trabajos', n_faq:'Preguntas', call:'Llamar', call_s:'Llamar', mb_q:'Cotización gratis',
    h_eyebrow:'Newmarket y York Region', h1a:'Ilumina tu casa.', h1b:'Bien', h1d:'hecho.',
    h_lead:'Luces permanentes y luces de Navidad instaladas limpias y seguras, además de jardinería, retiro de basura y contratista general. Cotizaciones gratis.',
    h_call:'Pedir cotización gratis', t_1:'Luces permanentes Govee', t_2:'Instalación y retiro de luces de Navidad', t_3:'Calidad en la que puedes confiar',
    c1:'Luces permanentes', c2:'Luces de Navidad', c3:'En el techo',
    tri_h:'¿Qué necesitas?', tri_p:'Elige una opción. Esto nos ayuda a cotizar rápido.',
    s_perm:'Luces permanentes', s_xmas:'Luces de Navidad', s_land:'Jardinería', s_junk:'Retiro de basura', s_inst:'Instalación', s_other:'Otra cosa',
    sv_k:'Lo que hacemos', sv_h:'Luces que hacen que tu casa resalte.',
    sv1_h:'Luces permanentes', sv1_p:'Luces permanentes Govee en la orilla del techo. Cualquier color, cualquier fiesta, controladas desde tu teléfono todo el año.',
    sv2_h:'Luces de Navidad', sv2_p:'Luces LED de calidad, diseños limpios en el techo y retiro cuando termina la temporada.',
    sv3_h:'Instalación limpia y segura', sv3_p:'Nosotros subimos la escalera y al techo. Tú solo eliges cómo se ve.',
    m1_h:'Jardinería', m1_p:'Limpieza del patio y trabajos afuera de tu casa.', m2_h:'Retiro de basura', m2_p:'Mándanos una foto de lo que hay que sacar y te cotizamos.', m3_h:'Contratista general', m3_p:'Cuéntanos del proyecto y lo revisamos.',
    pr_k:'Cómo trabajamos', pr_h:'Cinco pasos de una foto a una casa iluminada.',
    p1_h:'Manda una foto', p1_p:'Una foto del frente de tu casa y tu dirección.', p2_h:'Cotización gratis', p2_p:'Techos, colores y precio por escrito. Apruébala desde tu teléfono.',
    p3_h:'Elige el día', p3_p:'Agendamos la instalación y te recordamos un día antes.', p4_h:'Instalación', p4_p:'Líneas limpias en cada techo, probadas antes de irnos.',
    p5_h:'Disfrútala', p5_p:'Las luces permanentes se quedan todo el año. Las de Navidad se quitan cuando tú digas.',
    wk_k:'Trabajos', wk_h:'Casas reales que iluminamos.', g4:'Luces permanentes', g8:'Día de instalación',
    qt_b:'"Ahora es la más bonita de la calle."', qt_s:'Mensaje de un cliente después de la instalación, compartido en nuestro Instagram.',
    ph_t:'Instalación de luces permanentes', ph_1:'Cotización aprobada', ph_2:'Techo del frente listo', ph_3:'Techo del garaje: 70% listo', ph_4:'App y colores', ph_m:'El frente ya está iluminado. Las fotos están en tu página.',
    po_k:'Tu proyecto, en vivo', po_h:'Sabe exactamente cómo va tu instalación.',
    po_p:'Cada cliente recibe un enlace privado. Ve la cotización, el día de instalación, fotos, pagos y lo que sigue. Escríbele al equipo con un toque. Sin descargar apps, sin contraseña.',
    po_0:'Cada visita abre con lo nuevo desde la última vez', po_1:'Fotos del día de instalación', po_2:'Depósito y saldo en números claros', po_3:'Aprueba techos extra desde tu teléfono', po_4:'La fecha de retiro en un solo lugar', po_b:'Ver un proyecto de ejemplo',
    f_k:'Cotización gratis', f_h:'Cuéntanos de tu casa. Te mandamos una cotización clara.', f_1:'Cotizaciones gratis, sin presión', f_2:'Agrega una foto del frente de tu casa', f_3:'Una cotización por escrito que apruebas desde tu teléfono',
    f_urgent:'¿Prefieres hablar? Llámanos o escríbenos.', q_name:'Nombre completo', q_phone:'Teléfono', q_city:'Ciudad', q_what:'¿Qué necesitas?', q_msg:'Colores, techos, fechas, lo que debamos saber (opcional)', q_photos:'Agregar una foto de tu casa (opcional)',
    q_sms:'Acepto recibir mensajes de texto sobre mi solicitud. Pueden aplicar cargos. Responde STOP para cancelar.', q_send:'Pedir mi cotización gratis', q_fine:'Al enviar aceptas nuestra', privacy:'política de privacidad',
    ok_h:'Listo. Gracias.', ok_p:'Alguien de VZ Landscaping te contactará pronto.',
    ar_k:'Zona de servicio', ar_h:'Newmarket y York Region.', ex_h:'¿Trabajas con equipo o ayudantes?', ex_p:'El app también le da a cada encargado y ayudante su propia vista: solo ven los trabajos que les asignas, nunca tus precios.',
    q1:'¿Qué son las luces permanentes?', a1:'Luces montadas en la orilla del techo que se quedan todo el año. Cambias los colores desde tu teléfono para cualquier fiesta o para luz de todos los días.',
    q2:'¿Quitan las luces de Navidad?', a2:'Sí. Ofrecemos el retiro. Pídelo con tu cotización.',
    q3:'¿La cotización es gratis?', a3:'Sí. Mándanos una foto de tu casa y te damos un precio claro.',
    q4:'¿En qué zonas trabajan?', a4:'Estamos en Newmarket y trabajamos en York Region y pueblos cercanos como Aurora, Keswick, Innisfil y Stouffville.',
    q5:'¿Solo hacen luces?', a5:'No. También hacemos jardinería, retiro de basura y trabajos de contratista general. Dinos qué necesitas.',
    fn_h:'¿Listo para tener la casa más brillante de la calle?', ft_1:'Luces permanentes y de Navidad, jardinería y más. En Newmarket, Ontario.', ft_team:'Acceso del equipo', privacy2:'Privacidad', terms:'Términos'
  };
  const TRI = {
    en: {
      perm: ['Send a photo of the front of your home.', 'Tell us which rooflines you want lit: front, garage, sides.', 'Share any colours or holidays you have in mind.'],
      xmas: ['Send a photo of the front of your home.', 'Tell us the look: warm white, multicolour or a mix.', 'Let us know if you want takedown after the season.'],
      land: ['Send a few photos of the yard.', 'Tell us what you want done and by when.', 'Share your address so we can plan the visit.'],
      junk: ['Send a photo of what needs to go.', 'Tell us where it is: garage, basement or yard.', 'Share the day that works for pickup.']
    },
    es: {
      perm: ['Manda una foto del frente de tu casa.', 'Dinos qué partes del techo quieres iluminar: frente, garaje, lados.', 'Comparte los colores o fiestas que tienes en mente.'],
      xmas: ['Manda una foto del frente de tu casa.', 'Dinos el estilo: blanco cálido, multicolor o mezcla.', 'Avísanos si quieres el retiro al terminar la temporada.'],
      land: ['Manda unas fotos del patio.', 'Dinos qué quieres hacer y para cuándo.', 'Comparte tu dirección para planear la visita.'],
      junk: ['Manda una foto de lo que hay que sacar.', 'Dinos dónde está: garaje, sótano o patio.', 'Comparte el día que te sirve para recogerlo.']
    }
  };

  const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
  /* ---------- language ---------- */
  const EN = {};
  $$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  $$('[data-href-es]').forEach(a => a.dataset.hrefEn = a.getAttribute('href'));
  let lang = 'en';
  try { lang = localStorage.getItem('vzl_lang') || 'en'; } catch (_) {}
  { const q = new URLSearchParams(location.search).get('lang'); if (q === 'es' || q === 'en') lang = q; }   // English first, Spanish only when picked
  function applyLang(l) {
    lang = l; document.documentElement.lang = l;
    const d = l === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-href-es]').forEach(a => a.setAttribute('href', l === 'es' ? a.dataset.hrefEs : a.dataset.hrefEn));
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    renderTri(curTri);
    try { localStorage.setItem('vzl_lang', l); } catch (_) {}
  }
  $$('#lang button').forEach(btn => btn.addEventListener('click', () => {
    const next = btn.dataset.l; if (next === lang) return;
    if (document.startViewTransition && !reduce) document.startViewTransition(() => applyLang(next)); else applyLang(next);
  }));

  /* ---------- triage ---------- */
  let curTri = 'perm';
  function renderTri(k) {
    curTri = k;
    const tips = TRI[lang][k];
    $('#triBody').innerHTML = tips.map((t, i) => `<div class="tip"><span class="n">${i + 1}</span><p>${t}</p></div>`).join('') +
      `<a class="btn btn-gold" href="#quote">${lang === 'es' ? 'Pedir cotización gratis' : 'Get my free quote'}</a> <a class="btn btn-ghost-d" href="tel:+16475549553">(647) 554-9553</a>`;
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
