/* Estudio Doce · v2: hero cinemascope, foco, línea de tiempo, índice con vista previa, galería lateral, plan anual, formulario. */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const p2 = n => String(n).padStart(2, '0');
  const tcode = f => { const s = Math.floor(f / 24); return `${p2(Math.floor(s / 3600))}:${p2(Math.floor(s / 60) % 60)}:${p2(s % 60)}:${p2(f % 24)}`; };

  /* menú del celular */
  const mb = $('#menuB'), menu = $('#menu');
  const setMenu = o => { menu.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Cerrar' : 'Menú'; document.body.style.overflow = o ? 'hidden' : ''; if (o) $('#top').classList.remove('ink'); };
  mb.addEventListener('click', () => setMenu(menu.hidden));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* video del hero: carga después de la página, según la pantalla */
  const vid = $('#heroVid');
  const pick = () => innerWidth < 620 ? 'hero-m' : (screen.width * devicePixelRatio >= 3000 && innerWidth >= 1200 ? 'hero-k' : 'hero-d');
  const cn = navigator.connection;
  if (!reduce && !(cn && (cn.saveData || /2g/.test(cn.effectiveType || '')))) {
    addEventListener('load', () => setTimeout(() => {
      vid.src = `../assets/photos/${pick()}.mp4`;
      vid.addEventListener('playing', () => vid.classList.add('on'), { once: true });
      vid.play().catch(() => {});
    }, 150));
  }

  /* REC: timecode de cámara a 24 cuadros */
  const tc = $('#tc'), t0 = performance.now();
  let tcOn = true;
  const tick = now => { if (tcOn) tc.textContent = tcode(Math.floor((now - t0) / 1000 * 24)); requestAnimationFrame(tick); };
  if (!reduce) requestAnimationFrame(tick);

  /* línea de tiempo: clips del reel */
  const CLIPS = [
    ['rajo', 'Minería', 'Rajo a cielo abierto, toma aérea', 216],
    ['camion', 'Minería', 'Camión de acarreo en operación', 240],
    ['campera', 'Minería', 'Perforaciones, entrevista en sitio', 300],
    ['nieve', 'Minería', 'Cordillera, arriba de los 4.000 metros', 318],
    ['planta', 'Industria', 'Planta de procesos', 194],
    ['dique', 'Construcción', 'Logística de obra frente al dique', 744],
    ['ciudad', 'Arquitectura', 'Torre en altura, toma aérea', 840],
    ['render', 'Arquitectura', 'Render 3D para un lanzamiento', 612],
    ['plano', 'Arquitectura', 'El proyecto, en el estudio', 816],
    ['cultivo', 'Energía y agro', 'Cultivos en el valle', 1140],
    ['entrevista', 'Institucional', 'Entrevista con luz de cine', 444],
    ['carrera', 'Eventos', 'Cobertura de una carrera', 1044]
  ];
  const stage = $('#tlStage'), track = $('#tlTrack'), play = $('#tlPlay');
  stage.innerHTML = CLIPS.map(([f], i) => `<img src="media/${f}-s.webp" srcset="media/${f}-s.webp 800w, media/${f}.webp 1600w" sizes="100vw" alt="" ${i ? 'loading="lazy"' : ''} decoding="async">`).join('');
  track.insertAdjacentHTML('afterbegin', CLIPS.map(([f, s]) => `<div class="seg"><img src="media/${f}-s.webp" alt="" loading="lazy"><span>${s}</span></div>`).join(''));
  const stImgs = [...stage.children], segs = [...track.querySelectorAll('.seg')];
  let curClip = -1;

  /* índice de trabajos: vista previa que sigue al mouse */
  const peek = $('#peek'), pimg = peek.querySelector('img');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  $$('#idx li').forEach(li => {
    const f = li.dataset.img, a = li.querySelector('a');
    a.insertAdjacentHTML('afterbegin', `<img class="th" src="media/${f}-s.webp" alt="" loading="lazy">`);
    if (fine) {
      a.addEventListener('mouseenter', () => { pimg.src = `media/${f}-s.webp`; peek.classList.add('on'); });
      a.addEventListener('mouseleave', () => peek.classList.remove('on'));
    }
    a.addEventListener('click', e => { e.preventDefault(); peek.classList.remove('on'); openCase(a.dataset.case); });
  });

  /* ficha de cada trabajo */
  const cd = $('#case');
  function openCase(k) {
    const c = (window.CASES || {})[k]; if (!c) return;
    $('#caseS').textContent = c.s; $('#caseT').textContent = c.c; $('#caseP').textContent = c.p; $('#caseD').textContent = c.d;
    $('#caseImgs').innerHTML = c.imgs.map((f, i) => `<img src="media/${f}${i ? '-s' : ''}.webp" alt="">`).join('');
    cd.showModal(); cd.querySelector('.case-in').scrollTop = 0;
    history.replaceState(null, '', '#' + k);
  }
  const closeCase = () => { cd.close(); history.replaceState(null, '', location.pathname + location.search); };
  $('#closeCase').addEventListener('click', closeCase);
  cd.addEventListener('cancel', e => { e.preventDefault(); closeCase(); });
  cd.querySelector('[data-close]').addEventListener('click', () => cd.close());
  if (window.CASES && CASES[location.hash.slice(1)]) openCase(location.hash.slice(1));

  let mx = 0, my = 0, px = 0, py = 0, moving = false;
  const follow = () => {
    px += (mx - px) * .16; py += (my - py) * .16;
    peek.style.transform = `translate3d(${px + 28}px,${py - peek.offsetHeight / 2}px,0) rotate(${clamp((mx - px) / 40, -4, 4)}deg)`;
    if (Math.abs(mx - px) + Math.abs(my - py) > .4) requestAnimationFrame(follow); else moving = false;
  };
  if (fine) addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; if (!moving) { moving = true; requestAnimationFrame(follow); } }, { passive: true });

  /* todo lo que depende del scroll, en un solo cuadro */
  const hero = $('#hero'), frame = $('#heroFrame'), copy = $('#heroCopy');
  const focus = $('#focus'), tl = $('#tl'), strip = $('#strip'), row = $('#stripRow');
  const gantt = $('#gantt'), bars = $$('.g-t b'), mbar = $('#mbar'), top = $('#top'), papers = $$('.paper');
  const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); };

  function frameUpdate() {
    const H = innerHeight, W = innerWidth;
    /* hero: las barras negras cierran el cuadro a 2.39:1 */
    const hp = prog(hero), e = ease(clamp(hp / .7));
    const bar = Math.max(0, (H - W / 2.39) / 2);
    const side = W > 900 ? e * W * .04 : 0;
    frame.style.clipPath = `inset(${(bar * e).toFixed(1)}px ${side.toFixed(1)}px)`;
    copy.style.transform = `translate3d(0,${(-hp * H * .18).toFixed(1)}px,0)`;
    copy.style.opacity = (1 - clamp((hp - .45) / .4)).toFixed(3);
    tcOn = hp < 1;

    /* foco: la frase se enfoca al llegar al centro de la pantalla */
    const fr = focus.getBoundingClientRect();
    if (fr.bottom > -100 && fr.top < H + 100) {
      const d = Math.abs(fr.top + fr.height / 2 - H * .48) / (H * .5);
      const b = clamp(d - .12) * 14;
      focus.style.filter = b > .2 ? `blur(${b.toFixed(1)}px)` : 'none';
      focus.style.opacity = (1 - clamp(d - .35) * .7).toFixed(3);
    }

    /* línea de tiempo */
    const tp = prog(tl);
    const n = CLIPS.length, pos = tp * n, i = Math.min(n - 1, Math.floor(pos));
    if (i !== curClip) {
      if (stImgs[curClip]) stImgs[curClip].classList.remove('on'), segs[curClip].classList.remove('on');
      curClip = i; stImgs[i].classList.add('on'); segs[i].classList.add('on');
      $('#tlSector').textContent = CLIPS[i][1]; $('#tlWhat').textContent = CLIPS[i][2];
    }
    const local = pos - i;
    stImgs[i].style.transform = `scale(${(1.02 + local * .08).toFixed(4)})`;
    play.style.left = `${(tp * 100).toFixed(3)}%`;
    $('#tlTc').textContent = tcode(Math.floor(CLIPS[i][3] + local * 24));

    /* galería: corre de costado mientras la sección está fija */
    const sp = prog(strip), max = row.scrollWidth - W;
    row.style.transform = `translate3d(${(-sp * max).toFixed(1)}px,0,0)`;

    /* plan anual: las barras se dibujan al pasar */
    const gr = gantt.getBoundingClientRect();
    const gp = clamp((H * .9 - gr.top) / (gr.height + H * .3));
    bars.forEach((b, k) => b.style.setProperty('--p', clamp(gp * 1.6 - k * .1).toFixed(3)));

    mbar.classList.toggle('show', scrollY > H * .9);

    /* barra superior: tinta oscura sobre fondo claro, blanca sobre imagen */
    let ink = false;
    for (const s of papers) { const r = s.getBoundingClientRect(); if (r.top <= 34 && r.bottom > 34) { ink = true; break; } }
    if (strip.getBoundingClientRect().top <= 34 && strip.getBoundingClientRect().bottom > 34) ink = true;
    top.classList.toggle('ink', ink && menu.hidden);
  }
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { frameUpdate(); ticking = false; }); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  if (reduce) { bars.forEach(b => b.style.setProperty('--p', 1)); }
  frameUpdate();

  /* reel */
  const dlg = $('#reel'), rv = $('#reelVid');
  $$('[data-reel]').forEach(b => b.addEventListener('click', () => { if (!rv.src) rv.src = rv.dataset.src; dlg.showModal(); rv.play().catch(() => {}); }));
  const closeR = () => { rv.pause(); dlg.close(); };
  $('#closeReel').addEventListener('click', closeR);
  dlg.addEventListener('click', e => { if (e.target === dlg) closeR(); });

  /* formulario: la consulta entra al panel de la demo */
  const form = $('#qform');
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    ['q_name', 'q_phone'].forEach(id => { const el = $('#' + id), bad = el.value.trim().length < 3; el.parentElement.classList.toggle('err', bad); if (bad) ok = false; });
    if (!ok) { form.querySelector('.err input').focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    try {
      const k = 'doce-demo-newleads', L = JSON.parse(localStorage.getItem(k) || '[]');
      L.push({ name: d.name.trim(), phone: d.phone.replace(/\D/g, ''), email: '', city: 'San Juan', service: d.service, message: (d.company ? 'Empresa: ' + d.company.trim() + '. ' : '') + (d.msg || '').trim(), lang: 'es' });
      localStorage.setItem(k, JSON.stringify(L));
    } catch (err) {}
    $('#qok').hidden = false;
  });
})();
