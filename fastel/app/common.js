/* Shared helpers for the Fastel demo apps (customer app + team admin). Demo data only, nothing is sent anywhere. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const F = {
  lang: (() => { try { return new URLSearchParams(location.search).get('lang') || localStorage.getItem('fastel_lang') || 'en'; } catch (_) { return 'en'; } })(),
  reduce: matchMedia('(prefers-reduced-motion: reduce)').matches,
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (_) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} },
  esc: s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  money: n => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }),
  ago(d, h = 0) { return new Date(Date.now() - (d * 864e5) - h * 36e5).toISOString(); },
  rel(iso) {
    const s = (Date.now() - new Date(iso)) / 1000, es = F.lang === 'es';
    if (s < 60) return es ? 'hace un momento' : 'just now';
    if (s < 3600) { const m = Math.round(s / 60); return es ? `hace ${m} min` : `${m} min ago`; }
    if (s < 86400) { const h = Math.round(s / 3600); return es ? `hace ${h} h` : `${h}h ago`; }
    const d = Math.round(s / 86400); return es ? `hace ${d} día${d > 1 ? 's' : ''}` : `${d} day${d > 1 ? 's' : ''} ago`;
  },
  date(iso, o = { month: 'short', day: 'numeric' }) { return new Date(iso).toLocaleDateString(F.lang === 'es' ? 'es-MX' : 'en-US', o); }
};
const T = (en, es) => F.lang === 'es' ? es : en;
F.setLang = l => { F.lang = l; F.set('fastel_lang_x', 1); try { localStorage.setItem('fastel_lang', l); } catch (_) {} document.documentElement.lang = l; const u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); };
F.langSeg = onChange => {
  const d = document.createElement('div'); d.className = 'langsw'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Language / Idioma');
  d.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg><button type="button" data-l="en" aria-label="English">EN</button><button type="button" data-l="es" aria-label="Español">ES</button>`;
  const sync = () => $$('button', d).forEach(b => b.setAttribute('aria-pressed', b.dataset.l === F.lang));
  $$('button', d).forEach(b => b.addEventListener('click', () => { if (b.dataset.l === F.lang) return; F.setLang(b.dataset.l); sync(); onChange(); }));
  sync(); return d;
};
F.toast = msg => { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(F._tt); F._tt = setTimeout(() => t.classList.remove('on'), 2600); };
F.sheet = (html, onOpen) => {
  let s = $('#sheet'); if (!s) { s = document.createElement('div'); s.id = 'sheet'; s.className = 'sheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.innerHTML = '<div class="box"><button class="x" type="button" aria-label="Close">×</button><div class="sb"></div></div>'; document.body.append(s);
    s.addEventListener('click', e => { if (e.target === s || e.target.closest('.x')) F.close(); }); addEventListener('keydown', e => { if (e.key === 'Escape') F.close(); }); }
  $('.sb', s).innerHTML = html; s.classList.add('on'); $('.box', s).scrollTop = 0; onOpen && onOpen($('.sb', s));
};
F.close = () => { const s = $('#sheet'); s && s.classList.remove('on'); };
F.ic = {
  home: '<path d="M3 11 12 4l9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1.2" fill="currentColor"/>',
  bill: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 4M12 17.5h.01"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  restart: '<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>',
  speed: '<path d="M12 13l5-5M3.5 18a9.5 9.5 0 1 1 17 0"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  pay: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
  tv: '<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8"/>',
  game: '<path d="M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7 2.6L14 14h-4l-1 1.6A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4zM7 11v3M5.5 12.5h3M16 12h.01M18 13.5h.01"/>',
  tab: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
  cam: '<path d="M3 7h3l2-3h8l2 3h3v13H3z"/><circle cx="12" cy="13" r="4"/>',
  spk: '<rect x="6" y="2" width="12" height="20" rx="3"/><circle cx="12" cy="14" r="3.5"/><path d="M12 6.5h.01"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/>',
  tool: '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 14l-8 8-2.3-2.3a4 4 0 0 0-5-5L4 12l8-8z"/>',
  alert: '<path d="M12 3 2 20h20zM12 9v5M12 17h.01"/>',
  move: '<path d="M3 12h13M12 7l5 5-5 5M20 4v16"/>',
  gift: '<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M12 8v13M3 12h18M12 8S10.5 3 7.5 4 9 8 12 8s4.5-5 4.5-4S15 8 12 8"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l4 4v2h-8"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.6 3.6-5.5 6.5-5.5s5.5 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.8 3 2.6 3.5 5.2"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4 2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 0 0-4V6H3z"/><path d="M13 6v12"/>',
  net: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 5 16.5M12 11.5l7 5"/>',
  money: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.9 0-3 .9-3 2s1 1.7 3 2 3 1 3 2.2-1.2 2-3 2c-1.5 0-2.6-.6-3.1-1.6M12 6v2M12 16v2"/>',
  bld: '<path d="M4 21V5l8-3v19M12 21V9l8 3v9M2 21h20M7 8h2M7 12h2M7 16h2M15 14h2M15 17h2"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mega: '<path d="M3 10v4h3l7 5V5L6 10zM17 8a5 5 0 0 1 0 8"/>',
  cog: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
};
F.svg = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${F.ic[n] || ''}</svg>`;
/* Plans shared with the public site (the admin can edit them in this browser). */
F.PLANS = () => F.get('fastel-demo-plans', [
  { id: 'p500', spd: 500, house: 55, apt: 45, on: true },
  { id: 'gig', spd: 1000, house: 70, apt: 60, on: true, pop: true },
  { id: 'g2', spd: 2000, house: 95, apt: 85, on: true }
]);
F.spd = s => s >= 1000 ? (s / 1000) + ' Gig' : s + ' Mbps';
F.outage = () => F.get('fastel-demo-outage', null);
