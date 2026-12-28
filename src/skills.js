/* Skills map: every skill is tied to the projects that used it. Names must match data-short in index.html. */
const CATS = [['Languages', '#d98fa9'], ['Backend & Cloud', '#7fa65a'], ['ML & Vision', '#b89a55'], ['Apps & Web', '#5f8f8a'], ['Research & Sensing', '#9a7bb0']];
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
const skills = DATA.map(([name, cat, parent, projects]) => ({ name, cat, parent, projects }));
const leaves = skills.filter(s => s.parent); // the things actually used; the sub-areas only group them above
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; if (parent) parent.append(e); return e; };
const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
// one slice of the wheel per position or project: [button label, color]
const SLICE = {
  'Optometry RA': ['Research', '#d6336c'], 'Thesis': ['Thesis', '#c45f00'], 'CED Intern': ['Intern', '#1c6fc4'],
  'ProfCheck': ['ProfCheck', '#2b8a3e'], 'Memento': ['Memento', '#9c36b5'], 'Successor': ['Successor', '#b02525'], 'Teraton': ['Teraton', '#4d7c0f'],
  'Gym&I': ['Gym&I', '#0b7285'], 'PocketPaws': ['PocketPaws', '#c2410c'], 'SeKeyity': ['SeKeyity', '#5f3dc4'], 'Emotion': ['Emotion', '#087f5b'],
  'Sifter': ['Sifter', '#862e5c'], 'Battleship': ['Battleship', '#364fc7'],
};
const POSITIONS = {
  'Optometry RA': 'Undergraduate Research Assistant, UH College of Optometry',
  'Thesis': 'Student researcher, UH Honors thesis',
  'CED Intern': 'SDE Intern, Consolidated Electrical Distributors',
};
// where a write-up words a skill differently from its label on the wheel
const SAYS = { 'SNS/SQS FIFO': 'SNS/SQS', 'S3 claim check': 'claim check', 'Load benchmarking': 'benchmark', 'REST APIs': 'REST', 'Ablations': 'ablation', 'Pose tracking': 'pose', 'Face detection': 'face', 'eSync + PoE setup': 'eSync', 'Lab Streaming Layer': 'Lab Streaming', 'Chrome extension APIs': 'extension', 'Request dedup': 'dedup' };
const mention = (line, name) => { const w = SAYS[name] || name; return new RegExp(`(^|[^A-Za-z])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}${w.length < 5 ? '(?![A-Za-z#])' : ''}`, 'i').exec(line); };

// the specific skills behind one job or project, in category order, for the resume's tags
export const skillsFor = short => skills.filter(s => s.parent && s.projects.includes(short)).map(s => ({ name: s.name, color: CATS[s.cat][1] }));

