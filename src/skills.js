/* Skills map: every skill is tied to the projects that used it. Names must match data-short in index.html. */
const CATS = [['Languages', '#d98fa9'], ['Backend & Cloud', '#7fa65a'], ['ML & Vision', '#b89a55'], ['Apps & Web', '#5f8f8a'], ['Research & Sensing', '#9a7bb0']];
const WORK = ['CED Intern', 'Optometry RA', 'Thesis']; // job or research lab
// [name, category, parent skill (same category), projects]
const DATA = [
  ['Python', 0, null, ['Optometry RA', 'Thesis', 'Memento', 'Emotion', 'Sifter', 'PocketPaws']],
  ['C#', 0, null, ['CED Intern']],
  ['JavaScript', 0, null, ['ProfCheck', 'Successor', 'Teraton']],
  ['TypeScript', 0, null, ['CED Intern', 'PocketPaws']],
  ['SQL', 0, null, ['CED Intern', 'Memento']],
  ['Java', 0, null, ['Battleship']],
  ['.NET', 1, null, ['CED Intern']],
  ['SQL Server', 1, null, ['CED Intern']],
  ['AWS', 1, null, ['CED Intern', 'PocketPaws']],
  ['SNS/SQS', 1, 'AWS', ['CED Intern']],
  ['S3', 1, 'AWS', ['CED Intern', 'PocketPaws']],
  ['CloudWatch', 1, 'AWS', ['CED Intern']],
  ['Docker', 1, null, ['CED Intern']],
  ['FastAPI', 1, null, ['Sifter', 'PocketPaws']],
  ['REST APIs', 1, null, ['CED Intern', 'PocketPaws']],
  ['Supabase', 1, null, ['Teraton']],
  ['Vercel', 1, null, ['Gym&I']],
  ['OpenCV', 2, null, ['Memento', 'Thesis', 'Emotion']],
  ['YOLO', 2, 'OpenCV', ['Memento', 'Thesis']],
  ['TensorFlow', 2, null, ['Emotion']],
  ['scikit-learn', 2, null, ['Sifter']],
  ['React', 3, null, ['CED Intern', 'PocketPaws']],
  ['Next.js', 3, 'React', ['SeKeyity']],
  ['SwiftUI', 3, null, ['Gym&I', 'PocketPaws']],
  ['three.js', 3, null, ['Successor', 'Teraton']],
  ['Web Audio', 3, null, ['Successor']],
  ['JavaFX', 3, null, ['Battleship']],
  ['Chrome extension APIs', 3, null, ['ProfCheck']],
  ['OptiTrack', 4, null, ['Optometry RA']],
  ['Motive', 4, 'OptiTrack', ['Optometry RA']],
  ['Pupil Labs Neon', 4, null, ['Optometry RA']],
  ['Lab Streaming Layer', 4, null, ['Optometry RA']],
  ['EEG', 4, null, ['Thesis']],
  ['Raspberry Pi', 4, null, ['Gym&I']],
];
const skills = DATA.map(([name, cat, parent, projects]) => ({ name, cat, parent, projects, tier: projects.some(p => WORK.includes(p)) ? 'work' : 'project' }));
const by = Object.fromEntries(skills.map(s => [s.name, s]));
skills.forEach(s => { s.kids = skills.filter(k => k.parent === s.name); });
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; if (parent) parent.append(e); return e; };
const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const TIER = { work: 'Used on the job or in research', project: 'Used in a project' };

