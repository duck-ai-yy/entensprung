'use strict';
{
const P = window.PACK, ART = P.ARTICLES, COL = P.COLORS, N = ART.length;
const $ = id => document.getElementById(id);
const RUN = 12, HEARTS = 3, SECONDS = 8;
const TXT = {
  zh: {sub:'选对冠词，送小鸭回家', go:'开始', next:'继续', again:'再来一局', menu:'返回', weak:'错词', slow:'不限时', fast:SECONDS+' 秒', won:'到家了！', lost:'掉水太多次了', stat:(a,b)=>`第一次就答对 ${a} / ${b}`, tap:'点单词听发音', perfect:'全对，没有错词', combo:'连对', late:'时间到'},
  en: {sub:'Pick the right article, get the duck home', go:'Start', next:'Continue', again:'Play again', menu:'Menu', weak:'Missed', slow:'No timer', fast:SECONDS+' sec', won:'Home safe!', lost:'Too many splashes', stat:(a,b)=>`Right first time: ${a} / ${b}`, tap:'Tap a word to hear it', perfect:'No mistakes', combo:'in a row', late:'Out of time'}
};

// ---- saved settings (the game still works if storage is blocked)
const KEY = 'entensprung1';
let save = {lang:'zh', level:'A1', timed:false, sound:true, weak:{}};
try { const old = JSON.parse(localStorage.getItem(KEY)); if (old) save = {...save, ...old}; } catch {}
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
const t = () => TXT[save.lang];

// ---- words
const ALL = [];
for (const [level, text] of Object.entries(P.WORDS))
  for (const line of text.trim().split('\n')) {
    const [a, noun, en, zh, note] = line.trim().split('|');
    ALL.push({a: ART.indexOf(a), noun, en, zh, note, level, id: a + ' ' + noun});
  }
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const weakWords = () => ALL.filter(w => save.weak[w.id]);
function pick() {
  if (save.level === 'weak') return shuffle(weakWords()).slice(0, RUN);
  const pool = shuffle(ALL.filter(w => w.level === save.level));
  const weak = pool.filter(w => save.weak[w.id]).slice(0, 4);     // old mistakes come back first
  return shuffle([...weak, ...pool.filter(w => !weak.includes(w)).slice(0, RUN - weak.length)]);
}
function hint(w) {
  const k = save.lang === 'zh' ? 1 : 0;
  if (w.note) return P.NOTES[w.note][k];
  const r = P.RULES.find(r => w.noun.endsWith(r[0]) && r[1] === ART[w.a]);
  return r ? (r[2] ? '-' + r[0] + ': ' + r[2 + k] : `-${r[0]} → ${r[1]}`) : '';
}

// ---- sound
let ac;
function tone(f, d, type = 'sine', v = .12, to = f, at = 0) {
  if (!save.sound) return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(to, s + d);
    g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.001, s + d);
    o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d);
  } catch {}
}
function speak(w) {
  if (!save.sound || !window.speechSynthesis) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(ART[w.a] + ' ' + w.noun);
    u.lang = P.SPEECH; u.rate = .9;
    const v = speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').startsWith(P.SPEECH.slice(0, 2)));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch {}
}

