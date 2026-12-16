/* Utah Pros extras, carried over from the Sonec and C Plus apps:
   - Quick actions: big buttons on the home screen. Each asks which job (or skips the question when
     there is only one) and opens the right tab with the right field highlighted.
   - "Tell me what you need": phone speech recognition (stays in the browser, costs nothing) or typing,
     turned into a destination with keywords in English and Spanish plus client names.
   - Owner dashboard (admin and team lead): money in per month, jobs by stage and by service,
     three numbers that matter with a trend line. Plain SVG, no library. */
(function () {
  const S = window.APP, X = () => window.APPX;
  if (!S || !S.T) return;
  const t = k => S.t(k), esc = S.esc;
  Object.assign(S.T.es, {
    qaT: '¿Qué vas a hacer?', qaMic: 'Dime qué necesitas', qa_photo: 'Foto o avance', qa_log: 'Reporte del día', qa_done: 'Marcar paso listo',
    qa_expense: 'Gasto o recibo', qa_pay: 'Anotar un pago', qa_change: 'Agregar un cambio', qa_msgs: 'Mensaje al cliente', qa_mats: 'Equipo y materiales',
    qaWhich: '¿De qué trabajo?', qaListen: 'Te escucho…', qaSay: 'Por ejemplo: "foto del trabajo de Rivera" o "anotar un gasto"', qaType: 'O escríbelo aquí', qaGo: 'Ir',
    qaNo: 'No te entendí. ¿Es alguno de estos?', qaNoMic: 'Este navegador no deja usar el micrófono aquí. Escríbelo.', qaCancel: 'Cancelar', qaNoProj: 'Todavía no hay trabajos.',
    dT: 'Cómo va el negocio', dIn: 'Cobrado este mes', dOpen: 'Por cobrar', dActive: 'Trabajos activos', dVsLast: 'vs mes pasado', dCash: 'Dinero que entró y gastos, últimos 6 meses',
    dStage: 'Trabajos por etapa', dSvc: 'Trabajos por servicio', dCollected: 'Cobrado', dSpent: 'Gastos', dJobs: 'trabajos', dNone: 'Aún sin pagos registrados.', fPeriod: 'Periodo', fStatus: 'Etapa', fTeam: 'Equipo', fSvc: 'Servicio', fAll: 'Todos', fEvery: 'Todo el equipo', fNone: 'Sin asignar', fReset: 'Quitar filtros', gT: 'Empieza aquí', gOk: 'Entendido', gHow: '¿Cómo funciona?', g_admin: ['Toca un botón grande para hacer la tarea de hoy en 2 toques, o díselo al micrófono.', 'En "Cómo va el negocio" elige periodo, etapa, equipo o servicio y todo se actualiza.', 'Toca un trabajo para ver todo: dinero, obra, cliente y mensajes.'], g_manager: ['Aquí solo están los trabajos que te asignaron. Toca un botón grande para la tarea de hoy, o díselo al micrófono.', 'Para asignar un técnico abre el trabajo, pestaña Cliente, "Asignado a". El técnico solo ve sus trabajos y nunca precios.', 'Abre un trabajo para actualizar pasos, fotos, listas y el reporte del día. El dinero lo maneja el admin.'], g_contractor: ['Aquí solo están tus trabajos.', 'Después de cada visita: "Foto o avance" y luego "Marcar paso listo". El cliente lo ve al momento.', 'Si algo cambia en la obra, escríbelo en "Reporte del día".'], dHelp: '¿Qué significa cada número?', dHelpT: ['Cobrado: lo que entró en el periodo que elegiste, de clientes y aseguradoras.', 'Por cobrar: lo que falta pagar en los trabajos de la lista.', 'Ganancia estimada: lo que vale el trabajo menos lo que se ha gastado.', 'Ganancia proyectada (en el gráfico): lo que falta ganar en trabajos aprobados o en curso.'], dProfit: 'Ganancia estimada', dMargin: 'de margen', p1: 'Este mes', p3: 'Últimos 3 meses', p6: 'Últimos 6 meses', p12: 'Últimos 12 meses', dInP: 'Cobrado', dVsPrev: 'vs periodo anterior', dCashN: 'Dinero que entró y gastos', dShowing: 'Mostrando {n} de {t} trabajos', s_inn: 'Cobrado', s_out: 'Gastos', s_profit: 'Ganancia', s_proj: 'Ganancia proyectada', chType: 'Tipo de gráfico', chBars: 'Barras', chLines: 'Líneas', chHide: 'Ocultar gráfico', chShow: 'Ver gráfico de dinero', chFuture: 'Proyectado', chX: '', chNote: 'Ganancia = cobrado menos gastos del mes. Ganancia proyectada = lo que falta ganar en trabajos aprobados o en curso, en el mes en que deben terminar. Toca una columna para ver los números.'
  });
  Object.assign(S.T.en, {
    qaT: 'What do you need to do?', qaMic: 'Tell me what you need', qa_photo: 'Photo or update', qa_log: 'Daily log', qa_done: 'Mark step done',
    qa_expense: 'Expense or receipt', qa_pay: 'Log a payment', qa_change: 'Add a change', qa_msgs: 'Message the client', qa_mats: 'Equipment & materials',
    qaWhich: 'Which job?', qaListen: 'Listening…', qaSay: 'For example: "photo for the Rivera job" or "log an expense"', qaType: 'Or type it here', qaGo: 'Go',
    qaNo: 'I did not get that. Is it one of these?', qaNoMic: 'This browser does not allow the microphone here. Type it instead.', qaCancel: 'Cancel', qaNoProj: 'No jobs yet.',
    dT: 'How the business is doing', dIn: 'Collected this month', dOpen: 'Still to collect', dActive: 'Active jobs', dVsLast: 'vs last month', dCash: 'Money in and costs, last 6 months',
    dStage: 'Jobs by stage', dSvc: 'Jobs by service', dCollected: 'Collected', dSpent: 'Costs', dJobs: 'jobs', dNone: 'No payments logged yet.', fPeriod: 'Period', fStatus: 'Stage', fTeam: 'Team', fSvc: 'Service', fAll: 'All', fEvery: 'Whole team', fNone: 'Unassigned', fReset: 'Clear filters', gT: 'Start here', gOk: 'Got it', gHow: 'How this works', g_admin: ['Tap a big button to do today’s task in 2 taps, or tell the microphone.', 'In "How the business is doing" pick a period, stage, team or service and everything updates.', 'Tap a job to see everything about it: money, work, client and messages.'], g_manager: ['Only the jobs assigned to you are here. Tap a big button for today’s task, or tell the microphone.', 'To assign a technician open the job, Client tab, "Assigned to". Technicians only see their own jobs and never prices.', 'Open a job to update steps, photos, checklists and the daily log. Money is handled by the admin.'], g_contractor: ['Only your jobs are here.', 'After each visit: "Photo or update", then "Mark step done". The homeowner sees it right away.', 'If something changes on site, write it in "Daily log".'], dHelp: 'What does each number mean?', dHelpT: ['Collected: money that came in during the period you picked, from homeowners and insurers.', 'Still to collect: what is still owed on the jobs in the list.', 'Estimated profit: what the job is worth minus what has been spent.', 'Projected profit (in the chart): what is still to be earned on approved or in-progress jobs.'], dProfit: 'Estimated profit', dMargin: 'margin', p1: 'This month', p3: 'Last 3 months', p6: 'Last 6 months', p12: 'Last 12 months', dInP: 'Collected', dVsPrev: 'vs previous period', dCashN: 'Money in and costs', dShowing: 'Showing {n} of {t} jobs', s_inn: 'Collected', s_out: 'Costs', s_profit: 'Profit', s_proj: 'Projected profit', chType: 'Chart type', chBars: 'Bars', chLines: 'Lines', chHide: 'Hide chart', chShow: 'Show money chart', chFuture: 'Projected', chX: '', chNote: 'Profit = collected minus that month’s costs. Projected profit = what is still to be earned on approved or in-progress jobs, in the month they should finish. Tap a column to see the numbers.'
  });

  const ICON = {
    photo: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    log: '<path d="M6 3h9l3 3v15H6z"/><path d="M9 10h6M9 14h6M9 18h4"/>',
    done: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    expense: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    pay: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    change: '<path d="M12 5v14M5 12h14"/>',
    msgs: '<path d="M4 5h16v11H9l-5 4z"/>',
    mats: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 12l9 4 9-4M3 17l9 4 9-4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'
  };
  const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  /* destination per action: tab, element to highlight, words that point to it */
  const A = {
    photo: { tab: 'progress', sel: '#nu', w: ['photo', 'picture', 'pic', 'update', 'progress', 'foto', 'fotos', 'avance', 'actualiz', 'imagen'] },
    log: { tab: 'logs', sel: 'textarea, input', w: ['log', 'daily', 'report', 'reading', 'moisture', 'reporte', 'diario', 'lectura', 'humedad', 'bitacora'] },
    done: { tab: 'progress', sel: '.r-step input.chk:not(:checked)', w: ['done', 'finish', 'complete', 'step', 'termin', 'listo', 'complet', 'paso', 'acab'] },
    expense: { tab: 'money', sel: '#xe-desc, [data-buy], .card', w: ['expense', 'receipt', 'spent', 'bought', 'cost', 'gasto', 'recibo', 'factura', 'compre'] },
    pay: { tab: 'pays', sel: '.r-ms, .card', w: ['payment', 'paid', 'pay', 'deductible', 'insurance check', 'pago', 'cobr', 'deducible', 'abono'] },
    change: { tab: 'changes', sel: '[data-add=change_orders]', w: ['change', 'extra', 'supplement', 'cambio', 'adicional', 'suplemento'] },
    msgs: { tab: 'messages', sel: 'textarea', w: ['message', 'text', 'chat', 'tell the client', 'mensaje', 'escrib', 'avisar'] },
    mats: { tab: 'materials', sel: '.card', w: ['material', 'equipment', 'dehu', 'air mover', 'fan', 'materiales', 'equipo', 'ventilador'] }
  };
  const actions = () => X().isAdmin() ? ['photo', 'expense', 'pay', 'change', 'msgs', 'done'] : ['photo', 'log', 'done', 'msgs'];
  const activeJobs = () => X().B.filter(b => X().approved(b) && X().status(b.project) !== 'done');
  const jobLabel = b => `${esc(b.project.title || '·')}<small>${esc(b.project.client_name || '')}${b.project.address ? ' · ' + esc(b.project.address.split(',').slice(-2).join(',').trim()) : ''}</small>`;

  function go(dest, job) {
    const a = A[dest]; if (!a) return;
    const list = job ? [job] : activeJobs();
    if (!list.length) return sheet(`<p class="sub">${t('qaNoProj')}</p>`);
    if (list.length > 1 && !job) return sheet(`<h2>${t('qaWhich')}</h2><div class="qa-jobs">${list.map(b => `<button class="qa-job" data-qj="${b.project.id}" data-qd="${dest}">${jobLabel(b)}</button>`).join('')}</div>`);
    closeSheet();
    const go2 = () => {
      X().open(list[0].project.id, a.tab);
      requestAnimationFrame(() => setTimeout(() => {
        const el = a.sel && document.querySelector(a.sel); if (!el) return;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const box = el.closest('.card') || el; box.classList.add('qa-hit'); setTimeout(() => box.classList.remove('qa-hit'), 2200);
        if (/INPUT|TEXTAREA/.test(el.tagName) && el.type !== 'checkbox') setTimeout(() => el.focus({ preventScroll: true }), 350);
      }, 80));
    };
    document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches ? document.startViewTransition(go2) : go2();
  }

  /* bottom sheet */
  let sh;
  function sheet(html) {
    closeSheet();
    sh = document.createElement('div'); sh.className = 'qa-sheet'; sh.innerHTML = `<div class="qa-back" data-qx></div><div class="qa-panel" role="dialog" aria-modal="true">${html}<button class="btn2 qa-cancel" data-qx>${t('qaCancel')}</button></div>`;
    document.body.appendChild(sh); requestAnimationFrame(() => sh.classList.add('on'));
    const f = sh.querySelector('input,button.qa-job'); if (f) setTimeout(() => f.focus(), 200);
  }
  function closeSheet() { if (sh) { const s = sh; sh = null; s.classList.remove('on'); setTimeout(() => s.remove(), 250); } }

  /* voice / text: words to destination + job */
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function understand(text) {
    const q = norm(text);
    let dest = null, best = 0;
    for (const [k, a] of Object.entries(A).filter(([k]) => actions().includes(k))) { const n = a.w.filter(w => q.includes(norm(w))).length; if (n > best) { best = n; dest = k; } }
    const job = activeJobs().find(b => { const words = norm(b.project.client_name + ' ' + b.project.title).replace(/\(.*?\)/g, '').split(/[^a-z0-9]+/).filter(w => w.length > 3 && !['family', 'familia', 'example', 'ejemplo'].includes(w)); return words.some(w => q.includes(w)); });
    return { dest, job };
  }
  function ask() {
    sheet(`<h2>${t('qaMic')}</h2><p class="qa-say" id="qaSay">${t('qaSay')}</p>
      <form class="qa-form" id="qaForm"><input id="qaIn" type="text" placeholder="${esc(t('qaType'))}" autocomplete="off" enterkeyhint="go"><button class="primary">${t('qaGo')}</button></form><div id="qaAlt"></div>`);
    const R = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!R) { document.getElementById('qaSay').textContent = t('qaNoMic'); return; }
    try {
      const r = new R(); r.lang = 'es-AR'; r.interimResults = true;
      document.getElementById('qaSay').textContent = t('qaListen'); sh.classList.add('listening');
      r.onresult = e => { const txt = [...e.results].map(x => x[0].transcript).join(' '); const inp = document.getElementById('qaIn'); if (inp) inp.value = txt; if (e.results[e.results.length - 1].isFinal) run(txt); };
      r.onerror = () => { const s = document.getElementById('qaSay'); if (s) s.textContent = t('qaNoMic'); if (sh) sh.classList.remove('listening'); };
      r.onend = () => { if (sh) sh.classList.remove('listening'); };
      r.start();
    } catch (_) { document.getElementById('qaSay').textContent = t('qaNoMic'); }
  }
  function run(text) {
    const { dest, job } = understand(text);
    if (dest) return go(dest, job);
    const alt = document.getElementById('qaAlt');
    if (alt) alt.innerHTML = `<p class="sub">${t('qaNo')}</p><div class="qa-grid sm">${actions().map(k => `<button class="qa-btn" data-qa="${k}">${svg(ICON[k])}<span>${t('qa_' + k)}</span></button>`).join('')}</div>`;
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-qa],[data-qj],[data-qx],[data-qmic]'); if (!b) return;
    if (b.dataset.qx !== undefined) return closeSheet();
    if (b.dataset.qmic !== undefined) return ask();
    if (b.dataset.qj) return go(b.dataset.qd, X().B.find(x => x.project.id === b.dataset.qj));
    go(b.dataset.qa);
  });
  document.addEventListener('submit', e => { if (e.target.id === 'qaForm') { e.preventDefault(); run(document.getElementById('qaIn').value); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sh) closeSheet(); });

  /* ---------- owner dashboard ---------- */
  const m0 = v => '$\u00a0' + Math.round(v).toLocaleString('es-AR');
  const mk = d => d.toISOString().slice(0, 7);
  function months(n) { const out = [], d = new Date(); d.setDate(1); for (let i = n - 1; i >= 0; i--) { const x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(mk(new Date(Date.UTC(x.getFullYear(), x.getMonth(), 1)))); } return out; }
  function series(n = 6, list) {
    const ms = months(n), inn = Object.fromEntries(ms.map(m => [m, 0])), out = Object.fromEntries(ms.map(m => [m, 0]));
    (list || X().B).forEach(b => { (b.payments || []).forEach(p => { const k = String(p.paid_on || '').slice(0, 7); if (k in inn) inn[k] += +p.amount || 0; }); (b.expenses || []).forEach(x => { const k = String(x.spent_on || '').slice(0, 7); if (k in out) out[k] += +x.amount || 0; }); });
    return { ms, inn: ms.map(m => inn[m]), out: ms.map(m => out[m]) };
  }
  const spark = vals => { if (vals.length < 2) return ''; const mn = Math.min(...vals), mx = Math.max(...vals), rg = mx - mn || 1; const pts = vals.map((v, i) => [i / (vals.length - 1) * 200, 32 - (v - mn) / rg * 28]); return `<svg class="spark" viewBox="0 0 200 36" preserveAspectRatio="none" aria-hidden="true"><path class="sa" d="M0 36 ${pts.map(p => 'L' + p.join(' ')).join(' ')} L200 36Z"/><path class="sl" d="${pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' ')}"/></svg>`; };
  /* money chart: real axes, the owner picks the series and bars or lines; projected profit sits in the coming months */
  const CH = (() => { let v = null; try { v = JSON.parse(localStorage.getItem('upx-chart')); } catch (_) {} return Object.assign({ show: innerWidth > 760, type: 'bar', inn: true, out: true, profit: true, proj: true }, v || {}); })();
  const saveCH = () => { try { localStorage.setItem('upx-chart', JSON.stringify(CH)); } catch (_) {} };
  const SER = [['inn', '#F5B50A'], ['out', '#9AA9BB'], ['profit', '#2E7D55'], ['proj', '#2F8FE0']];
  function chartData(n, list) {
    const s = series(n, list), now = s.ms[s.ms.length - 1], FUT = 2;
    const fut = []; { const [y, m] = now.split('-').map(Number); for (let i = 1; i <= FUT; i++) { const d = new Date(Date.UTC(y, m - 1 + i, 1)); fut.push(d.toISOString().slice(0, 7)); } }
    const proj = Object.fromEntries([now, ...fut].map(k => [k, 0]));
    list.filter(b => ['progress', 'estimate_accepted'].includes(X().status(b.project))).forEach(b => {
      const c = X().calc(b), left = Math.max(0, (c.profit || 0) - Math.max(0, (c.paid || 0) - (c.spent || 0)));
      let k = String(b.project.end_date || '').slice(0, 7); if (!(k in proj)) k = k && k < now ? now : fut[0]; proj[k] += left;
    });
    const rows = s.ms.map((m, i) => ({ m, inn: s.inn[i], out: s.out[i], profit: s.inn[i] - s.out[i], proj: m === now ? proj[now] : 0 }));
    fut.forEach(m => rows.push({ m, fut: true, inn: 0, out: 0, profit: 0, proj: proj[m] }));
    return rows;
  }
  const niceMax = v => { if (v <= 0) return 1000; const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; };
  const kfmt = v => { const a = Math.abs(v), sg = v < 0 ? '-' : ''; return sg + '$\u00a0' + (a >= 1e6 ? (a / 1e6).toFixed(1).replace('.0', '').replace('.', ',') + ' M' : a >= 1000 ? Math.round(a / 1000) + ' mil' : Math.round(a)); };
  function chartBox(n, list) {
    const rows = chartData(n, list);
    const tg = (k, c) => `<button type="button" class="sg${CH[k] ? ' on' : ''}" data-ch="${k}" aria-pressed="${!!CH[k]}"><i style="background:${c}"></i>${t('s_' + k)}</button>`;
    return `<div class="chhead"><h3>${t('dCashN')}</h3><div class="chtools"><div class="seg2" role="group" aria-label="${esc(t('chType'))}"><button type="button" data-cht="bar" aria-pressed="${CH.type === 'bar'}">${t('chBars')}</button><button type="button" data-cht="line" aria-pressed="${CH.type === 'line'}">${t('chLines')}</button></div><button type="button" class="chhide" data-chshow>${t('chHide')}</button></div></div>
      <div class="sgs">${SER.map(([k, c]) => tg(k, c)).join('')}</div>
      <div class="chart" data-rows='${esc(JSON.stringify(rows))}'><div class="ctip" hidden></div></div>
      <p class="chnote">${t('chNote')}</p>`;
  }
  function drawCharts() {
    document.querySelectorAll('.chart').forEach(el => {
      let rows; try { rows = JSON.parse(el.dataset.rows); } catch (_) { return; }
      const W = Math.max(280, el.clientWidth), H = W < 520 ? 230 : 270, L = 54, R = 10, T = 14, Bm = 34, w = W - L - R, h = H - T - Bm;
      const on = SER.filter(([k]) => CH[k]);
      const vals = rows.flatMap(r => on.map(([k]) => r[k]));
      const vmax = Math.max(0, ...vals), vmin = Math.min(0, ...vals), step = niceMax((vmax - vmin) / 4 || 1000) / (niceMax((vmax - vmin) / 4 || 1000) / ((vmax - vmin) / 4 || 1000) > 1.6 ? 2 : 1);
      const lo = Math.floor(vmin / step) * step, hi = Math.max(lo + step, Math.ceil(vmax / step) * step);
      const Y = v => T + (hi - v) / (hi - lo) * h, n = rows.length, cw = w / n;
      const tv = []; for (let v = lo; v <= hi + step / 2; v += step) tv.push(v);
      const lang = S.L === 'es' ? 'es' : 'en';
      const lab = (m, i) => { const d = new Date(m + '-15'); const mo = d.toLocaleDateString(lang, { month: 'short' }).replace('.', ''); return (i === 0 || m.endsWith('-01')) ? mo + ' ’' + String(d.getFullYear()).slice(2) : mo; };
      let g = `<g class="grid">${tv.map(v => `<line x1="${L}" x2="${W - R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"${v === 0 ? ' class="zero"' : ''}/><text x="${L - 8}" y="${(Y(v) + 4).toFixed(1)}" text-anchor="end">${kfmt(v)}</text>`).join('')}</g>`;
      const fi = rows.findIndex(r => r.fut);
      if (fi > -1) g += `<rect class="futbg" x="${L + fi * cw}" y="${T}" width="${(n - fi) * cw}" height="${h}"/><text class="futlab" x="${L + fi * cw + 6}" y="${T + 12}">${t('chFuture')}</text>`;
      g += `<g class="xl">${rows.map((r, i) => `<text x="${(L + cw * i + cw / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle"${r.fut ? ' class="fut"' : ''}>${lab(r.m, i)}</text>`).join('')}</g>`;
      if (CH.type === 'bar') {
        const bw = Math.min(18, (cw - 10) / Math.max(1, on.length)), gap = 2;
        rows.forEach((r, i) => { const x0 = L + cw * i + (cw - (bw + gap) * on.length + gap) / 2;
          on.forEach(([k, c], j) => { const v = r[k]; if (!v) return; const y1 = Y(Math.max(0, v)), y2 = Y(Math.min(0, v));
            g += `<rect class="chb${k === 'proj' ? ' proj' : ''}" style="--d:${i * 40 + j * 25}ms" x="${(x0 + j * (bw + gap)).toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, y2 - y1).toFixed(1)}" rx="3" fill="${k === 'proj' ? 'url(#hatch)' : c}"${k === 'proj' ? ` stroke="${c}"` : ''}/>`; }); });
      } else {
        on.forEach(([k, c]) => { const pts = rows.map((r, i) => [L + cw * i + cw / 2, Y(r[k])]).filter((p, i) => k === 'proj' ? rows[i].proj || rows[i].fut : !rows[i].fut);
          if (pts.length < 1) return; const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
          g += `<path class="ln${k === 'proj' ? ' dash' : ''}" d="${d}" stroke="${c}"/>` + pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#fff" stroke="${c}" stroke-width="2"/>`).join(''); });
      }
      g += rows.map((r, i) => `<rect class="hit" data-i="${i}" x="${L + cw * i}" y="${T}" width="${cw}" height="${h}"/>`).join('');
      el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('dCashN'))}"><defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="rgba(47,143,224,.18)"/><line x1="0" y1="0" x2="0" y2="6" stroke="#2F8FE0" stroke-width="2.5"/></pattern></defs>${g}</svg><div class="ctip" hidden></div>`;
      el.onpointermove = el.onclick = e => { const hb = e.target.closest('.hit'), tip = el.querySelector('.ctip'); if (!hb) { tip.hidden = true; return; } const r = rows[+hb.dataset.i];
        tip.innerHTML = `<b>${new Date(r.m + '-15').toLocaleDateString(lang, { month: 'long', year: 'numeric' })}${r.fut ? ' · ' + t('chFuture') : ''}</b>` + SER.filter(([k]) => CH[k] && (r[k] || k !== 'proj')).map(([k, c]) => `<span><i style="background:${c}"></i>${t('s_' + k)}<em>${m0(r[k])}</em></span>`).join('');
        tip.hidden = false; const bx = +hb.getAttribute('x') + cw / 2; tip.style.left = Math.min(W - 180, Math.max(0, bx - 90)) + 'px'; };
      el.onpointerleave = () => { el.querySelector('.ctip').hidden = true; };
    });
  }
  new MutationObserver(() => drawCharts()).observe(document.getElementById('app') || document.body, { childList: true });
  addEventListener('resize', () => { clearTimeout(drawCharts.t); drawCharts.t = setTimeout(drawCharts, 150); });
  const SVC = { audiovisual: ['#2A63B8', 'Video institucional', 'Video institucional'], cobertura: ['#29B6C6', 'Cobertura en terreno', 'Cobertura en terreno'], eventos: ['#7A5CC2', 'Evento corporativo', 'Evento corporativo'], redes: ['#3E9E6E', 'Redes sociales', 'Redes sociales'], marca: ['#E08A2E', 'Identidad de marca', 'Identidad de marca'], web: ['#5B6B7F', 'Página web', 'Página web'], other: ['#8FA1B6', 'Otro', 'Otro'] };
  /* filters the owner controls; stage and team drive the job list too */
  let counted = false;
  const F = { period: 6, svc: 'all' };
  const okSvc = b => F.svc === 'all' || (b.project.service || 'other') === F.svc;
  const okPf = b => X().pf === 'all' || X().status(b.project) === X().pf;
  const okAf = b => X().af === 'all' || (X().af === 'none' ? !b.project.assigned_to : b.project.assigned_to === X().af);
  const filtered = () => X().B.filter(b => X().approved(b) && okSvc(b) && okPf(b) && okAf(b));
  const CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  function dd(key, label, cur, opts) {
    const sel = opts.find(o => String(o[0]) === String(cur)) || opts[0];
    const on = String(cur) !== String(opts[0][0]) && key !== 'period';
    return `<div class="dd${on ? ' on' : ''}" data-dd="${key}"><button type="button" class="ddb" aria-haspopup="listbox" aria-expanded="false"><small>${label}</small><b>${esc(sel[1])}</b>${CHEV}</button>
      <ul class="ddm" role="listbox" aria-label="${esc(label)}">${opts.map(([v, l, n]) => `<li><button type="button" role="option" aria-selected="${String(v) === String(cur)}" data-ddv="${esc(v)}"><span>${esc(l)}</span>${n != null ? `<em>${n}</em>` : ''}</button></li>`).join('')}</ul></div>`;
  }
  function filterBar() {
    const all = X().B.filter(X().approved), es = S.L === 'es';
    const ST = ['estimate_sent', 'estimate_accepted', 'progress', 'done'];
    const techs = X().team().filter(m => m.role === 'contractor' && m.active);
    const active = X().pf !== 'all' || X().af !== 'all' || F.svc !== 'all';
    return `<div class="fbar">
      ${dd('period', t('fPeriod'), F.period, [[1, t('p1')], [3, t('p3')], [6, t('p6')], [12, t('p12')]])}
      ${dd('status', t('fStatus'), X().pf, [['all', t('fAll'), all.length], ...ST.map(k => [k, t('st_' + k), all.filter(b => X().status(b.project) === k).length])])}
      ${dd('team', t('fTeam'), X().af, [['all', t('fEvery'), all.length], ...techs.map(m => [m.user_id, m.name, all.filter(b => b.project.assigned_to === m.user_id).length]), ['none', t('fNone'), all.filter(b => !b.project.assigned_to).length]])}
      ${dd('svc', t('fSvc'), F.svc, [['all', t('fAll'), all.length], ...Object.keys(SVC).map(k => [k, SVC[k][es ? 2 : 1], all.filter(b => (b.project.service || 'other') === k).length]).filter(o => o[2])])}
      ${active ? `<button type="button" class="freset" data-freset>${t('fReset')}</button>` : ''}
    </div>`;
  }
  function dash() {
    if (!X() || !X().isAdmin()) return '';
    const all = X().B.filter(X().approved); if (!all.length) return '';
    const B = filtered(), n = F.period, es = S.L === 'es';
    const chartN = Math.max(n, 3), s2 = series(n * 2, B), s = series(chartN, B);
    const sum = (arr, a, b) => arr.slice(a, b).reduce((x, y) => x + y, 0);
    const now = sum(s2.inn, n, 2 * n), prev = sum(s2.inn, 0, n), chg = prev ? Math.round((now - prev) / prev * 100) : null;
    const sp = series(Math.max(n, 6), B).inn;
    const cs = B.map(X().calc), open = cs.reduce((a, c) => a + Math.max(0, c.bal), 0);
    const active = B.filter(b => X().status(b.project) !== 'done');
    const profit = cs.reduce((a, c) => a + (c.profit || 0), 0), rev = cs.reduce((a, c) => a + (c.sub || 0), 0), margin = rev ? Math.round(profit / rev * 100) : 0;
    const ST = ['estimate_sent', 'estimate_accepted', 'progress', 'done'], stc = ST.map(k => B.filter(b => X().status(b.project) === k).length);
    const svc = Object.keys(SVC).map(k => [k, B.filter(b => (b.project.service || 'other') === k).length]).filter(([, c]) => c);
    const smax = Math.max(1, ...svc.map(([, c]) => c));
    const pl = t('p' + n);
    return `<div class="dhead"><h2>${t('dT')} <button type="button" class="info" data-dhelp aria-label="${esc(t('dHelp'))}">?</button></h2><span class="sub">${t('dShowing').replace('{n}', B.length).replace('{t}', all.length)}</span></div>${filterBar()}
      <section class="dash" aria-label="${esc(t('dT'))}">
      <div class="dk hero"><span>${t('dInP')} · ${esc(pl.toLowerCase())}</span><b data-count="${Math.round(now)}">${m0(now)}</b>${chg != null ? `<em class="${chg < 0 ? 'neg' : 'pos'}">${chg >= 0 ? '▲' : '▼'} ${Math.abs(chg)}% <small>${t('dVsPrev')}</small></em>` : '<em class="mut">&nbsp;</em>'}${spark(sp)}</div>
      <div class="dk"><span>${t('dOpen')}</span><b data-count="${Math.round(open)}">${m0(open)}</b><em class="mut">${cs.filter(c => c.bal > 0).length} ${t('dJobs')}</em></div>
      <div class="dk"><span>${t('dProfit')}</span><b data-count="${Math.round(profit)}" class="${profit < 0 ? 'neg' : ''}">${m0(profit)}</b><em class="mut">${margin}% ${t('dMargin')}</em></div>
      <div class="dk"><span>${t('dActive')}</span><b data-count="${active.length}" data-plain>${active.length}</b><em class="mut">${active.map(b => b.project.service).filter((v, i, a) => a.indexOf(v) === i).map(k => `<i class="dot" style="background:${(SVC[k] || SVC.other)[0]}"></i>`).join('')}</em></div>
      ${CH.show ? `<div class="dc wide">${chartBox(Math.max(n, 3), B)}</div>` : `<button type="button" class="dc wide chshow" data-chshow><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>${t('chShow')}</button>`}

      <div class="dc"><h3>${t('dStage')}</h3><div class="stack">${ST.map((k, i) => stc[i] ? `<i class="s-${k}" style="flex:${stc[i]}" title="${esc(t('st_' + k))}: ${stc[i]}"></i>` : '').join('') || '<i style="flex:1;background:#E4E1DA"></i>'}</div>
        <ul class="leg">${ST.map((k, i) => `<li><button type="button" data-jump="status:${k}" class="${X().pf === k ? 'on' : ''}"><i class="s-${k}"></i>${t('st_' + k)}<b>${stc[i]}</b></button></li>`).join('')}</ul>
      <h3 class="h3b">${t('dSvc')}</h3><ul class="hbars">${svc.length ? svc.map(([k, c]) => `<li><button type="button" data-jump="svc:${k}" class="${F.svc === k ? 'on' : ''}"><span>${SVC[k][es ? 2 : 1]}</span><div><i style="--w:${(c / smax * 100).toFixed(0)}%;background:${SVC[k][0]}"></i></div><b>${c}</b></button></li>`).join('') : `<li class="sub">·</li>`}</ul></div>
    </section>`;
  }
  /* dropdown behavior */
  const closeDD = except => document.querySelectorAll('.dd.open').forEach(d => { if (d !== except) { d.classList.remove('open'); d.querySelector('.ddb').setAttribute('aria-expanded', 'false'); } });
  function setF(key, v) {
    if (key === 'period') F.period = +v;
    else if (key === 'svc') F.svc = v;
    else if (key === 'status') X().setPf(v);
    else if (key === 'team') X().setAf(v);
    counted = false; closeDD(); X().render();
  }
  document.addEventListener('click', e => {
    if (e.target.closest('[data-gok]')) { try { localStorage.setItem(gKey(), '1'); } catch (_) {} return X().render(); }
    if (e.target.closest('[data-ghow]')) { try { localStorage.removeItem(gKey()); } catch (_) {} X().render(); return scrollTo({ top: 0, behavior: 'smooth' }); }
    if (e.target.closest('[data-dhelp]')) return sheet(`<h2>${t('dHelp')}</h2><ul class="hlp">${(S.T[S.L].dHelpT || S.T.en.dHelpT).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`);
    const ch = e.target.closest('[data-ch],[data-cht],[data-chshow]');
    if (ch) { if (ch.dataset.ch) { CH[ch.dataset.ch] = !CH[ch.dataset.ch]; if (!SER.some(([k]) => CH[k])) CH.inn = true; } else if (ch.dataset.cht) CH.type = ch.dataset.cht; else CH.show = !CH.show; saveCH(); counted = true; return X().render(); }
    const jb = e.target.closest('[data-jump]');
    if (jb) { const [k, v] = jb.dataset.jump.split(':'); const curV = k === 'svc' ? F.svc : X().pf; return setF(k, curV === v ? 'all' : v); }
    if (e.target.closest('[data-freset]')) { F.svc = 'all'; X().setPf('all'); X().setAf('all'); counted = false; return X().render(); }
    const opt = e.target.closest('[data-ddv]');
    if (opt) return setF(opt.closest('.dd').dataset.dd, opt.dataset.ddv);
    const b = e.target.closest('.ddb');
    if (b) { const d = b.closest('.dd'), open = !d.classList.contains('open'); closeDD(d); d.classList.toggle('open', open); b.setAttribute('aria-expanded', open); if (open) { const s = d.querySelector('[aria-selected=true]'); s && s.focus(); } return; }
    if (!e.target.closest('.dd')) closeDD();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDD();
    const o = e.target.closest && e.target.closest('.ddm [role=option]');
    if (o && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); const li = o.parentElement[e.key === 'ArrowDown' ? 'nextElementSibling' : 'previousElementSibling']; li && li.firstElementChild.focus(); }
  });
  /* numbers count up the first time the dashboard shows */
  new MutationObserver(() => {
    const d = document.querySelector('.dash'); if (!d || counted) return; counted = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    d.querySelectorAll('[data-count]').forEach(el => { const to = +el.dataset.count, plain = el.hasAttribute('data-plain'), t0 = performance.now();
      const tick = now => { const p = Math.min(1, (now - t0) / 1100), v = to * (1 - Math.pow(1 - p, 3)); el.textContent = plain ? Math.round(v) : m0(v); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
  }).observe(document.getElementById('app') || document.body, { childList: true, subtree: false });

  const role = () => { const m = X().me; return m ? m.role : 'admin'; };
  const gKey = () => 'upx-guide-' + role();
  const guideOff = () => { try { return !!localStorage.getItem(gKey()); } catch (_) { return false; } };
  function guide() {
    if (!X() || guideOff()) return '';
    const L = S.T[S.L]['g_' + role()] || S.T.en['g_' + role()] || [];
    return `<section class="guide" aria-label="${esc(t('gT'))}"><div><b>${t('gT')}</b><ol>${L.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div><button type="button" class="primary" data-gok>${t('gOk')}</button></section>`;
  }
  function quick() {
    if (!X()) return '';
    return guide() + `<section class="qa" aria-label="${esc(t('qaT'))}"><div class="qa-head"><h2>${t('qaT')}</h2><div class="qa-r">${guideOff() ? `<button type="button" class="qa-how" data-ghow>${t('gHow')}</button>` : ''}<button class="qa-mic" data-qmic>${svg(ICON.mic)}<span>${t('qaMic')}</span></button></div></div>
      <div class="qa-grid n${actions().length}">${actions().map((k, i) => `<button class="qa-btn" data-qa="${k}" style="--i:${i}">${svg(ICON[k])}<span>${t('qa_' + k)}</span></button>`).join('')}</div></section>`;
  }
  window.UPX = { quick, dash, go, okSvc };
})();