/* proj: { [data-short]: { title, color } } */
export function skillsView(proj) {
  let view = 'wheel', sel = null, tier = 'all';
  const root = h('div', 'sk live');

  const bar = h('div', 'sk-bar');
  const views = h('div', 'sk-views');
  [['wheel', 'Wheel'], ['tree', 'Tree']].forEach(([v, t]) => { const b = h('button', 'sk-chip', t); b.type = 'button'; b.dataset.view = v; views.append(b); });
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
  };

  const pjBtn = k => { const p = proj[k] || { title: k, color: '#cfe1a8' }; const b = h('button', 'sk-pj', p.title); b.type = 'button'; b.dataset.t = 'project'; b.dataset.k = k; b.style.setProperty('--c', p.color); return b; };
  const paintDetail = () => {
    detail.replaceChildren();
    if (!sel) { detail.append(h('p', 'sk-hint', 'Select a skill to see where I used it, or a project to see what it used. Dark ring: used on the job or in research.')); return; }
    const head = h('p', 'sk-head');
    if (sel.t === 'skill') {
      const s = by[sel.k]; head.append(h('b', '', s.name), ` · ${CATS[s.cat][0]} · ${TIER[s.tier]}`); detail.append(head);
      if (s.parent) detail.append(h('p', 'sk-note', `Part of ${s.parent}`));
      const row = h('p', 'sk-row'); row.append(h('span', 'sk-lab', 'Used in')); s.projects.forEach(p => row.append(pjBtn(p))); detail.append(row);
    } else if (sel.t === 'project') {
      const p = proj[sel.k] || { title: sel.k }; head.append(h('b', '', p.title), ' · skills used'); detail.append(head);
      const row = h('p', 'sk-row'); skills.filter(s => s.projects.includes(sel.k)).forEach(s => { const b = h('button', 'sk-pj', s.name); b.type = 'button'; b.dataset.t = 'skill'; b.dataset.k = s.name; b.style.setProperty('--c', CATS[s.cat][1]); row.append(b); }); detail.append(row);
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
  const wheel = () => {
    const svg = el('svg', { viewBox: '40 30 700 700', role: 'group', 'aria-label': 'Skill wheel', class: 'wheel' });
    const cx = 390, cy = 380, RH = 80, RINGS = [150, 205];
    CATS.forEach(([, col], ci) => {
      const a0 = (-90 + ci * 72) * Math.PI / 180, a1 = a0 + 72 * Math.PI / 180, r0 = 52, r1 = 312;
      const P = (r, a) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
      el('path', { d: `M${P(r0, a0)}L${P(r1, a0)}A${r1} ${r1} 0 0 1 ${P(r1, a1)}L${P(r0, a1)}A${r0} ${r0} 0 0 0 ${P(r0, a0)}Z`, fill: col, 'fill-opacity': .1 }, svg);
    });
    const pos = {};
    CATS.forEach(([, col], ci) => {
      const mine = skills.filter(s => s.cat === ci), a0 = -90 + ci * 72, hub = (a0 + 36) * Math.PI / 180;
      const hx = cx + RH * Math.cos(hub), hy = cy + RH * Math.sin(hub);
      pos['cat' + ci] = [hx, hy, col]; el('line', { x1: cx, y1: cy, x2: hx, y2: hy, stroke: col, 'stroke-width': 3, 'stroke-opacity': .5 }, svg);
      const ordered = []; mine.filter(s => !s.parent).forEach(s => { ordered.push(s, ...mine.filter(k => k.parent === s.name)); });
      ordered.forEach((s, k) => { const a = (a0 + (k + .5) * 72 / ordered.length) * Math.PI / 180; const r = RINGS[k % 2]; pos[s.name] = [cx + r * Math.cos(a), cy + r * Math.sin(a), a, col]; });
    });
    skills.forEach(s => { const [x, y, , col] = pos[s.name]; const [px, py] = s.parent ? pos[s.parent] : pos['cat' + s.cat]; el('line', { x1: px, y1: py, x2: x, y2: y, stroke: col, 'stroke-width': 2, 'stroke-opacity': .55, 'data-e': s.name }, svg); });
    CATS.forEach((c, ci) => { const [x, y, col] = pos['cat' + ci]; el('circle', { cx: x, cy: y, r: 13, fill: col, class: 'hub' }, svg); });
    skills.forEach(s => {
      const [x, y, a] = pos[s.name], deg = a * 180 / Math.PI, flip = Math.cos(a) < 0, off = radius(s) + 7;
      node(svg, s, x, y, n => { const t = el('text', { transform: `translate(${x} ${y}) rotate(${flip ? deg + 180 : deg})`, x: flip ? -off : off, y: 5, 'text-anchor': flip ? 'end' : 'start' }, n, s.name); });
    });
    el('circle', { cx, cy, r: 40, class: 'core' }, svg); el('text', { x: cx, y: cy + 5, 'text-anchor': 'middle', class: 'core-t' }, svg, 'Chase');
    return svg;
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
  const draw = () => { stage.replaceChildren(view === 'wheel' ? wheel() : tree()); paint(); };

  /* ----- input ----- */
  const pick = (t, k) => { sel = sel && sel.t === t && sel.k === k ? null : { t, k }; paint(); };
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-view],[data-tier],[data-t]'); if (!b || !root.contains(b)) return;
    if (b.dataset.view) { view = b.dataset.view; draw(); } else if (b.dataset.tier) { tier = b.dataset.tier; paint(); } else if (b.dataset.t === 'clear') { sel = null; paint(); } else pick(b.dataset.t, b.dataset.k);
  });
  root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.sknode')) { e.preventDefault(); e.stopPropagation(); e.target.closest('.sknode').dispatchEvent(new Event('click', { bubbles: true })); } });
  draw();

  /* plain list for the second section (readable without the diagram) */
  const list = h('div', 'sk-list');
  CATS.forEach(([n], ci) => { const p = h('p', 'chips'); p.append(h('b', 'sk-lab', n)); skills.filter(s => s.cat === ci).forEach(s => p.append(h('span', '', s.name))); list.append(p); });
  return { graph: root, list };
}
