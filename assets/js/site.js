// Winston Chiem. Reveals on every page; the main page also has the splash,
// chapter sheets, glasses switch, counters and song player.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const all = (s, r = document) => [...r.querySelectorAll(s)];
  const ref = (n) => document.querySelector(`[data-ref="${n}"]`);
  const soft = 'cubic-bezier(.28,.11,.32,1)';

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
  const state = { glasses: true, playing: false, t: 0, open: null, k: 1, at: 0, splash: true };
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
    toggle: () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); },
    sync: () => set({ playing: !audio.paused, t: audio.currentTime }),
  };
  all('[data-on]').forEach((el) => pairs(el, 'on').forEach(([ev, name]) => el.addEventListener(ev, act[name])));
  const veil = document.querySelector('.veil');
  if (veil) veil.addEventListener('click', (e) => { if (e.target === veil) shut(); });
  set({});

  if (document.body.dataset.page === 'main') try { sessionStorage.setItem('winston-splash', '1'); } catch (e) { /* private mode */ }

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