/* proj: { [data-short]: { title, lines: what was written about it } }, in page order */
export function skillsView(proj, pick0, from) {
  // The wheel is the menu again: a slice for every position and project, holding the skills it used.
  // Picking a slice turns it to face right (its labels read level) and zooms to it.
  const small = matchMedia('(max-aspect-ratio: 1/1), (max-width: 700px)').matches;
  const used = k => leaves.filter(s => s.projects.includes(k));
  const slices = Object.keys(proj).filter(k => SLICE[k] && used(k).length).sort((a, b) => !!POSITIONS[b] - !!POSITIONS[a]);
  const home = name => slices.find(k => used(k).some(s => s.name === name));
  // a sub-area can be asked for too: show the first position or project that used it
  const first = leaves.find(s => s.name === pick0 || s.parent === pick0)?.name;
  // phones open already zoomed on the first slice, because the whole wheel is too small to read there
  let sel = first ? { t: 'skill', k: first, p: slices.includes(from) && used(from).some(s => s.name === first) ? from : home(first) } : small ? { t: 'project', k: slices[0] } : null;
  const name = k => POSITIONS[k] || proj[k].title, color = k => SLICE[k][1];
  const root = h('div', 'sk live');

  const nav = h('div', 'sk-nav'); // the slices, shown as buttons on the bottom screen
  const tab = (row, t, k, label, c) => { const b = h('button', 'tocrow sk-group', label); b.type = 'button'; b.dataset.t = t; b.dataset.k = k; b.style.setProperty('--c', c); row.append(b); };
  const jobs = h('div', 'sk-row3'), builds = h('div', 'sk-row3');
  slices.forEach(k => tab(POSITIONS[k] ? jobs : builds, 'project', k, ...SLICE[k]));
  tab(builds, 'clear', '', 'Whole wheel', '#e9f5db');
  nav.append(h('p', 'tochead', 'Positions'), jobs, h('p', 'tochead', 'Projects'), builds);
  const stage = h('div', 'sk-stage'), detail = h('div', 'sk-detail'); detail.setAttribute('aria-live', 'polite');
  root.append(stage, detail);

  const on = (k, p) => !sel || (sel.t === 'project' ? p === sel.k : k === sel.k); // a picked skill lights up in every slice that used it
  const paint = () => {
    stage.querySelectorAll('[data-p]').forEach(g => {
      const { k, p } = g.dataset, lit = k ? on(k, p) : used(p).some(s => on(s.name, p));
      g.classList.toggle('dim', !lit); g.classList.toggle('sel', !!k && sel?.t === 'skill' && sel.k === k && sel.p === p);
    });
    nav.querySelectorAll('.sk-group').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === 'clear' ? !sel : b.dataset.k === (sel?.t === 'skill' ? sel.p : sel?.k))));
    paintDetail();
  };

  const chip = (t, k, p, label) => { const b = h('button', 'sk-pj', label); b.type = 'button'; b.dataset.t = t; b.dataset.k = k; b.dataset.p = p; b.style.setProperty('--c', color(p)); return b; };
  const row = (label, items) => { if (!items.length) return; const r = h('p', 'sk-row'); if (label) r.append(h('span', 'sk-lab', label)); r.append(...items); detail.append(r); };
  const paintDetail = () => {
    detail.replaceChildren();
    if (!sel) { detail.append(h('p', 'sk-hint', 'Each slice is a position or a project. Tap one, or a skill inside it, to see how I used it.')); return; }
    const head = h('p', 'sk-head');
    if (sel.t === 'project') {
      head.append(h('b', '', name(sel.k)), ' · tap a skill to see how I used it.'); detail.append(head);
      row('', used(sel.k).map(s => chip('skill', s.name, sel.k, s.name)));
      return;
    }
    head.append(h('b', '', sel.k), ` · ${name(sel.p)}`); detail.append(head);
    const hits = proj[sel.p].lines.filter(l => mention(l, sel.k)).slice(0, 2);
    (hits.length ? hits : proj[sel.p].lines.slice(0, 1)).forEach(line => {
      const q = h('p', 'sk-how'), m = mention(line, sel.k);
      if (!m) q.textContent = line;
      else { const at = m.index + m[1].length, end = m.index + m[0].length; q.append(line.slice(0, at), h('b', '', line.slice(at, end)), line.slice(end)); }
      detail.append(q);
    });
    row('Also in', slices.filter(k => k !== sel.p && used(k).some(s => s.name === sel.k)).map(k => chip('skill', sel.k, k, SLICE[k][0])));
    row('', [chip('project', sel.p, sel.p, `All ${SLICE[sel.p][0]} skills`)]);
  };

  /* ----- drawing ----- */
  // the wheel is 1000 wide, with room around it for long labels
  const FULL = [-60, -60, 1120, 1120], cx = 500, cy = 500;
  const room = k => Math.max(2, used(k).length), step = 360 / slices.reduce((n, k) => n + room(k) + 1, 0); // one empty slot between slices
  const span = {}; slices.reduce((at, k) => { span[k] = { mid: -90 + (at + (room(k) - 1) / 2) * step, half: room(k) * step / 2 }; return at + room(k) + 1; }, .5);
  let box = [...FULL], svg;
  const wheel = turn => {
    const svg = el('svg', { viewBox: box.join(' '), role: 'group', 'aria-label': 'Skills used in each position and project', class: 'wheel' });
    const at = (r, deg) => { const a = (((deg + turn) % 360 + 360) % 360) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a), a]; };
    const label = (g, x, y, a, off, text, cls) => { const deg = a * 180 / Math.PI, flip = Math.cos(a) < 0; el('text', { transform: `translate(${x} ${y}) rotate(${flip ? deg + 180 : deg})`, x: flip ? -off : off, y: 5, 'text-anchor': flip ? 'end' : 'start', class: cls }, g, text); };
    const button = (attrs, text) => el('g', { class: 'sknode', tabindex: 0, role: 'button', 'aria-label': text, ...attrs }, svg);
    slices.forEach(k => {
      const list = used(k), c = color(k), [hx, hy, ha] = at(150, span[k].mid);
      const lead = -(list.length - 1) / 2; // a short slice sits centred on its hub
      const ends = list.map((s, i) => at(345, span[k].mid + (lead + i) * step));
      el('line', { x1: cx, y1: cy, x2: hx, y2: hy, stroke: c, 'stroke-width': 4, 'data-p': k }, svg);
      list.forEach((s, i) => el('line', { x1: hx, y1: hy, x2: ends[i][0], y2: ends[i][1], stroke: c, 'stroke-width': 2, 'stroke-opacity': .55, 'data-k': s.name, 'data-p': k }, svg));
      const hub = button({ 'data-t': 'project', 'data-p': k }, name(k)); el('circle', { cx: hx, cy: hy, r: 15, fill: c, class: 'hub' }, hub); label(hub, hx, hy, ha, 20, SLICE[k][0], 'area');
      list.forEach((s, i) => { const [x, y, a] = ends[i], n = button({ 'data-t': 'skill', 'data-k': s.name, 'data-p': k }, `${s.name}, ${name(k)}`); el('circle', { cx: x, cy: y, r: 9, fill: c }, n); label(n, x, y, a, 14, s.name, 'leaf'); });
    });
    const core = el('g', { 'data-t': 'clear' }, svg); el('circle', { cx, cy, r: 48, class: 'core' }, core); el('text', { x: cx, y: cy + 6, 'text-anchor': 'middle', class: 'core-t' }, core, 'Chase');
    return svg;
  };
  // picking zooms; drag pans, ctrl/pinch on a trackpad zooms
  let zoomed = false;
  const show = () => { svg.setAttribute('viewBox', box.join(' ')); svg.classList.toggle('zoomed', zoomed); };
  const zoom = f => { if (!zoomed) return; const w = Math.min(FULL[2], Math.max(300, box[2] * f)), k = w / box[2]; box = [box[0] + box[2] * (1 - k) / 2, box[1] + box[3] * (1 - k) / 2, w, box[3] * k]; show(); };
  const focus = () => !sel ? null : sel.t === 'project' ? sel.k : sel.p;
  // zoomed: the slice (hub to label ends) fills the width, or backs off a little when it is too tall to fit
  const fit = () => {
    const k = focus(); zoomed = !!k;
    if (!k) box = [...FULL];
    else {
      const aspect = stage.clientHeight / stage.clientWidth || 1, tall = 2 * 345 * Math.sin(span[k].half * Math.PI / 180) + 40;
      const w = Math.min(700, Math.max(500, tall / aspect));
      box = [cx + 600 - w, cy - w * aspect / 2, w, w * aspect];
    }
    if (svg) show();
  };
  new ResizeObserver(fit).observe(stage);
  let start = null, moved = false;
  stage.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.15 : .87); }, { passive: false });
  stage.addEventListener('pointerdown', e => { start = [e.clientX, e.clientY]; moved = false; });
  stage.addEventListener('pointermove', e => {
    if (!start || !zoomed) return; const dx = e.clientX - start[0], dy = e.clientY - start[1]; if (!moved && Math.hypot(dx, dy) < 5) return;
    moved = true; const k = box[2] / svg.getBoundingClientRect().width; box[0] -= dx * k; box[1] -= dy * k; start = [e.clientX, e.clientY]; show();
  });
  addEventListener('pointerup', () => { start = null; });
  stage.addEventListener('click', e => { if (moved) e.stopPropagation(); }, true); // a drag is not a pick

  const draw = () => { svg = wheel(focus() ? -span[focus()].mid : 0); stage.replaceChildren(svg); paint(); fit(); detail.scrollTop = 0; };

  /* ----- input ----- */
  const click = e => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    const { t, k = b.dataset.p, p } = b.dataset;
    if (t === 'clear') sel = null;
    else if (t === 'project') sel = sel?.t === 'project' && sel.k === k ? null : { t, k };
    else sel = sel?.t === 'skill' && sel.k === k && sel.p === p ? { t: 'project', k: p } : { t, k, p };
    draw();
  };
  root.addEventListener('click', click); nav.addEventListener('click', click);
  root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.sknode')) { e.preventDefault(); e.stopPropagation(); e.target.closest('.sknode').dispatchEvent(new Event('click', { bubbles: true })); } });
  draw();
  return { graph: root, nav };
}