// ---- game state
// phase: menu | ask | jump | advance | wet | end
const G = {phase:'menu', queue:[], hearts:HEARTS, combo:0, total:0, first:0, missed:new Map(), seen:new Set(), lane:0, t:0, left:0, sink:0, x:0};
const bits = [], rings = [];
function begin() {
  const words = pick();
  if (!words.length) { save.level = 'A1'; menu(); return; }
  Object.assign(G, {queue:words, hearts:HEARTS, combo:0, total:words.length, first:0, missed:new Map(), seen:new Set(), x:0});
  show('play'); ask();
}
function ask() {
  const w = G.queue[0];
  G.phase = 'ask'; G.left = SECONDS; G.sink = 0; G.x = 0;
  $('noun').textContent = w.noun; $('noun').style.color = '';
  $('gloss').textContent = w[save.lang];
  $('hint').hidden = true; $('time').hidden = !save.timed;
  $('btns').hidden = false; $('next').hidden = true; bar();
}
function bar() {
  $('hearts').textContent = '♥'.repeat(G.hearts) + '♡'.repeat(HEARTS - G.hearts);
  $('hearts').setAttribute('aria-label', G.hearts + ' / ' + HEARTS);
  $('fill').style.width = 100 * (1 - G.queue.length / G.total) + '%';
  $('combo').textContent = G.combo > 1 ? G.combo + ' ' + t().combo : '';
}
function choose(i) {                       // i = -1 when the time runs out
  if (G.phase !== 'ask') return;
  G.lane = i; G.t = 0;
  if (i < 0) { splash(); return; }
  G.phase = 'jump'; tone(330, .18, 'triangle', .12, 620);
}
function reveal(w, late) {
  $('noun').textContent = ART[w.a] + ' ' + w.noun;
  $('noun').style.color = ['#1557bd', '#c02339', '#137a45'][w.a] || '';
  const h = [late ? t().late : '', hint(w)].filter(Boolean).join(' · ');
  $('hint').textContent = h; $('hint').hidden = !h; $('time').hidden = true;
  speak(w);
}
function land() {
  const w = G.queue[0];
  if (G.lane !== w.a) { splash(); return; }
  if (!G.seen.has(w.id)) {
    G.first++;
    if (save.weak[w.id] && --save.weak[w.id] <= 0) delete save.weak[w.id];
    store();
  }
  G.seen.add(w.id); G.queue.shift(); G.combo++;
  tone(660, .12); tone(880, .2, 'sine', .12, 880, .09);
  const p = at(lane(G.lane), Z0 + D);
  for (let i = 0; i < 14; i++) bits.push({x:p.x, y:p.y, vx:(Math.random() - .5) * 260, vy:-80 - Math.random() * 220, t:0, c:COL[w.a]});
  rings.push({x:p.x, y:p.y, t:0});
  reveal(w); bar(); G.phase = 'advance'; G.t = 0;
}
function splash() {
  const w = G.queue.shift();
  G.seen.add(w.id); G.hearts--; G.combo = 0;
  G.missed.set(w.id, w); save.weak[w.id] = Math.min(3, (save.weak[w.id] || 0) + 1); store();
  G.queue.splice(Math.min(3, G.queue.length), 0, w);               // ask again soon
  const p = G.lane < 0 ? at(0, Z0) : at(lane(G.lane), Z0 + D);
  for (let i = 0; i < 26; i++) bits.push({x:p.x, y:p.y, vx:(Math.random() - .5) * 360, vy:-120 - Math.random() * 330, t:0, c:'#c9f1f5'});
  for (let i = 0; i < 3; i++) rings.push({x:p.x, y:p.y, t:-i * .15});
  tone(420, .35, 'sawtooth', .07, 90); tone(160, .4, 'triangle', .14, 50, .08);
  try { navigator.vibrate?.(80); } catch {}
  G.answer = w; reveal(w, G.lane < 0); bar();
  G.phase = 'wet'; G.t = 0; $('btns').hidden = true; $('next').hidden = false;
}
function resume() {                        // after a mistake: climb onto the right pad
  if (G.phase !== 'wet' || G.t < .5) return;
  if (G.hearts <= 0) { finish(false); return; }
  G.lane = G.answer.a; G.phase = 'advance'; G.t = 0;
  $('next').hidden = true; $('btns').hidden = false;
}
function finish(won) {
  G.phase = 'end'; show('end');
  $('score').textContent = won ? t().won : t().lost;
  $('endsub').textContent = t().stat(G.first, G.total) + ' · ' + (G.missed.size ? t().tap : t().perfect);
  $('missed').replaceChildren(...[...G.missed.values()].map(w => {
    const b = document.createElement('button'), a = document.createElement('span'), s = document.createElement('small');
    a.textContent = ART[w.a] + ' ' + w.noun; a.style.color = ['#9cc4ff', '#ffa3ac', '#84e3b2'][w.a] || '';
    s.textContent = [w[save.lang], hint(w)].filter(Boolean).join(' · ');
    b.append(a, s); b.onclick = () => speak(w); return b;
  }));
  if (won) [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, 'triangle', .12, f, i * .12));
}

