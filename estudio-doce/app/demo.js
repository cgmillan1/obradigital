/* Demo mode: the whole app runs in the browser with sample data and no Supabase.
   Open admin.html?demo (as admin), ?demo=manager, ?demo=contractor, or proyecto.html?demo for the client view.
   Data lives in sessionStorage, so each visitor gets a fresh copy. It mirrors the real permissions:
   a contractor sees only assigned projects and never money. Used to sell the app and to test the UI. */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.has('demo')) return;
  if (/proyecto/.test(location.pathname) && !q.get('p')) { q.set('p', 'demo-token-1'); try { history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); } catch (_) {} }
  const asRole = ['admin', 'manager', 'contractor'].includes(q.get('demo')) ? q.get('demo') : 'admin';
  const KEY = 'doce-demo-db-v3', MONEY = ['items', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'documents'];
  const CHILD = ['items', 'materials', 'steps', 'updates', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'comments', 'documents', 'photos', 'checklists', 'checklist_items', 'tasks', 'daily_logs'];
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const day = n => { const d = new Date(Date.now() + n * 864e5); return d.toISOString().slice(0, 10); };
  const now = () => new Date().toISOString();
  const B = window.BRAND || { name: 'Demo Co', short: 'Demo' };

  function seed() {
    const U = { admin: 'u-admin', manager: 'u-manager', contractor: 'u-carlos' };
    const p1 = 'demo-p1', p2 = 'demo-p2', p3 = 'demo-p3', p4 = 'demo-p4';   // ids fijos para los videos de recorrido
    const db = {
      settings: [{ owner: U.admin, company: B.name, contact_name: 'Producción', phone: '2645550100', email: 'estudiodoce.contacto@gmail.com', legal_name: 'Estudio Doce (ejemplo)', license_no: 'CUIT 30-00000000-0 (ejemplo)', address: 'Laprida 670 Oeste, San Juan', warranty: 'Cada pieza incluye 2 rondas de cambios sin costo.', extra_terms: 'Precios sin IVA. Los derechos de uso de las piezas pasan al cliente al cancelar el saldo.', share_pct: 0, google_review_url: 'https://g.page/r/example/review', pay_link: '', pay_note: 'Transferencia o Mercado Pago' }],
      team: [
        { user_id: U.admin, name: 'Dirección (ejemplo)', email: 'direccion@example.com', role: 'admin', active: true, created_at: now() },
        { user_id: U.manager, name: 'Productora (ejemplo)', email: 'produccion@example.com', role: 'manager', active: true, created_at: now() },
        { user_id: U.contractor, name: 'Camarógrafo (ejemplo)', email: 'camara@example.com', role: 'contractor', active: true, created_at: now() }],
      projects: [
        { id: p1, owner: U.admin, assigned_to: U.contractor, crew: [U.manager], client_token: 'demo-token-1', client_name: 'Minera Andina (ejemplo)', client_phone: '2645550199', client_email: 'comunicacion@example.com', title: 'Video institucional 2026', service: 'audiovisual', details: 'Video institucional de 3 minutos para la web y la asamblea de accionistas, más una versión corta de 60 s y 6 reels verticales. Rodaje de 2 jornadas en planta y rajo, con drone. Contacto en sitio: Área de Comunicación. Inducción de seguridad obligatoria antes de ingresar.', address: 'Calingasta, San Juan', start_date: day(-20), end_date: day(12), status: 'progress', tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p2, owner: U.admin, assigned_to: null, crew: [U.manager], client_token: 'demo-token-2', client_name: 'Constructora Cuyo (ejemplo)', client_phone: '2645550142', client_email: '', title: 'Render y video de lanzamiento, Torres del Parque', service: 'marca', details: 'Animación 3D del edificio (45 s) y video de lanzamiento para redes. Entrega antes de la preventa.', address: 'Capital, San Juan', start_date: day(4), end_date: day(30), status: 'estimate_sent', tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p4, owner: U.admin, assigned_to: null, crew: [U.manager], client_token: 'demo-token-4', client_name: 'Transportes Sarmiento (ejemplo)', client_phone: '2645550177', client_email: '', title: 'Redes sociales, plan de diciembre', service: 'redes', details: '12 publicaciones y 4 reels en Instagram y LinkedIn. El cliente aprueba el calendario cada mes.', address: 'Rawson, San Juan', start_date: day(-14), end_date: day(16), status: 'progress', tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p3, owner: U.admin, assigned_to: U.contractor, crew: [], client_token: 'demo-token-3', client_name: 'Bodega del Valle (ejemplo)', client_phone: '', client_email: '', title: 'Cobertura del aniversario de la bodega', service: 'eventos', details: 'Cobertura de foto y video del evento, video resumen de 90 s y galería de fotos.', address: 'Pocito, San Juan', start_date: day(-60), end_date: day(-20), status: 'done', completed_at: new Date(Date.now() - 20 * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: now() }],
      leads: [
        { id: uid(), owner: U.admin, name: 'Mariano Ochoa (ejemplo)', phone: '2645550111', email: '', city: 'Ullum', service: 'audiovisual', message: 'Necesitamos un video de inducción de seguridad para contratistas, unos 8 minutos.', lang: 'es', status: 'new', photos: [], sms_consent_at: null, notes: '', created_at: now() },
        { id: uid(), owner: U.admin, name: 'Lucía Fernández (ejemplo)', phone: '2645550142', email: 'lucia@example.com', city: 'Chimbas', service: 'eventos', message: 'Cobertura del aniversario de la empresa, unos 300 invitados.', lang: 'es', status: 'contacted', photos: [], notes: 'Reunión el lunes a las 10.', next_follow_up: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10), last_contact_at: new Date(Date.now() - 4 * 864e5).toISOString(), created_at: new Date(Date.now() - 6 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Ing. Pablo Gil (ejemplo)', phone: '2645550177', email: '', city: 'Jáchal', service: 'cobertura', message: 'Registro mensual del avance de obra de un acueducto, con drone.', lang: 'es', status: 'quoted', quote_amount: 3200000, photos: [], notes: 'Presupuesto enviado por 6 meses.', next_follow_up: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), created_at: new Date(Date.now() - 8 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Diego Páez (ejemplo)', phone: '2645550190', email: '', city: 'Capital', service: 'web', message: 'Página web para una consultora.', lang: 'es', status: 'lost', lost_reason: 'Eligió otra agencia', photos: [], notes: '', created_at: new Date(Date.now() - 20 * 864e5).toISOString() }
      ],
      templates: []
    };
    CHILD.forEach(t => db[t] = []);
    const add = (t, r) => db[t].push({ id: uid(), created_at: now(), ...r });
    [['lab', 'Preproducción, guion y plan de rodaje', 1, 850000], ['lab', 'Rodaje en mina con drone (por jornada)', 2, 1400000], ['lab', 'Edición, color y sonido', 1, 1200000], ['mat', 'Música con licencia comercial', 1, 180000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p1, kind, description, qty, price, sort: i }));
    [['lab', 'Animación 3D del edificio, 45 s', 1, 1900000], ['lab', 'Video de lanzamiento para redes', 1, 650000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p2, kind, description, qty, price, sort: i }));
    [['lab', 'Plan mensual de redes (12 posts + 4 reels)', 1, 780000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p4, kind, description, qty, price, sort: i }));
    const ago = (d, h = 0) => new Date(Date.now() - d * 864e5 - h * 36e5).toISOString();
    [['Reunión inicial y brief', true, day(-20), ago(20)], ['Guion aprobado por el cliente', true, day(-14), ago(14)], ['Rodaje jornada 1: planta', true, day(-4), ago(4)], ['Rodaje jornada 2: rajo y drone', true, day(-2), ago(2, 3)], ['Primer corte para revisión', false, day(2)], ['Ajustes y versión final', false, day(8)], ['Entrega en 4K y versiones para redes', false, day(12)]].forEach(([title, done, due_date, done_at], i) => add('steps', { project_id: p1, title, done, due_date, done_at: done_at || null, sort: i }));
    [['Calendario de diciembre aprobado', true, day(-12)], ['Sesión de fotos en la flota', true, day(-6)], ['Publicaciones semana 3', false, day(3)], ['Informe mensual de resultados', false, day(16)]].forEach(([title, done, due_date], i) => add('steps', { project_id: p4, title, done, due_date, sort: i }));
    [['Video institucional 3 min (4K)', 1, 'video', false], ['Versión corta 60 s', 1, 'video', false], ['Reels verticales', 6, 'reels', false], ['Fotos de las jornadas', 40, 'fotos', true]].forEach(([name, qty, unit, purchased], i) => add('materials', { project_id: p1, name, qty, unit, purchased, purchased_on: purchased ? day(-1) : null, sort: i }));
    add('payments', { project_id: p1, paid_on: day(-19), note: 'Anticipo 50%', amount: 2515000 });
    add('payments', { project_id: p1, paid_on: day(-1), note: 'Pago del 25%: rodaje terminado', amount: 1257500 });
    add('payments', { project_id: p4, paid_on: day(-14), note: 'Mes de diciembre', amount: 780000 });
    add('payments', { project_id: p3, paid_on: day(-62), note: 'Anticipo', amount: 900000 });
    add('payments', { project_id: p3, paid_on: day(-18), note: 'Saldo', amount: 900000 });
    [['lab', 'Cobertura de foto y video', 1, 1200000], ['lab', 'Video resumen 90 s y galería', 1, 600000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p3, kind, description, qty, price, sort: i }));
    [['Video resumen entregado', 'evento'], ['Retratos de los invitados', 'retrato'], ['Ambientación del salón', 'interior']].forEach(([caption, f], i) => add('photos', { project_id: p3, path: `demo/${f}`, caption, kind: 'after', shared: true, taken_at: new Date(Date.now() - (21 + i) * 864e5).toISOString() }));
    [['Rodaje jornada 1, equipo en planta', 'equipo', 'progress', -4], ['Planta de procesos', 'planta', 'progress', -4], ['Toma de drone sobre la cordillera', 'cordillera', 'progress', -2], ['Detalle de trabajo en terreno', 'terreno', 'progress', -2]].forEach(([caption, f, kind, d]) => add('photos', { project_id: p1, path: `demo/${f}`, caption, kind, shared: true, taken_at: new Date(Date.now() + d * 864e5).toISOString() }));
    ['Cobertura del evento', 'Edición y entrega'].forEach((title, i) => add('steps', { project_id: p3, title, done: true, due_date: day(-30 + i * 9), done_at: ago(30 - i * 9), sort: i }));
    add('change_orders', { project_id: p1, created_at: ago(0, 3), title: 'Subtítulos en inglés para inversores', details: 'Versión del video institucional con subtítulos en inglés, pedida para la presentación a inversores.', kind: 'lab', amount: 220000, status: 'pending' });
    [['Anticipo 50%', 2515000], ['Fin del rodaje 25%', 1257500], ['Entrega final 25%', 1257500]].forEach(([label, amount], i) => add('milestones', { project_id: p1, label, amount, sort: i }));
    add('budget', { project_id: p1, category: 'Viáticos y traslados', amount: 600000, sort: 0 });
    add('budget', { project_id: p1, category: 'Alquiler de equipo', amount: 300000, sort: 1 });
    add('expenses', { project_id: p1, spent_on: day(-4), description: 'Combustible y viáticos a Calingasta', category: 'Viáticos y traslados', vendor: 'YPF', amount: 185000, tax_cat: 'travel' });
    add('expenses', { project_id: p1, spent_on: day(-3), description: 'Alquiler de lente cine, 2 días', category: 'Alquiler de equipo', vendor: 'Rental (ejemplo)', amount: 120000, tax_cat: 'equipment' });
    add('expenses', { project_id: p1, spent_on: day(-1), description: 'Editor y colorista freelance', category: '', vendor: 'Freelance (ejemplo)', amount: 950000, tax_cat: 'contract' });
    add('expenses', { project_id: p3, spent_on: day(-40), description: 'Segundo camarógrafo y fotógrafo', category: '', vendor: 'Freelance (ejemplo)', amount: 620000, tax_cat: 'contract' });
    add('expenses', { project_id: p4, spent_on: day(-6), description: 'Fotógrafo y pauta de prueba', category: '', vendor: 'Freelance (ejemplo)', amount: 260000, tax_cat: 'contract' });
    add('updates', { project_id: p1, body: 'Jornada 1 lista: filmamos la planta de procesos y al equipo de operaciones.', photos: [], created_at: ago(4, 2) });
    add('updates', { project_id: p1, body: 'Terminamos la segunda jornada de rodaje en el rajo, con muy buena luz para el drone. Ya empezamos la edición: el primer corte llega el jueves.', photos: [], created_at: ago(0, 6) });
    add('comments', { project_id: p1, author: 'client', name: 'Lic. Paula Ríos', body: '¡Gracias! ¿Pueden sumar una toma de la gente de seguridad?', seen: true, created_at: ago(0, 5) });
    add('comments', { project_id: p1, author: 'contractor', name: 'Producción', body: 'Sí, la tenemos de la jornada 1. Va en el primer corte. Te dejé para aprobar los subtítulos en inglés que pidieron para inversores.', seen: true, created_at: ago(0, 3) });
    /* trabajos anteriores para que el panel del dueño tenga seis meses de historia */
    const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    [['Identidad de marca y papelería', 'marca', 'Cámara de Proveedores (ejemplo)', 'Capital, San Juan', 160, 1650000, [[152, 800000], [118, 850000]], 720000],
     ['Cobertura de inauguración de planta', 'cobertura', 'Cementera Cuyana (ejemplo)', 'Albardón, San Juan', 100, 2400000, [[95, 1200000], [62, 1200000]], 1150000],
     ['Página web corporativa', 'web', 'Logística Zonda (ejemplo)', 'Rivadavia, San Juan', 44, 2100000, [[40, 1000000], [12, 1100000]], 980000]
    ].forEach(([title, service, client_name, address, ago, total, pays, cost], k) => {
      const id = uid();
      db.projects.push({ id, owner: U.admin, assigned_to: k % 2 ? U.contractor : null, crew: [], client_token: 'demo-old-' + k, client_name, client_phone: '', client_email: '', title, service, details: '', address, start_date: daysAgo(ago), end_date: daysAgo(Math.max(1, pays[1][0] - 2)), status: 'done', completed_at: new Date(Date.now() - pays[1][0] * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: new Date(Date.now() - ago * 864e5).toISOString() });
      add('items', { project_id: id, kind: 'lab', description: title, qty: 1, price: total, sort: 0 });
      pays.forEach(([d, amount], i) => add('payments', { project_id: id, paid_on: daysAgo(d), note: i ? 'Saldo' : 'Anticipo', amount }));
      add('expenses', { project_id: id, spent_on: daysAgo(ago - 3), description: 'Freelancers, viáticos y alquiler de equipo', category: '', vendor: 'Varios', amount: cost, tax_cat: 'travel' });
      add('steps', { project_id: id, title: 'Entrega final', done: true, due_date: daysAgo(pays[1][0]), sort: 0 });
    });
    add('tasks', { project_id: p1, title: 'Respaldar el material de la jornada 2 en dos discos', assigned_to: U.contractor, due_date: day(0), done: false });
    return { db, U };
  }

  let state; try { state = JSON.parse(sessionStorage.getItem(KEY)); } catch (_) {}
  if (!state || !state.db) state = seed();
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} };
  /* demo: las consultas que se mandan desde el formulario del sitio aparecen arriba en Leads */
  try { const k = 'doce-demo-newleads', nl = JSON.parse(localStorage.getItem(k) || '[]'); if (nl.length) { nl.forEach(l => state.db.leads.unshift({ id: uid(), owner: state.U.admin, ...l, status: 'new', photos: [], sms_consent_at: null, notes: '', created_at: now() })); localStorage.removeItem(k); save(); } } catch (_) {}
  const db = state.db, me = state.U[asRole];
  const isStaff = asRole !== 'contractor';
  const mine = p => asRole === 'admin' || p.assigned_to === me || (p.crew || []).includes(me);
  const visible = t => (MONEY.includes(t) && asRole !== 'admin') ? [] : (db[t] || []).filter(r => !r.project_id || mine(db.projects.find(p => p.id === r.project_id) || {}));
  const clone = x => JSON.parse(JSON.stringify(x));
  const pixel = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#c9c3ba"/></svg>');
  const demoPic = p => { const m = /demo\/([a-z0-9-]+)/.exec(p || ''); return m ? 'demo-photos/' + m[1] + '.webp' : pixel; };
  const deny = () => { throw new Error('No permitido para este rol'); };

  window.APP_MOCK = {
    ready: true, demo: true, CHILD,
    track() {}, async feedback() {},
    async session() { return { user: { id: me, email: (db.team.find(t => t.user_id === me) || {}).email } }; },
    onAuth() {}, async signIn() {}, async signInGoogle() {}, async signOut() { sessionStorage.removeItem(KEY); location.href = location.pathname + '?demo=' + asRole; },
    async getSettings() {   // same as the real app: contractors only get the company contact
      const s = clone(db.settings[0]);
      return isStaff ? s : { company: s.company, contact_name: s.contact_name, phone: s.phone, email: s.email };
    },
    async saveSettings(p) { if (asRole !== 'admin') deny(); Object.assign(db.settings[0], p); save(); return clone(db.settings[0]); },
    async loadAll() {
      return db.projects.filter(mine).sort((a, b) => b.created_at < a.created_at ? -1 : 1)
        .map(p => Object.assign({ project: asRole === 'admin' ? clone(p) : asRole === 'manager' ? Object.assign(clone(p), { contract_amount: null, budget_file: null }) : Object.assign(clone(p), { client_token: null, contract_amount: null, budget_file: null }) }, Object.fromEntries(CHILD.map(t => [t, clone(visible(t).filter(r => r.project_id === p.id))]))));
    },
    async expensesYear(y) { return isStaff ? clone(db.expenses.filter(e => String(e.spent_on || '').startsWith(String(y)))) : []; },
    async templates() { return clone(db.templates); },
    async insert(t, row) {
      if ((asRole !== 'admin' && (MONEY.includes(t) || t === 'leads')) || (!isStaff && t === 'projects')) deny();
      const r = { id: uid(), created_at: now(), ...row }; if (t === 'projects') Object.assign(r, { owner: state.U.admin, client_token: 'demo-' + uid().slice(0, 8), crew: r.crew || [], review_status: r.review_status || 'approved' });
      (db[t] = db[t] || []).push(r); save(); return clone(r);
    },
    async insertMany(t, rows) { const out = []; for (const r of rows) out.push(await this.insert(t, r)); return out; },
    async update(t, id, patch) {
      if ((asRole !== 'admin' && (MONEY.includes(t) || ['settings', 'team', 'leads'].includes(t))) || (!isStaff && t === 'projects')) deny();
      const r = (db[t] || []).find(x => x.id === id || x.user_id === id); if (!r) throw new Error('not found');
      if (t === 'leads') { patch = { ...patch, updated_at: now() }; delete patch.sms_consent_at; }
      if (t === 'projects' && 'status' in patch) patch = { ...patch, completed_at: patch.status === 'done' ? (r.completed_at || now()) : null };   // same as the database trigger
      Object.assign(r, patch); save(); return clone(r);
    },
    async remove(t, id) { if ((asRole !== 'admin' && MONEY.includes(t)) || (!isStaff && t === 'projects')) deny(); db[t] = (db[t] || []).filter(x => x.id !== id); save(); },
    async markSeen(pid) { db.comments.forEach(c => { if (c.project_id === pid && c.author === 'client') c.seen = true; }); save(); },
    async upload(_b, path) { return path; }, async removeFiles() {}, async listFolder() { return []; },
    docUrl() { return pixel; }, photoUrl(p) { return demoPic(p); }, async signUrl(_b, p) { return demoPic(p); }, async receiptUrl() { return pixel; }, async receiptUrls(ps) { return Object.fromEntries(ps.map(p => [p, pixel])); },
    async receiptAI() { throw new Error('Demo: la lectura de facturas funciona en la app real.'); },
    async me() { return clone(db.team.find(t => t.user_id === me)); },
    async team() { return clone(db.team); },
    async setRole(u, role) { if (asRole !== 'admin') deny(); db.team.find(t => t.user_id === u).role = role; save(); },
    async teamFn(action, b = {}) {
      if (asRole !== 'admin') deny();
      if (action === 'create') { const r = { user_id: uid(), name: b.name, email: b.email, role: b.role, active: true, created_at: now() }; db.team.push(r); save(); return { ok: true, user_id: r.user_id }; }
      if (action === 'remove') { db.team = db.team.filter(t => t.user_id !== b.user_id); save(); }
      return { ok: true };
    },
    async changePassword() {},
    async pushKey() { return null; }, async pushTest() {}, async savePush() {}, async pushLang() {}, async removePush() {},
    async listLeads() { return isStaff ? clone(db.leads) : []; },
    async submitLead(f) { const { sms, pics, ...rest } = f; db.leads.unshift({ id: uid(), owner: state.U.admin, ...rest, status: 'new', photos: pics || [], sms_consent_at: sms && f.phone ? now() : null, created_at: now() }); save(); },
    async uploadLeadPhoto(_b, folder, n) { return `new/${folder}/${n}.jpg`; }, async leadPhotoUrls(ps) { return Object.fromEntries(ps.map(p => [p, demoPic(p)])); },
    async clientProject(tok) {
      const p = db.projects.find(x => x.client_token === tok) || db.projects[0]; if (!p) return null;
      const of = t => clone((db[t] || []).filter(r => r.project_id === p.id));
      const s = db.settings[0];
      const pr = clone(p); delete pr.rating_note; delete pr.google_clicked_at;   // same as the real portal: the note stays private
      return { project: pr, contact: { company: s.company, name: s.contact_name, phone: s.phone, email: s.email, legal_name: s.legal_name, license_no: s.license_no, address: s.address, google_review_url: s.google_review_url || '', pay_link: s.pay_link || '', pay_note: s.pay_note || '' },
        photos: of('photos').filter(x => x.shared),
        items: of('items'), materials: of('materials'), steps: of('steps'), updates: of('updates'), payments: of('payments'), milestones: of('milestones'),
        change_orders: of('change_orders').filter(c => c.status !== 'draft'), comments: of('comments'), documents: of('documents').filter(d => ['sent', 'signed'].includes(d.status)) };
    },
    async clientComment(tok, who, msg) { const p = db.projects.find(x => x.client_token === tok) || db.projects[0]; db.comments.push({ id: uid(), project_id: p.id, author: 'client', name: who, body: msg, seen: false, created_at: now() }); save(); },
    async clientDecide(tok, co, approve, who) { const c = db.change_orders.find(x => x.id === co); if (c) Object.assign(c, { status: approve ? 'approved' : 'declined', decided_by: who, decided_at: now() }); save(); },
    async clientSignoff(tok, who) { const p = db.projects.find(x => x.client_token === tok) || db.projects[0]; if (p.status !== 'done' || p.signoff_at || !String(who || '').trim()) throw new Error('invalid'); Object.assign(p, { signoff_by: String(who).trim().slice(0, 80), signoff_at: now() }); save(); },
    async clientRate(tok, stars, note) { const p = db.projects.find(x => x.client_token === tok) || db.projects[0]; if (p.status !== 'done' || !(stars >= 1 && stars <= 5)) throw new Error('invalid'); Object.assign(p, { rating: stars, rating_note: String(note || '').trim().slice(0, 1000) || null, rated_at: now() }); save(); },
    async clientReviewClick(tok) { const p = db.projects.find(x => x.client_token === tok) || db.projects[0]; if (p.status === 'done' && !p.google_clicked_at) { p.google_clicked_at = now(); save(); } }
  };

  // a small ribbon so nobody mistakes the demo for the real app
  addEventListener('DOMContentLoaded', () => {
    const r = document.createElement('div'); r.id = 'demo-ribbon';
    r.textContent = 'DEMO · ' + (/proyecto/.test(location.pathname) ? 'Vista del cliente' : { admin: 'Panel del estudio', manager: 'Productora', contractor: 'Camarógrafo' }[asRole]);
    r.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom));z-index:99999;background:#111;color:#fff;font:600 12px system-ui;padding:6px 12px;border-radius:99px;opacity:.85;pointer-events:none';
    document.body.appendChild(r);
  });
})();
