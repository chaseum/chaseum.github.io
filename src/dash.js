// 3DS HOME-style dashboard. Content lives in index.html (#plain); this turns it into categories, a row of icon cards, and a detail sheet.
import { renderIcons } from './models.js';

const $ = (s, r = document) => r.querySelector(s);
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

/* ---------- content ---------- */
const els = [...document.querySelectorAll('#s-works .proj'), $('#s-about'), $('#s-research'), $('#s-contact')];
const items = els.map((el, i) => ({
  i, el, title: el.dataset.name || el.querySelector('h3').textContent, short: el.dataset.short, model: el.dataset.model,
  color: el.dataset.color || '#cfe1a8', meta: el.dataset.meta || el.querySelector('.meta')?.textContent || '',
}));
const byEl = id => items.find(c => c.el.id === id);
const order = [...items.filter(c => c.el.classList.contains('proj')), byEl('s-about'), byEl('s-research'), byEl('s-contact')];
const cat = c => c.el.dataset.cat || 'me';

/* ---------- audio (short UI sounds, unlocked by the first click or key) ---------- */
const notes = ['c', 'g', 'd', 'a'], bufs = {}; let actx = null, muted = localStorage.getItem('mute') === '1', nIdx = 0;
function audio() {
  if (!actx) { actx = new (window.AudioContext || window.webkitAudioContext)(); notes.forEach(n => fetch(`assets/audio/pizz-${n}.mp3`).then(r => r.arrayBuffer()).then(d => actx.decodeAudioData(d)).then(d => { bufs[n] = d; }).catch(() => {})); }
  if (actx.state === 'suspended') actx.resume(); return actx;
}
function tone(f, at, dur, vol = 0.1, type = 'sine') {
  const c = audio(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
const sfx = {
  boot() { [523, 659, 784].forEach((f, k) => tone(f, k * 0.16, 0.9, 0.09)); },
  tick() { tone(1200, 0, 0.05, 0.05, 'square'); },
  snap() { const b = bufs[notes[nIdx++ % 4]]; if (!b) return tone(700, 0, 0.08, 0.06, 'triangle'); const c = audio(), s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = 0.55; s.connect(g).connect(c.destination); s.start(); },
  select() { tone(660, 0, 0.12, 0.08, 'triangle'); tone(880, 0.07, 0.14, 0.08, 'triangle'); },
  back() { tone(520, 0, 0.12, 0.08, 'triangle'); tone(390, 0.07, 0.14, 0.08, 'triangle'); },
};
const play = k => { if (!muted && actx) sfx[k](); };
let booted = false;
function firstGesture() { if (booted) return; booted = true; if (!muted) { audio(); sfx.boot(); } }
addEventListener('pointerdown', firstGesture, { once: true }); addEventListener('keydown', firstGesture, { once: true });

/* ---------- dashboard ---------- */
const dash = $('#dash'), grid = $('#grid'), applets = $('#applets'), modal = $('#modal'), sheet = $('#sheet'), openBtn = $('#open');
const G = (d, f = 'currentColor') => `<svg viewBox="0 0 24 24" fill="${f}" aria-hidden="true">${d}</svg>`;
const TABS = [
  ['all', 'All', '#3a8fd6', G('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>')],
  ['featured', 'Featured', '#f0a02c', G('<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7-6.3-3.6-6.3 3.6 1.5-7L2 9.3l7-.8z"/>')],
  ['hacks', 'Hackathons', '#e0566e', G('<path d="M13 2L4 14h6l-1 8 9-12h-6z"/>')],
  ['tools', 'Tools', '#4aa05a', G('<path d="M21 6.5a5 5 0 0 1-6.6 4.7L6 19.6a2 2 0 1 1-2.8-2.8l8.4-8.4A5 5 0 0 1 17.5 2l-3 3 .7 3.8 3.8.7z"/>')],
  ['me', 'About me', '#8a63c9', G('<circle cx="12" cy="12" r="10"/><circle cx="8.6" cy="10" r="1.5" fill="#fff"/><circle cx="15.4" cy="10" r="1.5" fill="#fff"/><path d="M7.5 14.5c1.2 2.4 7.8 2.4 9 0" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>')],
];
let tab = 'all', sel = 0, opened = false, icons = null, shown = [], tiles = [];
const portrait = () => innerWidth < 700 || innerWidth < innerHeight, cols = () => (portrait() ? 4 : 5);

TABS.forEach(([k, label, col, svg]) => { const b = make('button', 'applet'); b.type = 'button'; b.title = b.ariaLabel = label; b.style.setProperty('--c', col); b.innerHTML = svg; b.addEventListener('click', () => setTab(k)); b.dataset.k = k; applets.append(b); });

function build() {
  shown = order.filter(c => tab === 'all' || cat(c) === tab);
  grid.replaceChildren(); tiles = [];
  const n = cols(), slots = Math.max(n * 3, Math.ceil(shown.length / n) * n);
  for (let k = 0; k < slots; k++) {
    const li = make('li');
    if (k < shown.length) {
      const c = shown[k], b = make('button', 'tile'); b.type = 'button'; b.style.setProperty('--c', c.color); b.style.setProperty('--i', k); b.setAttribute('aria-label', c.title);
      if (icons) { const img = new Image(); img.alt = ''; img.src = icons[c.i]; b.append(img); } else b.append(make('span', 'ph', c.short[0]));
      b.addEventListener('click', () => (k === sel ? openSheet() : select(k)));
      li.append(b); tiles.push(b);
    } else li.className = 'ghost';
    grid.append(li);
  }
  grid.style.setProperty('--cols', n); select(Math.min(sel, shown.length - 1), false, true);
}
function select(k, focus = true, quiet = false) {
  if (k < 0 || k >= shown.length) return; if (!quiet && k !== sel) play('snap'); sel = k;
  tiles.forEach((t, i) => { t.classList.toggle('on', i === k); t.tabIndex = i === k ? 0 : -1; });
  const c = shown[k]; $('#bt').textContent = c.title; $('#bs').textContent = c.meta; feature(c);
  if (focus) tiles[k].focus({ preventScroll: true });
}
function feature(c) {
  const f = $('#feat'); f.style.setProperty('--c', c.color);
  if (icons) { const img = new Image(); img.alt = ''; img.src = icons[c.i]; f.replaceChildren(img); } else f.textContent = c.short[0];
  f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop');
}
function setTab(k) {
  if (k === tab) return; tab = k; sel = 0; play('tick');
  [...applets.children].forEach(b => b.classList.toggle('on', b.dataset.k === k)); build();
}
function move(dx, dy) { const n = cols(); let k = sel + dx + dy * n; if (dy && (k < 0 || k >= shown.length)) return; select(Math.max(0, Math.min(shown.length - 1, k))); }

/* ---------- detail sheet ---------- */
function openSheet(tile = shown[sel]) {
  if (opened) return; const t = tiles[shown.indexOf(tile)];
  const head = make('header'), art = make('div', 'cover'); art.style.setProperty('--c', tile.color);
  if (icons) { const img = new Image(); img.alt = ''; img.src = icons[tile.i]; art.append(img); } else art.textContent = tile.short[0];
  const h = make('div'); h.append(make('h2', '', tile.title)); if (tile.meta) h.append(make('p', 'meta', tile.meta)); head.append(art, h);
  const body = make('div', 'body');
  const kids = tile.el.classList.contains('proj') ? [tile.el.cloneNode(true)] : [...tile.el.children].map(k => k.cloneNode(true));
  kids.forEach(k => { if (k.matches?.('h2,h3,.meta')) return; k.querySelectorAll?.(':scope > h3, :scope > .meta').forEach(x => x.remove()); body.append(k); });
  sheet.replaceChildren(head, body); play('select');
  if (t) { t.classList.add('launch'); setTimeout(() => t.classList.remove('launch'), 500); }
  setTimeout(show, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 280);
}
function openHelp() {
  if (opened) return; const h = make('header'); h.append(make('h2', '', 'Help'));
  const body = make('div', 'body'), l = make('ul', 'keys');
  [['Arrows', 'Move around'], ['Q / E', 'Switch category'], ['Enter / Open', 'Open the selected project'], ['Esc / Back', 'Close'], ['M', 'Mute sound']].forEach(([k, d]) => { const li = make('li'); li.append(make('b', '', k), d); l.append(li); });
  body.append(l); sheet.replaceChildren(h, body); play('select'); show();
}
function show() { opened = true; modal.hidden = false; dash.classList.add('open'); sheet.scrollTop = 0; sheet.focus(); }
function close() { if (!opened) return; opened = false; modal.hidden = true; dash.classList.remove('open'); play('back'); tiles[sel]?.focus({ preventScroll: true }); }
modal.addEventListener('click', e => { if (e.target === modal) close(); });
openBtn.addEventListener('click', openSheet.bind(null, undefined));
$('#help').addEventListener('click', openHelp);
const muteBtn = $('#mute'), paintMute = () => { muteBtn.classList.toggle('off', muted); muteBtn.lastChild.textContent = muted ? 'Sound off' : 'Sound on'; };
function toggleMute() { muted = !muted; localStorage.setItem('mute', muted ? '1' : '0'); paintMute(); if (!muted) { audio(); sfx.select(); } }
muteBtn.addEventListener('click', toggleMute); paintMute();

addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === 'm' || k === 'M') { toggleMute(); return; }
  if (opened) { if (k === 'Escape' || k === 'Backspace' || k === 'b' || k === 'B') { e.preventDefault(); close(); } return; }
  const dir = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[k];
  if (dir) { e.preventDefault(); move(...dir); }
  else if (k === 'q' || k === 'Q' || k === 'e' || k === 'E') { const ks = TABS.map(t => t[0]), p = ks.indexOf(tab); setTab(ks[(p + (k.toLowerCase() === 'e' ? 1 : ks.length - 1)) % ks.length]); }
  else if (k === 'Enter' || k === ' ') { if (e.target.closest?.('a,button') && e.target !== tiles[sel]) return; e.preventDefault(); openSheet(); }
  else if (k === '?' || k === 'h' || k === 'H') openHelp();
});
let lastCols = cols(); addEventListener('resize', () => { if (cols() !== lastCols) { lastCols = cols(); build(); } });

/* clock: 12/9 (Tue) 16:04 */
const tick = () => { const d = new Date(); $('#clock').textContent = `${d.getMonth() + 1}/${d.getDate()} (${d.toLocaleDateString('en', { weekday: 'short' })}) ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}`; }; tick(); setInterval(tick, 20000);
$('#coins').textContent = items.length;

/* ---------- go ---------- */
icons = renderIcons(items);
applets.firstChild.classList.add('on'); build(); dash.hidden = false; document.documentElement.classList.add('dash-on');
requestAnimationFrame(() => dash.classList.add('in'));
const boot = $('#boot'); boot && (boot.classList.add('done'), setTimeout(() => boot.remove(), 900));
