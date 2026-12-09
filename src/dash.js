// 3DS HOME-style dashboard. Content lives in index.html (#plain); this turns it into categories, a row of icon cards, and a detail sheet.
import { renderIcons } from './models.js';

const $ = (s, r = document) => r.querySelector(s);
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

/* ---------- content (read from #plain) ---------- */
const els = [...document.querySelectorAll('#s-works .proj'), $('#s-about'), $('#s-contact')];
const items = els.map((el, i) => ({
  i, el, model: el.dataset.model, title: el.dataset.name || el.querySelector('h3').textContent, short: el.dataset.short, color: el.dataset.color || '#cfe1a8', cat: el.dataset.cat || 'me',
  meta: el.dataset.meta || el.querySelector('.meta')?.textContent || '', blurb: el.dataset.blurb || '', link: el.querySelector('.links a.btn')?.href || '',
}));
const byId = id => items.find(c => c.el.id === id);
let fid = 100;
const folder = (title, kids, color, noun = 'projects') => ({ folder: true, i: fid++, title, short: title, color, kids, meta: `${kids.length} ${noun}`, blurb: kids.map(k => k.short).join(' · ') });
const top = [byId('s-about'), folder('Experience', items.filter(c => c.cat === 'work'), '#E6AFC2', 'roles'), ...items.filter(c => c.cat === 'featured'),
  folder('Hackathons', items.filter(c => c.cat === 'hacks'), '#E6AFC2'), folder('Tools', items.filter(c => c.cat === 'tools'), '#CFE1A8'), byId('s-contact')];

/* ---------- audio (short UI sounds, unlocked by the first click or key) ---------- */
let actx = null, muted = localStorage.getItem('mute') === '1';
function audio() {
  if (!actx) { actx = new (window.AudioContext || window.webkitAudioContext)();  }
  if (actx.state === 'suspended') actx.resume(); return actx;
}
/* 3DS HOME-style sounds: tiny soft blips and a gentle marimba-like boot jingle */
function blip(f0, f1, at, dur, vol, type = 'triangle') {
  const c = audio(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.8);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.03);
}
function mallet(f, at, dur = 0.6, vol = 0.09) { blip(f, f * 0.998, at, dur, vol, 'sine'); blip(f * 4, f * 4, at, dur * 0.12, vol * 0.4, 'sine'); }
const sfx = {
  boot() { [659, 784, 988, 1319].forEach((f, k) => mallet(f, k * 0.12, 0.7)); },
  tick() { blip(1000, 1000, 0, 0.03, 0.05, 'square'); },
  snap() { blip(1250, 950, 0, 0.06, 0.07); },
  select() { blip(700, 1050, 0, 0.09, 0.09); blip(1050, 1400, 0.08, 0.12, 0.08); mallet(1568, 0.17, 0.5, 0.05); },
  back() { blip(900, 560, 0, 0.12, 0.08); },
};
/* ambient background music: a quiet looping marimba phrase, like the HOME menu's track */
const chords = [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 220, 261.6, 329.6], [196, 246.9, 293.7, 392]], BAR = 3.2;
let musicTimer = null, bar = 0;
function playBar() {
  const ch = chords[bar++ % 4], s = BAR / 8;
  [0, 1, 2, 3, 2, 3, 1, 2].forEach((n, k) => mallet(ch[n] * 2, k * s, 0.9, 0.022));
  blip(ch[0] / 2, ch[0] / 2, 0, 1.6, 0.05, 'sine'); blip(ch[2] / 2, ch[2] / 2, BAR / 2, 1.4, 0.04, 'sine');
}
function startMusic() { if (musicTimer || muted || !actx) return; playBar(); musicTimer = setInterval(playBar, BAR * 1000); }
function stopMusic() { clearInterval(musicTimer); musicTimer = null; }
document.addEventListener('visibilitychange', () => (document.hidden ? stopMusic() : startMusic()));
const play = k => { if (!muted && actx) sfx[k](); };
let booted = false;
function firstGesture() { if (booted) return; booted = true; if (!muted) { audio(); sfx.boot(); setTimeout(startMusic, 900); } }
addEventListener('pointerdown', firstGesture, { once: true }); addEventListener('keydown', firstGesture, { once: true });

