// 3DS HOME-style dashboard. Content lives in index.html (#plain); this turns it into categories, a row of icon cards, and a detail sheet.
import { renderIcons } from './models.js';
import { skillsView, skillsFor } from './skills.js';

const $ = (s, r = document) => r.querySelector(s);
const reachEl = document.getElementById('reach');
const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

/* ---------- content (read from #plain) ---------- */
// Resume and Skills are apps on HOME: no page section behind them, just an island and what opening them does
const appEl = (model, name, color, blurb, app) => { const el = make('section'); Object.assign(el.dataset, { model, name, short: name, color, blurb }); el.app = app; return el; };
const resumeApp = appEl('resume', 'Resume', '#F4D9A0', '*Experience*, *Projects*, *Education*', () => openResume());
const skillsApp = appEl('skills', 'Skills', '#BDEA9B', '*Experience*, *Projects*, *Skill groups*', () => openSkills());
const els = [...document.querySelectorAll('#s-works .proj'), $('#s-about'), $('#s-contact'), resumeApp, skillsApp];
const items = els.map((el, i) => ({
  i, el, app: el.app, model: el.dataset.model, title: el.dataset.name || el.querySelector('h3').textContent, short: el.dataset.short, color: el.dataset.color || '#cfe1a8', cat: el.dataset.cat || 'me',
  facts: [...el.querySelectorAll('.meta span')].map(s => s.textContent), blurb: el.dataset.blurb || '', link: el.dataset.link || el.querySelector('.links a.btn')?.href || '',
}));
const byId = id => items.find(c => c.el.id === id), byShort = short => items.find(c => c.short === short);
let fid = 100;
const FICON = {
  Experience: '<path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18"/>',
  Projects: '<path d="M14.5 3.5a5 5 0 0 0-4.7 6.6L3 17l4 4 6.9-6.8a5 5 0 0 0 6.6-4.7l-3.4 3.4-3-1-1-3z"/>',
};
const FSHAPE = '<svg class="fshape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8Q0 0 8 0H36Q41 0 43 5L46 13H92Q100 13 100 21V92Q100 100 92 100H8Q0 100 0 92Z" fill="#8fb07a" stroke="#6f8f66" stroke-width="1.4"/><rect x="0" y="21" width="100" height="79" rx="8" fill="#cfe1a8" stroke="#6f8f66" stroke-width="1.4"/><rect x="10" y="28" width="30" height="5" rx="2.5" fill="#6f8f66" fill-opacity=".55"/></svg>';
const folder = (title, kids, color) => ({ folder: true, icon: FICON[title], i: fid++, title, short: title, color, kids, blurb: kids.map(k => `*${k.short}*`).join(', ') });
const featured = [byShort('Memento'), byShort('ProfCheck')];
const top = [byId('s-about'), byShort('Resume'), byShort('Skills'), folder('Experience', items.filter(c => c.cat === 'work'), '#E6AFC2'), ...featured,
  folder('Projects', items.filter(c => ['featured', 'hacks', 'tools'].includes(c.cat) && !featured.includes(c)), '#CFE1A8'), byId('s-contact')];

/* ---------- audio (short UI sounds, unlocked by the first click or key) ---------- */
let actx = null, master = null, muted = false;
try { muted = localStorage.getItem('mute') === '1'; } catch {} // storage can be blocked; the page must still start
function audio() {
  if (!actx) { actx = new (window.AudioContext || window.webkitAudioContext)(); master = actx.createGain(); master.gain.value = muted ? 0 : 1; master.connect(actx.destination); }
  if (actx.state === 'suspended') actx.resume(); return actx;
}
/* 3DS HOME-style sounds: tiny soft blips and a gentle marimba-like boot jingle */
function blip(f0, f1, at, dur, vol, type = 'triangle') {
  const c = audio(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur * 0.8);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master); o.start(t); o.stop(t + dur + 0.03);
}
function mallet(f, at, dur = 0.6, vol = 0.09) { blip(f, f * 0.998, at, dur, vol, 'sine'); blip(f * 4, f * 4, at, dur * 0.12, vol * 0.4, 'sine'); }
const sfx = {
  boot() { [659, 784, 988, 1319].forEach((f, k) => mallet(f, k * 0.12, 0.7)); },
  tick() { blip(1000, 1000, 0, 0.03, 0.05, 'square'); },
  snap() { blip(1250, 950, 0, 0.06, 0.07); },
  select() { blip(700, 1050, 0, 0.09, 0.09); blip(1050, 1400, 0.08, 0.12, 0.08); mallet(1568, 0.17, 0.5, 0.05); },
  back() { blip(900, 560, 0, 0.12, 0.08); },
};
const play = k => { if (!muted && actx) sfx[k](); };
let booted = false;
function firstGesture() { if (booted) return; booted = true; if (!muted) { audio(); sfx.boot(); } }
addEventListener('pointerdown', firstGesture, { once: true }); addEventListener('keydown', firstGesture, { once: true });