// ---- screens
function show(name) { for (const s of ['start', 'play', 'end']) { $(s).hidden = s !== name; } }
function chips(box, items) {
  box.replaceChildren(...items.map(([label, on, fn, off]) => {
    const b = document.createElement('button');
    b.textContent = label; b.setAttribute('aria-pressed', on); b.disabled = !!off; b.onclick = fn; return b;
  }));
}
function menu() {
  G.phase = 'menu'; G.x = 0; show('start');
  document.documentElement.lang = save.lang;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t()[e.dataset.t];
  $('lang').textContent = save.lang === 'zh' ? 'EN' : '中文';
  $('snd').textContent = save.sound ? '♪ on' : '♪ off';
  const n = weakWords().length;
  if (!n && save.level === 'weak') save.level = 'A1';
  const set = o => () => { Object.assign(save, o); store(); menu(); };
  chips($('levels'), [...Object.keys(P.WORDS).map(l => [l, save.level === l, set({level:l})]), [`${t().weak} ${n}`, save.level === 'weak', set({level:'weak'}), !n]]);
  chips($('pace'), [[t().slow, !save.timed, set({timed:false})], [t().fast, save.timed, set({timed:true})]]);
}
$('lang').onclick = () => { save.lang = save.lang === 'zh' ? 'en' : 'zh'; store(); menu(); };
$('snd').onclick = () => { save.sound = !save.sound; store(); menu(); };
$('go').onclick = $('again').onclick = begin;
$('menu').onclick = $('quit').onclick = menu;
$('next').onclick = resume;
$('btns').replaceChildren(...ART.map((a, i) => {
  const b = document.createElement('button'); b.textContent = a; b.style.background = COL[i]; b.onclick = () => choose(i); return b;
}));
$('c').onclick = e => {
  if (G.phase === 'wet') resume();
  else if (G.phase === 'ask' && e.clientY > H * HOR) choose(Math.max(0, Math.min(N - 1, Math.round((e.clientX - W / 2) / (SX / (Z0 + D)) + (N - 1) / 2))));
};
addEventListener('keydown', e => {
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  const i = {'1':0, '2':1, '3':2, arrowleft:0, arrowup:1, arrowdown:1, arrowright:N - 1, a:0, s:1, d:N - 1}[k];
  if (G.phase === 'ask' && i < N) { e.preventDefault(); choose(i); }
  else if ((k === 'enter' || k === ' ') && G.phase === 'wet') { e.preventDefault(); resume(); }
  else if (k === 'enter' && e.target.tagName !== 'BUTTON' && (G.phase === 'menu' || G.phase === 'end')) begin();
  else if (k === 'escape' && G.phase !== 'menu') menu();
});

