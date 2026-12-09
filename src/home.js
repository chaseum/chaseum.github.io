// Desk + 3DS home screen. Content lives in index.html (#plain); this file turns it into projects + low-poly 3D models.
import * as THREE from 'three';
import { createDesk } from './desk.js';

const $ = s => document.querySelector(s);
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const canvas = $('#gl'), info = $('#info'), top = $('#top'), gridEl = $('#grid'), bottom = $('#bottom'), pane = $('#pane'), ui = $('#ui'), pip = $('#pip');

/* ---------- channels (read from the page) ---------- */
const els = [...document.querySelectorAll('#s-works .proj'), $('#s-about'), $('#s-research'), $('#s-contact')];
const channels = els.map((el, i) => ({
  i, el,
  name: el.dataset.name || el.querySelector('h3').textContent,
  short: el.dataset.short, blurb: el.dataset.blurb, model: el.dataset.model, color: el.dataset.color || '#cfe1a8', cat: el.dataset.cat || 'me',
  meta: el.querySelector('.meta')?.textContent || '',
  link: el.querySelector('.links a.btn'),
}));
$('#coins').textContent = channels.length;

let COLS = 5, sel = -1, sound = localStorage.getItem('snd') !== '0', nIdx = 0, opened = false, inDS = false, tab = 'all', visible = [];
let paused = true, frameKick = () => {}, setModelImpl = () => {}, resizeImpl = () => {};
let spinStart = -1, appMode = false;
const notes = ['c', 'g', 'd', 'a'];
let actx = null; const bufs = {};
function audio() {
  if (!actx) { actx = new (window.AudioContext || window.webkitAudioContext)(); notes.forEach(n => fetch(`assets/audio/pizz-${n}.mp3`).then(r => r.arrayBuffer()).then(d => actx.decodeAudioData(d)).then(d => { bufs[n] = d; }).catch(() => {})); }
  if (actx.state === 'suspended') actx.resume(); return actx;
}
function tone(f, at, dur, vol = 0.1, type = 'sine') {
  const c = audio(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + 0.05);
}
function pluck(i) { if (!sound) return; const c = audio(), b = bufs[notes[(i ?? nIdx++) % 4]]; if (!b) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = 0.55; s.connect(g).connect(c.destination); s.start(); }
const sfx = {
  chime() { if (sound) [523, 659, 784].forEach((f, k) => tone(f, k * 0.16, 0.9, 0.09)); },
  blip(up) { if (sound) { tone(up ? 660 : 520, 0, 0.12, 0.08, 'triangle'); tone(up ? 880 : 390, 0.07, 0.14, 0.08, 'triangle'); } },
  whoosh() { if (!sound) return; const c = audio(), n = c.sampleRate * 0.9, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); for (let k = 0; k < n; k++) d[k] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = buf; f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(3200, t + 0.6);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9); s.connect(f).connect(g).connect(c.destination); s.start(t); },
};
function setSound(v) { sound = v; localStorage.setItem('snd', v ? '1' : '0'); const b = $('#bX'); b.setAttribute('aria-pressed', v); b.textContent = v ? '♪ Sound on' : '♪ Sound off'; }
setSound(sound);

$('#bX').addEventListener('click', () => { setSound(!sound); pluck(); });

/* ---------- top screen text ---------- */
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
function showInfo() {
  info.textContent = '';
  if (sel < 0) { info.append(el('h1', '', 'Chase Beeler'), el('p', 'meta', 'CS student · backend · ML · viola'), el('p', 'blurb', 'Pick a project on the bottom screen.')); return; }
  const c = channels[sel];
  info.append(el('h2', '', c.name), el('p', 'meta', c.meta), el('p', 'blurb', c.blurb));
}

