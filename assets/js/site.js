// Winston Chiem. Reveals on every page; the main page also has the splash,
// chapter sheets, glasses switch, counters and song player.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const ref = (n) => document.querySelector(`[data-ref="${n}"]`);
  const soft = 'cubic-bezier(.28,.11,.32,1)';

  // ---- the page's own scrollbar, floating over the content (mouse only; phones keep theirs)
  function scrollbar() {
    const root = document.documentElement;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const el = document.createElement('div'), thumb = document.createElement('i');
    el.className = 'sbar'; el.setAttribute('aria-hidden', 'true'); el.append(thumb); document.body.append(el); root.classList.add('sbar-on');
    let grab = null, frame = 0;
    const size = () => { const v = window.innerHeight, h = root.scrollHeight; return { v, max: h - v, len: Math.max(56, (v - 12) * v / h) }; };
    const draw = () => { frame = 0; const { v, max, len } = size(); el.hidden = max < 2; thumb.style.height = len + 'px'; thumb.style.transform = 'translateY(' + (6 + (v - 12 - len) * Math.min(1, Math.max(0, window.scrollY / max))) + 'px)'; };
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const go = (y) => { const { v, max, len } = size(); window.scrollTo({ top: (y - 6) / (v - 12 - len) * max, behavior: 'instant' }); };
    el.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); const r = thumb.getBoundingClientRect(); grab = e.clientY >= r.top && e.clientY <= r.bottom ? e.clientY - r.top : r.height / 2; el.setPointerCapture(e.pointerId); el.classList.add('held'); go(e.clientY - grab); });
    el.addEventListener('pointermove', (e) => { if (grab !== null) go(e.clientY - grab); });
    const drop = () => { grab = null; el.classList.remove('held'); };
    el.addEventListener('pointerup', drop); el.addEventListener('pointercancel', drop);
    window.addEventListener('scroll', queue, { passive: true }); window.addEventListener('resize', queue);
    const watch = new ResizeObserver(queue); watch.observe(document.body);
    draw();
  }
  scrollbar();

  // ---- bottom bar: a highlight glides to the section on screen, or to the link under the mouse
  function glider() {
    const bar = document.querySelector('.pill'), glide = bar && bar.querySelector('.glide');
    if (!glide) return;
    const links = [...bar.querySelectorAll('a:not(.go)')], parts = [...document.querySelectorAll('section[id]')];
    const fixed = links.find((a) => a.matches('[aria-current],[data-here]')) || null;
    let here = fixed, over = null, x0 = 0, tick = 0, lastY = window.scrollY;
    const paint = () => {
    const to = over || here;
    links.forEach((a) => a.toggleAttribute('data-lit', a === to));
    if (!to || !to.offsetWidth) { glide.style.opacity = 0; return; }
    const l = to.offsetLeft, r = bar.clientWidth - l - to.offsetWidth, shown = glide.style.opacity === '1';
    glide.style.transition = !shown ? 'opacity .3s' : l > x0 ? 'right .34s cubic-bezier(.3,1.25,.5,1), left .56s cubic-bezier(.3,1.25,.5,1), opacity .3s' : 'left .34s cubic-bezier(.3,1.25,.5,1), right .56s cubic-bezier(.3,1.25,.5,1), opacity .3s';
    x0 = l; glide.style.left = l + 'px'; glide.style.right = r + 'px'; glide.style.opacity = 1;
    };
    const look = () => {
    tick = 0;
    const y = window.scrollY, line = window.innerHeight * .5;
    if (Math.abs(y - lastY) > 6) { bar.toggleAttribute('data-small', y > lastY && y > 200); lastY = y; }
    if (fixed) return;
    let at = null;
    parts.forEach((s) => { if (s.getBoundingClientRect().top <= line) at = s; });
    const id = at && ({ numbers: 'experience', modes: 'experience', method: 'design' }[at.id] || at.id);
    const link = links.find((a) => a.getAttribute('href') === '#' + id), best = link && link.offsetWidth ? link : null;
    if (best !== here) { here = best; paint(); }
    };
    const roll = () => { if (!tick) tick = requestAnimationFrame(look); };
    const enter = (e) => { const a = e.target.closest('a:not(.go)'); over = a && bar.contains(a) ? a : null; bar.removeAttribute('data-small'); paint(); };
    const leave = () => { over = null; paint(); };
    bar.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse') enter(e); }); bar.addEventListener('pointerleave', leave);
    bar.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) enter(e); }); bar.addEventListener('focusout', leave);
    window.addEventListener('scroll', roll, { passive: true });
    const refit = new ResizeObserver(paint); refit.observe(bar);
    look(); paint();
  }
  glider();

  // ---- things fade in on their own clock once they enter the screen
  function reveal() {
    if (!Element.prototype.animate || !window.IntersectionObserver || reduced.matches) return;
    const sets = new Map();
    const add = (key, el, from, duration, delay) => {
      if (!key || key.getBoundingClientRect().top < innerHeight * 0.9) return;
      const a = el.animate([from, { opacity: 1, transform: 'none' }], { duration, delay, easing: soft, fill: 'backwards' });
      a.pause();
      sets.set(key, (sets.get(key) || []).concat(a));
    };
    const rows = new Map();
    all('.up').forEach((el) => {
      const row = el.parentElement.className + Math.round(el.getBoundingClientRect().top + scrollY);
      const n = rows.get(row) || 0;
      rows.set(row, n + 1);
      add(el, el, { opacity: 0, transform: 'translateY(56px)' }, 1100, n * 130);
    });
    all('.hd').forEach((hd) => all('.hw', hd).forEach((el, i) => add(hd, el, { opacity: 0, transform: 'translateY(34px)' }, 1000, i * 75)));
    all('.card').forEach((el, i) => add(ref('row'), el, { opacity: 0, transform: `translateX(${90 + i * 40}px)` }, 1200, i * 120));
    all('.tilt').forEach((el) => add(el, el, { opacity: 0, transform: 'perspective(900px) rotateX(38deg) translateY(90px) scale(.82)' }, 1500, 0));
    all('.line').forEach((el) => add(el, el, { opacity: 1, transform: 'scaleX(0)' }, 2200, 200));
    all('.numbers > div').forEach((el, i) => add(el, el, { opacity: 0, transform: 'translateY(56px)' }, 1100, (i % 2) * 130));
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      seen.unobserve(e.target);
      (sets.get(e.target) || []).forEach((a) => a.play());
    }), { rootMargin: '0px 0px -12% 0px' });
    sets.forEach((_, key) => seen.observe(key));
  }

  // ---- state, and what the page shows for it
  const state = { glasses: true, playing: false, t: 0, open: null, k: 1, at: 0, splash: true, filmOn: false, loud: false, filmDone: false };
  const film = ref('film');
  let filmHeld = false;
  const audio = ref('audio'), row = ref('row'), band = ref('band'), sheet = ref('sheet');
  let opener = null;

  function values() {
    const s = state, on = s.glasses, t = Math.floor(s.t), e = 1 - Math.pow(1 - s.k, 4);
    const num = (x) => Math.round(x * e).toLocaleString('en-AU');
    const v = {
      splash: s.splash, any: s.open !== null,
      on, off: !on, onHide: !on, offHide: on, onOp: on ? 1 : 0, offOp: on ? 0 : 1,
      onTr: on ? 'none' : 'scale(1.06)', offTr: on ? 'scale(1.06)' : 'none',
      onInk: on ? '#ffffff' : '#111113', offInk: on ? '#111113' : '#ffffff', thumb: on ? 'none' : 'translateX(100%)',
      a: num(11402), b: num(214006), c: num(847), d: num(0),
      sheetName: s.open === 'P' ? 'Returns and feedback policy' : 'Chapter ' + (Number(s.open) + 1),
      playing: s.playing, paused: !s.playing, playLabel: (s.playing ? 'Pause' : 'Play') + ' Shorts in the Snow',
      soundLabel: s.loud ? 'Mute' : 'Play with sound',
      filmLabel: s.filmOn ? 'Pause video' : s.filmDone ? 'Replay' : 'Play video',
      done: Math.min(100, s.t / 1.77) + '%', now: Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'),
      glow: s.playing ? 0.75 : 0.38, glowTr: s.playing ? 'scale(1.15) rotate(4deg)' : 'none', coverTr: s.playing ? 'scale(1.05)' : 'none',
    };
    ['0', '1', '2', '3', '4', 'P'].forEach((k) => { v['s' + k] = String(s.open) === k; });
    [0, 1, 2, 3, 4].forEach((i) => { v['w' + i] = s.at === i ? '34px' : '8px'; v['dc' + i] = s.at === i ? '#111113' : '#8a8a92'; });
    return v;
  }
  const pairs = (el, k) => el.dataset[k].split(' ').map((p) => p.split(':'));
  const bound = [
    ...all('[data-if]').map((el) => [el.dataset.if, (v) => { el.toggleAttribute('hidden', !v); }]),
    ...all('[data-text]').map((el) => [el.dataset.text, (v) => { el.textContent = v; }]),
    ...all('[data-attr]').flatMap((el) => pairs(el, 'attr').map(([a, k]) => [k, (v) => el.setAttribute(a, v)])),
    ...all('[data-style]').flatMap((el) => pairs(el, 'style').map(([p, k]) => [k, (v) => el.style.setProperty(p, v)])),
  ];
  const last = {};
  function set(change) {
    Object.assign(state, change);
    const v = values();
    bound.forEach(([k, put]) => { if (last[k] !== v[k]) put(v[k]); });
    Object.assign(last, v);
  }

  // ---- actions
  const show = (open) => () => {
    if (state.open === null) opener = document.activeElement;
    set({ open });
    document.documentElement.style.overflow = 'hidden';
    sheet.scrollTop = 0;
    sheet.focus({ preventScroll: true });
  };
  const shut = () => {
    set({ open: null });
    document.documentElement.style.overflow = '';
    if (opener) opener.focus({ preventScroll: true });
  };
  const slide = (d) => () => row.scrollBy({ left: d * 420, behavior: reduced.matches ? 'auto' : 'smooth' });
  const act = {
    c0: show(0), c1: show(1), c2: show(2), c3: show(3), c4: show(4), policy: show('P'), shut,
    key: (e) => {
      if (e.key === 'Escape') shut();
      if (e.key === 'Tab') { e.preventDefault(); all('button', sheet)[0].focus(); }
    },
    wear: () => set({ glasses: true }), remove: () => set({ glasses: false }),
    back: slide(-1), next: slide(1),
    track: () => {
      const m = row.scrollWidth - row.clientWidth;
      set({ at: m > 0 ? Math.round(Math.min(1, Math.max(0, row.scrollLeft / m)) * 4) : 0 });
    },
    skip: () => { document.documentElement.classList.add('seen'); set({ splash: false }); },
    ended: (e) => { if (e.target === e.currentTarget) set({ splash: false }); },
    toggle: () => { if (audio.paused) { if (film) film.muted = true; set({ loud: false }); audio.play().catch(() => {}); } else audio.pause(); },
    filmSound: () => {
      if (!film.muted) { film.muted = true; set({ loud: false }); return; }
      audio.pause();
      filmHeld = false;
      film.muted = false;
      film.currentTime = 0;
      film.play().catch(() => {});
      set({ loud: true });
    },
    filmEnd: () => { filmHeld = true; film.muted = true; film.load(); set({ filmOn: false, filmDone: true, loud: false }); },
    filmSync: () => set({ filmOn: !film.paused }),
    filmToggle: () => { filmHeld = !film.paused; if (film.paused) film.play().catch(() => {}); else film.pause(); },
    sync: () => set({ playing: !audio.paused, t: audio.currentTime }),
  };
  all('[data-on]').forEach((el) => pairs(el, 'on').forEach(([ev, name]) => el.addEventListener(ev, act[name])));
  const veil = document.querySelector('.veil');
  if (veil) veil.addEventListener('click', (e) => { if (e.target === veil) shut(); });
  set({});

  if (document.body.dataset.page === 'main') try { sessionStorage.setItem('winston-splash', '1'); } catch (e) { /* private mode */ }

  // the intro video plays through once when it is scrolled to, unless someone paused it
  if (film && window.IntersectionObserver && !reduced.matches) {
    new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) { film.pause(); film.muted = true; set({ loud: false }); }
      else if (!filmHeld) film.play().catch(() => {});
    }, { threshold: 0.35 }).observe(film);
  }

  if (band && window.IntersectionObserver && !reduced.matches) {
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (now) => { const k = Math.max(0, Math.min(1, (now - t0) / 2200)); set({ k }); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }, { threshold: 0.3 });
    io.observe(band);
  }
  reveal();
})();