/* ---------- the two screens ---------- */
const dash = $('#dash'), topScr = $('#topscr'), bannerEl = $('#banner'), manualEl = $('#manual'), mframe = $('#mframe'), listEl = $('#list'), bodyEl = $('#body'), tocEl = $('#toc'), bubble = $('#bubble');
const G = (p, f = 'currentColor') => `<svg viewBox="0 0 24 24" fill="${f}" aria-hidden="true">${p}</svg>`;
let art = [], icons = [], strips = [], fstrips = {}, stage = null, view = 'row', path = null, sel = 0, mode = 'home', cur = top;
const gcols = () => 5;
const img = (src, cls) => { const e = new Image(); e.alt = ''; e.src = src; if (cls) e.className = cls; return e; };
const iconOf = c => icons[c.i], artOf = c => art[c.i];

/* applets: shortcuts, like the real ones */
// open the tab inside the click itself (blockers refuse delayed window.open), then point it at the URL once the flash has shown
const tab = () => { const w = window.open('', '_blank'); if (w) w.opener = null; return url => { if (!w) { location.href = url; return; } w.location.href = url; if (url.startsWith('mailto')) setTimeout(() => w.close(), 900); }; };
// flash the top screen, then open: cartridges, applets and link cards all leave the page this way. One at a time, so a double click opens one tab
let going = false;
const go = url => { if (going) return; going = true; const nav = tab(), top = document.getElementById('topscr'); top.classList.add('flash'); setTimeout(() => { going = false; top.classList.remove('flash'); nav(url); }, 420); };
const APPLETS = [
  ['Settings and help', '#cfe1a8', G('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'), () => openHelp()],
  ['Chase Beeler', '#e6afc2', G('<circle cx="12" cy="12" r="10"/><circle cx="8.6" cy="10" r="1.5" fill="#142018"/><circle cx="15.4" cy="10" r="1.5" fill="#142018"/><path d="M7.5 14.5c1.2 2.4 7.8 2.4 9 0" stroke="#142018" stroke-width="1.8" fill="none" stroke-linecap="round"/>'), () => goHome(0)],
  ['Skills', '#bdea9b', G('<path d="M12 12 12 4.5M12 12 5.5 16.5M12 12 18.5 16.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="4.5" r="2.2"/><circle cx="5.5" cy="16.5" r="2.2"/><circle cx="18.5" cy="16.5" r="2.2"/><circle cx="12" cy="20.5" r="1.4"/>'), () => openSkills()],
  ['Resume', '#f4d9a0', G('<path d="M6 2h9l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm2 9v2h9v-2zm0 4v2h9v-2zm0-8v2h4V7z" fill-rule="evenodd"/>'), () => openResume()],
  ['Email', '#9fd7e6', G('<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1.5 2.2 7.5 5.6 7.5-5.6" fill-rule="evenodd"/>'), () => go(byId('s-contact').el.querySelector('a[href^="mailto:"]').href)],
  ['GitHub', '#b5c99a', G('<path d="M8 6 2.5 12 8 18M16 6l5.5 6L16 18M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'), () => go('https://github.com/chaseum')],
  ['Sound on', '#f4f1dc', G('<path d="M3 9v6h4l5 4V5L7 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'), () => toggleMute()],
];
const SND_OFF = '<path d="M3 9v6h4l5 4V5L7 9zM16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
const SND_ONP = '<path d="M3 9v6h4l5 4V5L7 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
let sndBtn;
// e.detail > 1 is the rest of a double click
APPLETS.forEach(([label, col, svg, fn]) => { const b = make('button', 'applet'); b.type = 'button'; b.ariaLabel = label; b.dataset.tip = label; b.style.setProperty('--c', col); b.innerHTML = svg; if (label === 'Email' || label === 'GitHub') { b.classList.add('wide'); b.append(make('span', 'lbl', label)); } b.addEventListener('click', e => { if (label.startsWith('Sound')) { fn(); return; } if (e.detail > 1) return; if (mode === 'manual' && label !== 'Email' && label !== 'GitHub') closeManual(); play('select'); fn(); }); if (label.startsWith('Sound')) sndBtn = b; $('#applets').append(b); });
$('#vRow').addEventListener('click', () => setView('row')); $('#vGrid').addEventListener('click', () => setView('grid'));

