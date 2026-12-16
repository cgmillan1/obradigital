/* Demo mode: the whole app runs in the browser with sample data and no Supabase.
   Open admin.html?demo (as admin), ?demo=manager, ?demo=contractor, or proyecto.html?demo for the client view.
   Data lives in sessionStorage, so each visitor gets a fresh copy. It mirrors the real permissions:
   a contractor sees only assigned projects and never money. Used to sell the app and to test the UI. */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.has('demo')) return;
  if (/proyecto/.test(location.pathname) && !q.get('p')) { q.set('p', 'demo-token-1'); try { history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); } catch (_) {} }
  const asRole = ['admin', 'manager', 'contractor'].includes(q.get('demo')) ? q.get('demo') : 'admin';
  const KEY = 'app-lij-demo-v2', MONEY = ['items', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'documents'];
  const CHILD = ['items', 'materials', 'steps', 'updates', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'comments', 'documents', 'photos', 'checklists', 'checklist_items', 'tasks', 'daily_logs'];
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
  const day = n => { const d = new Date(Date.now() + n * 864e5); return d.toISOString().slice(0, 10); };
  const now = () => new Date().toISOString();
  const B = window.BRAND || { name: 'Demo Co', short: 'Demo' };

  function seed() {
    const U = { admin: 'u-admin', manager: 'u-manager', contractor: 'u-carlos' };
    const p1 = 'demo-p1', p2 = 'demo-p2', p3 = 'demo-p3';   // fixed ids so walkthrough videos can open them
    const db = {
      settings: [{ owner: U.admin, company: B.name, contact_name: 'LIJ office', phone: '(435) 632-4184', email: 'office@example.com', legal_name: B.name, license_no: '00000-5501 (example)', address: 'Southern Utah', warranty: 'Workmanship warranty (example): 1 year from completion', extra_terms: 'Selections chosen above the allowance in the budget are priced as a change order before we order them.', share_pct: 0, google_review_url: 'https://g.page/r/example/review', pay_link: '', pay_note: 'Check, ACH or construction loan draw' }],
      team: [
        { user_id: U.admin, name: 'Owner (example)', email: 'owner@example.com', role: 'admin', active: true, created_at: now() },
        { user_id: U.manager, name: 'Sam (example)', email: 'lead@example.com', role: 'manager', active: true, created_at: now() },
        { user_id: U.contractor, name: 'Beto (example)', email: 'tech@example.com', role: 'contractor', active: true, created_at: now() }],
      projects: [
        { id: p1, owner: U.admin, assigned_to: U.contractor, crew: [U.manager], client_token: 'demo-token-1', client_name: 'The Walker Family (example)', client_phone: '4355550199', client_email: 'walker@example.com', title: 'Custom home, Kanarraville', service: 'custom', details: 'Two story custom home with ICF lower walls, steel beams and a covered deck facing the mountains. Upscale finishes, concrete tile roof and a three car garage.', address: 'Kanarraville, UT (example)', start_date: day(-70), end_date: day(160), status: 'progress', tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p2, owner: U.admin, assigned_to: null, crew: [U.manager], client_token: 'demo-token-2', client_name: 'Daniel and Rosa Peterson (example)', client_phone: '4355550142', client_email: '', title: 'Backyard ADU, 600 sq ft', service: 'adu', details: 'Detached one bedroom ADU with its own kitchen and bath, design coordination and permits included.', address: 'Hurricane, UT (example)', start_date: day(21), end_date: day(140), status: 'estimate_sent', tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p3, owner: U.admin, assigned_to: U.contractor, crew: [], client_token: 'demo-token-3', client_name: 'Megan Ross (example)', client_phone: '', client_email: '', title: 'Kitchen remodel', service: 'remodel', details: 'New cabinets, granite countertops, subway tile backsplash, stainless appliances and new flooring.', address: 'St. George, UT (example)', start_date: day(-60), end_date: day(-20), status: 'done', completed_at: new Date(Date.now() - 20 * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: now() }],
      leads: [
        { id: uid(), owner: U.admin, name: 'Laura Mendez (example)', phone: '4355550111', email: '', city: 'Cedar City', service: 'adu', message: 'Queremos construir un ADU para mis papás en el patio. ¿Cuánto tiempo toma?', lang: 'es', status: 'new', photos: [], sms_consent_at: now(), notes: '', created_at: now() },
        { id: uid(), owner: U.admin, name: 'Mike Turner (example)', phone: '4355550142', email: 'mike.t@example.com', city: 'Toquerville', service: 'custom', message: 'We bought a lot and want to build in the spring. Can you help with design and budget first?', lang: 'en', status: 'contacted', photos: [], notes: 'Budget Dial sent. Lot walk booked Friday morning.', next_follow_up: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10), last_contact_at: new Date(Date.now() - 4 * 864e5).toISOString(), created_at: new Date(Date.now() - 6 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Ana Rodriguez (example)', phone: '4355550177', email: '', city: 'Washington', service: 'remodel', message: 'Master bath remodel, walk in shower instead of the tub.', lang: 'en', status: 'quoted', quote_amount: 38500, photos: [], notes: 'Sent two options: tile shower and tile plus new vanity.', next_follow_up: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), created_at: new Date(Date.now() - 8 * 864e5).toISOString() }
      ],
      templates: []
    };
    CHILD.forEach(t => db[t] = []);
    const add = (t, r) => db[t].push({ id: uid(), created_at: now(), ...r });
    [['lab', 'Site work, soils report and permits', 1, 48000], ['lab', 'Foundation and ICF walls', 1, 96000], ['lab', 'Framing, steel and trusses', 1, 142000], ['lab', 'Roof, windows and exterior finishes', 1, 128000], ['lab', 'Plumbing, electrical and HVAC', 1, 96000], ['mat', 'Interior finishes and allowances', 1, 165000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p1, kind, description, qty, price, sort: i }));
    [['lab', 'Design coordination, permits and site work', 1, 24000], ['lab', 'Build the ADU, turnkey', 1, 156000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p2, kind, description, qty, price, sort: i }));
    const ago = (d, h = 0) => new Date(Date.now() - d * 864e5 - h * 36e5).toISOString();
    [['Soils report and permits', true, day(-60), ago(60)], ['Foundation poured', true, day(-38), ago(38)], ['ICF walls and steel beams', true, day(-9), ago(9)], ['Floor and deck framing', true, day(-2), ago(2)], ['Trusses and crane day', false, day(4)], ['Roof and dry-in', false, day(25)], ['Rough plumbing, electrical and HVAC', false, day(55)]].forEach(([title, done, due_date, done_at], i) => add('steps', { project_id: p1, title, done, due_date, sort: i, ...(done_at ? { done_at } : {}) }));
    [['Trusses', 1, 'package', true], ['Steel beams', 6, 'beams', true], ['Concrete roof tile', 42, 'squares', false]].forEach(([name, qty, unit, purchased], i) => add('materials', { project_id: p1, name, qty, unit, purchased, purchased_on: purchased ? day(-12) : null, sort: i }));
    add('payments', { project_id: p1, paid_on: day(-72), note: 'Deposit', amount: 35000 });
    add('payments', { project_id: p1, paid_on: day(-36), note: 'Draw 1: foundation', amount: 96000 });
    add('payments', { project_id: p1, paid_on: day(-2), note: 'Draw 2: walls and steel', amount: 110000 });
    add('payments', { project_id: p3, paid_on: day(-58), note: 'Deposit', amount: 14000 });
    add('payments', { project_id: p3, paid_on: day(-20), note: 'Final payment', amount: 32000 });
    [['lab', 'Kitchen remodel, turnkey', 1, 46000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p3, kind, description, qty, price, sort: i }));
    [['Finished kitchen: cabinets, granite and tile', 'kitchen-finished']].forEach(([caption, f], i) => add('photos', { project_id: p3, path: `demo/${f}`, caption, kind: 'after', shared: true, taken_at: new Date(Date.now() - (21 + i) * 864e5).toISOString() }));
    [['Soils drilling before the foundation', 'soils-drilling-hurricane', 'before', -62], ['Site walk before trusses and crane day', 'site-walk-kanarraville', 'progress', -3], ['ICF walls and second floor framing', 'icf-walls-framing', 'progress', -2], ['Steel beams and the deck framing', 'steel-deck-framing', 'progress', -1], ['Lift on site for the next big pieces', 'lift-on-site', 'progress', -0.2]].forEach(([caption, f, kind, d]) => add('photos', { project_id: p1, path: `demo/${f}`, caption, kind, shared: true, taken_at: new Date(Date.now() + d * 864e5).toISOString() }));
    ['Demo and cabinets', 'Countertops, tile and appliances'].forEach((title, i) => add('steps', { project_id: p3, title, done: true, due_date: day(-30 + i * 9), sort: i }));
    add('change_orders', { project_id: p1, created_at: ago(1, 3), title: 'Upgrade front entry to an 8 ft fiberglass door', details: 'You asked about a taller entry door at the site walk. This is the price difference over the allowance.', kind: 'mat', amount: 1850, status: 'pending' });
    [['Deposit', 35000], ['Draw 1: foundation', 96000], ['Draw 2: walls and steel', 110000], ['Draw 3: dry-in', 140000], ['Draw 4: rough-ins', 120000], ['Final', 174000]].forEach(([label, amount], i) => add('milestones', { project_id: p1, label, amount, sort: i }));
    add('budget', { project_id: p1, category: 'Materials', amount: 310000, sort: 0 });
    add('expenses', { project_id: p1, spent_on: day(-12), description: 'Truss package and steel beams', category: 'Materials', vendor: 'Supplier (example)', amount: 58400, tax_cat: 'materials' });
    add('expenses', { project_id: p1, spent_on: day(-9), description: 'Lift rental, 2 weeks', category: 'Equipment', vendor: 'Equipment rental (example)', amount: 2100, tax_cat: 'equipment' });
    add('updates', { project_id: p1, body: 'Foundation is poured and passed inspection. ICF walls start next week.', photos: [], created_at: ago(36) });
    add('updates', { project_id: p1, body: 'Floor and deck framing are done. Site walk today to get ready for trusses and crane day on Friday.', photos: [], created_at: ago(1, 2) });
    add('comments', { project_id: p1, author: 'client', name: 'Walker family', body: 'Can we come out to watch on crane day? The kids would love it.', seen: true, created_at: ago(3) });
    add('comments', { project_id: p1, author: 'contractor', name: 'LIJ team', body: 'Of course. Park by the gate and stay behind the cones. We start lifting at 8 am Friday.', seen: true, created_at: ago(1, 1) });
    const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    [['Custom home, Toquerville', 'custom', 'Hall family (example)', 'Toquerville, UT', 170, 612000, [[165, 60000], [20, 552000]], 498000],
     ['Stone fireplace and patio wall', 'masonry', 'Kim Larsen (example)', 'Hurricane, UT', 100, 14800, [[95, 5000], [62, 9800]], 8900],
     ['Basement to ADU conversion', 'adu', 'Pine Street (example)', 'Cedar City, UT', 44, 96000, [[40, 30000], [12, 66000]], 71500]
    ].forEach(([title, service, client_name, address, ago, total, pays, cost], k) => {
      const id = uid();
      db.projects.push({ id, owner: U.admin, assigned_to: k % 2 ? U.contractor : null, crew: [], client_token: 'demo-old-' + k, client_name, client_phone: '', client_email: '', title, service, details: '', address, start_date: daysAgo(ago), end_date: daysAgo(Math.max(1, pays[1][0] - 2)), status: 'done', completed_at: new Date(Date.now() - pays[1][0] * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: new Date(Date.now() - ago * 864e5).toISOString() });
      add('items', { project_id: id, kind: 'lab', description: title, qty: 1, price: total, sort: 0 });
      pays.forEach(([d, amount], i) => add('payments', { project_id: id, paid_on: daysAgo(d), note: i ? 'Final payment' : 'Deposit', amount }));
      add('expenses', { project_id: id, spent_on: daysAgo(ago - 3), description: 'Materials and subs', category: '', vendor: 'Supplier (example)', amount: cost, tax_cat: 'materials' });
      add('steps', { project_id: id, title: 'Final walk and photos', done: true, due_date: daysAgo(pays[1][0]), sort: 0 });
    });
    add('tasks', { project_id: p1, title: 'Photos of the deck framing for the Walkers', assigned_to: U.contractor, due_date: day(0), done: false });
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
