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
    thesis: g => {
      viola(g, 1); P(g, box(1.3, .95, .1), COL.deep, 1.45, 1.1, -.1); B(g, box(1.15, .8, .02), COL.dark, 1.45, 1.1, -.04); P(g, box(.2, .35, .15), COL.mid, 1.45, .45, -.1); P(g, box(.7, .08, .4), COL.mid, 1.45, .25, -.1);
      [.15, .35, .2, .5, .3, .12, .4].forEach((h, i) => B(g, box(.07, h, .02), i % 3 ? COL.matcha : COL.pink, 1.1 + i * .12, 1.1, -.03));
    },
    chase: g => {
      const v = viola(g, .92); v.position.x = -.6; const cap = new THREE.Group(); cap.position.set(-.6, 2.65, 0); cap.rotation.z = .12; g.add(cap);
      P(cap, box(.7, .06, .7), COL.dark, 0, .12, 0, 0); P(cap, cyl(.22, .26, .16, 6), COL.dark, 0, 0, 0, 0); B(cap, cyl(.03, .03, .35, 4), COL.pink, .3, .0, .3);
      P(g, box(1.3, .08, .9), COL.cream, 1.1, .12, .3, 0); const sc = P(g, box(1.3, .85, .06), COL.deep, 1.1, .6, -.15, 0); sc.rotation.x = -.2; B(sc, box(1.15, .7, .02), COL.dark, 0, 0, .04); B(sc, box(.5, .06, .02), COL.matcha, -.2, .15, .05); B(sc, box(.7, .06, .02), COL.pink, -.1, -.05, .05);
    },
    emotion: g => {
      P(g, cyl(1.0, 1.1, .14, 8), COL.mid, 0, .07, 0); P(g, cyl(.08, .1, .7, 6), COL.deep, 0, .5, -.1);
      const f = P(g, ico(1.0, 1), COL.tan, 0, 1.6, 0, .04); f.scale.y = 1.05;
      B(g, box(.2, .26, .06), COL.dark, -.38, 1.72, .94); B(g, box(.2, .26, .06), COL.dark, .38, 1.72, .94);
      for (const s of [-1, 1]) B(g, box(.34, .06, .06), COL.dark, s * .38, 2.02, .9).rotation.z = s * -.35;
      for (const [x, y] of [[-.45, 1.2], [-.25, 1.08], [0, 1.04], [.25, 1.08], [.45, 1.2]]) B(g, box(.2, .1, .06), COL.dark, x, y, .96);
      P(g, box(.55, .22, .3), COL.deep, 0, 2.9, 0); B(g, cyl(.08, .08, .1, 8), COL.matcha, 0, 2.9, .17).rotation.x = Math.PI / 2;
      [[-1.4, 2.0, COL.pink], [1.4, 2.2, COL.matcha], [-1.2, .9, 0x9fd1c7], [1.3, 1.0, 0xe0b64a]].forEach(([x, y, c]) => P(g, ico(.14), c, x, y, .2, 0));
    },
    profcheck: g => {
      P(g, box(2.4, 1.8, .14), COL.cream, 0, 1.25, 0); P(g, box(2.4, .3, .16), COL.mid, 0, 2.0, 0); for (const [x, c] of [[-1.0, COL.pink], [-.8, COL.matcha], [-.6, COL.mint]]) B(g, cyl(.06, .06, .02, 8), c, x, 2.0, .09).rotation.x = Math.PI / 2;
      B(g, box(1.2, .12, .02), COL.dark, .3, 2.0, .09);
      for (let r = 0; r < 3; r++) { B(g, box(.9 - r * .15, .09, .02), COL.deep, -.55, 1.55 - r * .35, .09); for (let k = 0; k < 5; k++) B(g, box(.1, .1, .02), k < 4 - r % 2 ? 0xe0b64a : 0xcfcfb8, .35 + k * .17, 1.55 - r * .35, .09); }
      P(g, box(.5, .5, .14), COL.pink, 1.3, 2.4, 0); P(g, ico(.13), COL.pink, 1.3, 2.75, 0, 0); P(g, ico(.13), COL.pink, 1.6, 2.4, 0, 0);
      P(g, cyl(1.2, 1.3, .14, 8), COL.mid, 0, .07, 0); P(g, box(.2, .4, .1), COL.deep, 0, .35, -.1);
    },
    tips: g => {
      P(g, box(2.7, .14, 1.7), COL.mid, 0, .15, 0); for (const s of [-1, 1]) { const pg = P(g, box(1.2, .1, 1.5), COL.cream, s * .62, .26, 0, 0); pg.rotation.z = s * -.08; for (let r = 0; r < 4; r++) B(pg, box(.8 - r * .1, .04, .02), r === 3 ? COL.pink : COL.deep, 0, .06, -.4 + r * .25).rotation.x = Math.PI / 2; }
      for (const [x, sx] of [[-.9, 1], [.9, -1]]) for (const d of [1, -1]) { const c = B(g, box(.1, .5, .1), COL.matcha, x + sx * .06, 1.65 + d * .2, 0); c.rotation.z = sx * d * -.6; }
      B(g, box(.1, .9, .1), COL.pink, 0, 1.65, 0).rotation.z = .35; P(g, box(.18, .6, .04), COL.pink, 1.2, .2, .85, 0);
    },
    intern: g => {
      P(g, cyl(1.5, 1.6, .14, 8), COL.mid, 0, .07, 0); P(g, box(1.5, 2.6, 1.2), COL.cream, 0, 1.45, 0); P(g, box(1.6, .15, 1.3), COL.deep, 0, 2.8, 0, 0); P(g, cyl(.03, .03, .5, 4), COL.deep, .4, 3.1, 0, 0); P(g, ico(.08), COL.pink, .4, 3.4, 0, 0);
      for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) B(g, box(.3, .26, .02), (r + c) % 3 ? COL.dark : COL.matcha, -.45 + c * .45, .95 + r * .42, .62);
      P(g, box(.7, .1, .35), COL.pink, 0, .6, .75, 0); B(g, box(.4, .5, .02), COL.dark, 0, .38, .62);
      P(g, box(.3, .4, .04), COL.pink, 1.1, .6, .55, 0); B(g, box(.02, .5, .02), COL.deep, 1.1, 1.0, .55);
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
  // each project's island: ground colour, scatter props, a landmark with its own motion, and a cart / boat / nothing on the loop
  const BIOME = {
    mail: { ground: 0xe6d3c2, scatter: 'cherry', land: 'windmill', cart: 'cart' },
    intern: { ground: 0xb9c98a, scatter: 'hedge', land: 'tower', cart: 'cart' },
    lab: { ground: COL.mint, scatter: 'dish', land: 'globe', cart: 'none' },
    thesis: { ground: COL.sage, scatter: 'stand', land: 'lantern', cart: 'none' },
    chase: { ground: 0xc4d6a0, scatter: 'stand', land: 'speakers', cart: 'cart' },
    profcheck: { ground: COL.matcha, scatter: 'shelf', land: 'lantern', cart: 'cart' },
    tips: { ground: 0xa9c58f, scatter: 'shelf', land: 'mast', cart: 'none' },
    face: { ground: 0x8fae86, scatter: 'pine', land: 'camera', cart: 'none', under: 0x6a5a45 },
    emotion: { ground: 0xd9d6a0, scatter: 'crystal', land: 'camera', cart: 'none' },
    successor: { ground: 0x7fa08a, scatter: 'block', land: 'mast', cart: 'none', under: 0x4b5a52 },
    teraton: { ground: 0xd9c9a0, scatter: 'cactus', land: 'globe', cart: 'cart', under: 0xa88a5a },
    gym: { ground: COL.mint, scatter: 'plate', land: 'pullup', cart: 'cart' },
    paws: { ground: 0xf0dccb, scatter: 'cherry', land: 'fountain', cart: 'cart' },
    shield: { ground: 0xa5b88f, scatter: 'crystal', land: 'arch', cart: 'none', under: 0x5f6f66 },
    vinyl: { ground: 0x8aa08f, scatter: 'speaker', land: 'speakers', cart: 'none', under: 0x4b5a52 },
    ship: { ground: 0xd9c9a0, scatter: 'container', land: 'lighthouse', cart: 'boat', under: 0x6f7f8a },
    cup: { ground: 0xb8d48a, scatter: 'bamboo', land: 'torii', cart: 'none' },
    clip: { ground: COL.matcha, scatter: 'shelf', land: 'windmill', cart: 'cart' },
    viola: { ground: COL.sage, scatter: 'stand', land: 'lantern', cart: 'none' },
  };
  const SCATTER = {
    pine: (t, k) => { P(t, box(.14 * k, .4 * k, .14 * k), COL.tan, 0, .2 * k, 0, 0); return P(t, new THREE.ConeGeometry(.4 * k, .85 * k, 6), COL.mid, 0, .75 * k, 0, 0); },
    cherry: (t, k) => { P(t, box(.12 * k, .5 * k, .12 * k), COL.tan, 0, .25 * k, 0, 0); return P(t, ico(.42 * k), COL.pink, 0, .78 * k, 0, 0); },
    bamboo: (t, k) => { const f = new THREE.Group(); t.add(f); for (let j = 0; j < 3; j++) P(f, cyl(.05 * k, .05 * k, (1 + j * .25) * k, 5), 0x9cc47a, (j - 1) * .14, (.5 + j * .12) * k, (j % 2) * .1, 0); return f; },
    crystal: (t, k) => { const f = new THREE.Group(); t.add(f); P(f, new THREE.ConeGeometry(.2 * k, .9 * k, 5), COL.mint, 0, .45 * k, 0, 0); P(f, new THREE.ConeGeometry(.14 * k, .6 * k, 5), COL.pink, .25 * k, .3 * k, .1, 0).rotation.z = -.3; return f; },
    block: (t, k) => { const f = new THREE.Group(); t.add(f); P(f, box(.5 * k, (.9 + k * .3) * k, .5 * k), COL.mid, 0, .5 * k, 0, 0); for (let j = 0; j < 3; j++) B(f, box(.3 * k, .07, .02), COL.matcha, 0, (.35 + j * .3) * k, .26 * k); return f; },
    stand: (t, k) => { P(t, cyl(.025, .025, .7 * k, 4), COL.deep, 0, .35 * k, 0, 0); const s = P(t, box(.45 * k, .3 * k, .03), COL.cream, 0, .8 * k, 0, 0); s.rotation.x = -.3; return s; },
    dish: (t, k) => { P(t, cyl(.04, .04, .6 * k, 5), COL.deep, 0, .3 * k, 0, 0); const d = P(t, new THREE.ConeGeometry(.3 * k, .2 * k, 8), COL.cream, 0, .68 * k, 0, 0); d.rotation.x = Math.PI * .75; return d; },
    shelf: (t, k) => { const f = new THREE.Group(); t.add(f); P(f, box(.6 * k, .8 * k, .2 * k), COL.tan, 0, .4 * k, 0, 0); [COL.pink, COL.matcha, COL.mint].forEach((c, j) => B(f, box(.5 * k, .1 * k, .02), c, 0, (.2 + j * .25) * k, .11 * k)); return f; },
    speaker: (t, k) => { const f = new THREE.Group(); t.add(f); P(f, box(.45 * k, .7 * k, .35 * k), COL.dark, 0, .35 * k, 0, 0); B(f, cyl(.14 * k, .14 * k, .02, 8), COL.pink, 0, .2 * k, .18 * k).rotation.x = Math.PI / 2; B(f, cyl(.09 * k, .09 * k, .02, 8), COL.mid, 0, .5 * k, .18 * k).rotation.x = Math.PI / 2; return f; },
    container: (t, k) => { const f = new THREE.Group(); t.add(f); P(f, box(.7 * k, .35 * k, .35 * k), [COL.pink, COL.matcha, COL.tan][Math.floor(k * 10) % 3], 0, .18 * k, 0, 0); P(f, box(.6 * k, .3 * k, .3 * k), COL.mid, 0, .5 * k, 0, 0); return f; },
    plate: (t, k) => { const f = new THREE.Group(); t.add(f); for (let j = 0; j < 3; j++) P(f, cyl((.4 - j * .08) * k, (.4 - j * .08) * k, .1 * k, 8), j % 2 ? COL.pink : COL.deep, 0, (.06 + j * .11) * k, 0, 0); return f; },
    cactus: (t, k) => { const f = new THREE.Group(); t.add(f); P(f, cyl(.1 * k, .12 * k, .8 * k, 6), 0x7da66a, 0, .4 * k, 0, 0); P(f, box(.3 * k, .08 * k, .08 * k), 0x7da66a, -.2 * k, .5 * k, 0, 0); P(f, box(.08 * k, .25 * k, .08 * k), 0x7da66a, -.33 * k, .62 * k, 0, 0); return f; },
    hedge: (t, k) => { P(t, box(.5 * k, .2 * k, .5 * k), COL.tan, 0, .1 * k, 0, 0); return P(t, ico(.38 * k, 1), 0x86ae6f, 0, .5 * k, 0, 0); },
  };
  const LAND = {
    windmill: wm => { P(wm, cyl(.16, .26, .8, 6), COL.cream, 0, .4, 0, 0); P(wm, new THREE.ConeGeometry(.26, .3, 6), COL.mid, 0, .95, 0, 0); const bl = new THREE.Group(); bl.position.set(0, .75, .22); wm.add(bl); P(bl, box(.08, .95, .03), COL.mint, 0, 0, 0, 0); P(bl, box(.95, .08, .03), COL.mint, 0, 0, 0, 0); return t => { bl.rotation.z = t * 2; }; },
    lighthouse: wm => { P(wm, cyl(.2, .32, 1.3, 8), COL.cream, 0, .65, 0, 0); for (const y of [.35, .85]) P(wm, cyl(.24 - y * .08, .27 - y * .08, .18, 8), COL.pink, 0, y, 0, 0); P(wm, cyl(.3, .3, .1, 8), COL.deep, 0, 1.35, 0, 0); B(wm, cyl(.15, .15, .25, 6), COL.matcha, 0, 1.5, 0); P(wm, new THREE.ConeGeometry(.28, .3, 8), COL.deep, 0, 1.78, 0, 0); const bm = new THREE.Group(); bm.position.y = 1.5; wm.add(bm); B(bm, box(.9, .06, .12), COL.matcha, .55, 0, 0); return t => { bm.rotation.y = t * 2; }; },
    mast: wm => { P(wm, cyl(.04, .1, 1.6, 5), COL.deep, 0, .8, 0, 0); for (const y of [.6, 1.0, 1.3]) P(wm, box(.5 - y * .2, .04, .04), COL.cream, 0, y, 0, 0); const o = P(wm, ico(.1), COL.pink, 0, 1.7, 0, 0); return t => o.scale.setScalar(.8 + .5 * Math.abs(Math.sin(2 * t))); },
    fountain: wm => { P(wm, cyl(.55, .6, .16, 10), COL.cream, 0, .08, 0, 0); P(wm, cyl(.1, .14, .5, 6), COL.cream, 0, .4, 0, 0); P(wm, cyl(.3, .1, .1, 8), COL.cream, 0, .68, 0, 0); const dr = [0, 1, 2].map(() => P(wm, ico(.05), COL.mint, 0, .8, 0, 0)); return t => dr.forEach((d, k) => { const r = .18 + .1 * Math.sin(2 * t + k * 2.1); d.position.set(Math.cos(t + k * 2.1) * r, .8 + .35 * Math.abs(Math.sin(2 * t + k * 2.1)), Math.sin(t + k * 2.1) * r); }); },
    lantern: wm => { P(wm, cyl(.04, .05, 1.2, 5), COL.deep, 0, .6, 0, 0); P(wm, box(.25, .04, .04), COL.deep, .1, 1.25, 0, 0); const l = new THREE.Group(); l.position.set(.2, 1.15, 0); wm.add(l); P(l, box(.2, .26, .2), COL.cream, 0, 0, 0, 0); B(l, box(.12, .18, .12), COL.matcha, 0, 0, 0); return t => { l.rotation.z = Math.sin(2 * t) * .15; }; },
    tower: wm => { P(wm, box(.8, 1.4, .7), COL.mid, 0, .7, 0, 0); P(wm, box(.6, .8, .55), COL.deep, 0, 1.8, 0, 0); for (let j = 0; j < 4; j++) B(wm, box(.5, .07, .02), j % 2 ? COL.matcha : COL.pink, 0, .3 + j * .3, .36); P(wm, cyl(.02, .02, .5, 4), COL.cream, 0, 2.4, 0, 0); const o = P(wm, ico(.07), COL.pink, 0, 2.7, 0, 0); return t => o.scale.setScalar(.8 + .5 * Math.abs(Math.sin(3 * t))); },
    torii: wm => { for (const x of [-.5, .5]) P(wm, cyl(.07, .09, 1.2, 6), COL.pink, x, .6, 0, 0); P(wm, box(1.5, .12, .14), COL.pink, 0, 1.25, 0, 0); P(wm, box(1.2, .08, .1), COL.pink, 0, 1.0, 0, 0); const l = P(wm, ico(.1), COL.matcha, 0, .7, 0, 0); return t => { l.position.y = .7 + .1 * Math.sin(2 * t); }; },
    arch: wm => { for (const x of [-.55, .55]) P(wm, box(.25, 1.3, .25), COL.cream, x, .65, 0, 0); P(wm, box(1.4, .25, .3), COL.cream, 0, 1.4, 0, 0); B(wm, cyl(.1, .1, .05, 6), COL.dark, 0, 1.45, .17).rotation.x = Math.PI / 2; const o = P(wm, ico(.12), COL.matcha, 0, .9, 0, 0); return t => { o.position.y = .9 + .15 * Math.sin(2 * t); o.rotation.y = t; }; },
    pullup: wm => { for (const x of [-.6, .6]) P(wm, cyl(.05, .06, 1.5, 5), COL.deep, x, .75, 0, 0); P(wm, cyl(.04, .04, 1.3, 5), COL.cream, 0, 1.45, 0, 0).rotation.z = Math.PI / 2; const w = new THREE.Group(); w.position.set(0, .9, 0); wm.add(w); P(w, box(.14, .5, .1), COL.pink, 0, 0, 0, 0); P(w, ico(.1), COL.pink, 0, .32, 0, 0); return t => { w.position.y = .8 + .15 * Math.sin(2 * t); }; },
    camera: wm => { P(wm, cyl(.03, .05, 1.0, 5), COL.deep, 0, .5, 0, 0); const c = new THREE.Group(); c.position.y = 1.1; wm.add(c); P(c, box(.5, .3, .3), COL.deep, 0, 0, 0, 0); B(c, cyl(.1, .1, .12, 8), COL.matcha, 0, 0, .2).rotation.x = Math.PI / 2; return t => { c.rotation.y = Math.sin(t) * .7; }; },
    speakers: wm => { for (const [x, h] of [[-.3, 1.0], [.3, .8]]) { P(wm, box(.5, h, .4), COL.dark, x, h / 2, 0, 0); B(wm, cyl(.15, .15, .02, 8), COL.pink, x, h * .3, .21).rotation.x = Math.PI / 2; B(wm, cyl(.09, .09, .02, 8), COL.mid, x, h * .75, .21).rotation.x = Math.PI / 2; } const d = P(wm, ico(.2, 1), COL.cream, 0, 1.4, 0, 0); return t => { d.rotation.y = t * 2; d.position.y = 1.4 + .05 * Math.sin(2 * t); }; },
    globe: wm => { P(wm, cyl(.08, .14, .8, 6), COL.deep, 0, .4, 0, 0); const dd = new THREE.Group(); dd.position.y = .95; wm.add(dd); P(dd, new THREE.ConeGeometry(.5, .25, 10), COL.cream, 0, 0, 0, 0).rotation.x = Math.PI * .7; return t => { dd.rotation.y = t * 2; }; },
  };
  // each island has its own ground shape, underside and rim decoration (top surface stays at y = .2, footprint about 7 x 4)
  const slab = (g, r, h, y, col, seg = 10, rb = r, x = 0, z = 0) => { const m = P(g, cyl(r, rb, h, seg), col, x * KX, y, z, 0); m.scale.x = KX; return m; };
  const rim = (n, r, fn) => { for (let k = 0; k < n; k++) { const a = k / n * 6.2832; fn(Math.cos(a) * r * KX, Math.sin(a) * r, a, k); } };
  const rock = (g, col, top = 2.1, depth = 1.5) => slab(g, top, depth, -.2 - depth / 2, col, 10, .5);
  const ringAt = (g, r, tube, y, col) => { const m = P(g, new THREE.TorusGeometry(r, tube, 4, 36), col, 0, y, 0, 0); m.rotation.x = Math.PI / 2; m.scale.x = KX; return m; };
  const SHAPE = {
    mail: (g, b) => { P(g, box(6.4, .4, 3.9), b.ground, 0, 0, 0, 0); for (let x = -3; x <= 3; x += .5) for (const z of [-1.95, 1.95]) P(g, cyl(.14, .14, .4, 8), b.ground, x, 0, z, 0); for (let z = -1.5; z <= 1.5; z += .5) for (const x of [-3.2, 3.2]) P(g, cyl(.14, .14, .4, 8), b.ground, x, 0, z, 0); const u = P(g, new THREE.ConeGeometry(2.6, 1.6, 4), COL.pink, 0, -1, 0); u.rotation.set(Math.PI, Math.PI / 4, 0); u.scale.set(1.5, 1, .8); },
    intern: (g, b) => { P(g, box(6.6, .4, 3.8), b.ground, 0, 0, 0, 0); P(g, box(6.6, .02, .34), 0x5f6f66, 0, .21, 1.45, 0); for (let x = -3; x <= 3; x += .7) B(g, box(.3, .02, .06), COL.cream, x, .23, 1.45); [[5.4, 3, COL.mid], [4, 2.2, COL.deep], [2.4, 1.4, 0x5f6f66]].forEach(([w, d, c], k) => P(g, box(w, .45, d), c, 0, -.42 - k * .45, 0, 0)); },
    lab: (g, b) => { slab(g, 2.2, .4, 0, b.ground, 32); ringAt(g, 2.22, .14, .24, 0xe9f5db); slab(g, 2.2, .5, -.45, 0x9fd1c7, 32, 1.5); slab(g, 1.5, .25, -.82, 0x7fb0b8, 32, 1.1); },
    thesis: (g, b) => { slab(g, 2.3, .4, 0, 0xb08a5a, 8); for (let z = -1.6; z <= 1.6; z += .4) P(g, box(5.6 - Math.abs(z) * 1.2, .02, .04), 0x8a6a43, 0, .21, z, 0); [2, 1.5, 1].forEach((r, k) => slab(g, r, .4, -.4 - k * .4, k % 2 ? 0x8a6a43 : 0x6e5234, 8)); for (let x = -2.4; x <= 2.4; x += .48) P(g, cyl(.16, .2, 1.5 - Math.abs(x) * .12, 6), COL.pink, x, .85 - Math.abs(x) * .06, -2.05, 0); },
    chase: (g, b) => { slab(g, 2.3, .4, 0, b.ground, 12, 2.15); slab(g, 2.15, .3, -.35, 0x8a6a43, 12, 1.9); slab(g, 1.9, .5, -.75, 0x6e5234, 12, 1.2); slab(g, 1.2, .7, -1.35, 0x5a4630, 12, .2); P(g, box(.5, 1.7, .08), 0x9fd7e6, 1.1, -.65, 2.0, 0); P(g, box(.5, .06, .9), 0x9fd7e6, 1.1, .21, 1.6, 0); },
    profcheck: (g, b) => { [[6.6, 3.9, b.ground, 0, 0], [6, 3.5, COL.pink, -.46, .08], [6.4, 3.7, COL.mid, -.92, -.1], [5.4, 3.1, 0xe0b64a, -1.38, .06]].forEach(([w, d, c, y, r], k) => { const bk = new THREE.Group(); bk.position.y = y; bk.rotation.y = r; g.add(bk); P(bk, box(w, .4, d), c, 0, 0, 0, .02); if (k) P(bk, box(w - .2, .28, .04), COL.cream, 0, 0, d / 2, 0); }); },
    tips: (g, b) => { for (const sx of [-1, 1]) { const pg = P(g, box(3.3, .22, 3.8), COL.cream, sx * 1.63, .05, 0, 0); pg.rotation.z = sx * .03; const cv = P(g, box(3.5, .2, 4.1), b.ground, sx * 1.72, -.18, 0, 0); cv.rotation.z = sx * .05; for (let z = -1.5; z <= 1.5; z += .5) B(g, box(2.4, .02, .05), COL.sage, sx * 1.65, .19, z); } P(g, box(.14, .5, 4.1), COL.deep, 0, -.25, 0, 0); P(g, box(.22, .9, .06), COL.pink, .5, -.7, 2.06, 0); },
    face: (g, b) => { slab(g, 2.2, .4, 0, b.ground, 6); [[-2, .9], [-1, -1.2], [0, .6], [1.1, -.9], [2.1, .7], [-.4, -.3], [1.4, 1], [-1.6, 0]].forEach(([x, z], k) => { const h = .9 + (k * 7 % 5) * .3; P(g, cyl(.55, .55, h, 6), k % 2 ? 0x6a5a45 : 0x7d6c55, x, -.2 - h / 2, z, 0); }); },
    emotion: (g, b) => { slab(g, 2.2, .4, 0, b.ground, 16); [[-2.6, -.35, .3, .95], [-1.3, -.7, .9, 1.1], [0, -.95, 0, 1.3], [1.4, -.65, -.6, 1.1], [2.7, -.35, .2, .9], [.8, -.6, 1.2, .8], [-.9, -.55, -1.1, .9]].forEach(([x, y, z, r], k) => P(g, ico(r, 1), [COL.cream, 0xf2c9d7, 0xe9f5db][k % 3], x, y, z, 0)); },
    successor: (g, b) => { P(g, box(6.6, .3, 3.9), 0x3f6b4a, 0, .05, 0, 0); for (const [x, z, w, d] of [[-1.8, 1.3, 2.2, .06], [1.6, -1.4, 2.6, .06], [2.6, .2, .06, 1.8], [-2.7, -.3, .06, 1.6], [.4, 1.7, 1.6, .06]]) { P(g, box(w, .02, d), 0xe0b64a, x, .21, z, 0); B(g, box(.14, .04, .14), COL.matcha, x + w / 2, .22, z + d / 2); } for (let x = -2.8; x <= 2.8; x += .56) for (const z of [-1.5, 1.5]) P(g, box(.1, .9, .1), 0xe8e7d3, x, -.55, z, 0); P(g, box(2, .5, 1.6), COL.dark, 0, -.35, 0, 0); },
    teraton: (g, b) => { slab(g, 2.25, .4, 0, b.ground, 7); [[2.05, 0xc98a5a], [2.2, 0xa88a5a], [1.7, 0xb5714e], [1.85, 0x8a6a43]].forEach(([r, c], k) => slab(g, r, .36, -.38 - k * .36, c, 7, r * .88)); },
    gym: (g, b) => { slab(g, 2.3, .3, .05, 0xc96f5a, 40); slab(g, 1.55, .02, .21, b.ground, 40); for (const r of [1.8, 2.05]) ringAt(g, r, .015, .22, COL.cream); [[COL.deep, -.3], [0xe6afc2, -.62], [COL.deep, -.94]].forEach(([c, y], k) => slab(g, 2.2 - k * .3, .3, y, c, 40)); },
    paws: (g, b) => { slab(g, 1.9, .4, 0, b.ground, 14, 1.9, 0, .25); for (const [x, z, r] of [[-1.7, -1.05, .72], [-.6, -1.55, .7], [.6, -1.55, .7], [1.7, -1.05, .72]]) { slab(g, r, .4, 0, b.ground, 10, r, x, z); slab(g, r * .55, .02, .21, 0xe6afc2, 10, r * .55, x, z); slab(g, r, .5, -.45, 0xc9967a, 10, .1, x, z); } slab(g, 1.9, 1.2, -.8, 0xc9967a, 14, .4, 0, .25); },
    shield: (g, b) => { slab(g, 2.25, .4, 0, b.ground, 8); rim(20, 2.15, (x, z, a, k) => { if (k !== 5) P(g, box(.34, .34, .34), 0x8f9a92, x, .35, z, 0).rotation.y = -a; }); slab(g, 2.25, .9, -.65, 0x8f9a92, 8, 1.9); slab(g, 2.1, .25, -1.22, 0x5f6f66, 8); },
    vinyl: (g, b) => { slab(g, 2.35, .24, .08, 0x141c18, 40); for (const r of [1.2, 1.5, 1.8, 2.1]) ringAt(g, r, .012, .21, 0x3d5247); slab(g, .8, .02, .21, COL.pink, 24); slab(g, .5, .9, -.5, COL.mid, 16, .3); slab(g, 1.4, .25, -1.05, 0x4b5a52, 24, 1.6); },
    ship: (g, b) => { slab(g, 2.45, .2, -.05, 0x5d8f9c, 24); slab(g, 1.7, .3, .05, b.ground, 14); for (let k = 0; k < 7; k++) P(g, box(.24, .08, .9), 0x8a6a43, -.9 + k * .29, .2, 2.05, 0); for (const x of [-1, 1.1]) P(g, cyl(.07, .07, .9, 5), 0x6e5234, x, -.1, 2.4, 0); slab(g, 2.45, 1.1, -.7, 0x3d6f7c, 24, .7); },
    cup: (g, b) => { slab(g, 2.3, .14, .1, COL.cream, 32, 2.2); ringAt(g, 2.25, .08, .18, COL.pink); slab(g, 1.55, .02, .19, b.ground, 32); slab(g, 1.3, 1.2, -.6, COL.cream, 24, .85); slab(g, 1.22, .1, -.5, 0x86ae6f, 24, 1.22); const h = P(g, new THREE.TorusGeometry(.42, .11, 5, 14), COL.cream, 2.05, -.55, 0, 0); h.scale.x = 1.2; },
  };
  // what floats around each island, and which have a flag
  const SKY = {
    mail: 'planes', intern: 'birds', lab: 'bubbles', thesis: 'notes', chase: 'notes', profcheck: 'stars', tips: 'planes', face: 'fireflies', emotion: 'bubbles',
    successor: 'fireflies', teraton: 'stars', gym: 'birds', paws: 'butterflies', shield: 'clouds', vinyl: 'notes', ship: 'birds', cup: 'butterflies',
  };
  const FLOAT = {
    planes: (o, k) => { const w = P(o, new THREE.ConeGeometry(.16, .5, 3), k % 2 ? COL.pink : COL.cream, 0, 0, 0, 0); w.rotation.z = -Math.PI / 2; w.scale.z = .25; },
    bubbles: (o, k) => P(o, ico(.1 + k * .03, 1), [0x9fd1c7, 0xe9f5db, 0xf2c9d7][k % 3], 0, 0, 0, 0),
    notes: (o, k) => { const c = k % 2 ? COL.pink : COL.matcha; P(o, ico(.1), c, 0, 0, 0, 0); P(o, box(.04, .34, .04), c, .09, .17, 0, 0); P(o, box(.14, .06, .04), c, .15, .33, 0, 0); },
    stars: (o, k) => { for (const r of [0, .785]) P(o, box(.3, .07, .07), k % 2 ? 0xe0b64a : COL.cream, 0, 0, 0, 0).rotation.z = r; P(o, box(.07, .3, .07), k % 2 ? 0xe0b64a : COL.cream, 0, 0, 0, 0); },
    fireflies: o => B(o, ico(.08), COL.matcha, 0, 0, 0),
    butterflies: (o, k) => { for (const x of [-.09, .09]) P(o, box(.15, .18, .02), k % 2 ? COL.pink : 0xe0b64a, x, 0, 0, 0).rotation.z = x * 4; P(o, box(.03, .2, .04), COL.deep, 0, 0, 0, 0); },
    birds: (o) => { for (const x of [-1, 1]) P(o, box(.22, .02, .09), COL.cream, x * .11, 0, 0, 0).rotation.z = -x * .3; },
    clouds: o => { P(o, ico(.26), COL.cream, 0, 0, 0, 0); P(o, ico(.19), COL.cream, .26, -.04, 0, 0); P(o, ico(.17), COL.cream, -.24, -.05, 0, 0); },
  };
  function island(root, key) {
    const b = BIOME[key] || BIOME.mail, isl = new THREE.Group(); root.add(isl);
    (SHAPE[key] || SHAPE.chase)(isl, b);
    let cart = null;
    if (b.cart !== 'none') {
      if (b.cart === 'boat') ringAt(isl, 1.6, .12, .2, 0x7fb0b8); else for (let k = 0; k < 28; k++) { const a = k / 28 * 6.2832; P(isl, box(.14, .03, .14), COL.tan, Math.cos(a) * 1.6 * KX, .22, Math.sin(a) * 1.6, 0).rotation.y = -a; }
      cart = new THREE.Group(); isl.add(cart);
      if (b.cart === 'boat') { P(cart, box(.5, .14, .22), COL.cream, 0, .3, 0, 0); P(cart, box(.03, .4, .03), COL.deep, 0, .55, 0, 0); P(cart, box(.02, .3, .22), COL.pink, 0, .55, 0, 0); } else { P(cart, box(.3, .14, .2), COL.mid, 0, .3, 0, 0); P(cart, ico(.09), COL.pink, 0, .43, 0, 0); }
    }
    const wm = new THREE.Group(); wm.position.set(-1.5 * KX, .2, -1.2); isl.add(wm); const landTick = LAND[b.land](wm);
    const trees = [[-1.9, .5, 1], [1.85, -.6, .9], [-.8, -1.6, .8], [.9, -1.55, 1], [-2.9, -.2, .9], [2.8, .6, 1]].map(([x, z, k]) => { const t = new THREE.Group(); t.position.set(x, .2, z); isl.add(t); return { f: SCATTER[b.scatter](t, k), ph: rand() * 6.28 }; });
    const sky = SKY[key] || 'clouds';
    const flyers = [0, 1, 2, 3].map(k => { const o = new THREE.Group(); isl.add(o); FLOAT[sky](o, k); return { o, ph: k * 1.57, y: 1.7 + (k % 3) * .55 }; });
    isl.userData.extra = [];
    isl.userData.tick = t => {
      isl.position.y = Math.sin(t) * .08;
      if (cart) { cart.position.set(Math.cos(t) * 1.6 * KX, 0, Math.sin(t) * 1.6); cart.rotation.y = -t; }
      landTick?.(t);
      for (const k of trees) k.f.rotation.z = Math.sin(2 * t + k.ph) * .07;
      for (const k of flyers) { const a = t + k.ph; k.o.position.set(Math.cos(a) * 2.3 * KX, k.y + Math.sin(2 * a) * .18, Math.sin(a) * 1.6 - .2); k.o.rotation.y = -a - Math.PI / 2; k.o.scale.setScalar(sky === 'fireflies' ? .7 + .6 * Math.abs(Math.sin(3 * a)) : 1); }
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
  Object.assign(PROPS, {
    thesis: PROPS.viola, chase: PROPS.viola, emotion: PROPS.lab, intern: PROPS.successor,
    profcheck: (g, a, b) => { const st = [0, 1, 2].map(k => P(g, ico(.1), 0xe0b64a, a[0] + k * .28 - .28, .9, a[1], 0)); P(g, cyl(.03, .03, .7, 5), COL.deep, b[0], .4, b[1], 0); P(g, box(.5, .3, .04), COL.cream, b[0], .8, b[1], 0); return t => st.forEach((q, k) => { q.position.y = .9 + .12 * Math.sin(2 * t + k * 1.4); q.rotation.y = t; }); },
    tips: (g, a, b) => { for (let k = 0; k < 3; k++) P(g, box(.5 - k * .06, .12, .36), [COL.pink, COL.matcha, COL.cream][k], a[0], .2 + k * .12, a[1], 0); const n = P(g, box(.16, .16, .04), COL.mint, b[0], .8, b[1], 0); return t => { n.position.y = .8 + .15 * Math.sin(2 * t); n.rotation.z = t; }; },
  });
  function stand(root, key) { // the project model, scaled to fit at the middle of the island
    const pg = new THREE.Group(); key(pg);
    const bb = new THREE.Box3().setFromObject(pg), sz = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
    const wrap = new THREE.Group(); wrap.add(pg); pg.position.set(-c.x, -bb.min.y, -c.z);
    wrap.scale.setScalar(Math.min(2.8 / Math.max(sz.x, sz.z), 3.0 / sz.y)); wrap.position.set(0, .2, 0); root.add(wrap);
  }
  /* ---------- open folder: the folder's projects rise out of it and sink back ---------- */
  const colorOf = Object.fromEntries(channels.map(c => [c.i, parseInt(c.color.slice(1), 16)]));
  const openFolder = (name, kidIds) => g => {
    // a matcha file folder: back panel and front cover share one hinge at the bottom edge and open in a V, packed with file cards (each carries its project's cartridge art), projects jumping out
    const root = new THREE.Group(); root.rotation.set(.02, .45, 0); g.add(root);
    const BACK = COL.sage, FRONT = COL.matcha, TAB = 0xa3b985, W = 3.2;
    const hinge = new THREE.Group(); root.add(hinge);
    const back = new THREE.Group(); back.rotation.x = -.32; hinge.add(back);
    P(back, box(W, 2.1, .06), BACK, 0, 1.05, 0, .02); P(back, box(1.1, .26, .06), TAB, .85, 2.23, 0, .02);
    P(hinge, box(W, .12, .16), TAB, 0, .04, 0, 0);
    // six file cards: front ones are shorter so every card's tab and artwork shows; project cards carry the cartridge art, the rest are plain dividers
    const n = Math.min(kidIds.length, 6), slotOf = {}; kidIds.slice(0, n).forEach((id, i) => { slotOf[Math.floor((i + .5) * 6 / n)] = id; });
    const DIV = [COL.mint, COL.pink, COL.tan, COL.cream, COL.sage, COL.mint];
    const cards = [0, 1, 2, 3, 4, 5].map(k => {
      const d = k % 3, H = 1.75 - d * .38, id = slotOf[k], card = new THREE.Group(); card.position.set(-1.12 + k * .45, .08, .1 + d * .12); card.rotation.z = (k % 2 ? 1 : -1) * .03; back.add(card);
      const col = id !== undefined ? colorOf[id] : DIV[k];
      P(card, box(.88, H, .04), id !== undefined ? COL.cream : col, 0, H / 2, 0, 0); P(card, box(.4, .16, .04), col, ((k * 37) % 5 - 2) * .1, H + .06, 0, 0);
      if (id !== undefined && artCv[id]) { const tx = new THREE.CanvasTexture(artCv[id]); tx.colorSpace = THREE.SRGBColorSpace; tx.magFilter = THREE.NearestFilter; const pl = new THREE.Mesh(new THREE.PlaneGeometry(.78, .61), new THREE.MeshBasicMaterial({ map: tx, toneMapped: false })); pl.position.set(0, H - .4, .03); card.add(pl); B(card, box(.7, .05, .02), COL.deep, 0, H - .85, .03); B(card, box(.5, .05, .02), COL.mid, -.08, H - .98, .03); }
      else { for (let r = 0; r < 4; r++) B(card, box(.62 - (r % 2) * .14, .05, .02), COL.mid, -.05, H - .4 - r * .2, .03); P(card, ico(.09), COL.pink, .25, H - .22, .04, 0); }
      return { card, y0: card.position.y, k, kid: id !== undefined };
    });
    P(back, box(.34, .16, .1), 0x9fd1c7, -1.0, 1.9, .5, 0); P(back, box(.34, .16, .1), COL.pink, .55, 1.9, .5, 0);
    const kids = kidIds.slice(0, 4).map((id, k, arr) => { const m = make(id, null, true); m.scale.multiplyScalar(.36); m.position.set((k - (arr.length - 1) / 2) * .85, 1.9, .3); root.add(m); return { m, x: m.position.x, ph: k * 1.7 }; });
    const fs = new THREE.Shape(); fs.moveTo(-W / 2, 0); fs.lineTo(-W / 2, 1.15); fs.lineTo(-.7, 1.15); fs.lineTo(-.55, 1.32); fs.lineTo(.2, 1.32); fs.lineTo(.35, 1.15); fs.lineTo(W / 2, 1.15); fs.lineTo(W / 2, 0); fs.closePath();
    const front = new THREE.Group(); hinge.add(front);
    P(front, new THREE.ExtrudeGeometry(fs, { depth: .06, bevelEnabled: false }), FRONT, 0, 0, 0, .02);
    const ic = new THREE.Group(); ic.position.set(0, -.12, .07); front.add(ic); (FOLDERS[name] || FOLDERS.Tools)(ic);
    const sparks = [0, 1, 2, 3].map(k => ({ m: P(root, ico(.07), k % 2 ? COL.pink : COL.cream, 0, 0, .3), ph: k * 1.6 }));
    g.userData.tick = t => {
      front.rotation.x = .72 + Math.sin(2 * t) * .03;
      for (const o of kids) { const r = .5 + .5 * Math.sin(t + o.ph); o.m.position.set(o.x, 1.9 + r * 1.2, .3); o.m.rotation.z = Math.sin(2 * t + o.ph) * .12; o.m.rotation.y = Math.sin(t + o.ph) * .4; }
      for (const o of cards) { const r = .5 + .5 * Math.sin(t + o.k * 1.1); o.card.position.y = o.y0 + (o.kid ? r * .22 : r * .08); o.card.rotation.z = (o.k % 2 ? 1 : -1) * .03 + Math.sin(2 * t + o.k) * .015; }
      for (const o of sparks) { const a = 3 * t + o.ph; o.m.position.set(Math.cos(a) * 1.7, 3.6 + Math.sin(2 * a) * .3, .3); o.m.scale.setScalar(.7 + .5 * Math.sin(a)); }
    };
  };

  function make(i, key, raw, fitW = 2.5) { // raw: just the model, no island (used for folder contents and the folder itself)
    seed = 100 + i * 17; const g = new THREE.Group(), build = key || MODEL_BY[i];
    if (raw) build(g); else { const isl = island(g, modelOf[i]); stand(g, build); const px = PROPS[modelOf[i]]?.(isl, [.9 * KX, .75], [-1.0 * KX, .65]); if (px) isl.userData.extra.push(px); g.userData.tick = isl.userData.tick; }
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
  const S = 128, F = 16, T = 128, TH = 100, icon = [], art = [], strip = [], artCv = [];
  // game key art for the tile label: sunburst, hills, sparkles, the project's hero object, and a chunky title logo
  const FONT = '"M PLUS Rounded 1c", Nunito, sans-serif', CATWORD = { work: 'WORK', hacks: 'HACKATHON', tools: 'TOOLS', featured: 'PROJECT', me: 'ABOUT' };
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  // one backdrop per project; every scene loops in exactly F frames (k runs 0..2pi once)
  const vgrad = (g, w, h, a, b) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(0, 0, w, h); };
  const floor = (g, w, h, top, bot) => { g.fillStyle = top; g.fillRect(0, h * .82, w, h); g.fillStyle = bot; g.fillRect(0, h * .93, w, h); g.fillStyle = 'rgba(11,18,14,.28)'; g.beginPath(); g.ellipse(w / 2, h * .87, w * .22, h * .045, 0, 0, 7); g.fill(); };
  const spark = (g, w, h, c, k, col = '#fff') => { g.fillStyle = col; for (let j = 0; j < 5; j++) { const s = 1.5 + 1.5 * Math.abs(Math.sin(k + j * 1.3)), x = (j * 29 + c.i * 11) % (w - 16) + 8, y = h * (.3 + ((j * 37) % 40) / 100); g.fillRect(x - s, y - .5, s * 2 + 1, 1.5); g.fillRect(x - .5, y - s, 1.5, s * 2 + 1); } };
  const hills = (g, w, h, col, y0, amp, ph) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 4) g.lineTo(x, h * y0 + amp * Math.sin(x / 14 + ph)); g.lineTo(w, h); g.fill(); };
  const cloud = (g, x, y, s, col = '#fff') => { g.fillStyle = col; g.beginPath(); g.arc(x, y, 5 * s, 0, 7); g.arc(x + 6 * s, y + 1, 4 * s, 0, 7); g.arc(x - 6 * s, y + 1, 4 * s, 0, 7); g.fill(); };
  const SCENES = {
    sun: (g, w, h, c, f, k) => {
      const cx = w * .5, cy = h * .66; vgrad(g, w, h, rgba(c.color, 1), '#f4f1dc'); g.fillStyle = 'rgba(255,255,255,.35)';
      for (let r = 0; r < 14; r += 2) { const a0 = k / 7 + r * Math.PI / 7, a1 = a0 + Math.PI / 14; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * w, cy + Math.sin(a0) * w); g.lineTo(cx + Math.cos(a1) * w, cy + Math.sin(a1) * w); g.fill(); }
      hills(g, w, h, '#6f9a5c', .78, 3, c.i); floor(g, w, h, '#6f9a5c', '#355241'); spark(g, w, h, c, k);
    },
    city: (g, w, h, c, f, k) => {
      const night = c.model === 'successor'; vgrad(g, w, h, night ? '#213327' : '#cfe1a8', night ? '#e6afc2' : '#f4f1dc');
      g.fillStyle = night ? '#f4f1dc' : '#fff'; g.beginPath(); g.arc(w * .78, h * .3, 9, 0, 7); g.fill(); if (!night) { cloud(g, ((f / F) * (w + 40) + 20) % (w + 40) - 20, h * .22, 1.2); }
      for (let j = 0; j < 9; j++) { const bw = 14 + (j * 7) % 9, bx = j * 15 - 4, bh = h * (.3 + ((j * 37) % 30) / 100); g.fillStyle = night ? '#142018' : '#7da38a'; g.fillRect(bx, h * .85 - bh, bw, bh); g.fillStyle = night ? '#e8e7d3' : '#e9f5db'; for (let y = h * .85 - bh + 4; y < h * .8; y += 7) for (let x = bx + 3; x < bx + bw - 3; x += 5) if ((x * 7 + y * 3) % 3 && !(night && (x + y) % 5 === 0 && Math.sin(k + x) > .4)) g.fillRect(x, y, 2, 3); }
      floor(g, w, h, night ? '#213327' : '#5d8a63', '#142018');
    },
    crt: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#0b120e', '#213327'); g.fillStyle = '#cfe1a8'; g.beginPath(); g.arc(w / 2, h * .55, 22, Math.PI, 0); g.fill(); g.fillStyle = '#0b120e';
      for (let y = h * .36; y < h * .55; y += 4) g.fillRect(w / 2 - 24, y + (f / F) * 4, 48, 1.6 + (y - h * .36) / 14);
      g.fillStyle = '#142018'; g.fillRect(0, h * .55, w, h); g.strokeStyle = 'rgba(207,225,168,.7)'; g.lineWidth = 1;
      for (let j = -6; j <= 6; j++) { g.beginPath(); g.moveTo(w / 2, h * .55); g.lineTo(w / 2 + j * w * .22, h); g.stroke(); }
      for (let j = 0; j < 6; j++) { const t = ((j + f / F) % 6) / 6, y = h * .55 + t * t * h * .45; g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.fillStyle = 'rgba(11,18,14,.25)'; for (let y = 0; y < h; y += 3) g.fillRect(0, y, w, 1);
    },
    night: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#142018', '#355241'); g.fillStyle = '#f4f1dc'; g.beginPath(); g.arc(w * .74, h * .3, 13, 0, 7); g.fill(); g.fillStyle = '#d9d6b8'; g.beginPath(); g.arc(w * .7, h * .27, 3, 0, 7); g.arc(w * .78, h * .36, 2, 0, 7); g.fill();
      spark(g, w, h, c, k, '#e9f5db'); hills(g, w, h, '#213327', .74, 4, c.i); hills(g, w, h, '#142018', .84, 3, c.i + 2); floor(g, w, h, '#142018', '#0b120e');
    },
    mood: (g, w, h, c, f, k) => {
      const cols = ['#e6afc2', '#cfe1a8', '#9fd1c7', '#e0b64a'], cx = w / 2, cy = h * .6;
      for (let j = 0; j < 8; j++) { const a0 = j * Math.PI / 4 + (f / F) * Math.PI / 2, a1 = a0 + Math.PI / 4; g.fillStyle = cols[j % 4]; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a0) * w, cy + Math.sin(a0) * w); g.lineTo(cx + Math.cos(a1) * w, cy + Math.sin(a1) * w); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(cx, cy, 30 + 3 * Math.sin(k), 0, 7); g.fill(); floor(g, w, h, '#a8c97f', '#355241'); spark(g, w, h, c, k);
    },
    track: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#e9f5db', '#cfe1a8'); g.fillStyle = 'rgba(255,255,255,.85)'; for (const x of [.15, .4, .65, .88]) { g.beginPath(); g.arc(w * x, h * .13, 4 + Math.sin(k + x * 9) * .8, 0, 7); g.fill(); }
      hills(g, w, h, '#6f9a5c', .5, 2, 1); g.fillStyle = '#e6afc2'; g.beginPath(); g.moveTo(w * .42, h * .52); g.lineTo(w * .58, h * .52); g.lineTo(w * 1.1, h); g.lineTo(-w * .1, h); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.2;
      for (let j = -2; j <= 2; j++) { g.beginPath(); g.moveTo(w / 2 + j * w * .035, h * .52); g.lineTo(w / 2 + j * w * .3, h); g.stroke(); } floor(g, w, h, 'rgba(0,0,0,0)', 'rgba(0,0,0,0)');
    },
    meadow: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#f2c9d7', '#fdf3e0'); for (let j = 0; j < 3; j++) cloud(g, ((j * 50 + (f / F) * (w + 60)) % (w + 60)) - 30, h * (.18 + j * .09), 1.1);
      hills(g, w, h, '#b8d48a', .66, 4, 1); hills(g, w, h, '#8fb872', .78, 3, 3); for (let j = 0; j < 16; j++) { g.fillStyle = j % 2 ? '#fff' : '#e6afc2'; g.fillRect((j * 37) % w, h * (.84 + ((j * 13) % 10) / 100), 2, 2); } floor(g, w, h, '#6f9a5c', '#355241'); spark(g, w, h, c, k);
    },
    sky: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#cfe1a8', '#fdf3e0'); for (let j = 0; j < 3; j++) cloud(g, ((j * 55 + (f / F) * (w + 70)) % (w + 70)) - 35, h * (.2 + j * .15), 1.6);
      for (let j = 0; j < 3; j++) { const x = 18 + j * 42, y = h * (.3 + j * .08) + 3 * Math.sin(k + j * 2); g.fillStyle = '#fff'; g.fillRect(x, y, 14, 9); g.fillStyle = '#e6afc2'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 7, y + 5); g.lineTo(x + 14, y); g.fill(); }
      hills(g, w, h, '#8fb872', .8, 3, 2); floor(g, w, h, '#6f9a5c', '#355241');
    },
    tiles: (g, w, h, c, f, k) => {
      g.fillStyle = '#213327'; g.fillRect(0, 0, w, h); const o = (f / F) * 16;
      for (let r = -1; r < 9; r++) for (let q = -1; q < 10; q++) { g.fillStyle = (r + q) & 1 ? '#355241' : '#2c4636'; const x = q * 16 + o + (r & 1) * 8 - 8, y = r * 12; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y + 6); g.lineTo(x, y + 12); g.lineTo(x - 8, y + 6); g.fill(); }
      const rg = g.createRadialGradient(w / 2, h * .5, 5, w / 2, h * .5, w * .6); rg.addColorStop(0, 'rgba(233,245,219,.35)'); rg.addColorStop(1, 'rgba(233,245,219,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h); floor(g, w, h, '#142018', '#0b120e');
    },
    stage: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#0b120e', '#355241'); for (let j = 0; j < 3; j++) { const x = w * (.2 + j * .3), bx = x + Math.sin(k + j * 2.1) * 34; g.fillStyle = 'rgba(233,245,219,.17)'; g.beginPath(); g.moveTo(x - 2, 0); g.lineTo(x + 2, 0); g.lineTo(bx + 16, h * .85); g.lineTo(bx - 16, h * .85); g.fill(); g.fillStyle = '#e6afc2'; g.fillRect(x - 3, 0, 6, 3); }
      g.fillStyle = '#e8e7d3'; for (let j = 0; j < 6; j++) g.fillRect((j * 23 + 9) % w, h * (.5 + (j % 3) * .06), 2, 2); floor(g, w, h, '#213327', '#0b120e');
    },
    sea: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#f2c9d7', '#f4f1dc'); g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(w * .7, h * .42, 11, 0, 7); g.fill();
      ['#7fb0b8', '#5d8f9c', '#3d6f7c'].forEach((col, j) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 4) g.lineTo(x, h * (.62 + j * .1) + 3 * Math.sin(x / 10 - k + j)); g.lineTo(w, h); g.fill(); });
    },
    bamboo: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#f4f1dc', '#cfe1a8'); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(w / 2, h * .55, 24, 0, 7); g.fill();
      for (let j = 0; j < 9; j++) { const x = j * 16 + 4 + (j % 2) * 3; g.fillStyle = j % 2 ? '#7da66a' : '#9cc47a'; g.fillRect(x, 0, 5, h); g.fillStyle = '#4b7a4f'; for (let y = 6 + (j * 11) % 18; y < h; y += 22) g.fillRect(x - 1, y, 7, 2); }
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(0, h * .5 + 3 * Math.sin(k), w, 10); floor(g, w, h, '#6f9a5c', '#355241');
    },
    shelves: (g, w, h, c, f, k) => {
      const tips = c.model === 'tips'; g.fillStyle = tips ? '#213327' : '#355241'; g.fillRect(0, 0, w, h); const cols = tips ? ['#cfe1a8', '#9fd1c7', '#e9f5db', '#b5c99a'] : ['#e6afc2', '#cfe1a8', '#d9c9a0', '#e0b64a'];
      for (let r = 0; r < 3; r++) { const y = h * (.3 + r * .24); g.fillStyle = '#8a6a43'; g.fillRect(0, y, w, 3); for (let x = 2, j = 0; x < w; j++) { const bw = 5 + ((j * 7 + r * 3) % 4), bh = 12 + ((j * 5 + r * 7) % 9); g.fillStyle = cols[(j + r) % 4]; g.fillRect(x, y - bh, bw, bh); x += bw + 1; } }
      const rg = g.createRadialGradient(w * .85, h * .1, 2, w * .85, h * .1, 50); rg.addColorStop(0, `rgba(255,240,200,${.45 + .08 * Math.sin(k)})`); rg.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = rg; g.fillRect(0, 0, w, h); floor(g, w, h, '#213327', '#142018');
    },
    lab: (g, w, h, c, f, k) => {
      vgrad(g, w, h, '#142018', '#213327'); g.strokeStyle = '#355241'; g.lineWidth = 1; for (let x = 0; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      [['#cfe1a8', .3, 0], ['#e6afc2', .45, 2]].forEach(([col, y, ph]) => { g.strokeStyle = col; g.lineWidth = 1.6; g.beginPath(); for (let x = 0; x <= w; x += 2) { const v = Math.sin(x / 7 - k + ph) * 6 * Math.sin(x / 31 + ph); x ? g.lineTo(x, h * y + v) : g.moveTo(x, h * y + v); } g.stroke(); });
      g.strokeStyle = 'rgba(233,245,219,.3)'; for (let j = 1; j < 4; j++) { g.beginPath(); g.arc(w * .85, h * .75, j * 9 + 2 * Math.sin(k), 0, 7); g.stroke(); } floor(g, w, h, '#213327', '#0b120e');
    },
  };
  Object.assign(SCENES, { successor: SCENES.city, intern: SCENES.city, teraton: SCENES.crt, face: SCENES.night, emotion: SCENES.mood, gym: SCENES.track, paws: SCENES.meadow, mail: SCENES.sky, shield: SCENES.tiles, vinyl: SCENES.stage, chase: SCENES.stage, ship: SCENES.sea, cup: SCENES.bamboo, profcheck: SCENES.shelves, tips: SCENES.shelves, clip: SCENES.shelves, lab: SCENES.lab });
  const keyart = (g, w, h, c, f) => { g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); (SCENES[c.model] || SCENES.sun)(g, w, h, c, f, f / F * Math.PI * 2); g.restore(); };
  function logo(g, w, h, c) {
    const same = c.title.toLowerCase() === c.short.toLowerCase(), words = (same ? (c.cat === 'me' ? c.short.toUpperCase() : CATWORD[c.cat] || 'CB') : c.title).split(' '), lines = [];
    for (let lim = 10; lim <= 18; lim += 2) { lines.length = 0; for (const wd of words) { const l = lines[lines.length - 1]; if (l && (l + ' ' + wd).length <= lim) lines[lines.length - 1] = l + ' ' + wd; else lines.push(wd); } if (lines.length <= 2) break; }
    let fs = 19; g.font = `900 ${fs}px ${FONT}`; while (fs > 9 && Math.max(...lines.map(l => g.measureText(l).width)) > w * .86) g.font = `900 ${--fs}px ${FONT}`;
    g.save(); g.translate(w / 2, h * (.1 + lines.length * .075)); g.rotate(-.05); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    lines.forEach((l, j) => { const y = (j - (lines.length - 1) / 2) * fs * 1.0; g.lineWidth = fs * .3; g.strokeStyle = '#0b120e'; g.strokeText(l, 1, y + 2); g.strokeText(l, 0, y); const gg = g.createLinearGradient(0, y - fs / 2, 0, y + fs / 2); gg.addColorStop(0, '#fff'); gg.addColorStop(1, c.color); g.fillStyle = gg; g.fillText(l, 0, y); });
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
    const cv = document.createElement('canvas'); cv.width = T; cv.height = TH; cv.getContext('2d').drawImage(sv, 0, 0); const url = cv.toDataURL('image/png'); art.push(url); icon.push(url); artCv[c.i] = cv;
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
