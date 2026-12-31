(() => {
const pristine = '<!DOCTYPE html>\n' + document.documentElement.outerHTML; // captured before anything changes
const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
const D = JSON.parse($('data').textContent);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- drawings ---------- */
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0 7C-13-3-8-13 0-6 8-13 13-3 0 7Z"/>`;
const closed = (x, y, w = 9) => `<path d="M${x - w} ${y}q${w}-${w * 1.2} ${w * 2} 0" fill="none" stroke="#3b1a1a" stroke-width="3.5"/>`;
const shiba = extra => `<path d="M42 82 48 26 86 56ZM158 82 152 26 114 56Z" fill="#d98a4b"/><path d="M52 66 55 41 73 56ZM148 66 145 41 127 56Z" fill="#f7cdb4"/>
  <path d="M40 215q0-62 60-62t60 62Z" fill="#d98a4b"/><path d="M68 215q0-48 32-48t32 48Z" fill="#fff3e4"/>
  <ellipse cx="100" cy="106" rx="66" ry="58" fill="#e59a58"/><path d="M36 118q14-22 36-14 14-14 28-14t28 14q22-8 36 14-10 46-64 46t-64-46Z" fill="#fff3e4"/>
  <ellipse cx="54" cy="122" rx="10" ry="6" fill="#f6a8a8"/><ellipse cx="146" cy="122" rx="10" ry="6" fill="#f6a8a8"/>${closed(72, 98)}${closed(128, 98)}
  <ellipse cx="100" cy="112" rx="10" ry="7" fill="#3b1a1a"/><path d="M80 126q10 12 20 0 10 12 20 0" fill="none" stroke="#3b1a1a" stroke-width="3.5"/>${extra}`;
const ART = {
  dog: svg(200, 200, `<rect width="200" height="200" fill="#53302b"/>${shiba('')}${[[28,62,'#ff6f9c'],[40,28,'#b98bff'],[72,17,'#ff5a6e'],[100,24,'#ff8ab5'],[130,16,'#ffc04d'],[162,28,'#ff5a6e'],[176,62,'#6fb5ff'],[20,100,'#ffc04d'],[182,102,'#ff6f9c']].map(h => heart(h[0], h[1], 1.1, h[2])).join('')}`),
  flower: svg(200, 200, `<rect width="200" height="200" fill="#cfe3d6"/>${shiba(`<path d="M104 137 146 160" stroke="#5b8c4a" stroke-width="5"/><g transform="translate(150 162)">${[0,60,120,180,240,300].map(a => `<ellipse rx="8" ry="13" cy="-13" fill="#f59a23" transform="rotate(${a})"/>`).join('')}<circle r="8" fill="#8a4b12"/></g>`)}`),
  kiss: svg(200, 200, `<rect width="200" height="200" fill="#f9d9b8"/><path d="M30 215q5-50 70-50t70 50Z" fill="#fff"/><circle cx="38" cy="112" r="13" fill="#f3b795"/><circle cx="162" cy="112" r="13" fill="#f3b795"/>
    <ellipse cx="100" cy="108" rx="64" ry="66" fill="#fbc9a8"/><path d="M36 96q0-60 64-60t64 60q-18-10-28-30-12 18-32 20 4-8 2-14-26 20-70 24Z" fill="#4a2a22"/><path d="M96 40q-8-22 10-26-4 12 8 24Z" fill="#4a2a22"/>
    <ellipse cx="60" cy="126" rx="14" ry="9" fill="#f58f8f"/><ellipse cx="140" cy="126" rx="14" ry="9" fill="#f58f8f"/>
    <circle cx="76" cy="106" r="6.5" fill="#33191a"/><circle cx="78" cy="104" r="2.2" fill="#fff"/><path d="M116 107q8 7 17 0" fill="none" stroke="#33191a" stroke-width="4"/>
    <path d="M100 134q-10-9-15 1-4 9 2 13 6 6 13 5 7 1 13-5 6-4 2-13-5-10-15-1Z" fill="#d93c5c"/><path d="M88 143q12-4 24 0" fill="none" stroke="#96213d" stroke-width="2.5"/>${heart(166, 152, 1.5, '#d93c5c')}${heart(182, 124, .9, '#ec7d97')}`),
  cat: svg(200, 200, `<rect width="200" height="200" fill="#7b5a4a"/><circle cx="100" cy="100" r="98" fill="#e9cdb2"/><path d="M30 92 34 28 78 58ZM170 92 166 28 122 58Z" fill="#dd9450"/><path d="M42 72 45 47 64 60ZM158 72 155 47 136 60Z" fill="#f3b7a8"/>
    <ellipse cx="100" cy="118" rx="78" ry="70" fill="#e8a565"/><path d="M100 52q-16 34-14 60-44 0-46 34 20 42 60 42t60-42q-2-34-46-34 2-26-14-60Z" fill="#fff6ec"/>
    <circle cx="58" cy="104" r="13" fill="#2f1b18"/><circle cx="142" cy="104" r="13" fill="#2f1b18"/><circle cx="62" cy="99" r="4" fill="#fff"/><circle cx="146" cy="99" r="4" fill="#fff"/>
    <path d="M78 124q22-14 44 0-4 22-22 22t-22-22Z" fill="#e58a92"/><path d="M100 146v8m-10 12q10-14 20 0-10 8-20 0Z" fill="#d93c5c" stroke="#5a2a26" stroke-width="3"/>
    <path d="M44 142 12 136m32 16L14 160M156 142l32-6m-32 16 30 8" stroke="#fff" stroke-width="2.5"/><text x="100" y="44" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="21" fill="#fff" stroke="#2f1b18" stroke-width="4" paint-order="stroke">Mwuahh!</text>`),
  hug: svg(240, 300, `<rect width="240" height="300" rx="8" fill="#fbf4fb"/>
    <path d="M96 58c-52 0-62 46-62 88 0 40-14 74-8 104 24 12 62 8 76-4l12-120Z" fill="#7a3b34"/><path d="M58 292q-8-90 34-112l44 20-8 92Z" fill="#c93845"/>
    <path d="M112 292c-14-60-20-108 14-128q30-14 62 0c34 16 36 68 30 128Z" fill="#a9abb4"/><path d="M146 138h32v32q-16 10-32 0Z" fill="#efb795"/>
    <ellipse cx="98" cy="116" rx="41" ry="42" fill="#fbd3b8"/><path d="M52 124q-8-68 50-70 38 2 42 40-34 0-52-18-10 28-40 48Z" fill="#8f4a40"/>
    <path d="M136 156q-24-20-18-62 8-42 48-40 42 4 40 50-2 38-24 54-26 8-46-2Z" fill="#2d1720"/><path d="M132 82q10-18 30-18" stroke="#553240" stroke-width="4" fill="none"/>
    ${closed(76, 116, 8)}${closed(106, 118, 7)}<ellipse cx="70" cy="131" rx="9" ry="5.5" fill="#f6a0a0"/><ellipse cx="110" cy="133" rx="8" ry="5" fill="#f6a0a0"/><path d="M83 135q8 8 16 0" fill="none" stroke="#7a2c33" stroke-width="3"/>
    <path d="M78 206q42 30 100 8" fill="none" stroke="#c93845" stroke-width="30"/><path d="M118 220q34 6 66-10" fill="none" stroke="#fbd3b8" stroke-width="21"/><path d="M182 208l17-12m-14 17 19-5m-18 10 17 3" stroke="#fbd3b8" stroke-width="8"/>
    <path d="M136 292q-4-20-3-38m65 38q4-20 3-40" stroke="#888b96" stroke-width="3" fill="none"/>${heart(206, 48, 1.7, '#d9577a')}${heart(182, 26, .9, '#eda0b6')}${heart(34, 44, 1, '#eda0b6')}`)
};
ART.heart = svg(40, 40, heart(20, 21, 1.7, '#d93c5c')); ART.gold = svg(40, 40, heart(20, 21, 1.7, '#e0a92e'));
ART.jar = svg(200, 220, `<rect x="52" y="14" width="96" height="26" rx="7" fill="#b83a5e"/><path d="M58 40h84q-2 14 16 26 12 9 12 30v84q0 26-26 26H56q-26 0-26-26V96q0-21 12-30 18-12 16-26Z" fill="#fdebef" stroke="#e58aa5" stroke-width="4"/>${[[62,180,1.6,'#d93c5c'],[98,184,1.7,'#eda0b6'],[136,178,1.6,'#b83a5e'],[78,148,1.6,'#eda0b6'],[118,146,1.7,'#d93c5c'],[146,142,1.2,'#e0a92e'],[56,138,1.1,'#e0a92e'],[96,114,1.4,'#b83a5e']].map(h => heart(...h)).join('')}<path d="M46 100v52" stroke="#fff" stroke-width="7"/>`);
all('[data-art]').forEach(e => e.innerHTML = ART[e.dataset.art]);

/* ---------- content ---------- */
const list = (id, items) => $(id).replaceChildren(...items.map((t, i) => { const li = document.createElement('li'), s = document.createElement('span'); s.textContent = t; li.style.setProperty('--i', i); li.append(s); return li; }));
function fill() {
  all('[data-t]').forEach(e => e.textContent = D[e.dataset.t]);
  all('[data-photo]').forEach(e => { e.src = D.photos[e.dataset.photo]; e.alt = D.captions[e.dataset.photo]; });
  all('[data-cap]').forEach(e => e.textContent = D.captions[e.dataset.cap]);
  $('seal').textContent = String(D.newYear).slice(-2);
  list('terms', [...D.agreement, `I agree to admit ${D.from} was right, at least once before 2030`]);
  list('leaving', D.leaving); list('noted', D.noted);
  const I = { phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', cam: '<path d="M4 8h4l1.500-2h5L16 8h4v11H4Z"/><circle cx="12" cy="13" r="3"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>' };
  const rows = [['phone', '#fde0e9', 'Screen time', '2m', 'Weekly report', 'Mostly their chat. Again.'], ['clock', '#e0f3e6', 'Reminder', '6m', `${D.oldYear} is almost over`, 'One thing is still pending…'], ['cam', '#f0e2fb', 'Photos', '14m', `Your ${D.oldYear} recap`, 'Same face, 47 times. Cute.'], ['mail', '#b83a5e', 'Now', '•', D.from, 'sent you something. tap to open']];
  $('notes').replaceChildren(...rows.map((r, i) => {
    const n = document.createElement(i === 3 ? 'button' : 'div'); n.className = 'note'; n.style.setProperty('--i', i); n.style.setProperty('--c', r[1]);
    n.innerHTML = `<span class="ic"><svg viewBox="0 0 24 24">${I[r[0]]}</svg></span><span><small></small><b></b><span></span></span><small></small>`;
    const [app, time] = n.querySelectorAll('small'); app.textContent = r[2]; time.textContent = r[3];
    n.querySelector('b').textContent = r[4]; n.querySelector('b + span').textContent = r[5];
    if (i === 3) n.onclick = countdown; return n;
  }));
}
function tick() { const d = new Date(); $('clock').textContent = `${d.getHours() % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; $('date').textContent = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }); }
tick(); setInterval(tick, 5000);

/* ---------- extras ---------- */
const make = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (text) e.textContent = text; return e; };
const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function tile(title, sub) { const b = make('button', 'tile'); b.append(make('b', '', title), make('span', '', sub)); return b; }
const enter = {
  more() {
    if ($('tiles').children.length) return;
    $('tiles').append(...[['when', 'Open when…', 'letters for every mood'], ['quiz', 'Us, a quiz', 'very serious questions'], ['catch', 'Catch my heart', 'a 20 second game'], ['match', 'Find the pairs', 'some faces look familiar'], ['jar', 'The love jar', 'little notes, one at a time'], ['coupons', 'Love coupons', 'claim them all year']].map(([id, t, s]) => { const b = tile(t, s); b.onclick = () => { b.classList.add('on'); show(id); }; return b; }));
  },
  when() {
    $('whenNote').hidden = true;
    $('whens').replaceChildren(...D.openWhen.map(([t, body]) => { const b = tile(t, 'tap to open'); b.onclick = () => { [...$('whens').children].forEach(c => c.classList.toggle('on', c === b)); $('whenH').textContent = `Open when ${t}`; $('whenT').textContent = body; $('whenNote').hidden = false; $('whenNote').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'nearest' }); $('whenNote').focus({ preventScroll: true }); }; return b; }));
  },
  quiz() { ask(0); }, match() { deal(); },
  jar() { $('slip').hidden = true; },
  coupons() { if ($('coups').children.length) return; $('coups').append(...D.coupons.map(([t, s], i) => { const b = tile(`Coupon ${i + 1}`, 'tap to reveal'); b.onclick = () => { b.classList.add('on'); b.children[0].textContent = t; b.children[1].textContent = s; }; return b; })); },
  ask() { tries = 0; $('no').textContent = 'No'; $('no').style.left = $('no').style.top = ''; }
};
function ask(i) {
  const last = i === D.quiz.length; $('qNext').hidden = !last; $('qReply').textContent = last ? '100% compatible. The test was rigged.' : ''; $('qOpts').replaceChildren();
  $('qNo').textContent = last ? 'Result' : `Question ${i + 1} of ${D.quiz.length}`; $('qText').textContent = last ? 'You passed. You were always going to.' : D.quiz[i][0]; $('qNext').textContent = last ? 'Play again' : 'Next →'; $('qNext').onclick = () => ask(last ? 0 : i + 1);
  if (last) return void fireworks(3);
  $('qOpts').append(...D.quiz[i][1].map((o, k) => { const b = make('button', 'opt', o); b.onclick = () => { [...$('qOpts').children].forEach(c => c.classList.toggle('on', c === b)); $('qReply').textContent = D.quiz[i][2][k]; $('qNext').hidden = false; }; return b; }));
}
let timers = [], score = 0;
function stopCatch() { timers.forEach(clearInterval); timers = []; all('.fall').forEach(e => e.remove()); $('cMsg').hidden = false; $('cText').textContent = 'Ready?'; $('cGo').textContent = 'Start'; }
$('cGo').onclick = () => {
  stopCatch(); let left = 20; score = 0; $('cScore').textContent = 0; $('cTime').textContent = left; $('cMsg').hidden = true;
  const drop = () => {
    const gold = Math.random() < .12, life = gold ? 1900 : 2300 + Math.random() * 1300, b = make('button', 'fall' + (calm ? ' still' : '')); b.innerHTML = gold ? ART.gold : ART.heart; b.setAttribute('aria-label', gold ? 'Gold heart' : 'Heart');
    b.style.left = Math.random() * ($('field').clientWidth - 52) + 'px'; b.style.setProperty('--d', life + 'ms'); if (calm) b.style.top = Math.random() * 300 + 'px';
    b.onpointerdown = b.onclick = () => { if (!b.isConnected) return; b.remove(); score += gold ? 5 : 1; $('cScore').textContent = score; }; $('field').append(b); setTimeout(() => b.remove(), life);
  };
  drop(); timers = [setInterval(drop, 430), setInterval(() => {
    $('cTime').textContent = --left; if (left) return;
    stopCatch(); $('cGo').textContent = 'Play again'; $('cText').textContent = score >= 25 ? `${score} hearts! You already had mine anyway.` : score >= 10 ? `${score} hearts. Mine makes ${score + 1}.` : `${score} hearts. It’s okay, mine isn’t going anywhere.`; if (score >= 10) fireworks(3);
  }, 1000)];
};
let round = 0;
function deal() {
  const me = ++round, faces = [0, 1, 2, 'dog', 'cat', 'kiss']; let open = [], found = 0, moves = 0; $('mText').textContent = 'six pairs, no pressure';
  $('cards').replaceChildren(...mix([...faces, ...faces]).map((f, n) => {
    const b = make('button', 'mc'), name = typeof f === 'number' ? D.captions[f] : f; let inner;
    if (typeof f === 'number') { inner = new Image(); inner.src = D.photos[f]; inner.alt = ''; } else { inner = make('span', 'art'); inner.innerHTML = ART[f]; }
    b.append(inner); b.setAttribute('aria-label', `Card ${n + 1}`);
    b.onclick = async () => {
      if (open.length > 1 || b.classList.contains('up')) return; b.classList.add('up'); b.setAttribute('aria-label', `Card ${n + 1}: ${name}`); open.push([b, f]); if (open.length < 2) return; moves++;
      const [x, y] = open; if (x[1] === y[1]) { x[0].classList.add('ok'); y[0].classList.add('ok'); open = []; if (++found === 6) { $('mText').textContent = `Done in ${moves} moves. We make a good pair too.`; fireworks(3); } else $('mText').textContent = `${found} of 6 found`; return; }
      await wait(800); if (me !== round) return; for (const [c] of open) { c.classList.remove('up'); c.setAttribute('aria-label', 'Hidden card'); } open = [];
    }; return b;
  }));
}
$('mAgain').onclick = deal;
let notes = [];
$('jarBtn').onclick = () => { if (!notes.length) notes = mix(D.jar); const s = $('slip'); s.hidden = false; s.textContent = notes.pop(); if (!calm) s.animate([{ opacity: 0, transform: 'translateY(-40px) scale(.7)' }, { opacity: 1, transform: 'rotate(-1.5deg)' }], { duration: 450, easing: 'ease-out' }); };
let tries = 0; const lines = ['Are you sure?', 'Think again', 'Really?', 'Wrong button', 'Last chance'];
$('no').onclick = () => { if (tries >= lines.length) return $('yes').click(); const f = $('run'), b = $('no'); b.textContent = lines[tries++]; if (tries === lines.length) b.textContent = 'Fine, yes'; b.style.left = Math.random() * (f.clientWidth - b.offsetWidth) + 'px'; b.style.top = 62 + Math.random() * (f.clientHeight - 62 - b.offsetHeight) + 'px'; if (tries === lines.length) tries++; };
$('yes').onclick = () => { $('run').hidden = $('askQ').hidden = true; $('done').hidden = false; fireworks(8); };

/* ---------- moving between screens ---------- */
function show(id) {
  all('section').forEach(s => s.hidden = s.id !== id); $('paper').dataset.on = id; $('paper').toggleAttribute('data-x', $(id).classList.contains('x')); stopCatch(); if (enter[id]) enter[id](); scrollTo(0, 0);
  $('song').hidden = id === 'edit' || !music.usesYouTube();
  if (id === 'welcome') fireworks(7); if (id === 'board') fireworks(3);
}
all('[data-go]').forEach(b => b.onclick = () => show(b.dataset.go));
$('again').onclick = () => { $('run').hidden = $('askQ').hidden = false; $('done').hidden = true; $('env').classList.remove('open'); show('lock'); };
let busy = false;
async function countdown() {
  if (busy) return; busy = true; music.start(); $('mute').hidden = false; $('count').hidden = false;
  for (const n of [3, 2, 1]) { const s = document.createElement('span'); s.textContent = n; $('count').replaceChildren(s); await wait(950); }
  $('count').hidden = true; show('envelope'); busy = false;
}
$('env').onclick = async () => { if (busy) return; busy = true; $('env').classList.add('open'); await wait(850); show('welcome'); busy = false; };

/* ---------- fireworks ---------- */
const cv = $('sky'), cx = cv.getContext('2d'); let bits = [], raf = 0;
async function fireworks(n) {
  if (calm) return; cv.width = innerWidth; cv.height = innerHeight;
  for (let k = 0; k < n; k++) {
    const x = innerWidth * (.15 + Math.random() * .7), y = innerHeight * (.15 + Math.random() * .5), c = ['#b83a5e', '#7c162e', '#e58aa5', '#cda434'][k % 4];
    for (let i = 0; i < 70; i++) { const a = Math.random() * 6.283, v = 1 + Math.random() * 4.5; bits.push({ x, y, c, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1 }); }
    if (!raf) raf = requestAnimationFrame(draw); await wait(380);
  }
}
function draw() {
  cx.clearRect(0, 0, cv.width, cv.height);
  bits = bits.filter(b => (b.l -= .011) > 0);
  for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vx *= .985; b.vy = b.vy * .985 + .03; cx.globalAlpha = b.l * .85; cx.fillStyle = b.c; cx.beginPath(); cx.arc(b.x, b.y, 2.6, 0, 7); cx.fill(); }
  cx.globalAlpha = 1; raf = bits.length ? requestAnimationFrame(draw) : 0;
}

/* ---------- music box: Auld Lang Syne (public domain), synthesised ---------- */
const music = (() => {
  const N = { C4: 60, D4: 62, F4: 65, G4: 67, A4: 69, C5: 72, D5: 74 }, beat = .62;
  const end = 'C5 1.5 A4 .5 A4 1 F4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 D4 .5 D4 1 C4 1 F4 3';
  const tune = ('C4 1 F4 1.5 F4 .5 F4 1 A4 1 G4 1.5 F4 .5 G4 1 A4 1 F4 1.5 F4 .5 A4 1 C5 1 D5 3 D5 1 ' + end + ' D5 1 C5 1.5 A4 .5 A4 1 F4 1 G4 1.5 F4 .5 G4 1 D5 1 C5 1.5 A4 .5 A4 1 C5 1 D5 3 D5 1 ' + end + ' ').trim().split(' ');
  const bass = [[41, 57, 60], [36, 55, 58], [41, 57, 60], [46, 58, 62], [41, 57, 60], [36, 55, 58], [46, 58, 62], [41, 57, 60]];
  let ac, out, tape, on = true, yt, ytReady = false, ytFailed = !D.youtube, started = false;
  const ping = (m, t, len, vol) => { for (const [k, g] of [[1, 1], [2, .3], [4, .1]]) { const o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = 440 * 2 ** ((m - 69) / 12) * k; v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(vol * g, t + .012); v.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(v).connect(out); o.start(t); o.stop(t + len); } };
  function loop() {
    const t0 = ac.currentTime + .15; let b = 0;
    for (let i = 0; i < tune.length; i += 2) { ping(N[tune[i]] + 12, t0 + b * beat, 1.9, .16); b += +tune[i + 1]; }
    for (let i = 0; i < 16; i++) bass[i % 8].forEach((m, k) => ping(m + 12, t0 + (1 + i * 4 + k) * beat, 1.8, .06));
    setTimeout(loop, (b + 2) * beat * 1000);
  }
  const usesYouTube = () => !D.song && !ytFailed;
  function box() { if (!on) return; if (ac) return ac.resume(); const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); out = ac.createGain(); out.gain.value = 2.6; const room = ac.createDelay(), echo = ac.createGain(), cap = ac.createDynamicsCompressor(); room.delayTime.value = .31; echo.gain.value = .28; cap.threshold.value = -12; cap.ratio.value = 8; out.connect(cap); out.connect(room); room.connect(echo); echo.connect(room); echo.connect(cap); cap.connect(ac.destination); ac.resume(); loop(); }
  // YouTube unavailable (offline, opened as a file, embedding blocked): fall back to the music box.
  function giveUp() { if (ytFailed) return; ytFailed = true; $('song').hidden = true; if (started && !D.song) box(); }
  const label = () => { $('mute').classList.toggle('off', !on); $('mute').setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on'); };
  if (D.youtube) {
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player('yt', { width: '100%', height: '100%', videoId: D.youtube, playerVars: { playsinline: 1, rel: 0, loop: 1, playlist: D.youtube }, events: {
        onReady: () => { ytReady = true; if (started && on && usesYouTube()) yt.playVideo(); },
        onStateChange: e => { if (e.data === 1) { $('songHint').textContent = 'our song'; if (ac) ac.suspend(); on = true; label(); } },
        onError: giveUp } });
    };
    const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = giveUp; document.head.append(s);
  }
  $('mute').onclick = () => { on = !on; if (usesYouTube()) { if (ytReady) on ? yt.playVideo() : yt.pauseVideo(); } else if (tape) on ? tape.play() : tape.pause(); else if (ac) on ? ac.resume() : ac.suspend(); else box(); label(); };
  return { usesYouTube, start() {
    started = true; if (!on) return;
    if (D.song) { if (ac) ac.suspend(); if (ytReady) yt.pauseVideo(); if (!tape || tape.src !== D.song) { if (tape) tape.pause(); tape = new Audio(D.song); tape.loop = true; } tape.play().catch(e => console.error('Song could not play', e)); return; }
    if (!usesYouTube()) return box();
    if (ytReady) yt.playVideo();
    // Some phones refuse to start sound for an embedded player; she then taps play once herself.
    setTimeout(() => { if (on && usesYouTube() && !(ytReady && [1, 3].includes(yt.getPlayerState()))) $('songHint').textContent = 'tap play for our song'; }, 6000);
  } };
})();

/* ---------- certificate ---------- */
function save(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); }
async function certificate() {
  const W = 1300, H = 1768, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W; c.height = H;
  const P = '"Playfair Display"', S = '"Dancing Script"', X = 'Inter';
  await Promise.all([`700 24px ${P}`, `italic 700 24px ${P}`, `600 24px ${S}`, `500 24px ${X}`, `700 24px ${X}`].map(f => document.fonts.load(f)));
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(ART.cat); await img.decode();
  const text = (s, x, y, font, col, al = 'center', max = 1010) => { g.font = font; g.fillStyle = col; g.textAlign = al; g.fillText(s, x, y, max); };
  const wrap = (s, x, y, font, col, max, lh) => { g.font = font; let l = ''; for (const w of s.split(' ')) { if (l && g.measureText(l + ' ' + w).width > max) { text(l, x, y, font, col, 'left', max); y += lh; l = w; } else l = l ? l + ' ' + w : w; } text(l, x, y, font, col, 'left', max); return y + lh; };
  const line = (x1, x2, y, col) => { g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(x1, y); g.lineTo(x2, y); g.stroke(); };
  g.fillStyle = '#fff9ef'; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#8c1f3a'; g.lineWidth = 13; g.strokeRect(39, 39, W - 78, H - 78); g.strokeStyle = '#cda434'; g.lineWidth = 2.5; g.strokeRect(62, 62, W - 124, H - 124);
  for (const [x, y, sx, sy] of [[82, 82, 1, 1], [W - 82, 82, -1, 1], [82, H - 82, 1, -1], [W - 82, H - 82, -1, -1]]) { g.save(); g.translate(x, y); g.scale(sx, sy); g.strokeStyle = '#b9a9a2'; g.beginPath(); g.moveTo(0, 54); g.quadraticCurveTo(16, 0, 74, 0); g.moveTo(14, 66); g.quadraticCurveTo(30, 18, 76, 16); g.stroke(); g.beginPath(); g.arc(27, 27, 6, 0, 7); g.stroke(); g.restore(); }
  for (const [x, col] of [[626, '#b83a5e'], [674, '#cda434']]) { g.save(); g.translate(x, 172); g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 24); g.bezierCurveTo(-46, -12, -24, -40, 0, -12); g.bezierCurveTo(24, -40, 46, -12, 0, 24); g.stroke(); g.restore(); }
  const ink = '#4d2430';
  text('EXHIBIT LOVE', 650, 232, `700 17px ${X}`, '#b9708a'); text(`Certificate of Renewal for ${D.newYear}`, 650, 290, `italic 700 48px ${P}`, '#3b0d18');
  text('Awarded With Full Honors, No Objections Raised', 650, 374, `500 20px ${X}`, '#b83a5e'); line(507, 793, 398, '#8c1f3a');
  text('This is to certify that, before this document and the group chat,', 650, 447, `500 20px ${X}`, ink); text(D.to, 650, 534, `600 74px ${S}`, '#b83a5e');
  text(`has been unanimously renewed for ${D.newYear}. No vacancy, no replacement, no competition.`, 650, 582, `500 22px ${X}`, ink);
  let y = 690; const say = a => a.map(s => /[.!?]$/.test(s) ? s : s + '.').join(' ');
  for (const [h, b] of [['Article I — Duties', say(D.agreement.slice(0, 2))], ['Article II — Perks', say(D.agreement.slice(2))], ['Article III — Term', D.promise]]) { text(h, 143, y, `700 23px ${P}`, '#8c1f3a', 'left'); y = wrap(b, 143, y + 34, `500 20px ${X}`, ink, 1010, 28) + 24; }
  g.drawImage(img, 520, 1010, 260, 260);
  g.beginPath(); g.arc(650, 1400, 90, 0, 7); g.fillStyle = '#f3da8b'; g.fill(); g.strokeStyle = '#cda434'; g.lineWidth = 5; g.stroke(); text('100% APPROVED', 650, 1395, `700 16px ${X}`, '#3b0d18'); text('NO RETURNS', 650, 1419, `700 16px ${X}`, '#3b0d18');
  g.save(); g.translate(205, 1510); g.rotate(-.16); g.setLineDash([6, 5]); g.strokeStyle = '#b83a5e'; g.lineWidth = 3; g.strokeRect(-95, -46, 190, 92); text('STAMP OF', 0, -15, `700 17px ${X}`, '#b83a5e'); text('APPROVAL', 0, 8, `700 17px ${X}`, '#b83a5e'); text('best of the best', 0, 31, `500 14px ${X}`, '#b9708a'); g.restore();
  text(D.from, 1012, 1525, `600 42px ${S}`, '#8c1f3a', 'center', 270); line(870, 1154, 1543, '#8a6a6c'); text('by order of', 870, 1570, `500 16px ${X}`, '#b9708a', 'left');
  text(`Executed on ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`, 175, 1640, `500 17px ${X}`, '#b9708a', 'left');
  text('Terms and conditions apply. None of them are enforceable in any court. All of them are true.', 650, 1690, `400 14px ${X}`, '#c08a99');
  const jpg = new Uint8Array(await (await new Promise(r => c.toBlob(r, 'image/jpeg', .93))).arrayBuffer());
  // A one-page PDF wrapping the JPEG; small enough that no library is needed.
  const parts = [], off = []; let len = 0; const put = p => { if (typeof p === 'string') p = new TextEncoder().encode(p); parts.push(p); len += p.length; };
  const obj = (n, s) => { off[n] = len; put(`${n} 0 obj\n${s}`); }, pw = 595, ph = Math.round(pw * H / W), draws = `q ${pw} 0 0 ${ph} 0 0 cm /I Do Q`;
  put('%PDF-1.4\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>\nendobj\n'); obj(2, '<</Type/Pages/Kids[3 0 R]/Count 1>>\nendobj\n');
  obj(3, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pw} ${ph}]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>\nendobj\n`);
  obj(4, `<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>stream\n`); put(jpg); put('\nendstream\nendobj\n');
  obj(5, `<</Length ${draws.length}>>stream\n${draws}\nendstream\nendobj\n`); const xref = len;
  put(`xref\n0 6\n0000000000 65535 f \n${off.slice(1).map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`);
  save(new Blob(parts, { type: 'application/pdf' }), `certificate-${D.newYear}.pdf`);
}
$('cert').onclick = async () => { const b = $('cert'); b.disabled = true; try { await certificate(); } catch (e) { console.error(e); alert('Could not make the certificate in this browser. Try Chrome or Safari.'); } b.disabled = false; };

/* ---------- editor: open the page with #edit ---------- */
function editor() {
  $('fTo').value = D.to; $('fFrom').value = D.from; $('fLetter').value = D.letter;
  $('picks').replaceChildren(...D.photos.map((p, i) => {
    const l = document.createElement('label'), f = document.createElement('input'); l.style.backgroundImage = `url(${p})`; f.type = 'file'; f.accept = 'image/*'; f.setAttribute('aria-label', `Photo ${i + 1}`); l.append(f);
    f.onchange = async () => {
      if (!f.files[0]) return; const im = new Image(), u = URL.createObjectURL(f.files[0]); im.src = u;
      try { await im.decode(); } catch { alert('That photo could not be read. Try a JPG or PNG.'); return; }
      const k = Math.min(1, 1100 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = im.naturalWidth * k; c.height = im.naturalHeight * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
      D.photos[i] = c.toDataURL('image/jpeg', .84); l.style.backgroundImage = `url(${D.photos[i]})`;
    }; return l;
  }));
  $('fSong').onchange = () => { const f = $('fSong').files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { D.song = r.result; }; r.readAsDataURL(f); };
  const read = () => { D.to = $('fTo').value.trim() || D.to; D.from = $('fFrom').value.trim() || D.from; D.letter = $('fLetter').value.trim() || D.letter; fill(); };
  $('preview').onclick = () => { read(); $('env').classList.remove('open'); show('lock'); };
  $('saveFile').onclick = () => { read(); const json = JSON.stringify(D).replace(/</g, '\\u003c'); save(new Blob([pristine.replace(/(<script type="application\/json" id="data">)[^<]*/, (_, a) => a + json) + '</body></html>'], { type: 'text/html' }), 'for-you.html'); };
}
fill(); editor();
const route = () => show(location.hash === '#edit' ? 'edit' : 'lock'); addEventListener('hashchange', route); route();
})();
