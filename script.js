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

// Career timeline: months counted from January 2021
const ROLES = [
  ['Sandown', 0, 31], ['vBase Digital', 22, 25, 'c'], ['Computershare', 36, 39, 'c'], ['Nam Son', 36, 70], ['Inner Range', 62, 68]
];
$('gantt').innerHTML = '<div class="yrs"><span></span><p>' + [2021, 2022, 2023, 2024, 2025, 2026].map(y => `<span>${y}</span>`).join('') + '</p></div>' +
  ROLES.map(([n, a, b, c = '']) => `<div class="${c}"><span>${n}</span><p style="max-width:none"><u style="margin-left:${a / .72}%;width:${(b - a) / .72}%"></u></p></div>`).join('');
$('gantt').insertAdjacentHTML('afterend', '<p class="key"><span>Consulting</span><span>Operations</span></p>');

// The parrot repeats things
const parrot = $('parrot');
parrot.closest('figure').onpointerenter = () => { parrot.textContent = 'Fundamentals'; };
parrot.closest('figure').onpointerleave = () => { parrot.textContent = 'Communications'; };

// Anthem
const audio = new Audio();
audio.preload = 'none'; audio.src = 'assets/audio/shorts-in-the-snow.mp3';
$('song').onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
audio.onplay = audio.onpause = () => { $('song').textContent = audio.paused ? 'Listen' : 'Pause'; };
audio.ontimeupdate = () => { $('seek').style.transform = `scaleX(${audio.currentTime / (audio.duration || 177)})`; };

// Feedback policy
$('policy').onclick = () => $('feedback').showModal();
$('feedback').onclick = e => { if (e.target === $('feedback')) $('feedback').close(); };

// The tab gets lonely
const title = document.title;
document.addEventListener('visibilitychange', () => { document.title = document.hidden ? 'Awaiting your decision' : title; });
}
