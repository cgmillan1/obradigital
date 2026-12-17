(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Spanish (English lives in the HTML) ---------- */
  const ES = {
    skip:'Ir al contenido', n_plans:'Planes', n_comm:'Apartamentos y comunidades', n_app:'App Mi Fastel', n_status:'Estado de la red', n_help:'Ayuda', n_login:'Mi Fastel',
    h_eye:'Fibra local desde Draper, Utah', h1a:'Tu hogar.', h1b:'Siempre conectado.',
    h_lead:'Internet de fibra para casas, apartamentos y comunidades enteras. La misma velocidad de subida y bajada, sin límite de datos y un equipo local que contesta el teléfono.',
    c_lbl:'¿Hay Fastel Fiber en tu dirección?', c_ph:'Dirección', c_unit:'Apto / Unidad', c_btn:'Revisar dirección', c_small:'Toma 5 segundos. Sin cuenta y sin revisión de crédito.',
    b1:'Misma subida y bajada', b2:'Sin límite de datos', b3:'Sin contrato anual', b4:'Router Wi-Fi incluido',
    s1b:'Velocidad de gigas', s1:'Fibra hasta tu casa', s2b:'Confiable', s2:'Hecho para streaming y trabajo', s3b:'Local', s3:'Equipo en Draper', s4b:'Personas reales', s4:'Llámanos cuando quieras',
    p_eye:'Planes simples', p_h:'Un precio. Sin sorpresas.', p_p:'Todos los planes son de fibra con la misma velocidad de subida y bajada, datos ilimitados y router Wi-Fi incluido. El precio que ves es el que pagas.',
    t_house:'Casa o townhome', t_apt:'Apartamento o condo', p_demo:'Demo: velocidades y precios de ejemplo. Fastel pone sus planes reales en el admin y se actualizan aquí.',
    q_eye:'¿No sabes cuál necesitas?', q_h:'Encuentra tu velocidad en 3 toques.', q1:'¿Cuántas personas viven contigo?', q2:'¿Qué hacen en internet?', u1:'Streaming en 4K', u2:'Trabajo o escuela desde casa', u3:'Juegos en línea', u4:'Subir archivos o video', u5:'Casa inteligente y cámaras', q3:'¿Cuántos aparatos se conectan?', d1:'Menos de 10', q_rec:'Te recomendamos', q_go:'Revisar mi dirección',
    f_eye:'Por qué fibra', f_h:'La fibra no es cable. Esta es la diferencia.', f_p:'El cable y el 5G comparten la velocidad con todo el vecindario y te dan solo una parte para subir. La fibra lleva luz directo a tu casa.',
    f_cab:'Cable', f_5g:'5G en casa', f_r1:'Velocidad de subida', f_r1a:'Igual que la de bajada', f_r1b:'Cerca de 1/10 de la bajada', f_r1c:'Depende de la torre', f_r2:'Se pone lento en la noche', f_no:'No', f_often:'Seguido', f_often2:'Seguido', f_r3:'Retraso en juegos (latencia)', f_r3a:'Muy bajo', f_r3b:'Medio', f_r3c:'Alto', f_r4:'Límite de datos', f_none:'Ninguno', f_r4b:'Algunos planes', f_r4c:'Te pueden bajar la velocidad', f_r5:'Cuando llamas', f_r5a:'Equipo local en Draper', f_r5b:'Centro de llamadas nacional', f_r5c:'Centro de llamadas nacional',
    w_eye:'Cómo conectarte', w_h:'En línea en días, no semanas.', w_p:'Pide desde tu teléfono en menos de dos minutos. Tú eliges la hora de instalación y te avisamos por mensaje cuando el técnico va en camino.',
    w1:'Revisa tu dirección', w1p:'Ve al momento si hay fibra en tu casa o edificio.', w2:'Elige tu plan', w2p:'Precio claro, sin contrato ni cargos escondidos. Lee la etiqueta Broadband Facts de cada plan.', w3:'Elige tu hora de instalación', w3p:'Reserva una ventana de 2 horas que te funcione. En apartamentos con Fastel muchas veces es el mismo día.', w4:'Conéctate', w4p:'Tu nombre y contraseña de Wi-Fi aparecen en la app Mi Fastel en cuanto quedas conectado.', w_btn:'Empezar mi pedido',
    g_eye:'Hecho para lo que haces', g_h:'Juega, mira y trabaja al mismo tiempo.', g_p:'Con la misma velocidad de subida y bajada, las videollamadas se ven claras mientras alguien sube archivos, y los juegos y películas 4K corren en todas las pantallas.', g1:'Poco retraso en juegos en línea', g2:'Wi-Fi en toda la casa con el router que incluimos', g3:'TV con nuestra alianza con DIRECTV', g_tv:'Agregar TV con DIRECTV',
    m_eye:'Apartamentos y comunidades', m_h:'Fibra como amenidad para toda la propiedad.', m_t1:'Vivo en un edificio con Fastel', m_t2:'Administro una propiedad',
    m_res:'Si tu edificio tiene Fastel, tu internet ya puede estar activo en tu unidad. Actívalo en la app, recibe tu contraseña de Wi-Fi y listo, muchas veces el mismo día que te mudas.',
    m_r1:'Listo para mudarte', m_r1p:'Tu unidad ya tiene fibra antes de que llegues. En la mayoría de edificios no hace falta técnico.', m_r2:'Tu propia red privada', m_r2p:'Tu Wi-Fi es tuyo, aunque haya Wi-Fi en toda la propiedad. Tus vecinos no ven tus aparatos.', m_r3:'Te mudas', m_r3p:'Pasa tu servicio a tu nueva dirección desde la app en un minuto.', m_act:'Activar en mi edificio',
    m_pm:'Un internet rápido y confiable es de lo primero que buscan los inquilinos. Diseñamos, construimos y damos soporte a la red de fibra, y atendemos las llamadas de los residentes para que tu oficina no tenga que hacerlo.',
    m_p1:'Una sola factura', m_p1p:'Acuerdo por mayoreo para toda la propiedad, o cada residente nos paga directo.', m_p2:'Nosotros atendemos', m_p2p:'Los residentes llaman a nuestro equipo local, no a tu oficina.', m_p3:'Panel de la propiedad', m_p3p:'Ve el tiempo en línea, unidades activas y reportes abiertos de tu edificio.', m_p4:'Construcciones nuevas y existentes', m_p4p:'Desde los planos hasta el día de mudanza, o mejorando una comunidad existente.',
    m_fh:'Pide una propuesta para tu propiedad', ph_name:'Tu nombre', ph_phone:'Teléfono', ph_email:'Correo', ph_prop:'Nombre de la propiedad y ciudad', ph_units:'Número de unidades', st1:'Propiedad existente', st2:'Construcción nueva', st3:'HOA o vecindario', m_send:'Pedir propuesta', m_ok:'Gracias. Un especialista de comunidades de Fastel te llamará en un día hábil.',
    a_on:'Estás en línea', a_last:'Prueba de velocidad hace 2 min', a_c1:'Factura vence 5 de enero', a_c1s:'Pago automático activo', a_c2s:'14 aparatos conectados', a_share:'Compartir', a_c3:'Tableta de los niños', a_c3s:'En pausa hasta las 7:00 am', a_paused:'En pausa', a_c4:'Tu zona', a_c4s:'Sin fallas cerca de ti',
    a_eye:'App Mi Fastel', a_h:'Tu internet, en tu bolsillo.', a_p:'Todo lo que la gente llama a preguntar, resuelto con un toque. Funciona en cualquier teléfono, sin descargar nada.',
    a_f1:'Pagar y pago automático', a_f1p:'Ve tu factura, paga en segundos y recibe tu recibo.', a_f2:'Wi-Fi y aparatos', a_f2p:'Comparte la contraseña, pausa un aparato, Wi-Fi para visitas.', a_f3:'Arréglalo tú mismo', a_f3p:'Prueba de velocidad, reinicia tu router, ayuda paso a paso.', a_f4:'Fallas con horarios reales', a_f4p:'Si algo falla cerca de ti, lo ves y sabes cuándo vuelve.', a_btn:'Abrir la app de demo',
    ns_h:'Todas las redes de Fastel funcionan normal', ns_p:'Revisado hace un momento. Reporta un problema desde la app o llámanos cuando quieras.',
    r_eye:'Internet real. Servicio real. Personas reales.', r_h:'Lo que dicen nuestros clientes.', r_ph:'Tus reseñas de Google aparecen aquí solas, con el nombre del cliente y la fecha.', r_tag:'Conectado a Google', r_ph2:'Después de cada instalación, la app le pide una reseña a los clientes contentos con un toque.', r_tag2:'Pedir reseñas', r_ph3:'Las respuestas de clientes molestos le llegan primero a tu equipo, para arreglarlo antes de que sea una mala reseña.', r_tag3:'Comentarios privados',
    q_eye2:'Ayuda', fq_h:'Preguntas antes de cambiarte', fq1:'¿Hay contrato o límite de datos?', fq1a:'No hay contrato anual ni límite de datos. Usa todo lo que quieras y cancela cuando quieras.', fq2:'¿Cuánto tarda la instalación?', fq2a:'La mayoría de las casas quedan conectadas en 2 a 4 horas el día de la instalación. En apartamentos con Fastel la fibra muchas veces ya está en tu unidad y solo la activas.', fq3:'¿Necesito mi propio router?', fq3a:'No. Todos los planes incluyen un router Wi-Fi. Puedes usar el tuyo si prefieres.', fq4:'¿Qué pasa si se cae mi internet?', fq4a:'Abre la app Mi Fastel. Si hay una falla cerca de ti, la verás con la hora estimada de arreglo. Si no, la app te guía en una revisión rápida y puede agendar un técnico. O llama a nuestro equipo local cuando quieras.', fq5:'Me mudo. ¿Puedo llevarme Fastel?', fq5a:'Sí, si hay Fastel en tu nueva dirección. Empieza el cambio en la app y elige la fecha para tu nuevo hogar.', fq6:'¿Dónde leo todos los detalles del plan?', fq6a:'Cada plan tiene una etiqueta Broadband Facts con el precio, cargos y velocidades típicas, como pide la FCC. Toca "Broadband Facts" debajo de cualquier plan.',
    ct_h:'¡Contáctanos hoy!', ct_p:'Llámanos cuando quieras. Estamos para ayudarte.', ct_local:'LOCAL', ct_toll:'SIN COSTO', ct_off:'OFICINA',
    ft_p:'Internet de fibra para casas, apartamentos y comunidades en Utah.', ft_c:'Clientes', ft_tv:'Contratar TV', ft_l:'Legal', ft_bf:'Broadband Facts', ft_nm:'Manejo de la red', ft_pr:'Aviso de privacidad', ft_ac:'Accesibilidad',
    ft_x:'Demo preparada por Obra Digital. Incluye la app del equipo de Fastel (admin.html) y la app del cliente. Los técnicos de instalación y agentes de soporte pueden tener su propia vista: solo ven los trabajos y reportes que les asignas, nunca tu facturación.',
    mb_call:'Llamar', mb_check:'Revisar dirección'
  };
  const EN = {};
  $$('[data-i18n]').forEach(e => { EN[e.dataset.i18n] = e.innerHTML; });
  $$('[data-i18n-ph]').forEach(e => { EN[e.dataset.i18nPh] = e.placeholder; });

  let lang = 'en';
  try { const q = new URLSearchParams(location.search).get('lang'); lang = q || localStorage.getItem('fastel_lang') || 'en'; } catch (_) {}
  const T = (en, es) => lang === 'es' ? es : en;
  function applyLang(l) {
    lang = l === 'es' ? 'es' : 'en'; document.documentElement.lang = lang;
    const D = lang === 'es' ? ES : EN;
    $$('[data-i18n]').forEach(e => { const v = D[e.dataset.i18n] ?? EN[e.dataset.i18n]; if (v != null) e.innerHTML = v; });
    $$('[data-i18n-ph]').forEach(e => { const v = D[e.dataset.i18nPh] ?? EN[e.dataset.i18nPh]; if (v != null) e.placeholder = v; });
    $$('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
    $$('a[href^="app/"]').forEach(a => { const u = new URL(a.getAttribute('href'), location.href); u.searchParams.set('lang', lang); a.setAttribute('href', 'app/' + u.pathname.split('/app/')[1] + u.search); });
    renderPlans(); quiz();
    try { localStorage.setItem('fastel_lang', lang); } catch (_) {}
  }
  $$('#lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.l)));

  /* ---------- plans (sample data, editable from admin) ---------- */
  const PLANS = [
    { id: 'p500', spd: 500, price: { house: 55, apt: 45 }, en: ['Great for 1 to 3 people', 'Streaming, school and video calls', 'Wi-Fi router included'], es: ['Ideal para 1 a 3 personas', 'Streaming, escuela y videollamadas', 'Router Wi-Fi incluido'] },
    { id: 'gig', spd: 1000, pop: 1, price: { house: 70, apt: 60 }, en: ['Best for busy homes and gamers', 'Work from home and 4K on every TV', 'Wi-Fi 7 router included', 'Price locked for 2 years'], es: ['Lo mejor para casas ocupadas y gamers', 'Trabajo en casa y 4K en todas las teles', 'Router Wi-Fi 7 incluido', 'Precio fijo por 2 años'] },
    { id: 'g2', spd: 2000, price: { house: 95, apt: 85 }, en: ['For creators and smart homes', 'Upload huge files in seconds', 'Wi-Fi 7 router plus a mesh point', 'Priority support line'], es: ['Para creadores y casas inteligentes', 'Sube archivos enormes en segundos', 'Router Wi-Fi 7 más un punto mesh', 'Línea de soporte prioritaria'] }
  ];
  try { const ov = JSON.parse(localStorage.getItem('fastel-demo-plans') || 'null'); if (ov) PLANS.forEach(p => { const o = ov.find(x => x.id === p.id); if (o) { p.price = { house: o.house, apt: o.apt }; p.pop = o.pop; p.off = !o.on; } }); } catch (_) {}
  let home = 'house';
  const fmtSpd = s => s >= 1000 ? (s / 1000) + ' <small>Gig</small>' : s + ' <small>Mbps</small>';
  function renderPlans() {
    const g = $('#plansGrid'); if (!g) return;
    g.innerHTML = PLANS.filter(p => !p.off).map(p => `<article class="plan${p.pop ? ' pop' : ''}">${p.pop ? `<span class="tag">${T('Most popular', 'El más popular')}</span>` : ''}
      <div class="spd">${fmtSpd(p.spd)}</div><div class="sym">↑↓ ${T('Same speed up and down', 'Misma velocidad de subida y bajada')}</div>
      <div class="price">$${p.price[home]}<small>/${T('mo', 'mes')}</small></div><div class="note">${T('No contract. No data caps. Taxes included.', 'Sin contrato. Sin límite de datos. Impuestos incluidos.')}</div>
      <ul>${p[lang].map(x => `<li><svg class="ic"><use href="#chk"/></svg><span>${x}</span></li>`).join('')}</ul>
      <button class="btn ${p.pop ? 'btn-o' : 'btn-n'}" type="button" data-order="${p.id}">${T('Choose this plan', 'Elegir este plan')}</button>
      <button class="facts" type="button" data-bf="${p.id}">Broadband Facts</button></article>`).join('');
  }
  $$('.toggle button').forEach(b => b.addEventListener('click', () => { home = b.dataset.home; $$('.toggle button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderPlans(); }));

  /* ---------- modal ---------- */
  const modal = $('#modal'), mbody = $('#mbody');
  const open = html => { mbody.innerHTML = html; modal.classList.add('on'); $('.mx', modal).focus(); };
  const close = () => modal.classList.remove('on');
  $('.mx', modal).addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  function facts(id) {
    const p = PLANS.find(x => x.id === id) || PLANS[1];
    const typ = Math.round(p.spd * 0.94);
    open(`<div class="bf"><h3>Broadband Facts</h3><div class="r thick"><b>Fastel Fiber</b></div>
      <div class="r"><span>${T('Fixed Broadband Consumer Disclosure', 'Aviso al consumidor de banda ancha fija')}</span></div>
      <div class="r thick"><b>${fmtSpd(p.spd).replace(/<[^>]+>/g, '')} ${T('Fiber Internet', 'Internet de fibra')}</b></div>
      <div class="r"><b>${T('Monthly price', 'Precio mensual')}</b><b>$${p.price[home]}.00</b></div>
      <div class="r ind"><span>${T('This monthly price is not an introductory rate.', 'Este precio mensual no es de introducción.')}</span></div>
      <div class="r ind"><span>${T('This monthly price does not require a contract.', 'Este precio mensual no requiere contrato.')}</span></div>
      <div class="r thick"><b>${T('One-time fees', 'Cargos únicos')}</b><span></span></div>
      <div class="r ind"><span>${T('Installation', 'Instalación')}</span><span>$0.00</span></div>
      <div class="r ind"><span>${T('Early termination fee', 'Cargo por cancelar antes')}</span><span>$0.00</span></div>
      <div class="r thick"><b>${T('Typical speed', 'Velocidad típica')}</b><span></span></div>
      <div class="r ind"><span>${T('Download', 'Bajada')}</span><span>${typ} Mbps</span></div>
      <div class="r ind"><span>${T('Upload', 'Subida')}</span><span>${typ} Mbps</span></div>
      <div class="r ind"><span>${T('Typical latency', 'Latencia típica')}</span><span>4 ms</span></div>
      <div class="r thick"><b>${T('Data included', 'Datos incluidos')}</b><span>${T('Unlimited', 'Ilimitados')}</span></div>
      <div class="r"><span>${T('Customer support', 'Atención al cliente')}</span><span>801-322-3278</span></div>
      <div class="r"><span>${T('Unique plan identifier', 'Identificador único del plan')}</span><span>F00${PLANS.indexOf(p) + 1}FASTEL${p.spd}</span></div></div>
      <p style="font-size:13px;color:var(--gray);margin-top:12px">${T('Demo label with sample numbers. Fastel fills the real values once in the admin and every plan gets its label and link, as the FCC rules ask (updated September 2026).', 'Etiqueta de demo con números de ejemplo. Fastel llena los valores reales una vez en el admin y cada plan tiene su etiqueta y su enlace, como piden las reglas de la FCC (actualizadas en septiembre de 2026).')}</p>`);
  }

  /* ---------- order flow ---------- */
  function order(id) {
    const p = PLANS.find(x => x.id === id) || PLANS[1];
    const days = [...Array(6)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; }).filter(d => d.getDay() !== 0).slice(0, 3);
    const slots = ['8-10 am', '10-12 pm', '1-3 pm', '3-5 pm'];
    const dl = d => d.toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    const addr = $('#addr').value || '';
    open(`<div class="prog"><i class="on"></i><i></i><i></i></div>
     <div class="ostep on" data-s="1"><h3>${T('Your plan', 'Tu plan')}: ${fmtSpd(p.spd).replace(/<[^>]+>/g, '')} · $${p.price[home]}/${T('mo', 'mes')}</h3>
       <p style="color:var(--gray)">${addr ? addr : T('Enter your service address', 'Escribe tu dirección de servicio')}</p>
       ${addr ? '' : `<div class="form" style="padding:0"><input id="oAddr" placeholder="${T('Street address', 'Dirección')}"></div>`}
       <p style="margin-top:14px"><b>${T('Pick your install time', 'Elige tu hora de instalación')}</b></p>
       ${days.map(d => `<div style="font-weight:700;margin-top:10px">${dl(d)}</div><div class="slots">${slots.slice(0, 3).map(s => `<button type="button" aria-pressed="false" data-slot="${dl(d)} ${s}">${s}</button>`).join('')}</div>`).join('')}
       <button class="btn btn-o" style="width:100%;margin-top:8px" data-next="2" type="button">${T('Continue', 'Continuar')}</button></div>
     <div class="ostep" data-s="2"><h3>${T('Your details', 'Tus datos')}</h3><form class="form" style="padding:0" id="oForm">
       <input name="name" required placeholder="${T('Full name', 'Nombre completo')}"><input name="phone" required type="tel" placeholder="${T('Mobile phone (we text install updates)', 'Celular (te mandamos avisos de la instalación)')}">
       <input name="email" type="email" placeholder="${T('Email', 'Correo')}"><label style="display:flex;gap:8px;font-size:14px"><input type="checkbox" checked style="width:auto"> ${T('Autopay and paperless bill', 'Pago automático y factura sin papel')}</label>
       <button class="btn btn-o" type="submit">${T('Place my order', 'Hacer mi pedido')}</button></form></div>
     <div class="ostep" data-s="3" style="text-align:center"><div style="font-size:54px">✓</div><h3>${T('You are on the schedule!', '¡Quedaste agendado!')}</h3><p id="oSum" style="color:var(--gray)"></p>
       <a class="btn btn-n" href="app/cuenta.html?demo&lang=${lang}">${T('See my order in My Fastel', 'Ver mi pedido en Mi Fastel')}</a></div>`);
    let slot = '';
    $$('.slots button', mbody).forEach(b => b.addEventListener('click', () => { $$('.slots button', mbody).forEach(x => x.setAttribute('aria-pressed', x === b)); slot = b.dataset.slot; }));
    const go = n => { $$('.ostep', mbody).forEach(s => s.classList.toggle('on', s.dataset.s == n)); $$('.prog i', mbody).forEach((x, i) => x.classList.toggle('on', i < n)); };
    $('[data-next]', mbody).addEventListener('click', () => { if (!slot) { $('.slots button', mbody).focus(); return; } go(2); });
    $('#oForm', mbody).addEventListener('submit', e => {
      e.preventDefault(); const f = Object.fromEntries(new FormData(e.target));
      const a = addr || ($('#oAddr', mbody) || {}).value || '';
      saveLead({ type: 'order', name: f.name, phone: f.phone, email: f.email, address: a, plan: p.id, slot });
      $('#oSum', mbody).textContent = T(`Install ${slot}. We will text ${f.phone} when your tech is on the way.`, `Instalación ${slot}. Te mandaremos mensaje al ${f.phone} cuando tu técnico vaya en camino.`);
      go(3);
    });
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-order]'); if (o) { order(o.dataset.order); return; }
    const b = e.target.closest('[data-bf]'); if (b) { e.preventDefault(); facts(b.dataset.bf); }
  });

  function saveLead(x) {
    try { const k = 'fastel-demo-leads'; const a = JSON.parse(localStorage.getItem(k) || '[]'); a.unshift({ ...x, at: new Date().toISOString(), lang }); localStorage.setItem(k, JSON.stringify(a.slice(0, 40))); } catch (_) {}
  }

  /* ---------- availability (demo coverage) ---------- */
  const LIVE = /draper|84020|sandy|8409[24]|south jordan|84095|fort st|lone peak/i;
  const SOON = /lehi|8404[23]|riverton|84065|herriman|84096|bluffdale|84065|saratoga|eagle mountain|8400[45]|midvale|84047|traverse/i;
  $('#checkForm').addEventListener('submit', e => {
    e.preventDefault();
    const a = $('#addr').value.trim(), u = $('#unit').value.trim(), r = $('#result');
    const full = a + (u ? ', ' + T('Unit ', 'Unidad ') + u : '');
    let html, cls;
    if (LIVE.test(a)) {
      cls = 'ok'; html = `<h4>✓ ${T('Fastel Fiber is at your address!', '¡Hay Fastel Fiber en tu dirección!')}</h4><p>${full}. ${T('Fiber is built to your street. Pick a plan and your install time.', 'La fibra ya llega a tu calle. Elige un plan y tu hora de instalación.')}</p>
        <div class="row"><button class="btn btn-o" type="button" data-order="gig">${T('See plans and book', 'Ver planes y agendar')}</button><a class="btn btn-g" href="tel:+18013223278">${T('Talk to a person', 'Hablar con alguien')}</a></div>`;
    } else if (SOON.test(a)) {
      cls = 'soon'; html = `<h4>⏳ ${T('We are building near you', 'Estamos construyendo cerca de ti')}</h4><p>${T('Fiber is planned for your area. Join the list and get first install dates, plus a founding customer price.', 'Hay fibra planeada para tu zona. Únete a la lista y recibe las primeras fechas de instalación, más un precio de cliente fundador.')}</p>
        <form class="row" data-lead="waitlist"><input type="tel" required placeholder="${T('Mobile phone or email', 'Celular o correo')}"><button class="btn btn-o" type="submit">${T('Join the list', 'Unirme a la lista')}</button></form>`;
    } else {
      cls = 'no'; html = `<h4>${T('Not at your address yet', 'Todavía no llegamos a tu dirección')}</h4><p>${T('Every request counts. We use them to decide where to build next. If you rent, tell us your building and we will reach out to the owner.', 'Cada solicitud cuenta. Las usamos para decidir dónde construir. Si rentas, dinos tu edificio y contactamos al dueño.')}</p>
        <form class="row" data-lead="request"><input type="text" required placeholder="${T('Phone or email to notify you', 'Teléfono o correo para avisarte')}"><button class="btn btn-n" type="submit">${T('Notify me', 'Avísame')}</button></form>`;
    }
    r.className = 'result on ' + cls; r.innerHTML = html;
    saveLead({ type: 'check', address: full, result: cls });
  });
  document.addEventListener('submit', e => {
    const f = e.target.closest('[data-lead]'); if (!f) return; e.preventDefault();
    saveLead({ type: f.dataset.lead, contact: $('input', f).value, address: $('#addr').value });
    f.outerHTML = `<p style="font-weight:700;color:var(--ok);margin:0">✓ ${T('You are on the list. We will text you first.', 'Quedaste en la lista. Te avisamos primero.')}</p>`;
  });

  /* ---------- speed quiz ---------- */
  function quiz() {
    const v = q => $$(`[data-q="${q}"] button[aria-pressed=true]`).reduce((s, b) => s + +b.dataset.v, 0);
    const score = v('ppl') + v('use') + v('dev');
    const pick = score <= 4 ? PLANS[0] : score <= 8 ? PLANS[1] : PLANS[2];
    $('#recSpd').textContent = pick.spd >= 1000 ? (pick.spd / 1000) + ' Gig' : pick.spd + ' Mbps';
    $('#recBar').style.width = Math.min(100, 25 + score * 8) + '%';
    $('#recWhy').textContent = pick === PLANS[0] ? T('Plenty for streaming and school, with room to spare.', 'Suficiente para streaming y escuela, con espacio de sobra.') : pick === PLANS[1] ? T('Everyone online at once, no buffering, fast uploads for work and games.', 'Todos conectados a la vez, sin pausas, subidas rápidas para trabajo y juegos.') : T('Lots of devices and big uploads. This keeps everything instant.', 'Muchos aparatos y subidas grandes. Así todo va al instante.');
    $('#rec .btn').setAttribute('data-order', pick.id); $('#rec .btn').removeAttribute('href');
  }
  $$('.chips').forEach(c => c.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (c.dataset.multi) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    else $$('button', c).forEach(x => x.setAttribute('aria-pressed', x === b));
    quiz();
  }));

  /* ---------- communities tabs + property form ---------- */
  $$('.tabs2 button').forEach(b => b.addEventListener('click', () => { $$('.tabs2 button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#ct-res').hidden = b.dataset.ct !== 'res'; $('#ct-pm').hidden = b.dataset.ct !== 'pm'; }));
  $('#pmForm').addEventListener('submit', e => { e.preventDefault(); const f = Object.fromEntries(new FormData(e.target)); saveLead({ type: 'property', ...f }); $('.ok', e.target).style.display = 'block'; $('button', e.target).disabled = true; });

  /* ---------- fiber light lines in the hero ---------- */
  const cv = $('#fiber');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d'); let W, H, lines = [], t0 = performance.now();
    const size = () => { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      lines = [...Array(4)].map((_, i) => ({ y: H * (0.86 + i * 0.035), amp: 8 + i * 4, sp: 0.00018 + i * 0.00003, off: Math.random() * 1000, col: i % 3 === 0 ? '255,122,0' : '34,135,207' })); };
    size(); addEventListener('resize', size);
    let vis = true; new IntersectionObserver(([e]) => vis = e.isIntersecting).observe(cv);
    const draw = now => {
      requestAnimationFrame(draw); if (!vis) return;
      const t = now - t0; ctx.clearRect(0, 0, W, H);
      lines.forEach((l, i) => {
        const yAt = x => l.y + Math.sin(x / 260 + i + t * 0.0004) * l.amp;
        ctx.beginPath(); for (let x = 0; x <= W; x += 16) ctx.lineTo(x, yAt(x));
        ctx.strokeStyle = `rgba(${l.col},.10)`; ctx.lineWidth = 1.4; ctx.stroke();
        const p = ((t * l.sp + l.off / 1000) % 1.2) * W;
        const g = ctx.createRadialGradient(p, yAt(p), 0, p, yAt(p), 18); g.addColorStop(0, `rgba(${l.col},.55)`); g.addColorStop(1, `rgba(${l.col},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p, yAt(p), 18, 0, 7); ctx.fill();
        ctx.beginPath(); for (let x = Math.max(0, p - 180); x <= p; x += 6) ctx.lineTo(x, yAt(x));
        const lg = ctx.createLinearGradient(p - 180, 0, p, 0); lg.addColorStop(0, `rgba(${l.col},0)`); lg.addColorStop(1, `rgba(${l.col},.85)`);
        ctx.strokeStyle = lg; ctx.lineWidth = 2.2; ctx.stroke();
      });
    };
    requestAnimationFrame(draw);
  }

  applyLang(lang);
})();
