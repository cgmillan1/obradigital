(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Spanish text (English lives in the HTML) ---------- */
  const ES = {
    skip:'Ir al contenido', n_services:'Servicios', n_process:'Cómo trabajamos', n_work:'Trabajos', n_faq:'Preguntas', call:'Llamar ahora',
    h_eyebrow:'Área de Phoenix · Fuego · Agua · Tormenta', h1a:'Restauramos hogares.', h1b:'Construimos', h1d:'confianza.',
    h_lead:'Daños por fuego, agua y tormenta limpiados, y luego reconstruidos y remodelados por el mismo equipo. Cocinas, baños y acabados en toda el área de Phoenix.',
    h_call:'Llamar (520) 252-3963', h_free:'Estimado gratis', t_1:'Fuego · Agua · Tormenta · Remodelaciones', t_2:'Un solo equipo, de la limpieza a la reconstrucción', t_3:'Fotos y avances en cada trabajo',
    c1:'Remodelación de cocina', c2:'Pared de acento', c3:'Daño por agua',
    tri_h:'¿Qué pasó?', tri_p:'Elige una opción. Esto es lo que debes hacer ahora, antes de que lleguemos.',
    s_water:'Agua / fuga', s_fire:'Fuego / humo', s_storm:'Daño por tormenta', s_remodel:'Remodelación', s_water2:'Daño por agua', s_fire2:'Fuego y humo', s_storm2:'Tormenta', s_finish:'Acabados',
    sv_k:'Lo que hacemos', sv_h:'De la limpieza a la última mano de pintura.',
    sv1_h:'Fugas, tuberías e inundaciones', sv1_p:'Ponemos contención, secamos y reparamos el drywall, los pisos y los zócalos que se mojaron.',
    sv2_h:'Reparación por fuego y humo', sv2_p:'Limpieza, y luego techos, paredes, pintura y acabados para que el cuarto se sienta como hogar otra vez.',
    sv3_h:'Daños por tormenta', sv3_p:'Daños de viento y lluvia del monzón en techos, paredes y cielos rasos, secados y reparados.',
    sv4_h:'Remodelación de cocinas y baños', sv4_p:'Más espacio, mejor distribución, encimeras y regaderas nuevas. Con daño o sin daño, lo construimos.',
    sv5_h:'Paredes de acento y acabados', sv5_p:'Paredes decorativas, molduras, pintura y los detalles que terminan un cuarto.',
    sv6_h:'¿No sabes qué necesitas?', sv6_p:'Mándanos una foto. La revisamos y te decimos con honestidad qué necesita.', sv6_b:'Pedir un estimado gratis',
    pr_k:'Cómo trabajamos', pr_h:'Cinco pasos del daño a terminado.',
    p1_h:'Llamas y vamos', p1_p:'Cuéntanos qué pasó. Quedamos en una hora para verlo.',
    p2_h:'Revisamos y documentamos', p2_p:'Fotos y notas del daño, listas para tu reclamo de seguro.',
    p3_h:'Limpiamos y secamos', p3_p:'Contención, retiro de material dañado y secado, para que el daño no siga.',
    p4_h:'Reconstruimos', p4_p:'Drywall, pintura, pisos, gabinetes. El mismo equipo lo deja como nuevo.',
    p5_h:'Revisión final', p5_p:'Lo revisamos contigo y arreglamos lo pendiente antes de darlo por terminado.',
    wk_k:'Nuestro trabajo', wk_h:'Trabajos reales de nuestro equipo.', g1:'Baño en reconstrucción', g2:'Estructura de garaje', g3:'Patio con piedra', g4:'El bulldog de verdad',
    ph_t:'Cocina con daño por agua', ph_1:'Fuga detenida y secado', ph_2:'Fotos enviadas para el reclamo', ph_3:'Drywall y pintura: en proceso', ph_4:'Revisión final', ph_m:'El drywall ya está puesto. La pintura empieza el jueves. Las fotos están en tu página.',
    po_k:'Tu trabajo, en vivo', po_h:'Sabe exactamente cómo va tu reparación.',
    po_p:'Cada cliente recibe un enlace privado. Ve el avance, las fotos del equipo, los pagos y lo que sigue. Escríbenos con un toque. Sin descargar apps, sin contraseña.',
    po_1:'Fotos y avances del equipo', po_2:'Pagos y saldo en números claros', po_3:'Aprueba cambios desde tu celular', po_4:'English y español', po_b:'Ver una página de ejemplo',
    f_k:'Estimado gratis', f_h:'Cuéntanos qué pasó. Te llamamos.', f_1:'Sin compromiso', f_2:'Manda fotos para verlo antes de ir', f_3:'Un estimado por escrito que apruebas desde tu celular',
    f_urgent:'¿Sigue saliendo agua? No esperes un formulario.', q_name:'Nombre completo', q_phone:'Teléfono', q_city:'Ciudad', q_what:'¿Con qué necesitas ayuda?', q_msg:'¿Qué pasó? (opcional)', q_photos:'Agregar fotos (opcional)',
    q_sms:'Acepto recibir mensajes de texto sobre mi solicitud. Pueden aplicar cargos por mensajes y datos. Responde STOP para cancelar.', q_send:'Pedir mi estimado gratis', q_fine:'Al enviar aceptas nuestra', privacy:'política de privacidad',
    ok_h:'Listo. Gracias.', ok_p:'Alguien de Bulldog Restoration te llamará pronto. Si sigue saliendo agua, llámanos ya.',
    ar_k:'Zona de servicio', ar_h:'En toda el área de Phoenix.', hr_c:'Llama o manda texto',
    ex_h:'¿Trabajas con equipos o subcontratistas?', ex_p:'La app del equipo también le da a cada encargado y subcontratista su propia vista: solo ven los trabajos que les asignas, nunca tus precios.',
    q1:'¿Hacen la limpieza y la reconstrucción?', a1:'Sí. Atendemos daños por fuego, agua y tormenta y luego lo reconstruimos, así tratas con una sola compañía de principio a fin.',
    q2:'¿Me ayudan con el reclamo del seguro?', a2:'Documentamos el daño con fotos y notas para tu reclamo y podemos hablar con tu ajustador. Pregúntanos por tu caso cuando llames.',
    q3:'¿Qué hago primero si hay daño por agua?', a3:'Si es seguro: cierra el agua, apaga la luz en los cuartos mojados, mueve lo de valor y toma fotos. Luego llámanos. El moho puede empezar en 24 a 48 horas, así que la rapidez importa.',
    q4:'¿Hacen remodelaciones sin que haya daño?', a4:'Sí. Cocinas, baños, paredes de acento, garajes y acabados, desde la primera idea hasta la revisión final.',
    q5:'¿Dónde trabajan?', a5:'En toda el área de Phoenix. Si no sabes si llegamos a tu zona, llámanos o mándanos un mensaje.',
    fn_h:'¿Daños en casa? Llama al Bulldog.', ft_1:'Restauración por fuego, agua y tormenta, y remodelaciones en el área de Phoenix.', ft_team:'Acceso del equipo', privacy2:'Privacidad', terms:'Términos'
  };
  const TRI = {
    en: {
      water: ['If it is safe, shut off the main water valve.', 'Turn off power to wet rooms and move valuables up high.', 'Take photos of everything before you clean. Then call us.'],
      fire: ['Only go back in when the fire department says it is safe.', 'Do not wipe soot: it smears and sets in. Leave it for us.', 'Take photos and call your insurance, then call us.'],
      storm: ['Stay away from downed power lines and sagging ceilings.', 'If it is safe, cover open spots with a tarp and catch drips.', 'Take photos of the roof, ceilings and windows. Then call us.'],
      remodel: ['Take photos of the room as it is today.', 'Write down what bothers you and what you want: storage, layout, finishes.', 'Tell us your budget range and when you want it done.']
    },
    es: {
      water: ['Si es seguro, cierra la llave principal del agua.', 'Apaga la luz en los cuartos mojados y sube lo de valor.', 'Toma fotos de todo antes de limpiar. Luego llámanos.'],
      fire: ['Entra solo cuando los bomberos digan que es seguro.', 'No limpies el hollín: se embarra y se pega. Déjalo para nosotros.', 'Toma fotos y llama a tu seguro, luego llámanos.'],
      storm: ['Aléjate de cables caídos y techos que se estén bajando.', 'Si es seguro, cubre las aberturas con una lona y junta las goteras.', 'Toma fotos del techo, cielos rasos y ventanas. Luego llámanos.'],
      remodel: ['Toma fotos del cuarto como está hoy.', 'Anota lo que no te gusta y lo que quieres: espacio, distribución, acabados.', 'Dinos tu presupuesto aproximado y para cuándo lo quieres.']
    }
  };

  const GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
  /* ---------- language ---------- */
  const EN = {};
  $$('[data-i18n]').forEach(el => { EN[el.dataset.i18n] = el.textContent; });
  $$('[data-href-es]').forEach(a => a.dataset.hrefEn = a.getAttribute('href'));
  let lang = 'en';
  try { lang = localStorage.getItem('bulldog_lang') || 'en'; } catch (_) {}   // English first, Spanish only when picked
  function applyLang(l) {
    lang = l; document.documentElement.lang = l;
    const d = l === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(el => { const v = d[el.dataset.i18n]; if (v != null) el.textContent = v; });
    $$('[data-href-es]').forEach(a => a.setAttribute('href', l === 'es' ? a.dataset.hrefEs : a.dataset.hrefEn));
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
    renderTri(curTri);
    try { localStorage.setItem('bulldog_lang', l); } catch (_) {}
  }
  $$('#lang button').forEach(btn => btn.addEventListener('click', () => {
    const next = btn.dataset.l; if (next === lang) return;
    if (document.startViewTransition && !reduce) document.startViewTransition(() => applyLang(next)); else applyLang(next);
  }));

  /* ---------- triage ---------- */
  let curTri = 'water';
  function renderTri(k) {
    curTri = k;
    const tips = TRI[lang][k];
    $('#triBody').innerHTML = tips.map((t, i) => `<div class="tip"><span class="n">${i + 1}</span><p>${t}</p></div>`).join('') +
      `<a class="btn btn-gold" href="tel:+15202523963">${lang === 'es' ? 'Llamar (520) 252-3963' : 'Call (520) 252-3963'}</a> <a class="btn btn-ghost-d" href="#quote">${lang === 'es' ? 'Estimado gratis' : 'Free estimate'}</a>`;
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
