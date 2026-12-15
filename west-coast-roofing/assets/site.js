(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Spanish text (English lives in the HTML) ---------- */
  const ES = {
    skip:'Ir al contenido', n_services:'Servicios', n_process:'Cómo trabajamos', n_work:'Trabajos', n_faq:'Preguntas', call:'Llámanos',
    h_eyebrow:'West Jordan · Valle de Salt Lake', h1a:'Techos planos y de metal.', h1b:'Hechos para', h1d:'el clima de Utah.',
    h_lead:'Techos comerciales TPO y de metal, aislamiento y reparaciones, desde la primera placa sobre la cubierta hasta la última costura. Un solo equipo local de principio a fin.',
    h_call:'Llama al (801) 554-2048', h_free:'Estimado gratis', t_1:'Comercial y residencial', t_2:'TPO, metal y reparaciones', t_3:'Fotos de cada trabajo, enviadas a ti',
    tri_h:'¿Qué necesita tu techo?', tri_p:'Elige una opción. Esto nos ayuda a darte un número rápido y honesto.',
    s_leak:'Gotera o daño', s_flat:'Techo plano comercial', s_metal:'Techo de metal', s_new:'Techo nuevo o reemplazo',
    sv_k:'Lo que hacemos', sv_h:'Desde las placas de aislamiento hasta la última costura.',
    s_tpo:'TPO', s_metal2:'Metal', s_ins:'Aislamiento', s_rep:'Reparaciones', s_big:'Obras grandes',
    sv1_h:'Techos planos comerciales', sv1_p:'Membrana TPO blanca sobre aislamiento nuevo, fijada y soldada costura por costura. Edificios más frescos y menos goteras.',
    sv2_h:'Techos de metal', sv2_p:'Sistemas de junta alzada y cubierta metálica para bodegas, talleres y casas. Hechos para la nieve de Utah.',
    sv3_h:'Aislamiento y sistemas de techo', sv3_p:'Barrera de vapor, placas de aislamiento y cover board bien instalados, para que el techo de arriba dure.',
    sv4_h:'Goteras y reparaciones', sv4_p:'Tragaluces, tapajuntas, costuras y penetraciones. Encontramos la gotera, la arreglamos y te mandamos fotos.',
    sv5_h:'Construcción nueva', sv5_p:'Trabajamos con contratistas generales en edificios nuevos: entrega de material, grúa y un equipo del tamaño del trabajo.',
    sv6_h:'¿No sabes qué necesitas?', sv6_p:'Mándanos una foto del techo. La revisamos y te decimos con honestidad si es reparación o techo nuevo.', sv6_b:'Pide un estimado gratis',
    pr_k:'Cómo trabajamos', pr_h:'Cinco pasos, sin sorpresas.',
    p1_h:'Llamas o mandas fotos', p1_p:'Cuéntanos del edificio y del techo. Las fotos nos ayudan a contestar más rápido.',
    p2_h:'Inspeccionamos el techo', p2_p:'Lo caminamos, lo medimos y documentamos lo que encontramos con fotos.',
    p3_h:'Estimado claro y por escrito', p3_p:'Materiales, alcance y tiempos en palabras simples. Lo apruebas desde tu celular.',
    p4_h:'Instalación paso a paso', p4_p:'Retiro, cubierta, aislamiento, membrana o paneles. Ves cada paso en tu página del trabajo.',
    p5_h:'Revisión final y garantía', p5_p:'Revisamos el techo terminado contigo, limpiamos y te entregamos las fotos y la garantía.',
    wk_k:'Nuestro trabajo', wk_h:'Techos reales de nuestro equipo.', g1:'Barrera de vapor al atardecer', g3:'Cubierta metálica', g4:'Soldando costuras', g5:'Techo terminado', g6:'Material en el techo, West Jordan',
    ph_t:'Techo TPO de bodega', ph_1:'Retiro y revisión de cubierta', ph_2:'Aislamiento instalado', ph_3:'Membrana TPO: 70% soldada', ph_4:'Revisión final', ph_m:'La sección norte ya está soldada. Las fotos ya están arriba. Mañana tapajuntas.',
    po_k:'Tu trabajo, en vivo', po_h:'Sabe exactamente cómo va tu techo.',
    po_p:'Cada cliente recibe un enlace privado. Ve el avance, fotos desde el techo, pagos y lo que sigue. Escríbele al equipo con un toque. Sin descargar apps, sin contraseña.',
    po_1:'Fotos y avances diarios desde el techo', po_2:'Pagos y saldo en números claros', po_3:'Aprueba cambios desde tu celular', po_4:'English y español', po_b:'Ver una página de ejemplo',
    tm_k:'El equipo', tm_h:'Un equipo local de West Jordan, en el techo todos los días.',
    f_k:'Estimado gratis', f_h:'Cuéntanos de tu techo. Te llamamos el mismo día.', f_1:'Sin compromiso', f_2:'Fotos de lo que encontramos', f_3:'Un estimado por escrito que apruebas desde tu celular',
    f_urgent:'¿Gotera ahora mismo? Llámanos ya.', q_name:'Nombre completo', q_phone:'Teléfono', q_city:'Ciudad', q_what:'¿Qué necesitas?', q_msg:'Cuéntanos del techo (opcional)', q_photos:'Agregar fotos del techo (opcional)',
    q_sms:'Acepto recibir mensajes de texto sobre mi solicitud. Pueden aplicar cargos por mensajes y datos. Responde STOP para cancelar.', q_send:'Pedir mi estimado gratis', q_fine:'Al enviar aceptas nuestra', privacy:'política de privacidad',
    ok_h:'Listo. Gracias.', ok_p:'Alguien de West Coast Roofing te llamará hoy.',
    ar_k:'Zona de servicio', ar_h:'Valle de Salt Lake y Utah County, desde West Jordan.', hr_h:'Llama o manda texto',
    ex_h:'¿Tienes equipo o subcontratistas?', ex_p:'La app del equipo también le da a cada encargado y subcontratista su propia vista: solo ven los trabajos que les asignas, nunca tus precios.',
    q1:'¿Hacen techos comerciales y residenciales?', a1:'Sí. La mayor parte de nuestro trabajo son techos planos y de metal comerciales, y también reparamos y cambiamos techos de casas.',
    q2:'¿Qué es un techo TPO?', a2:'TPO es una membrana blanca de una capa para techos planos. Refleja el sol, mantiene el edificio más fresco y las costuras se sueldan con calor para que no entre agua.',
    q3:'¿Reparar o cambiar?', a3:'Si la gotera es local y el resto del techo está bien, casi siempre basta con reparar. Te mostramos fotos de lo que encontramos para que tú decidas.',
    q4:'¿Cuánto tarda un techo?', a4:'Depende del tamaño y del sistema. Recibes los tiempos con el estimado y puedes seguir cada paso en tu página del trabajo.',
    q5:'¿Cuánto cuesta?', a5:'Depende del tamaño, del sistema y del estado de la cubierta. El estimado es gratis y por escrito antes de empezar.',
    q6:'¿Hablan español?', a6:'Nuestra página, tu página del trabajo y las actualizaciones funcionan en inglés y en español.',
    fn_h:'¿Gotera o techo viejo? Llámanos.', ft_1:'Techos comerciales y residenciales en West Jordan y el Valle de Salt Lake.', ft_team:'Acceso del equipo', privacy2:'Privacidad', terms:'Términos'
  };
  const TRI = {
    en: {
      leak: ['If water is coming in, put a bucket under it and move what you can out of the way.', 'Take photos of the ceiling stain and, if it is safe, of the roof above it.', 'Do not go up on a wet or icy roof. Call us and we check it.'],
      flat: ['Tell us the approximate size of the roof and what is on it now (TPO, tar, gravel).', 'Note any ponding water, soft spots or open seams you have seen.', 'If you have drawings or the building address, send them with your request.'],
      metal: ['Tell us if it is a new building or a re-roof over an existing roof.', 'Note leaks at screws, seams or skylights, with photos if you can.', 'Send the building size and the panel type if you know it.'],
      new: ['Tell us the age of the current roof and any leaks you have had.', 'Send a few photos from the ground: all sides of the building.', 'We give you options by system and price, in writing.']
    },
    es: {
      leak: ['Si está entrando agua, pon una cubeta debajo y quita lo que puedas del camino.', 'Toma fotos de la mancha en el techo y, si es seguro, del techo encima.', 'No subas a un techo mojado o con hielo. Llámanos y lo revisamos.'],
      flat: ['Dinos el tamaño aproximado del techo y qué tiene ahora (TPO, brea, grava).', 'Anota si has visto agua estancada, partes blandas o costuras abiertas.', 'Si tienes planos o la dirección del edificio, mándalos con tu solicitud.'],
      metal: ['Dinos si es un edificio nuevo o un techo encima de otro existente.', 'Anota goteras en tornillos, juntas o tragaluces, con fotos si puedes.', 'Manda el tamaño del edificio y el tipo de panel si lo sabes.'],
      new: ['Dinos la edad del techo actual y las goteras que has tenido.', 'Manda unas fotos desde el suelo: todos los lados del edificio.', 'Te damos opciones por sistema y precio, por escrito.']
    }
  };

  const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
  /* ---------- language ---------- */
  const EN = {};
  $$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  $$('[data-href-es]').forEach(a => a.dataset.hrefEn = a.getAttribute('href'));
  let lang = 'en';
  try { lang = localStorage.getItem('wcr_lang') || (navigator.language || '').startsWith('es') && 'es' || 'en'; } catch (_) {}
  function applyLang(l) {
    lang = l; document.documentElement.lang = l;
    const d = l === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-href-es]').forEach(a => a.setAttribute('href', l === 'es' ? a.dataset.hrefEs : a.dataset.hrefEn));
    $('#lang').innerHTML = GLOBE + '<span>' + (l === 'es' ? 'English' : 'Español') + '</span>'; $('#lang').setAttribute('aria-label', l === 'es' ? 'Switch to English' : 'Cambiar a español');
    renderTri(curTri);
    try { localStorage.setItem('wcr_lang', l); } catch (_) {}
  }
  $('#lang').addEventListener('click', () => {
    const next = lang === 'es' ? 'en' : 'es';
    if (document.startViewTransition && !reduce) document.startViewTransition(() => applyLang(next)); else applyLang(next);
  });

  /* ---------- triage ---------- */
  let curTri = 'leak';
  function renderTri(k) {
    curTri = k;
    const tips = TRI[lang][k];
    $('#triBody').innerHTML = tips.map((t, i) => `<div class="tip"><span class="n">${i + 1}</span><p>${t}</p></div>`).join('') +
      `<a class="btn btn-gold" href="#estimate">${lang === 'es' ? 'Pedir estimado' : 'Get my estimate'}</a> <a class="btn btn-ghost-d" href="tel:+18015542048">${lang === 'es' ? 'Llamar' : 'Call'}</a>`;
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
