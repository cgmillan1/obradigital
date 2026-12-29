/* My Fastel: customer app demo. Sample data, kept only in this browser. */
(() => {
  const KEY = 'fastel-demo-acct-v1';
  const base = () => ({
    name: 'Maria', last: 'Lopez (example)', phone: '(801) 555-0142', email: 'maria@example.com',
    addr: '12300 S Fort St, Unit 214', city: 'Draper, UT 84020', building: 'Corner Canyon Flats (example)',
    plan: 'gig', prevPlan: 'p500', home: 'apt', since: F.ago(410),
    ssid: 'Lopez-Home', pass: 'blue-canyon-4821', guest: false, guestPass: 'visit-fastel-77',
    autopay: true, paperless: true, card: 'Visa •••• 4417',
    due: { amt: 60, date: nextDue() },
    bills: [0, 1, 2, 3, 4, 5].map(i => ({ id: 'INV-' + (24180 - i * 37), amt: i === 0 ? 60 : 45, paid: F.ago(2 + i * 30), period: F.ago(32 + i * 30) })),
    devices: [
      { n: 'Maria iPhone', t: 'phone', on: true, mb: 1.2 }, { n: 'Living room TV', t: 'tv', on: true, mb: 18.4 },
      { n: 'Work laptop', t: 'laptop', on: true, mb: 3.1 }, { n: "Kids' tablet", t: 'tab', on: true, paused: true, sched: '9:00 pm to 7:00 am' },
      { n: 'PlayStation', t: 'game', on: true, mb: 0.4 }, { n: 'Front door camera', t: 'cam', on: true, mb: 0.8 },
      { n: 'Kitchen speaker', t: 'spk', on: true, mb: 0.1 }, { n: 'Samsung TV', t: 'tv', on: true, mb: 6.2, newDev: true }
    ],
    tickets: [{ id: 4821, subj: 'Weak Wi-Fi in the back bedroom', subjEs: 'Wi-Fi débil en la recámara de atrás', status: 'open', at: F.ago(5),
      msgs: [{ me: 1, en: 'The Wi-Fi in the back bedroom is weak. Video calls freeze there.', es: 'El Wi-Fi en la recámara de atrás está débil. Las videollamadas se congelan ahí.', at: F.ago(5) },
             { me: 0, who: 'Jake (example), Fastel support', en: 'Thanks Maria! Your router is at the other end of the unit. We can add a free mesh point. Should we bring it Thursday or ship it?', es: '¡Gracias Maria! Tu router está del otro lado del departamento. Podemos poner un punto mesh gratis. ¿Te lo llevamos el jueves o te lo mandamos?', at: F.ago(0, 20) }] }],
    events: [
      { k: 'upgrade', at: F.ago(3, 4) }, { k: 'paid', at: F.ago(2, 6) }, { k: 'maint', at: F.ago(1, 9) },
      { k: 'device', at: F.ago(0, 22) }, { k: 'reply', at: F.ago(0, 20) }
    ],
    next: { en: 'Planned network work in Draper, Dec 22 from 2:00 to 4:00 am. You may see a 5 minute drop.', es: 'Trabajo planeado en la red de Draper, 22 de dic de 2:00 a 4:00 am. Podrías ver una caída de 5 minutos.' },
    notif: { outage: true, bill: true, install: true, tips: false }
  });
  function nextDue() { const d = new Date(); d.setMonth(d.getMonth() + 1, 5); return d.toISOString(); }
  const S = F.get(KEY, null) || base();
  const save = () => F.set(KEY, S);
  let tab = 'home';
  const plans = F.PLANS(), P = id => plans.find(p => p.id === id) || plans[1];
  const order = (F.get('fastel-demo-leads', []) || []).find(l => l.type === 'order');
  const out = F.outage();
  const EMBED = /[?&]embed=1/.test(location.search);

  /* ---------- shell ---------- */
  const TABS = [['home', 'home', () => T('Home', 'Inicio')], ['wifi', 'wifi', () => 'Wi-Fi'], ['bill', 'bill', () => T('Bill', 'Factura')], ['help', 'help', () => T('Help', 'Ayuda')], ['acct', 'user', () => T('Account', 'Cuenta')]];
  function nav() {
    $('#bnav').innerHTML = TABS.map(([k, ic, l]) => `<button type="button" data-tab="${k}" ${tab === k ? 'aria-current="page"' : ''}>${F.svg(ic)}<span>${l()}</span>${k === 'help' && S.tickets.some(t => t.status === 'open') ? '<i class="badge">1</i>' : ''}</button>`).join('');
  }
  $('#bnav').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) go(b.dataset.tab); });
  const ORDER = ['home', 'wifi', 'bill', 'help', 'acct'];
  function go(t) {
    const dir = ORDER.indexOf(t) >= ORDER.indexOf(tab) ? 'fwd' : 'back'; document.documentElement.dataset.dir = dir;
    const doIt = () => { tab = t; render(); scrollTo(0, 0); $('#view').focus({ preventScroll: true }); };
    if (document.startViewTransition && !F.reduce && t !== tab) document.startViewTransition(doIt); else doIt();
  }
  $('#langSlot').append(F.langSeg(() => { texts(); render(); }));
  function texts() {
    document.documentElement.lang = F.lang;
    if ($('#demoBar')) $('#demoBar').textContent = T('Demo with sample data. Nothing you tap here changes a real account.', 'Demo con datos de ejemplo. Nada de lo que toques cambia una cuenta real.');
    $('#wHi').textContent = T('Hi ', 'Hola ') + S.name; $('#wSub').textContent = T('Welcome back to My Fastel', 'Bienvenida de nuevo a Mi Fastel');
  }
  function render() {
    nav();
    const v = $('#view');
    v.innerHTML = ({ home, wifi, bill, help, acct })[tab]();
    bind(v);
  }

  /* ---------- what is new (story) ---------- */
  const SEEN = 'fastel-seen-' + S.addr;
  const lastSeen = () => location.search.includes('demo') ? F.ago(4) : (F.get(SEEN, null) || F.ago(4));
  const newEvents = () => S.events.filter(e => e.at > lastSeen());
  function slides() {
    const ev = newEvents(), has = k => ev.some(e => e.k === k), days = Math.round((Date.now() - new Date(lastSeen())) / 864e5);
    const sl = [];
    if (out) sl.push({ c: '#D64545', i: 'out', h: T('Heads up: service issue near you', 'Aviso: falla cerca de ti'), p: (F.lang === 'es' ? out.es : out.en) + ' ' + T('Estimated fix: ', 'Arreglo estimado: ') + out.eta, cta: [T('See details', 'Ver detalles'), 'help'] });
    sl.push({ ring: 1, h: T(`Since your last visit, ${days} days ago`, `Desde tu última visita, hace ${days} días`), p: has('upgrade') ? T(`Your speed went from ${F.spd(P(S.prevPlan).spd)} to ${F.spd(P(S.plan).spd)}.`, `Tu velocidad pasó de ${F.spd(P(S.prevPlan).spd)} a ${F.spd(P(S.plan).spd)}.`) : T('Here is what happened on your account.', 'Esto pasó en tu cuenta.') });
    if (has('maint')) sl.push({ c: '#16A36A', i: 'net', h: T('Network upgrade in Draper: done', 'Mejora de la red en Draper: lista'), p: T('Finished at 3:12 am. You were offline for 4 minutes while you slept.', 'Terminó a las 3:12 am. Estuviste sin internet 4 minutos mientras dormías.'), list: [T('New fiber equipment in your building', 'Equipo de fibra nuevo en tu edificio'), T('Your router got a security update', 'Tu router recibió una actualización de seguridad')] });
    if (has('paid')) sl.push({ c: '#2287CF', i: 'paid', h: T(`Payment received: ${F.money(S.bills[0].amt)}`, `Pago recibido: ${F.money(S.bills[0].amt)}`), p: T('Thanks! Autopay worked. Your receipt is in Bill.', '¡Gracias! El pago automático funcionó. Tu recibo está en Factura.'), cta: [T('See receipt', 'Ver recibo'), 'bill'] });
    if (has('device')) sl.push({ c: '#FF7A00', i: 'tv', h: T('A new device joined your Wi-Fi', 'Un aparato nuevo se unió a tu Wi-Fi'), p: T('"Samsung TV" connected yesterday at 6:40 pm. Not yours? Pause it in one tap.', '"Samsung TV" se conectó ayer a las 6:40 pm. ¿No es tuyo? Páusalo con un toque.'), cta: [T('Review devices', 'Revisar aparatos'), 'wifi'] });
    if (has('reply')) { const m = S.tickets[0].msgs.at(-1); sl.push({ c: '#132C52', i: 'chat', h: T('Jake from Fastel answered', 'Jake de Fastel te contestó'), p: '"' + m[F.lang] + '"', cta: [T('Reply', 'Responder'), 'ticket'] }); }
    sl.push({ c: '#FF7A00', i: 'need', h: T('We need one thing from you', 'Necesitamos algo de ti'), p: T('Choose how you want your free mesh point: delivered Thursday or shipped.', 'Elige cómo quieres tu punto mesh gratis: entregado el jueves o por paquetería.'), cta: [T('Choose now', 'Elegir ahora'), 'ticket'] });
    sl.push({ c: '#2287CF', i: 'cal', h: T('What is next', 'Lo que sigue'), p: S.next[F.lang] });
    return sl;
  }
  let st = { i: 0, t: 0, raf: 0, paused: false, list: [] };
  /* drawn illustrations for the story (stroke draws in) */
  const sv = b => `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
  const ILL = {
    out: sv('<path pathLength="1" d="M10 70h30l8-14M72 56l8 14h30"/><path pathLength="1" d="M50 48l20 20M70 48 50 68" class="hot"/><circle pathLength="1" cx="60" cy="58" r="28" class="soft"/>'),
    net: sv('<circle pathLength="1" cx="60" cy="24" r="9"/><circle pathLength="1" cx="22" cy="92" r="9"/><circle pathLength="1" cx="98" cy="92" r="9"/><path pathLength="1" d="M55 32 27 84M65 32l28 52M31 92h58"/><path pathLength="1" d="m48 62 9 9 17-19" class="hot"/>'),
    paid: sv('<path pathLength="1" d="M32 14h56v92l-9-6-9 6-10-6-10 6-9-6-9 6z"/><path pathLength="1" d="M44 36h32M44 50h32M44 64h18"/><path pathLength="1" d="m62 84 7 7 14-15" class="hot"/>'),
    tv: sv('<rect pathLength="1" x="16" y="40" width="88" height="56" rx="6"/><path pathLength="1" d="M44 106h32"/><path pathLength="1" d="M42 26a26 26 0 0 1 36 0M50 33a14 14 0 0 1 20 0" class="hot"/>'),
    chat: sv('<path pathLength="1" d="M18 26h60a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H44l-16 14V72H18a8 8 0 0 1-8-8V34a8 8 0 0 1 8-8z"/><path pathLength="1" d="M94 50h8a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8h-6v12l-14-12H62" class="soft"/><path pathLength="1" d="M28 46h40M28 56h26" class="hot"/>'),
    need: sv('<rect pathLength="1" x="26" y="16" width="68" height="90" rx="8"/><path pathLength="1" d="M42 42h36M42 60h36M42 78h20"/><circle pathLength="1" cx="88" cy="88" r="16" class="hot"/><path pathLength="1" d="M88 80v9M88 95v1" class="hot"/>'),
    cal: sv('<rect pathLength="1" x="16" y="24" width="88" height="80" rx="8"/><path pathLength="1" d="M16 46h88M38 14v18M82 14v18"/><path pathLength="1" d="M40 68h8M56 68h8M72 68h8M40 84h8" class="soft"/><circle pathLength="1" cx="76" cy="84" r="7" class="hot"/>')
  };
  function story() {
    st.list = slides(); st.i = 0;
    const el = $('#story'); el.classList.add('on'); el.focus?.();
    draw(); loop();
  }
  function draw() {
    const s = st.list[st.i], el = $('#story');
    const pct = 100;
    el.innerHTML = `<div class="st-bars">${st.list.map((_, j) => `<i><b style="width:${j < st.i ? 100 : 0}%"></b></i>`).join('')}</div>
      <div class="st-head"><img src="icons/logo.png" alt=""><span class="grow">${T('What is new', 'Lo nuevo')}</span><button type="button" data-st="pause" aria-label="${T('Pause', 'Pausar')}">${st.paused ? '▶' : '❚❚'}</button><button type="button" data-st="close" aria-label="${T('Close', 'Cerrar')}">✕</button></div>
      <div class="st-body"><div class="st-tap l" data-st="prev"></div><div class="st-tap r" data-st="next"></div>
        ${s.ring ? `<div class="ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="64" stroke="rgba(255,255,255,.12)" stroke-width="12" fill="none"/><circle cx="75" cy="75" r="64" stroke="#FF7A00" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="402" stroke-dashoffset="${402 - 402 * pct / 100}" style="transition:stroke-dashoffset 1.2s"/></svg><div>${F.spd(P(S.plan).spd)}<small>${T('your speed', 'tu velocidad')}</small></div></div>` : `<div class="st-ill" style="--c:${s.c}">${ILL[s.i] || ''}</div>`}
        <h2>${s.h}</h2><p>${F.esc(s.p).replace(/&quot;/g, '"')}</p>
        ${s.list ? s.list.map(x => `<div class="chk"><i>✓</i>${x}</div>`).join('') : ''}
        ${s.cta ? `<div class="st-cta"><button class="btn btn-o" type="button" data-st-go="${s.cta[1]}">${s.cta[0]}</button></div>` : ''}
      </div>`;
  }
  function loop() {
    cancelAnimationFrame(st.raf); let last = performance.now();
    const step = now => {
      if (!$('#story').classList.contains('on')) return;
      if (!st.paused) st.t += now - last; last = now;
      const bar = $$('.st-bars b')[st.i]; if (bar) bar.style.width = Math.min(100, st.t / 60) + '%';
      if (st.t >= 6000) { if (st.i < st.list.length - 1) { st.i++; st.t = 0; draw(); } else { closeStory(); return; } }
      st.raf = requestAnimationFrame(step);
    };
    if (F.reduce) { st.paused = true; draw(); }
    st.raf = requestAnimationFrame(step);
  }
  function closeStory() { $('#story').classList.remove('on'); cancelAnimationFrame(st.raf); F.set(SEEN, new Date().toISOString()); }
  const stMove = d => { st.i = Math.max(0, Math.min(st.list.length - 1, st.i + d)); st.t = 0; draw(); };
  $('#story').addEventListener('click', e => {
    const a = e.target.closest('[data-st]')?.dataset.st, g = e.target.closest('[data-st-go]')?.dataset.stGo;
    if (g) { closeStory(); if (g === 'ticket') { go('help'); setTimeout(() => openTicket(S.tickets[0].id), 60); } else go(g); return; }
    if (a === 'close') closeStory(); else if (a === 'pause') { st.paused = !st.paused; draw(); } else if (a === 'next') { st.i === st.list.length - 1 ? closeStory() : stMove(1); } else if (a === 'prev') stMove(-1);
  });
  let hold; $('#story').addEventListener('pointerdown', e => { if (e.target.closest('.st-tap')) hold = setTimeout(() => { st.paused = true; }, 250); });
  $('#story').addEventListener('pointerup', () => { if (hold) { clearTimeout(hold); } });
  addEventListener('keydown', e => { if (!$('#story').classList.contains('on')) return; if (e.key === 'Escape') closeStory(); if (e.key === 'ArrowRight') stMove(1); if (e.key === 'ArrowLeft') stMove(-1); });

  /* ---------- HOME ---------- */
  function home() {
    const p = P(S.plan), n = newEvents().length + 2;
    const ord = order ? `<div class="card start"><h3>${T('Your new install', 'Tu instalación nueva')}<span class="pill o">${T('Scheduled', 'Agendada')}</span></h3>
      <p class="muted" style="margin:0 0 10px">${F.esc(order.address || S.addr)} · ${F.esc(order.slot || '')}</p>
      <div class="steps">${[[T('Order placed', 'Pedido hecho'), 1], [T('Install time booked', 'Hora de instalación reservada'), 1], [T('Tech on the way (we text you)', 'Técnico en camino (te avisamos por mensaje)'), 0], [T('You are online', 'Quedas conectado'), 0]].map(([t, d]) => `<div class="stp"><span style="${d ? '' : 'color:var(--gray)'}">${t} ${d ? '✓' : ''}</span></div>`).join('')}</div></div>` : '';
    return `${ord}${out ? `<div class="card" style="border-color:#F3B4B4;background:var(--badb)"><h3 style="color:var(--bad)">${F.svg('alert')} ${T('Service issue near you', 'Falla cerca de ti')}</h3><p>${F.esc(F.lang === 'es' ? out.es : out.en)}</p>${outMap()}<p class="b">${T('Estimated fix: ', 'Arreglo estimado: ')}${F.esc(out.eta)}</p><p class="small muted" style="margin:0">${T('No need to call. We will text you when it is fixed.', 'No necesitas llamar. Te avisamos por mensaje cuando quede.')}</p></div>` : ''}
      <button class="newsbar" type="button" data-story>${F.svg('bell')}<span class="grow">${T(`There are <b>${n} updates</b> since your last visit`, `Hay <b>${n} novedades</b> desde tu última visita`)}</span><b>${T('View', 'Ver')}</b></button>
      <div class="card hero"><div class="row"><span class="dot"></span><b class="grow">${T('You are online', 'Estás en línea')}</b><span class="pill" style="background:rgba(255,255,255,.12);color:#fff">${F.spd(p.spd)}</span></div>
        <div class="gwrap"><svg class="gauge2" viewBox="0 0 220 128" aria-hidden="true"><path d="M20 112a90 90 0 0 1 180 0" class="g-bg"/><path d="M20 112a90 90 0 0 1 180 0" class="g-on" pathLength="1" id="gOn" style="stroke-dasharray:${(.94).toFixed(3)} 1"/>${[...Array(11)].map((_, i) => { const a = Math.PI * (1 - i / 10), x1 = 110 + Math.cos(a) * 78, y1 = 112 - Math.sin(a) * 78, x2 = 110 + Math.cos(a) * (i % 5 ? 72 : 66), y2 = 112 - Math.sin(a) * (i % 5 ? 72 : 66); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="g-t"/>`; }).join('')}<g id="gNeedle" style="transform:rotate(${(-90 + 180 * .94).toFixed(1)}deg)"><line x1="110" y1="112" x2="110" y2="44" class="g-n"/></g><circle cx="110" cy="112" r="6" class="g-c"/></svg>
        <div class="big" id="spdNum">${Math.round(p.spd * .94)} <small>/ ${Math.round(p.spd * .93)} Mbps</small></div></div>
        <div class="small" style="color:#9FB2CC" id="spdWhen">${T('Download / upload · tested 2 min ago', 'Bajada / subida · prueba hace 2 min')}</div>
        <div class="row" style="margin-top:14px;gap:8px"><button class="btn btn-o btn-sm" type="button" data-act="speed">${F.svg('speed')}${T('Run speed test', 'Probar velocidad')}</button><button class="btn btn-w btn-sm" type="button" data-act="restart">${F.svg('restart')}${T('Restart router', 'Reiniciar router')}</button></div></div>
      <div class="qa" style="margin-bottom:12px">
        <button type="button" data-act="share">${F.svg('share')}${T('Share Wi-Fi', 'Compartir Wi-Fi')}</button>
        <button type="button" data-act="pay">${F.svg('pay')}${T('Pay bill', 'Pagar')}</button>
        <button type="button" data-tab2="wifi">${F.svg('wifi')}${T('Devices', 'Aparatos')}</button>
        <button type="button" data-act="fix">${F.svg('tool')}${T('Fix a problem', 'Resolver falla')}</button></div>
      <div class="grid2">
        <div class="card" style="margin:0"><small class="muted b">${T('Next bill', 'Próxima factura')}</small><div style="font:800 24px var(--hd);margin:4px 0">${F.money(S.due.amt)}</div><span class="small muted">${F.date(S.due.date)} · ${S.autopay ? T('Autopay on', 'Pago automático') : T('Autopay off', 'Sin pago automático')}</span></div>
        <div class="card" style="margin:0"><small class="muted b">${T('Your area', 'Tu zona')}</small><div class="row" style="margin:8px 0 4px"><span class="dot ${out ? 'bad' : ''}"></span><b>${out ? T('Issue', 'Falla') : T('All good', 'Todo bien')}</b></div><span class="small muted">${T('Draper network', 'Red de Draper')}</span></div></div>
      <div class="card" style="margin-top:12px"><h3>${T('Latest updates', 'Últimas novedades')}</h3><div class="list">${feed().slice(0, 4).map(f => `<button type="button" class="li" style="border-left:0;border-right:0;border-top:0;background:none;width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit" data-tab2="${f.tab}"><span class="av">${F.svg(f.ic)}</span><span class="t"><b>${f.h}</b><span>${F.rel(f.at)}</span></span>${f.isNew ? `<span class="pill o">${T('New', 'Nuevo')}</span>` : ''}</button>`).join('')}</div></div>
      <div class="card"><h3>${T('Coming up', 'Lo que sigue')}</h3><p class="muted" style="margin:0">${S.next[F.lang]}</p></div>`;
  }
  function outMap() {
    const st = [...Array(7)].map((_, i) => `<path d="M0 ${18 + i * 22}H320" class="om-r"/>`).join('') + [...Array(9)].map((_, i) => `<path d="M${20 + i * 36} 0V160" class="om-r"/>`).join('');
    return `<svg class="omap" viewBox="0 0 320 160" role="img" aria-label="${T('Map of the affected area', 'Mapa de la zona afectada')}">${st}<path d="M0 84H320" class="om-m"/><path d="M164 0V160" class="om-m"/><circle cx="164" cy="84" r="58" class="om-a"/><path d="M156 76l16 16M172 76l-16 16" class="om-x"/><circle cx="214" cy="58" r="6" class="om-h"/><text x="224" y="52" class="om-t">${T('You', 'Tú')}</text></svg>`;
  }
  function feed() {
    const m = { upgrade: ['speed', T(`Speed upgraded to ${F.spd(P(S.plan).spd)}`, `Velocidad subió a ${F.spd(P(S.plan).spd)}`), 'acct'], paid: ['pay', T(`Payment received ${F.money(S.bills[0].amt)}`, `Pago recibido ${F.money(S.bills[0].amt)}`), 'bill'], maint: ['net', T('Network upgrade in Draper finished', 'Terminó la mejora de la red en Draper'), 'home'], device: ['tv', T('New device: Samsung TV', 'Aparato nuevo: Samsung TV'), 'wifi'], reply: ['chat', T('Support answered your ticket', 'Soporte contestó tu reporte'), 'help'] };
    return S.events.slice().reverse().map(e => ({ ic: m[e.k][0], h: m[e.k][1], tab: m[e.k][2], at: e.at, isNew: e.at > lastSeen() }));
  }

  /* ---------- WI-FI ---------- */
  function wifi() {
    const d = S.devices, act = d.filter(x => !x.paused).length;
    return `<h1>Wi-Fi</h1><div class="card"><div class="row"><span class="av">${F.svg('wifi')}</span><div class="grow"><b>${F.esc(S.ssid)}</b><div class="small muted">${T('Your private network', 'Tu red privada')} · Wi-Fi 7</div></div><button class="btn btn-g btn-sm" type="button" data-act="share">${F.svg('share')}${T('Share', 'Compartir')}</button></div>
        <label class="lb">${T('Password', 'Contraseña')}</label><div class="row"><input class="inp grow" id="pw" type="password" value="${F.esc(S.pass)}" readonly aria-label="${T('Wi-Fi password', 'Contraseña del Wi-Fi')}"><button class="btn btn-g btn-sm" type="button" data-act="showpw">${T('Show', 'Ver')}</button><button class="btn btn-g btn-sm" type="button" data-act="copy">${T('Copy', 'Copiar')}</button></div></div>
      <div class="card"><div class="row"><div class="grow"><b>${T('Guest Wi-Fi', 'Wi-Fi para visitas')}</b><div class="small muted">${T('Visitors get internet without seeing your devices.', 'Tus visitas tienen internet sin ver tus aparatos.')}</div></div><label class="sw"><input type="checkbox" data-act="guest" ${S.guest ? 'checked' : ''} aria-label="Guest Wi-Fi"><span></span></label></div>
        ${S.guest ? `<p class="small" style="margin:10px 0 0">${T('Network', 'Red')}: <b>${F.esc(S.ssid)}-Guest</b> · ${T('Password', 'Contraseña')}: <b>${F.esc(S.guestPass)}</b></p>` : ''}</div>
      <div class="card"><h3>${T('Devices', 'Aparatos')} <span class="pill ok">${act} ${T('online', 'en línea')}</span></h3>
        <div class="list">${d.map((x, i) => `<div class="li"><span class="devic">${F.svg(x.t)}</span><span class="t"><b>${F.esc(x.n)} ${x.newDev ? `<span class="pill o">${T('New', 'Nuevo')}</span>` : ''}</b><span>${x.paused ? T('Paused', 'En pausa') + (x.sched ? ' · ' + x.sched : '') : (x.mb > 5 ? T('Streaming now', 'Viendo video ahora') : T('Connected', 'Conectado'))}</span></span>
          <button class="btn ${x.paused ? 'btn-o' : 'btn-g'} btn-sm" type="button" data-pause="${i}">${x.paused ? T('Resume', 'Reanudar') : T('Pause', 'Pausar')}</button></div>`).join('')}</div></div>
      <div class="card"><h3>${T('Bedtime for kids', 'Hora de dormir para niños')}</h3><p class="muted small">${T("Kids' tablet pauses every night 9:00 pm to 7:00 am.", 'La tableta de los niños se pausa cada noche de 9:00 pm a 7:00 am.')}</p><button class="btn btn-g btn-sm" type="button" data-act="bedtime">${T('Edit schedule', 'Cambiar horario')}</button></div>`;
  }

  /* ---------- BILL ---------- */
  function bill() {
    const p = P(S.plan);
    return `<h1>${T('Bill', 'Factura')}</h1>
      <div class="card hero"><small style="color:#9FB2CC" class="b">${T('Next payment', 'Próximo pago')}</small><div class="big" style="margin:6px 0">${F.money(S.due.amt)}</div><div style="color:#C8D4E4">${T('Due', 'Vence')} ${F.date(S.due.date, { month: 'long', day: 'numeric' })} · ${S.card}</div>
        <div class="row" style="margin-top:14px;gap:8px"><button class="btn btn-o btn-sm" type="button" data-act="pay">${T('Pay now', 'Pagar ahora')}</button></div></div>
      <div class="card"><div class="row"><div class="grow"><b>${T('Autopay', 'Pago automático')}</b><div class="small muted">${T('Charged on the due date. We text you 3 days before.', 'Se cobra el día que vence. Te avisamos 3 días antes.')}</div></div><label class="sw"><input type="checkbox" data-act="autopay" ${S.autopay ? 'checked' : ''} aria-label="Autopay"><span></span></label></div>
        <div class="row" style="margin-top:12px"><div class="grow"><b>${T('Paperless bill', 'Factura sin papel')}</b></div><label class="sw"><input type="checkbox" data-act="paperless" ${S.paperless ? 'checked' : ''} aria-label="Paperless"><span></span></label></div></div>
      <div class="card"><h3>${T('Your plan', 'Tu plan')} <button class="btn btn-g btn-sm" type="button" data-act="plans">${T('Change plan', 'Cambiar plan')}</button></h3>
        <div class="row"><span class="av">${F.svg('speed')}</span><div class="grow"><b>Fastel Fiber ${F.spd(p.spd)}</b><div class="small muted">${T('Same speed up and down · No data caps · No contract', 'Misma subida y bajada · Sin límite · Sin contrato')}</div></div><b>${F.money(p[S.home])}/${T('mo', 'mes')}</b></div>
        <p style="margin:12px 0 0"><button class="btn btn-g btn-sm" type="button" data-act="facts">Broadband Facts</button></p></div>
      <div class="card"><h3>${T('History', 'Historial')}</h3><div class="list">${S.bills.map(b => `<div class="li"><span class="av">${F.svg('bill')}</span><span class="t"><b>${F.date(b.period, { month: 'long', year: 'numeric' })}</b><span>${b.id} · ${T('Paid', 'Pagado')} ${F.date(b.paid)}</span></span><b>${F.money(b.amt)}</b><button class="btn btn-g btn-sm" type="button" data-rcpt="${b.id}">${T('Receipt', 'Recibo')}</button></div>`).join('')}</div></div>`;
  }

  /* ---------- HELP ---------- */
  function help() {
    return `<h1>${T('Help', 'Ayuda')}</h1>
      <div class="card ${out ? '' : ''}"><div class="row"><span class="dot ${out ? 'bad' : ''}"></span><div class="grow"><b>${out ? T('Known issue in your area', 'Falla conocida en tu zona') : T('No outages near you', 'No hay fallas cerca de ti')}</b><div class="small muted">${out ? T('Estimated fix: ', 'Arreglo estimado: ') + F.esc(out.eta) : T('Checked just now · Draper network', 'Revisado hace un momento · Red de Draper')}</div></div></div></div>
      <button class="card" type="button" data-act="fix" style="width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit;display:flex;gap:12px;align-items:center"><span class="av" style="background:#FFF1E3;color:var(--orange)">${F.svg('tool')}</span><span class="grow"><b>${T('My internet is slow or down', 'Mi internet está lento o no funciona')}</b><br><span class="small muted">${T('We check your line and walk you through it. 2 minutes.', 'Revisamos tu línea y te guiamos. 2 minutos.')}</span></span>›</button>
      <div class="card"><h3>${T('Your tickets', 'Tus reportes')}</h3><div class="list">${S.tickets.map(t => `<button type="button" class="li" data-ticket="${t.id}" style="border-left:0;border-right:0;border-top:0;background:none;width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit"><span class="av">${F.svg('chat')}</span><span class="t"><b>#${t.id} ${F.esc(F.lang === 'es' ? t.subjEs : t.subj)}</b><span>${T('Last reply', 'Última respuesta')} ${F.rel(t.msgs.at(-1).at)}</span></span><span class="pill ${t.status === 'open' ? 'o' : 'ok'}">${t.status === 'open' ? T('Waiting on you', 'Esperando tu respuesta') : T('Solved', 'Resuelto')}</span></button>`).join('')}</div>
        <button class="btn btn-g btn-sm" style="margin-top:10px" type="button" data-act="newticket">${F.svg('plus')}${T('New question', 'Nueva pregunta')}</button></div>
      <div class="grid2"><a class="card btn-g" style="margin:0;text-decoration:none;color:inherit;display:block" href="tel:+18013223278"><b>${T('Call local team', 'Llamar al equipo local')}</b><div class="small muted">801-322-3278</div></a><a class="card" style="margin:0;text-decoration:none;color:inherit;display:block" href="mailto:customerservice@fastel.com"><b>Email</b><div class="small muted" style="word-break:break-all">customerservice@fastel.com</div></a></div>`;
  }
  function openTicket(id) {
    const t = S.tickets.find(x => x.id == id);
    F.sheet(`<h2>#${t.id} ${F.esc(F.lang === 'es' ? t.subjEs : t.subj)}</h2><div class="msgs">${t.msgs.map(m => `<div class="msg ${m.me ? 'me' : 'them'}">${F.esc(m[F.lang] || m.en)}<small>${m.me ? T('You', 'Tú') : F.esc(m.who)} · ${F.rel(m.at)}</small></div>`).join('')}</div>
      ${t.status === 'open' ? `<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px"><button class="btn btn-g btn-sm" type="button" data-quick="${T('Thursday works, please bring it.', 'El jueves está bien, tráiganlo por favor.')}">${T('Bring it Thursday', 'Tráiganlo el jueves')}</button><button class="btn btn-g btn-sm" type="button" data-quick="${T('Please ship it, thanks!', 'Mándenlo por paquetería, ¡gracias!')}">${T('Ship it', 'Mándenlo')}</button></div>` : ''}
      <div class="row"><input class="inp grow" id="reply" placeholder="${T('Write a message', 'Escribe un mensaje')}"><button class="btn btn-o" type="button" id="send">${T('Send', 'Enviar')}</button></div>`, box => {
      const send = txt => { if (!txt.trim()) return; t.msgs.push({ me: 1, en: txt, es: txt, at: new Date().toISOString() }); save(); openTicket(id);
        setTimeout(() => { t.msgs.push({ me: 0, who: 'Jake (example), Fastel support', en: 'Perfect, it is on the schedule. You will get a text the day before.', es: 'Perfecto, quedó agendado. Te llega un mensaje un día antes.', at: new Date().toISOString() }); t.status = 'solved'; save(); if ($('#sheet.on')) openTicket(id); }, 1500); };
      $('#send', box).onclick = () => send($('#reply', box).value);
      $$('[data-quick]', box).forEach(b => b.onclick = () => send(b.dataset.quick));
    });
  }

  /* ---------- ACCOUNT ---------- */
  function acct() {
    const tg = (k, l) => `<div class="row" style="padding:8px 0"><span class="grow">${l}</span><label class="sw"><input type="checkbox" data-notif="${k}" ${S.notif[k] ? 'checked' : ''} aria-label="${l}"><span></span></label></div>`;
    return `<h1>${T('Account', 'Cuenta')}</h1>
      <div class="card"><div class="row"><span class="av" style="width:52px;height:52px;font-size:20px">${S.name[0]}</span><div class="grow"><b>${F.esc(S.name + ' ' + S.last)}</b><div class="small muted">${T('Customer since', 'Cliente desde')} ${F.date(S.since, { month: 'long', year: 'numeric' })}</div></div></div>
        <div class="list" style="margin-top:8px"><div class="li"><span class="t"><span>${T('Service address', 'Dirección de servicio')}</span><b>${F.esc(S.addr)}, ${F.esc(S.city)}</b></span></div><div class="li"><span class="t"><span>${T('Building', 'Edificio')}</span><b>${F.esc(S.building)}</b></span></div><div class="li"><span class="t"><span>${T('Mobile', 'Celular')}</span><b>${S.phone}</b></span></div><div class="li"><span class="t"><span>Email</span><b>${S.email}</b></span></div></div></div>
      <button class="card" type="button" data-act="move" style="width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit;display:flex;gap:12px;align-items:center"><span class="av">${F.svg('move')}</span><span class="grow"><b>${T('Moving?', '¿Te mudas?')}</b><br><span class="small muted">${T('Take Fastel to your new home or schedule your last day.', 'Lleva Fastel a tu nueva casa o agenda tu último día.')}</span></span>›</button>
      <div class="card"><h3>${T('Text me about', 'Avísame por mensaje de')}</h3>${tg('outage', T('Outages and repair times', 'Fallas y horas de arreglo'))}${tg('bill', T('Bills and payments', 'Facturas y pagos'))}${tg('install', T('Tech visits', 'Visitas del técnico'))}${tg('tips', T('Tips and offers', 'Consejos y ofertas'))}</div>
      <div class="card start"><div class="row"><span class="av" style="background:#FFF1E3;color:var(--orange)">${F.svg('gift')}</span><div class="grow"><b>${T('Give $50, get $50', 'Regala $50, recibe $50')}</b><div class="small muted">${T('Sample referral reward. Fastel picks the real amount.', 'Premio de ejemplo. Fastel elige el monto real.')}</div></div><button class="btn btn-o btn-sm" type="button" data-act="refer">${T('Invite', 'Invitar')}</button></div></div>
      <p class="small muted" style="text-align:center">${T('Demo account. ', 'Cuenta de demo. ')}<button type="button" data-act="reset" style="border:0;background:none;color:var(--blue);font:inherit;cursor:pointer;text-decoration:underline">${T('Reset demo data', 'Reiniciar datos de demo')}</button></p>`;
  }

  /* ---------- actions ---------- */
  function bind(v) {
    v.onclick = e => {
      const s = e.target.closest('[data-story]'); if (s) return story();
      const t2 = e.target.closest('[data-tab2]'); if (t2) return go(t2.dataset.tab2);
      const tk = e.target.closest('[data-ticket]'); if (tk) return openTicket(tk.dataset.ticket);
      const pz = e.target.closest('[data-pause]'); if (pz) { if (navigator.vibrate) navigator.vibrate(8); const d = S.devices[pz.dataset.pause]; d.paused = !d.paused; d.newDev = false; save(); render(); F.toast(d.paused ? T(`${d.n} is paused`, `${d.n} quedó en pausa`) : T(`${d.n} is back online`, `${d.n} volvió a estar en línea`)); return; }
      const rc = e.target.closest('[data-rcpt]'); if (rc) { const b = S.bills.find(x => x.id === rc.dataset.rcpt); F.sheet(`<h2>${T('Receipt', 'Recibo')} ${b.id}</h2><div class="list"><div class="li"><span class="t">Fastel Fiber ${F.spd(P(S.plan).spd)}</span><b>${F.money(b.amt)}</b></div><div class="li"><span class="t">${T('Paid with', 'Pagado con')}</span><b>${S.card}</b></div><div class="li"><span class="t">${T('Date', 'Fecha')}</span><b>${F.date(b.paid, { dateStyle: 'medium' })}</b></div></div><p class="small muted">Fastel Fiber · 66 E. Wadsworth Park Dr., Suite 200, Draper, UT 84020</p><button class="btn btn-n btn-full" type="button" onclick="window.print()">${T('Print or save PDF', 'Imprimir o guardar PDF')}</button>`); return; }
      const a = e.target.closest('[data-act]'); if (!a || a.matches('input')) return;
      ({ speed, restart, share, pay, fix, plans: changePlan, facts, move, refer, bedtime, newticket,
        showpw() { const i = $('#pw'); i.type = i.type === 'password' ? 'text' : 'password'; },
        copy() { navigator.clipboard?.writeText(S.pass); F.toast(T('Password copied', 'Contraseña copiada')); },
        reset() { localStorage.removeItem(KEY); localStorage.removeItem(SEEN); location.reload(); }
      })[a.dataset.act]?.();
    };
    v.onchange = e => {
      const a = e.target.dataset.act, n = e.target.dataset.notif;
      if (a === 'guest') { S.guest = e.target.checked; save(); render(); F.toast(S.guest ? T('Guest Wi-Fi is on', 'Wi-Fi para visitas activado') : T('Guest Wi-Fi is off', 'Wi-Fi para visitas apagado')); }
      if (a === 'autopay' || a === 'paperless') { S[a] = e.target.checked; save(); F.toast(T('Saved', 'Guardado')); }
      if (n) { S.notif[n] = e.target.checked; save(); F.toast(T('Saved', 'Guardado')); }
    };
  }
  function speed() {
    if (tab !== 'home') go('home');
    const p = P(S.plan), el = $('#spdNum'), w = $('#spdWhen'), nd = $('#gNeedle'), on = $('#gOn');
    const d = Math.round(p.spd * (.92 + Math.random() * .05)), u = Math.round(p.spd * (.91 + Math.random() * .05));
    let val = 0, vel = 0, phase = 'down', t0 = performance.now(), shownD = 0;
    const max = p.spd * 1.05;
    w.textContent = T('Testing download...', 'Probando bajada...');
    const step = now => {
      const t = (now - t0) / 1000;
      const goal = phase === 'down' ? (t < 2.4 ? d * (1 + Math.sin(t * 9) * .02) : d) : (t < 2.2 ? u * (1 + Math.sin(t * 8) * .025) : u);
      vel += (goal - val) * .09; vel *= .78; val += vel;
      const f = Math.max(0, Math.min(1, val / max));
      nd.style.transform = `rotate(${(-90 + 180 * f).toFixed(2)}deg)`; on.style.strokeDasharray = `${f.toFixed(3)} 1`;
      if (phase === 'down') el.innerHTML = `${Math.round(val)} <small>/ ... Mbps</small>`;
      else el.innerHTML = `${shownD} <small>/ ${Math.round(val)} Mbps</small>`;
      if (phase === 'down' && t > 2.8) { phase = 'up'; shownD = d; t0 = now; val = 0; vel = 0; w.textContent = T('Testing upload...', 'Probando subida...'); if (navigator.vibrate) navigator.vibrate(6); }
      else if (phase === 'up' && t > 2.8) { el.innerHTML = `${d} <small>/ ${u} Mbps</small>`; w.textContent = T('Download / upload · tested just now · 3 ms', 'Bajada / subida · prueba ahora · 3 ms'); if (navigator.vibrate) navigator.vibrate([8, 40, 8]); return; }
      requestAnimationFrame(step);
    };
    if (F.reduce) { el.innerHTML = `${d} <small>/ ${u} Mbps</small>`; w.textContent = T('Download / upload · tested just now · 3 ms', 'Bajada / subida · prueba ahora · 3 ms'); return; }
    requestAnimationFrame(step);
  }
  function restart() {
    const leds = [['pwr', 'Power'], ['pon', 'PON'], ['los', 'LOS'], ['net', T('Internet', 'Internet')], ['wifi', 'Wi-Fi']];
    F.sheet(`<h2>${T('Restart your router?', '¿Reiniciar tu router?')}</h2><p class="muted">${T('Everyone will be offline for about 2 minutes. Watch the lights: when Internet and Wi-Fi are solid green, you are back.', 'Todos se quedan sin internet unos 2 minutos. Mira las luces: cuando Internet y Wi-Fi quedan verdes fijas, ya volviste.')}</p>
      <div class="router"><div class="rbody"><img src="../assets/img/mark.png" alt=""><div class="leds">${leds.map(([k, l]) => `<div class="led" data-led="${k}"><i></i><span>${l}</span></div>`).join('')}</div></div></div>
      <p id="rt" class="b" style="min-height:1.5em;text-align:center"></p><button class="btn btn-o btn-full" id="rgo" type="button">${T('Restart now', 'Reiniciar ahora')}</button>`, box => {
      const set = (k, st) => { const e = $(`[data-led="${k}"]`, box); e.className = 'led ' + st; };
      leds.forEach(([k]) => set(k, k === 'los' ? '' : 'on'));
      const seq = [
        [0, () => { leds.forEach(([k]) => set(k, '')); $('#rt', box).textContent = T('Turning off...', 'Apagando...'); }],
        [900, () => { set('pwr', 'on'); $('#rt', box).textContent = T('Starting up', 'Encendiendo'); }],
        [1800, () => { set('pon', 'blink'); $('#rt', box).textContent = T('Finding the fiber signal', 'Buscando la señal de la fibra'); }],
        [3600, () => { set('pon', 'on'); $('#rt', box).textContent = T('Fiber signal found', 'Señal de fibra encontrada'); }],
        [4300, () => { set('net', 'blink'); $('#rt', box).textContent = T('Connecting to the internet', 'Conectando a internet'); }],
        [5800, () => { set('net', 'on'); set('wifi', 'blink'); $('#rt', box).textContent = T('Turning Wi-Fi on', 'Prendiendo el Wi-Fi'); }],
        [7000, () => { set('wifi', 'on'); $('#rt', box).textContent = T('Back online. All 8 devices reconnected.', 'En línea de nuevo. Los 8 aparatos se reconectaron.'); if (navigator.vibrate) navigator.vibrate([10, 50, 10]); $('#rgo', box).textContent = T('Done', 'Listo'); $('#rgo', box).disabled = false; $('#rgo', box).onclick = F.close; }]
      ];
      $('#rgo', box).onclick = () => { $('#rgo', box).disabled = true; seq.forEach(([t, f]) => setTimeout(f, F.reduce ? 0 : t)); };
    });
  }
  function share() {
    const wifiStr = `WIFI:T:WPA;S:${S.ssid};P:${S.pass};;`;
    let qr = ''; try { const q = qrcode(0, 'M'); q.addData(wifiStr); q.make(); qr = q.createDataURL(6, 2); } catch (_) {}
    F.sheet(`<h2>${T('Share your Wi-Fi', 'Comparte tu Wi-Fi')}</h2><p class="muted">${T('Your guest points their camera here and joins. No typing.', 'Tu visita apunta su cámara aquí y se conecta. Sin escribir nada.')}</p>${qr ? `<img class="qr" src="${qr}" alt="QR code to join ${F.esc(S.ssid)}">` : ''}<p style="text-align:center"><b>${F.esc(S.ssid)}</b><br><span class="muted">${F.esc(S.pass)}</span></p><button class="btn btn-n btn-full" type="button" id="shr">${T('Send by text', 'Mandar por mensaje')}</button>`, box => {
      $('#shr', box).onclick = () => { const txt = T(`Wi-Fi: ${S.ssid} / Password: ${S.pass}`, `Wi-Fi: ${S.ssid} / Contraseña: ${S.pass}`); navigator.share ? navigator.share({ text: txt }).catch(() => {}) : (navigator.clipboard?.writeText(txt), F.toast(T('Copied, paste it in a text', 'Copiado, pégalo en un mensaje'))); };
    });
  }
  function pay() {
    F.sheet(`<h2>${T('Pay your bill', 'Paga tu factura')}</h2><div class="list"><div class="li"><span class="t">${T('Amount', 'Monto')}</span><b>${F.money(S.due.amt)}</b></div><div class="li"><span class="t">${T('Card on file', 'Tarjeta guardada')}</span><b>${S.card}</b></div></div><p class="small muted">${T('Demo: no card is charged. In the real app this uses Fastel\'s payment processor.', 'Demo: no se cobra ninguna tarjeta. En la app real usa el procesador de pagos de Fastel.')}</p><button class="btn btn-o btn-full" id="pg" type="button">${T('Pay', 'Pagar')} ${F.money(S.due.amt)}</button>`, box => {
      $('#pg', box).onclick = () => { S.bills.unshift({ id: 'INV-' + (24180 + 37), amt: S.due.amt, paid: new Date().toISOString(), period: new Date().toISOString() }); const d = new Date(S.due.date); d.setMonth(d.getMonth() + 1); S.due.date = d.toISOString(); save(); F.close(); F.toast(T('Paid. Receipt sent to your email.', 'Pagado. Te mandamos el recibo por correo.')); render(); };
    });
  }
  function fix() {
    const steps = [
      { q: T('Is the problem on every device or just one?', '¿El problema es en todos los aparatos o en uno?'), a: [[T('All devices', 'Todos'), 1], [T('Just one', 'Solo uno'), 'one']] },
      { q: T('We checked your line: the fiber to your unit is healthy and there are no outages near you. Let us restart your router.', 'Revisamos tu línea: la fibra a tu unidad está bien y no hay fallas cerca. Vamos a reiniciar tu router.'), a: [[T('Restart router', 'Reiniciar router'), 2]] },
      { q: T('Router restarted. Is it working now?', 'Router reiniciado. ¿Ya funciona?'), a: [[T('Yes, fixed', 'Sí, ya quedó'), 'done'], [T('Still not working', 'Sigue sin funcionar'), 3]] },
      { q: T('Let us send a tech. Pick a time, it is free.', 'Te mandamos un técnico. Elige una hora, es gratis.'), slots: 1 }
    ];
    const show = i => {
      if (i === 'done') { F.sheet(`<div style="text-align:center"><div style="font-size:50px">🎉</div><h2>${T('Great, you are back!', '¡Listo, ya estás conectado!')}</h2><p class="muted">${T('Took 1 minute. No phone call needed.', 'Tomó 1 minuto. Sin llamar.')}</p></div>`); return; }
      if (i === 'one') { F.sheet(`<h2>${T('Just one device', 'Solo un aparato')}</h2><div class="steps"><div class="stp">${T('Turn its Wi-Fi off and on.', 'Apaga y prende su Wi-Fi.')}</div><div class="stp">${T('Check it is not paused in Wi-Fi > Devices.', 'Revisa que no esté en pausa en Wi-Fi > Aparatos.')}</div><div class="stp">${T('Move closer to the router and try again.', 'Acércate al router y prueba otra vez.')}</div></div><button class="btn btn-n btn-full" style="margin-top:14px" type="button" onclick="F.close()">${T('Got it', 'Entendido')}</button>`); return; }
      const s = steps[i];
      const days = [1, 2].map(k => { const d = new Date(); d.setDate(d.getDate() + k); return d; });
      F.sheet(`<p class="small muted b">${T('Step', 'Paso')} ${i + 1} / 4</p><h2>${s.q}</h2>${i === 1 ? `<div class="bar" style="margin:10px 0"><i style="width:100%"></i></div>` : ''}
        ${s.a ? s.a.map(([l, n]) => `<button class="btn ${n === 'done' || n === 2 || n === 1 ? 'btn-o' : 'btn-g'} btn-full" style="margin-top:8px" type="button" data-n="${n}">${l}</button>`).join('') : ''}
        ${s.slots ? days.map(d => `<p class="b" style="margin:12px 0 6px">${F.date(d.toISOString(), { weekday: 'long', month: 'short', day: 'numeric' })}</p><div class="slots">${['8-10 am', '12-2 pm', '3-5 pm'].map(x => `<button type="button" aria-pressed="false">${x}</button>`).join('')}</div>`).join('') + `<button class="btn btn-o btn-full" style="margin-top:14px" type="button" id="book">${T('Book visit', 'Agendar visita')}</button>` : ''}`, box => {
        $$('[data-n]', box).forEach(b => b.onclick = () => { const n = b.dataset.n; if (n === '2') { F.toast(T('Restarting router...', 'Reiniciando router...')); setTimeout(() => show(2), 1400); } else show(isNaN(n) ? n : +n); });
        $$('.slots button', box).forEach(b => b.onclick = () => $$('.slots button', box).forEach(x => x.setAttribute('aria-pressed', x === b)));
        const bk = $('#book', box); if (bk) bk.onclick = () => { S.tickets.unshift({ id: 4890, subj: 'Tech visit: internet down', subjEs: 'Visita técnica: sin internet', status: 'open', at: new Date().toISOString(), msgs: [{ me: 0, who: 'Fastel', en: 'Your tech visit is booked. We will text you when the tech is on the way.', es: 'Tu visita quedó agendada. Te avisamos por mensaje cuando el técnico vaya en camino.', at: new Date().toISOString() }] }); save(); F.close(); F.toast(T('Visit booked. Check Help for updates.', 'Visita agendada. Revisa Ayuda para novedades.')); go('help'); };
      });
    };
    show(0);
  }
  function changePlan() {
    F.sheet(`<h2>${T('Change plan', 'Cambiar plan')}</h2>${plans.filter(p => p.on).map(p => `<div class="card" style="box-shadow:none;${p.id === S.plan ? 'border-color:var(--orange)' : ''}"><div class="row"><div class="grow"><b>${F.spd(p.spd)}</b><div class="small muted">${T('Same speed up and down', 'Misma subida y bajada')}</div></div><b>${F.money(p[S.home])}/${T('mo', 'mes')}</b>${p.id === S.plan ? `<span class="pill o">${T('Current', 'Actual')}</span>` : `<button class="btn btn-o btn-sm" type="button" data-pl="${p.id}">${T('Switch', 'Cambiar')}</button>`}</div></div>`).join('')}<p class="small muted">${T('Changes apply in minutes. No visit, no fee.', 'El cambio aplica en minutos. Sin visita, sin cargo.')}</p>`, box => {
      $$('[data-pl]', box).forEach(b => b.onclick = () => { S.prevPlan = S.plan; S.plan = b.dataset.pl; S.due.amt = P(S.plan)[S.home]; S.events.push({ k: 'upgrade', at: new Date().toISOString() }); save(); F.close(); F.toast(T('Plan changed. Your new speed is live.', 'Plan cambiado. Tu nueva velocidad ya está activa.')); render(); });
    });
  }
  function facts() { const p = P(S.plan); F.sheet(`<div style="border:2px solid #000;padding:14px;font-family:Arial;color:#000"><h2 style="font:900 26px Arial;border-bottom:8px solid #000;padding-bottom:6px">Broadband Facts</h2><p><b>Fastel Fiber ${F.spd(p.spd)}</b></p><p>${T('Monthly price', 'Precio mensual')}: <b>${F.money(p[S.home])}</b> · ${T('Not an introductory rate', 'No es precio de introducción')}</p><p>${T('Typical download / upload', 'Bajada / subida típica')}: ${Math.round(p.spd * .94)} / ${Math.round(p.spd * .94)} Mbps · ${T('Latency', 'Latencia')} 4 ms</p><p>${T('Data included: Unlimited', 'Datos: Ilimitados')}</p></div><p class="small muted">${T('Sample numbers for the demo.', 'Números de ejemplo para la demo.')}</p>`); }
  function move() {
    F.sheet(`<h2>${T('Moving', 'Mudanza')}</h2><label class="lb">${T('New address', 'Nueva dirección')}</label><input class="inp" id="na" placeholder="${T('Street, city', 'Calle, ciudad')}"><label class="lb">${T('Move date', 'Fecha de mudanza')}</label><input class="inp" id="nd" type="date"><div id="mr" style="margin-top:12px"></div><button class="btn btn-o btn-full" style="margin-top:12px" id="mc" type="button">${T('Check new address', 'Revisar nueva dirección')}</button>`, box => {
      $('#mc', box).onclick = () => { const a = $('#na', box).value; const ok = /draper|sandy|jordan/i.test(a); $('#mr', box).innerHTML = a ? (ok ? `<div class="card" style="background:var(--okb);box-shadow:none"><b>✓ ${T('Fastel is there! We will move your service that day.', '¡Hay Fastel ahí! Pasamos tu servicio ese día.')}</b></div>` : `<div class="card" style="background:var(--warnb);box-shadow:none"><b>${T('Not there yet. We will help you schedule your last day and let you know when we arrive.', 'Todavía no llegamos. Te ayudamos a agendar tu último día y te avisamos cuando lleguemos.')}</b></div>`) : ''; };
    });
  }
  function refer() { const txt = T('Get Fastel Fiber with my link and we both get $50: fastel.com/r/MARIA50', 'Contrata Fastel Fiber con mi enlace y los dos recibimos $50: fastel.com/r/MARIA50'); navigator.share ? navigator.share({ text: txt }).catch(() => {}) : (navigator.clipboard?.writeText(txt), F.toast(T('Invite link copied', 'Enlace copiado'))); }
  function bedtime() { F.sheet(`<h2>${T('Bedtime schedule', 'Horario para dormir')}</h2><label class="lb">${T('Pause from', 'Pausar desde')}</label><input class="inp" type="time" value="21:00"><label class="lb">${T('Until', 'Hasta')}</label><input class="inp" type="time" value="07:00"><button class="btn btn-o btn-full" style="margin-top:14px" type="button" onclick="F.close();F.toast(T('Schedule saved','Horario guardado'))">${T('Save', 'Guardar')}</button>`); }
  function newticket() { F.sheet(`<h2>${T('New question', 'Nueva pregunta')}</h2><textarea class="inp" rows="4" id="nq" placeholder="${T('Tell us what is going on', 'Cuéntanos qué pasa')}"></textarea><button class="btn btn-o btn-full" style="margin-top:12px" type="button" id="nqs">${T('Send to local team', 'Enviar al equipo local')}</button>`, box => { $('#nqs', box).onclick = () => { const q = $('#nq', box).value.trim(); if (!q) return; S.tickets.unshift({ id: 4891, subj: q.slice(0, 40), subjEs: q.slice(0, 40), status: 'open', at: new Date().toISOString(), msgs: [{ me: 1, en: q, es: q, at: new Date().toISOString() }] }); save(); F.close(); render(); F.toast(T('Sent. We usually answer in under 1 hour.', 'Enviado. Normalmente contestamos en menos de 1 hora.')); }; }); }

  /* ---------- start ---------- */
  texts(); render();
  const w = $('#welcome');
  if (EMBED) { w.remove(); $('#demoBar').remove(); document.body.classList.add('embed'); }
  else setTimeout(() => { w.style.opacity = 0; setTimeout(() => { w.remove(); if (newEvents().length || out) story(); }, 500); }, F.reduce ? 300 : 2600);
})();
