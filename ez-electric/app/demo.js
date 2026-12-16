/* Demo mode: the whole app runs in the browser with sample data and no Supabase.
   Open admin.html?demo (as admin), ?demo=manager, ?demo=contractor, or proyecto.html?demo for the client view.
   Data lives in sessionStorage, so each visitor gets a fresh copy. It mirrors the real permissions:
   a contractor sees only assigned projects and never money. Used to sell the app and to test the UI. */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.has('demo')) return;
  if (/proyecto/.test(location.pathname) && !q.get('p')) { q.set('p', 'demo-token-1'); try { history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); } catch (_) {} }
  const asRole = ['admin', 'manager', 'contractor'].includes(q.get('demo')) ? q.get('demo') : 'admin';
  const KEY = 'app-demo-db-ez4', MONEY = ['items', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'documents'];
  const CHILD = ['items', 'materials', 'steps', 'updates', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'comments', 'documents', 'photos', 'checklists', 'checklist_items', 'tasks', 'daily_logs'];
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const day = n => { const d = new Date(Date.now() + n * 864e5); return d.toISOString().slice(0, 10); };
  const now = () => new Date().toISOString();
  const B = window.BRAND || { name: 'Demo Co', short: 'Demo' };

  function seed() {
    const U = { admin: 'u-admin', manager: 'u-manager', contractor: 'u-carlos' };
    const p1 = 'demo-p1', p2 = 'demo-p2', p3 = 'demo-p3';   // fixed ids so walkthrough videos can open them
    const svc = (B.services && B.services[0] && B.services[0].id) || 'repair';
    const db = {
      settings: [{ owner: U.admin, company: B.name, contact_name: 'Office (example)', phone: '(385) 284-0394', email: 'office@example.com', legal_name: B.name, license_no: '12345-5502', address: 'American Fork, UT', warranty: '1 year on workmanship', extra_terms: 'Permit and city inspection are included when listed in the estimate. We coordinate the power company disconnect and reconnect when the job needs it.', share_pct: 0, google_review_url: 'https://g.page/r/example/review', pay_link: '', pay_note: 'Card, Zelle or check. Financing available on approved credit.' }],
      team: [
        { user_id: U.admin, name: 'Owner (example)', email: 'owner@example.com', role: 'admin', active: true, created_at: now() },
        { user_id: U.manager, name: 'Jake Lead (example)', email: 'lead@example.com', role: 'manager', active: true, created_at: now() },
        { user_id: U.contractor, name: 'Tyler Tech (example)', email: 'tech@example.com', role: 'contractor', active: true, created_at: now() }],
      projects: [
        { id: p1, owner: U.admin, assigned_to: U.contractor, crew: [U.manager], client_token: 'demo-token-1', client_name: 'Miller Family (example)', client_phone: '8015550199', client_email: 'miller@example.com', title: '200A panel upgrade', service: 'panel', details: 'Old Federal Pacific panel, breakers not tripping reliably. Replace with 200A panel, AFCI/GFCI where code needs it, whole-home surge protector. City permit and inspection. Power company disconnect booked for panel day.', address: '480 N 100 E, American Fork, UT', start_date: day(-16), end_date: day(6), status: 'progress', tax_rate: 7.25, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p2, owner: U.admin, assigned_to: null, crew: [U.manager], client_token: 'demo-token-2', client_name: 'John Smith (example)', client_phone: '8015550142', client_email: '', title: 'Level 2 EV charger in the garage', service: 'ev', details: '50A circuit, about 35 ft run from the panel to the garage wall. Customer supplies the charger.', address: 'Lehi, UT', start_date: day(3), end_date: day(4), status: 'estimate_sent', tax_rate: 7.25, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p3, owner: U.admin, assigned_to: U.contractor, crew: [], client_token: 'demo-token-3', client_name: 'Gomez Family (example)', client_phone: '', client_email: '', title: 'Landscape lighting on the rock terraces', service: 'outdoor', details: 'Low-voltage uplights on three terraces, transformer with timer, new GFCI outdoor outlet.', address: 'Alpine, UT', start_date: day(-40), end_date: day(-33), status: 'done', completed_at: new Date(Date.now() - 33 * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: now() }],
      leads: [
        { id: uid(), owner: U.admin, name: 'Laura Mendez (example)', phone: '8015550111', email: '', city: 'Orem', service: 'repair', message: 'Se bota el breaker de la cocina cada vez que uso el microondas y la tostadora.', lang: 'es', status: 'new', photos: ['demo/panel-job'], sms_consent_at: now(), notes: '', created_at: now() },
        { id: uid(), owner: U.admin, name: 'Mike Turner (example)', phone: '8015550142', email: 'mike.t@example.com', city: 'Draper', service: 'ev', message: 'Picking up a Tesla next week, need a charger in the garage.', lang: 'en', status: 'contacted', photos: [], notes: 'Site visit after 5 pm. Check panel space.', next_follow_up: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10), last_contact_at: new Date(Date.now() - 4 * 864e5).toISOString(), created_at: new Date(Date.now() - 6 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Ana Rodriguez (example)', phone: '3855550177', email: '', city: 'Saratoga Springs', service: 'outdoor', message: 'Hot tub arriving in January. Need the 50A circuit and disconnect.', lang: 'en', status: 'quoted', quote_amount: 1450, photos: [], notes: 'Quote sent. Wants it done before delivery.', next_follow_up: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), created_at: new Date(Date.now() - 8 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Greg Hall (example)', phone: '8015550190', email: '', city: 'Provo', service: 'repair', message: 'Smoke alarms are yellow and chirping. Want all of them replaced.', lang: 'en', status: 'lost', lost_reason: 'Went with a cheaper bid', photos: [], notes: '', created_at: new Date(Date.now() - 20 * 864e5).toISOString() }
      ],
      templates: []
    };
    CHILD.forEach(t => db[t] = []);
    const add = (t, r) => db[t].push({ id: uid(), created_at: now(), ...r });
    [['lab', '200A panel replacement, labor', 1, 1850], ['mat', '200A panel, breakers and AFCI/GFCI', 1, 1240], ['mat', 'Whole-home surge protector', 1, 385], ['lab', 'City permit and inspection', 1, 225]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p1, kind, description, qty, price, sort: i }));
    [['lab', '50A EV circuit, 35 ft run', 1, 780], ['mat', 'Wire, breaker and NEMA 14-50 outlet', 1, 210]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p2, kind, description, qty, price, sort: i }));
    const ago = (d, h = 0) => new Date(Date.now() - d * 864e5 - h * 36e5).toISOString();
    [['Site visit and quote', true, day(-16), ago(16)], ['City permit pulled', true, day(-9), ago(9)], ['Power company disconnect booked', true, day(-5), ago(5)], ['Panel day: new panel in, every circuit labeled, power back on', true, day(-1), ago(1, 4)], ['City inspection', false, day(3)], ['Final walkthrough with you', false, day(6)]].forEach(([title, done, due_date, done_at], i) => add('steps', { project_id: p1, title, done, due_date, sort: i, ...(done_at ? { done_at } : {}) }));
    [['200A main breaker panel', 1, 'unit', true], ['AFCI/GFCI breakers', 8, 'units', true], ['Surge protector', 1, 'unit', true]].forEach(([name, qty, unit, purchased], i) => add('materials', { project_id: p1, name, qty, unit, purchased, purchased_on: purchased ? day(-2) : null, sort: i }));
    add('payments', { project_id: p1, paid_on: day(-15), note: 'Deposit', amount: 1200 });
    add('payments', { project_id: p1, paid_on: day(-1), note: 'Panel day', amount: 1800 });
    add('payments', { project_id: p3, paid_on: day(-40), note: 'Deposit', amount: 900 });
    add('payments', { project_id: p3, paid_on: day(-33), note: 'Final payment', amount: 2300 });
    [['lab', 'Landscape lighting install, 14 fixtures', 1, 1900], ['mat', 'Fixtures, transformer and timer', 1, 1300]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p3, kind, description, qty, price, sort: i }));
    [['Terraces lit at dusk', 'landscape-lighting']].forEach(([caption, f], i) => add('photos', { project_id: p3, path: `demo/${f}`, caption, kind: 'after', shared: true, taken_at: new Date(Date.now() - (33 + i) * 864e5).toISOString() }));
    [['Old panel and meter on day one', 'panel-job', 'before', -16], ['New conduit run to the panel', 'conduit-install', 'progress', -1]].forEach(([caption, f, kind, d]) => add('photos', { project_id: p1, path: `demo/${f}`, caption, kind, shared: true, taken_at: new Date(Date.now() + d * 864e5).toISOString() }));
    ['Fixtures and wiring', 'Timer set and walkthrough'].forEach((title, i) => add('steps', { project_id: p3, title, done: true, due_date: day(-38 + i * 5), sort: i }));
    add('change_orders', { project_id: p1, created_at: ago(1, 3), title: 'Add a 50A EV charger circuit in the garage', details: 'You asked about an EV charger. Cheaper to run it now while the panel is open.', kind: 'lab', amount: 650, status: 'pending' });
    [['Deposit', 1200], ['Panel day', 1800], ['After city inspection', 817.81]].forEach(([label, amount], i) => add('milestones', { project_id: p1, label, amount, sort: i }));
    add('budget', { project_id: p1, category: 'Materials', amount: 1700, sort: 0 });
    add('expenses', { project_id: p1, spent_on: day(-2), description: 'Panel and breakers', category: 'Materials', vendor: 'Codale Electric Supply', amount: 1180, tax_cat: 'materials' });
    add('updates', { project_id: p1, body: 'Permit application is in with the city. We will text you as soon as it is approved.', photos: [], created_at: ago(14) });
    add('updates', { project_id: p1, body: 'Your new 200A panel is in, every circuit is labeled and the power is back on. City inspection is booked for Friday.', photos: [], created_at: ago(1, 2) });
    add('comments', { project_id: p1, author: 'client', name: 'Mrs. Miller', body: 'Should we unplug the fridge before you turn the power off?', seen: true, created_at: ago(6) });
    add('comments', { project_id: p1, author: 'contractor', name: 'Jake', body: 'Not needed, just keep it closed. We check every circuit with you when the power is back.', seen: true, created_at: ago(5, 20) });
    add('comments', { project_id: p1, author: 'contractor', name: 'Jake', body: 'Power is back on. If anything does not work when you get home, send me a message here and we fix it before the inspection.', seen: true, created_at: ago(1, 1) });
    /* past jobs so the owner dashboard has six months of history */
    const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    [['Basement finish wiring: bedrooms and theater room', 'repair', 'Nguyen Family (example)', 'Spanish Fork, UT', 160, 7800, [[152, 2000], [118, 5800]], 2400],
     ['Hot tub circuit and disconnect', 'outdoor', 'Parker Home (example)', 'Saratoga Springs, UT', 100, 1650, [[95, 500], [88, 1150]], 380],
     ['Office lighting retrofit, tenant improvement', 'commercial', 'Chen Dental (example)', 'Salt Lake City, UT', 44, 12600, [[40, 4000], [12, 8600]], 5200]
    ].forEach(([title, service, client_name, address, ago, total, pays, cost], k) => {
      const id = uid();
      db.projects.push({ id, owner: U.admin, assigned_to: k % 2 ? U.contractor : null, crew: [], client_token: 'demo-old-' + k, client_name, client_phone: '', client_email: '', title, service, details: '', address, start_date: daysAgo(ago), end_date: daysAgo(Math.max(1, pays[1][0] - 2)), status: 'done', completed_at: new Date(Date.now() - pays[1][0] * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: new Date(Date.now() - ago * 864e5).toISOString() });
      add('items', { project_id: id, kind: 'lab', description: title, qty: 1, price: total, sort: 0 });
      pays.forEach(([d, amount], i) => add('payments', { project_id: id, paid_on: daysAgo(d), note: i ? 'Final payment' : 'Deposit', amount }));
      add('expenses', { project_id: id, spent_on: daysAgo(ago - 3), description: 'Wire, devices and fixtures', category: '', vendor: 'Codale Electric Supply', amount: cost, tax_cat: 'materials' });
      add('steps', { project_id: id, title: 'Final walkthrough', done: true, due_date: daysAgo(pays[1][0]), sort: 0 });
    });
    add('tasks', { project_id: p1, title: 'Be on site for the city inspection', assigned_to: U.contractor, due_date: day(3), done: false });
    return { db, U };
  }

  let state; try { state = JSON.parse(sessionStorage.getItem(KEY)); } catch (_) {}
  if (!state || !state.db) state = seed();
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {} };
  const db = state.db, me = state.U[asRole];
  const isStaff = asRole !== 'contractor';
  const mine = p => asRole === 'admin' || p.assigned_to === me || (p.crew || []).includes(me);
  const visible = t => (MONEY.includes(t) && asRole !== 'admin') ? [] : (db[t] || []).filter(r => !r.project_id || mine(db.projects.find(p => p.id === r.project_id) || {}));
  const clone = x => JSON.parse(JSON.stringify(x));
  const pixel = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#c9c3ba"/></svg>');
  const demoPic = p => { const m = /demo\/([a-z0-9-]+)/.exec(p || ''); return m ? 'demo-photos/' + m[1] + '.webp' : pixel; };
  const deny = () => { throw new Error(location.search.includes('lang=en') ? 'Not allowed in this role' : 'No permitido para este rol'); };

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
    async receiptAI() { throw new Error('Demo: la lectura de facturas funciona con la app real.'); },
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
    r.textContent = 'DEMO · ' + (/proyecto/.test(location.pathname) ? 'Client / Cliente' : { admin: 'Admin', manager: 'Team lead', contractor: 'Technician' }[asRole]);
    r.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom));z-index:99999;background:#111;color:#fff;font:600 12px system-ui;padding:6px 12px;border-radius:99px;opacity:.85;pointer-events:none';
    document.body.appendChild(r);
  });
})();
