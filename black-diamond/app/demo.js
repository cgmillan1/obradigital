/* Demo mode: the whole app runs in the browser with sample data and no Supabase.
   Open admin.html?demo (as admin), ?demo=manager, ?demo=contractor, or proyecto.html?demo for the client view.
   Data lives in sessionStorage, so each visitor gets a fresh copy. It mirrors the real permissions:
   a contractor sees only assigned projects and never money. Used to sell the app and to test the UI. */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.has('demo')) return;
  if (/proyecto/.test(location.pathname) && !q.get('p')) { q.set('p', 'demo-token-1'); try { history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); } catch (_) {} }
  const asRole = ['admin', 'manager', 'contractor'].includes(q.get('demo')) ? q.get('demo') : 'admin';
  const KEY = 'app-bd-demo-v1', MONEY = ['items', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'documents'];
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
      settings: [{ owner: U.admin, company: B.name, contact_name: 'Office (example)', phone: '(385) 231-8571', email: 'office@example.com', legal_name: B.name, license_no: '12345-5501', address: 'Murray, UT 84107', warranty: 'Workmanship warranty (example): 2 years on hardscapes', extra_terms: 'Hidden conditions found during excavation (rock, old footings, buried lines) are priced as a change order before we continue.', share_pct: 0, google_review_url: 'https://g.page/r/example/review', pay_link: '', pay_note: 'Card, ACH or check. Financing available for qualifying projects.' }],
      team: [
        { user_id: U.admin, name: 'Owner (example)', email: 'owner@example.com', role: 'admin', active: true, created_at: now() },
        { user_id: U.manager, name: 'Team Lead (example)', email: 'lead@example.com', role: 'manager', active: true, created_at: now() },
        { user_id: U.contractor, name: 'Crew Member (example)', email: 'crew@example.com', role: 'contractor', active: true, created_at: now() }],
      projects: [
        { id: p1, owner: U.admin, assigned_to: U.contractor, crew: [U.manager], client_token: 'demo-token-1', client_name: 'Harper Family (example)', client_phone: '8015550199', client_email: 'harper@example.com', title: 'Backyard outdoor living: fire feature, waterfall and lighting', service: 'outdoor', details: 'Belgard paver patio, block retaining walls with cap lighting, gas fire feature, scupper waterfall, drip irrigation and low voltage lighting on a smart transformer.', address: 'Draper, UT', start_date: day(-16), end_date: day(14), status: 'progress', tax_rate: 7.25, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p2, owner: U.admin, assigned_to: null, crew: [U.manager], client_token: 'demo-token-2', client_name: 'Nelson Home (example)', client_phone: '8015550142', client_email: '', title: 'Front yard water-wise conversion', service: 'irrigation', details: 'Remove lawn, drip zones, boulders, mulch and water-wise plants. Rebate paperwork included.', address: 'South Jordan, UT', start_date: day(8), end_date: day(18), status: 'estimate_sent', tax_rate: 7.25, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p3, owner: U.admin, assigned_to: U.contractor, crew: [], client_token: 'demo-token-3', client_name: 'Kimball Family (example)', client_phone: '', client_email: '', title: 'Terrace, retaining walls and hot tub pad', service: 'hardscape', details: 'Tiered block walls, paver terrace, hot tub pad and step lights.', address: 'Layton, UT', start_date: day(-70), end_date: day(-20), status: 'done', completed_at: new Date(Date.now() - 20 * 864e5).toISOString(), tax_rate: 7.25, review_status: 'approved', contract_amount: 0, created_at: now() }],
      leads: [
        { id: uid(), owner: U.admin, name: 'Laura Mendez (example)', phone: '8015550111', email: '', city: 'Murray', service: 'design', message: 'Queremos un diseño completo para el patio de atrás, con fogata y luces.', lang: 'es', status: 'new', photos: ['demo/aerial-patio'], sms_consent_at: now(), notes: '', created_at: now() },
        { id: uid(), owner: U.admin, name: 'Mike Turner (example)', phone: '8015550142', email: 'mike.t@example.com', city: 'Sandy', service: 'hardscape', message: 'Old cinder block wall is leaning, need a new retaining wall and patio.', lang: 'en', status: 'contacted', photos: [], notes: 'Site visit booked Thursday.', next_follow_up: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10), last_contact_at: new Date(Date.now() - 4 * 864e5).toISOString(), created_at: new Date(Date.now() - 6 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Ana Rodriguez (example)', phone: '3855550177', email: '', city: 'Holladay', service: 'lighting', message: 'Landscape lighting for the front and back yard.', lang: 'en', status: 'quoted', quote_amount: 8900, photos: [], notes: 'Sent two fixture packages.', next_follow_up: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), created_at: new Date(Date.now() - 8 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Greg Hall (example)', phone: '8015550190', email: '', city: 'Bountiful', service: 'outdoor', message: 'Pergola and outdoor kitchen, maybe next spring.', lang: 'en', status: 'lost', lost_reason: 'Postponed to next year', photos: [], notes: '', created_at: new Date(Date.now() - 20 * 864e5).toISOString() }
      ],
      templates: []
    };
    CHILD.forEach(t => db[t] = []);
    const add = (t, r) => db[t].push({ id: uid(), created_at: now(), ...r });
    [['lab', 'Excavation, grading and drainage', 1, 6800], ['mat', 'Belgard pavers and base (sq ft)', 820, 14.5], ['lab', 'Retaining walls with caps', 1, 11900], ['lab', 'Fire feature and scupper waterfall', 1, 9400], ['mat', 'Landscape lighting package', 1, 5600], ['lab', 'Drip irrigation and planting', 1, 4300]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p1, kind, description, qty, price, sort: i }));
    [['lab', 'Lawn removal and drip conversion', 1, 7200], ['mat', 'Boulders, mulch and plants', 1, 4800]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p2, kind, description, qty, price, sort: i }));
    [['Design approved and utilities marked', true, day(-15)], ['Excavation, grading and drainage', true, day(-10)], ['Retaining walls and caps', true, day(-4)], ['Pavers, fire feature and waterfall', false, day(4)], ['Lighting, irrigation and planting', false, day(10)], ['Final walk and care review', false, day(14)]].forEach(([title, done, due_date], i) => add('steps', { project_id: p1, title, done, due_date, sort: i }));
    [['Belgard pavers', 820, 'sq ft', true], ['Wall block and caps', 340, 'units', true], ['Path and wall lights', 26, 'fixtures', false]].forEach(([name, qty, unit, purchased], i) => add('materials', { project_id: p1, name, qty, unit, purchased, purchased_on: purchased ? day(-12) : null, sort: i }));
    add('payments', { project_id: p1, paid_on: day(-17), note: 'Deposit 30%', amount: 15500 });
    add('payments', { project_id: p1, paid_on: day(-5), note: 'Walls complete', amount: 15500 });
    add('payments', { project_id: p3, paid_on: day(-68), note: 'Deposit', amount: 14000 });
    add('payments', { project_id: p3, paid_on: day(-20), note: 'Final payment', amount: 32000 });
    [['lab', 'Tiered walls and terrace', 1, 38000], ['mat', 'Step lights and hot tub pad', 1, 8000]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p3, kind, description, qty, price, sort: i }));
    [['Terrace lit up at night', 'lit-terrace'], ['Fire pit and walls', 'fire-pit-walls'], ['Hammock garden', 'hammock-lights']].forEach(([caption, f], i) => add('photos', { project_id: p3, path: `demo/${f}`, caption, kind: 'after', shared: true, taken_at: new Date(Date.now() - (21 + i) * 864e5).toISOString() }));
    [['Before: bare yard and slope', 'court-construction', 'before', -15], ['Walls and drainage in', 'aerial-driveway', 'progress', -9], ['Patio layout from above', 'aerial-patio', 'progress', -4], ['Fire feature test burn', 'fire-water-feature', 'progress', -1]].forEach(([caption, f, kind, d]) => add('photos', { project_id: p1, path: `demo/${f}`, caption, kind, shared: true, taken_at: new Date(Date.now() + d * 864e5).toISOString() }));
    ['Walls and terrace', 'Lighting, hot tub pad and final walk'].forEach((title, i) => add('steps', { project_id: p3, title, done: true, due_date: day(-35 + i * 12), sort: i }));
    add('change_orders', { project_id: p1, title: 'Add 4 cap lights on the upper wall', details: 'Client asked for the upper wall to match the lower one at night.', kind: 'mat', amount: 780, status: 'pending' });
    [['Deposit 30%', 15500], ['Walls complete', 15500], ['Patio and features complete', 13000], ['Final walk', 7720]].forEach(([label, amount], i) => add('milestones', { project_id: p1, label, amount, sort: i }));
    add('budget', { project_id: p1, category: 'Materials', amount: 22000, sort: 0 });
    add('expenses', { project_id: p1, spent_on: day(-12), description: 'Pavers, wall block and base', category: 'Materials', vendor: 'Stone supply (example)', amount: 14200, tax_cat: 'materials' });
    add('expenses', { project_id: p1, spent_on: day(-11), description: 'Mini excavator, one week', category: 'Equipment', vendor: 'Equipment rental (example)', amount: 1650, tax_cat: 'equipment' });
    add('updates', { project_id: p1, body: 'Walls are done and capped. Pavers start tomorrow, then we set the fire feature. Photos are up.', photos: [] });
    add('comments', { project_id: p1, author: 'client', name: 'Mrs. Harper', body: 'Love the walls! Can we add lights on the upper wall too?', seen: false });
    add('comments', { project_id: p1, author: 'contractor', name: 'Team lead', body: 'Yes, I sent a change for 4 cap lights. Approve it on your page and we add them with the rest.', seen: true });
    /* past jobs so the owner dashboard has six months of history */
    const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    [['Full backyard renovation', 'construction', 'Olympus Cove Rental (example)', 'Millcreek, UT', 160, 62000, [[152, 18600], [118, 43400]], 38500],
     ['Landscape lighting package', 'lighting', 'Reed Family (example)', 'Cottonwood Heights, UT', 100, 9200, [[95, 2800], [62, 6400]], 4100],
     ['Water-wise front yard', 'irrigation', 'Daybreak Home (example)', 'South Jordan, UT', 44, 14800, [[40, 4400], [12, 10400]], 8300]
    ].forEach(([title, service, client_name, address, ago, total, pays, cost], k) => {
      const id = uid();
      db.projects.push({ id, owner: U.admin, assigned_to: k % 2 ? U.contractor : null, crew: [], client_token: 'demo-old-' + k, client_name, client_phone: '', client_email: '', title, service, details: '', address, start_date: daysAgo(ago), end_date: daysAgo(Math.max(1, pays[1][0] - 2)), status: 'done', completed_at: new Date(Date.now() - pays[1][0] * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: new Date(Date.now() - ago * 864e5).toISOString() });
      add('items', { project_id: id, kind: 'lab', description: title, qty: 1, price: total, sort: 0 });
      pays.forEach(([d, amount], i) => add('payments', { project_id: id, paid_on: daysAgo(d), note: i ? 'Final payment' : 'Deposit', amount }));
      add('expenses', { project_id: id, spent_on: daysAgo(ago - 3), description: 'Materials and crew', category: '', vendor: 'Stone supply (example)', amount: cost, tax_cat: 'materials' });
      add('steps', { project_id: id, title: 'Final walk and care review', done: true, due_date: daysAgo(pays[1][0]), sort: 0 });
    });
    add('tasks', { project_id: p1, title: 'Photos of the wall caps for the client', assigned_to: U.contractor, due_date: day(0), done: false });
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
