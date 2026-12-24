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

// each role's button label and highlight color on the wheel
const MARK = { 'Optometry RA': ['Research', '#d6336c'], 'Thesis': ['Thesis', '#e8770c'], 'CED Intern': ['Intern', '#1c7ed6'] };
const ROLES = {
  'Optometry RA': 'Undergraduate Research Assistant, UH College of Optometry',
  'Thesis': 'Student researcher, UH Honors thesis',
  'CED Intern': 'SDE Intern, Consolidated Electrical Distributors',
};

// the specific skills behind one job or project, in category order, for the resume's tags
export const skillsFor = short => skills.filter(s => s.parent && s.projects.includes(short)).map(s => ({ name: s.name, color: CATS[s.cat][1] }));

/* proj: { [data-short]: { title, color } } */
export function skillsView(proj, pick0) {
  // one wheel. Picking a group or skill turns that group to face right (its labels read level) and zooms to it.
  // Phones open already zoomed on the first group, because the whole wheel is too small to read there.
  const small = matchMedia('(max-aspect-ratio: 1/1), (max-width: 700px)').matches;
  let sel = by[pick0] ? { t: 'skill', k: pick0 } : small ? { t: 'cat', k: '0' } : null;
  const root = h('div', 'sk live');
  const nav = h('div', 'sk-nav'); // roles and skill groups, shown on the bottom screen
  const tab = (row, t, k, n, c) => { const b = h('button', 'tocrow sk-group', n); b.type = 'button'; b.dataset.t = t; b.dataset.k = k; b.style.setProperty('--c', c); row.append(b); };
  const roles = h('div', 'sk-roles'), groups = h('div', 'sk-groups');
  Object.entries(MARK).forEach(([k, [n, c]]) => tab(roles, 'project', k, n, c));
  CATS.forEach(([n, c], i) => tab(groups, 'cat', String(i), n, c));
  tab(groups, 'clear', '', 'Whole wheel', '#e9f5db');
  nav.append(h('p', 'tochead', 'Roles'), roles, h('p', 'tochead', 'Skill groups'), groups);
  const stage = h('div', 'sk-stage'), detail = h('div', 'sk-detail'); detail.setAttribute('aria-live', 'polite');
  root.append(stage, detail);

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
    const rel = lit(), on = s => !rel || rel.has(s.name);
    stage.querySelectorAll('[data-k]').forEach(g => { g.classList.toggle('dim', !on(by[g.dataset.k])); g.classList.toggle('sel', !!sel && sel.t === 'skill' && sel.k === g.dataset.k); });
    stage.querySelectorAll('[data-e]').forEach(q => q.classList.toggle('dim', !on(by[q.dataset.e])));
    nav.querySelectorAll('.sk-group').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === 'clear' ? !sel : !!sel && sel.t === b.dataset.t && sel.k === b.dataset.k)));
    // a picked role repaints the skills it used, and the branches leading to them, in its own color
    const mark = sel?.t === 'project' && MARK[sel.k]?.[1]; root.classList.toggle('role', !!mark);
    if (mark) {
      const cats = new Set([...rel].map(n => by[n].cat));
      stage.querySelectorAll('[data-k]:not(.dim) circle').forEach(q => q.setAttribute('fill', mark));
      stage.querySelectorAll('[data-e]:not(.dim)').forEach(q => { q.setAttribute('stroke', mark); q.setAttribute('stroke-width', 5); q.setAttribute('stroke-opacity', 1); });
      stage.querySelectorAll('[data-c]').forEach(q => { const lit = cats.has(+q.dataset.c); q.classList.toggle('dim', !lit); if (lit) q.setAttribute(q.tagName === 'line' ? 'stroke' : 'fill', mark); });
    }
    paintDetail();
  };

  const pjBtn = k => { const p = proj[k] || { title: k, color: '#cfe1a8' }; const b = h('button', 'sk-pj', p.title); b.type = 'button'; b.dataset.t = 'project'; b.dataset.k = k; b.style.setProperty('--c', MARK[k]?.[1] || p.color); return b; };
  const skBtn = s => { const b = h('button', 'sk-pj', s.name); b.type = 'button'; b.dataset.t = 'skill'; b.dataset.k = s.name; b.style.setProperty('--c', CATS[s.cat][1]); return b; };
  const row = (label, items) => { if (!items.length) return; const r = h('p', 'sk-row'); if (label) r.append(h('span', 'sk-lab', label)); r.append(...items); detail.append(r); };
  const paintDetail = () => {
    detail.replaceChildren();
    if (!sel) { detail.append(h('p', 'sk-hint', 'Tap a group to zoom in, or a skill to see where I used it. Dark ring: used on the job or in research.')); return; }
    const head = h('p', 'sk-head');
    if (sel.t === 'skill') {
      const s = by[sel.k]; head.append(h('b', '', s.name), ` · ${CATS[s.cat][0]} · ${TIER[s.tier]}`); detail.append(head);
      if (s.parent) detail.append(h('p', 'sk-note', `Part of ${s.parent}`));
      row('Branches into', s.kids.map(skBtn));
      row('Roles', s.projects.filter(k => ROLES[k]).map(k => { const b = pjBtn(k); b.textContent = ROLES[k]; return b; }));
      row('Projects', s.projects.filter(k => !ROLES[k]).map(pjBtn));
    } else if (sel.t === 'project') {
      const p = proj[sel.k] || { title: sel.k }; head.append(h('b', '', ROLES[sel.k] || p.title), ' · skills used'); detail.append(head);
      row('', skills.filter(s => s.projects.includes(sel.k)).map(s => { const b = skBtn(s); if (MARK[sel.k]) b.style.setProperty('--c', MARK[sel.k][1]); return b; }));
    } else { head.append(h('b', '', CATS[+sel.k][0]), ' · tap a skill to see where I used it.'); detail.append(head); row('', leaves.filter(s => s.cat === +sel.k).map(skBtn)); }
  };

  /* ----- drawing ----- */
  const radius = s => 6 + 2.4 * Math.min(s.projects.length, 4);
  const node = (g, s, x, y, labelAt) => {
    const n = el('g', { class: 'sknode', 'data-k': s.name, 'data-t': 'skill', tabindex: 0, role: 'button', 'aria-label': `${s.name}, ${CATS[s.cat][0]}, used in ${s.projects.length} project${s.projects.length > 1 ? 's' : ''}` }, g);
    el('circle', { cx: x, cy: y, r: radius(s), fill: CATS[s.cat][1], class: s.tier === 'work' ? 'work' : '' }, n);
    labelAt(n);
    return n;
  };
  // the wheel is 1000 wide, with room around it for long labels
  const FULL = [-60, -60, 1120, 1120], cx = 500, cy = 500;
  const leaves = skills.filter(s => s.parent), step = 360 / (leaves.length + CATS.length); // one empty slot between categories
  const span = []; CATS.reduce((from, c, ci) => { const n = leaves.filter(s => s.cat === ci).length; span[ci] = { mid: -90 + (from + (n - 1) / 2) * step, half: n * step / 2 }; return from + n + 1; }, .5);
  let box = [...FULL], svg;
  const wheel = turn => {
    const svg = el('svg', { viewBox: box.join(' '), role: 'group', 'aria-label': 'Skill wheel', class: 'wheel' });
    const pos = {};
    let slot = .5;
    const at = (r, deg) => { const a = (((deg + turn) % 360 + 360) % 360) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a), a]; };
    CATS.forEach(([n, col], ci) => {
      skills.filter(s => s.cat === ci && !s.parent).forEach(area => {
        const from = slot;
        area.kids.forEach(k => { pos[k.name] = at(345, -90 + slot++ * step); });
        pos[area.name] = at(165, -90 + (from + slot - 1) / 2 * step);
      });
      pos['cat' + ci] = [...at(100, span[ci].mid), col];
      slot++;
    });
    CATS.forEach((c, ci) => { const [x, y] = pos['cat' + ci]; el('line', { x1: cx, y1: cy, x2: x, y2: y, stroke: c[1], 'stroke-width': 3, 'stroke-opacity': .5, 'data-c': ci }, svg); });
    skills.forEach(s => { const [x, y] = pos[s.name]; const [px, py] = s.parent ? pos[s.parent] : pos['cat' + s.cat]; el('line', { x1: px, y1: py, x2: x, y2: y, stroke: CATS[s.cat][1], 'stroke-width': 2, 'stroke-opacity': .5, 'data-e': s.name }, svg); });
    CATS.forEach((c, ci) => { const [x, y, , col] = pos['cat' + ci]; el('circle', { cx: x, cy: y, r: 16, fill: col, class: 'hub', 'data-c': ci }, svg); });
    skills.forEach(s => {
      const [x, y, a] = pos[s.name], deg = a * 180 / Math.PI, flip = Math.cos(a) < 0, off = radius(s) + 5;
      node(svg, s, x, y, n => el('text', { transform: `translate(${x} ${y}) rotate(${flip ? deg + 180 : deg})`, x: flip ? -off : off, y: 4, 'text-anchor': flip ? 'end' : 'start', class: s.parent ? 'leaf' : 'area' }, n, s.name));
    });
    el('circle', { cx, cy, r: 48, class: 'core' }, svg); el('text', { x: cx, y: cy + 6, 'text-anchor': 'middle', class: 'core-t' }, svg, 'Chase');
    return svg;
  };
  // picking zooms; drag pans, ctrl/pinch on a trackpad zooms
  let zoomed = false;
  const show = () => { svg.setAttribute('viewBox', box.join(' ')); svg.classList.toggle('zoomed', zoomed); };
  const zoom = f => { if (!zoomed) return; const w = Math.min(FULL[2], Math.max(300, box[2] * f)), k = w / box[2]; box = [box[0] + box[2] * (1 - k) / 2, box[1] + box[3] * (1 - k) / 2, w, box[3] * k]; show(); };
  // zoomed: one group (hub to label ends) fills the width, so text stays readable; the rest is a drag away
  const fit = () => {
    zoomed = !!sel;
    const aspect = stage.clientHeight / stage.clientWidth || 1, w = 530;
    box = zoomed ? [cx + 60, cy - w * aspect / 2, w, w * aspect] : [...FULL];
    if (sel?.t === 'project' && svg) { // frame everything that role lights up
      const dots = [...svg.querySelectorAll('.sknode:not(.dim) circle')], xs = dots.map(q => q.cx.baseVal.value), ys = dots.map(q => q.cy.baseVal.value);
      const x0 = Math.min(cx, ...xs) - 130, x1 = Math.max(cx, ...xs) + 130, y0 = Math.min(cy, ...ys) - 90, y1 = Math.max(cy, ...ys) + 90;
      const wide = Math.min(780, Math.max(w, x1 - x0, (y1 - y0) / aspect)); // never so small it cannot be read; drag for the rest
      box = [(x0 + x1 - wide) / 2, (y0 + y1 - wide * aspect) / 2, wide, wide * aspect];
    }
    if (svg) show();
  };
  new ResizeObserver(fit).observe(stage);
  let from = null, moved = false;
  stage.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.15 : .87); }, { passive: false });
  stage.addEventListener('pointerdown', e => { from = [e.clientX, e.clientY]; moved = false; });
  stage.addEventListener('pointermove', e => {
    if (!from || !zoomed) return; const dx = e.clientX - from[0], dy = e.clientY - from[1]; if (!moved && Math.hypot(dx, dy) < 5) return;
    moved = true; const k = box[2] / svg.getBoundingClientRect().width; box[0] -= dx * k; box[1] -= dy * k; from = [e.clientX, e.clientY]; show();
  });
  addEventListener('pointerup', () => { from = null; });
  stage.addEventListener('click', e => { if (moved) e.stopPropagation(); }, true); // a drag is not a pick

  const draw = () => {
    const ci = !sel || sel.t === 'project' ? null : sel.t === 'cat' ? +sel.k : by[sel.k].cat;
    svg = wheel(ci === null ? 0 : -span[ci].mid);
    stage.replaceChildren(svg); paint(); fit(); detail.scrollTop = 0;
  };

  /* ----- input ----- */
  const pick = (t, k) => {
    sel = t === 'clear' || (sel && sel.t === t && sel.k === k) ? null : { t, k }; draw();
  };
  const click = e => { const b = e.target.closest('[data-t]'); if (b) pick(b.dataset.t, b.dataset.k); };
  root.addEventListener('click', click); nav.addEventListener('click', click);
  root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.sknode')) { e.preventDefault(); e.stopPropagation(); e.target.closest('.sknode').dispatchEvent(new Event('click', { bubbles: true })); } });
  draw();
  return { graph: root, nav };
}
