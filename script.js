{
// Swap for Winston's profile URL when you have it.
const CONTACT = 'https://www.linkedin.com/search/results/people/?keywords=Winston%20Chiem';

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-contact]').forEach(a => { a.href = CONTACT; a.target = '_blank'; a.rel = 'noopener'; });

// Splash
const STEPS = [[0, 'Reviewing credentials'], [34, 'Aligning stakeholders'], [62, 'Locating trousers'], [80, 'Embracing the fundamentals']];
const t0 = performance.now();
const tick = now => {
  const p = Math.min(100, Math.round((now - t0) / 24));
  $('count').textContent = p + '%';
  $('status').textContent = STEPS.findLast(s => p >= s[0])[1];
  if (p < 100) requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
$('splash').onclick = () => $('splash').classList.add('skip');

// Money, on request
const rain = (box, n) => {
  if (calm) return;
  for (let i = 0; i < n; i++) {
    const b = document.createElement('i');
    b.className = 'bill';
    b.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random() * 1.2}s`;
    b.onanimationend = () => b.remove();
    box.append(b);
  }
};
let spent = 0;
$('throw').onclick = () => {
  rain(document.body, 16);
  $('throw').textContent = ['Throw more money', 'Request more budget', 'Throw money'][spent++ % 3];
};

// Video cover letter. Plays only while it is on screen.
const vid = $('pitch');
let wanted = !calm;
vid.onplay = vid.onpause = () => { $('pause').textContent = vid.paused ? 'Play video' : 'Pause video'; };
$('pause').onclick = () => { wanted = vid.paused; if (wanted) vid.play().catch(() => {}); else vid.pause(); };
vid.onpause();
new IntersectionObserver(es => {
  if (es[0].isIntersecting && wanted) vid.play().catch(() => {}); else vid.pause();
}, { threshold: .25 }).observe(vid);

// Numbers count up the first time they are seen. Zero tries its best.
const nums = new IntersectionObserver(es => {
  if (!es[0].isIntersecting || calm) return;
  nums.disconnect();
  document.querySelectorAll('[data-n]').forEach(d => {
    let n = 0;
    const t = setInterval(() => { d.textContent = ++n; if (n >= +d.dataset.n) clearInterval(t); }, 260);
    d.textContent = 0;
  });
  setTimeout(() => $('zero').classList.add('wob'), 1500);
}, { threshold: .4 });
nums.observe(document.querySelector('.nums'));

// Hidden fundamentals
const FOUND = { 1: 'Do the research', 2: 'Know the customer', 3: 'Show your working', 4: 'Wear shorts', 5: 'Take the balloon' };
const HINTS = { 1: 'One is where Winston quotes Winston.', 2: 'One fell in the soup. Open the restaurant details.', 3: 'One stayed behind at school.', 4: 'One went for a run.', 5: 'One is near an award he did not win.' };
const got = new Set();
let fade;
const toast = text => {
  $('toast').textContent = text;
  if ($('toast').hidePopover) { try { $('toast').hidePopover(); } catch {} $('toast').showPopover(); }
  clearTimeout(fade);
  fade = setTimeout(() => { try { $('toast').hidePopover(); } catch {} }, 3200);
};
const certify = () => {
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  $('cert').showModal();
  rain($('cert'), 14);
};
document.addEventListener('click', e => {
  const g = e.target.closest('.gem');
  if (!g || got.has(g.dataset.g)) return;
  got.add(g.dataset.g);
  document.querySelectorAll(`.gem[data-g="${g.dataset.g}"]`).forEach(x => x.classList.add('got'));
  $('tally').lastElementChild.textContent = `${got.size}/5`;
  $('tally').setAttribute('aria-label', `Fundamentals found: ${got.size} of 5. ${got.size < 5 ? 'Get a hint' : 'View certificate'}`);
  $('tally').classList.remove('ping'); void $('tally').offsetWidth; $('tally').classList.add('ping');
  toast(`Fundamental ${got.size} of 5: ${FOUND[g.dataset.g]}.`);
  if (got.size === 5) setTimeout(certify, 1100);
});
$('tally').onclick = () => {
  const left = Object.keys(HINTS).find(k => !got.has(k));
  if (left) toast(`Find five hidden fundamentals. ${HINTS[left]}`); else certify();
};

// The board has opinions
const SAYS = [
  ['Invest in carrots.', 'More carrots.', 'I move to adjourn.'],
  ['Have we considered the risk?', 'I am the risk.', '...'],
  ['Fundamentals!', 'FUNDAMENTALS!', 'Winston said it first.']
];
[...document.querySelectorAll('.board button')].forEach((b, i) => {
  let n = 0;
  b.onclick = () => {
    b.firstElementChild.textContent = SAYS[i][n++ % 3];
    b.classList.remove('nod'); void b.offsetWidth; b.classList.add('nod');
    clearTimeout(b.t); b.t = setTimeout(() => { b.firstElementChild.textContent = ''; }, 2600);
  };
});
// The marble deals with it
let cool = true;
const wear = on => {
  cool = on;
  $('shades').classList.toggle('off', !on);
  $('cool').textContent = on ? 'Remove sunglasses' : 'Return sunglasses';
};
$('cool').onclick = () => wear(!cool);
if (!calm) {
  $('shades').classList.add('off');
  const drop = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    drop.disconnect();
    if (cool) wear(true);
  }, { threshold: .5 });
  drop.observe(document.querySelector('.bust'));
}

// The pill marks where you are
const links = [...document.querySelectorAll('#pill a')].filter(a => a.offsetParent);
const spots = [...document.querySelectorAll('main section')];
const mark = () => {
  const here = spots.findLast(s => s.getBoundingClientRect().top < innerHeight * .45);
  links.forEach(a => {
    if (here && a.hash === '#' + here.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  });
};

// Winston runs the length of the pill as you read
let last = scrollY, rest;
const jog = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('run').style.transform = `translateX(${Math.min(1, scrollY / max) * ($('pill').clientWidth - 68)}px)`;
  if (scrollY !== last) { $('run').classList.toggle('back', scrollY < last); $('run').classList.add('go'); }
  last = scrollY;
  mark();
  clearTimeout(rest);
  rest = setTimeout(() => $('run').classList.remove('go'), 160);
};
addEventListener('scroll', jog, { passive: true });
addEventListener('resize', jog);
jog();

// Anthem. Both play buttons drive the same song.
const audio = new Audio();
audio.preload = 'none'; audio.src = 'assets/audio/shorts-in-the-snow.mp3';
const plays = document.querySelectorAll('[data-song]');
plays.forEach(b => { b.onclick = () => audio.paused ? audio.play().catch(() => toast('The song could not load.')) : audio.pause(); });
audio.onplay = audio.onpause = () => plays.forEach(b => {
  b.classList.toggle('on', !audio.paused);
  b.setAttribute('aria-label', `${audio.paused ? 'Play' : 'Pause'} Shorts in the Snow`);
});
audio.ontimeupdate = () => {
  const t = Math.floor(audio.currentTime);
  $('seek').style.transform = `scaleX(${audio.currentTime / (audio.duration || 177)})`;
  $('now').textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

// Feedback policy
$('policy').onclick = () => $('feedback').showModal();
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

// The tab gets lonely
const title = document.title;
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Awaiting your decision' : title; });
}