/* ---------- the two screens ---------- */
const dash = $('#dash'), topScr = $('#topscr'), bannerEl = $('#banner'), manualEl = $('#manual'), listEl = $('#list'), bodyEl = $('#body'), tocEl = $('#toc'), bubble = $('#bubble');
const G = (p, f = 'currentColor') => `<svg viewBox="0 0 24 24" fill="${f}" aria-hidden="true">${p}</svg>`;
let art = [], icons = [], view = 'grid', path = null, sel = 0, mode = 'home', cur = top;
const gcols = () => 4;
const img = (src, cls) => { const e = new Image(); e.alt = ''; e.src = src; if (cls) e.className = cls; return e; };
const iconOf = c => icons[c.i], artOf = c => art[c.i];

/* applets: shortcuts, like the real ones */
const APPLETS = [
  ['Settings and help', '#cfe1a8', G('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'), () => openHelp()],
  ['Chase Beeler', '#e6afc2', G('<circle cx="12" cy="12" r="10"/><circle cx="8.6" cy="10" r="1.5" fill="#142018"/><circle cx="15.4" cy="10" r="1.5" fill="#142018"/><path d="M7.5 14.5c1.2 2.4 7.8 2.4 9 0" stroke="#142018" stroke-width="1.8" fill="none" stroke-linecap="round"/>'), () => goHome(0)],
  ['Email', '#9fd7e6', G('<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>'), () => { location.href = byId('s-contact').link; }],
  ['GitHub', '#b5c99a', G('<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20" fill="none" stroke="currentColor" stroke-width="1.6"/>'), () => window.open('https://github.com/chaseum', '_blank', 'noopener')],
];
APPLETS.forEach(([label, col, svg, fn]) => { const b = make('button', 'applet'); b.type = 'button'; b.title = b.ariaLabel = label; b.style.setProperty('--c', col); b.innerHTML = svg; b.addEventListener('click', () => { play('select'); fn(); }); $('#applets').append(b); });
$('#vRow').addEventListener('click', () => setView('row')); $('#vGrid').addEventListener('click', () => setView('grid'));

/* ---------- list (row view or grid view) ---------- */
function build() {
  listEl.replaceChildren(); listEl.className = 'list ' + view;
  const n = gcols(), slots = view === 'grid' ? Math.max(n * 3, Math.ceil(cur.length / n) * n) : cur.length;
  for (let k = 0; k < slots; k++) {
    const li = make('li');
    if (k < cur.length) {
      const c = cur[k], b = make('button', 'tile' + (c.folder ? ' folder' : '')); b.type = 'button'; b.style.setProperty('--c', c.color); b.style.setProperty('--i', k); b.setAttribute('aria-label', c.title);
      if (c.folder) { const g = make('span', 'mini'); c.kids.slice(0, 4).forEach(kid => g.append(img(artOf(kid)))); b.append(g); } else b.append(icons.length ? img(iconOf(c)) : make('span', 'ph', c.short[0]));
      b.addEventListener('click', () => (k === sel ? openItem(c) : select(k)));
      li.append(b);
    } else li.className = 'ghost';
    listEl.append(li);
  }
  listEl.style.setProperty('--cols', n); $('#edgeL').hidden = $('#edgeR').hidden = view !== 'row';
  $('#back').hidden = !path; $('#vRow').classList.toggle('on', view === 'row'); $('#vGrid').classList.toggle('on', view === 'grid');
  select(Math.min(sel, cur.length - 1), false, true);
}
const tilesEl = () => [...listEl.querySelectorAll('.tile')];
function select(k, focus = true, quiet = false) {
  if (k < 0 || k >= cur.length) return; if (!quiet && k !== sel) play('snap'); sel = k;
  tilesEl().forEach((t, i) => { t.classList.toggle('on', i === k); t.tabIndex = i === k ? 0 : -1; });
  bodyEl.style.setProperty('--sel', k); listEl.style.setProperty('--sel', k);
  if (!quiet) { bubble.classList.remove('swing'); void bubble.offsetWidth; bubble.classList.add('swing'); }
  const c = cur[k]; $('#bt').textContent = c.title; $('#bs').textContent = c.meta; bubble.hidden = false; bodyEl.classList.toggle('gridv', view === 'grid');
  $('#edgeL').classList.toggle('off', k === 0); $('#edgeR').classList.toggle('off', k === cur.length - 1);
  banner(c); if (focus) tilesEl()[k]?.focus({ preventScroll: true });
}
function banner(c) {
  bannerEl.replaceChildren(); bannerEl.style.setProperty('--c', c.color);
  const logo = make('div', 'logo'), h = make('h2'); c.title.split(' ').reduce((l, w) => { const last = l[l.length - 1]; if (last && (last + ' ' + w).length <= 11) l[l.length - 1] = last + ' ' + w; else l.push(w); return l; }, []).forEach((ln, k) => { if (k) h.append(document.createElement('br')); h.append(ln); });
  logo.append(h, make('p', '', c.blurb)); bannerEl.append(make('div', 'glow'), logo);
  if (c.folder) { const g = make('div', 'collage'); c.kids.forEach(k => g.append(img(artOf(k)))); bannerEl.append(g); } else if (art.length) bannerEl.append(img(artOf(c), 'art'));
  bannerEl.classList.remove('pop'); void bannerEl.offsetWidth; bannerEl.classList.add('pop');
}
function setView(v) { if (v === view) return; view = v; play('tick'); build(); }
function enterFolder(c) { path = c; cur = c.kids; sel = 0; play('select'); build(); }
function goBack() { if (mode === 'manual') return closeManual(); if (!path) return; const f = path; path = null; cur = top; sel = top.indexOf(f); play('back'); build(); }
function goHome(k) { if (mode === 'manual') closeManual(); path = null; cur = top; sel = k; build(); }

