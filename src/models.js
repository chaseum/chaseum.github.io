// Renders each project's low-poly model once, returns one PNG data URL per channel (null if WebGL is unavailable).
import * as THREE from 'three';

export async function renderIcons(channels, folders = []) {
  try { await Promise.all([document.fonts.load('900 40px Nunito'), document.fonts.load('900 40px "M PLUS Rounded 1c"')]); } catch {}
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas'), antialias: false, alpha: true }); if (!renderer.getContext()) return null; } catch { return null; }
  const COL = { bg: 0x142018, deep: 0x213327, mid: 0x355241, sage: 0xb5c99a, matcha: 0xcfe1a8, mint: 0xe9f5db, cream: 0xe8e7d3, pink: 0xe6afc2, ink: 0x0b120e, tan: 0xd9c9a0, dark: 0x0f1a13 };
  let seed = 1; const rand = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // PS2-style look: toon light bands, a soft 32px texture, no vertex wobble, and a dark hull outline on every part
  const bands = new THREE.DataTexture(new Uint8Array([115, 115, 115, 255, 170, 170, 170, 255, 225, 225, 225, 255, 255, 255, 255, 255]), 4, 1, THREE.RGBAFormat); bands.minFilter = bands.magFilter = THREE.NearestFilter; bands.needsUpdate = true;
  const tex = new THREE.DataTexture(Uint8Array.from({ length: 32 * 32 * 4 }, (_, i) => (i % 4 === 3 ? 255 : 226 + (((i >> 2) * 7919) % 30))), 32, 32, THREE.RGBAFormat); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
  const M = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: bands, map: tex });
  const OUT = new THREE.MeshBasicMaterial({ color: 0x0b120e, side: THREE.BackSide });
  OUT.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position * 1.025 + normalize(position) * 0.012;'); };
  function lowpoly(geo, color, amt = 0.05, sideColor) {
    const g = geo.index ? geo.toNonIndexed() : geo; g.computeVertexNormals();
    const n = g.attributes.position.count, nrm = g.attributes.normal, col = new Float32Array(n * 3);
    const a = new THREE.Color(color), b = new THREE.Color(sideColor ?? color), c = new THREE.Color();
    for (let i = 0; i < n; i += 3) { c.copy(sideColor !== undefined && Math.abs(nrm.getZ(i)) < 0.8 ? b : a).offsetHSL(0, 0, 0); for (let k = 0; k < 3; k++) { col[(i + k) * 3] = c.r; col[(i + k) * 3 + 1] = c.g; col[(i + k) * 3 + 2] = c.b; } }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
  }
  const P = (g, geo, color, x = 0, y = 0, z = 0, amt, side) => { const m = new THREE.Mesh(lowpoly(geo, color, amt, side), M); m.position.set(x, y, z); g.add(m); return m; };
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
    const bow = P(v, box(.04, 2.3, .04), 0x4a2c18, .72, .15, .24, 0); bow.rotation.z = .1; B(v, box(.02, 2.0, .02), COL.cream, .71, .15, .27).rotation.z = .1;
    return v;
  }
  const MODELS = {
    viola: g => viola(g),
    successor: g => {
      P(g, box(3.0, .14, 1.5), COL.mid, 0, .07, 0); P(g, box(.5, .12, .4), COL.dark, -.6, .2, .1, 0);
      P(g, box(1.9, 1.3, .22), COL.deep, -.55, 1.45, -.2); B(g, box(1.65, 1.05, .04), COL.dark, -.55, 1.45, -.08);
      for (let i = 0; i < 4; i++) B(g, box(1.0 - i * .15, .1, .02), i === 3 ? COL.pink : COL.matcha, -.85 + (.5 - i * .08) * .0 - .0 + (1.0 - i * .15) * .0 - .0, 1.75 - i * .24, -.05);
      P(g, box(.3, .5, .25), COL.mid, -.55, .6, -.2); P(g, box(.9, .1, .5), COL.mid, -.55, .18, -.2);
      const r = new THREE.Group(); r.position.set(1.05, .14, .1); r.rotation.y = -.5; g.add(r);
      P(r, box(.6, .7, .42), COL.sage, 0, .7, 0, .03); P(r, box(.7, .5, .5), COL.matcha, 0, 1.3, 0, .03);
      B(r, box(.14, .16, .04), COL.dark, -.16, 1.34, .26); B(r, box(.14, .16, .04), COL.dark, .16, 1.34, .26); B(r, box(.3, .05, .04), COL.pink, 0, 1.14, .26);
      P(r, cyl(.03, .03, .35, 5), COL.deep, 0, 1.72, 0, 0); P(r, ico(.08), COL.pink, 0, 1.94, 0, 0);
      for (const s of [-1, 1]) { P(r, box(.14, .55, .16), COL.sage, s * .4, .75, 0, 0); P(r, box(.2, .3, .24), COL.mid, s * .17, .15, 0, 0); }
    },
    teraton: g => {
      P(g, box(2.2, 1.9, 1.5), COL.tan, 0, 1.15, 0); P(g, box(1.5, 1.3, 1), COL.tan, 0, 1.1, -1.1, .06); B(g, box(1.75, 1.45, .05), COL.dark, 0, 1.25, .78);
      B(g, ico(.28), COL.matcha, 0, 1.55, .82); B(g, cyl(.22, .3, .6, 6), COL.matcha, 0, 1.0, .82); B(g, box(1.4, .05, .02), COL.pink, 0, .68, .82);
      P(g, cyl(.08, .08, .08, 6), COL.pink, .85, .35, .78); P(g, box(2.4, .2, 1.7), COL.mid, 0, .1, 0);
      P(g, box(1.9, .12, .6), COL.cream, 0, .26, 1.3, 0); B(g, box(1.6, .04, .3), COL.dark, 0, .33, 1.3);
      for (const [x, y, w] of [[0, 1.25, 1.95], [0, 2.18, 1.95]]) P(g, box(w, .1, 1.62), COL.tan, x, y + (y > 2 ? 0 : -1.2), 0, 0);
    },
    gym: g => {
      P(g, box(3.0, .12, 1.8), COL.mid, 0, .06, 0); P(g, box(2.8, .04, .08), 0xe0b64a, 0, .13, .75, 0);
      for (const x of [-.7, .7]) { P(g, box(.12, .75, .16), COL.dark, x, .5, -.35, 0); const c = P(g, box(.3, .08, .2), COL.dark, x, .92, -.35, 0); }
      const d = new THREE.Group(); d.position.set(0, 1.1, -.35); g.add(d);
      P(d, cyl(.09, .09, 2.0, 8), COL.cream, 0, 0, 0, 0).rotation.z = Math.PI / 2;
      for (const s of [-1, 1]) { P(d, cyl(.46, .46, .46, 6), COL.deep, s * .95, 0, 0, 0).rotation.z = Math.PI / 2; P(d, cyl(.34, .34, .14, 6), COL.matcha, s * 1.24, 0, 0, 0).rotation.z = Math.PI / 2; P(d, cyl(.47, .47, .06, 6), COL.pink, s * .66, 0, 0, 0).rotation.z = Math.PI / 2; }
      P(g, ico(.42, 1), COL.pink, .9, .5, .5, .03); P(g, new THREE.TorusGeometry(.22, .06, 5, 8), COL.pink, .9, 1.0, .5, 0);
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
      P(g, box(2.8, .3, 2.3), COL.deep, 0, .15, 0); P(g, cyl(1.05, 1.05, .08, 16), COL.mid, -.1, .34, .05, 0); P(g, cyl(.98, .98, .05, 16), COL.dark, -.1, .4, .05, 0);
      for (const r of [.78, .58]) B(g, new THREE.TorusGeometry(r, .012, 3, 20), COL.deep, -.1, .43, .05).rotation.x = Math.PI / 2;
      P(g, cyl(.33, .33, .05, 12), COL.pink, -.1, .44, .05, 0); B(g, cyl(.05, .05, .1, 6), COL.cream, -.1, .5, .05);
      const arm = new THREE.Group(); arm.position.set(1.05, .3, -.8); arm.rotation.y = .75; g.add(arm);
      P(arm, cyl(.16, .2, .2, 8), COL.cream, 0, .1, 0, 0); P(arm, box(.06, .06, 1.35), COL.cream, 0, .3, .62, 0); P(arm, box(.16, .05, .22), COL.pink, 0, .28, 1.35, 0);
      const sl = P(g, box(1.35, 1.35, .06), COL.cream, -.75, 1.0, -1.0, 0); sl.rotation.set(-.12, .3, 0); B(sl, cyl(.5, .5, .02, 14), COL.dark, 0, 0, .04).rotation.x = Math.PI / 2; B(sl, cyl(.17, .17, .03, 10), COL.pink, 0, 0, .05).rotation.x = Math.PI / 2;
    },
    ship: g => {
      const hs = new THREE.Shape(); hs.moveTo(-1.7, -.4); hs.lineTo(1.0, -.42); hs.lineTo(1.9, 0); hs.lineTo(1.0, .42); hs.lineTo(-1.7, .4); hs.closePath();
      const hull = new THREE.ExtrudeGeometry(hs, { depth: .5, bevelEnabled: false }); hull.rotateX(-Math.PI / 2);
      P(g, hull, COL.sage, 0, .12, 0, .04, COL.mid); P(g, box(3.4, .1, .7), COL.pink, 0, .2, 0, 0); P(g, box(3.0, .05, .6), COL.tan, -.1, .64, 0, 0);
      for (const [x, d] of [[1.0, 1], [-1.15, -1]]) { P(g, cyl(.3, .34, .2, 8), COL.mid, x, .76, 0, 0); for (const z of [-.1, .1]) P(g, box(.75, .07, .07), COL.deep, x + d * .45, .84, z, 0); }
      P(g, box(.8, .5, .55), COL.cream, -.15, .92, 0); P(g, box(.6, .4, .45), COL.cream, -.15, 1.37, 0); P(g, box(.4, .3, .5), COL.mint, -.15, 1.7, 0);
      B(g, box(.5, .08, .02), COL.dark, -.15, 1.4, .24); P(g, cyl(.03, .03, .6, 4), COL.deep, -.15, 2.1, 0, 0); P(g, box(.3, .05, .05), COL.deep, -.15, 1.95, 0, 0); B(g, box(.3, .18, .02), COL.pink, 0, 2.3, 0);
      P(g, cyl(.15, .19, .5, 6), COL.deep, -.75, .95, 0, 0);
      P(g, box(4.0, .06, 1.7), COL.mid, 0, .03, 0); for (let i = -1; i <= 1; i++) B(g, box(.02, .02, 1.6), COL.matcha, i * 1.2, .07, 0);
    },
    clip: g => {
      P(g, box(1.7, 2.3, .14), COL.tan, 0, 1.4, 0); P(g, box(1.45, 2.0, .08), COL.cream, 0, 1.4, .1, .03); P(g, box(.7, .3, .16), COL.deep, 0, 2.5, .08, 0);
      B(g, box(.15, .5, .04), COL.matcha, -.3, 1.85, .18).rotation.z = -.7; B(g, box(.15, .9, .04), COL.matcha, .08, 1.95, .18).rotation.z = .6;
      for (let i = 0; i < 3; i++) B(g, box(1.0 - i * .15, .1, .02), i === 2 ? COL.pink : COL.mid, 0, 1.2 - i * .3, .17);
      P(g, cyl(1, 1.1, .12, 8), COL.mid, 0, .06, 0);
    },
    cup: g => {
      const prof = [[0, 0], [.5, 0], [.58, .1], [1.0, .32], [1.2, .72], [1.22, 1.0], [1.14, 1.0], [0, 1.0]].map(([x, y]) => new THREE.Vector2(x, y));
      P(g, new THREE.LatheGeometry(prof, 10), COL.cream, 0, .1, 0, .04, COL.sage); P(g, cyl(1.12, 1.12, .04, 10), 0x93b45f, 0, 1.0, 0, 0);
      B(g, new THREE.TorusGeometry(1.17, .04, 3, 10), COL.mint, 0, 1.1, 0).rotation.x = Math.PI / 2; B(g, cyl(.35, .35, .02, 8), 0xb7d484, -.2, 1.13, .1);
      P(g, cyl(.1, .12, .7, 8), COL.tan, 1.65, .45, .3, .03); P(g, cyl(.38, .13, .6, 10), COL.tan, 1.65, 1.05, .3, .03); P(g, ico(.3, 1), COL.tan, 1.65, 1.35, .3, 0).scale.y = .5;
      P(g, cyl(.3, .32, .05, 8), COL.mid, 1.65, .02, .3, 0); P(g, ico(.12), COL.pink, -1.2, 1.7, .3, 0);
    },
    lab: g => {
      P(g, cyl(1.3, 1.4, .14, 8), COL.mid, 0, .07, 0);
      const h = P(g, ico(.8, 1), COL.cream, -.5, 1.0, 0, .04); h.scale.y = 1.1; P(g, cyl(.3, .4, .4, 6), COL.cream, -.5, .35, 0, .03);
      const cap = new THREE.Mesh(lowpoly(new THREE.SphereGeometry(.84, 9, 5, 0, 6.283, 0, 1.25), COL.sage, .03), M); cap.position.set(-.5, 1.0, 0); cap.scale.y = 1.1; g.add(cap);
      B(g, box(.14, .18, .04), COL.dark, -.78, 1.05, .78); B(g, box(.14, .18, .04), COL.dark, -.22, 1.05, .78); B(g, box(.26, .05, .04), COL.pink, -.5, .8, .78);
      for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28, r = i ? .66 : 0; const e = P(g, ico(.07), COL.pink, -.5 + Math.cos(a) * r * .8, 1.0 + Math.sqrt(Math.max(.01, .71 - r * r)) * 1.1 * (i ? .85 : 1) + .04, Math.sin(a) * r * .8, 0); }
      P(g, box(1.2, .9, .12), COL.deep, 1.2, 1.15, -.2); B(g, box(1.05, .75, .02), COL.dark, 1.2, 1.15, -.13); P(g, box(.2, .35, .15), COL.mid, 1.2, .5, -.2); P(g, box(.7, .08, .4), COL.mid, 1.2, .3, -.2);
      [.15, .35, .2, .5, .3, .12, .4].forEach((h, i) => B(g, box(.07, h, .02), i % 3 ? COL.matcha : COL.pink, .82 + i * .12, 1.15 - .1, -.12));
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

  /* ---------- game-scene base: a floating mini world with moving parts (windmill, cart on a track, flag, birds, clouds, memory orb) ---------- */
  const KX = 1.5; // the island is wider than deep, so the title and text can sit on it
  const ph = t => ((t / 6.2832) % 1 + 1) % 1; // 0..1 loop of the tick clock
  function island(root, v) {
    const isl = new THREE.Group(); root.add(isl);
    P(isl, cyl(2.3, 2.1, .4, 10), [COL.sage, COL.matcha, 0xc9b98a, COL.sage][v % 4], 0, 0, 0, 0).scale.x = KX;
    P(isl, cyl(2.1, .5, 1.5, 10), 0x8a6a43, 0, -.95, 0, 0).scale.x = KX;
    P(isl, ico(.4), 0x6e5234, 1.1 * KX, -.9, .35, 0); P(isl, ico(.32), 0x6e5234, -.8 * KX, -1.0, -.7, 0);
    const ring = P(isl, new THREE.TorusGeometry(1.6, .04, 4, 28), COL.tan, 0, .2, 0, 0); ring.rotation.x = Math.PI / 2; ring.scale.x = KX;
    const cart = new THREE.Group(); isl.add(cart); P(cart, box(.3, .14, .2), COL.mid, 0, .3, 0, 0); P(cart, ico(.09), COL.pink, 0, .43, 0, 0);
    const wm = new THREE.Group(); wm.position.set(-1.5 * KX, .2, -1.2); isl.add(wm); P(wm, cyl(.16, .26, .8, 6), COL.cream, 0, .4, 0, 0); P(wm, new THREE.ConeGeometry(.26, .3, 6), COL.mid, 0, .95, 0, 0);
    const blades = new THREE.Group(); blades.position.set(0, .75, .22); wm.add(blades); P(blades, box(.08, .95, .03), COL.mint, 0, 0, 0, 0); P(blades, box(.95, .08, .03), COL.mint, 0, 0, 0, 0);
    const fp = new THREE.Group(); fp.position.set(1.4 * KX, .2, 1.1); isl.add(fp); P(fp, cyl(.025, .025, .95, 4), COL.deep, 0, .47, 0, 0);
    const flagG = new THREE.Group(); flagG.position.set(0, .8, 0); fp.add(flagG); P(flagG, box(.42, .22, .02), COL.pink, .21, 0, 0, 0);
    const trees = [[-1.9, .5, 1], [1.85, -.6, .9], [-.8, -1.85, .8], [.9, -1.75, 1], [-3.2, -.2, .9], [3.1, .6, 1]].map(([x, z, k]) => { const t = new THREE.Group(); t.position.set(x, .2, z); isl.add(t); P(t, box(.14 * k, .4 * k, .14 * k), COL.tan, 0, .2 * k, 0, 0); const f = P(t, new THREE.ConeGeometry(.4 * k, .85 * k, 6), COL.mid, 0, .75 * k, 0, 0); return { f, ph: rand() * 6.28 }; });
    for (let k = 0; k < 9; k++) { const a = rand() * 6.28, r = 1.05 + rand() * .35; P(isl, ico(.07), k % 2 ? COL.pink : COL.cream, Math.cos(a) * r * KX, .22, Math.sin(a) * r, 0); }
    const orb = new THREE.Group(); isl.add(orb); P(orb, ico(.2, 1), COL.pink, 0, 0, 0, 0);
    const birds = [0, 1].map(k => { const b = new THREE.Group(); isl.add(b); const w = [-1, 1].map(s => { const q = new THREE.Group(); b.add(q); P(q, box(.22, .02, .09), COL.cream, s * .11, 0, 0, 0); return q; }); return { b, w, ph: k * 3.1 }; });
    const clouds = [0, 1, 2].map(k => { const c = new THREE.Group(); isl.add(c); P(c, ico(.26), COL.cream, 0, 0, 0, 0); P(c, ico(.19), COL.cream, .26, -.04, 0, 0); P(c, ico(.17), COL.cream, -.24, -.05, 0, 0); return { c, ph: k * 2.09, y: 1.4 + k * .6 }; });
    isl.userData.extra = [];
    isl.userData.tick = t => {
      isl.position.y = Math.sin(t) * .08;
      cart.position.set(Math.cos(t) * 1.6 * KX, 0, Math.sin(t) * 1.6); cart.rotation.y = -t;
      blades.rotation.z = t * 2; flagG.rotation.y = Math.sin(2 * t) * .4;
      orb.position.y = 3.5 + Math.sin(2 * t) * .12; orb.rotation.y = t;
      for (const k of trees) k.f.rotation.z = Math.sin(2 * t + k.ph) * .07;
      for (const k of birds) { const a = t + k.ph; k.b.position.set(Math.cos(a) * 2.3 * KX, 2.6 + Math.sin(2 * a) * .15, Math.sin(a) * 1.8); k.b.rotation.y = -a; k.w[0].rotation.z = Math.sin(8 * t) * .6; k.w[1].rotation.z = -Math.sin(8 * t) * .6; }
      for (const k of clouds) { const a = t + k.ph; k.c.position.set(Math.cos(a) * 2.45 * KX, k.y, Math.sin(a) * 1.3 - .3); }
      for (const f of isl.userData.extra) f(t);
    };
    isl.userData.tick(0); return isl;
  }
  // one themed, moving prop per project; each returns its tick
  const PROPS = {
    viola: (g, a, b) => { P(g, cyl(.03, .03, .8, 5), COL.deep, a[0], .6, a[1]); P(g, box(.5, .36, .04), COL.cream, a[0], 1.0, a[1]).rotation.x = -.3; const n = P(g, box(.14, .14, .14), COL.pink, b[0], .9, b[1]); return t => { n.position.y = .9 + Math.sin(2 * t) * .15; n.rotation.y = t * 2; }; },
    successor: (g, a, b) => { for (const q of [a, b]) { P(g, box(.36, .8, .3), COL.mid, q[0], .6, q[1]); P(g, box(.3, .06, .02), COL.matcha, q[0], .75, q[1] + .16); } const l = P(g, box(.1, .06, .02), COL.pink, a[0], .55, a[1] + .16); return t => l.scale.setScalar(Math.sin(4 * t) > 0 ? 1 : .3); },
    teraton: (g, a, b) => { P(g, box(.4, .7, .32), COL.mid, a[0], .55, a[1]); P(g, cyl(.02, .02, .6, 4), COL.cream, b[0], .5, b[1]); const o = P(g, ico(.09), COL.pink, b[0], .85, b[1]); return t => o.scale.setScalar(1 + Math.sin(4 * t) * .4); },
    gym: (g, a, b) => { const d = new THREE.Group(); d.position.set(a[0], .3, a[1]); g.add(d); P(d, cyl(.04, .04, .6, 5), COL.deep, 0, 0, 0).rotation.z = Math.PI / 2; for (const s of [-1, 1]) P(d, cyl(.16, .16, .08, 6), COL.mid, s * .3, 0, 0).rotation.z = Math.PI / 2; P(g, box(.3, .3, .3), COL.tan, b[0], .35, b[1]); return t => { d.position.y = .3 + Math.abs(Math.sin(2 * t)) * .35; }; },
    paws: (g, a, b) => { const bn = new THREE.Group(); bn.position.set(a[0], .3, a[1]); g.add(bn); P(bn, box(.5, .1, .1), COL.cream, 0, 0, 0); for (const s of [-1, 1]) P(bn, ico(.1), COL.cream, s * .27, 0, 0); P(g, cyl(.1, .1, .03, 6), COL.pink, b[0], .22, b[1]); return t => { bn.position.y = .3 + Math.abs(Math.sin(3 * t)) * .25; }; },
    shield: (g, a, b) => { for (let k = 0; k < 3; k++) P(g, box(.08, .5, .08), COL.tan, a[0] + k * .28 - .28, .45, a[1]); P(g, box(.8, .07, .05), COL.tan, a[0], .55, a[1]); const o = P(g, ico(.14), COL.deep, b[0], .45, b[1]); return t => { o.rotation.y = t * 2; o.position.y = .45 + Math.sin(2 * t) * .08; }; },
    face: (g, a, b) => { P(g, cyl(.03, .03, .7, 5), COL.deep, a[0], .55, a[1]); const c = new THREE.Group(); c.position.set(a[0], .95, a[1]); g.add(c); P(c, box(.3, .22, .22), COL.deep, 0, 0, 0); P(c, ico(.08), COL.sage, 0, 0, .14); P(g, box(.2, .2, .03), COL.pink, b[0], .35, b[1]); P(g, box(.2, .2, .03), COL.cream, b[0] + .22, .33, b[1] + .1); return t => { c.rotation.y = Math.sin(t) * .8; }; },
    vinyl: (g, a, b) => { P(g, box(.4, .6, .3), COL.deep, a[0], .5, a[1]); const n1 = P(g, box(.1, .1, .1), COL.pink, b[0], .7, b[1]), n2 = P(g, box(.1, .1, .1), COL.matcha, b[0] + .2, .9, b[1]); return t => { n1.position.y = .7 + Math.sin(2 * t) * .15; n2.position.y = .9 + Math.cos(2 * t) * .15; }; },
    ship: (g, a, b) => { const s = new THREE.Group(); s.position.set(a[0], .3, a[1]); g.add(s); P(s, box(.5, .14, .24), COL.tan, 0, 0, 0); P(s, cyl(.02, .02, .5, 4), COL.deep, 0, .3, 0); P(s, box(.02, .3, .26), COL.cream, 0, .32, .02); P(g, cyl(.25, .25, .04, 8), COL.mid, a[0], .2, a[1]); return t => { s.position.y = .3 + Math.sin(2 * t) * .05; s.rotation.z = Math.sin(2 * t) * .1; }; },
    clip: (g, a, b) => { const sh = []; for (let k = 0; k < 3; k++) sh.push(P(g, box(.42, .03, .3), k % 2 ? COL.cream : COL.mint, a[0], .24 + k * .04, a[1])); return t => { sh[2].rotation.y = t; sh[2].position.y = .32 + Math.sin(2 * t) * .04; }; },
    cup: (g, a, b) => { for (const q of [a, b]) { P(g, cyl(.13, .1, .22, 8), COL.cream, q[0], .32, q[1]); P(g, cyl(.11, .11, .02, 8), COL.tan, q[0], .43, q[1]); } const s = P(g, ico(.07), COL.mint, a[0], .6, a[1]); return t => { const k = ph(t); s.position.y = .5 + k * .5; s.scale.setScalar(1 - k * .7); }; },
    lab: (g, a, b) => { P(g, cyl(.12, .12, .3, 8), COL.mint, a[0], .36, a[1]); P(g, cyl(.05, .1, .4, 6), COL.mint, b[0], .4, b[1]); const s = P(g, ico(.06), COL.pink, b[0], .6, b[1]); return t => { const k = ph(t); s.position.y = .5 + k * .6; s.scale.setScalar(1 - k * .6); }; },
    mail: (g, a, b) => { P(g, box(.3, .03, .2), COL.cream, a[0], .22, a[1]); const l = P(g, box(.24, .03, .16), COL.pink, b[0], .6, b[1]); return t => { l.position.y = .7 + Math.sin(2 * t) * .2; l.rotation.y = t; l.rotation.z = Math.sin(t) * .3; }; },
  };
  function stand(root, key) { // the project model, scaled to fit at the middle of the island
    const pg = new THREE.Group(); key(pg);
    const bb = new THREE.Box3().setFromObject(pg), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
    const wrap = new THREE.Group(); wrap.add(pg); pg.position.set(-c.x, -bb.min.y, -c.z);
    wrap.scale.setScalar(Math.min(2.8 / Math.max(sz.x, sz.z), 3.0 / sz.y)); wrap.position.set(0, .2, 0); root.add(wrap);
  }
  /* ---------- open folder: the folder's projects rise out of it and sink back ---------- */
  const openFolder = (name, kidIds) => g => {
    // a manila file folder seen from above-front: tabbed back panel, white paper stack with a clip, a lower front cover tipped toward you, projects jumping out
    const root = new THREE.Group(); root.rotation.set(.02, .45, 0); g.add(root);
    const MAN = 0xe3c97e, MAN2 = 0xcdb064, W = 3.2;
    P(root, box(W, 2.1, .06), MAN, 0, 1.1, -.5, .02); P(root, box(1.1, .26, .06), MAN, .85, 2.35, -.5, .02);
    const sheets = [0, 1, 2, 3, 4].map(k => P(root, box(2.9, 1.9, .02), k % 2 ? COL.mint : 0xf4f1dc, -.03 * k + .06, .98 + k * .012, -.44 + k * .075, 0));
    P(root, box(.34, .16, .1), 0x9fd1c7, -.7, 1.95, -.2, 0); P(root, box(.34, .16, .1), COL.pink, .1, 1.95, -.2, 0);
    const kids = kidIds.slice(0, 4).map((id, k, arr) => { const m = make(id, null, true); m.scale.multiplyScalar(.42); m.position.set((k - (arr.length - 1) / 2) * .85, .9, -.05); root.add(m); return { m, x: m.position.x, ph: k * 1.7 }; });
    const fs = new THREE.Shape(); fs.moveTo(-W / 2, 0); fs.lineTo(-W / 2, 1.15); fs.lineTo(-.7, 1.15); fs.lineTo(-.55, 1.32); fs.lineTo(.2, 1.32); fs.lineTo(.35, 1.15); fs.lineTo(W / 2, 1.15); fs.lineTo(W / 2, 0); fs.closePath();
    const flap = new THREE.Group(); flap.position.set(0, .02, .5); root.add(flap);
    P(flap, new THREE.ExtrudeGeometry(fs, { depth: .06, bevelEnabled: false }), MAN2, 0, 0, 0, .02);
    const ic = new THREE.Group(); ic.position.set(0, -.12, .07); ic.scale.setScalar(1.0); flap.add(ic); (FOLDERS[name] || FOLDERS.Tools)(ic);
    const sparks = [0, 1, 2, 3].map(k => ({ m: P(root, ico(.07), k % 2 ? COL.pink : COL.cream, 0, 0, .3), ph: k * 1.6 }));
    g.userData.tick = t => {
      flap.rotation.x = .38 + Math.sin(2 * t) * .03;
      for (const o of kids) { const r = .5 + .5 * Math.sin(t + o.ph); o.m.position.set(o.x, 1.15 + r * 1.9, .0); o.m.rotation.z = Math.sin(2 * t + o.ph) * .12; o.m.rotation.y = Math.sin(t + o.ph) * .4; }
      sheets.forEach((q, k) => { q.rotation.z = Math.sin(2 * t + k) * .02; });
      for (const o of sparks) { const a = 3 * t + o.ph; o.m.position.set(Math.cos(a) * 1.7, 3.9 + Math.sin(2 * a) * .3, .3); o.m.scale.setScalar(.7 + .5 * Math.sin(a)); }
    };
  };

  function make(i, key, raw, fitW = 2.5) { // raw: just the model, no island (used for folder contents and the folder itself)
    seed = 100 + i * 17; const g = new THREE.Group(), build = key || MODEL_BY[i];
    if (raw) build(g); else { const isl = island(g, i); stand(g, build); const px = PROPS[modelOf[i]]?.(isl, [.9 * KX, .75], [-1.0 * KX, .65]); if (px) isl.userData.extra.push(px); g.userData.tick = isl.userData.tick; }
    const tk = g.userData.tick, bb = new THREE.Box3(); // bounds over the whole animation loop, so nothing clips at any phase
    for (let k = 0; k < 8; k++) { tk?.(k * .785); g.updateMatrixWorld(true); bb.expandByObject(g); } tk?.(0);
    const sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
    const inner = new THREE.Group(); inner.add(g); g.position.set(-c.x, -bb.min.y, -c.z);
    const out = new THREE.Group(); out.add(inner); out.userData.tick = g.userData.tick;
    out.scale.setScalar(raw ? 2.2 / Math.max(sz.y, sz.x * 1.05, sz.z * 1.05) : Math.min(fitW / Math.max(sz.x, sz.z), 2.4 / sz.y)); return out;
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
      for (let k = 0; k < 3; k++) px[p + k] = Math.max(0, Math.min(255, Math.round(px[p + k] / 8 + t * 0.5) * 8));
    }
    g.putImageData(im, ox, 0);
  }
  const S = 128, F = 16, T = 128, TH = 100, icon = [], art = [], strip = [];
  // game key art for the tile label: sunburst, hills, sparkles, the project's hero object, and a chunky title logo
  const FONT = '"M PLUS Rounded 1c", Nunito, sans-serif', CATWORD = { work: 'WORK', hacks: 'HACKATHON', tools: 'TOOLS', featured: 'PROJECT', me: 'ABOUT' };
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  function keyart(g, w, h, c, f) {
    const k = f / F * Math.PI * 2, cx = w * .5, cy = h * .66;
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, rgba(c.color, 1)); gr.addColorStop(1, '#f4f1dc'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.35)'; // sunburst: 7 pairs, shifted one pair per loop so it repeats
    for (let r = 0; r < 14; r += 2) { const a0 = k / 7 + r * Math.PI / 7, a1 = a0 + Math.PI / 14; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * w, cy + Math.sin(a0) * w); g.lineTo(cx + Math.cos(a1) * w, cy + Math.sin(a1) * w); g.fill(); }
    g.fillStyle = '#6f9a5c'; g.beginPath(); g.moveTo(0, h * .82); for (let x = 0; x <= w; x += 4) g.lineTo(x, h * .78 + 3 * Math.sin(x / 14 + c.i)); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.fillStyle = '#355241'; g.fillRect(0, h * .93, w, h); g.fillStyle = 'rgba(11,18,14,.28)'; g.beginPath(); g.ellipse(cx, h * .87, w * .22, h * .045, 0, 0, 7); g.fill();
    g.fillStyle = '#fff'; for (let j = 0; j < 5; j++) { const s = 1.5 + 1.5 * Math.abs(Math.sin(k + j * 1.3)), x = (j * 29 + c.i * 11) % (w - 16) + 8, y = h * (.3 + ((j * 37) % 40) / 100); g.fillRect(x - s, y - .5, s * 2 + 1, 1.5); g.fillRect(x - .5, y - s, 1.5, s * 2 + 1); }
  }
  function logo(g, w, h, c) {
    const same = c.title.toLowerCase() === c.short.toLowerCase(), words = (same ? (CATWORD[c.cat] || 'CB') : c.title).split(' '), lines = [];
    for (const wd of words) { const l = lines[lines.length - 1]; if (l && (l + ' ' + wd).length <= 10) lines[lines.length - 1] = l + ' ' + wd; else lines.push(wd); }
    let fs = 19; g.font = `900 ${fs}px ${FONT}`; while (fs > 9 && Math.max(...lines.map(l => g.measureText(l).width)) > w * .86) g.font = `900 ${--fs}px ${FONT}`;
    g.save(); g.translate(w / 2, h * .18); g.rotate(-.05); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    lines.forEach((l, j) => { const y = (j - (lines.length - 1) / 2) * fs * 1.0; g.lineWidth = fs * .3; g.strokeStyle = '#0b120e'; g.strokeText(l, 1, y + 2); g.strokeText(l, 0, y); const gg = g.createLinearGradient(0, y - fs / 2, 0, y + fs / 2); gg.addColorStop(0, '#fff'); gg.addColorStop(1, '#e9f5db'); g.fillStyle = gg; g.fillText(l, 0, y); });
    g.restore();
  }
  for (const c of channels) {
    const m = make(c.i, null, true); m.scale.multiplyScalar(.9); scene.add(m);
    renderer.setSize(T, TH, false); cam.aspect = T / TH; cam.updateProjectionMatrix(); cam.position.set(1.0, 1.6, 4.8); cam.lookAt(0, 1.05, 0);
    const sv = document.createElement('canvas'); sv.width = T * F; sv.height = TH; const sg = sv.getContext('2d', { willReadFrequently: true });
    for (let f = 0; f < F; f++) {
      const k = f / F * Math.PI * 2; m.rotation.y = -.5 + Math.sin(k) * .45; m.position.y = Math.sin(2 * k) * .04;
      sg.save(); sg.translate(f * T, 0); keyart(sg, T, TH, c, f); sg.restore(); const tc = document.createElement('canvas'); tc.width = T; tc.height = TH; const tg = tc.getContext('2d', { willReadFrequently: true });
      renderer.render(scene, cam); tg.drawImage(renderer.domElement, 0, 0); pixelate(tg, 0, T, TH); sg.drawImage(tc, f * T, 0); sg.save(); sg.translate(f * T, 0); logo(sg, T, TH, c); sg.restore();
    }
    strip.push(sv.toDataURL('image/png')); scene.remove(m);
    const cv = document.createElement('canvas'); cv.width = T; cv.height = TH; cv.getContext('2d').drawImage(sv, 0, 0); const url = cv.toDataURL('image/png'); art.push(url); icon.push(url);
  }
  cam.aspect = 1; cam.updateProjectionMatrix(); cam.position.set(1.4, 2.5, 5.2); cam.lookAt(0, 1.15, 0);
  // folder tiles: the open 3D folder with its projects hopping out, 16 looping frames each
  const fstrip = {};
  for (const fo of folders) {
    const m = make(0, openFolder(fo.title, fo.kids.map(k => k.i)), true); scene.add(m); renderer.setSize(S, S, false);
    const sv = document.createElement('canvas'); sv.width = S * F; sv.height = S; const sg = sv.getContext('2d', { willReadFrequently: true });
    for (let f = 0; f < F; f++) { m.userData.tick?.((f / F) * Math.PI * 2); renderer.render(scene, cam); sg.drawImage(renderer.domElement, f * S, 0); pixelate(sg, f * S, S, S); }
    fstrip[fo.title] = sv.toDataURL('image/png'); scene.remove(m);
  }
  renderer.dispose();

  // the live top-screen stage: the selected model turns, bobs and pops in, and follows the pointer
  function makeStage(canvas) {
    let r; try { r = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true }); } catch { return null; }
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xe9f5db, 0x213327, 1.8)); const sn = new THREE.DirectionalLight(0xfff0d0, 2.4); sn.position.set(-3, 6, 6); sc.add(sn);
    const cm = new THREE.PerspectiveCamera(28, 1, .1, 50); cm.position.set(1.4, 2.5, 5.2); cm.lookAt(0, 1.15, 0);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let obj = null, t0 = 0, px = 0, py = 0, raf = 0, ticks = [];
    function size() { const w = canvas.clientWidth || 300, h = canvas.clientHeight || 300; r.setSize(Math.max(1, Math.round(w / 2)), Math.max(1, Math.round(h / 2)), false); cm.aspect = w / h; cm.updateProjectionMatrix(); }
    function draw(now) {
      if (!obj) return; const t = (now - t0) / 1000;
      for (const f of ticks) f(still ? .7 : t * 1.05);
      obj.rotation.y = -.25 + (still ? 0 : Math.sin(t * .6) * .22) + px * .3; obj.rotation.x = py * .12;
      obj.position.y = still ? 0 : Math.sin(t * 2.2) * .05;
      obj.scale.setScalar(still ? 1 : 1 - Math.exp(-t * 7) * Math.cos(t * 13)); r.render(sc, cm);
    }
    function loop(now) { raf = document.hidden ? 0 : requestAnimationFrame(loop); draw(now); }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !still && !raf) raf = requestAnimationFrame(loop); });
    return {
      size,
      show(ids, folderName) { // one model id, or a folder name plus its project ids
        if (obj) sc.remove(obj); obj = new THREE.Group(); ticks = [];
        const m = folderName ? make(0, openFolder(folderName, ids), true) : make(ids[0], null, false, 2.35 * cm.aspect); obj.add(m); if (m.userData.tick) ticks.push(m.userData.tick);
        obj.position.x = .1; sc.add(obj); t0 = performance.now(); size(); if (still) draw(t0); else if (!raf) raf = requestAnimationFrame(loop);
      },
      point(x, y) { px = x; py = y; },
    };
  }
  return { icon, art, strip, fstrip, makeStage };
}
