/* Skills map: every skill is tied to the projects that used it. Names must match data-short in index.html. */
const CATS = [['Languages', '#d98fa9'], ['Backend & Cloud', '#7fa65a'], ['ML & Vision', '#b89a55'], ['Apps & Web', '#5f8f8a'], ['Research & Sensing', '#9a7bb0']];
const WORK = ['CED Intern', 'Optometry RA', 'Thesis']; // job or research lab
// category → sub-area → [skill, projects]. Project names are the data-short values in index.html.
const R = 'Optometry RA', T = 'Thesis', C = 'CED Intern', PF = 'ProfCheck', M = 'Memento', TE = 'Teraton', SU = 'Successor', PP = 'PocketPaws', E = 'Emotion', SI = 'Sifter';
const MAP = [
  { 'Systems': [['Python', [R, T, M, E, SI, PP]], ['C#', [C]], ['Java', ['Battleship']]], 'Web & data': [['JavaScript', [PF, SU, TE]], ['TypeScript', [C, PP]], ['SQL', [C, M]]] },
  { 'Messaging': [['SNS/SQS FIFO', [C]], ['S3 claim check', [C]], ['Load benchmarking', [C]]],
    'Services': [['.NET', [C]], ['FastAPI', [SI, PP]], ['REST APIs', [C, PP]], ['API gateway', [PP]], ['OAuth PKCE', [SI]]],
    'Data stores': [['SQL Server', [C]], ['SQLite', [M]], ['Supabase', [TE]], ['Row-level security', [TE]]],
    'Cloud': [['AWS', [C, PP]], ['S3', [C, PP]], ['CloudWatch', [C]], ['Docker', [C]], ['Vercel', ['Gym&I']]] },
  { 'Vision': [['OpenCV', [M, T, E]], ['YOLO', [M, T]], ['Pose tracking', [T]], ['Face detection', [E]]],
    'Models': [['TensorFlow', [E]], ['MobileNetV2', [E]], ['Custom CNN', [E]], ['scikit-learn', [SI]]],
    'Evaluation': [['Leave-one-duo-out', [T]], ['Ablations', [T]]] },
  { 'Frontend': [['React', [C, PP]], ['Next.js', ['SeKeyity']]],
    'Extensions': [['Chrome extension APIs', [PF]], ['MutationObserver', [PF]], ['Request dedup', [PF]]],
    '3D & games': [['three.js', [SU, TE]], ['CSS3DRenderer', [TE]], ['Marching cubes', [TE]], ['Web Audio', [SU]]],
    'Native': [['SwiftUI', ['Gym&I', PP]], ['JavaFX', ['Battleship']]] },
  { 'Motion capture': [['OptiTrack', [R]], ['Motive', [R]], ['eSync + PoE setup', [R]]],
    'Signals': [['EEG', [T]], ['Lab Streaming Layer', [R]], ['NatNet', [R]]],
    'Devices': [['Pupil Labs Neon', [R]], ['Raspberry Pi', ['Gym&I']]] },
];
const DATA = MAP.flatMap((areas, cat) => Object.entries(areas).flatMap(([area, list]) => [
  [area, cat, null, [...new Set(list.flatMap(x => x[1]))]], ...list.map(([name, projects]) => [name, cat, area, projects]),
]));
const skills = DATA.map(([name, cat, parent, projects]) => ({ name, cat, parent, projects, tier: projects.some(p => WORK.includes(p)) ? 'work' : 'project' }));
const by = Object.fromEntries(skills.map(s => [s.name, s]));
skills.forEach(s => { s.kids = skills.filter(k => k.parent === s.name); });
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; if (parent) parent.append(e); return e; };
const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const TIER = { work: 'Used on the job or in research', project: 'Used in a project' };

const ROLES = {
  'Optometry RA': 'Undergraduate Research Assistant, UH College of Optometry',
  'Thesis': 'Student researcher, UH Honors thesis',
  'CED Intern': 'SDE Intern, Consolidated Electrical Distributors',
};