/* ---------- applet row (category filter) ---------- */
const ICONS = {
  all: ['#6fb3e0', '<path d="M8 1 1 7h2v7h4V10h2v4h4V7h2z"/>'],
  featured: ['#f2b84b', '<path d="m8 1 2 4.5 5 .5-3.8 3.3 1.2 5L8 11.8 3.6 14.3 4.8 9.3 1 6l5-.5z"/>'],
  hacks: ['#ee7d8b', '<path d="M9 0 2 9h5l-1 7 8-10H9z"/>'],
  tools: ['#82c36a', '<path d="M11 1a4 4 0 0 0-3.600 5.500L1 13l2 2 6.500-6.400A4 4 0 0 0 15 5l-2.500 2.500L10 6l2.500-2.500A4 4 0 0 0 11 1z"/>'],
  me: ['#b595e0', '<path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM5.500 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm5 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM4.500 10h7a3.500 3.500 0 0 1-7 0z"/>'],
};
const LABEL = { all: 'All', featured: 'Featured', hacks: 'Hackathons', tools: 'Tools', me: 'Me' };
const tabBtns = {}, tabKeys = Object.keys(ICONS);
for (const k of tabKeys) {
  const b = el('button', 'applet'); b.type = 'button'; b.title = b.ariaLabel = LABEL[k]; b.style.setProperty('--a', ICONS[k][0]); b.setAttribute('aria-pressed', k === tab);
  b.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true">${ICONS[k][1]}</svg>`; b.addEventListener('click', () => setTab(k)); $('#tabs').append(b); tabBtns[k] = b;
}
function setTab(k) {
  tab = k; for (const t in tabBtns) tabBtns[t].setAttribute('aria-pressed', t === k);
  visible = channels.filter(c => k === 'all' || c.cat === k); const show = new Set(visible);
  channels.forEach(c => { c.li.hidden = !show.has(c); }); visible.forEach((c, n) => c.tile.style.setProperty('--i', n));
  sel = -1; tiles.forEach(t => t.setAttribute('aria-current', false)); top.style.setProperty('--c', '#cfe1a8'); showInfo(); setModel(-1);
}

/* ---------- grid ---------- */
const tiles = [];
channels.forEach(c => {
  const li = document.createElement('li'), b = el('button', 'tile'); b.type = 'button'; b.style.setProperty('--c', c.color);
  b.style.setProperty('--i', c.i); b.setAttribute('aria-label', c.name); const ph = el('div', 'ph', c.short[0]); b.append(ph, el('span', '', c.short)); li.append(b); gridEl.append(li); c.tile = b; c.ph = ph; c.li = li; tiles.push(b);
  b.addEventListener('click', () => { if (opened) return; if (sel === c.i) openApp(c.i); else select(c.i); });
});
visible = channels.slice();

function select(i, focus = false) {
  sel = i; tiles.forEach((t, k) => t.setAttribute('aria-current', k === i));
  top.style.setProperty('--c', channels[i].color); showInfo(); pluck(i);
  if (focus) tiles[i].focus({ preventScroll: true });
  setModel(i);
}
function step(dx, dy) {
  if (sel < 0) return visible[0] && select(visible[0].i, true);
  const p = visible.indexOf(channels[sel]), n = p + dx + dy * COLS;
  if (n >= 0 && n < visible.length) select(visible[n].i, true);
}

