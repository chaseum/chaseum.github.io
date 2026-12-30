/* Skills map: every skill is tied to the projects that used it. Names must match data-short in index.html. */
const CATS = [['Languages', '#d98fa9', 'Languages'], ['Backend & Cloud', '#7fa65a', 'Backend'], ['ML & Vision', '#b89a55', 'ML'], ['Apps & Web', '#5f8f8a', 'Apps'], ['Research & Sensing', '#9a7bb0', 'Research']]; // name, color, label on the wheel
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
const by = Object.fromEntries(skills.map(s => [s.name, s]));
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; if (parent) parent.append(e); return e; };
const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
// button labels for the positions and projects that light up the wheel
const SHORT = { 'Optometry RA': 'Research', 'Thesis': 'Thesis', 'CED Intern': 'Intern' };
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
  // Sectors are skill groups. Picking a position or project lights what it used, all over the whole wheel;
  // picking a group or a skill turns that sector to face right and zooms in, keeping the position or project lit.
  const small = matchMedia('(max-aspect-ratio: 1/1), (max-width: 700px)').matches;
  const used = k => leaves.filter(s => s.projects.includes(k));
  const owners = Object.keys(proj).filter(k => used(k).length).sort((a, b) => !!POSITIONS[b] - !!POSITIONS[a]);
  const name = k => POSITIONS[k] || proj[k].title, short = k => SHORT[k] || k;
  const first = leaves.find(s => s.name === pick0);
  // phones open zoomed on the first sector, because the whole wheel's labels are too small to read there
  let who = first && owners.includes(from) ? from : null, pick = first?.name || null, sector = first ? first.cat : small ? 0 : null;
  const root = h('div', 'sk live');

  const nav = h('div', 'sk-nav'); // positions and projects, shown on the bottom screen
  const tab = (row, t, k, label) => { const b = h('button', 'tocrow sk-group', label); b.type = 'button'; b.dataset.t = t; b.dataset.k = k; row.append(b); };
  const jobs = h('div', 'sk-row3'), builds = h('div', 'sk-row3');
  owners.forEach(k => tab(POSITIONS[k] ? jobs : builds, 'who', k, short(k)));
  tab(builds, 'clear', '', 'Show all');
  nav.append(h('p', 'tochead', 'Experience'), jobs, h('p', 'tochead', 'Projects'), builds);
  const stage = h('div', 'sk-stage'), detail = h('div', 'sk-detail'); detail.setAttribute('aria-live', 'polite');
  const slot = h('div', 'sk-say'); slot.append(detail); root.append(stage, slot);

  /* ----- what is lit ----- */
  const lit = () => {
    if (!pick && !who && sector === null) return null;
    const hits = pick ? [by[pick]] : (who ? used(who) : leaves).filter(s => sector === null || s.cat === sector);
    return new Set(hits.flatMap(s => [s.name, s.parent]));
  };
  // a long list fades out at the bottom so it reads as "scroll for more", not as cut off
  const more = () => detail.classList.toggle('more', detail.scrollHeight - detail.scrollTop - detail.clientHeight > 4);
  detail.addEventListener('scroll', more); new ResizeObserver(more).observe(detail);
  const paint = () => {
    const rel = lit(), cats = rel && new Set([...rel].map(n => by[n].cat));
    stage.querySelectorAll('[data-k]').forEach(g => { g.classList.toggle('dim', !!rel && !rel.has(g.dataset.k)); g.classList.toggle('sel', pick === g.dataset.k); });
    stage.querySelectorAll('[data-e]').forEach(q => q.classList.toggle('dim', !!rel && !rel.has(q.dataset.e)));
    stage.querySelectorAll('[data-c]').forEach(q => q.classList.toggle('dim', !!cats && !cats.has(+q.dataset.c)));
    root.classList.toggle('whole', sector === null);
    // with the whole wheel up, the lit skills grow so the pattern reads at a glance
    root.classList.toggle('hot', sector === null && !!rel);
    // lines lit before and after stay put; only new ones draw out, and dropped ones fade with their dim class
    stage.querySelectorAll('line').forEach(q => q.classList.toggle('lit', !!rel && !q.classList.contains('dim')));
    nav.querySelectorAll('.sk-group').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === 'clear' ? !rel : b.dataset.k === who)));
    const was = detail.offsetHeight;
    paintDetail();
    // the box eases to its new size while its words cross-fade, so it never blinks
    if (was && !still) detail.animate([{ height: was + 'px' }, { height: detail.offsetHeight + 'px' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
    detail.classList.remove('in'); void detail.offsetWidth; detail.classList.add('in');
  };

  const chip = (t, k, label, c) => { const b = h('button', 'sk-pj', label); b.type = 'button'; b.dataset.t = t; b.dataset.k = k; if (c) b.style.setProperty('--c', c); return b; };
  const skillChip = s => chip('skill', s.name, s.name, CATS[s.cat][1]);
  const row = (label, items) => { if (!items.length) return; const r = h('p', 'sk-row'); if (label) r.append(h('span', 'sk-lab', label)); items.forEach((b, i) => b.style.setProperty('--i', i)); r.append(...items); detail.append(r); };
  const paintDetail = () => {
    detail.replaceChildren();
    const head = h('p', 'sk-head');
    if (pick) {
      const at = who && used(who).includes(by[pick]) ? who : owners.find(k => used(k).includes(by[pick]));
      head.append(h('b', '', pick), h('span', 'sk-at', name(at))); detail.append(head);
      const hits = proj[at].lines.filter(l => mention(l, pick)).slice(0, 2);
      (hits.length ? hits : proj[at].lines.slice(0, 1)).forEach(line => {
        const q = h('p', 'sk-how'), m = mention(line, pick);
        if (!m) q.textContent = line;
        else { const from = m.index + m[1].length, to = m.index + m[0].length; q.append(line.slice(0, from), h('b', '', line.slice(from, to)), line.slice(to)); }
        detail.append(q);
      });
      row('Also in', owners.filter(k => k !== at && used(k).includes(by[pick])).map(k => chip('also', k, short(k))));
    } else if (who) {
      head.append(h('b', '', name(who))); const link = proj[who].cart(); if (link) head.append(link); detail.append(head);
      row('', used(who).filter(s => sector === null || s.cat === sector).map(skillChip));
    } else if (sector !== null) {
      head.append(h('b', '', CATS[sector][0])); detail.append(head);
      row('', leaves.filter(s => s.cat === sector).map(skillChip));
    } else row('', CATS.map((c, ci) => { const b = chip('sector', '', c[0], c[1]); b.dataset.s = ci; return b; }));
  };

  /* ----- drawing ----- */
  const radius = s => 6 + 2.4 * Math.min(s.projects.length, 4);
  // the wheel is 1000 wide, with a little room around it for long labels
  const FULL = [-45, -45, 1090, 1090], cx = 500, cy = 500;
  const step = 360 / (leaves.length + CATS.length); // one empty slot between groups
  const span = []; CATS.reduce((at, c, ci) => { const n = leaves.filter(s => s.cat === ci).length; span[ci] = { mid: -90 + (at + (n - 1) / 2) * step, half: n * step / 2 }; return at + n + 1; }, .5);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = t => 1 - (1 - t) ** 3, spring = t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2; // spring overshoots a little, like the menu
  let box = [...FULL], turn = 0, raf = 0;
  const pos = {}, moves = [], dots = new Map(); // pos: [radius, degrees]; moves: redraw at a turn
  const at = (name, t) => { const [r, deg] = pos[name], a = (((deg + t) % 360 + 360) % 360) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a), a]; };
  const svg = el('svg', { viewBox: box.join(' '), role: 'group', 'aria-label': 'Skill wheel', class: 'wheel' });
  { // the wheel is built once and then moved, so turning, zooming and lighting up can all glide
    let slot = .5;
    CATS.forEach((c, ci) => {
      skills.filter(s => s.cat === ci && !s.parent).forEach(area => {
        const start = slot;
        leaves.filter(s => s.parent === area.name).forEach(s => { pos[s.name] = [345, -90 + slot++ * step]; });
        pos[area.name] = [175, -90 + (start + slot - 1) / 2 * step];
      });
      pos['cat' + ci] = [100, span[ci].mid];
      slot++;
    });
    const set = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); };
    const button = (attrs, text) => el('g', { class: 'sknode', tabindex: 0, role: 'button', 'aria-label': text, ...attrs }, svg);
    const edge = (from, to, attrs) => { const q = el('line', { pathLength: 1, ...attrs }, svg); moves.push(t => { const [x1, y1] = from ? at(from, t) : [cx, cy], [x2, y2] = at(to, t); set(q, { x1, y1, x2, y2 }); }); };
    CATS.forEach((c, ci) => edge(null, 'cat' + ci, { stroke: c[1], 'stroke-width': 3, 'data-c': ci, class: 'd0' }));
    skills.forEach(s => edge(s.parent || 'cat' + s.cat, s.name, { stroke: CATS[s.cat][1], 'stroke-width': 2, 'stroke-opacity': .65, 'data-e': s.name, class: s.parent ? 'd2' : 'd1' }));
    skills.forEach(s => {
      const n = button(s.parent ? { 'data-t': 'skill', 'data-k': s.name } : { 'data-t': 'sector', 'data-k': s.name, 'data-s': s.cat }, `${s.name}, ${CATS[s.cat][0]}`);
      const dot = el('circle', { r: radius(s), fill: CATS[s.cat][1] }, n), label = el('text', { y: 5, class: s.parent ? 'leaf' : 'area' }, n, s.name);
      dots.set(s.name, dot);
      moves.push(t => {
        const [x, y, a] = at(s.name, t), deg = a * 180 / Math.PI, flip = Math.cos(a) < 0, off = +dot.getAttribute('r') + 5;
        set(dot, { cx: x, cy: y });
        set(label, { transform: `translate(${x} ${y}) rotate(${flip ? deg + 180 : deg})`, x: flip ? -off : off, 'text-anchor': flip ? 'end' : 'start' });
      });
    });
    CATS.forEach((c, ci) => {
      const hub = button({ 'data-t': 'sector', 'data-s': ci, 'data-c': ci }, c[0]);
      const dot = el('circle', { r: 17, fill: c[1], class: 'hub' }, hub), label = el('text', { 'text-anchor': 'middle', class: 'catname' }, hub, c[2]);
      moves.push(t => { const [x, y] = at('cat' + ci, t); set(dot, { cx: x, cy: y }); set(label, { x, y: y + 34 }); });
    });
    const core = el('g', { 'data-t': 'clear' }, svg); el('circle', { cx, cy, r: 46, class: 'core' }, core); el('text', { x: cx, y: cy + 6, 'text-anchor': 'middle', class: 'core-t' }, core, 'Chase');
  }
  stage.append(svg);
  const show = () => { svg.setAttribute('viewBox', box.join(' ')); svg.classList.toggle('zoomed', sector !== null); };
  const radiusNow = s => radius(s) * (sector === null && lit()?.has(s.name) ? (small ? 2.6 : 1.6) : 1);
  /* turn, zoom and dot size move together from wherever they are now */
  const glide = () => {
    let to = sector === null ? 0 : -span[sector].mid, goal = [...FULL];
    if (sector === null) { if (small && lit()) goal = [105, 105, 790, 790]; } // phones drop the rim text, so crop to the dots
    else {
      const w = 560, hgt = w * (stage.clientHeight / stage.clientWidth || 1);
      goal = [cx + 45, (pick ? at(pick, to)[1] : cy) - hgt / 2, w, hgt]; // a picked skill sits mid-height
    }
    const from = { turn, box: [...box], r: skills.map(s => +dots.get(s.name).getAttribute('r')) }, d = ((to - turn) % 360 + 540) % 360 - 180, size = skills.map(radiusNow);
    cancelAnimationFrame(raf);
    let t0 = null;
    const frame = now => {
      t0 ??= now; const p = still ? 1 : Math.min(1, (now - t0) / 560);
      turn = from.turn + d * spring(p); box = from.box.map((v, i) => v + (goal[i] - v) * ease(p));
      skills.forEach((s, i) => dots.get(s.name).setAttribute('r', from.r[i] + (size[i] - from.r[i]) * spring(p)));
      moves.forEach(f => f(turn)); show();
      if (p < 1) raf = requestAnimationFrame(frame);
    };
    frame(performance.now());
  };
  // drag pans and ctrl/pinch zooms once a sector is zoomed
  const zoom = f => { if (sector === null) return; cancelAnimationFrame(raf); const w = Math.min(FULL[2], Math.max(300, box[2] * f)), k = w / box[2]; box = [box[0] + box[2] * (1 - k) / 2, box[1] + box[3] * (1 - k) / 2, w, box[3] * k]; show(); };
  new ResizeObserver(() => glide()).observe(stage);
  let start = null, moved = false;
  stage.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(e.deltaY > 0 ? 1.15 : .87); }, { passive: false });
  stage.addEventListener('pointerdown', e => { start = [e.clientX, e.clientY]; moved = false; });
  stage.addEventListener('pointermove', e => {
    if (!start || sector === null) return; const dx = e.clientX - start[0], dy = e.clientY - start[1]; if (!moved && Math.hypot(dx, dy) < 5) return;
    moved = true; cancelAnimationFrame(raf); const k = box[2] / svg.getBoundingClientRect().width; box[0] -= dx * k; box[1] -= dy * k; start = [e.clientX, e.clientY]; show();
  });
  addEventListener('pointerup', () => { start = null; });
  stage.addEventListener('click', e => { if (moved) e.stopPropagation(); }, true); // a drag is not a pick

  const draw = () => { paint(); glide(); detail.scrollTop = 0; more(); };

  /* ----- input ----- */
  const click = e => {
    const b = e.target.closest('[data-t]'); if (!b) return;
    const { t, k } = b.dataset;
    if (t === 'clear') { who = pick = null; sector = null; }
    else if (t === 'who') { who = who === k && !pick && sector === null ? null : k; pick = null; sector = null; }
    else if (t === 'also') who = k;
    else if (t === 'sector') { const c = +b.dataset.s; sector = sector === c && !pick ? null : c; pick = null; }
    else if (pick === k) pick = null;
    else { pick = k; sector = by[k].cat; }
    draw();
  };
  root.addEventListener('click', click); nav.addEventListener('click', click);
  root.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('.sknode')) { e.preventDefault(); e.stopPropagation(); e.target.closest('.sknode').dispatchEvent(new Event('click', { bubbles: true })); } });
  draw();
  return { graph: root, nav };
}
