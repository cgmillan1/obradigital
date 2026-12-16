/* Demo mode: the whole app runs in the browser with sample data and no Supabase.
   Open admin.html?demo (as admin), ?demo=manager, ?demo=contractor, or proyecto.html?demo for the client view.
   Data lives in sessionStorage, so each visitor gets a fresh copy. It mirrors the real permissions:
   a contractor sees only assigned projects and never money. Used to sell the app and to test the UI. */
(function () {
  const q = new URLSearchParams(location.search);
  if (!q.has('demo')) return;
  if (/proyecto/.test(location.pathname) && !q.get('p')) { q.set('p', 'demo-token-1'); try { history.replaceState(null, '', location.pathname + '?' + q.toString() + location.hash); } catch (_) {} }
  const asRole = ['admin', 'manager', 'contractor'].includes(q.get('demo')) ? q.get('demo') : 'admin';
  const KEY = 'app-bulldog-demo-v2', MONEY = ['items', 'payments', 'milestones', 'change_orders', 'budget', 'expenses', 'documents'];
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
      settings: [{ owner: U.admin, company: B.name, contact_name: 'Office (example)', phone: '(520) 252-3963', email: 'office@example.com', legal_name: B.name, license_no: 'ROC 000000 (example)', address: 'Phoenix, AZ', warranty: '1 year on workmanship (example)', extra_terms: 'Insurance claim: the homeowner authorizes Bulldog Restoration to bill the carrier directly. Deductible is due from the homeowner.', share_pct: 0, google_review_url: 'https://g.page/r/example/review', pay_link: '', pay_note: 'Deductible by card, Zelle or check' }],
      team: [
        { user_id: U.admin, name: 'Owner (example)', email: 'owner@example.com', role: 'admin', active: true, created_at: now() },
        { user_id: U.manager, name: 'Marco (example)', email: 'lead@example.com', role: 'manager', active: true, created_at: now() },
        { user_id: U.contractor, name: 'Luis Tech (example)', email: 'tech@example.com', role: 'contractor', active: true, created_at: now() }],
      projects: [
        { id: p1, owner: U.admin, assigned_to: U.contractor, crew: [U.manager], client_token: 'demo-token-1', client_name: 'Rivera Family (example)', client_phone: '6025550199', client_email: 'rivera@example.com', title: 'Kitchen supply line burst', service: 'water', details: 'Supply line under the sink, ~400 sq ft. Flood cut at 2 ft, flooring out, 4 air movers + 1 dehu. Carrier: State Farm (example), claim #SF-000000. Adjuster visit Thursday.', address: '4518 E Cactus Rd, Phoenix, AZ (example)', start_date: day(-6), end_date: day(21), status: 'progress', tax_rate: 8.6, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p2, owner: U.admin, assigned_to: null, crew: [U.manager], client_token: 'demo-token-2', client_name: 'John Smith (example)', client_phone: '4805550142', client_email: '', title: 'Monsoon roof leak, bedroom ceiling', service: 'storm', details: 'Wind lifted tiles, water through the ceiling. Tarp, dry out, new drywall ceiling and paint.', address: 'Mesa, AZ', start_date: day(3), end_date: day(10), status: 'estimate_sent', tax_rate: 8.6, review_status: 'approved', contract_amount: 0, created_at: now() },
        { id: p3, owner: U.admin, assigned_to: U.contractor, crew: [], client_token: 'demo-token-3', client_name: 'Gomez Family (example)', client_phone: '', client_email: '', title: 'Kitchen fire, smoke cleanup and rebuild', service: 'fire', details: 'Soot cleanup, deodorization, new cabinets and paint.', address: 'Chandler, AZ', start_date: day(-60), end_date: day(-20), status: 'done', completed_at: new Date(Date.now() - 20 * 864e5).toISOString(), tax_rate: 8.6, review_status: 'approved', contract_amount: 0, created_at: now() }],
      leads: [
        { id: uid(), owner: U.admin, name: 'Laura Mendez (example)', phone: '6025550111', email: '', city: 'Phoenix', service: 'water', message: 'Se rompió una tubería debajo del lavabo, hay agua en el piso.', lang: 'es', status: 'new', photos: ['demo/water-containment'], sms_consent_at: now(), notes: '', created_at: now() },
        { id: uid(), owner: U.admin, name: 'Mike Turner (example)', phone: '4805550142', email: 'mike.t@example.com', city: 'Scottsdale', service: 'remodel', message: 'Want to redo the master bath, walk-in shower.', lang: 'en', status: 'contacted', photos: [], notes: 'Walkthrough booked after 5 pm.', next_follow_up: new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10), last_contact_at: new Date(Date.now() - 4 * 864e5).toISOString(), created_at: new Date(Date.now() - 6 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Ana Rodriguez (example)', phone: '6235550177', email: '', city: 'Glendale', service: 'storm', message: 'Monsoon took part of the patio cover and the ceiling is stained.', lang: 'en', status: 'quoted', quote_amount: 6800, photos: [], notes: 'Estimate sent to carrier and homeowner.', next_follow_up: new Date(Date.now() + 2 * 864e5).toISOString().slice(0, 10), created_at: new Date(Date.now() - 8 * 864e5).toISOString() },
        { id: uid(), owner: U.admin, name: 'Greg Hall (example)', phone: '4805550190', email: '', city: 'Tempe', service: 'fire', message: 'Smoke smell after a small kitchen fire.', lang: 'en', status: 'lost', lost_reason: 'Insurance chose another vendor', photos: [], notes: '', created_at: new Date(Date.now() - 20 * 864e5).toISOString() }
      ],
      templates: []
    };
    CHILD.forEach(t => db[t] = []);
    const add = (t, r) => db[t].push({ id: uid(), created_at: now(), ...r });
    [['lab', 'Water extraction (400 sq ft)', 1, 1150], ['lab', 'Structural drying, 4 days (equipment + monitoring)', 4, 620], ['lab', 'Flood cut, tear out and debris removal', 1, 1980], ['mat', 'Antimicrobial application', 650, 0.45]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p1, kind, description, qty, price, sort: i }));
    [['lab', 'Tarp and dry out', 1, 650], ['lab', 'New drywall ceiling, texture and paint', 1, 1900]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p2, kind, description, qty, price, sort: i }));
    [['Leak stopped and water extracted', true, day(-6)], ['Photos and moisture readings for the claim', true, day(-6)], ['Drying: daily moisture readings', true, day(-2)], ['Dry standard reached, equipment pickup', false, day(1)], ['Rebuild: drywall, paint, flooring', false, day(14)], ['Final walkthrough', false, day(21)]].forEach(([title, done, due_date], i) => add('steps', { project_id: p1, title, done, due_date, sort: i }));
    [['Air movers', 4, 'units', true], ['Dehumidifier', 1, 'unit', true], ['Drywall 1/2"', 22, 'sheets', false]].forEach(([name, qty, unit, purchased], i) => add('materials', { project_id: p1, name, qty, unit, purchased, purchased_on: purchased ? day(-6) : null, sort: i }));
    add('payments', { project_id: p1, paid_on: day(-5), note: 'Deductible', amount: 1000 });
    add('payments', { project_id: p3, paid_on: day(-45), note: 'Deductible', amount: 1000 });
    add('payments', { project_id: p3, paid_on: day(-20), note: 'Insurance payment (example)', amount: 8200 });
    [['lab', 'Soot cleanup and deodorization', 1, 3600], ['mat', 'Cabinets, paint and finishes', 1, 6400]].forEach(([kind, description, qty, price], i) => add('items', { project_id: p3, kind, description, qty, price, sort: i }));
    [['Kitchen finished', 'kitchen-remodel'], ['Accent wall finished', 'accent-wall'], ['Garage framing done', 'garage-framing']].forEach(([caption, f], i) => add('photos', { project_id: p3, path: `demo/${f}`, caption, kind: 'after', shared: true, taken_at: new Date(Date.now() - (21 + i) * 864e5).toISOString() }));
    [['Containment up', 'water-containment', 'before', -6], ['Air mover on the wet wall', 'drying-kitchen', 'progress', -5], ['Ceiling covered and protected', 'ceiling-repair', 'progress', -4], ['Bath opened to the studs, new tub set', 'bath-rough-in', 'progress', -1]].forEach(([caption, f, kind, d]) => add('photos', { project_id: p1, path: `demo/${f}`, caption, kind, shared: true, taken_at: new Date(Date.now() + d * 864e5).toISOString() }));
    ['Cleanup and deodorization', 'Rebuild and final walkthrough'].forEach((title, i) => add('steps', { project_id: p3, title, done: true, due_date: day(-30 + i * 9), sort: i }));
    add('change_orders', { project_id: p1, title: 'Replace baseboards in the hall', details: 'Baseboards swelled. Adjuster approved replacement.', kind: 'mat', amount: 640, status: 'pending' });
    [['Deductible', 1000], ['Insurance: mitigation', 5600], ['Insurance: rebuild', 7400]].forEach(([label, amount], i) => add('milestones', { project_id: p1, label, amount, sort: i }));
    add('budget', { project_id: p1, category: 'Rebuild materials', amount: 3000, sort: 0 });
    add('expenses', { project_id: p1, spent_on: day(-4), description: 'Drywall and mud', category: 'Rebuild materials', vendor: 'Home Depot', amount: 410, tax_cat: 'materials' });
    add('updates', { project_id: p1, body: 'Day 4: moisture readings are almost at dry standard. We expect to pick up the equipment tomorrow.', photos: [] });
    add('comments', { project_id: p1, author: 'client', name: 'Mrs. Rivera', body: 'Thank you! Did the adjuster get the photos?', seen: false });
    add('comments', { project_id: p1, author: 'contractor', name: 'Marco', body: 'Yes, moisture map and photos went to State Farm this morning.', seen: true });
    /* past jobs so the owner dashboard has six months of history */
    const daysAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
    [['Water heater leak, laundry and hall', 'water', 'Nguyen Family (example)', 'Mesa, AZ', 160, 7800, [[152, 1000], [118, 6800]], 2100],
     ['Monsoon roof leak and ceiling repair', 'storm', 'Parker Home (example)', 'Gilbert, AZ', 100, 5200, [[95, 1000], [62, 4200]], 1250],
     ['Master bath remodel', 'remodel', 'Chen Family (example)', 'Scottsdale, AZ', 44, 12600, [[40, 2000], [12, 10600]], 5200]
    ].forEach(([title, service, client_name, address, ago, total, pays, cost], k) => {
      const id = uid();
      db.projects.push({ id, owner: U.admin, assigned_to: k % 2 ? U.contractor : null, crew: [], client_token: 'demo-old-' + k, client_name, client_phone: '', client_email: '', title, service, details: '', address, start_date: daysAgo(ago), end_date: daysAgo(Math.max(1, pays[1][0] - 2)), status: 'done', completed_at: new Date(Date.now() - pays[1][0] * 864e5).toISOString(), tax_rate: 0, review_status: 'approved', contract_amount: 0, created_at: new Date(Date.now() - ago * 864e5).toISOString() });
      add('items', { project_id: id, kind: 'lab', description: title, qty: 1, price: total, sort: 0 });
      pays.forEach(([d, amount], i) => add('payments', { project_id: id, paid_on: daysAgo(d), note: i ? 'Insurance payment (example)' : 'Deductible', amount }));
      add('expenses', { project_id: id, spent_on: daysAgo(ago - 3), description: 'Materials and equipment', category: '', vendor: 'Home Depot', amount: cost, tax_cat: 'materials' });
      add('steps', { project_id: id, title: 'Final walkthrough', done: true, due_date: daysAgo(pays[1][0]), sort: 0 });
    });
    add('tasks', { project_id: p1, title: 'Log moisture readings, rooms 1 to 3', assigned_to: U.contractor, due_date: day(0), done: false });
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