/* ---------- list (row view or grid view) ---------- */
function build() {
  // rebuilding drops the focused tile or Back button; put keyboard focus back on the selection
  const refocus = listEl.contains(document.activeElement) || document.activeElement === $('#back');
  listEl.replaceChildren(); listEl.className = 'list ' + view;
  const n = gcols(), slots = view === 'grid' ? Math.max(n * 3, Math.ceil(cur.length / n) * n) : cur.length;
  for (let k = 0; k < slots; k++) {
    const li = make('li');
    if (k < cur.length) {
      const c = cur[k], b = make('button', 'tile' + (c.folder ? ' folder' : '')); b.type = 'button'; b.style.setProperty('--c', c.color); b.style.setProperty('--i', k); b.setAttribute('aria-label', c.title);
      if (c.folder && fstrips[c.title]) { const s = make('span', 'spr'); s.style.backgroundImage = `url(${fstrips[c.title]})`; b.append(s); } else if (c.folder) { b.insertAdjacentHTML('beforeend', FSHAPE); const g = make('span', 'ficon'); g.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${c.icon}</svg>`; b.append(g); } else { if (art.length) { const s = make('span', 'spr' + (strips[c.i] ? '' : ' still')); s.dataset.i = c.i; s.style.backgroundImage = `url(${strips[c.i] || artOf(c)})`; b.append(s); b.append(make('span', 'rib', c.short), make('span', 'badge', (c.cat || 'me')[0].toUpperCase()), make('span', 'seal'), make('span', 'code', `CB-${c.short.replace(/[^A-Za-z0-9]/g, '').toUpperCase()}-USA`)); } else b.append(icons.length ? img(iconOf(c)) : make('span', 'ph', c.short[0])); }
      b.addEventListener('click', () => (k === sel ? openItem(c) : select(k)));
      b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !kbd && k !== sel) select(k, false); });
      li.append(b);
    } else li.className = 'ghost';
    listEl.append(li);
  }
  listEl.style.setProperty('--cols', n); 
  $('#back').hidden = !path; for (const [b, v] of [[$('#vRow'), 'row'], [$('#vGrid'), 'grid']]) { b.classList.toggle('on', view === v); b.setAttribute('aria-pressed', String(view === v)); }
  select(Math.min(sel, cur.length - 1), refocus, true);
}
const tilesEl = () => [...listEl.querySelectorAll('.tile')];
function select(k, focus = true, quiet = false) {
  if (k < 0 || k >= cur.length) return; if (!quiet && k !== sel) play('snap'); sel = k;
  tilesEl().forEach((t, i) => { t.classList.toggle('on', i === k); t.tabIndex = i === k ? 0 : -1; });
  bodyEl.style.setProperty('--sel', k); listEl.style.setProperty('--sel', k);
  if (!quiet) { bubble.classList.remove('swing'); void bubble.offsetWidth; bubble.classList.add('swing'); }
  const c = cur[k]; $('#bt').textContent = c.title; $('#more').hidden = !!(c.folder || c.app); bubble.hidden = false; bodyEl.classList.toggle('gridv', view === 'grid');
  $('#edgeL').classList.toggle('off', k === 0); $('#edgeR').classList.toggle('off', k === cur.length - 1);
  banner(c); if (focus) tilesEl()[k]?.focus({ preventScroll: true });
}
const stageCv = make('canvas', 'stage');
bannerEl.addEventListener('click', e => { if (!e.target.closest('a')) openItem(); }); // the blob and its scene open the same thing as the cartridge
function banner(c) {
  bannerEl.replaceChildren(); bannerEl.style.setProperty('--c', c.color); bannerEl.classList.add('isfolder');
  const logo = make('div', 'logo'), h = make('h2'); c.title.split(' ').reduce((l, w) => { const last = l[l.length - 1]; if (last && (last + ' ' + w).length <= 16) l[l.length - 1] = last + ' ' + w; else l.push(w); return l; }, []).forEach((ln, k) => { if (k) h.append(' ', document.createElement('br')); h.append(ln); });
  const bp = make('p'); c.blurb.split('*').forEach((t, i) => bp.append(i % 2 ? make('em', '', t) : t)); bp.prepend(make('b', 'tag', c.short)); for (const k of ['d1', 'd2', 'd3', 'd4']) { const d = make('i', k); d.setAttribute('aria-hidden', 'true'); bp.append(d); } bp.lastChild.textContent = c.folder ? 'Open folder' : 'Open'; logo.append(h, bp); if (c === top[0]) logo.append(reachEl); bannerEl.append(make('div', 'glow'), logo);
  if (stage) { bannerEl.append(stageCv); stage.show(c.folder ? c.kids.slice(0, 4).map(k => k.i) : [c.i], c.folder ? c.title : null); }
  else if (c.folder) { const g = make('div', 'collage'); c.kids.forEach(k => g.append(img(artOf(k)))); bannerEl.append(g); } else if (art.length) bannerEl.append(img(artOf(c), 'art'));
  bannerEl.classList.remove('pop'); void bannerEl.offsetWidth; bannerEl.classList.add('pop');
}
function setView(v) { if (mode === 'manual') closeManual(); if (v === view) return; view = v; play('tick'); build(); }
function enterFolder(c) { path = c; cur = c.kids; sel = 0; play('select'); build(); }
let backTo = null; // Back from a skill opened on the resume returns there
function goBack() { if (mode === 'manual') { const to = backTo; backTo = null; closeManual(); return to?.(); } if (!path) return; const f = path; path = null; cur = top; sel = top.indexOf(f); play('back'); build(); }
function goHome(k) { if (mode === 'manual') closeManual(); path = null; cur = top; sel = k; build(); }

/* ---------- Open: launch the project (or its manual when there's nothing to launch) ---------- */
function openItem(c = cur[sel]) {
  if (mode !== 'home') return;
  if (c.folder) return enterFolder(c);
  if (c.app) return c.app();
  if (!c.link) return openManual(c);
  launch(c);
}
function launch(c) {
  if (going) return;
  const t = tilesEl()[cur.indexOf(c)]; play('select'); t?.classList.add('launch'); setTimeout(() => t?.classList.remove('launch'), 420); go(c.link);
}
// a link shaped like a game card: the project's art on the label, the repo or page underneath
function cart(c, note) { // note: a card with no link, for pages that have nothing to open
  const link = note == null && c.el.querySelector('.links a.btn'); if (!link && note == null) return null;
  const a = make(link ? 'a' : 'div', 'cart'), label = make('span', 'clabel'), words = make('span', 'cwords'), src = c.el.dataset.logo || art.length && artOf(c);
  if (src) label.append(img(src));
  a.append(label, words);
  if (!link) { words.append(make('b', '', c.title), make('span', '', note)); return a; }
  a.href = link.href; a.target = '_blank'; a.rel = 'noopener';
  words.append(make('b', '', link.textContent), make('span', '', new URL(link.href).pathname.split('/').filter(Boolean).pop()));
  a.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (going) return; play('select'); a.classList.add('in'); setTimeout(() => a.classList.remove('in'), 700); go(link.href); });
  return a;
}
// "May – Aug 2026" or "Oct 2026 – present" as a length, counting both ends the way LinkedIn does
function duration(range) {
  const m = /^([A-Z][a-z]{2})(?: (\d{4}))? – (?:present|([A-Z][a-z]{2}) (\d{4}))$/.exec(range); if (!m) return '';
  const at = (mon, y) => +y * 12 + 'JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(mon) / 3, now = new Date();
  const end = m[3] ? at(m[3], m[4]) : now.getFullYear() * 12 + now.getMonth(), n = end - at(m[1], m[2] || m[4]) + 1, y = Math.floor(n / 12), mo = n % 12;
  return n < 1 ? '' : [y && `${y} yr${y > 1 ? 's' : ''}`, mo && `${mo} mo${mo > 1 ? 's' : ''}`].filter(Boolean).join(' ');
}

const glide = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');
/* ---------- Manual: the write-up on the top screen, table of contents on the bottom ---------- */
function sectionsOf(c) {
  const el = c.el, out = [];
  if (el.classList.contains('proj')) {
    out.push({ t: 'Overview', n: [...el.querySelectorAll(':scope > p:not(.meta):not(.links), :scope > ul.impact')] });
    el.querySelectorAll('.case dl > div').forEach(d => out.push({ t: d.querySelector('dt').textContent, n: [d.querySelector('dd')] }));
  } else {
    let g = { t: 'Overview', n: [] }; out.push(g);
    [...el.children].forEach(k => { if (k.tagName === 'H2') return; if (k.tagName === 'H3') { g = { t: k.textContent, n: [] }; out.push(g); } else g.n.push(k); });
  }
  return out.filter(s => s.n.length);
}
function showManual(title, facts, secs, color) {
  backTo = null;
  mode = 'manual'; topScr.classList.add('reading'); dash.classList.add('reading');
  manualEl.replaceChildren(); manualEl.classList.remove('skillmap', 'resume'); manualEl.hidden = false; mframe.hidden = false; bannerEl.hidden = true; manualEl.style.setProperty('--c', color || '#e6afc2'); mframe.style.setProperty('--c', color || '#e6afc2');
  manualEl.append(make('h2', '', title));
  if (facts.length) { const mp = make('p', 'meta'); facts.forEach(t => { mp.append(make('span', '', t)); const d = duration(t); if (d) mp.append(make('span', 'dur', d)); }); [...mp.children].forEach((s, i) => s.style.setProperty('--i', i)); manualEl.append(mp); }
  tocEl.replaceChildren();
  secs.forEach((s, k) => {
    const sec = make('section'); sec.id = 'sec' + k; sec.style.setProperty('--k', k);
    if (s.t !== 'Overview' || secs.length > 1) sec.append(make('h3', '', s.t));
    const bub = make('div', 'bub'); s.n.forEach(n => bub.append(n.isConnected ? n.cloneNode(true) : n)); sec.append(bub); manualEl.append(sec);
    const b = make('button', 'tocrow', s.t); b.type = 'button'; b.addEventListener('click', () => { play('tick'); manualEl.scrollTo({ top: sec.offsetTop - manualEl.offsetTop - 6, behavior: glide() }); bub.classList.remove('pulse'); void bub.offsetWidth; bub.classList.add('pulse'); }); tocEl.append(b);
  });
  const more = () => mframe.classList.toggle('more', manualEl.scrollHeight - manualEl.scrollTop - manualEl.clientHeight > 8); manualEl.onscroll = more; setTimeout(more, 60);
  manualEl.scrollTop = 0; bodyEl.hidden = true; tocEl.hidden = false; $('#open').hidden = true; $('#back').hidden = false; play('select');
  manualEl.focus({ preventScroll: true }); // the tile or button that opened this is now hidden
}
function openManual(c = cur[sel]) {
  if (c.folder || mode !== 'home') return; showManual(c.title, c.facts, sectionsOf(c), c.color);
  history.replaceState(null, '', '#' + c.model);
  if (tocEl.children.length < 2) tocEl.replaceChildren(); // a lone section needs no index
  // the game card sits on the touch screen: a link when there's something to open, otherwise just the card in the slot
  const card = c.el.classList.contains('proj') && (cart(c) || (tocEl.children.length ? null : cart(c, c.facts[0]))); if (card) tocEl.prepend(card);
  const tags = tagRow(c.short, () => openManual(c)); if (tags) manualEl.querySelector('.bub').append(tags);
}
// the skills behind one position or project; each opens it on the wheel, and Back returns here
function tagRow(short, back) {
  const tags = skillsFor(short); if (!tags.length) return null;
  const row = make('p', 'jtags');
  tags.forEach((t, i) => { const b = make('button', 'jtag', t.name); b.type = 'button'; b.style.setProperty('--c', t.color); b.style.setProperty('--i', i); b.title = 'Show in the skill wheel'; b.addEventListener('click', () => { mode = 'home'; history.replaceState(null, '', location.pathname + location.search); openSkills(t.name, short); backTo = back; }); row.append(b); });
  return row;
}
function openSkills(pick, from) {
  if (mode !== 'home') return;
  const proj = Object.fromEntries(items.filter(x => x.el.classList.contains('proj')).map(x => [x.short, {
    title: x.title, cart: () => cart(x), lines: [...x.el.querySelectorAll(':scope > ul.impact li, :scope > p:not(.meta):not(.links), .case dl > div')].filter(n => n.querySelector('dt')?.textContent !== 'Stack').map(n => (n.querySelector('dd') || n).textContent),
  }]));
  const v = skillsView(proj, typeof pick === 'string' ? pick : null, from); showManual('Skills', [], [{ t: 'Skill map', n: [v.graph] }], '#bdea9b'); manualEl.classList.add('skillmap');
  tocEl.replaceChildren(v.nav); history.replaceState(null, '', '#skills');
}
// built from the same entries as the tiles: anything with an impact list is on the resume, in page order
const ICON = {
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  date: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 11h16M9 3v5M15 3v5"/>',
  'Data Console Operator': '<circle cx="12" cy="14" r="7"/><path d="M12 14V10M10 3h4M12 3v4"/>',
  'Lifeguard': '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.8"/><path d="m6 6 3.3 3.3M18 6l-3.300 3.300M6 18l3.300-3.300M18 18l-3.300-3.300"/>',
  'Production Assistant': '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M8.500 21h7"/>',
  school: '<path d="M2 9l10-5 10 5-10 5zM6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500M22 9v6"/>',
};
const icon = (k, cls) => { const e = make('span', cls); e.setAttribute('aria-hidden', 'true'); e.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`; return e; };
function card(pic, title, meta, body, short) {
  const d = make('div', 'job'), head = make('div', 'jhead'), who = make('div'), facts = make('p', 'when'); who.append(make('h4', '', title));
  for (const part of meta) { // each kind gets its own line or icon
    const kind = /\d{4}|present/.test(part) ? 'date' : /, [A-Z]{2}$/.test(part) ? 'pin' : null;
    if (!kind) { who.append(make('p', 'org', part)); continue; }
    const f = make('span', 'fact'), len = duration(part); f.append(icon(kind, 'mini'), part); if (len) f.append(make('span', 'dur', len)); facts.append(f);
  }
  who.append(facts); head.append(pic, who); d.append(head, ...body);
  const tags = short && tagRow(short, openResume); if (tags) d.append(tags);
  return d;
}
function openResume() {
  if (mode !== 'home') return;
  const entry = x => {
    const src = x.el.dataset.logo || art.length && artOf(x), pic = make('span', 'jpic'); pic.append(src ? img(src) : icon('school', 'mini')); // data-logo: an employer's logo file, on the same card
    const link = x.cat !== 'work' && cart(x), body = [x.el.querySelector('.impact').cloneNode(true), ...(link ? [link] : [])];
    return card(pic, x.el.querySelector('h3').textContent, x.cat === 'work' ? x.facts : x.facts.filter(m => /\d{4}/.test(m)), body, x.short);
  };
  const listed = items.filter(x => x.el.querySelector('.impact'));
  const edu = [...byId('s-about').el.querySelectorAll('h3')].find(h => h.textContent === 'Education');
  const school = make('div', 'job'), schoolText = make('div'); for (let n = edu.nextElementSibling; n && n.tagName === 'P'; n = n.nextElementSibling) schoolText.append(n.cloneNode(true));
  const sh = make('div', 'jhead'); sh.append(icon('school', 'jpic'), schoolText); school.append(sh);
  const other = [...document.querySelectorAll('#s-jobs .job')].map(j => { const t = j.querySelector('h4').textContent; return card(icon(t, 'jpic'), t, [...j.querySelectorAll('.when span')].map(s => s.textContent), [j.querySelector('.impact').cloneNode(true)]); });
  showManual('Resume', [], [{ t: 'Experience', n: listed.filter(x => x.cat === 'work').map(entry) }, { t: 'Projects', n: listed.filter(x => x.cat !== 'work').map(entry) }, { t: 'Other work', n: other }, { t: 'Education', n: [school] }], '#f4d9a0'); manualEl.classList.add('resume');
  history.replaceState(null, '', '#resume');
}
function closeManual() {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  mode = 'home'; topScr.classList.remove('reading'); dash.classList.remove('reading'); manualEl.hidden = true; mframe.hidden = true; bannerEl.hidden = false; bodyEl.hidden = false; tocEl.hidden = true; $('#open').hidden = false;
  $('#back').hidden = !path; play('back'); tilesEl()[sel]?.focus({ preventScroll: true });
}
function openHelp() {
  const keys = make('ul', 'keys');
  [['Arrows or WASD', 'Move'], ['Enter', 'Open'], ['M', 'Details'], ['Esc / B', 'Back'], ['V', 'Row or grid view'], ['N', 'Sound on/off']].forEach(([k, t]) => { const li = make('li'); li.append(make('b', '', k), t); keys.append(li); });
  const snd = make('button', 'btn'); snd.type = 'button'; snd.id = 'sndh'; snd.addEventListener('click', toggleMute); // N also toggles, so paintSound keeps the label
  const w = make('div'); w.append(snd);
  const controls = matchMedia('(hover: hover)').matches ? [{ t: 'Controls', n: [keys] }] : []; // no keyboard on a touch screen
  showManual('Settings and help', [], [...controls, { t: 'Sound', n: [w] }]); paintSound();
}
function paintSound() { const h = $('#sndh'); if (h) h.textContent = muted ? 'Sound: off' : 'Sound: on'; if (!sndBtn) return; const t = muted ? 'Sound off' : 'Sound on'; sndBtn.ariaLabel = t; sndBtn.dataset.tip = t; sndBtn.setAttribute('aria-pressed', String(!muted)); sndBtn.classList.toggle('muted', muted); sndBtn.innerHTML = G(muted ? SND_OFF : SND_ONP); }
function toggleMute() {
  muted = !muted; try { localStorage.setItem('mute', muted ? '1' : '0'); } catch {}
  if (master) master.gain.value = muted ? 0 : 1;
  if (!muted) { audio(); sfx.select(); }
  paintSound();
}
paintSound();

$('#open').addEventListener('click', () => openItem());
$('#more').addEventListener('click', () => openManual());
$('#back').addEventListener('click', goBack);
$('#edgeL').addEventListener('click', () => select(sel - 1)); $('#edgeR').addEventListener('click', () => select(sel + 1));

// a ring where the stylus lands, on either screen
addEventListener('pointerdown', e => {
  if (dash.hidden || !e.isPrimary) return; const r = make('i', 'ripple'); r.setAttribute('aria-hidden', 'true'); r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
  r.addEventListener('animationend', () => r.remove()); setTimeout(() => r.remove(), 700); dash.append(r);
});

// the last input wins: after a key press the pointer is ignored (hover can't move the selection) until the mouse actually moves
let kbd = false; const setKbd = v => { if (kbd !== v) { kbd = v; document.body.classList.toggle('kbd', v); } };
addEventListener('pointerdown', () => setKbd(false), true);
addEventListener('touchstart', () => {}, { passive: true }); // iOS only applies :active styles when something listens for touches
addEventListener('keydown', e => {
  if (!e.metaKey && !e.ctrlKey && !e.altKey && e.key.length > 0 && e.key !== 'Shift' && e.key !== 'Control' && e.key !== 'Alt' && e.key !== 'Meta') setKbd(true);
  if (dash.hidden || e.metaKey || e.ctrlKey || e.altKey) return; // hidden: the splash (a key only skips it) or the plain page (keys scroll it)
  const k = e.key;
  // a held key only repeats movement; a held Enter would go through a folder and launch its first project
  if (e.repeat && !/^(Arrow|[wasd]$)/i.test(k)) { if ((k === 'Enter' || k === ' ') && e.target.closest?.('button, a')) e.preventDefault(); return; }
  if (k === 'n' || k === 'N') { toggleMute(); return; }
  if (mode === 'manual') {
    if (k === 'Escape' || k === 'Backspace' || k === 'b' || k === 'B') { e.preventDefault(); closeManual(); }
    else if (k === 'ArrowDown' || k === 's' || k === 'S') { e.preventDefault(); manualEl.scrollBy({ top: 60, behavior: glide() }); } else if (k === 'ArrowUp' || k === 'w' || k === 'W') { e.preventDefault(); manualEl.scrollBy({ top: -60, behavior: glide() }); }
    return;
  }
  const n = gcols(), key = { w: 'ArrowUp', a: 'ArrowLeft', s: 'ArrowDown', d: 'ArrowRight' }[k.toLowerCase()] || k, dir = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: view === 'grid' ? n : 0, ArrowUp: view === 'grid' ? -n : 0 }[key];
  if (dir !== undefined) { e.preventDefault(); if (dir) select(sel + dir); }
  else if (k === 'Enter' || k === ' ') { if (e.target.closest?.('button, a') && !e.target.classList.contains('tile')) return; e.preventDefault(); openItem(); }
  else if (k === 'm' || k === 'M') openManual();
  else if (k === 'v' || k === 'V') setView(view === 'row' ? 'grid' : 'row');
  else if (k === 'Escape' || k === 'Backspace' || k === 'b' || k === 'B') { e.preventDefault(); goBack(); }
  else if (k === '?' || k === 'h' || k === 'H') openHelp();
});
addEventListener('pointermove', e => {
  if (e.pointerType === 'mouse' && (e.movementX || e.movementY)) setKbd(false); topScr.style.setProperty('--px', ((e.clientX / innerWidth - 0.5) * 2).toFixed(3)); topScr.style.setProperty('--py', ((e.clientY / innerHeight - 0.5) * 2).toFixed(3)); stage?.point((e.clientX / innerWidth - 0.5) * 2, (e.clientY / innerHeight - 0.5) * 2); });
let lastCols = gcols(); addEventListener('resize', () => { stage?.size(); if (gcols() !== lastCols) { lastCols = gcols(); build(); } });

/* HUD: clock top-centre, date bottom-right, play coins bottom-left */
const tick = () => { const d = new Date(); $('#time').textContent = `${String(d.getHours()).padStart(2, '0')} ${String(d.getMinutes()).padStart(2, '0')}`; $('#date').textContent = `${d.getMonth() + 1}/${d.getDate()} (${d.toLocaleDateString('en', { weekday: 'short' })})`; }; tick(); setInterval(tick, 20000);
$('#coins').textContent = items.filter(x => !x.app).length;

/* ---------- go ---------- */
(async () => {
  let skip; addEventListener('pointerdown', () => skip?.(), { once: true }); addEventListener('keydown', () => skip?.(), { once: true }); // a tap or key skips the splash wait
  const [r] = await Promise.all([renderIcons(items, top.filter(c => c.folder)), new Promise(res => { skip = res; setTimeout(res, 1500); })]); if (r) { icons = r.icon; art = r.art; strips = r.strip; fstrips = r.fstrip; stage = r.makeStage(stageCv); }
  // folders borrow their kids' icons, so give them a slot in the arrays
  dash.hidden = false; document.documentElement.classList.add('dash-on'); build(); // visible first: the stage canvas needs its real size
  requestAnimationFrame(() => dash.classList.add('in'));
  const want = location.hash.slice(1), linked = items.find(x => !x.app && x.model === want); // every view has a link
  if (want === 'resume') openResume(); else if (want === 'skills') openSkills(); else if (linked) openManual(linked);
  r?.spins((i, url) => document.querySelectorAll(`.spr.still[data-i="${i}"]`).forEach(s => { s.style.backgroundImage = `url(${url})`; s.classList.remove('still'); }));
  const boot = $('#boot'); boot && (boot.classList.add('done'), setTimeout(() => boot.remove(), 600));
})().catch(e => { console.error(e); document.documentElement.classList.add('plain-view'); }); // never leave visitors on the splash
