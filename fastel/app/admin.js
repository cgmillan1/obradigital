/* Fastel team admin demo: orders, installs, customers, tickets, network, billing, communities, demand and plans. Sample data only. */
(() => {
  const KEY = 'fastel-demo-admin-v1';
  /* ---------- sample data ---------- */
  const FN = ['Maria', 'James', 'Ana', 'Tyler', 'Sofia', 'Brandon', 'Emily', 'Luis', 'Hannah', 'Carlos', 'Megan', 'Kevin', 'Lucia', 'Jordan', 'Ashley', 'Diego', 'Rachel', 'Ethan', 'Camila', 'Nathan', 'Olivia', 'Marco', 'Grace', 'Isaac'];
  const LN = ['Lopez', 'Hansen', 'Reyes', 'Christensen', 'Morales', 'Jensen', 'Larsen', 'Garcia', 'Peterson', 'Silva', 'Anderson', 'Nielsen', 'Torres', 'Young', 'Smith', 'Ramirez', 'Olsen', 'Clark'];
  const PROPS = [
    { n: 'Corner Canyon Flats', city: 'Draper', units: 240, act: 214, bulk: true, renew: '2028-03', up: 99.99 },
    { n: 'Wadsworth Park Lofts', city: 'Draper', units: 168, act: 131, bulk: false, renew: '2027-09', up: 99.97 },
    { n: 'Lone Peak Commons', city: 'Draper', units: 312, act: 296, bulk: true, renew: '2029-01', up: 99.99 },
    { n: 'Jordan River Townhomes', city: 'South Jordan', units: 96, act: 58, bulk: false, renew: '2027-05', up: 99.92 },
    { n: 'Sandy Station Apartments', city: 'Sandy', units: 204, act: 177, bulk: true, renew: '2028-11', up: 99.98 },
    { n: 'Traverse Ridge (building)', city: 'Lehi', units: 180, act: 0, bulk: true, renew: '2031-06', up: null }
  ].map(p => ({ ...p, n: p.n + ' (example)' }));
  const AREAS = [
    { n: 'Draper North', olt: 'OLT-DR1', subs: 1180, util: 41, st: 'ok' }, { n: 'Draper South', olt: 'OLT-DR2', subs: 964, util: 58, st: 'ok' },
    { n: 'Sandy', olt: 'OLT-SA1', subs: 702, util: 83, st: 'warn' }, { n: 'South Jordan', olt: 'OLT-SJ1', subs: 636, util: 36, st: 'ok' },
    { n: 'Lehi (building now)', olt: 'OLT-LE1', subs: 0, util: 0, st: 'build' }
  ];
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280; const pick = a => a[Math.floor(rnd() * a.length)];
  function base() {
    const plans = F.PLANS();
    const custs = [...Array(42)].map((_, i) => {
      const p = PROPS[i % 5], home = i % 3 === 0 ? 'house' : 'apt', pl = pick(['p500', 'gig', 'gig', 'gig', 'g2']);
      const price = (plans.find(x => x.id === pl) || plans[1])[home];
      const st = i === 4 || i === 17 ? 'past' : i === 23 ? 'susp' : 'active';
      return { id: 10400 + i, n: pick(FN) + ' ' + pick(LN) + ' (example)', home, plan: pl, mrr: price, prop: home === 'apt' ? p.n : null,
        addr: home === 'apt' ? `${p.city}, Unit ${r(100, 420)}` : `${r(11, 14)}${r(100, 900)} S ${pick(['Fort St', 'Lone Peak Pkwy', '700 E', 'Highland Dr', '1300 E'])}, ${p.city}`,
        st, bal: st === 'past' ? price * 2 : 0, since: F.ago(r(20, 900)), auto: rnd() > .25, online: st !== 'susp', dev: r(4, 22), phone: `(801) 555-0${r(100, 199)}` };
    });
    custs[0] = { ...custs[0], n: 'Maria Lopez (example)', home: 'apt', plan: 'gig', mrr: 60, prop: PROPS[0].n, addr: 'Draper, Unit 214', st: 'active', bal: 0, auto: true, dev: 8 };
    const stg = ['new', 'sched', 'route', 'done', 'active'];
    const orders = [...Array(11)].map((_, i) => ({ id: 7710 + i, n: pick(FN) + ' ' + pick(LN) + ' (example)', addr: i % 2 ? `${PROPS[i % 5].n.replace(' (example)', '')}, Unit ${r(100, 400)}` : `${r(11, 14)}${r(100, 900)} S ${pick(['Fort St', 'Highland Dr', '1300 E'])}, ${pick(['Draper', 'Sandy', 'South Jordan'])}`,
      plan: pick(['gig', 'gig', 'p500', 'g2']), stage: stg[i % 5], slot: `${F.date(F.ago(-(i % 4) - 1), { weekday: 'short', month: 'short', day: 'numeric' })} · ${pick(['8-10 am', '10-12 pm', '1-3 pm', '3-5 pm'])}`, tech: pick(['Dustin (example)', 'Raul (example)', 'Unassigned']), src: pick(['Website', 'Website', 'Phone', 'Property']), at: F.ago(i % 6, r(1, 9)) }));
    const tickets = [
      { id: 4821, cust: 'Maria Lopez (example)', subj: 'Weak Wi-Fi in the back bedroom', pr: 'normal', st: 'waiting', ag: 'Jake (example)', at: F.ago(5), sla: 'ok' },
      { id: 4855, cust: pick(FN) + ' ' + pick(LN) + ' (example)', subj: 'Internet down since this morning', pr: 'high', st: 'open', ag: 'Unassigned', at: F.ago(0, 2), sla: 'warn' },
      { id: 4852, cust: pick(FN) + ' ' + pick(LN) + ' (example)', subj: 'Gaming lag at night', pr: 'normal', st: 'open', ag: 'Jake (example)', at: F.ago(0, 7), sla: 'ok' },
      { id: 4849, cust: pick(FN) + ' ' + pick(LN) + ' (example)', subj: 'Charged twice this month', pr: 'high', st: 'open', ag: 'Laura (example)', at: F.ago(1, 3), sla: 'bad' },
      { id: 4846, cust: pick(FN) + ' ' + pick(LN) + ' (example)', subj: 'Moving to Sandy on Jan 10', pr: 'low', st: 'open', ag: 'Laura (example)', at: F.ago(1, 8), sla: 'ok' },
      { id: 4840, cust: 'Sandy Station Apartments (example)', subj: 'Clubhouse Wi-Fi slow', pr: 'normal', st: 'open', ag: 'Unassigned', at: F.ago(2), sla: 'warn' },
      { id: 4831, cust: pick(FN) + ' ' + pick(LN) + ' (example)', subj: 'Change Wi-Fi password', pr: 'low', st: 'solved', ag: 'Jake (example)', at: F.ago(3), sla: 'ok' }
    ];
    return { custs, orders, tickets, props: PROPS, areas: AREAS, inc: [{ at: F.ago(1, 9), en: 'Planned upgrade Draper South, 4 min drop at 3:12 am', done: true }] };
  }
  const S = F.get(KEY, null) || base();
  const save = () => F.set(KEY, S);
  const leads = () => F.get('fastel-demo-leads', []);
  let tab = (location.hash || '#today').slice(1).split('?')[0], chartOpt = { m: 'subs', r: 12, seg: 'all' }, q = '';
  const plans = () => F.PLANS(), P = id => plans().find(p => p.id === id) || plans()[1];

  /* ---------- shell ---------- */
  const SEC = [
    ['today', 'grid', () => T('Today', 'Hoy')], ['orders', 'truck', () => T('Orders & installs', 'Pedidos e instalaciones'), () => S.orders.filter(o => o.stage === 'new').length + leads().filter(l => l.type === 'order').length],
    ['custs', 'users', () => T('Customers', 'Clientes')], ['tickets', 'ticket', () => T('Support', 'Soporte'), () => S.tickets.filter(t => t.st === 'open').length],
    ['net', 'net', () => T('Network', 'Red')], ['billing', 'money', () => T('Billing', 'Facturación')], ['props', 'bld', () => T('Communities', 'Comunidades')],
    ['demand', 'map', () => T('Demand & leads', 'Demanda y prospectos'), () => leads().filter(l => l.type !== 'order').length], ['plans', 'tag', () => T('Plans & prices', 'Planes y precios')]
  ];
  function shell() {
    $('#side').innerHTML = `<h6>${T('Run the ISP', 'Operación')}</h6>` + SEC.map(([k, ic, l, c], i) => `${i === 4 ? `<h6>${T('Network & money', 'Red y dinero')}</h6>` : i === 6 ? `<h6>${T('Growth', 'Crecimiento')}</h6>` : ''}<button type="button" data-go="${k}" ${tab === k ? 'aria-current="page"' : ''}>${F.svg(ic)}<span>${l()}</span>${c && c() ? `<span class="cnt">${c()}</span>` : ''}</button>`).join('');
    const mob = ['today', 'orders', 'custs', 'tickets'];
    $('#mnav').innerHTML = mob.map(k => { const s = SEC.find(x => x[0] === k); return `<button type="button" data-go="${k}" ${tab === k ? 'aria-current="page"' : ''}>${F.svg(s[1])}<span>${s[2]().split(' ')[0]}</span>${s[3] && s[3]() ? `<i class="badge">${s[3]()}</i>` : ''}</button>`; }).join('') + `<button type="button" data-more>${F.svg('grid')}<span>${T('More', 'Más')}</span></button>`;
    $('#demoBar').textContent = T('Demo with sample data. Changes stay in this browser only.', 'Demo con datos de ejemplo. Los cambios se quedan solo en este navegador.');
    $('#teamTag').textContent = T('Team', 'Equipo');
  }
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]'); if (g) { go(g.dataset.go); F.close(); return; }
    if (e.target.closest('[data-more]')) F.sheet(`<h2>${T('All sections', 'Todas las secciones')}</h2><div class="list">${SEC.map(([k, ic, l]) => `<button class="li" type="button" data-go="${k}" style="border-left:0;border-right:0;border-top:0;background:none;cursor:pointer;font:inherit;color:inherit"><span class="av">${F.svg(ic)}</span><span class="t"><b>${l()}</b></span>›</button>`).join('')}</div>`);
  });
  function go(t) { tab = t; history.replaceState(null, '', location.pathname + location.search + '#' + t); render(); scrollTo(0, 0); }
  addEventListener('hashchange', () => { const t = location.hash.slice(1); if (t && t !== tab) { tab = t; render(); } });
  $('#langSlot').append(F.langSeg(() => render()));
  function render() { shell(); const v = $('#view'); v.innerHTML = (V[tab] || V.today)(); bindView(v); }

  const kpi = (label, val, d, up, go, help) => `<button class="kpi" type="button" ${go ? `data-go="${go}"` : ''}><small>${label}${help ? ` <span class="help" data-help="${F.esc(help)}" role="button" aria-label="?">?</span>` : ''}</small><b>${val}</b><span class="d ${up ? 'up' : 'down'}">${d}</span></button>`;
  const stPill = s => ({ active: `<span class="pill ok">${T('Active', 'Activo')}</span>`, past: `<span class="pill bad">${T('Past due', 'Atrasado')}</span>`, susp: `<span class="pill n">${T('Suspended', 'Suspendido')}</span>` })[s];
  const stageL = () => ({ new: T('New order', 'Pedido nuevo'), sched: T('Scheduled', 'Agendado'), route: T('Tech en route', 'Técnico en camino'), done: T('Installed', 'Instalado'), active: T('Active, welcome sent', 'Activo, bienvenida enviada') });

  /* ---------- views ---------- */
  const V = {
    today() {
      const web = leads().filter(l => l.type === 'order').length, openT = S.tickets.filter(t => t.st === 'open').length, out = F.outage();
      return `<div class="ph"><div class="grow"><h1>${T('Good morning', 'Buenos días')}</h1><span class="muted">${F.date(new Date().toISOString(), { weekday: 'long', month: 'long', day: 'numeric' })}</span></div>
        <button class="btn btn-o btn-sm" type="button" data-act="neworder">${F.svg('plus')}${T('New order', 'Pedido nuevo')}</button><button class="btn btn-n btn-sm" type="button" data-act="outage">${F.svg('mega')}${out ? T('Update outage', 'Actualizar falla') : T('Post outage notice', 'Publicar aviso de falla')}</button></div>
      <div class="card start"><h3>${T('Start here', 'Empieza aquí')}</h3><p class="muted" style="margin:0">${T('Your whole internet company on one screen: new orders from the website land in Orders, customer questions in Support, and if something breaks you post one notice and every affected customer sees it in their app. Tap any number to see the detail.', 'Toda tu compañía de internet en una pantalla: los pedidos de la web llegan a Pedidos, las preguntas de clientes a Soporte, y si algo falla publicas un aviso y cada cliente afectado lo ve en su app. Toca cualquier número para ver el detalle.')}</p></div>
      ${out ? `<div class="card" style="background:var(--badb);border-color:#F3B4B4"><b style="color:var(--bad)">${T('Outage notice is live', 'Aviso de falla activo')}:</b> ${F.esc(out.area)} · ${T('ETA', 'Estimado')} ${F.esc(out.eta)} · ${out.n} ${T('customers notified', 'clientes avisados')} <button class="btn btn-g btn-sm" type="button" data-act="resolve" style="margin-left:8px">${T('Mark fixed', 'Marcar resuelto')}</button></div>` : ''}
      <div class="kpis">
        ${kpi(T('Active customers', 'Clientes activos'), '3,482', T('+64 this month', '+64 este mes'), 1, 'custs', T('Accounts with service turned on today. Sample number.', 'Cuentas con servicio activo hoy. Número de ejemplo.'))}
        ${kpi(T('Monthly revenue', 'Ingreso mensual'), '$221,860', T('+3.1% vs last month', '+3.1% vs mes pasado'), 1, 'billing', T('Recurring monthly revenue (MRR) from all plans.', 'Ingreso recurrente mensual (MRR) de todos los planes.'))}
        ${kpi(T('Installs this week', 'Instalaciones esta semana'), 38 + web, `${web ? web + T(' new from website', ' nuevas de la web') : T('6 today', '6 hoy')}`, 1, 'orders')}
        ${kpi(T('Open tickets', 'Reportes abiertos'), openT, T('1 past its time goal', '1 pasado de tiempo'), 0, 'tickets', T('Questions or problems still waiting on your team.', 'Preguntas o problemas que esperan a tu equipo.'))}
        ${kpi(T('Network uptime', 'Red en línea'), '99.98%', T('Last 30 days', 'Últimos 30 días'), 1, 'net')}
        ${kpi(T('Cancellations', 'Cancelaciones'), '0.9%', T('Monthly churn, down from 1.2%', 'Mensual, bajó de 1.2%'), 1, 'custs', T('Share of customers who cancelled this month.', 'Porcentaje de clientes que cancelaron este mes.'))}
        ${kpi(T('Past due', 'Atrasados'), '$4,310', T('27 accounts', '27 cuentas'), 0, 'billing')}
        ${kpi(T('Waitlist', 'Lista de espera'), 1214 + leads().filter(l => l.type !== 'order').length, T('Lehi leads the list', 'Lehi va primero'), 1, 'demand')}
      </div>
      <div class="cols"><div class="card"><h3>${T('Growth', 'Crecimiento')}<span class="seg" role="group">${[['subs', T('Customers', 'Clientes')], ['mrr', T('Revenue', 'Ingreso')], ['churn', T('New vs cancels', 'Altas vs bajas')], ['tix', T('Tickets', 'Reportes')]].map(([k, l]) => `<button type="button" data-cm="${k}" aria-pressed="${chartOpt.m === k}">${l}</button>`).join('')}</span></h3>
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px"><span class="seg">${[6, 12].map(n => `<button type="button" data-cr="${n}" aria-pressed="${chartOpt.r === n}">${n} ${T('months', 'meses')}</button>`).join('')}</span><span class="seg">${[['all', T('All', 'Todos')], ['house', T('Homes', 'Casas')], ['apt', T('Apartments', 'Apartamentos')]].map(([k, l]) => `<button type="button" data-cs="${k}" aria-pressed="${chartOpt.seg === k}">${l}</button>`).join('')}</span></div>
          <canvas class="chart" id="chart" aria-label="Chart"></canvas></div>
        <div><div class="card"><h3>${T('Installs today', 'Instalaciones hoy')}</h3><div class="list">${S.orders.filter(o => o.stage === 'sched' || o.stage === 'route').slice(0, 4).map(o => `<div class="li"><span class="av">${F.svg('truck')}</span><span class="t"><b>${F.esc(o.n)}</b><span>${F.esc(o.slot.split('·')[1] || '')} · ${F.esc(o.tech)}</span></span><span class="pill ${o.stage === 'route' ? 'o' : ''}">${stageL()[o.stage]}</span></div>`).join('')}</div></div>
          <div class="card"><h3>${T('Needs attention', 'Necesita atención')}</h3><div class="list">
            <button class="li" type="button" data-go="net" style="border-left:0;border-right:0;border-top:0;background:none;cursor:pointer;font:inherit;color:inherit"><span class="av" style="background:var(--warnb);color:var(--warn)">${F.svg('alert')}</span><span class="t"><b>${T('Sandy OLT at 83% at night', 'OLT de Sandy al 83% en la noche')}</b><span>${T('Plan more capacity before it slows down', 'Planea más capacidad antes de que se ponga lento')}</span></span></button>
            <button class="li" type="button" data-go="tickets" style="border-left:0;border-right:0;border-top:0;background:none;cursor:pointer;font:inherit;color:inherit"><span class="av" style="background:var(--badb);color:var(--bad)">${F.svg('ticket')}</span><span class="t"><b>${T('Ticket #4849 past its time goal', 'Reporte #4849 pasado de tiempo')}</b><span>${T('Charged twice, high priority', 'Cobro doble, prioridad alta')}</span></span></button>
            <button class="li" type="button" data-go="props" style="border-left:0;border-right:0;border-top:0;background:none;cursor:pointer;font:inherit;color:inherit"><span class="av">${F.svg('bld')}</span><span class="t"><b>${T('Jordan River Townhomes: 60% activated', 'Jordan River Townhomes: 60% activado')}</b><span>${T('38 units without service, send a promo', '38 unidades sin servicio, manda una promo')}</span></span></button>
          </div></div></div></div>`;
    },
    orders() {
      const web = leads().filter(l => l.type === 'order').map((l, i) => ({ id: 'W' + (i + 1), n: l.name || T('Website customer', 'Cliente de la web'), addr: l.address || '', plan: l.plan, stage: 'new', slot: l.slot || '', tech: 'Unassigned', src: 'Website', at: l.at, web: 1 }));
      const all = [...web, ...S.orders];
      return `<div class="ph"><div class="grow"><h1>${T('Orders & installs', 'Pedidos e instalaciones')}</h1><span class="muted">${T('From the website order to the welcome text, in one board.', 'Del pedido en la web al mensaje de bienvenida, en un solo tablero.')}</span></div><button class="btn btn-o btn-sm" type="button" data-act="neworder">${F.svg('plus')}${T('New order', 'Pedido nuevo')}</button></div>
        ${web.length ? `<div class="card start"><b>${web.length} ${T('order(s) just came in from the website', 'pedido(s) acaban de llegar de la web')}</b> <span class="muted">${T('(the one you placed on the site)', '(el que hiciste en el sitio)')}</span></div>` : ''}
        <div class="kan">${Object.entries(stageL()).map(([k, l]) => { const c = all.filter(o => o.stage === k); return `<div class="kcol" data-stage="${k}"><h4>${l}<span>${c.length}</span></h4>${c.map(o => `<div class="kc ${o.web ? 'web' : ''}" data-order="${o.id}" tabindex="0" role="button" ${o.web ? '' : 'draggable="true"'}><b>${F.esc(o.n)}</b><span>${F.esc(o.addr)}</span><div class="row" style="margin-top:6px;justify-content:space-between"><span class="pill">${F.spd(P(o.plan).spd)}</span><span class="small muted">${F.esc(o.src)}</span></div>${o.slot ? `<div class="small muted" style="margin-top:4px">${F.esc(o.slot)}</div>` : ''}</div>`).join('')}</div>`; }).join('')}</div>`;
    },
    custs() {
      const list = S.custs.filter(c => !q || (c.n + c.addr + c.id).toLowerCase().includes(q.toLowerCase()));
      return `<div class="ph"><div class="grow"><h1>${T('Customers', 'Clientes')}</h1><span class="muted">${T('Showing 42 sample accounts of 3,482', 'Mostrando 42 cuentas de ejemplo de 3,482')}</span></div><input class="inp" style="max-width:280px" id="q" value="${F.esc(q)}" placeholder="${T('Search name, address, account', 'Buscar nombre, dirección, cuenta')}"></div>
        <div class="card tw" style="padding:6px 10px"><table class="tbl"><thead><tr><th>${T('Customer', 'Cliente')}</th><th>${T('Address', 'Dirección')}</th><th>${T('Plan', 'Plan')}</th><th>${T('Status', 'Estado')}</th><th>${T('Balance', 'Saldo')}</th><th>${T('Online', 'En línea')}</th></tr></thead>
        <tbody>${list.map(c => `<tr class="click" data-cust="${c.id}"><td><b>${F.esc(c.n)}</b><div class="small muted">#${c.id}</div></td><td>${F.esc(c.addr)}</td><td>${F.spd(P(c.plan).spd)}<div class="small muted">${F.money(c.mrr)}/${T('mo', 'mes')}</div></td><td>${stPill(c.st)}</td><td>${c.bal ? `<b style="color:var(--bad)">${F.money(c.bal)}</b>` : '$0'}</td><td>${c.online ? `<span class="dot"></span> ${c.dev}` : `<span class="dot bad"></span>`}</td></tr>`).join('')}</tbody></table></div>`;
    },
    tickets() {
      const sl = { ok: ['ok', T('On time', 'A tiempo')], warn: ['warn', T('Due soon', 'Por vencer')], bad: ['bad', T('Late', 'Tarde')] };
      return `<div class="ph"><div class="grow"><h1>${T('Support', 'Soporte')}</h1><span class="muted">${T('Every question from the app, phone and email in one inbox, with a time goal.', 'Cada pregunta de la app, teléfono y correo en una bandeja, con meta de tiempo.')}</span></div></div>
        <div class="kpis">${kpi(T('Open', 'Abiertos'), S.tickets.filter(t => t.st === 'open').length, T('Across all channels', 'En todos los canales'), 1)}${kpi(T('First reply', 'Primera respuesta'), '14 min', T('Median today', 'Mediana hoy'), 1)}${kpi(T('Solved in app', 'Resueltos en la app'), '41%', T('No call needed', 'Sin llamada'), 1, null, T('Customers who fixed it with the app troubleshooter or restart button.', 'Clientes que lo resolvieron con la guía o el botón de reinicio de la app.'))}${kpi(T('Happy after', 'Satisfechos'), '4.8 / 5', T('After-ticket survey', 'Encuesta al cerrar'), 1)}</div>
        <div class="card tw" style="padding:6px 10px"><table class="tbl"><thead><tr><th>#</th><th>${T('Subject', 'Asunto')}</th><th>${T('Customer', 'Cliente')}</th><th>${T('Priority', 'Prioridad')}</th><th>${T('Agent', 'Agente')}</th><th>${T('Time goal', 'Meta')}</th><th></th></tr></thead><tbody>
        ${S.tickets.map(t => `<tr class="click" data-tk="${t.id}"><td>${t.id}</td><td><b>${F.esc(t.subj)}</b><div class="small muted">${F.rel(t.at)}</div></td><td>${F.esc(t.cust)}</td><td><span class="pill ${t.pr === 'high' ? 'bad' : t.pr === 'low' ? 'n' : ''}">${t.pr}</span></td><td>${F.esc(t.ag)}</td><td>${t.st === 'solved' ? `<span class="pill ok">${T('Solved', 'Resuelto')}</span>` : `<span class="pill ${sl[t.sla][0]}">${sl[t.sla][1]}</span>`}</td><td>${t.st === 'waiting' ? `<span class="pill o">${T('Waiting on customer', 'Esperando al cliente')}</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
    },
    net() {
      const out = F.outage();
      return `<div class="ph"><div class="grow"><h1>${T('Network', 'Red')}</h1><span class="muted">${T('Health of every area and building, plus outage notices that reach customers in their app.', 'Salud de cada zona y edificio, y avisos de falla que llegan a los clientes en su app.')}</span></div><button class="btn btn-n btn-sm" type="button" data-act="outage">${F.svg('mega')}${out ? T('Update outage', 'Actualizar falla') : T('Post outage notice', 'Publicar aviso de falla')}</button></div>
        ${out ? `<div class="card" style="background:var(--badb);border-color:#F3B4B4"><b style="color:var(--bad)">${T('Live notice', 'Aviso activo')}:</b> ${F.esc(out.area)}. ${F.esc(F.lang === 'es' ? out.es : out.en)} · ${T('ETA', 'Estimado')} ${F.esc(out.eta)} <button class="btn btn-g btn-sm" type="button" data-act="resolve">${T('Mark fixed and text customers', 'Marcar resuelto y avisar')}</button></div>` : ''}
        <div class="card"><h3>${T('Live traffic', 'Tráfico en vivo')}<span class="small muted">${T('Each moving dot is traffic on that line', 'Cada punto que se mueve es tráfico en esa línea')}</span></h3>${netMap(out)}</div>
        <div class="card tw" style="padding:6px 10px"><table class="tbl"><thead><tr><th>${T('Area', 'Zona')}</th><th>OLT</th><th>${T('Customers', 'Clientes')}</th><th>${T('Peak use', 'Uso pico')}</th><th>${T('Status', 'Estado')}</th></tr></thead><tbody>
          ${S.areas.map(a => `<tr><td><b>${a.n}</b></td><td>${a.olt}</td><td>${a.subs.toLocaleString()}</td><td><div class="row"><div class="util grow"><i class="${a.util > 80 ? 'warn' : ''}" style="width:${a.util}%"></i></div><span class="small">${a.util}%</span></div></td><td>${a.st === 'build' ? `<span class="pill">${T('Building', 'En obra')}</span>` : out && out.area === a.n ? `<span class="pill bad">${T('Outage', 'Falla')}</span>` : a.st === 'warn' ? `<span class="pill warn">${T('Near capacity', 'Cerca del límite')}</span>` : `<span class="pill ok">OK</span>`}</td></tr>`).join('')}</tbody></table></div>
        <div class="card"><h3>${T('Recent events', 'Eventos recientes')}</h3><div class="list">${S.inc.map(i => `<div class="li"><span class="av">${F.svg('net')}</span><span class="t"><b>${F.esc(i.en)}</b><span>${F.rel(i.at)}</span></span><span class="pill ok">${T('Closed', 'Cerrado')}</span></div>`).join('')}</div></div>
        <p class="small muted">${T('In the real app these numbers come from your network gear (OLTs, routers) every few minutes.', 'En la app real estos números vienen de tu equipo de red (OLTs, routers) cada pocos minutos.')}</p>`;
    },
    billing() {
      const past = S.custs.filter(c => c.st === 'past' || c.bal);
      return `<div class="ph"><div class="grow"><h1>${T('Billing', 'Facturación')}</h1></div></div>
        <div class="kpis">${kpi(T('Collected this month', 'Cobrado este mes'), '$208,420', T('94% of billed', '94% de lo facturado'), 1)}${kpi(T('On autopay', 'Con pago automático'), '78%', T('+5 pts since app launch', '+5 pts desde la app'), 1, null, T('Autopay customers pay on time and call less.', 'Los clientes con pago automático pagan a tiempo y llaman menos.'))}${kpi(T('Failed payments', 'Pagos fallidos'), '19', T('Retry tonight', 'Reintento esta noche'), 0)}${kpi(T('Past due', 'Atrasado'), '$4,310', T('27 accounts', '27 cuentas'), 0)}</div>
        <div class="card"><h3>${T('Past due accounts', 'Cuentas atrasadas')} <button class="btn btn-o btn-sm" type="button" data-act="remind">${T('Text reminder to all', 'Mandar recordatorio a todos')}</button></h3><div class="list">${past.map(c => `<div class="li"><span class="av">${c.n[0]}</span><span class="t"><b>${F.esc(c.n)}</b><span>${F.esc(c.addr)} · ${c.auto ? 'Autopay' : T('Pays manually', 'Paga manual')}</span></span><b style="color:var(--bad)">${F.money(c.bal || c.mrr)}</b></div>`).join('')}</div></div>
        <div class="card"><h3>${T('Bulk billing (communities)', 'Facturación por mayoreo (comunidades)')}</h3><div class="list">${S.props.filter(p => p.bulk && p.act).map(p => `<div class="li"><span class="av">${F.svg('bld')}</span><span class="t"><b>${F.esc(p.n)}</b><span>${p.units} ${T('units', 'unidades')} · ${T('one invoice to the owner', 'una factura al dueño')}</span></span><span class="pill ok">${T('Paid', 'Pagado')}</span></div>`).join('')}</div></div>`;
    },
    props() {
      return `<div class="ph"><div class="grow"><h1>${T('Communities', 'Comunidades')}</h1><span class="muted">${T('Apartments, condos and HOAs with Fastel, how many units are active and when each contract renews.', 'Apartamentos, condos y HOAs con Fastel, cuántas unidades están activas y cuándo renueva cada contrato.')}</span></div></div>
        <div class="card tw" style="padding:6px 10px"><table class="tbl"><thead><tr><th>${T('Property', 'Propiedad')}</th><th>${T('Units', 'Unidades')}</th><th>${T('Activated', 'Activadas')}</th><th>${T('Type', 'Tipo')}</th><th>${T('Uptime', 'En línea')}</th><th>${T('Renews', 'Renueva')}</th></tr></thead><tbody>
        ${S.props.map(p => { const pc = Math.round(p.act / p.units * 100); return `<tr><td><b>${F.esc(p.n)}</b><div class="small muted">${p.city}</div></td><td>${p.units}</td><td><div class="row"><div class="util grow"><i class="${pc < 70 ? 'warn' : ''}" style="width:${pc}%"></i></div><span class="small">${p.act ? pc + '%' : T('Opening', 'Por abrir')}</span></div></td><td>${p.bulk ? `<span class="pill">${T('Bulk amenity', 'Amenidad por mayoreo')}</span>` : `<span class="pill n">${T('Residents pay', 'Pagan los residentes')}</span>`}</td><td>${p.up ? p.up + '%' : '-'}</td><td>${p.renew}</td></tr>`; }).join('')}</tbody></table></div>
        <div class="card"><h3>${T('Property manager view', 'Vista para administradores')}</h3><p class="muted" style="margin:0">${T('Each property manager can get a simple page with their uptime, activated units and open tickets, without seeing other properties or your prices. Ready when Fastel wants it.', 'Cada administrador puede tener una página simple con su tiempo en línea, unidades activas y reportes abiertos, sin ver otras propiedades ni tus precios. Lista cuando Fastel la quiera.')}</p></div>`;
    },
    demand() {
      const L = leads().filter(l => l.type !== 'order');
      const areas = [['Lehi', 486], ['Riverton', 274], ['Herriman', 198], ['Bluffdale', 121], ['Saratoga Springs', 88], [T('Other', 'Otras'), 47]];
      const mx = areas[0][1];
      const tl = { check: T('Address check', 'Revisó dirección'), waitlist: T('Waitlist', 'Lista de espera'), request: T('Notify me', 'Avísame'), property: T('Property manager', 'Administrador') };
      return `<div class="ph"><div class="grow"><h1>${T('Demand & leads', 'Demanda y prospectos')}</h1><span class="muted">${T('Every address people check on the website, so you know where to build next.', 'Cada dirección que la gente revisa en la web, para saber dónde construir después.')}</span></div></div>
        <div class="cols"><div class="card"><h3>${T('Where people want Fastel', 'Dónde quieren Fastel')}</h3>${areas.map(([a, n]) => `<div class="hbar"><span>${a}</span><div class="util"><i style="width:${n / mx * 100}%"></i></div><b>${n}</b></div>`).join('')}<p class="small muted">${T('Sample numbers: waitlist plus not-available checks in the last 6 months.', 'Números de ejemplo: lista de espera más direcciones sin servicio en los últimos 6 meses.')}</p></div>
          <div class="card"><h3>${T('Latest from the website', 'Lo último de la web')}</h3><div class="list">${L.length ? L.slice(0, 8).map(l => `<div class="li"><span class="av">${F.svg(l.type === 'property' ? 'bld' : 'map')}</span><span class="t"><b>${F.esc(l.address || l.property || l.contact || '')}</b><span>${tl[l.type] || l.type}${l.result ? ' · ' + ({ ok: T('available', 'disponible'), soon: T('coming soon', 'pronto'), no: T('not yet', 'todavía no') })[l.result] : ''} · ${F.rel(l.at)}</span></span></div>`).join('') : `<p class="muted">${T('Check an address on the website and it shows up here.', 'Revisa una dirección en la web y aparece aquí.')}</p>`}</div></div></div>
        <div class="card"><h3>${T('Property managers asking for proposals', 'Administradores pidiendo propuesta')}</h3><div class="list">${[{ n: 'Riverton Crossing (example)', u: 220, s: T('New build', 'Construcción nueva') }, { n: 'Herriman Towne Center Flats (example)', u: 144, s: T('Existing property', 'Propiedad existente') }].concat(L.filter(l => l.type === 'property').map(l => ({ n: l.property, u: l.units, s: l.stage }))).map(p => `<div class="li"><span class="av">${F.svg('bld')}</span><span class="t"><b>${F.esc(p.n)}</b><span>${F.esc(p.u || '?')} ${T('units', 'unidades')} · ${F.esc(p.s || '')}</span></span><button class="btn btn-g btn-sm" type="button" data-act="toast">${T('Send proposal', 'Mandar propuesta')}</button></div>`).join('')}</div></div>`;
    },
    plans() {
      const pl = plans();
      return `<div class="ph"><div class="grow"><h1>${T('Plans & prices', 'Planes y precios')}</h1><span class="muted">${T('Change a price here and the website and customer app update. Try it, then open the website.', 'Cambia un precio aquí y la web y la app del cliente se actualizan. Pruébalo y luego abre la web.')}</span></div><a class="btn btn-g btn-sm" href="../index.html#plans" target="_blank">${T('Open website', 'Abrir la web')}</a></div>
        <div class="card tw" style="padding:6px 10px"><table class="tbl"><thead><tr><th>${T('Speed', 'Velocidad')}</th><th>${T('House', 'Casa')}</th><th>${T('Apartment', 'Apartamento')}</th><th>${T('On sale', 'A la venta')}</th><th>${T('Most popular', 'Más popular')}</th></tr></thead><tbody>
        ${pl.map((p, i) => `<tr><td><b>${F.spd(p.spd)}</b><div class="small muted">↑↓ ${T('symmetrical', 'simétrico')}</div></td><td><input class="inp" style="max-width:110px" type="number" data-pp="${i}:house" value="${p.house}"></td><td><input class="inp" style="max-width:110px" type="number" data-pp="${i}:apt" value="${p.apt}"></td><td><label class="sw"><input type="checkbox" data-pp="${i}:on" ${p.on ? 'checked' : ''}><span></span></label></td><td><input type="radio" name="pop" data-pp="${i}:pop" ${p.pop ? 'checked' : ''}></td></tr>`).join('')}</tbody></table></div>
        <div class="row" style="gap:8px"><button class="btn btn-o" type="button" data-act="saveplans">${T('Save and publish', 'Guardar y publicar')}</button><button class="btn btn-g" type="button" data-act="resetplans">${T('Back to sample prices', 'Volver a precios de ejemplo')}</button></div>
        <div class="card" style="margin-top:14px"><h3>Broadband Facts</h3><p class="muted" style="margin:0">${T('Each plan gets its FCC Broadband Facts label and link built from these numbers, in English and Spanish, so the labels never go out of date when prices change.', 'Cada plan tiene su etiqueta Broadband Facts de la FCC con su enlace, hecha con estos números, en inglés y español, para que nunca queden viejas cuando cambian los precios.')}</p></div>`;
    }
  };

  function netMap(out) {
    const core = [400, 150], pos = { 'Draper North': [190, 62], 'Draper South': [250, 235], 'Sandy': [560, 60], 'South Jordan': [110, 150], 'Lehi (building now)': [600, 250] };
    let links = '', nodes = '';
    S.areas.forEach((a, i) => {
      const [x, y] = pos[a.n] || [400, 280], id = 'nl' + i, down = out && out.area === a.n, build = a.st === 'build';
      const d = `M${core[0]} ${core[1]} Q ${(core[0] + x) / 2} ${(core[1] + y) / 2 - 30} ${x} ${y}`;
      links += `<path id="${id}" d="${d}" class="nl ${down ? 'down' : build ? 'build' : a.util > 80 ? 'hot' : ''}"/>`;
      if (!down && !build) { const cnt = Math.max(1, Math.round(a.util / 18)), dur = (2.6 - a.util / 60).toFixed(2);
        for (let k = 0; k < cnt; k++) links += `<circle r="3" class="pk ${a.util > 80 ? 'hot' : ''}"><animateMotion dur="${dur}s" begin="${(k * dur / cnt).toFixed(2)}s" repeatCount="indefinite" keyPoints="${k % 2 ? '1;0' : '0;1'}" keyTimes="0;1" calcMode="linear"><mpath href="#${id}"/></animateMotion></circle>`; }
      nodes += `<g class="nn ${down ? 'down' : build ? 'build' : a.st === 'warn' ? 'warn' : ''}"><circle cx="${x}" cy="${y}" r="${build ? 9 : 11}"/>${down ? `<circle cx="${x}" cy="${y}" r="11" class="pulse"/>` : ''}<text x="${x}" y="${y + 30}" text-anchor="middle">${a.n.replace(' (building now)', '')}</text><text x="${x}" y="${y + 46}" text-anchor="middle" class="s">${down ? T('Outage', 'Falla') : build ? T('Building', 'En obra') : a.util + '% ' + T('at peak', 'en pico')}</text></g>`;
    });
    return `<svg class="netmap" viewBox="0 0 700 310" role="img" aria-label="${T('Network map', 'Mapa de la red')}">${links}${nodes}<g class="core"><circle cx="${core[0]}" cy="${core[1]}" r="18"/><text x="${core[0] + 26}" y="${core[1] + 44}" text-anchor="start">${T('Fastel core, Wadsworth Park', 'Núcleo Fastel, Wadsworth Park')}</text></g></svg>`;
  }

  /* ---------- chart ---------- */
  function chart() {
    const c = $('#chart'); if (!c) return;
    const n = chartOpt.r, d = Math.min(2, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight; c.width = W * d; c.height = H * d;
    const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0);
    const k = chartOpt.seg === 'all' ? 1 : chartOpt.seg === 'apt' ? .62 : .38;
    const months = [...Array(n)].map((_, i) => { const dt = new Date(); dt.setMonth(dt.getMonth() - (n - 1 - i)); return dt.toLocaleDateString(F.lang === 'es' ? 'es-MX' : 'en-US', { month: 'short' }); });
    let series;
    if (chartOpt.m === 'subs') series = [[...Array(n)].map((_, i) => Math.round((2760 + (12 - n + i) * 62 + Math.sin(i) * 20) * k))];
    if (chartOpt.m === 'mrr') series = [[...Array(n)].map((_, i) => Math.round((172000 + (12 - n + i) * 4200) * k))];
    if (chartOpt.m === 'churn') series = [[...Array(n)].map((_, i) => Math.round((88 + ((i * 37) % 30)) * k)), [...Array(n)].map((_, i) => Math.round((38 - (i % 4) * 3) * k))];
    if (chartOpt.m === 'tix') series = [[...Array(n)].map((_, i) => Math.round((260 - (12 - n + i) * 9 + (i % 3) * 12) * k))];
    const all = series.flat(), mx = Math.max(...all) * 1.12, mn = chartOpt.m === 'churn' || chartOpt.m === 'tix' ? 0 : Math.min(...all) * .9;
    const L = 52, R = 10, Tp = 10, B = 26, w = W - L - R, h = H - Tp - B;
    x.font = '12px DM Sans, system-ui'; x.fillStyle = '#8994A3'; x.strokeStyle = '#E3E8EF';
    for (let i = 0; i <= 4; i++) { const yv = mn + (mx - mn) * i / 4, y = Tp + h - h * i / 4; x.beginPath(); x.moveTo(L, y); x.lineTo(W - R, y); x.stroke(); x.fillText(chartOpt.m === 'mrr' ? '$' + Math.round(yv / 1000) + 'k' : Math.round(yv).toLocaleString(), 4, y + 4); }
    months.forEach((m, i) => { if (n > 6 && i % 2) return; x.fillText(m, L + w * i / (n - 1) - 10, H - 6); });
    const cols = ['#2287CF', '#FF7A00'];
    const norm = series.map(sr => sr.map(v => (v - mn) / (mx - mn)));
    const resample = (a, m) => !a ? Array(m).fill(0) : a.length === m ? a : [...Array(m)].map((_, i) => { const f = i * (a.length - 1) / (m - 1), lo = Math.floor(f), hi = Math.ceil(f); return a[lo] + (a[hi] - a[lo]) * (f - lo); });
    const from = norm.map((sr, j) => resample(chartState.kind === (chartOpt.m === 'churn' ? 'bar' : 'line') ? chartState.norm[j] : null, sr.length));
    const kind = chartOpt.m === 'churn' ? 'bar' : 'line';
    const bgImg = x.getImageData(0, 0, c.width, c.height);
    const t0 = performance.now(), dur = F.reduce ? 0 : 520;
    cancelAnimationFrame(chartState.raf);
    const drawData = k => {
      x.putImageData(bgImg, 0, 0); x.setTransform(d, 0, 0, d, 0, 0);
      const cur = norm.map((sr, j) => sr.map((v, i) => from[j][i] + (v - from[j][i]) * k));
      if (kind === 'bar') {
        const bw = w / n / 3;
        cur.forEach((sr, j) => sr.forEach((v, i) => { const bh = Math.max(0, h * v); x.fillStyle = cols[j]; x.beginPath(); x.roundRect(L + w * i / (n - 1) - bw + j * bw - (i === n - 1 ? bw : 0) + (i === 0 ? bw / 2 : 0), Tp + h - bh, bw * .9, bh, 4); x.fill(); }));
        x.fillStyle = cols[0]; x.fillText('\u25CF ' + T('New', 'Altas'), L + 6, Tp + 12); x.fillStyle = cols[1]; x.fillText('\u25CF ' + T('Cancels', 'Bajas'), L + 60, Tp + 12);
      } else {
        const pts = cur[0].map((v, i) => [L + w * i / (n - 1), Tp + h - h * v]);
        const g = x.createLinearGradient(0, Tp, 0, Tp + h); g.addColorStop(0, 'rgba(34,135,207,.25)'); g.addColorStop(1, 'rgba(34,135,207,0)');
        x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.lineTo(pts.at(-1)[0], Tp + h); x.lineTo(L, Tp + h); x.closePath(); x.fillStyle = g; x.fill();
        x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.strokeStyle = '#2287CF'; x.lineWidth = 2.5; x.stroke();
        const [lx, ly] = pts.at(-1); x.fillStyle = '#FF7A00'; x.beginPath(); x.arc(lx, ly, 5, 0, 7); x.fill();
      }
    };
    const step = now => { const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3); drawData(e); if (k < 1) chartState.raf = requestAnimationFrame(step); };
    chartState.raf = requestAnimationFrame(step);
    chartState.norm = norm; chartState.kind = kind;
  }
  const chartState = { norm: null, kind: null, raf: 0 };

  /* ---------- actions ---------- */
  function bindView(v) {
    chart();
    v.onclick = e => {
      const h = e.target.closest('[data-help]'); if (h) { e.stopPropagation(); F.sheet(`<h3>${T('What this number means', 'Qué significa este número')}</h3><p>${h.dataset.help}</p>`); return; }
      const cm = e.target.closest('[data-cm]'), cr = e.target.closest('[data-cr]'), cs = e.target.closest('[data-cs]');
      if (cm || cr || cs) { if (cm) chartOpt.m = cm.dataset.cm; if (cr) chartOpt.r = +cr.dataset.cr; if (cs) chartOpt.seg = cs.dataset.cs; render(); return; }
      const o = e.target.closest('[data-order]'); if (o) return orderSheet(o.dataset.order);
      const c = e.target.closest('[data-cust]'); if (c) return custSheet(+c.dataset.cust);
      const t = e.target.closest('[data-tk]'); if (t) return tkSheet(+t.dataset.tk);
      const a = e.target.closest('[data-act]'); if (!a) return;
      ({ outage, neworder: newOrder,
        resolve() { localStorage.removeItem('fastel-demo-outage'); S.inc.unshift({ at: new Date().toISOString(), en: 'Outage fixed, customers notified' }); save(); F.toast(T('Marked fixed. Customers got a text.', 'Marcado resuelto. Los clientes recibieron mensaje.')); render(); },
        remind() { F.toast(T('Reminder texts queued for 27 accounts (demo)', 'Recordatorios en cola para 27 cuentas (demo)')); },
        toast() { F.toast(T('Proposal draft created (demo)', 'Borrador de propuesta creado (demo)')); },
        saveplans() { const pl = plans(); $$('[data-pp]', v).forEach(i => { const [k, f] = i.dataset.pp.split(':'); if (f === 'on') pl[k].on = i.checked; else if (f === 'pop') pl[k].pop = i.checked; else pl[k][f] = +i.value; }); F.set('fastel-demo-plans', pl); F.toast(T('Published. The website now shows these prices.', 'Publicado. La web ya muestra estos precios.')); },
        resetplans() { localStorage.removeItem('fastel-demo-plans'); render(); F.toast(T('Back to sample prices', 'Precios de ejemplo de nuevo')); }
      })[a.dataset.act]?.();
    };
    v.ondragstart = e => { const c = e.target.closest('.kc'); if (!c) return; e.dataTransfer.setData('text/plain', c.dataset.order); c.classList.add('drag'); };
    v.ondragend = e => { $$('.kc.drag,.kcol.over', v).forEach(x => x.classList.remove('drag', 'over')); };
    v.ondragover = e => { const col = e.target.closest('.kcol'); if (!col) return; e.preventDefault(); $$('.kcol.over', v).forEach(x => x !== col && x.classList.remove('over')); col.classList.add('over'); };
    v.ondrop = e => { const col = e.target.closest('.kcol'); if (!col) return; e.preventDefault(); const id = e.dataTransfer.getData('text/plain'); const o = S.orders.find(x => String(x.id) === id); if (!o || o.stage === col.dataset.stage) return render(); o.stage = col.dataset.stage; save(); render(); F.toast(T(`Moved to "${stageL()[o.stage]}". Customer texted.`, `Movido a "${stageL()[o.stage]}". Cliente avisado.`)); };
    v.onkeydown = e => { if (e.key === 'Enter' && e.target.matches('[data-order]')) orderSheet(e.target.dataset.order); };
    const qi = $('#q', v); if (qi) qi.oninput = () => { q = qi.value; const pos = qi.selectionStart; render(); const n = $('#q'); n.focus(); n.setSelectionRange(pos, pos); };
  }
  addEventListener('resize', () => chart());

  function outage() {
    const cur = F.outage();
    F.sheet(`<h2>${T('Outage notice', 'Aviso de falla')}</h2><p class="muted">${T('Customers in the area see this in their app right away, with the time to fix. Fewer calls for your team.', 'Los clientes de la zona lo ven al momento en su app, con la hora de arreglo. Menos llamadas para tu equipo.')}</p>
      <label class="lb">${T('Area', 'Zona')}</label><select class="inp" id="oa">${S.areas.filter(a => a.subs).map(a => `<option ${cur && cur.area === a.n ? 'selected' : ''}>${a.n}</option>`).join('')}</select>
      <label class="lb">${T('What happened (customers read this)', 'Qué pasó (lo leen los clientes)')}</label><textarea class="inp" id="om" rows="3">${cur ? F.esc(cur.en) : T('A fiber line was cut by construction near 12300 S. Our crew is on site splicing it now.', 'Una obra cortó una línea de fibra cerca de 12300 S. Nuestro equipo ya está en el lugar reparándola.')}</textarea>
      <label class="lb">${T('Estimated fix', 'Arreglo estimado')}</label><input class="inp" id="oe" value="${cur ? F.esc(cur.eta) : T('Today by 3:30 pm', 'Hoy antes de las 3:30 pm')}">
      <label style="display:flex;gap:8px;margin-top:12px;font-size:14px"><input type="checkbox" checked> ${T('Also send a text to affected customers', 'También mandar mensaje a los clientes afectados')}</label>
      <button class="btn btn-o btn-full" style="margin-top:14px" id="op" type="button">${T('Publish notice', 'Publicar aviso')}</button>
      <p class="small muted" style="margin-top:10px">${T('Tip: publish it, then open the customer app to see what they see.', 'Tip: publícalo y luego abre la app del cliente para ver lo que ellos ven.')} <a href="cuenta.html?demo&lang=${F.lang}" target="_blank">${T('Open customer app', 'Abrir app del cliente')}</a></p>`, box => {
      $('#op', box).onclick = () => { const a = $('#oa', box).value, m = $('#om', box).value, eta = $('#oe', box).value; const ar = S.areas.find(x => x.n === a);
        F.set('fastel-demo-outage', { area: a, en: m, es: m, eta, n: ar ? ar.subs : 0, at: new Date().toISOString() }); F.close(); F.toast(T(`Live. ${ar.subs} customers notified.`, `Publicado. ${ar.subs} clientes avisados.`)); render(); };
    });
  }
  function newOrder() {
    F.sheet(`<h2>${T('New order', 'Pedido nuevo')}</h2><label class="lb">${T('Customer name', 'Nombre del cliente')}</label><input class="inp" id="nn"><label class="lb">${T('Service address', 'Dirección de servicio')}</label><input class="inp" id="na"><label class="lb">${T('Plan', 'Plan')}</label><select class="inp" id="np">${plans().map(p => `<option value="${p.id}">${F.spd(p.spd)}</option>`).join('')}</select><button class="btn btn-o btn-full" style="margin-top:14px" id="ns" type="button">${T('Create order', 'Crear pedido')}</button>`, box => {
      $('#ns', box).onclick = () => { const n = $('#nn', box).value.trim(); if (!n) return; S.orders.unshift({ id: 7800 + S.orders.length, n, addr: $('#na', box).value, plan: $('#np', box).value, stage: 'new', slot: '', tech: 'Unassigned', src: 'Phone', at: new Date().toISOString() }); save(); F.close(); go('orders'); F.toast(T('Order created', 'Pedido creado')); };
    });
  }
  function orderSheet(id) {
    let o = S.orders.find(x => String(x.id) === String(id)), web = false;
    if (!o) { const l = leads().filter(l => l.type === 'order')[+String(id).slice(1) - 1]; if (!l) return; web = true; o = { id, n: l.name, addr: l.address, plan: l.plan, stage: 'new', slot: l.slot, tech: 'Unassigned', src: 'Website', phone: l.phone, email: l.email }; }
    const ks = Object.keys(stageL());
    F.sheet(`<h2>${F.esc(o.n)}</h2><p class="muted">${F.esc(o.addr)}</p><div class="list"><div class="li"><span class="t">${T('Plan', 'Plan')}</span><b>${F.spd(P(o.plan).spd)}</b></div><div class="li"><span class="t">${T('Install window', 'Ventana de instalación')}</span><b>${F.esc(o.slot || '-')}</b></div><div class="li"><span class="t">${T('Source', 'Origen')}</span><b>${F.esc(o.src)}</b></div>${o.phone ? `<div class="li"><span class="t">${T('Phone', 'Teléfono')}</span><b>${F.esc(o.phone)}</b></div>` : ''}</div>
      <label class="lb">${T('Assign tech', 'Asignar técnico')}</label><select class="inp" id="ot">${['Unassigned', 'Dustin (example)', 'Raul (example)', 'Kyle (example)'].map(t => `<option ${t === o.tech ? 'selected' : ''}>${t}</option>`).join('')}</select>
      ${web ? '' : `<label class="lb">${T('Move to', 'Mover a')}</label><div class="seg">${ks.map(k => `<button type="button" data-st="${k}" aria-pressed="${o.stage === k}">${stageL()[k]}</button>`).join('')}</div>`}
      <p class="small muted" style="margin-top:12px">${T('Each step texts the customer automatically: booked, tech on the way, you are online.', 'Cada paso le manda mensaje al cliente solo: agendado, técnico en camino, ya estás conectado.')}</p>
      <button class="btn btn-o btn-full" id="osv" type="button">${T('Save', 'Guardar')}</button>`, box => {
      $$('[data-st]', box).forEach(b => b.onclick = () => $$('[data-st]', box).forEach(x => x.setAttribute('aria-pressed', x === b)));
      $('#osv', box).onclick = () => { if (!web) { o.tech = $('#ot', box).value; const s = $('[data-st][aria-pressed=true]', box); if (s) o.stage = s.dataset.st; save(); } F.close(); render(); F.toast(T('Saved. Customer texted.', 'Guardado. Cliente avisado.')); };
    });
  }
  function custSheet(id) {
    const c = S.custs.find(x => x.id === id);
    F.sheet(`<h2>${F.esc(c.n)}</h2><p class="muted">#${c.id} · ${F.esc(c.addr)}</p><div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">${stPill(c.st)}<span class="pill">${F.spd(P(c.plan).spd)}</span>${c.auto ? '<span class="pill ok">Autopay</span>' : ''}</div>
      <div class="grid2"><div class="card" style="margin:0;box-shadow:none"><small class="muted b">${T('Monthly', 'Mensual')}</small><div class="b" style="font-size:20px">${F.money(c.mrr)}</div></div><div class="card" style="margin:0;box-shadow:none"><small class="muted b">${T('Balance', 'Saldo')}</small><div class="b" style="font-size:20px;color:${c.bal ? 'var(--bad)' : 'inherit'}">${F.money(c.bal)}</div></div>
      <div class="card" style="margin:0;box-shadow:none"><small class="muted b">${T('Router', 'Router')}</small><div class="b">${c.online ? T('Online', 'En línea') + ' · ' + c.dev + ' ' + T('devices', 'aparatos') : T('Offline', 'Desconectado')}</div></div><div class="card" style="margin:0;box-shadow:none"><small class="muted b">${T('Customer since', 'Cliente desde')}</small><div class="b">${F.date(c.since, { month: 'short', year: 'numeric' })}</div></div></div>
      <div class="grid2" style="margin-top:12px"><button class="btn btn-g" type="button" data-ca="reboot">${F.svg('restart')}${T('Restart router remotely', 'Reiniciar router a distancia')}</button><button class="btn btn-g" type="button" data-ca="test">${F.svg('speed')}${T('Test the line', 'Probar la línea')}</button><button class="btn btn-g" type="button" data-ca="credit">${F.svg('money')}${T('Give a credit', 'Dar un crédito')}</button><a class="btn btn-g" href="tel:${c.phone}">${F.svg('phone')}${T('Call', 'Llamar')}</a></div>`, box => {
      $$('[data-ca]', box).forEach(b => b.onclick = () => F.toast(({ reboot: T('Restart sent. Back online in about 2 minutes.', 'Reinicio enviado. En línea en unos 2 minutos.'), test: T('Line OK: light level -18 dBm, 938/936 Mbps', 'Línea bien: nivel de luz -18 dBm, 938/936 Mbps'), credit: T('Credit of $10 added (demo)', 'Crédito de $10 agregado (demo)') })[b.dataset.ca]));
    });
  }
  function tkSheet(id) {
    const t = S.tickets.find(x => x.id === id);
    F.sheet(`<h2>#${t.id} ${F.esc(t.subj)}</h2><p class="muted">${F.esc(t.cust)} · ${F.rel(t.at)}</p>
      <label class="lb">${T('Agent', 'Agente')}</label><select class="inp" id="ta">${['Unassigned', 'Jake (example)', 'Laura (example)'].map(a => `<option ${a === t.ag ? 'selected' : ''}>${a}</option>`).join('')}</select>
      <label class="lb">${T('Reply to customer (shows in their app)', 'Responder al cliente (sale en su app)')}</label><textarea class="inp" id="tr" rows="3" placeholder="${T('Write a reply', 'Escribe una respuesta')}"></textarea>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px"><button class="btn btn-g btn-sm" type="button" data-tpl="${T('We see your router is online and your line looks healthy. Can you try restarting it from the app?', 'Vemos tu router en línea y tu línea se ve bien. ¿Puedes reiniciarlo desde la app?')}">${T('Template: line OK', 'Plantilla: línea bien')}</button><button class="btn btn-g btn-sm" type="button" data-tpl="${T('We booked a tech for you. You will get a text when they are on the way.', 'Te agendamos un técnico. Te llega un mensaje cuando vaya en camino.')}">${T('Template: tech booked', 'Plantilla: técnico agendado')}</button></div>
      <div class="row" style="gap:8px;margin-top:14px"><button class="btn btn-o grow" type="button" id="ts">${T('Send reply', 'Enviar respuesta')}</button><button class="btn btn-g" type="button" id="tc">${T('Close ticket', 'Cerrar reporte')}</button></div>`, box => {
      $$('[data-tpl]', box).forEach(b => b.onclick = () => $('#tr', box).value = b.dataset.tpl);
      $('#ts', box).onclick = () => { t.ag = $('#ta', box).value; t.st = 'waiting'; save(); F.close(); render(); F.toast(T('Sent to the customer app', 'Enviado a la app del cliente')); };
      $('#tc', box).onclick = () => { t.st = 'solved'; save(); F.close(); render(); F.toast(T('Closed. Customer gets a 1 tap survey.', 'Cerrado. El cliente recibe una encuesta de 1 toque.')); };
    });
  }

  render();
})();
