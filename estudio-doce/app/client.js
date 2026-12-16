{
const S = APP, t = S.t, esc = S.esc, money = S.money, fdate = S.fdate, $ = q => document.querySelector(q), app = $('#app');
const tok = new URLSearchParams(location.search).get('p') || '';
let b = null, contact = {}, state = 'loading', tab = 'overview', mf = 'all', sending = false;
let myName = ''; try { myName = localStorage.getItem((BRAND.key + '-name')) || ''; } catch (_) {}
S.setLang(S.L);
const SEEN = {}, STORIED = {}; let NEED = [];
try { localStorage.setItem(BRAND.key + '-visits', String(+(localStorage.getItem(BRAND.key + '-visits') || 0) + 1)); } catch (_) {}
const keepName = v => { myName = v; try { localStorage.setItem((BRAND.key + '-name'), v); } catch (_) {} };

/* ---------- job closeout (10_job_closeout.sql): finished work, sign-off, balance, rating and Google review ---------- */
S.addText({
  coDoneT: '¡Tu proyecto está terminado!', coDoneS: 'Terminado el {d}. Revisa las fotos finales y confirma que todo quedó como lo esperabas.',
  coFinal: 'Fotos finales', coSignT: 'Aprobar el trabajo terminado', coSignS: 'Escribe tu nombre para confirmar que revisaste el trabajo y estás de acuerdo.',
  coSignBtn: 'Apruebo el trabajo', coSigned: 'Aprobado por {n} el {d}', coSignedToast: 'Gracias, quedó aprobado',
  coBal: 'Saldo pendiente', coPay: 'Pagar en línea', coPaid: 'Pagado completo', coPayHow: 'Cómo pagar',
  coRateT: '¿Cómo fue tu experiencia?', coRateS: 'Tu opinión le llega directo a {c}.', coRateBtn: 'Calificar mi experiencia',
  coRated: 'Calificaste tu experiencia con {s} de 5', coReviewAgain: 'Dejar reseña en Google',
  rvAsk: '¿Cómo fue tu experiencia con {c}?', rvStar1: '1 estrella', rvStarN: '{n} estrellas', rvNote: 'Cuéntanos más (opcional)',
  rvNotePh: 'Lo que más te gustó o lo que podemos mejorar', rvSend: 'Enviar', rvPick: 'Elige de 1 a 5 estrellas', rvLater: 'Ahora no',
  rvThanksT: '¡Gracias!', rvGoogleS: '¿Nos ayudas contándolo en Google? Toma menos de un minuto y ayuda a otras familias a encontrarnos.',
  rvGoogle: 'Dejar reseña en Google', rvGoogleCopy: 'Copiar mi comentario y abrir Google', rvCopied: 'Tu comentario se copió: pégalo en Google',
  rvLowT: 'Gracias por decírnoslo', rvLowS: '{n} va a revisar lo que nos contaste y te va a contactar para arreglarlo.',
  rvLowGoogle: 'También puedes dejar tu reseña en Google si quieres.', rvDone: 'Listo', rvWait: 'Ya guardamos tu calificación. Intenta cambiarla en un minuto.'
}, {
  coDoneT: 'Your project is complete!', coDoneS: 'Completed on {d}. Look over the final photos and confirm everything is how you expected.',
  coFinal: 'Final photos', coSignT: 'Approve the finished work', coSignS: 'Type your name to confirm you reviewed the work and you are happy with it.',
  coSignBtn: 'I approve the work', coSigned: 'Approved by {n} on {d}', coSignedToast: 'Thank you, it is approved',
  coBal: 'Balance due', coPay: 'Pay online', coPaid: 'Paid in full', coPayHow: 'How to pay',
  coRateT: 'How was your experience?', coRateS: 'Your feedback goes straight to {c}.', coRateBtn: 'Rate my experience',
  coRated: 'You rated your experience {s} out of 5', coReviewAgain: 'Leave a Google review',
  rvAsk: 'How was your experience with {c}?', rvStar1: '1 star', rvStarN: '{n} stars', rvNote: 'Tell us more (optional)',
  rvNotePh: 'What you liked most or what we can do better', rvSend: 'Send', rvPick: 'Pick 1 to 5 stars', rvLater: 'Not now',
  rvThanksT: 'Thank you!', rvGoogleS: 'Would you share it on Google? It takes less than a minute and helps other families find us.',
  rvGoogle: 'Leave a Google review', rvGoogleCopy: 'Copy my comment and open Google', rvCopied: 'Your comment was copied: paste it on Google',
  rvLowT: 'Thank you for telling us', rvLowS: '{n} will look at what you told us and reach out to make it right.',
  rvLowGoogle: 'You can also leave your review on Google if you like.', rvDone: 'Done', rvWait: 'Your rating is saved. Try changing it again in a minute.'
});
const fill = (s, o) => Object.entries(o).reduce((a, [k, v]) => a.split('{' + k + '}').join(v), s);
const isDone = () => b && b.project.status === 'done';
const httpsUrl = u => /^https:\/\/\S+$/.test(String(u || '')) ? String(u) : '';
const RV_KEY = () => BRAND.key + '-rv-' + tok;
const rvSnoozed = () => { try { return Date.now() - (+localStorage.getItem(RV_KEY()) || 0) < 3 * 864e5; } catch (_) { return false; } };
const rvSnooze = () => { try { localStorage.setItem(RV_KEY(), String(Date.now())); } catch (_) {} };
let rvAuto = false;
/* opens the rating popup once per visit, only after the welcome screen is closed and never while typing */
function autoRate() {
  const sp = document.getElementById('splash');
  if (sp && !sp.classList.contains('out')) return setTimeout(autoRate, 600);
  if (document.querySelector('.story')) return setTimeout(autoRate, 1000);
  setTimeout(() => { if (isDone() && !b.project.rating && !document.activeElement?.matches('input,textarea')) rateDialog(); }, 1200);
}

function closeout(c) {
  const p = b.project, k = contact, after = (b.photos || []).filter(x => x.kind === 'after').map(x => x.path).slice(0, 6);
  const payUrl = httpsUrl(k.pay_link), gUrl = httpsUrl(k.google_review_url), bal = Math.round(c.bal * 100) / 100;
  const sign = p.signoff_at
    ? `<p class="cosigned"><span class="dot y" aria-hidden="true">✓</span>${esc(fill(t('coSigned'), { n: p.signoff_by || '', d: fdate(p.signoff_at) }))}</p>`
    : `<h3>${t('coSignT')}</h3><p class="sub">${t('coSignS')}</p><div class="acts"><input id="signname" value="${esc(myName)}" placeholder="${t('yourName')}" aria-label="${t('yourName')}" autocomplete="name"><button class="primary glow" data-signoff>${t('coSignBtn')}</button></div>`;
  const pay = bal > 0.5
    ? `<div class="cobal"><div><small>${t('coBal')}</small><b>${money(bal)}</b></div>${payUrl ? `<a class="primary" href="${esc(payUrl)}" target="_blank" rel="noopener noreferrer">${t('coPay')}</a>` : ''}</div>${k.pay_note ? `<p class="sub" style="margin:8px 0 0"><b>${t('coPayHow')}:</b> ${esc(k.pay_note)}</p>` : ''}`
    : `<p class="cosigned"><span class="dot y" aria-hidden="true">✓</span>${t('coPaid')} · ${money(c.paid)}</p>`;
  const rate = p.rating
    ? `<p class="cosigned"><span class="stars" aria-hidden="true">${'★'.repeat(p.rating)}${'☆'.repeat(5 - p.rating)}</span>${esc(fill(t('coRated'), { s: p.rating }))}</p>${gUrl ? `<button class="btn2" data-google>${t('coReviewAgain')}</button>` : ''}`
    : `<h3>${t('coRateT')}</h3><p class="sub">${esc(fill(t('coRateS'), { c: k.company || BRAND.name }))}</p><button class="${p.signoff_at ? 'primary glow' : 'btn2'}" data-rate>${t('coRateBtn')}</button>`;
  return `<div class="card closeout"><h2>${t('coDoneT')}</h2><p class="sub">${esc(fill(t('coDoneS'), { d: fdate(p.completed_at || p.end_date || S.today()) }))}</p>
  ${after.length ? `<h3>${t('coFinal')}</h3>${S.photos(after)}` : ''}
  <div class="costep">${sign}</div><div class="costep">${pay}</div><div class="costep">${rate}</div></div>`;
}

/* rating popup: asks everyone the same question and offers Google to everyone (no review gating) */
function rateDialog() {
  if (document.querySelector('.rv') || !isDone()) return;
  const k = contact, gUrl = httpsUrl(k.google_review_url), back = document.activeElement;
  let stars = 0, note = '', busy = false;
  const d = document.createElement('div'); d.className = 'rv'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'rvt');
  const close = snooze => { if (snooze) rvSnooze(); d.remove(); removeEventListener('keydown', key); back && back.focus && back.focus(); };
  const key = e => {
    if (e.key === 'Escape') { e.preventDefault(); close(!b.project.rating); }
    if (e.key === 'Tab') { const f = [...d.querySelectorAll('button,textarea,a[href]')].filter(x => !x.disabled); if (!f.length) return; const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  };
  const ask = () => `<div class="rvbox"><button class="rvx ghost" data-rvclose aria-label="${t('close')}">✕</button>
    <h2 id="rvt">${esc(fill(t('rvAsk'), { c: k.company || BRAND.name }))}</h2>
    <div class="rvstars" role="group" aria-label="${t('rvPick')}">${[1, 2, 3, 4, 5].map(n => `<button data-star="${n}" aria-pressed="${n <= stars}" aria-label="${n === 1 ? t('rvStar1') : fill(t('rvStarN'), { n })}" class="${n <= stars ? 'on' : ''}">★</button>`).join('')}</div>
    <label class="rvlab">${t('rvNote')}<textarea id="rvnote" rows="3" maxlength="1000" placeholder="${t('rvNotePh')}">${esc(note)}</textarea></label>
    <div class="acts"><button class="primary" data-rvsend${busy ? ' disabled' : ''}>${t('rvSend')}</button><button class="btn2" data-rvclose>${t('rvLater')}</button></div></div>`;
  const googleBtn = (cls, label) => gUrl ? `<button class="${cls}" data-google>${label}</button>` : '';
  const thanks = () => stars >= 4
    ? `<div class="rvbox"><h2 id="rvt">${t('rvThanksT')}</h2>${gUrl ? `<p>${t('rvGoogleS')}</p>` : ''}<div class="acts">${googleBtn('primary glow', note ? t('rvGoogleCopy') : t('rvGoogle'))}<button class="btn2" data-rvclose>${gUrl ? t('rvLater') : t('rvDone')}</button></div></div>`
    : `<div class="rvbox"><h2 id="rvt">${t('rvLowT')}</h2><p>${esc(fill(t('rvLowS'), { n: k.name || k.company || BRAND.name }))}</p>${gUrl ? `<p class="sub">${t('rvLowGoogle')}</p>` : ''}<div class="acts"><button class="primary" data-rvclose>${t('rvDone')}</button>${googleBtn('btn2', note ? t('rvGoogleCopy') : t('rvGoogle'))}</div></div>`;
  const paint = h => { d.innerHTML = h; (d.querySelector('[data-star].on') || d.querySelector('[data-star]') || d.querySelector('.acts .primary') || d.querySelector('button')).focus(); };
  d.addEventListener('click', async e => {
    if (e.target === d) return close(!b.project.rating);
    const x = e.target.closest('button'); if (!x) return; const s = x.dataset;
    if (s.star) { stars = +s.star; note = (d.querySelector('#rvnote') || {}).value || note; d.querySelectorAll('[data-star]').forEach(y => { const on = +y.dataset.star <= stars; y.classList.toggle('on', on); y.setAttribute('aria-pressed', on); }); }
    else if ('rvclose' in s) close(!b.project.rating);
    else if ('rvsend' in s) {
      note = (d.querySelector('#rvnote') || {}).value.trim();
      if (!stars) { S.toast(t('rvPick')); return d.querySelector('[data-star]').focus(); }
      if (busy) return; busy = true; x.disabled = true;
      try { await API.clientRate(tok, stars, note); b.project.rating = stars; render(); paint(thanks()); load(); }
      catch (er) { console.error(er); busy = false; x.disabled = false; S.toast(/invalid/i.test(er.message || '') && b.project.rating ? t('rvWait') : t('error')); }
    }
    else if ('google' in s) { openGoogle(note); close(false); }
  });
  addEventListener('keydown', key); document.body.appendChild(d); paint(ask());
}
function openGoogle(note) {
  const u = httpsUrl(contact.google_review_url); if (!u) return;
  // copy first, then open in the same tap so phones do not block the new tab
  if (note && navigator.clipboard) navigator.clipboard.writeText(note).then(() => S.toast(t('rvCopied')), () => {});
  const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; document.body.appendChild(a); a.click(); a.remove();
  API.clientReviewClick(tok).catch(() => {});
}

function shell(inner) { return S.header() + inner; }
function message(txt, retry) { return shell(`<div class="center"><div class="box">${S.MARK('l')}<p class="sub" style="font-size:18px;margin-top:16px">${esc(txt)}</p>${retry ? `<button class="primary" data-reload>${t('retry')}</button>` : ''}</div></div>`); }

const GR = [['g_sum', ['overview']], ['g_money', ['pays', 'estimate', 'changes']], ['g_work', ['steps', 'updates', 'materials']], ['docs', ['docs']], ['messages', ['messages']]];
function page() {
  const p = b.project, c = S.calc(b), C = 2 * Math.PI * 80, pend = b.change_orders.filter(x => x.status === 'pending').length;
  const secs = { overview, estimate, pays, changes, materials, steps, updates, messages, ...(b.documents && b.documents.length ? { docs } : {}) };
  return shell(`<section class="hero"><div class="wrap"><div><div class="who">${esc(p.client_name)}</div><h1>${esc(p.title)}</h1>
  <div class="meta"><span>${esc(p.address)}</span>${p.start_date ? `<span>${t('start')}: ${fdate(p.start_date)}</span>` : ''}${p.end_date ? `<span>${t('end')}: ${fdate(p.end_date)}</span>` : ''}</div><span class="chip">${t('st_' + p.status)}</span></div>
  <div class="ring" role="img" aria-label="${c.pct}% ${t('done')}"><svg viewBox="0 0 190 190"><defs><linearGradient id="rg"><stop offset="0" stop-color="${BRAND.colors.accent}"/><stop offset="1" stop-color="${BRAND.colors.accent2}"/></linearGradient></defs><circle cx="95" cy="95" r="80" fill="none" stroke="#2a2a2e" stroke-width="14"/><circle cx="95" cy="95" r="80" fill="none" stroke="url(#rg)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - c.pct / 100)}"/></svg><div><b>${c.pct}%</b><small>${t('done')}</small></div></div></div></section>
  <nav class="tabs"><div class="wrap">${GR.filter(([, ks]) => ks.some(k => secs[k])).map(([g, ks]) => { const on = ks.includes(tab), first = ks.find(k => secs[k]); const n = g === 'g_money' && pend ? pend : 0; return `<button data-tab="${on ? tab : first}" class="${on ? 'on' : ''}">${t(g)}${n ? `<span class="badge">${n}</span>` : ''}</button>`; }).join('')}</div></nav>
  ${(() => { const g = GR.find(([, ks]) => ks.includes(tab)), ks = g ? g[1].filter(k => secs[k]) : []; return ks.length > 1 ? `<nav class="subtabs" aria-label="${t(g[0])}"><div class="wrap">${ks.map(k => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${t(k)}${k === 'changes' && pend ? `<span class="badge">${pend}</span>` : ''}</button>`).join('')}</div></nav>` : ''; })()}
  <main tabindex="-1"><div class="wrap">${secs[tab](c)}</div></main><footer><div>© ${esc(contact.company || BRAND.name)}</div><button data-reload>${t('refresh')}</button></footer>`);
}
/* homeowner first visit: what this page is, in three lines */
const HKEY = () => 'up-how-' + (b && b.project.id);
const howOff = () => { try { return !!localStorage.getItem(HKEY()); } catch (_) { return false; } };
function howCard() {
  if (howOff()) return '';
  return `<div class="card how"><h2>${t('howT')}</h2><ol><li>${t('how1')}</li><li>${t('how2')}</li><li>${t('how3')}</li></ol><button class="primary" data-howok>${t('howOk')}</button></div>`;
}
/* insurance jobs: payments named "Insurance..." or "Seguro..." are billed to the carrier, the rest is the homeowner's part */
function whoPays(c) {
  const ms = b.milestones || [], ins = m => /insur|seguro|carrier|aseguradora/i.test(m.label || '');
  if (!ms.some(ins)) return '';
  const youT = ms.filter(m => !ins(m)).reduce((a, m) => a + (+m.amount || 0), 0), insT = ms.filter(ins).reduce((a, m) => a + (+m.amount || 0), 0);
  const paidBy = re => b.payments.filter(p => re.test(p.note || '')).reduce((a, p) => a + (+p.amount || 0), 0);
  const insPaid = paidBy(/insur|seguro|carrier|aseguradora/i), youPaid = Math.max(0, c.paid - insPaid);
  const row = (lbl, sub, tot, paid) => `<div class="wp"><div><b>${lbl}</b><small>${sub}</small></div><div class="wpn"><b>${money(tot)}</b><small>${paid >= tot - 0.5 ? `<span class="okp">✓ ${t('wpPaid')}</span>` : `${money(tot - paid)} ${t('wpLeft')}`}</small></div></div>`;
  return `<div class="card wpc"><h2>${t('wpT')}</h2>${row(t('wpYou'), t('wpYouS'), youT, youPaid)}${row(t('wpIns'), t('wpInsS'), insT, insPaid)}<p class="sub" style="margin:10px 0 0">${t('wpNote')}</p></div>`;
}
function overview(c) {
  const nx = b.steps.find(s => !s.done), pend = b.change_orders.filter(x => x.status === 'pending'), ts = S.cn.ts;
  NEED = pend.map(x => ({ txt: x.title, sub: money(x.amount), btn: t('changes'), go: { tab: 'changes' } }));
  const prev = SEEN[b.project.id], since = prev ? prev.at : Date.now(), F = S.cn.feed(b, contact), fresh = F.filter(e => e.at > since);
  const newsBar = fresh.length ? `<button class="card newsbar" data-story>${S.cn.ico('photos')}<span><b>${fresh.length === 1 ? t('cnNews1') : t('cnNews').replace('{n}', fresh.length)}</b></span><span class="nb-go">${t('cnSee')} ›</span></button>` : '';
  const prog = `<div class="card prog"><h2>${t('cnProgT')}</h2><div class="prog-row"><b class="prog-pct">${c.pct}%</b><div class="prog-main"><div class="bar"><i style="width:${c.pct}%"></i></div><small class="sub">${t('cnStepsDone').replace('{a}', c.sd).replace('{b}', b.steps.length)}</small></div></div>
    ${nx ? `<p class="prog-now"><small>${t('cnStepNow')}</small><b>${esc(nx.title)}</b></p>` : b.steps.length ? `<p class="prog-now"><b>${t('cnDoneAll')}</b></p>` : ''}<div class="acts"><button class="btn2" data-tab="updates">${t('cnHistory')}</button></div></div>`;
  const allPh = F.filter(e => e.k === 'photos').flatMap(e => e.u.photos.map(p => ({ p, at: e.at })));
  const phCard = `<div class="card phc"><div class="hd2"><h2>${t('cnPhotosCard')}</h2>${allPh.length > 6 ? `<button class="linkbtn" data-tab="updates">${t('cnSeeAll').replace('{n}', allPh.length)}</button>` : ''}</div>
    ${allPh.length ? `<div class="phgrid">${allPh.slice(0, 6).map(x => { const u = API.photoUrl(x.p); return `<button class="ph" data-photo="${esc(u)}" aria-label="${t('open')}"><img src="${esc(u)}" alt="" loading="lazy">${x.at > since ? `<span class="newpill">${t('cnNew')}</span>` : ''}</button>`; }).join('')}</div>` : `<p class="sub">${t('cnNoPhotos')}</p>`}</div>`;
  let acc = 0, nextPay = null; for (const m of (b.milestones || []).slice().sort((x, y) => x.sort - y.sort)) { acc += +m.amount || 0; if (acc > c.paid + 0.5) { nextPay = { label: m.label, due: Math.min(+m.amount || 0, acc - c.paid) }; break; } }
  const pc = c.tot ? Math.min(100, Math.round(c.paid / c.tot * 100)) : 0;
  const payCard = c.tot ? `<div class="card payc"><h2>${t('cnPayCard')}</h2><p class="payc-l">${t('cnPaidOf').replace('{a}', `<b class="pos">${money(c.paid)}</b>`).replace('{b}', `<b>${money(c.tot)}</b>`)}</p><div class="bar"><i style="width:${pc}%;background:var(--ok)"></i></div>
    ${nextPay ? `<div class="payc-next"><span><small>${t('cnNextPay')}</small><b>${money(nextPay.due)}</b><em>${esc(nextPay.label)}</em></span></div>` : c.bal < 1 ? `<p class="payc-next"><b class="pos">✓ ${t('cnAllPaid')}</b></p>` : ''}
    <div class="acts"><button class="btn2" data-tab="pays">${t('cnSeePays')}</button></div></div>` : '';
  const feedCard = `<div class="card feedc"><div class="hd2"><h2>${t('cnFeedT')}</h2>${F.length > 4 ? `<button class="linkbtn" data-tab="updates">${t('cnFeedAll')}</button>` : ''}</div>
    ${F.length ? `<ul class="evl">${F.slice(0, 4).map(e => `<li><button data-evtab="${S.cn.evTab(e)}">${S.cn.ico(e.k)}<span><b>${esc(S.cn.evTitle(e))}</b>${S.cn.evSub(e) ? `<small class="clamp1">${esc(S.cn.evSub(e))}</small>` : ''}</span><span class="ev-when">${e.at > since ? `<span class="newpill">${t('cnNew')}</span>` : ''}<small>${esc(S.cn.ago(e.at))}</small></span></button></li>`).join('')}</ul>` : `<p class="sub">${t('cnNone')}</p>`}</div>`;
  const wp = whoPays(c);
  return `${howCard()}${isDone() ? closeout(c) : ''}${pend.length ? `<div class="card" style="border-color:var(--cu)"><h2>${t('co_pending')}</h2><p class="sub">${pend.map(x => esc(x.title) + ' · ' + money(x.amount)).join('<br>')}</p><button class="primary glow" data-tab="changes">${t('changes')}</button></div>` : ''}
  ${wp}${newsBar}${prog}${phCard}${payCard}${feedCard}${S.cn.pushCard(b)}
  ${b.project.details ? `<div class="card"><h2>${t('aboutProject')}</h2><p style="white-space:pre-wrap;margin:6px 0 0">${esc(b.project.details)}</p></div>` : ''}${contactCard()}`;
}
function contactCard() { const k = contact; return `<div class="card"><h2>${t('contact')}</h2><p class="sub" style="margin:0 0 10px">${k.name ? esc(k.name) + ' · ' : ''}${t('contactS')}</p><div class="cbtns">${k.phone ? `<a class="btn2" href="tel:${esc(k.phone)}">${t('callUs')}</a><a class="primary" href="https://wa.me/${S.intl(k.phone)}" target="_blank" rel="noopener">WhatsApp</a>` : ''}<button class="btn2" data-tab="messages">${t('msgApp')}</button></div></div>`; }
function estimate(c) {
  const grp = (k, lab, st) => { const rows = b.items.filter(i => (i.kind === 'lab') === (k === 'lab'));
    return `<h3 style="font-size:20px;margin:18px 0 6px">${lab}</h3><div class="scroll"><table class="stack"><thead><tr><th>${t('desc')}</th><th class="n">${t('qty')}</th><th class="n">${t('price')}</th><th class="n">${t('amount')}</th></tr></thead><tbody>${rows.map(i => `<tr><td>${esc(i.description)}</td><td class="n">${esc(i.qty)}</td><td class="n">${money(i.price)}</td><td class="n">${money(c.lt(i))}</td></tr>`).join('') || `<tr><td>${t('none')}</td></tr>`}</tbody></table></div>`; };
  return `<div class="kpis"><div class="kpi"><small>${t('materials')}</small><b>${money(c.subM)}</b></div><div class="kpi"><small>${t('labor')}</small><b>${money(c.subL)}</b></div><div class="kpi"><small>${t('total')}</small><b>${money(c.tot)}</b></div></div>
  <div class="card"><div class="secthead" style="margin:0"><h2 style="margin-inline-end:auto">${t('estimate')}</h2><button class="btn2" data-doc="estimate">${t('dlEstimate')}</button></div><p class="sub">${t('estSub')}</p>${grp('mat', t('materials'))}${grp('lab', t('labor'))}
  ${c.coOk.length ? `<h3 style="font-size:20px;margin:18px 0 6px">${t('changes')}</h3><table><tbody>${c.coOk.map(x => `<tr><td>${esc(x.title)} (${x.kind === 'lab' ? t('labor') : t('materials')})</td><td class="n">${money(x.amount)}</td></tr>`).join('')}</tbody></table>` : ''}
  <table style="margin-top:14px"><tfoot><tr><td>${t('materials')}</td><td class="n">${money(c.subM)}</td></tr><tr><td>${t('labor')}</td><td class="n">${money(c.subL)}</td></tr><tr><td>${t('taxMat')} (${esc(b.project.tax_rate)}%)</td><td class="n">${money(c.tax)}</td></tr><tr class="tot"><td>${t('total')}</td><td class="n">${money(c.tot)}</td></tr></tfoot></table></div>`;
}
function pays(c) {
  const pc = c.tot ? Math.min(100, c.paid / c.tot * 100) : 0;
  const wp = whoPays(c);
  return wp + (wp ? '' : `<div class="card"><h2>${t('pays')}</h2><p class="sub">${t('paySub')}</p>
  <div class="kpis" style="margin:0"><div class="kpi pos"><small>${t('paidSoFar')}</small><b>${money(c.paid)}</b></div><div class="kpi"><small>${t('remaining')}</small><b>${money(c.bal)}</b></div><div class="kpi"><small>${t('total')}</small><b>${money(c.tot)}</b></div></div>
  <div class="bar" style="height:16px;margin-top:16px"><i style="width:${pc}%;background:var(--ok)"></i></div><p class="sub">${Math.round(pc)}% ${t('paidPct')}</p></div>`) + `
  ${c.ms.length ? `<div class="card"><h2>${t('schedule')}</h2>${c.ms.map(m => `<div class="ms"><span class="dot ${m.st === 'paid' ? 'y' : ''}">✓</span><div><b>${esc(m.label)}</b><small>${m.st === 'next' && m.covered ? money(m.covered) + ' ' + t('coveredOf') + ' ' + money(m.amount) : ''}</small><span class="pill ${m.st}" style="margin-top:4px">${t('ms_' + m.st)}</span></div><span class="n">${money(m.amount)}</span></div>`).join('')}</div>` : ''}
  <div class="card"><h2>${t('history')}</h2>${b.payments.length ? `<table><thead><tr><th>${t('date')}</th><th>${t('note')}</th><th class="n">${t('amt')}</th></tr></thead><tbody>${b.payments.map(x => `<tr><td style="white-space:nowrap">${fdate(x.paid_on)}</td><td>${esc(x.note)}</td><td class="n">${money(x.amount)}</td></tr>`).join('')}</tbody><tfoot><tr class="tot"><td colspan="2">${t('paidSoFar')}</td><td class="n">${money(c.paid)}</td></tr><tr><td colspan="2"><b>${t('remaining')}</b></td><td class="n"><b>${money(c.bal)}</b></td></tr></tfoot></table>` : `<p class="sub">${t('none')}</p>`}</div>`;
}
function changes() {
  return `<div class="card"><h2>${t('changes')}</h2><p class="sub">${t('changesSub')}</p>${b.change_orders.map(x => `<div class="co"><div class="top2"><b>${esc(x.title)}</b><b class="amt">${money(x.amount)}</b></div>
  <small class="sub">${x.kind === 'lab' ? t('labor') : t('materials')} · ${fdate(x.created_at)}</small>${x.details ? `<p style="margin:6px 0 0">${esc(x.details)}</p>` : ''}
  <div class="acts">${x.status === 'pending' ? `<input data-namefor="${x.id}" value="${esc(myName)}" placeholder="${t('yourName')}" aria-label="${t('yourName')}"><button class="primary" data-decide="${x.id}" data-ok="1">${t('approve')}</button><button class="no" data-decide="${x.id}" data-ok="0">${t('decline')}</button>` : `<span class="pill ${x.status}">${t('co_' + x.status)}</span>${x.decided_by ? `<small class="sub" style="margin:0">${t('by')} ${esc(x.decided_by)} · ${fdate(x.decided_at)}</small>` : ''}`}</div></div>`).join('') || `<p class="sub">${t('none')}</p>`}</div>`;
}
function materials(c) {
  const list = b.materials.filter(m => mf === 'all' || (mf === 'b') === !!m.purchased);
  return `<div class="card"><h2>${t('materials')}</h2><p class="sub">${t('matSub')}</p><div class="bar"><i style="width:${b.materials.length ? c.mb / b.materials.length * 100 : 0}%"></i></div><p class="sub">${c.mb} / ${b.materials.length} ${t('purchased').toLowerCase()}</p>
  <div class="filters">${[['all', 'all'], ['p', 'pending'], ['b', 'purchased']].map(([k, l]) => `<button data-mf="${k}" class="${mf === k ? 'on' : ''}">${t(l)}</button>`).join('')}</div>
  ${list.map(m => `<div class="mat"><span class="dot ${m.purchased ? 'y' : ''}">✓</span><div><b>${esc(m.name)}</b><small>${esc(m.qty)} ${esc(m.unit)}</small></div><small class="n" style="color:${m.purchased ? 'var(--ok)' : 'var(--mute)'};font-weight:600">${m.purchased ? t('purchased') + (m.purchased_on ? ' · ' + fdate(m.purchased_on) : '') : t('pending')}</small></div>`).join('') || `<p class="sub">${t('none')}</p>`}</div>`;
}
function steps() {
  const d = b.steps.filter(s => s.done), n = b.steps.filter(s => !s.done);
  const li = (s, i) => `<li><span class="dot ${s.done ? 'y' : ''}">${s.done ? '✓' : i}</span><b>${esc(s.title)}</b><small>${fdate(s.due_date)}</small></li>`;
  return `<div class="cols"><div class="card"><h2>${t('taken')}</h2><p class="sub">${d.length}</p><ol class="tl">${d.map(li).join('') || `<p class="sub">${t('none')}</p>`}</ol></div>
  <div class="card"><h2>${t('next')}</h2><p class="sub">${n.length}</p><ol class="tl todo">${n.map((s, i) => li(s, i + 1)).join('') || `<p class="sub">${t('none')}</p>`}</ol></div></div>`;
}
function docs() { return `<div class="card"><h2>${t('docs')}</h2><p class="sub">${t('docsClient')}</p>${b.documents.map(x => `<div class="co"><div class="top2"><b>${t('doc_' + x.kind)}${x.file ? ' ✓' : ''}</b><b class="amt">${money(x.total)}</b></div><small class="sub">${fdate(x.created_at)} · ${t('ds_' + x.status)}${x.signed_by ? ' · ' + esc(x.signed_by) : ''}</small><div class="acts">${x.file ? `<a class="primary" style="text-decoration:none;display:inline-flex;align-items:center" href="${esc(API.docUrl(x.file))}" target="_blank" rel="noopener">${t('dlSigned')}</a>` : ''}${x.snapshot && x.snapshot.items ? `<button class="btn2" data-dl="${x.id}">${x.file ? t('dlOriginal') : t('download')}</button>` : ''}</div></div>`).join('')}</div>`; }
function updates(c) { return S.cn.history(b, c, contact, SEEN[b.project.id]); }
function messages() {
  const who = contact.name || BRAND.short;
  return `<div class="card"><h2>${t('messages')}</h2><p class="sub">${t('msgSub')}</p><div class="chat" id="chat">${b.comments.map(m => `<div class="bub ${m.author === 'client' ? 'me' : ''}"><small>${esc(m.author === 'client' ? (m.name || t('you')) : (m.name || who))} · ${fdate(m.created_at)}</small><p>${esc(m.body)}</p></div>`).join('')}</div>
  <form class="sendrow" id="msgf"><input id="mn" value="${esc(myName)}" placeholder="${t('yourName')}" aria-label="${t('yourName')}" style="flex:1 1 100%"><textarea id="mb" rows="2" placeholder="${t('writeMsg')}" aria-label="${t('writeMsg')}"></textarea><button class="primary" type="submit"${sending ? ' disabled' : ''}>${t('send')}</button></form></div>`;
}

function render() {
  document.title = BRAND.short + ' · ' + (b ? b.project.title : (S.L === 'es' ? 'Mi Proyecto' : 'My Project'));
  const y = scrollY;
  app.innerHTML = state === 'ok' ? page() : state === 'nolink' ? message(t('noLink')) : state === 'missing' ? message(t('notFound')) : state === 'error' ? message(t('error'), true) : message(t('loading'));
  scrollTo(0, y); const ch = $('#chat'); if (ch) ch.scrollTop = ch.scrollHeight;
}
async function load() {
  if (!tok) { state = 'nolink'; return render(); }
  if (!API.ready) { state = 'error'; return render(); }
  try {
    const d = await API.clientProject(tok);
    if (!d) { state = 'missing'; return render(); }
    contact = d.contact || {}; b = { project: d.project, items: d.items, materials: d.materials, steps: d.steps, updates: d.updates, photos: d.photos || [], payments: d.payments, milestones: d.milestones, change_orders: d.change_orders, comments: d.comments, documents: d.documents || [] };
    state = 'ok';
    if (!(b.project.id in SEEN)) { SEEN[b.project.id] = S.cn.lastSeen(b); S.cn.markSeen(b, S.calc(b).pct); }
    if (isDone() && !b.project.rating && !rvAuto && !rvSnoozed()) { rvAuto = true; autoRate(); }
  } catch (e) { console.error(e); if (state !== 'ok') state = 'error'; }
  render();
  // "What is new since your last visit": once per page load, after the welcome screen, never over the rating popup
  if (state === 'ok' && tab === 'overview' && !STORIED[b.project.id]) {
    STORIED[b.project.id] = 1;
    const L = S.cn.slides(b, S.calc(b), SEEN[b.project.id], contact, NEED);
    if (L.length) { const when = () => { const sp = document.getElementById('splash'); if (sp && !sp.classList.contains('out')) return setTimeout(when, 300); setTimeout(() => { if (tab === 'overview' && !document.querySelector('.rv, .story')) S.cn.story(L, storyAct); }, 800); }; setTimeout(when, 300); }
  }
}
function storyAct(a) {
  if (!a || a.close) return;
  tab = a.need && a.need.go ? a.need.go.tab : a.tab || tab;
  render(); $('.tabs')?.scrollIntoView({ block: 'start' });
}

app.addEventListener('click', async e => {
  const x = e.target.closest('button'); if (!x || (x.type === 'submit' && x.form)) return; const d = x.dataset;
  if (d.lang) { S.setLang(d.lang); render(); }
  else if (d.howok !== undefined) { try { localStorage.setItem(HKEY(), '1'); } catch (_) {} render(); }
  else if (d.evtab) { S.vt(() => { tab = d.evtab; render(); }); $('.tabs')?.scrollIntoView({ block: 'start' }); }
  else if ('story' in d) S.cn.story(S.cn.slides(b, S.calc(b), SEEN[b.project.id], contact, NEED), storyAct);
  else if (d.push === 'ios') S.toast(t('pushIos'));
  else if (d.push) {
    x.disabled = true;
    try { if (d.push === 'on') { await S.cn.pushOn(tok, b); S.toast(t('pushOk')); } else await S.cn.pushOff(tok, b); }
    catch (er) { console.error(er); S.toast(t('pushNo')); }
    render();
  }
  else if (d.tab) { S.vt(() => { tab = d.tab; render(); }); $('.tabs')?.scrollIntoView({ block: 'start' }); }
  else if (d.mf) { mf = d.mf; render(); }
  else if ('reload' in d) { state = b ? 'ok' : 'loading'; render(); load(); }
  else if ('print' in d) S.printEstimate(b, contact);
  else if (d.doc === 'estimate') { try { await S.docs.download('estimate', S.docs.snapshot(b, contact, S.L)); } catch (er) { console.error(er); S.toast(t('error')); } }
  else if (d.dl) { const x = b.documents.find(y => y.id === d.dl); try { await S.docs.download(x.kind, x.snapshot); } catch (er) { console.error(er); S.toast(t('error')); } }
  else if (d.photo) S.lightbox(d.photo);
  else if ('rate' in d) rateDialog();
  else if ('google' in d) openGoogle('');
  else if ('signoff' in d) {
    const inp = $('#signname'), who = inp.value.trim();
    if (!who) { S.toast(t('nameNeeded')); return inp.focus(); }
    keepName(who); x.disabled = true;
    try { await API.clientSignoff(tok, who); await load(); S.toast(t('coSignedToast')); if (!b.project.rating) rateDialog(); }
    catch (er) { console.error(er); x.disabled = false; S.toast(t('error')); }
  }
  else if (d.decide) {
    const inp = document.querySelector(`[data-namefor="${d.decide}"]`), who = inp.value.trim();
    if (!who) { S.toast(t('nameNeeded')); return inp.focus(); }
    keepName(who); x.disabled = true;
    try { await API.clientDecide(tok, d.decide, d.ok === '1', who); await load(); S.toast(d.ok === '1' ? t('co_approved') : t('co_declined')); }
    catch (er) { console.error(er); x.disabled = false; S.toast(t('error')); }
  }
});
app.addEventListener('submit', async e => {
  e.preventDefault(); if (e.target.id !== 'msgf') return;
  const who = $('#mn').value.trim(), msg = $('#mb').value.trim();
  if (!who) { S.toast(t('nameNeeded')); return $('#mn').focus(); }
  if (!msg) return $('#mb').focus();
  if (sending) return; keepName(who); sending = true; render();
  let failed = false;
  try { await API.clientComment(tok, who, msg); await load(); } catch (er) { console.error(er); failed = true; S.toast(/too many/i.test(er.message || '') ? t('tooMany') : t('error')); }
  sending = false; render(); if (failed && $('#mb')) $('#mb').value = msg;
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && state === 'ok' && !document.activeElement?.matches('input,textarea')) load(); });

render(); load(); if (tok) S.splash();
}