/* ---------- Open: launch the project (or its manual when there's nothing to launch) ---------- */
function openItem(c = cur[sel]) {
  if (mode !== 'home') return;
  if (c.folder) return enterFolder(c);
  if (!c.link) return openManual(c);
  askOpen(c);
}
const askEl = $('#ask'); let asking = null;
function askOpen(c) {
  asking = c; $('#askt').textContent = c.title; $('#askp').textContent = c.blurb || c.meta || ''; $('#askOpen').textContent = c.link.startsWith('mailto') ? 'Email' : 'Open'; askEl.hidden = false; play('select'); $('#askOpen').focus();
}
function askClose() { asking = null; askEl.hidden = true; tilesEl()[sel]?.focus({ preventScroll: true }); }
function launch(c) {
  askClose();
  const t = tilesEl()[cur.indexOf(c)]; play('select'); t?.classList.add('launch'); topScr.classList.add('flash');
  setTimeout(() => { topScr.classList.remove('flash'); t?.classList.remove('launch'); if (c.link.startsWith('mailto')) location.href = c.link; else window.open(c.link, '_blank', 'noopener'); }, 420);
}

/* ---------- Manual: the write-up on the top screen, table of contents on the bottom ---------- */
function sectionsOf(c) {
  const el = c.el, out = [];
  if (el.classList.contains('proj')) {
    out.push({ t: 'Overview', n: [...el.querySelectorAll(':scope > p:not(.meta):not(.links)')] });
    el.querySelectorAll('.case dl > div').forEach(d => out.push({ t: d.querySelector('dt').textContent, n: [d.querySelector('dd')] }));
    const l = el.querySelector('.links'); if (l) out.push({ t: 'Links', n: [l] });
  } else {
    let g = { t: 'Overview', n: [] }; out.push(g);
    [...el.children].forEach(k => { if (k.tagName === 'H2') return; if (k.tagName === 'H3') { g = { t: k.textContent, n: [] }; out.push(g); } else g.n.push(k); });
  }
  return out.filter(s => s.n.length);
}
function showManual(title, meta, secs) {
  mode = 'manual'; topScr.classList.add('reading'); dash.classList.add('reading');
  manualEl.replaceChildren(); manualEl.hidden = false; bannerEl.hidden = true;
  const h = make('h2', '', title); manualEl.append(h); if (meta) manualEl.append(make('p', 'meta', meta));
  tocEl.replaceChildren(make('p', 'tochead', 'Table of contents'));
  secs.forEach((s, k) => { const sec = make('section'); sec.id = 'sec' + k; if (s.t !== 'Overview' || secs.length > 1) sec.append(make('h3', '', s.t)); s.n.forEach(n => sec.append(n.cloneNode ? n.cloneNode(true) : n)); manualEl.append(sec);
    const b = make('button', 'tocrow', s.t); b.type = 'button'; b.addEventListener('click', () => { play('tick'); manualEl.scrollTo({ top: sec.offsetTop - manualEl.offsetTop - 6, behavior: 'smooth' }); }); tocEl.append(b); });
  manualEl.scrollTop = 0; bodyEl.hidden = true; tocEl.hidden = false; $('#back').hidden = false; play('select');
}
function openManual(c = cur[sel]) { if (c.folder || mode !== 'home') return; showManual(c.title, c.meta, sectionsOf(c)); }
function closeManual() {
  mode = 'home'; topScr.classList.remove('reading'); dash.classList.remove('reading'); manualEl.hidden = true; bannerEl.hidden = false; bodyEl.hidden = false; tocEl.hidden = true;
  $('#back').hidden = !path; play('back'); tilesEl()[sel]?.focus({ preventScroll: true });
}
function openHelp() {
  if (mode !== 'home') return; const keys = make('ul', 'keys');
  [['← → ↑ ↓', 'Move'], ['Enter', 'Open'], ['M', 'Manual'], ['Esc / B', 'Back'], ['V', 'Row or grid view'], ['S', 'Sound on/off']].forEach(([k, t]) => { const li = make('li'); li.append(make('b', '', k), t); keys.append(li); });
  const snd = make('button', 'btn', ''); snd.type = 'button'; const paint = () => { snd.textContent = muted ? 'Sound: off' : 'Sound: on'; }; paint(); snd.addEventListener('click', () => { toggleMute(); paint(); });
  const w = make('div'); w.append(snd);
  showManual('Settings and help', '', [{ t: 'Controls', n: [keys] }, { t: 'Sound', n: [w] }]);
}
function toggleMute() { muted = !muted; localStorage.setItem('mute', muted ? '1' : '0'); if (!muted) { audio(); sfx.select(); startMusic(); } else stopMusic(); }

