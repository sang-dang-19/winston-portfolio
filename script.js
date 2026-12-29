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
$('splash').onclick = () => {
  $('splash').classList.add('skip');
  document.documentElement.style.setProperty('--start', '0s');
};

// Video. When he throws the money, one note makes it out of the frame.
const vid = $('pitch');
vid.onplay = vid.onpause = () => { $('pause').textContent = vid.paused ? 'Play video' : 'Pause video'; };
$('pause').onclick = () => vid.paused ? vid.play().catch(() => {}) : vid.pause();
if (calm) vid.onpause(); else vid.play().catch(() => vid.onpause());
let paid = false;
vid.ontimeupdate = () => {
  if (!paid && !calm && vid.currentTime > 12.1) { paid = true; $('bill').classList.add('go'); }
};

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

// Job files
const jobs = [...document.querySelectorAll('.jobs article')];
let job = 0;
const openJob = n => {
  job = (n + jobs.length) % jobs.length;
  const a = jobs[job];
  $('fileart').src = a.querySelector('img').src;
  $('fileh').textContent = a.querySelector('.open').textContent;
  const role = document.createElement('p');
  role.textContent = a.querySelector('.meta').textContent.split(',')[0];
  $('filetext').replaceChildren(role, ...a.querySelector('.more').cloneNode(true).children);
  $('file').scrollTop = 0;
  if (!$('file').open) $('file').showModal();
  $('file').scrollTop = 0;
};
jobs.forEach((a, i) => { a.querySelector('.open').onclick = () => openJob(i); });
$('prev').onclick = () => openJob(job - 1);
$('next').onclick = () => openJob(job + 1);
$('shut').onclick = () => $('file').close();
$('file').onkeydown = e => {
  if (e.key === 'ArrowRight') openJob(job + 1);
  if (e.key === 'ArrowLeft') openJob(job - 1);
};

// Hidden fundamentals
const FOUND = { 1: 'Do the research', 2: 'Know the customer', 3: 'Show your working', 4: 'Wear shorts', 5: 'Take the balloon' };
const HINTS = { 1: 'One is where Winston quotes Winston.', 2: 'One fell in the soup. Read the restaurant file.', 3: 'One stayed behind at school.', 4: 'One went for a run.', 5: 'One is near an award he did not win.' };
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
  if (calm) return;
  for (let i = 0; i < 14; i++) {
    const b = document.createElement('i');
    b.className = 'bill2';
    b.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random() * 1.4}s`;
    b.onanimationend = () => b.remove();
    $('cert').append(b);
  }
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

// The board watches, and has opinions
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
const eyes = [...document.querySelectorAll('.eye')];
addEventListener('pointermove', e => {
  const box = $('board').getBoundingClientRect();
  if (box.bottom < 0 || box.top > innerHeight) return;
  eyes.forEach(el => {
    const r = el.ownerSVGElement.getBoundingClientRect();
    const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2);
    el.setAttribute('transform', `translate(${(Math.cos(a) * 4).toFixed(1)} ${(Math.sin(a) * 4).toFixed(1)})`);
  });
}, { passive: true });

// Winston runs the length of the page with you
let last = scrollY, rest;
const jog = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('run').style.transform = `translateX(${Math.min(1, scrollY / max) * (document.documentElement.clientWidth - 34)}px)`;
  if (scrollY !== last) { $('run').classList.toggle('back', scrollY < last); $('run').classList.add('go'); }
  last = scrollY;
  clearTimeout(rest);
  rest = setTimeout(() => $('run').classList.remove('go'), 160);
};
addEventListener('scroll', jog, { passive: true });
addEventListener('resize', jog);
jog();

// Anthem
const audio = new Audio();
audio.preload = 'none'; audio.src = 'assets/audio/shorts-in-the-snow.mp3';
$('song').onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
audio.onplay = audio.onpause = () => { $('song').textContent = audio.paused ? 'Listen' : 'Pause'; };
audio.ontimeupdate = () => { $('seek').style.transform = `scaleX(${audio.currentTime / (audio.duration || 177)})`; };

// Feedback policy
$('policy').onclick = () => $('feedback').showModal();
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

// The tab gets lonely
const title = document.title;
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Awaiting your decision' : title; });
}
