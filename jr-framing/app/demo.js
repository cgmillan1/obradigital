/* Demo mode: the whole app runs in the browser with sample data and no Supabase.
   Open admin.html?demo (as admin), ?demo=manager, ?demo=contractor, or proyecto.html?demo for the client view.
   Data lives in sessionStorage, so each visitor gets a fresh copy. It mirrors the real permissions:
   a contractor sees only assigned projects and never money. Used to sell the app and to test the UI. */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.has('demo')) return;
  if (/proyecto/.test(location.pathname) && !q.get('p')) { q.set('p', 'demo-token-1'); try { history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); } catch (_) {} }
  const asRole = ['admin', 'manager', 'contractor'].includes(q.get('demo')) ? q.get('demo') : 'admin';
  const KEY = 'app-jrf-demo-v1', MONEY = ['items', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'documents'];
  const CHILD = ['items', 'materials', 'steps', 'updates', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'comments', 'documents', 'photos', 'checklists', 'checklist_items', 'tasks', 'daily_logs'];
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const day = n => { const d = new Date(Date.now() + n * 864e5); return d.toISOString().slice(0, 10); };
  const now = () => new Date().toISOString();
  const B = window.BRAND || { name: 'Demo Co', short: 'Demo' };

  function seed() {
    const U = { admin: 'u-admin', manager: 'u-manager', contractor: 'u-carlos' };
    const p1 = 'demo-p1', p2 = 'demo-p2', p3 = 'demo-p3';   // fixed ids so walkthrough videos can open them
    const svc = (B.services && B.services[0] && B.services[0].id) || 'remodel';
    const db = {
      settings: [{ owner: U.admin, company: B.name, contact_name: 'Office (example)', phone: '(416) 555-0100', email: 'office@example.com', legal_name: B.name, license_no: '', address: 'Toronto, ON', warranty: 'Workmanship warranty (example): 1 year on framing', extra_terms: 'Extras found on site (for example structural changes from the engineer) are priced as a change order before we build them.', share_pct: 0, google_review_url: 'https://g.page/r/example/review', pay_link: '', pay_note: 'E-transfer, cheque or card' }],
      team: [
        { user_id: U.admin, name: 'Owner (example)', email: 'owner@example.com', role: 'admin', active: true, created_at: now() },
        { user_id: U.manager, name: 'Ricky Crew Lead (example)', email: 'lead@example.com', role: 'manager', active: true, created_at: now() },
        { user_id: U.contractor, name: 'Joao Framer (example)', email: 'framer@example.com', role: 'contractor', active: true, created_at: now() }],
      projects: [
        { id: p1, owner: U.admin, assigned_to: U.contractor, crew: [U.manager], client_token: 'demo-token-1', client_name: 'Lakeview Builders (example)', client_phone: '4165550199', client_email: 'pm@example.com', title: 'Fourplex framing, 4 storeys', service: 'multiplex', details: 'Four storey multiplex, 4 units. Floor systems with engineered joists, walls, sheathing and wrap, roof with dormers. Labour only, lumber by the builder.', address: 'North York, ON', start_date: day(-18), end_date: day(16), status: 'progress', tax_rate: 13, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p2, owner: U.admin, assigned_to: null, crew: [U.manager], client_token: 'demo-token-2', client_name: 'Daniel Costa (example)', client_phone: '4165550142', client_email: '', title: 'Garden suite, 2 storeys', service: 'garden', details: 'Two storey garden suite at the back of a narrow lot. Materials dropped from the laneway.', address: 'Etobicoke, ON', start_date: day(6), end_date: day(24), status: 'estimate_sent', tax_rate: 13, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p3, owner: U.admin, assigned_to: U.contractor, crew: [], client_token: 'demo-token-3', client_name: 'Patel Family (example)', client_phone: '', client_email: '', title: 'Custom home with dome ceiling', service: 'home', details: 'Two storey custom home, round dome ceiling with skylight over the living room.', address: 'Vaughan, ON', start_date: day(-70), end_date: day(-20), status: 'done', completed_at: new Date(Date.now() - 20 * 864e5).toISOString(), tax_rate: 13, review_status: 'approved', contract_amount: 0, created_at: now() }],
      leads: [
        { id: uid(), owner: U.admin, name: 'Laura Mendes (example)', phone: '4165550111', email: '', city: 'Scarborough', service: 'addition', message: 'Second floor addition over the garage, drawings are ready.', lang: 'en', status: 'new', photos: ['demo/house-frame'], sms_consent_at: now(), notes: '', created_at: now() },
        { id: uid(), owner: U.admin, name: 'Mike Turner (example)', phone: '4165550142', email: 'mike.t@example.com', city: 'Toronto', service: 'multiplex', message: 'Triplex in the east end, permit expected next month. Need a framing quote.', lang: 'en', status: 'contacted', photos: [], notes: 'Site visit Friday morning.', next_follow_up: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10), last_contact_at: new Date(Date.now() - 4 * 864e5).toISOString(), created_at: new Date(Date.now() - 6 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Ana Rodrigues (example)', phone: '6475550177', email: '', city: 'Mississauga', service: 'garden', message: 'Garden suite, 1 storey, backyard access through the side.', lang: 'en', status: 'quoted', quote_amount: 38500, photos: [], notes: 'Sent labour only and labour plus materials.', next_follow_up: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), created_at: new Date(Date.now() - 8 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Greg Hall (example)', phone: '9055550190', email: '', city: 'Markham', service: 'home', message: 'Custom home framing, start in spring.', lang: 'en', status: 'lost', lost_reason: 'Builder used their own crew', photos: [], notes: '', created_at: new Date(Date.now() - 20 * 864e5).toISOString() }
      ],
      templates: []
    };
    CHILD.forEach(t => db[t] = []);
    const add = (t, r) => db[t].push({ id: uid(), created_at: now(), ...r });
    [['lab', 'Floor systems, 4 levels', 4, 9500], ['lab', 'Walls and sheathing, 4 storeys', 4, 11200], ['lab', 'Roof framing with dormers', 1, 14800], ['lab', 'Stairs, 3 flights', 3, 2400]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p1, kind, description, qty, price, sort: i }));
    [['lab', 'Garden suite framing, 2 storeys', 1, 32000], ['lab', 'Roof joists and sheathing', 1, 6500]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p2, kind, description, qty, price, sort: i }));
    [['Ground floor system', true, day(-16)], ['Walls and floor, levels 1 and 2', true, day(-8)], ['Walls and floor, levels 3 and 4', false, day(2)], ['Roof and dormers', false, day(10)], ['Stairs and punch list for inspection', false, day(16)]].forEach(([title, done, due_date], i) => add('steps', { project_id: p1, title, done, due_date, sort: i }));
    [['Engineered joists', 210, 'pcs', true], ['Sheathing 7/16 OSB', 520, 'sheets', true], ['House wrap', 12, 'rolls', false]].forEach(([name, qty, unit, purchased], i) => add('materials', { project_id: p1, name, qty, unit, purchased, purchased_on: purchased ? day(-18) : null, sort: i }));
    add('payments', { project_id: p1, paid_on: day(-19), note: 'Deposit', amount: 15000 });
    add('payments', { project_id: p1, paid_on: day(-7), note: 'Draw 1: levels 1 and 2 framed', amount: 20000 });
    add('payments', { project_id: p3, paid_on: day(-68), note: 'Deposit', amount: 12000 });
    add('payments', { project_id: p3, paid_on: day(-20), note: 'Final payment', amount: 34000 });
    [['lab', 'Custom home framing', 1, 38000], ['lab', 'Dome ceiling and skylight framing', 1, 8000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p3, kind, description, qty, price, sort: i }));
    [['Dome ceiling done', 'dome-ceiling'], ['Ready for inspection', 'house-frame'], ['Floor system', 'floor-sheathing']].forEach(([caption, f], i) => add('photos', { project_id: p3, path: `demo/${f}`, caption, kind: 'after', shared: true, taken_at: new Date(Date.now() - (21 + i) * 864e5).toISOString() }));
    [['Floor system on level 1', 'multiplex-floor', 'before', -16], ['Walls up, level 2', 'multiplex-walls', 'progress', -9], ['Sheathing and wrap', 'multiplex-4storey', 'progress', -4], ['Roof dormers started', 'multiplex-dormers', 'progress', -1]].forEach(([caption, f, kind, d]) => add('photos', { project_id: p1, path: `demo/${f}`, caption, kind, shared: true, taken_at: new Date(Date.now() + d * 864e5).toISOString() }));
    ['Floors and walls', 'Roof, dome ceiling and inspection'].forEach((title, i) => add('steps', { project_id: p3, title, done: true, due_date: day(-35 + i * 12), sort: i }));
    add('change_orders', { project_id: p1, title: 'Extra beam at the stair opening (engineer change)', details: 'Engineer added an LVL beam at the level 3 stair opening.', kind: 'lab', amount: 1150, status: 'pending' });
    [['Deposit', 15000], ['Draw 1: levels 1 and 2 framed', 20000], ['Draw 2: levels 3 and 4 framed', 20000], ['Final: roof and inspection', 15100]].forEach(([label, amount], i) => add('milestones', { project_id: p1, label, amount, sort: i }));
    add('budget', { project_id: p1, category: 'Crew', amount: 38000, sort: 0 });
    add('expenses', { project_id: p1, spent_on: day(-10), description: 'Nails, hangers and fasteners', category: 'Supplies', vendor: 'Lumber yard (example)', amount: 2650, tax_cat: 'materials' });
    add('expenses', { project_id: p1, spent_on: day(-6), description: 'Lift rental, one week', category: 'Equipment', vendor: 'Equipment rental (example)', amount: 1480, tax_cat: 'equipment' });
    add('updates', { project_id: p1, body: 'Level 3 walls are up and sheathed. Roof dormers start Monday. Photos are on the page.', photos: [] });
    add('comments', { project_id: p1, author: 'client', name: 'Project manager', body: 'Great progress. Can the framing inspection be booked for the 28th?', seen: false });
    add('comments', { project_id: p1, author: 'contractor', name: 'Ricky', body: 'Yes, we will be ready. Punch list goes out the day before.', seen: true });
    /* past jobs so the owner dashboard has six months of history */
    const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    [['Triplex framing', 'multiplex', 'Eastend Homes (example)', 'Toronto, ON', 160, 52000, [[152, 15000], [118, 37000]], 31200],
     ['Second floor addition', 'addition', 'Silva Family (example)', 'Etobicoke, ON', 100, 24000, [[95, 7000], [62, 17000]], 13900],
     ['Garden suite, 1 storey', 'garden', 'Nguyen Family (example)', 'Mississauga, ON', 44, 36000, [[40, 10800], [12, 25200]], 21500]
    ].forEach(([title, service, client_name, address, ago, total, pays, cost], k) => {
      const id = uid();
      db.projects.push({ id, owner: U.admin, assigned_to: k % 2 ? U.contractor : null, crew: [], client_token: 'demo-old-' + k, client_name, client_phone: '', client_email: '', title, service, details: '', address, start_date: daysAgo(ago), end_date: daysAgo(Math.max(1, pays[1][0] - 2)), status: 'done', completed_at: new Date(Date.now() - pays[1][0] * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: new Date(Date.now() - ago * 864e5).toISOString() });
      add('items', { project_id: id, kind: 'lab', description: title, qty: 1, price: total, sort: 0 });
      pays.forEach(([d, amount], i) => add('payments', { project_id: id, paid_on: daysAgo(d), note: i ? 'Final payment' : 'Deposit', amount }));
      add('expenses', { project_id: id, spent_on: daysAgo(ago - 3), description: 'Crew and supplies', category: '', vendor: 'Lumber yard (example)', amount: cost, tax_cat: 'materials' });
      add('steps', { project_id: id, title: 'Ready for framing inspection', done: true, due_date: daysAgo(pays[1][0]), sort: 0 });
    });
    add('tasks', { project_id: p1, title: 'Photos of level 3 sheathing for the PM', assigned_to: U.contractor, due_date: day(0), done: false });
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
