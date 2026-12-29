{
// Edit these two when you have them.
const CONTACT = 'https://www.linkedin.com/search/results/people/?keywords=Winston%20Chiem'; // swap for his profile URL
const SONG = 'assets/audio/shorts-in-the-snow.mp3'; // '' hides the player

const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('[data-contact]').forEach(a => { a.href = CONTACT; a.target = '_blank'; a.rel = 'noopener'; });

// Pixel art: one letter per pixel
const INK = { k:'#1c1317', w:'#fff', p:'#f4a3b5', g:'#5fae4b', l:'#c9e07a', r:'#d8303a', b:'#3f86d6', y:'#ffc72c', o:'#9a6a3c', c:'#a9dcf5', s:'#b9b2ae', t:'#e9b78e', q:'#e4572e' };
const sprite = art => {
  const rows = art.trim().split(/\s+/), w = Math.max(...rows.map(r => r.length));
  const px = rows.flatMap((r, y) => [...r].map((c, x) => INK[c] ? `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${INK[c]}"/>` : ''));
  return `<svg viewBox="0 0 ${w} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${px.join('')}</svg>`;
};
document.querySelector('.hearts').innerHTML = sprite('.kk.kk. krrkrrk krwrrrk krrrrrk .krrrk. ..krk.. ...k...').repeat(3);

$('ticker').innerHTML = '<span>Embrace the Fundamentals</span><span>Will expand into Austria on request</span><span>Fluent in slides</span><span>Rabbit approved</span><span>Shorts all year</span>'.repeat(4);

// Dialogue box
const LINES = [
  ['Winston', 'Embrace the Fundamentals.'],
  ['Narrator', 'He says this a lot.'],
  ['Narrator', 'Nobody has asked which fundamentals. It felt too late.'],
  ['Narrator', 'Best guess: do the research, know the customer, count the till, wear shorts.'],
  ['Winston', 'It’s not just any Fundamental, it’s Winston Fundamental.'],
  ['Narrator', 'It’s dangerous to do strategy alone. Take Winston.']
];
let at = 0, typing;
$('dialog').onclick = () => {
  at = (at + 1) % LINES.length;
  const [who, text] = LINES[at];
  $('who').textContent = who;
  clearInterval(typing);
  if (calm) { $('line').textContent = text; return; }
  let n = 0;
  typing = setInterval(() => { $('line').textContent = text.slice(0, ++n); if (n >= text.length) clearInterval(typing); }, 24);
};

// Video
const vid = $('pitch');
const label = () => { $('pause').textContent = vid.paused ? 'Play video' : 'Pause video'; };
vid.onplay = vid.onpause = label;
$('pause').onclick = () => vid.paused ? vid.play().catch(() => {}) : vid.pause();
if (!calm) vid.play().catch(() => {});
label();

// Inventory
const ITEMS = [
  ['Lens of Research', 'Market, competitor, customer and regulatory research. Used in Munich and Ho Chi Minh City.', '..kkkk.... .kccwck... kccwccck.. kcwcccck.. kccccck... .kccck.... ..kkkook.. .....kook. ......kook .......kk.'],
  ['Map of New Markets', 'Market-entry analysis: Germany, Austria, Switzerland and Singapore.', 'kkkkkkkkkkk kyyykyykyyk kygykyykyrk kyggkygkryk kyyykggkyyk kyrykyykygk kryykyykggk kyyykyykyyk kkkkkkkkkkk'],
  ['Segment Shards', 'Customer segmentation, prioritisation matrices and picking who to talk to first.', '...kkkkk... .kkbbkyykk. .kbbbkyyyk. kbbbbkyyyyk kbbbbkyyyyk kbbbbkkkkkk kbbbbrrrrrk .kbbrrrrrk. .kkrrrrrkk. ...kkkkk...'],
  ['Scroll of Slides', 'Reports and presentations, delivered to a CEO, senior managers and regional managers.', 'kkkkkkkkkkk kwwwwwwwwwk kwwwwwwwrwk kwwwwwrrrwk kwbwwrwwwwk kwbwrwwgwwk kwbwbwwgwwk kwwwwwwwwwk kkkkkkkkkkk ....kkk.... ...k.k.k...'],
  ['Enchanted Menu', 'Redesigned menus and service workflows, with pricing changes, at Nam Son.', '.kkkkkkkk. .krrrrrrk. .krywwyrk. .krrrrrrk. .krwwwwrk. .krrrrrrk. .krwwwrrk. .krrrrrrk. .krwwwwrk. .krrrrrrk. .kkkkkkkk.'],
  ['Roster Stone', 'Coordinating 5 to 6 staff per shift, plus hiring when demand changed.', '...kkkkk... .kkwwwwwkk. .kwwwkwwwk. kwwwwkwwwwk kwwwwkwwwwk kwwwwkkkwwk kwwwwwwwwwk .kwwwwwwwk. .kkwwwwwkk. ...kkkkk...'],
  ['Pouch of Rupees', 'Not real rupees. Supplier ordering, price discussions and cash reconciliation.', '....kk.... ...kllk... ..klggbk.. .klgggggk. .klgggggk. .klgggggk. .klgggggk. .klgggggk. ..kgggbk.. ...kggk... ....kk....'],
  ['Circuit Rune', 'Production testing and device programming at Inner Range.', '..s.s.s.s.. .kkkkkkkkk. skgggggggks .kgkkkkkgk. skgkssskgks .kgkssskgk. skgkkkkkgks .kgggggggk. .kkkkkkkkk. ..s.s.s.s..'],
  ['Potion of Polish', 'Black and white, alternating. Grants plus 10 to attention to detail.', '....kkk.... ....kkk.... ....kkk.... ....kkk.... ...kkkkk... ..kpppppk.. .kpwppppk.. .kpwppppk.. .kppppppk.. .kppppppk.. .kkkkkkkk..']
];
$('slots').innerHTML = ITEMS.map(([name, , art], i) => `<button type="button" data-i="${i}" aria-label="${name}">${sprite(art)}</button>`).join('');
const pick = i => {
  $('iname').textContent = ITEMS[i][0]; $('itext').textContent = ITEMS[i][1];
  [...$('slots').children].forEach((b, n) => b.setAttribute('aria-pressed', n === i));
};
$('slots').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
pick(0);

// Pets
const PETS = [
  ['Rabbit', ['Thump.', 'Snack?', 'Runs faster than Winston.'], '..kk.....kk.. .kwwk...kwwk. .kwpk...kpwk. .kwpk...kpwk. .kwpk...kpwk. .kwwkkkkkwwk. .kwwwwwwwwwk. kwwwwwwwwwwwk kwwkwwwwwkwwk kwwwwwpwwwwwk kwpwwkwkwwpwk .kwwwwwwwwwk. ..kkwwwwwkk.. ....kkkkk....'],
  ['Lizard', ['...', 'Warm rock, please.', 'Would not run in snow.'], '............kkkkk ...........kgggggk ...........kgkggggk ....kkkkkkkkgggggkk ..kkgglgglggggkkkrrr .kggggggggggggk kggkklllllllggk kgk.kggkkkkkggk kgk.kgk....kgk .kk.kkk....kkk'],
  ['Parrot', ['Fundamentals!', 'FUNDAMENTALS!', 'Winston, stop.'], '....kkkkk ...krrrrrk ..krrrwkrkk ..krrrrrryyk ..krrrrrrkyk ..krbbrrrk.k .krbbbbrrrk .krbbbbbrrk .krbbbbbrrk .kybbbbrrrk ..kybbbrrk ..kbbkkkk .kbbk.o.o .kbk.ooooo .kk']
];
$('pets').innerHTML = PETS.map(([n, , art]) => `<button type="button"><em aria-live="polite"></em>${sprite(art)}${n}</button>`).join('');
[...$('pets').children].forEach((b, i) => {
  let n = 0;
  b.onclick = () => {
    b.querySelector('em').textContent = PETS[i][1][n++ % PETS[i][1].length];
    b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop', 'said');
  };
});

// Education photo
$('think').onclick = () => {
  const on = $('think').getAttribute('aria-pressed') !== 'true';
  $('think').setAttribute('aria-pressed', on);
  $('thinkcap').textContent = on ? 'Thinking harder.' : 'Thinking about quality management. Tap to think harder.';
};

// Snow, and shorts
const SHORTS = c => `<path d="M4 2h40l6 34-20 4-6-20-6 20-20-4z" fill="${c}" stroke="#1c1317" stroke-width="3" stroke-linejoin="round"/><path d="M4 8h41" stroke="#1c1317" stroke-width="3"/><path d="M12 16l6 12M36 14l-5 14" stroke="#ffc72c" stroke-width="4"/>`;
$('snowbtn').onclick = () => {
  const on = $('snowbtn').getAttribute('aria-pressed') !== 'true';
  $('snowbtn').setAttribute('aria-pressed', on);
  $('snowbtn').textContent = on ? 'Put the shorts away' : 'Make it snow shorts';
  $('fall').innerHTML = on ? Array.from({ length: 46 }, (_, i) => {
    const css = `left:${Math.random() * 100}%;animation-duration:${5 + Math.random() * 6}s;animation-delay:-${Math.random() * 10}s` + (calm ? `;top:${Math.random() * 90}%` : '');
    return i % 3 ? `<i style="${css}"></i>` : `<svg width="52" height="44" viewBox="0 0 54 44" style="${css}">${SHORTS(['#e4572e', '#3f86d6', '#d6338a'][i % 9 / 3])}</svg>`;
  }).join('') : '';
};

// Runner: two frames, and he only gets faster
const HEAD = '...rrrr.... ..rrrrrr... ..wwwwww... ..ttttkt... ..tttttt... ...ttt..... ';
$('runner').innerHTML =
  sprite(HEAD + '..wwwww.t.. .twwwwwtt.. tt.wwww.... t..wwww.... ..qqqqqq... ..qqqqqqq.. .qqq..qqq.. .tt.....tt. tt......ttt yy.......yy') +
  sprite(HEAD + '..wwwww.... ..wwwwwt... ..twwwwt... ..twwww.... ...qqqq.... ...qqqq.... ...qqqq.... ...tt.t.... ....t.tt... ....yy.yy..');
const PUSH = ['Run harder', 'Harder', 'It is minus five', 'Stay hard', 'Fine, have a rest'];
let push = 0;
$('harder').onclick = () => {
  push = (push + 1) % PUSH.length;
  $('harder').textContent = PUSH[push];
  $('runner').getAnimations({ subtree: true }).forEach(a => { a.playbackRate = 1 + push * .9; });
};

// Balloon
const inflate = () => {
  $('balloon').className = '';
  $('balloon').innerHTML = '<svg viewBox="0 0 110 170" aria-hidden="true"><path d="M55 124c-8 16 9 26 0 44" fill="none" stroke="#1c1317" stroke-width="2"/><path d="M55 2c31 0 51 23 51 54 0 32-26 60-51 60S4 88 4 56C4 25 24 2 55 2zM47 126l8-11 8 11z" fill="#6fb0e8" stroke="#1c1317" stroke-width="3" stroke-linejoin="round"/><path d="M24 48c2-15 10-24 22-28" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><text x="55" y="76" text-anchor="middle" font-family="Pixel,monospace" font-size="21" fill="#1c1317">pop me</text></svg>';
};
inflate();
$('balloon').onclick = () => {
  if ($('balloon').className) return;
  $('balloon').className = 'pop';
  setTimeout(inflate, 1400);
};

// The photo flips. Off.
const BYE = ['You have been flipped off.', 'Again? Respect.', 'We will be in touch.'];
let byes = 0;
$('flipoff').onclick = () => {
  const el = $('flipoff');
  if (el.classList.contains('off')) return;
  $('flipcap').textContent = BYE[byes++ % BYE.length];
  if (calm) return;
  el.classList.add('off');
  setTimeout(() => el.classList.remove('off'), 1950);
};

if (SONG) {
  const audio = new Audio(); audio.preload = 'none'; audio.src = SONG; audio.loop = true;
  $('song').hidden = false;
  $('song').onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
  const show = () => {
    const on = !audio.paused;
    $('song').textContent = on ? 'Pause the song' : 'Play the song';
    $('mini').hidden = !on;
    document.body.classList.toggle('grooving', on);
  };
  audio.onplay = audio.onpause = show;
  $('mini').onclick = () => audio.pause();
}

// Money
const rain = () => {
  if (calm) return;
  $('cash').innerHTML = Array.from({ length: 44 }, () =>
    `<i style="left:${Math.random() * 100}%;--x:${Math.random() * 240 - 120}px;--r:${400 + Math.random() * 900}deg;--t:${2 + Math.random() * 2}s;--d:${Math.random()}s"></i>`).join('');
  setTimeout(() => { $('cash').innerHTML = ''; }, 5200);
};
// He throws cash at the end of the video; the first time, it reaches the page
let thrown = false;
vid.ontimeupdate = () => {
  if (!thrown && vid.currentTime > 12.2 && scrollY < innerHeight / 2) { thrown = true; rain(); }
};
$('hire').onclick = rain; $('rain').onclick = rain;
}
