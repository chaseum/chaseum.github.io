// Renders each project's low-poly model once, returns one PNG data URL per channel (null if WebGL is unavailable).
import * as THREE from 'three';

export async function renderIcons(channels) {
  try { await document.fonts.load('900 40px Nunito'); } catch {}
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas'), antialias: false, alpha: true }); if (!renderer.getContext()) return null; } catch { return null; }
  const COL = { bg: 0x142018, deep: 0x213327, mid: 0x355241, sage: 0xb5c99a, matcha: 0xcfe1a8, mint: 0xe9f5db, cream: 0xe8e7d3, pink: 0xe6afc2, ink: 0x0b120e, tan: 0xd9c9a0, dark: 0x0f1a13 };
  let seed = 1; const rand = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // PS1-style look: hard 3-band light, a worn 16px texture, and vertices snapped to a coarse pixel grid
  const bands = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 190, 190, 190, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat); bands.minFilter = bands.magFilter = THREE.NearestFilter; bands.needsUpdate = true;
  const tex = new THREE.DataTexture(Uint8Array.from({ length: 16 * 16 * 4 }, (_, i) => (i % 4 === 3 ? 255 : 205 + (((i >> 2) * 7919) % 51))), 16, 16, THREE.RGBAFormat); tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;
  const M = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: bands, map: tex });
  M.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vec4 sp = gl_Position; sp.xy = floor(sp.xy / sp.w * 48.0 + 0.5) / 48.0 * sp.w; gl_Position = sp;'); };
  function lowpoly(geo, color, amt = 0.05, sideColor) {
    const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals();
    const n = g.attributes.position.count, nrm = g.attributes.normal, col = new Float32Array(n * 3);
    const a = new THREE.Color(color), b = new THREE.Color(sideColor ?? color), c = new THREE.Color();
    for (let i = 0; i < n; i += 3) { c.copy(sideColor !== undefined && Math.abs(nrm.getZ(i)) < 0.8 ? b : a).offsetHSL(0, 0, 0); for (let k = 0; k < 3; k++) { col[(i + k) * 3] = c.r; col[(i + k) * 3 + 1] = c.g; col[(i + k) * 3 + 2] = c.b; } }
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
    const geo = new THREE.ExtrudeGeometry(new THREE.Shape(o), { depth: 0.26, bevelEnabled: false, curveSegments: 1 }); geo.translate(0, 0, -0.13);
    const v = new THREE.Group(); v.scale.setScalar(sc); g.add(v);
    const WOOD = 0xa65a2c, DARKW = 0x6a3920, EBONY = 0x17110d; P(v, geo, WOOD, 0, 0, 0, 0.05, DARKW); P(v, box(.15, 1.2, .13), DARKW, 0, 1.35, 0); P(v, box(.17, 1.55, .05), EBONY, 0, 1.1, .18, 0);
    for (const sx of [-1, 1]) { const f = P(v, box(.045, .3, .02), EBONY, sx * .2, -.05, .2, 0); f.rotation.z = sx * .18; }
    P(v, box(.22, .34, .15), DARKW, 0, 2.08, 0); for (const sy of [1.98, 2.1]) for (const sx of [-1, 1]) P(v, box(.09, .06, .07), EBONY, sx * .13, sy, 0, 0); P(v, ico(.17), WOOD, 0, 2.3, 0, 0); P(v, box(.3, .05, .12), COL.cream, 0, -.2, .25, 0); P(v, box(.15, .42, .05), EBONY, 0, -.62, .2, 0); P(v, new THREE.SphereGeometry(.16, 6, 4), EBONY, -.28, -.7, .22, 0);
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
  const FOLDERS = {
    Experience: g => { P(g, box(.95, .6, .12), COL.mid, 0, .55, .2); P(g, box(.4, .14, .12), COL.mid, 0, .95, .2); },
    Hackathons: g => { P(g, box(.24, .72, .1), COL.mid, .1, .85, .2).rotation.z = .45; P(g, box(.24, .72, .1), COL.mid, -.1, .42, .2).rotation.z = .45; },
    Tools: g => { P(g, box(.22, 1.05, .12), COL.mid, -.1, .6, .2).rotation.z = .6; P(g, cyl(.32, .32, .12, 6), COL.mid, .32, .95, .2).rotation.x = Math.PI / 2; },
  };
  const modelOf = Object.fromEntries(channels.map(c => [c.i, c.model]));
  const MODEL_BY = Object.fromEntries(channels.map(c => [c.i, MODELS[c.model]]));

  /* ---------- game-scene base: a little floating island with props, clouds and sway ---------- */
  function island(root, v) {
    const isl = new THREE.Group(); root.add(isl);
    P(isl, cyl(1.3, 1.2, .34, 8), [COL.sage, COL.matcha, 0xc9b98a, COL.sage][v % 4], 0, 0, 0, 0);
    P(isl, cyl(1.22, .22, 1.0, 8), 0x8a6a43, 0, -.67, 0, 0);
    P(isl, cyl(.42, .42, .05, 6), COL.cream, .5, .2, .72, 0); P(isl, cyl(.3, .3, .05, 6), COL.cream, .15, .2, 1.0, 0);
    const trees = [[-.95, .3, 1], [-.72, -.55, .7]].map(([x, z, k]) => { const t = new THREE.Group(); t.position.set(x, .17, z); isl.add(t); P(t, box(.14 * k, .4 * k, .14 * k), COL.tan, 0, .2 * k, 0, 0); const f = P(t, new THREE.ConeGeometry(.4 * k, .85 * k, 6), COL.mid, 0, .75 * k, 0, 0); return { t, f, ph: rand() * 6.28 }; });
    for (let k = 0; k < 4; k++) P(isl, ico(.07), k % 2 ? COL.pink : COL.cream, .55 + rand() * .6, .2, -.6 + rand() * .8, 0);
    P(isl, ico(.2), 0x8d9a8a, 1.0, .25, -.35, 0);
    const clouds = [0, 1, 2].map(k => { const c = new THREE.Group(); isl.add(c); P(c, ico(.26), COL.cream, 0, 0, 0, 0); P(c, ico(.19), COL.cream, .26, -.04, 0, 0); P(c, ico(.17), COL.cream, -.24, -.05, 0, 0); return { c, ph: k * 2.09, y: .9 + k * .5 }; });
    isl.userData.tick = t => {
      isl.position.y = Math.sin(t) * .07;
      for (const k of trees) k.f.rotation.z = Math.sin(2 * t + k.ph) * .07;
      for (const k of clouds) { const a = t + k.ph; k.c.position.set(Math.cos(a) * 1.6, k.y, Math.sin(a) * 1.0 - .2); }
    };
    isl.userData.tick(0); return isl;
  }
  // two or three project-specific props on the grass, by model name
  const PROPS = {
    viola: (g, a, b) => { P(g, cyl(.03, .03, .8, 5), COL.deep, a[0], .55, a[1]); P(g, box(.5, .36, .04), COL.cream, a[0], .98, a[1]).rotation.x = -.3; P(g, box(.14, .14, .14), COL.pink, b[0], .3, b[1]); },
    successor: (g, a, b) => { for (const q of [a, b]) { P(g, box(.36, .8, .3), COL.mid, q[0], .55, q[1]); P(g, box(.3, .06, .02), COL.matcha, q[0], .7, q[1] + .16); P(g, box(.3, .06, .02), COL.pink, q[0], .5, q[1] + .16); } },
    teraton: (g, a, b) => { P(g, box(.4, .7, .32), COL.mid, a[0], .52, a[1]); P(g, box(.3, .06, .02), COL.matcha, a[0], .62, a[1] + .17); P(g, cyl(.02, .02, .6, 4), COL.cream, b[0], .5, b[1]); P(g, ico(.08), COL.pink, b[0], .85, b[1]); },
    gym: (g, a, b) => { P(g, cyl(.04, .04, .6, 5), COL.deep, a[0], .3, a[1]).rotation.z = Math.PI / 2; P(g, cyl(.16, .16, .08, 6), COL.mid, a[0] - .3, .3, a[1]).rotation.z = Math.PI / 2; P(g, cyl(.16, .16, .08, 6), COL.mid, a[0] + .3, .3, a[1]).rotation.z = Math.PI / 2; P(g, box(.3, .3, .3), COL.tan, b[0], .32, b[1]); },
    paws: (g, a, b) => { P(g, box(.5, .1, .1), COL.cream, a[0], .25, a[1]); P(g, ico(.1), COL.cream, a[0] - .27, .25, a[1]); P(g, ico(.1), COL.cream, a[0] + .27, .25, a[1]); for (const q of [b, [b[0] - .25, b[1] + .3]]) { P(g, cyl(.1, .1, .03, 6), COL.pink, q[0], .2, q[1]); } },
    shield: (g, a, b) => { for (let k = 0; k < 3; k++) P(g, box(.08, .5, .08), COL.tan, a[0] + k * .28 - .28, .42, a[1]); P(g, box(.8, .07, .05), COL.tan, a[0], .5, a[1]); P(g, ico(.14), COL.deep, b[0], .28, b[1]); },
    face: (g, a, b) => { P(g, cyl(.03, .03, .7, 5), COL.deep, a[0], .5, a[1]); P(g, box(.3, .22, .22), COL.deep, a[0], .92, a[1]); P(g, ico(.08), COL.sage, a[0], .92, a[1] + .14); P(g, box(.2, .2, .03), COL.pink, b[0], .3, b[1]); P(g, box(.2, .2, .03), COL.cream, b[0] + .22, .28, b[1] + .1); },
    vinyl: (g, a, b) => { P(g, box(.4, .6, .3), COL.deep, a[0], .47, a[1]); P(g, cyl(.11, .11, .04, 8), COL.cream, a[0], .35, a[1] + .16).rotation.x = Math.PI / 2; P(g, box(.1, .1, .1), COL.pink, b[0], .3, b[1]); P(g, box(.1, .1, .1), COL.matcha, b[0] + .2, .4, b[1]); },
    ship: (g, a, b) => { P(g, box(.5, .14, .24), COL.tan, a[0], .28, a[1]); P(g, cyl(.02, .02, .5, 4), COL.deep, a[0], .6, a[1]); P(g, box(.02, .3, .26), COL.cream, a[0], .62, a[1] + .02); P(g, cyl(.2, .2, .04, 8), COL.mid, b[0], .2, b[1]); },
    clip: (g, a, b) => { for (let k = 0; k < 3; k++) P(g, box(.42, .03, .3), k % 2 ? COL.cream : COL.mint, a[0], .22 + k * .04, a[1]).rotation.y = k * .25; P(g, box(.08, .08, .08), COL.pink, b[0], .26, b[1]); },
    cup: (g, a, b) => { for (const q of [a, b]) { P(g, cyl(.13, .1, .22, 8), COL.cream, q[0], .3, q[1]); P(g, cyl(.11, .11, .02, 8), COL.tan, q[0], .41, q[1]); } },
    lab: (g, a, b) => { P(g, cyl(.12, .12, .3, 8), COL.mint, a[0], .34, a[1]); P(g, ico(.09), COL.pink, a[0], .27, a[1]); P(g, cyl(.05, .1, .4, 6), COL.mint, b[0], .38, b[1]); },
    mail: (g, a, b) => { P(g, box(.3, .03, .2), COL.cream, a[0], .2, a[1]); P(g, box(.3, .03, .2), COL.pink, a[0] + .1, .24, a[1] + .06); P(g, box(.3, .03, .2), COL.cream, b[0], .2, b[1]); },
  };
  function stand(root, key) { // the project model, scaled to fit on top of the island
    const pg = new THREE.Group(); key(pg);
    const bb = new THREE.Box3().setFromObject(pg), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
    const wrap = new THREE.Group(); wrap.add(pg); pg.position.set(-c.x, -bb.min.y, -c.z);
    wrap.scale.setScalar(Math.min(1.7 / Math.max(sz.x, sz.z), 1.9 / sz.y)); wrap.position.set(0, .17, 0); root.add(wrap);
  }
  /* ---------- open folder: the folder's projects rise out of it and sink back ---------- */
  const openFolder = (name, kidIds) => g => {
    P(g, box(3.1, 1.7, .16), COL.sage, 0, .85, -.55); P(g, box(1.1, .22, .16), COL.sage, -.95, 1.8, -.55); P(g, box(3.1, .08, 1.0), COL.sage, 0, .04, -.1);
    const kids = kidIds.slice(0, 4).map((id, k, arr) => { const m = make(id, null, true); m.scale.multiplyScalar(.5); m.position.set((k - (arr.length - 1) / 2) * .85, 1.5, -.2 + (k % 2) * .12); g.add(m); return { m, k, x: m.position.x, z: m.position.z, ph: k * 1.7 }; });
    const pivot = new THREE.Group(); pivot.position.set(0, .08, .4); g.add(pivot);
    P(pivot, box(3.1, 1.5, .12), COL.mint, 0, .75, 0); const ic = new THREE.Group(); ic.rotation.y = Math.PI; ic.position.y = .1; pivot.add(ic); (FOLDERS[name] || FOLDERS.Tools)(ic);
    g.userData.tick = t => {
      pivot.rotation.x = 1.25 + Math.sin(2 * t) * .05;
      for (const o of kids) { const r = .5 + .5 * Math.sin(t + o.ph); o.m.position.set(o.x, .2 + r * 1.3, o.z); o.m.rotation.z = Math.sin(2 * t + o.ph) * .12; }
    };
  };

  function make(i, key, raw) { // raw: just the model, no island (used for folder contents and the folder itself)
    seed = 100 + i * 17; const g = new THREE.Group(), build = key || MODEL_BY[i];
    if (raw) build(g); else { const isl = island(g, i); stand(g, build); PROPS[modelOf[i]]?.(isl, [.85, .55], [-.45, .95]); g.userData.tick = isl.userData.tick; }
    const bb = new THREE.Box3().setFromObject(g), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
    const inner = new THREE.Group(); inner.add(g); g.position.set(-c.x, -bb.min.y, -c.z);
    const out = new THREE.Group(); out.add(inner); out.userData.tick = g.userData.tick;
    out.scale.setScalar(raw ? 2.2 / Math.max(sz.y, sz.x * 1.05, sz.z * 1.05) : 2.3 / Math.max(sz.y, sz.x, sz.z)); return out;
  }

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xe9f5db, 0x213327, 1.8));
  const sun = new THREE.DirectionalLight(0xfff0d0, 2.4); sun.position.set(-3, 6, 6); scene.add(sun);
  const cam = new THREE.PerspectiveCamera(28, 1, .1, 50); cam.position.set(1.4, 2.5, 5.2); cam.lookAt(0, 1.15, 0);
  renderer.setClearColor(0x000000, 0);
  // 4-bit colour with an ordered dither and hard alpha, so edges stay crisp pixels
  const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  function pixelate(g, ox, S, H = S) {
    const im = g.getImageData(ox, 0, S, H), px = im.data;
    for (let p = 0; p < px.length; p += 4) {
      const x = (p >> 2) % S, y = ((p >> 2) / S) | 0, t = bayer[(y & 3) * 4 + (x & 3)] / 16 - 0.5;
      px[p + 3] = px[p + 3] > 100 ? 255 : 0;
      for (let k = 0; k < 3; k++) px[p + k] = Math.max(0, Math.min(255, Math.round(px[p + k] / 17 + t * 0.9) * 17));
    }
    g.putImageData(im, ox, 0);
  }
  const S = 128, F = 16, T = 96, TH = 80, icon = [], art = [], strip = [];
  // painted game-label backdrop: sky, drifting clouds, hills. Static per project, clouds slide a little per frame.
  const SKY = [[0xcfe1a8, 0xe9f5db], [0xe6afc2, 0xf6e4ea], [0xb5c99a, 0xe8e7d3], [0xe9f5db, 0xcfe1a8]];
  function backdrop(g, ox, w, h, i, f) {
    const hx = n => '#' + n.toString(16).padStart(6, '0'), [a, b] = SKY[i % 4];
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, hx(a)); gr.addColorStop(1, hx(b));
    g.save(); g.translate(ox, 0); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fff';
    for (let k = 0; k < 3; k++) { const x = k * 34 - 6 + (i * 7) % 12 + 7 * Math.sin(f / F * 6.2832 + k * 2), y = 8 + k * 11 + (i % 3) * 3; g.fillRect(x, y, 22, 6); g.fillRect(x + 4, y - 4, 12, 4); }
    g.fillStyle = '#7fa468'; g.fillRect(0, h * .78, w, h); g.fillStyle = '#5e8a58'; for (let x = 0; x < w; x += 2) g.fillRect(x, h * .74 + 4 * Math.sin((x + i * 9) / 11), 2, h);
    g.fillStyle = '#355241'; g.fillRect(0, h * .9, w, h); g.restore();
  }
  for (const c of channels) {
    const m = make(c.i); scene.add(m); m.userData.tick?.(.7);
    renderer.setSize(S, S, false); m.rotation.y = -.5; renderer.render(scene, cam);
    const cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(renderer.domElement, 0, 0); pixelate(g, 0, S);
    const url = cv.toDataURL('image/png'); art.push(url); icon.push(url);
    // a turntable strip: F frames of the model turning, played by CSS on hover / selection
    m.position.y = .3; renderer.setSize(T, TH, false); cam.aspect = T / TH; cam.updateProjectionMatrix();
    const sv = document.createElement('canvas'); sv.width = T * F; sv.height = TH; const sg = sv.getContext('2d', { willReadFrequently: true });
    for (let f = 0; f < F; f++) { m.userData.tick?.((f / F) * Math.PI * 2); m.rotation.y = -.5 + (f / F) * Math.PI * 2; backdrop(sg, f * T, T, TH, c.i, f); renderer.render(scene, cam); sg.drawImage(renderer.domElement, f * T, 0); pixelate(sg, f * T, T, TH); }
    strip.push(sv.toDataURL('image/png')); scene.remove(m); m.position.y = 0; cam.aspect = 1; cam.updateProjectionMatrix();
  }
  renderer.dispose();

  // the live top-screen stage: the selected model turns, bobs and pops in, and follows the pointer
  function makeStage(canvas) {
    let r; try { r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true }); } catch { return null; }
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xe9f5db, 0x213327, 1.8)); const sn = new THREE.DirectionalLight(0xfff0d0, 2.4); sn.position.set(-3, 6, 6); sc.add(sn);
    const cm = new THREE.PerspectiveCamera(28, 1, .1, 50); cm.position.set(1.4, 2.5, 5.2); cm.lookAt(0, 1.15, 0);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let obj = null, t0 = 0, px = 0, py = 0, raf = 0, ticks = [];
    function size() { const w = canvas.clientWidth || 300, h = canvas.clientHeight || 300; r.setSize(Math.max(1, Math.round(w / 3)), Math.max(1, Math.round(h / 3)), false); cm.aspect = w / h; cm.updateProjectionMatrix(); }
    function draw(now) {
      if (!obj) return; const t = (now - t0) / 1000;
      for (const f of ticks) f(still ? .7 : t * 1.05);
      obj.rotation.y = -.5 + (still ? 0 : t * .55) + px * .6; obj.rotation.x = py * .12;
      obj.position.y = still ? 0 : Math.sin(t * 2.2) * .07;
      obj.scale.setScalar(still ? 1 : 1 - Math.exp(-t * 7) * Math.cos(t * 13)); r.render(sc, cm);
    }
    function loop(now) { raf = document.hidden ? 0 : requestAnimationFrame(loop); draw(now); }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !still && !raf) raf = requestAnimationFrame(loop); });
    return {
      size,
      show(ids, folderName) { // one model id, or a folder name plus its project ids
        if (obj) sc.remove(obj); obj = new THREE.Group(); ticks = [];
        const m = folderName ? make(0, openFolder(folderName, ids), true) : make(ids[0]); obj.add(m); if (m.userData.tick) ticks.push(m.userData.tick);
        sc.add(obj); t0 = performance.now(); size(); if (still) draw(t0); else if (!raf) raf = requestAnimationFrame(loop);
      },
      point(x, y) { px = x; py = y; },
    };
  }
  return { icon, art, strip, makeStage };
}