/* ---------- launching a channel: icon pops, the model spins, screens white out, then the description pops out beside the DS ---------- */
function openApp(i, quick) {
  if (opened || !inDS) return; opened = true; bottom.classList.add('opened'); $('#open').hidden = $('#manual').hidden = true; $('#back').hidden = false;
  if (sel !== i) select(i);
  if (quick || reduce) { appMode = true; showPip(i); return; }
  const t = channels[i].tile; t.classList.add('launch'); spinStart = performance.now(); sfx.whoosh();
  setTimeout(() => ui.classList.add('flash'), 520);
  setTimeout(() => { spinStart = -1; appMode = true; ui.classList.remove('flash'); t.classList.remove('launch'); showPip(i); }, 950);
}
function placePip() {
  const t = top.getBoundingClientRect(), b = bottom.getBoundingClientRect(), right = Math.max(t.right, b.right), space = innerWidth - right - 24;
  const r = space >= 300 ? { left: right + 40, top: 16, width: Math.min(560, space - 32), height: Math.min(innerHeight - 32, 680) } : { left: 8, top: b.top, width: innerWidth - 16, height: innerHeight - b.top - 8 };
  for (const k in r) pip.style[k] = r[k] + 'px';
}
function showPip(i) {
  const c = channels[i]; pane.textContent = '';
  if (c.el.classList.contains('proj')) pane.append(c.el.cloneNode(true)); else [...c.el.children].forEach(k => pane.append(k.cloneNode(true)));
  $('#pipTitle').textContent = (c.el.dataset.title || c.name).toUpperCase();
  const v = $('#visit'); if (c.link) { v.href = c.link.href; v.textContent = c.link.textContent.trim() || 'Visit'; v.hidden = false; } else v.hidden = true;
  placePip(); pip.hidden = false; pane.scrollTop = 0; pane.focus(); sfx.blip(true);
  if (!reduce) { const f = bottom.getBoundingClientRect(), t = pip.getBoundingClientRect();
    pip.animate([{ transform: `translate(${f.left + f.width / 2 - t.left - t.width / 2}px, ${f.top + f.height / 2 - t.top - t.height / 2}px) scale(${f.width / t.width}, ${f.height / t.height})`, opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: 'cubic-bezier(.2,1.2,.4,1)' }); }
}
function hidePip(instant) {
  if (pip.hidden) { if (opened) closeApp(); return; }
  const done = () => { pip.hidden = true; closeApp(); }; if (!instant) sfx.blip(false);
  if (instant || reduce) return done();
  const f = bottom.getBoundingClientRect(), t = pip.getBoundingClientRect();
  pip.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${f.left + f.width / 2 - t.left - t.width / 2}px, ${f.top + f.height / 2 - t.top - t.height / 2}px) scale(${f.width / t.width}, ${f.height / t.height})`, opacity: 0 }], { duration: 260, easing: 'ease-in' }).onfinish = done;
}
function closeApp() {
  opened = false; appMode = false; spinStart = -1; bottom.classList.remove('opened'); ui.classList.remove('flash'); channels.forEach(c => c.tile.classList.remove('launch'));
  $('#open').hidden = $('#manual').hidden = false; $('#back').hidden = true;
  sel >= 0 && tiles[sel].focus({ preventScroll: true });
}
$('#back').addEventListener('click', () => hidePip()); $('#pipClose').addEventListener('click', () => hidePip()); $('#pipBack').addEventListener('click', () => hidePip());
$('#open').addEventListener('click', () => { if (sel >= 0) openApp(sel); else if (visible[0]) select(visible[0].i, true); });
$('#manual').addEventListener('click', () => { if (sel >= 0) openApp(sel, true); else if (visible[0]) select(visible[0].i, true); });
addEventListener('resize', () => { if (!pip.hidden) placePip(); });

/* ---------- desk: click the DS, camera drops in, screens boot ---------- */
let desk = null, first = true;
function layout(r) {
  ui.style.setProperty('--u', (r.top.w / 400) + 'px');
  for (const [e, k] of [[top, r.top], [bottom, r.bottom]]) Object.assign(e.style, { left: k.x + 'px', top: k.y + 'px', width: k.w + 'px', height: k.h + 'px' });
  resizeImpl(); if (!pip.hidden) placePip();
}
const VIOLA = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="11" y="1" width="2" height="9"/><circle cx="12" cy="1.8" r="1.6"/><ellipse cx="12" cy="11" rx="4" ry="3.6"/><ellipse cx="12" cy="17.4" rx="5.8" ry="5.4"/><path d="M9.5 15.5l1 3M14.5 15.5l-1 3" stroke="#f6fbef" stroke-width="1" fill="none"/><rect x="10" y="19.5" width="4" height="1" fill="#f6fbef"/></svg>';
top.append(Object.assign(el('div', 'bootfx'), { innerHTML: `<div class="logo">${VIOLA}<span>Chase Beeler</span></div>` }));
bottom.append(Object.assign(el('div', 'bootfx'), { innerHTML: '<div class="dots"><i></i><i></i><i></i></div>' }));
function boot(r) {
  ui.hidden = false; ui.classList.remove('booted', 'lit', 'ready', 'flash'); root.classList.add('in-ds'); layout(r);
  const T = first ? [350, 600, 2300] : [80, 200, 800]; first = false;
  setTimeout(() => { ui.classList.add('flash'); sfx.chime(); }, T[0]);          // screens blink white,
  setTimeout(() => ui.classList.add('lit'), T[0] + 150);      // black becomes the light boot screens with the logo,
  setTimeout(() => { ui.classList.remove('flash'); ui.classList.add('booted', 'ready'); paused = false; frameKick(); resizeImpl(); }, T[2]); // then HOME fades in and the icons pop in
}
let pageY = 0;
function powerOn() { if (!desk || inDS || desk.state !== 'desk') return; inDS = true; pageY = scrollY; audio(); desk.enter(boot); }
function powerOff() { if (!inDS) return; hidePip(true); inDS = false; paused = true; ui.hidden = true; root.classList.remove('in-ds'); scrollTo(0, pageY); desk.leave(); }
$('#deskHint').addEventListener('click', powerOn); $('#playBtn').addEventListener('click', powerOn); $('#desk').addEventListener('ds-click', powerOn); $('#bDesk').addEventListener('click', powerOff);

addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || root.classList.contains('plain-view')) return;
  if (!inDS) { if (e.key === 'Enter' && e.target === document.body) powerOn(); return; }
  if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'b' || e.key === 'B') { e.preventDefault(); opened ? hidePip() : e.key === 'Escape' && powerOff(); return; }
  if (opened) return;
  const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (k) { e.preventDefault(); step(...k); }
  else if (e.key === 'q' || e.key === 'Q') setTab(tabKeys[(tabKeys.indexOf(tab) + tabKeys.length - 1) % tabKeys.length]);
  else if (e.key === 'e' || e.key === 'E') setTab(tabKeys[(tabKeys.indexOf(tab) + 1) % tabKeys.length]);
  else if (e.key === 'x' || e.key === 'X') $('#bX').click();
  else if (e.key === 'a' || e.key === 'A') $('#open').click();
  else if (e.key === 'm' || e.key === 'M') $('#manual').click();
});

/* clock: 12/9 (Tue) 16:04 */
const tick = () => { const d = new Date(); $('#clock').textContent = `${d.getMonth() + 1}/${d.getDate()} (${d.toLocaleDateString('en', { weekday: 'short' })}) ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })}`; }; tick(); setInterval(tick, 30000);
showInfo();

/* ---------- three.js ---------- */
let renderer = null;
try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'low-power' }); if (!renderer.getContext()) renderer = null; desk = renderer && createDesk($('#desk'), { onLayout: layout }); } catch { renderer = null; desk = null; }
if (!renderer || !desk) { root.classList.add('plain-view'); } else init();
$('#boot').classList.add('done'); setTimeout(() => $('#boot').remove(), 1200);

function init() {
  const COL = { bg: 0x142018, deep: 0x213327, mid: 0x355241, sage: 0xb5c99a, matcha: 0xcfe1a8, mint: 0xe9f5db, cream: 0xe8e7d3, pink: 0xe6afc2, ink: 0x0b120e, tan: 0xd9c9a0, dark: 0x0f1a13 };
  let seed = 1; const rand = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const M = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.9 });
  function lowpoly(geo, color, amt = 0.05, sideColor) {
    const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals();
    const n = g.attributes.position.count, nrm = g.attributes.normal, col = new Float32Array(n * 3);
    const a = new THREE.Color(color), b = new THREE.Color(sideColor ?? color), c = new THREE.Color();
    for (let i = 0; i < n; i += 3) { c.copy(sideColor !== undefined && Math.abs(nrm.getZ(i)) < 0.8 ? b : a).offsetHSL(0, 0, (rand() - 0.5) * amt); for (let k = 0; k < 3; k++) { col[(i + k) * 3] = c.r; col[(i + k) * 3 + 1] = c.g; col[(i + k) * 3 + 2] = c.b; } }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
  }
  const EDGE = new THREE.LineBasicMaterial({ color: 0x1b2a1f, transparent: true, opacity: .7 });
  const P = (g, geo, color, x = 0, y = 0, z = 0, amt, side) => { const m = new THREE.Mesh(lowpoly(geo, color, amt, side), M); m.position.set(x, y, z); const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 28), EDGE); m.add(e); g.add(m); return m; };
  const B = (g, geo, color, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color })); m.position.set(x, y, z); g.add(m); return m; };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, s = 8) => new THREE.CylinderGeometry(a, b, h, s), ico = (r, d = 0) => new THREE.IcosahedronGeometry(r, d);

  /* ---------- models: each built with primitives, normalised to fit ---------- */
  function viola(g, sc = 1) {
    const half = [[0, .85], [.2, .84], [.38, .76], [.5, .6], [.52, .42], [.44, .22], [.34, .08], [.33, -.04], [.4, -.2], [.54, -.36], [.62, -.55], [.58, -.74], [.4, -.85], [.18, -.88], [0, -.88]];
    const o = [...half.map(([x, y]) => new THREE.Vector2(x, y)), ...half.slice(1, -1).reverse().map(([x, y]) => new THREE.Vector2(-x, y))];
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(o), { depth: 0.26, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 1, curveSegments: 1 }); geo.translate(0, 0, -0.13);
    const v = new THREE.Group(); v.scale.setScalar(sc); g.add(v);
    const WOOD = 0xa65a2c, DARKW = 0x6a3920, EBONY = 0x17110d; P(v, geo, WOOD, 0, 0, 0, 0.05, DARKW); P(v, box(.15, 1.2, .13), DARKW, 0, 1.35, 0); P(v, box(.17, 1.55, .05), EBONY, 0, 1.1, .18, 0);
    for (const sx of [-1, 1]) { const f = P(v, box(.045, .3, .02), EBONY, sx * .2, -.05, .2, 0); f.rotation.z = sx * .18; }
    P(v, box(.22, .34, .15), DARKW, 0, 2.08, 0); for (const sy of [1.98, 2.1]) for (const sx of [-1, 1]) P(v, box(.09, .06, .07), EBONY, sx * .13, sy, 0, 0); P(v, ico(.17), WOOD, 0, 2.3, 0, 0); P(v, box(.3, .05, .12), COL.cream, 0, -.2, .25, 0); P(v, box(.15, .42, .05), EBONY, 0, -.62, .2, 0); P(v, new THREE.SphereGeometry(.16, 6, 4), EBONY, -.28, -.7, .22, 0);
    for (const s of [-.045, -.015, .015, .045]) v.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(s * 1.1, -.82, .24), new THREE.Vector3(s, 1.9, .26)]), new THREE.LineBasicMaterial({ color: COL.cream })));
    return v;
  }
  const MODELS = {
    viola: g => viola(g),
    successor: g => {
      P(g, box(2.4, 1.6, .3), COL.deep, 0, 1.55, 0); B(g, box(2.1, 1.3, .05), COL.dark, 0, 1.55, .16);
      for (let i = 0; i < 4; i++) B(g, box(1.2 - i * .2, .12, .02), i === 3 ? COL.pink : COL.matcha, -.3 + (-.1 * i), 1.95 - i * .28, .2);
      P(g, box(.3, .55, .25), COL.mid, 0, .45, 0); P(g, box(1.2, .12, .8), COL.mid, 0, .08, 0);
      const v = viola(g, .78); v.position.set(1.15, .5, -.55); v.rotation.y = -.4;
    },
    teraton: g => {
      P(g, box(2.2, 1.9, 1.5), COL.tan, 0, 1.15, 0); P(g, box(1.5, 1.3, 1), COL.tan, 0, 1.1, -1.1, .06); B(g, box(1.75, 1.45, .05), COL.dark, 0, 1.25, .78);
      B(g, ico(.28), COL.matcha, 0, 1.55, .82); B(g, cyl(.22, .3, .6, 6), COL.matcha, 0, 1.0, .82); B(g, box(1.4, .05, .02), COL.pink, 0, .68, .82);
      P(g, cyl(.08, .08, .08, 6), COL.pink, .85, .35, .78); P(g, box(2.4, .2, 1.7), COL.mid, 0, .1, 0);
      P(g, box(1.9, .12, .6), COL.cream, 0, .26, 1.3, 0); B(g, box(1.6, .04, .3), COL.dark, 0, .33, 1.3);
      for (const [x, y, w] of [[0, 1.25, 1.95], [0, 2.18, 1.95]]) P(g, box(w, .1, 1.62), COL.tan, x, y + (y > 2 ? 0 : -1.2), 0, 0);
    },
    gym: g => {
      P(g, box(2.4, .14, 1.6), COL.mid, 0, .08, 0); for (const [x, z] of [[-.7, -.3], [.1, .3], [.7, -.3]]) P(g, box(.5, .12, .5), COL.dark, x, .22, z, 0); P(g, box(1.4, .1, .12), 0xe0b64a, -.2, .2, .62, 0);
      const d = new THREE.Group(); d.position.y = 1.5; d.rotation.set(0, .5, .12); g.add(d);
      P(d, cyl(.1, .1, 2.4, 6), COL.cream, 0, 0, 0, 0).rotation.z = Math.PI / 2;
      for (const x of [-1.05, 1.05]) for (const o of [0, .22]) { const p = P(d, cyl(.55 - o * .6, .55 - o * .6, .2, 8), o ? COL.pink : COL.matcha, x + Math.sign(x) * o * .5, 0, 0, .04); p.rotation.z = Math.PI / 2; }
    },
    paws: g => {
      P(g, ico(.95, 1), COL.pink, 0, .9, 0, .05).scale.set(1, .8, .9);
      [[-.95, 1.65, .3], [-.38, 2.0, .36], [.38, 2.0, .36], [.95, 1.65, .3]].forEach(([x, y, r], i) => P(g, ico(r, 1), COL.pink, x, y - .35, 0, .05).scale.set(1, 1.2, .9));
      P(g, cyl(1.2, 1.3, .14, 8), COL.mid, 0, .07, 0);
    },
    shield: g => {
      const s = new THREE.Shape([new THREE.Vector2(0, 1.3), new THREE.Vector2(1, 1), new THREE.Vector2(1, .1), new THREE.Vector2(.55, -.6), new THREE.Vector2(0, -1.1), new THREE.Vector2(-.55, -.6), new THREE.Vector2(-1, .1), new THREE.Vector2(-1, 1)]);
      const geo = new THREE.ExtrudeGeometry(s, { depth: .3, bevelEnabled: true, bevelThickness: .08, bevelSize: .06, bevelSegments: 1, curveSegments: 1 }); geo.translate(0, 0, -.15);
      P(g, geo, COL.matcha, 0, 1.6, 0, .05, COL.sage); B(g, cyl(.22, .22, .1, 8), COL.dark, 0, 1.85, .42).rotation.x = Math.PI / 2; B(g, box(.14, .5, .06), COL.dark, 0, 1.45, .42);
      P(g, cyl(1.1, 1.2, .14, 8), COL.mid, 0, .07, 0);
    },
    face: g => {
      P(g, ico(1.05, 1), COL.cream, 0, 1.4, 0, .04); B(g, box(.22, .3, .06), COL.dark, -.38, 1.65, .98); B(g, box(.22, .3, .06), COL.dark, .38, 1.65, .98);
      [[-.5, 1.0], [-.25, .88], [0, .84], [.25, .88], [.5, 1.0]].forEach(([x, y]) => B(g, box(.2, .12, .06), COL.pink, x, y + .05, .98));
      for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { B(g, box(.5, .08, .06), COL.matcha, sx * 1.1 - sx * .2, 1.4 + sy * 1.15, 1.05); B(g, box(.08, .5, .06), COL.matcha, sx * 1.3, 1.4 + sy * .95, 1.05); }
      P(g, cyl(.9, 1, .14, 8), COL.mid, 0, .07, 0);
    },
    vinyl: g => {
      [[0, .12, COL.mid], [.0, .32, COL.deep], [0, .52, COL.dark]].forEach(([x, y, c], i) => P(g, cyl(1.25, 1.25, .16, 12), c, x + i * .12, y + .1, i * .15, .03));
      P(g, cyl(.42, .42, .06, 8), COL.pink, .24, .68, .3, 0); B(g, cyl(.06, .06, .08, 6), COL.dark, .24, .72, .3);
      P(g, box(.1, 1.1, .1), COL.cream, 1.2, 1.1, .1, 0).rotation.z = -.5; P(g, ico(.2), COL.matcha, -1.0, 1.6, .3, 0); P(g, ico(.16), COL.pink, -.4, 2.0, .1, 0);
    },
    ship: g => {
      P(g, box(2.6, .5, .9), COL.sage, 0, .45, 0, .05); const bow = P(g, new THREE.ConeGeometry(.55, .9, 4), COL.sage, 1.7, .45, 0, .05); bow.rotation.set(0, Math.PI / 4, -Math.PI / 2); bow.scale.set(1, 1, .8);
      P(g, box(1.0, .5, .7), COL.cream, -.2, .95, 0); P(g, box(.5, .4, .5), COL.cream, -.2, 1.4, 0); P(g, box(.1, .5, .1), COL.deep, -.2, 1.85, 0, 0); B(g, box(.3, .18, .02), COL.pink, -.05, 1.95, 0);
      for (const x of [.9, -1.1]) P(g, cyl(.09, .09, .6, 5), COL.deep, x, .95, 0, 0).rotation.z = Math.PI / 2 - .3;
      P(g, box(3.4, .06, 1.6), COL.mid, 0, .03, 0); for (let i = -1; i <= 1; i++) B(g, box(.02, .02, 1.6), COL.matcha, i * 1.1, .07, 0);
    },
    clip: g => {
      P(g, box(1.7, 2.3, .14), COL.tan, 0, 1.4, 0); P(g, box(1.45, 2.0, .08), COL.cream, 0, 1.4, .1, .03); P(g, box(.7, .3, .16), COL.deep, 0, 2.5, .08, 0);
      B(g, box(.15, .5, .04), COL.matcha, -.3, 1.85, .18).rotation.z = -.7; B(g, box(.15, .9, .04), COL.matcha, .08, 1.95, .18).rotation.z = .6;
      for (let i = 0; i < 3; i++) B(g, box(1.0 - i * .15, .1, .02), i === 2 ? COL.pink : COL.mid, 0, 1.2 - i * .3, .17);
      P(g, cyl(1, 1.1, .12, 8), COL.mid, 0, .06, 0);
    },
    cup: g => {
      P(g, cyl(1.15, .7, 1.0, 9), COL.cream, 0, .6, 0, .04); P(g, cyl(.8, .8, .2, 9), COL.mid, 0, .12, 0, 0); B(g, cyl(1.0, 1.0, .05, 9), COL.matcha, 0, 1.08, 0);
      P(g, cyl(.14, .1, .9, 6), COL.tan, 1.45, .55, .2, .04); P(g, new THREE.ConeGeometry(.3, .6, 6), COL.tan, 1.45, 1.2, .2, .04).rotation.x = Math.PI; B(g, cyl(.04, .04, .06, 4), COL.pink, 0, 1.12, 0);
      P(g, ico(.12), COL.pink, -1.0, 1.8, .3, 0);
    },
    lab: g => {
      P(g, ico(.7, 1), COL.cream, -.5, 1.5, 0, .04); P(g, cyl(.22, .3, .4, 5), COL.cream, -.5, .85, 0, .04); P(g, cyl(.9, 1, .14, 8), COL.mid, -.5, .07, 0);
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28, e = P(g, new THREE.ConeGeometry(.08, .34, 4), COL.pink, -.5 + Math.cos(a) * .72, 1.85 + (i % 2) * .1, Math.sin(a) * .72, 0); e.rotation.set(Math.sin(a) * .9, 0, -Math.cos(a) * .9); }
      P(g, new THREE.SphereGeometry(.6, 7, 5), COL.cream, 1.1, 1.3, .2, .04); B(g, cyl(.32, .32, .1, 8), COL.matcha, 1.1, 1.3, .76).rotation.x = Math.PI / 2; B(g, cyl(.16, .16, .12, 8), COL.dark, 1.1, 1.3, .78).rotation.x = Math.PI / 2;
      P(g, cyl(.9, 1, .14, 8), COL.mid, 1.1, .07, .2);
    },
    mail: g => {
      P(g, box(.22, 1.7, .22), COL.tan, 0, .85, 0); P(g, box(1.5, .9, 1.0), COL.pink, 0, 2.0, 0, .05); P(g, box(1.4, .15, .9), COL.pink, 0, 2.52, 0, .05); B(g, box(1.0, .1, .05), COL.dark, 0, 2.1, .52);
      const f = P(g, box(.08, .7, .3), COL.matcha, .85, 2.35, 0, 0); f.rotation.z = -.2; P(g, cyl(.9, 1, .14, 8), COL.mid, 0, .07, 0);
      P(g, box(.5, .06, .36), COL.cream, -1.1, 1.3, .3, 0).rotation.z = .3;
    },
  };
  const MODEL_BY = Object.fromEntries(channels.map(c => [c.i, MODELS[c.model]]));

  /* ---------- scene ---------- */
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(COL.bg, 11, 24);
  const cam = new THREE.PerspectiveCamera(30, 1, 0.1, 60); cam.position.set(0, 3.0, 9.6); cam.lookAt(0, 1.4, 0);
  scene.add(new THREE.HemisphereLight(0xe9f5db, 0x213327, 1.8));
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.4); sun.position.set(-3, 6, 6); scene.add(sun);
  const stage = new THREE.Group(); scene.add(stage);
  const ped = new THREE.Mesh(lowpoly(cyl(1.3, 1.5, .3, 8), COL.mid, .06), M); ped.position.y = .17; stage.add(ped);
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.4, 1.65, 24), new THREE.MeshBasicMaterial({ color: COL.matcha, side: THREE.DoubleSide, transparent: true, opacity: .45 })); ring.rotation.x = -Math.PI / 2; ring.position.y = .36; stage.add(ring);
  const holder = new THREE.Group(); holder.position.y = .36; stage.add(holder);
  const motes = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(Float32Array.from({ length: 150 }, (_, i) => (i % 3 === 1 ? Math.random() * 5 : (Math.random() - .5) * 8)), 3)), new THREE.PointsMaterial({ color: COL.matcha, size: .05, transparent: true, opacity: .7 })); scene.add(motes);

  function make(i, key) { // key: model builder
    seed = 100 + i * 17; const g = new THREE.Group(); (key || MODEL_BY[i])(g);
    const bb = new THREE.Box3().setFromObject(g), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
    const inner = new THREE.Group(); inner.add(g); g.position.set(-c.x, -bb.min.y, -c.z);
    const out = new THREE.Group(); out.add(inner); out.scale.setScalar(2.2 / Math.max(sz.y, sz.x * 1.05, sz.z * 1.05)); return out;
  }

  /* ---------- 3D thumbnails for the grid (rendered once) ---------- */
  const T = 160; renderer.setSize(T, T, false); renderer.setClearColor(0x000000, 0); ped.visible = ring.visible = motes.visible = false; scene.fog = null;
  const tcam = new THREE.PerspectiveCamera(28, 1, .1, 50); tcam.position.set(1.4, 2.5, 5.2); tcam.lookAt(0, 1.15, 0);
  for (const c of channels) {
    const m = make(c.i); m.rotation.y = -.5; holder.add(m); holder.position.y = 0; renderer.render(scene, tcam);
    const img = new Image(); img.alt = ''; img.src = canvas.toDataURL('image/png'); c.ph.replaceWith(img); holder.remove(m);
  }
  holder.position.y = .36; ped.visible = ring.visible = motes.visible = true; scene.fog = new THREE.Fog(COL.bg, 11, 24);

  /* ---------- main view ---------- */
  let cur = null, curKey = -1, next = null, nextKey = -2, grow = 1, spin = 0;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    const W = 400, H = Math.max(1, Math.round(h / (w / W)));   // render at the DS's own pixel grid
    renderer.setSize(W, H, false); cam.aspect = W / H;
    const pr = $('.plate').getBoundingClientRect(), cr = canvas.getBoundingClientRect(), cy = (pr.top + pr.height / 2 - cr.top) / cr.height;
    cam.zoom = Math.max(.3, (0.95 * pr.height / cr.height) / 0.428); cam.setViewOffset(W, H, 0, (0.5 - cy) * H, W, H); cam.updateProjectionMatrix();
  }
  resizeImpl = resize;
  new ResizeObserver(resize).observe(canvas); renderer.setClearColor(0x000000, 0);

  let last = performance.now(), t = 0, running = false;
  function ease(x) { const c1 = 1.9; return 1 + (c1 + 1) * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); }
  function frame(now) {
    if (paused || document.hidden) { running = false; return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now; if (!reduce) t += dt;
    // swap model: shrink old, then build new and grow it
    const want = next === null ? -1 : next;
    if (curKey !== want) {
      grow = reduce ? 0 : Math.max(0, grow - dt * 6);
      if (grow <= 0) { if (cur) holder.remove(cur); curKey = want; cur = want < 0 ? make(99, MODELS.viola) : make(want); cur.userData.s = cur.scale.x; holder.add(cur); grow = 0; }
    } else grow = Math.min(1, grow + dt * 2.4);
    const sp = spinStart >= 0 ? Math.min(1, (now - spinStart) / 1000) : 0, boost = spinStart >= 0 ? 1 + .45 * sp * sp : appMode ? 1.3 : 1;
    if (cur) { const k = reduce ? 1 : (curKey === want ? ease(grow) : grow); cur.scale.setScalar(cur.userData.s * Math.max(.001, k) * boost); }
    spin += dt * .6; holder.rotation.y = reduce ? -.5 : spin + sp * sp * Math.PI * 6; holder.position.y = .36 + (reduce ? 0 : Math.sin(t * 1.6) * .06);
    ring.material.opacity = .35 + Math.sin(t * 2) * .1; motes.position.y = 0; const p = motes.geometry.attributes.position; for (let i = 0; i < 50; i++) { let y = p.getY(i) + dt * .25; if (y > 5) y = 0; p.setY(i, y); } p.needsUpdate = true;
    renderer.render(scene, cam); requestAnimationFrame(frame);
  }
  frameKick = () => { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
  document.addEventListener('visibilitychange', () => !document.hidden && frameKick());
  setModelImpl = i => { next = i; };
  resize();
  window.__home = { select, channels };
}
function setModel(i) { setModelImpl(i); }