// the specific skills behind one job or project, in category order, for the resume's tags
export const skillsFor = short => skills.filter(s => s.parent && s.projects.includes(short)).map(s => ({ name: s.name, color: CATS[s.cat][1] }));

/* proj: { [data-short]: { title, color } } */
export function skillsView(proj, pick0) {
  let view = matchMedia('(max-aspect-ratio: 1/1), (max-width: 700px)').matches ? 'list' : 'wheel', sel = by[pick0] ? { t: 'skill', k: pick0 } : null, tier = 'all';
  const root = h('div', 'sk live');

  const bar = h('div', 'sk-bar');
  const views = h('div', 'sk-views');
  [['list', 'List'], ['wheel', 'Wheel'], ['tree', 'Tree']].forEach(([v, t]) => { const b = h('button', 'sk-chip', t); b.type = 'button'; b.dataset.view = v; views.append(b); });
  const tiers = h('div', 'sk-views');
  [['all', 'All'], ['work', 'Job & research'], ['project', 'Projects']].forEach(([v, t]) => { const b = h('button', 'sk-chip', t); b.type = 'button'; b.dataset.tier = v; tiers.append(b); });
  bar.append(views, tiers);
  const cats = h('div', 'sk-cats');
  CATS.forEach(([n, c], i) => { const b = h('button', 'sk-chip sk-cat', n); b.type = 'button'; b.dataset.t = 'cat'; b.dataset.k = String(i); b.style.setProperty('--c', c); cats.append(b); });
  const stage = h('div', 'sk-stage');
  const detail = h('div', 'sk-detail'); detail.setAttribute('aria-live', 'polite');
  root.append(bar, cats, stage, detail);

  /* ----- lit set ----- */
  const lit = () => {
    if (!sel) return null;
    const set = new Set();
    const up = s => { while (s) { set.add(s.name); s = by[s.parent]; } };
    const down = s => s.kids.forEach(k => { set.add(k.name); down(k); });
    if (sel.t === 'skill') { up(by[sel.k]); down(by[sel.k]); }
    else if (sel.t === 'project') skills.filter(s => s.projects.includes(sel.k)).forEach(up);
    else skills.filter(s => s.cat === +sel.k).forEach(s => set.add(s.name));
    return set;
  };
  const paint = () => {
    const rel = lit();
    const on = s => (!rel || rel.has(s.name)) && (tier === 'all' || s.tier === tier);
    stage.querySelectorAll('[data-k]').forEach(g => { const s = by[g.dataset.k]; g.classList.toggle('dim', !on(s)); g.classList.toggle('sel', !!sel && sel.t === 'skill' && sel.k === s.name); });
    stage.querySelectorAll('[data-e]').forEach(p => p.classList.toggle('dim', !on(by[p.dataset.e]) || (by[p.dataset.e].parent && !on(by[by[p.dataset.e].parent]))));
    root.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    root.querySelectorAll('[data-tier]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tier === tier)));
    root.querySelectorAll('.sk-cat').forEach(b => b.setAttribute('aria-pressed', String(!!sel && sel.t === 'cat' && sel.k === b.dataset.k)));
    paintDetail();
    if (view === 'list') { const at = sel && sel.t === 'skill' && stage.querySelector(`[data-k="${CSS.escape(sel.k)}"]`)?.closest('.sk-area'); if (at) at.after(detail); else root.append(detail); }
  };

  const pjBtn = k => { const p = proj[k] || { title: k, color: '#cfe1a8' }; const b = h('button', 'sk-pj', p.title); b.type = 'button'; b.dataset.t = 'project'; b.dataset.k = k; b.style.setProperty('--c', p.color); return b; };
  const skBtn = s => { const b = h('button', 'sk-pj', s.name); b.type = 'button'; b.dataset.t = 'skill'; b.dataset.k = s.name; b.style.setProperty('--c', CATS[s.cat][1]); return b; };
  const row = (label, items) => { if (!items.length) return; const r = h('p', 'sk-row'); r.append(h('span', 'sk-lab', label), ...items); detail.append(r); };
  const paintDetail = () => {
    detail.replaceChildren();
    if (!sel) { detail.append(h('p', 'sk-hint', 'Select a skill to see where I used it, or a project to see what it used. Dark ring: used on the job or in research.')); return; }
    const head = h('p', 'sk-head');
    if (sel.t === 'skill') {
      const s = by[sel.k]; head.append(h('b', '', s.name), ` · ${CATS[s.cat][0]} · ${TIER[s.tier]}`); detail.append(head);
      if (s.parent) detail.append(h('p', 'sk-note', `Part of ${s.parent}`));
      row('Branches into', s.kids.map(skBtn));
      row('Roles', s.projects.filter(k => ROLES[k]).map(k => { const b = pjBtn(k); b.textContent = ROLES[k]; return b; }));
      row('Projects', s.projects.filter(k => !ROLES[k]).map(pjBtn));
    } else if (sel.t === 'project') {
      const p = proj[sel.k] || { title: sel.k }; head.append(h('b', '', ROLES[sel.k] || p.title), ' · skills used'); detail.append(head);
      row('Skills', skills.filter(s => s.projects.includes(sel.k)).map(skBtn));
    } else { head.append(h('b', '', CATS[+sel.k][0]), ` · ${skills.filter(s => s.cat === +sel.k).length} skills`); detail.append(head); }
    const c = h('button', 'sk-chip', 'Clear'); c.type = 'button'; c.dataset.t = 'clear'; detail.append(c);
  };

  /* ----- drawing ----- */
  const radius = s => 6 + 2.4 * Math.min(s.projects.length, 4);
  const node = (g, s, x, y, labelAt) => {
    const n = el('g', { class: 'sknode', 'data-k': s.name, 'data-t': 'skill', tabindex: 0, role: 'button', 'aria-label': `${s.name}, ${CATS[s.cat][0]}, used in ${s.projects.length} project${s.projects.length > 1 ? 's' : ''}` }, g);
    el('circle', { cx: x, cy: y, r: radius(s), fill: CATS[s.cat][1], class: s.tier === 'work' ? 'work' : '' }, n);
    labelAt(n);
    return n;
  };
  const FULL = [-60, -60, 1120, 1120];
  const wheel = () => {
    const svg = el('svg', { viewBox: FULL.join(' '), role: 'group', 'aria-label': 'Skill wheel', class: 'wheel' });
    const cx = 500, cy = 500, pos = {};
    const leaves = skills.filter(s => s.parent), step = 360 / (leaves.length + CATS.length); // one empty slot between categories
    let slot = .5;
    const at = (r, deg) => { const a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a), a]; };
    CATS.forEach(([n, col], ci) => {
      const first = slot, areas = skills.filter(s => s.cat === ci && !s.parent);
      areas.forEach(area => {
        const from = slot;
        area.kids.forEach((k, j) => { pos[k.name] = at(345, -90 + slot++ * step); });
        pos[area.name] = at(165, -90 + (from + slot - 1) / 2 * step);
      });
      const mid = -90 + (first + slot - 1) / 2 * step;
      pos['cat' + ci] = [...at(100, mid), col, n.split(' & ')[0]];
      slot++;
    });
    CATS.forEach((c, ci) => { const [x, y] = pos['cat' + ci]; el('line', { x1: cx, y1: cy, x2: x, y2: y, stroke: c[1], 'stroke-width': 3, 'stroke-opacity': .5 }, svg); });
    skills.forEach(s => { const [x, y] = pos[s.name]; const [px, py] = s.parent ? pos[s.parent] : pos['cat' + s.cat]; el('line', { x1: px, y1: py, x2: x, y2: y, stroke: CATS[s.cat][1], 'stroke-width': 2, 'stroke-opacity': .5, 'data-e': s.name }, svg); });
    CATS.forEach((c, ci) => { const [x, y, , col] = pos['cat' + ci]; el('circle', { cx: x, cy: y, r: 16, fill: col, class: 'hub' }, svg); });
    skills.forEach(s => {
      const [x, y, a] = pos[s.name], deg = a * 180 / Math.PI, flip = Math.cos(a) < 0, off = radius(s) + 5;
      node(svg, s, x, y, n => el('text', { transform: `translate(${x} ${y}) rotate(${flip ? deg + 180 : deg})`, x: flip ? -off : off, y: 4, 'text-anchor': flip ? 'end' : 'start', class: s.parent ? 'leaf' : 'area' }, n, s.name));
    });
    el('circle', { cx, cy, r: 48, class: 'core' }, svg); el('text', { x: cx, y: cy + 6, 'text-anchor': 'middle', class: 'core-t' }, svg, 'Chase');
    return zoomable(svg);
  };
  // drag to pan; the buttons, pinch or ctrl+scroll zoom
  const zoomable = svg => {
    let box = [...FULL], from = null, moved = false;
    const set = () => svg.setAttribute('viewBox', box.join(' '));
    const zoom = f => { const w = Math.min(FULL[2], Math.max(300, box[2] * f)); box = w === FULL[2] ? [...FULL] : [box[0] + (box[2] - w) / 2, box[1] + (box[3] - w) / 2, w, w]; set(); svg.classList.toggle('zoomed', w < FULL[2]); };
    svg.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.15 : .87); }, { passive: false });
    svg.addEventListener('pointerdown', e => { from = [e.clientX, e.clientY]; moved = false; });
    svg.addEventListener('pointermove', e => {
      if (!from || box[2] === FULL[2]) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; if (!moved && Math.hypot(dx, dy) < 5) return;
      moved = true; const k = box[2] / svg.getBoundingClientRect().width; box[0] -= dx * k; box[1] -= dy * k; from = [e.clientX, e.clientY]; set();
    });
    addEventListener('pointerup', () => { from = null; });
    svg.addEventListener('click', e => { if (moved) e.stopPropagation(); }); // a drag is not a pick
    svg.frame = pts => {
      if (!pts) { box = [...FULL]; } else {
        const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2;
        const w = Math.min(FULL[2], Math.max(420, Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) + 260)); box = w === FULL[2] ? [...FULL] : [mx - w / 2, my - w / 2, w, w];
      }
      set(); svg.classList.toggle('zoomed', box[2] < FULL[2]);
    };
    const wrap = h('div', 'sk-zoom'), bar = h('div', 'sk-zbar');
    [['+', 'Zoom in', .7], ['−', 'Zoom out', 1.43]].forEach(([t, label, f]) => { const b = h('button', 'sk-chip', t); b.type = 'button'; b.ariaLabel = label; b.addEventListener('click', () => zoom(f)); bar.append(b); });
    wrap.append(svg, bar); return wrap;
  };
  const tree = () => {
    const ROW = 27, X = [48, 190, 360, 520];
    let row = 0; const y = {}; const depth = {};
    const place = (s, d) => { depth[s.name] = d; if (!s.kids.length) { y[s.name] = row++ * ROW; } else { s.kids.forEach(k => place(k, d + 1)); y[s.name] = (y[s.kids[0].name] + y[s.kids[s.kids.length - 1].name]) / 2; } };
    const cy = {};
    CATS.forEach((c, ci) => { skills.filter(s => s.cat === ci && !s.parent).forEach(s => place(s, 2)); const mine = skills.filter(s => s.cat === ci && !s.parent); cy[ci] = (y[mine[0].name] + y[mine[mine.length - 1].name]) / 2; row += .6; });
    const H = row * ROW + 20, svg = el('svg', { viewBox: `0 0 700 ${H + 20}`, role: 'group', 'aria-label': 'Skill tree' });
    const g = el('g', { transform: 'translate(0 20)' }, svg);
    const curve = (x1, y1, x2, y2, col, e) => el('path', { d: `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`, fill: 'none', stroke: col, 'stroke-width': 2, 'stroke-opacity': .6, ...(e ? { 'data-e': e } : {}) }, g);
    const rootY = (cy[0] + cy[4]) / 2;
    CATS.forEach(([, col], ci) => { curve(X[0], rootY, X[1], cy[ci], col); });
    skills.forEach(s => { const d = depth[s.name], col = CATS[s.cat][1]; if (d === 2) curve(X[1], cy[s.cat], X[2], y[s.name], col, s.name); else curve(X[d - 1], y[s.parent], X[d], y[s.name], col, s.name); });
    CATS.forEach(([n, col], ci) => { el('circle', { cx: X[1], cy: cy[ci], r: 10, fill: col, class: 'hub' }, g); const b = el('g', { 'data-cat': ci, class: 'catlab' }, g); el('text', { x: X[1] - 16, y: cy[ci] + 5, 'text-anchor': 'end' }, b, n.split(' & ')[0].replace('Research', 'Research')); });
    el('circle', { cx: X[0], cy: rootY, r: 24, class: 'core' }, g); el('text', { x: X[0], y: rootY + 5, 'text-anchor': 'middle', class: 'core-t' }, g, 'Chase');
    skills.forEach(s => { const d = depth[s.name]; node(g, s, X[d], y[s.name], n => el('text', { x: X[d] + radius(s) + 7, y: y[s.name] + 5 }, n, s.name)); });
    return svg;
  };
  const chips = () => {
    const box = h('div', 'sk-lists');
    CATS.forEach(([n, col], ci) => {
      const sec = h('section'); sec.style.setProperty('--c', col); sec.append(h('h4', '', n));
      skills.filter(s => s.cat === ci && !s.parent).forEach(area => {
        const r = h('div', 'sk-area'), kids = h('div', 'sk-kids');
        [area, ...area.kids].forEach((s, i) => { const b = h('button', i ? 'sk-pj' : 'sk-pj sk-head-chip', s.name); b.type = 'button'; b.dataset.t = 'skill'; b.dataset.k = s.name; b.style.setProperty('--c', col); (i ? kids : r).append(b); });
        r.append(kids); sec.append(r);
      });
      box.append(sec);
    });
    return box;
  };
  const draw = () => { detail.remove(); root.classList.toggle('list-view', view === 'list'); stage.replaceChildren(view === 'list' ? chips() : view === 'wheel' ? wheel() : tree()); root.append(detail); paint(); if (sel) frame(); };

  /* ----- input ----- */
  const frame = () => {
    const svg = stage.querySelector('svg.wheel'); if (!svg) return;
    const set = lit();
    svg.frame(set && [...svg.querySelectorAll('.sknode')].filter(n => set.has(n.dataset.k)).map(n => [+n.firstChild.getAttribute('cx'), +n.firstChild.getAttribute('cy')]));
  };
  const pick = (t, k) => { sel = sel && sel.t === t && sel.k === k ? null : { t, k }; paint(); frame(); if (sel) detail.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-view],[data-tier],[data-t]'); if (!b || !root.contains(b)) return;
    if (b.dataset.view) { view = b.dataset.view; draw(); } else if (b.dataset.tier) { tier = b.dataset.tier; paint(); } else if (b.dataset.t === 'clear') { sel = null; paint(); frame(); } else pick(b.dataset.t, b.dataset.k);
  });
  root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.sknode')) { e.preventDefault(); e.stopPropagation(); e.target.closest('.sknode').dispatchEvent(new Event('click', { bubbles: true })); } });
  draw();
  if (sel) setTimeout(() => detail.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 700); // once the panel has popped in

  /* plain list for the second section (readable without the diagram) */
  const list = h('div', 'sk-list');
  CATS.forEach(([n], ci) => { const p = h('p', 'chips'); p.append(h('b', 'sk-lab', n)); skills.filter(s => s.cat === ci).forEach(s => p.append(h('span', '', s.name))); list.append(p); });
  return { graph: root, list };
}