// ---- drawing: a pond in simple perspective
const c = $('c'), g = c.getContext('2d');
const Z0 = 3.2, D = 2.2, HOR = .37;
let W = 0, H = 0, SX = 0, SY = 0, bg;
const lane = i => i - (N - 1) / 2;
const at = (x, z) => ({x: W / 2 + x * SX / z, y: H * HOR + SY / z});
const ell = (x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, 7); };
function size() {
  const r = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; c.width = W * r; c.height = H * r; g.setTransform(r, 0, 0, r, 0, 0);
  SX = Math.min(W * .9 / N, 250) * (Z0 + D); SY = H * .36 * Z0;
  // the still background is painted once
  bg = document.createElement('canvas'); bg.width = c.width; bg.height = c.height;
  const b = bg.getContext('2d'), h = H * HOR; b.scale(r, r);
  let q = b.createLinearGradient(0, 0, 0, h);
  q.addColorStop(0, '#1b3a63'); q.addColorStop(.55, '#a8597b'); q.addColorStop(1, '#ffb36b');
  b.fillStyle = q; b.fillRect(0, 0, W, h + 1);
  q = b.createLinearGradient(0, h, 0, H);
  q.addColorStop(0, '#e59a72'); q.addColorStop(.1, '#7d6380'); q.addColorStop(.35, '#245a70'); q.addColorStop(1, '#0c3144');
  b.fillStyle = q; b.fillRect(0, h, W, H - h);
  const sun = Math.min(W, H) * .085;
  b.fillStyle = '#ffe3a1'; b.beginPath(); b.arc(W * .7, h - sun * .55, sun, 0, 7); b.fill();
  const ridge = (base, amp, col, seed) => {
    b.fillStyle = col; b.beginPath(); b.moveTo(0, h);
    for (let i = 0; i <= 24; i++) b.lineTo(W * i / 24, h - base - amp * Math.abs(Math.sin(i * 1.7 + seed) + .5 * Math.sin(i * 3.1 + seed)));
    b.lineTo(W, h); b.fill();
  };
  ridge(H * .03, H * .055, '#7a5480', 1); ridge(H * .008, H * .03, '#41476b', 4);
  b.fillStyle = '#ffe3a1';
  for (let i = 0; i < 9; i++) { b.globalAlpha = .55 - i * .05; const w = sun * (1.7 - i * .1); b.fillRect(W * .7 - w / 2 + Math.sin(i * 2) * 7, h + 4 + i * i * 1.6, w, 2 + i * .3); }
  b.globalAlpha = 1;
  b.lineCap = 'round';                     // reeds at both edges
  for (let i = 0; i < 26; i++) {
    const left = i % 2, x = left ? (i * 13 % 60) * W / 900 : W - (i * 17 % 60) * W / 900, y = H * (.56 + (i * 7 % 20) / 60), l = H * (.12 + (i * 5 % 9) / 90), lean = (left ? 1 : -1) * (4 + i % 7);
    b.strokeStyle = i % 3 ? '#0f3b3f' : '#1a5450'; b.lineWidth = 3;
    b.beginPath(); b.moveTo(x, y); b.quadraticCurveTo(x, y - l / 2, x + lean, y - l); b.stroke();
    if (i % 3 === 0) { b.strokeStyle = '#6b3f2b'; b.lineWidth = 8; b.beginPath(); b.moveTo(x + lean, y - l); b.lineTo(x + lean * .8, y - l + 20); b.stroke(); }
  }
}
function pad(x, z, col, label, alpha, sink = 0) {
  if (z < 1.2) return;
  const p = at(x, z), rx = .44 * SX / z, ry = Math.min(rx * .5, (at(0, z - .62).y - at(0, z + .62).y) / 2);
  const y = p.y + sink * ry * 1.4 + Math.sin(now * 1.6 + x * 2 + z) * ry * .05;
  g.globalAlpha = alpha * (1 - sink);
  g.fillStyle = '#06202d'; ell(p.x, y + ry * .2, rx, ry); g.fill();
  g.fillStyle = col; g.beginPath(); g.moveTo(p.x, y); g.ellipse(p.x, y, rx, ry, 0, -1.35, 4.55); g.closePath(); g.fill();
  g.strokeStyle = '#ffffff55'; g.lineWidth = Math.max(1, rx * .025);
  for (let i = 0; i < 7; i++) { const a = i * .9 - .9; g.beginPath(); g.moveTo(p.x, y); g.lineTo(p.x + Math.cos(a) * rx * .85, y + Math.sin(a) * ry * .85); g.stroke(); }
  if (label) {
    g.font = `800 ${Math.min(rx * .56, ry * 1.25)}px ui-rounded,"SF Pro Rounded",Nunito,system-ui,sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.strokeStyle = '#0b1f30'; g.lineWidth = rx * .09; g.strokeText(label, p.x, y); g.fillStyle = '#fff'; g.fillText(label, p.x, y);
  }
  g.globalAlpha = 1;
}
function house(z) {
  const p = at(0, z), s = SX / z * .9;
  g.fillStyle = '#06202d'; ell(p.x, p.y, s * 1.05, s * .2); g.fill();
  g.fillStyle = '#5d7d45'; ell(p.x, p.y - s * .05, s, s * .18); g.fill();
  g.fillStyle = '#c98749'; g.fillRect(p.x - s * .5, p.y - s * .8, s, s * .75);
  g.fillStyle = '#a9693a'; for (let i = 1; i < 4; i++) g.fillRect(p.x - s * .5, p.y - s * (.8 - i * .19), s, s * .02);
  g.fillStyle = '#8f3b3f'; g.beginPath(); g.moveTo(p.x - s * .68, p.y - s * .76); g.lineTo(p.x, p.y - s * 1.3); g.lineTo(p.x + s * .68, p.y - s * .76); g.fill();
  g.fillStyle = '#ffd884'; g.beginPath(); g.arc(p.x, p.y - s * .36, s * .22, Math.PI, 0); g.lineTo(p.x + s * .22, p.y - s * .05); g.lineTo(p.x - s * .22, p.y - s * .05); g.fill();
}
function duck(x, y, s, face, flap, stretch = 1) {      // seen from behind
  g.save(); g.translate(x, y); g.scale(1 / Math.sqrt(stretch), stretch);
  g.fillStyle = '#ef8a24'; ell(-s * .2, -s * .02, s * .15, s * .06); g.fill(); ell(s * .2, -s * .02, s * .15, s * .06); g.fill();
  g.fillStyle = '#f5b92e'; ell(0, -s * .4, s * .52, s * .4); g.fill();
  g.fillStyle = '#ffd34f'; ell(0, -s * .45, s * .46, s * .35); g.fill();
  g.fillStyle = '#eda51f';
  ell(-s * (.46 + flap * .16), -s * (.44 + flap * .16), s * .15, s * .29, .25 + flap); g.fill();
  ell(s * (.46 + flap * .16), -s * (.44 + flap * .16), s * .15, s * .29, -.25 - flap); g.fill();
  g.beginPath(); g.moveTo(-s * .15, -s * .24); g.quadraticCurveTo(0, -s * .62, s * .15, -s * .24); g.quadraticCurveTo(0, -s * .1, -s * .15, -s * .24); g.fill();
  const f = face || .35;
  g.fillStyle = '#f0782a'; ell(f * s * .36, -s * .92, s * .2, s * .075, f * .15); g.fill();
  g.fillStyle = '#ffd94f'; ell(0, -s * .98, s * .31, s * .29); g.fill();
  g.strokeStyle = '#f5b92e'; g.lineWidth = s * .05; g.lineCap = 'round';
  for (const a of [-.12, 0, .12]) { g.beginPath(); g.moveTo(a * s * .4, -s * 1.24); g.quadraticCurveTo(a * s, -s * 1.36, a * s * 1.6, -s * 1.38); g.stroke(); }
  g.fillStyle = '#17293a'; ell(f * s * .25, -s * 1.02, s * .032, s * .045); g.fill();
  g.strokeStyle = '#d6394a'; g.lineWidth = s * .11; g.beginPath(); g.ellipse(0, -s * .76, s * .27, s * .08, 0, 0, Math.PI); g.stroke();
  g.restore();
}
let now = 0, last = 0;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
function frame(ms) {
  const dt = Math.min(.05, (ms - last) / 1000 || 0); last = ms; if (!calm.matches) now += dt; G.t += dt;
  if (G.phase === 'ask' && save.timed) { G.left -= dt; $('time').style.transform = `scaleX(${Math.max(0, G.left / SECONDS)})`; if (G.left <= 0) choose(-1); }
  if (G.phase === 'jump' && G.t >= .42) land();
  if (G.phase === 'advance' && G.t >= .95) { if (G.queue.length) ask(); else finish(true); }

  g.drawImage(bg, 0, 0, W, H);
  g.strokeStyle = '#ffffff1c'; g.lineWidth = 2;        // water glints
  for (let i = 0; i < 26; i++) { const z = 2.4 + (i * 1.37 % 14), p = at(Math.sin(i * 5.3) * z * .55, z), w = 60 / z; g.beginPath(); g.moveTo(p.x - w + Math.sin(now + i) * 6, p.y); g.lineTo(p.x + w, p.y); g.stroke(); }

  const adv = G.phase === 'advance', ph = G.phase;
  const k = adv ? Math.min(1, Math.max(0, (G.t - .35) / .6)) : 0, e = k * k * (3 - 2 * k);
  const playing = ph !== 'menu' && ph !== 'end';
  const q = playing ? G.queue.length : 5;
  // rows still to cross; while advancing, the crossed row has index 1
  const rows = adv ? q + 1 : q;
  const hz = Z0 + (rows + 1 - e) * D; if (rows < 7) house(hz);
  for (let i = Math.min(rows, 6); i >= 1; i--) {
    const z = Z0 + (i - e) * D, near = i === 1 || (adv && i === 2);
    for (let j = 0; j < N; j++) {
      if (adv && i === 1) { if (j === G.lane) pad(lane(j) * (1 - e), z, COL[j], ART[j], 1); else pad(lane(j), z, COL[j], ART[j], 1 - Math.min(1, k * 2)); continue; }
      let sink = 0, a = Math.max(.35, 1 - (i - 1) * .14);
      if (ph === 'wet' && i === 1) { if (j === G.lane) sink = Math.min(1, G.t * 2.5); else if (j !== G.answer.a) a = .35; }
      pad(lane(j), z, COL[j], near && playing ? ART[j] : '', a, sink);
    }
  }
  const late = ph === 'wet' && G.lane < 0;
  pad(0, Z0 - e * D, '#5f9b58', '', 1 - e, late ? Math.min(1, G.t * 2.5) : 0);

  for (const r of rings) { r.t += dt; if (r.t > 0) { g.strokeStyle = `rgba(255,255,255,${Math.max(0, .6 - r.t * .6)})`; g.lineWidth = 2.5; ell(r.x, r.y, 20 + r.t * 110, 6 + r.t * 32); g.stroke(); } }
  // the duck
  const unit = Math.min(W * .2, H * .125, 120);
  let x = 0, z = Z0, up = 0, flap = 0, st = 1 + Math.sin(now * 3) * .02, face = 0, vis = true;
  if (ph === 'jump') { const p = Math.min(1, G.t / .42); x = lane(G.lane) * p; z = Z0 + D * p; up = Math.sin(p * Math.PI) * H * .13; flap = .5 + .5 * Math.sin(G.t * 40); st = 1.06; face = lane(G.lane); }
  else if (adv) { x = lane(G.lane) * (1 - e); z = Z0 + D * (1 - e); st = 1 - .18 * Math.max(0, 1 - G.t * 6); }
  else if (ph === 'wet') { vis = false; const o = G.lane < 0 ? at(0, Z0) : at(lane(G.lane), Z0 + D), s = unit * (G.lane < 0 ? 1 : Z0 / (Z0 + D));
    const d = Math.min(1, G.t * 3), b = G.t > .5 ? Math.sin((G.t - .5) * 4) * .05 : 0;   // dunked, then bobs up
    g.save(); g.beginPath(); g.rect(0, 0, W, o.y + 2); g.clip(); duck(o.x, o.y + s * (G.t < .5 ? d * 1.5 : 1.5 - Math.min(1, (G.t - .5) * 4) * .95 + b), s, -.6, 0); g.restore();
    g.strokeStyle = '#ffffff88'; g.lineWidth = 2; ell(o.x, o.y, s * .6, s * .14); g.stroke(); }
  if (ph === 'end') vis = false;
  if (vis) {
    const p = at(x, z), s = unit * Z0 / z;
    g.fillStyle = '#06202d55'; ell(p.x, p.y, s * .5, s * .13); g.fill();
    duck(p.x, p.y - up, s, face, flap, st);
  }
  for (const b of bits) { b.t += dt; b.vy += 700 * dt; b.x += b.vx * dt; b.y += b.vy * dt; g.globalAlpha = Math.max(0, 1 - b.t); g.fillStyle = b.c; ell(b.x, b.y, 4, 5); g.fill(); }
  g.globalAlpha = 1;
  for (const a of [bits, rings]) for (let i = a.length; i--;) if (a[i].t > 1) a.splice(i, 1);
  requestAnimationFrame(frame);
}
addEventListener('resize', size); size(); menu(); requestAnimationFrame(frame);
window.__game = {G, choose, save};         // handy for tests
if (location.protocol === 'https:' && document.querySelector('link[rel=manifest]') && navigator.serviceWorker) navigator.serviceWorker.register('sw.js').catch(() => {});
}
