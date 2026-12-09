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
const cats = [
  { label: 'About Me', tiles: [byEl('s-about'), byEl('s-research')] },
  { label: 'Projects', tiles: items.filter(c => c.el.classList.contains('proj')) },
  { label: 'Contact', tiles: [byEl('s-contact')] },
];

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
const dash = $('#dash'), catsEl = $('#cats'), deck = $('#deck'), modal = $('#modal'), sheet = $('#sheet'), hintBtn = $('#hint');
let ci = 0, ti = 0, opened = false, cards = [], icons = null;

const catBtns = cats.map((c, i) => { const b = make('button', 'cat', c.label); b.type = 'button'; b.addEventListener('click', () => setCat(i)); catsEl.append(b); return b; });

function cardFor(c) {
  const b = make('button', 'card'); b.type = 'button'; b.style.setProperty('--c', c.color); b.setAttribute('aria-label', c.title);
  const art = make('div', 'art', c.short[0]); b.append(art, make('span', 'name', c.short));
  b.addEventListener('click', () => { const i = cards.indexOf(b); i === ti ? openSheet() : setTile(i); });
  c.art = art; return b;
}
function paintIcons() { if (icons) cats[ci].tiles.forEach(c => { const img = new Image(); img.alt = ''; img.src = icons[c.i]; c.art.replaceChildren(img); }); }

function layout() {
  const narrow = innerWidth < 700, S = Math.min(innerHeight * (narrow ? 0.3 : 0.34), innerWidth * (narrow ? 0.58 : 0.24), 330);
  deck.style.setProperty('--s', S + 'px'); deck.style.height = S + 'px';
  const sc = o => (o === 0 ? 1 : Math.max(0.5, 0.8 - (o - 1) * 0.13));
  cards.forEach((b, i) => {
    const o = i - ti, gone = o < 0; let x = 0; for (let j = 0; j < o; j++) x += sc(j) * S * 0.9 + 14 * sc(j + 1);
    b.style.transform = `translate(${gone ? -S * 1.6 : x}px, ${gone ? 0 : -o * 24}px) scale(${gone ? 0.7 : sc(o)})`;
    b.style.opacity = gone ? 0 : 1; b.style.zIndex = 40 - Math.abs(o); b.style.filter = o === 0 ? 'none' : `brightness(${Math.max(0.55, 0.9 - o * 0.08)})`;
    b.tabIndex = o === 0 ? 0 : -1; b.classList.toggle('on', o === 0); b.style.pointerEvents = gone ? 'none' : 'auto';
  });
}
function setCat(i) {
  if (i === ci && cards.length) return; ci = i; ti = 0; play('tick');
  catBtns.forEach((b, k) => b.classList.toggle('on', k === i));
  deck.replaceChildren(); cards = cats[i].tiles.map(cardFor); deck.append(...cards); paintIcons(); layout();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) deck.animate([{ transform: 'translateX(120px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,1,.3,1)' });
}
function setTile(i) { if (i < 0 || i >= cards.length || i === ti) return; ti = i; play('snap'); layout(); }

/* ---------- detail sheet ---------- */
function openSheet(tile = cats[ci].tiles[ti]) {
  const head = make('header'), art = make('div', 'cover'); art.style.setProperty('--c', tile.color);
  if (icons) { const img = new Image(); img.alt = ''; img.src = icons[tile.i]; art.append(img); } else art.textContent = tile.short[0];
  const t = make('div'); t.append(make('h2', '', tile.title)); if (tile.meta) t.append(make('p', 'meta', tile.meta)); head.append(art, t);
  const body = make('div', 'body');
  const kids = tile.el.classList.contains('proj') ? [tile.el.cloneNode(true)] : [...tile.el.children].map(k => k.cloneNode(true));
  kids.forEach(k => { if (k.matches?.('h2,h3,.meta')) return; k.querySelectorAll?.(':scope > h3, :scope > .meta').forEach(x => x.remove()); body.append(k); });
  sheet.replaceChildren(head, body); show(); play('select');
}
function openHelp() {
  const h = make('header'); h.append(make('h2', '', 'Help'));
  const body = make('div', 'body'), l = make('ul', 'keys');
  [['↑ ↓', 'Change category'], ['← →', 'Browse'], ['Enter / A', 'Select'], ['Esc / B', 'Back'], ['M', 'Mute sound']].forEach(([k, d]) => { const li = make('li'); li.append(make('b', '', k), d); l.append(li); });
  body.append(l); sheet.replaceChildren(h, body); show(); play('select');
}
function show() { opened = true; modal.hidden = false; dash.classList.add('dim'); hintBtn.dataset.k = 'B'; hintBtn.lastChild.textContent = 'Back'; sheet.scrollTop = 0; sheet.focus(); }
function close() { if (!opened) return; opened = false; modal.hidden = true; dash.classList.remove('dim'); hintBtn.dataset.k = 'A'; hintBtn.lastChild.textContent = 'Select'; play('back'); cards[ti]?.focus({ preventScroll: true }); }
modal.addEventListener('click', e => { if (e.target === modal) close(); });
hintBtn.addEventListener('click', () => (opened ? close() : openSheet()));
$('#help').addEventListener('click', openHelp);
$('#me').addEventListener('click', () => { if (opened) return; setCat(0); ti = 0; layout(); openSheet(); });

addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (k === 'm' || k === 'M') { muted = !muted; localStorage.setItem('mute', muted ? '1' : '0'); if (!muted) { audio(); sfx.select(); } return; }
  if (opened) { if (k === 'Escape' || k === 'Backspace' || k === 'b' || k === 'B') { e.preventDefault(); close(); } return; }
  if (k === 'ArrowRight') { e.preventDefault(); setTile(ti + 1); }
  else if (k === 'ArrowLeft') { e.preventDefault(); setTile(ti - 1); }
  else if (k === 'ArrowDown') { e.preventDefault(); if (ci < cats.length - 1) setCat(ci + 1); }
  else if (k === 'ArrowUp') { e.preventDefault(); if (ci > 0) setCat(ci - 1); }
  else if (k === 'Enter' || k === ' ') { if (e.target.closest?.('button') && e.target !== cards[ti]) return; e.preventDefault(); openSheet(); }
  else if (k === '?' || k === 'h' || k === 'H') openHelp();
});
addEventListener('resize', layout);

/* ---------- go ---------- */
icons = renderIcons(items);
setCat(0); dash.hidden = false; document.documentElement.classList.add('dash-on');
requestAnimationFrame(() => dash.classList.add('in'));
const boot = $('#boot'); boot && (boot.classList.add('done'), setTimeout(() => boot.remove(), 900));