$('#askOpen').addEventListener('click', () => launch(asking));
$('#askMore').addEventListener('click', () => { const c = asking; askClose(); openManual(c); });
$('#askNo').addEventListener('click', () => { play('back'); askClose(); });
$('#back').addEventListener('click', goBack);
$('#edgeL').addEventListener('click', () => select(sel - 1)); $('#edgeR').addEventListener('click', () => select(sel + 1));

addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === 's' || k === 'S') { toggleMute(); return; }
  if (asking) { if (k === 'Escape' || k === 'Backspace') { e.preventDefault(); play('back'); askClose(); } else if (k === 'm' || k === 'M') { const c = asking; askClose(); openManual(c); } return; }
  if (mode === 'manual') {
    if (k === 'Escape' || k === 'Backspace' || k === 'b' || k === 'B') { e.preventDefault(); closeManual(); }
    else if (k === 'ArrowDown') { e.preventDefault(); manualEl.scrollBy({ top: 60, behavior: 'smooth' }); } else if (k === 'ArrowUp') { e.preventDefault(); manualEl.scrollBy({ top: -60, behavior: 'smooth' }); }
    return;
  }
  const n = gcols(), dir = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: view === 'grid' ? n : 0, ArrowUp: view === 'grid' ? -n : 0 }[k];
  if (dir !== undefined) { e.preventDefault(); if (dir) select(sel + dir); }
  else if (k === 'Enter' || k === ' ') { if (e.target.closest?.('button') && !e.target.classList.contains('tile')) return; e.preventDefault(); openItem(); }
  else if (k === 'm' || k === 'M') openManual();
  else if (k === 'v' || k === 'V') setView(view === 'row' ? 'grid' : 'row');
  else if (k === 'Escape' || k === 'Backspace' || k === 'b' || k === 'B') { e.preventDefault(); goBack(); }
  else if (k === '?' || k === 'h' || k === 'H') openHelp();
});
addEventListener('pointermove', e => { topScr.style.setProperty('--px', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3)); topScr.style.setProperty('--py', ((e.clientY / innerHeight - 0.5) * 2).toFixed(3)); });
let lastCols = gcols(); addEventListener('resize', () => { if (gcols() !== lastCols) { lastCols = gcols(); build(); } });

/* HUD: clock top-centre, date bottom-right, play coins bottom-left */
const tick = () => { const d = new Date(); $('#time').textContent = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }); $('#date').textContent = `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')} (${d.toLocaleDateString('en', { weekday: 'short' })})`; }; tick(); setInterval(tick, 20000);
$('#coins').textContent = items.length;

/* ---------- go ---------- */
(async () => {
  const [r] = await Promise.all([renderIcons(items), new Promise(res => setTimeout(res, 3000))]); if (r) { icons = r.icon; art = r.art; }
  // folders borrow their kids' icons, so give them a slot in the arrays
  build(); dash.hidden = false; document.documentElement.classList.add('dash-on');
  requestAnimationFrame(() => dash.classList.add('in'));
  const boot = $('#boot'); boot && (boot.classList.add('done'), setTimeout(() => boot.remove(), 900));
})();
