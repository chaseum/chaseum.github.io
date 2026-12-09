// Desk scene: a low-poly 3DS lying open on a desk. Click it and the camera drops to a top-down view
// where the two screens line up with the HTML screens (see rects()).
import * as THREE from 'three';

const TOP = 0.26;                       // height of the shell's top face
const SCREEN_Y = TOP + 0.04;
const TOPSCR = { w: 4.0, h: 2.4, z: -1.52 }, BOTSCR = { w: 3.2, h: 2.4, z: 1.52 }; // 1 unit = 100 DS pixels
const FOV = 32, TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.85, ...o });
const ease = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

function rrShape(w, h, tl, tr, br, bl) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + bl, y); s.lineTo(x + w - br, y); s.quadraticCurveTo(x + w, y, x + w, y + br);
  s.lineTo(x + w, y + h - tr); s.quadraticCurveTo(x + w, y + h, x + w - tr, y + h);
  s.lineTo(x + tl, y + h); s.quadraticCurveTo(x, y + h, x, y + h - tl);
  s.lineTo(x, y + bl); s.quadraticCurveTo(x, y, x + bl, y); return s;
}
// rounded slab lying flat; shape y maps to -z (so "far" corners are the +y ones)
function slab(w, d, h, r, color) {
  const g = new THREE.ExtrudeGeometry(rrShape(w, d, ...r), { depth: h, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2, curveSegments: 5 });
  g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, mat(color)); m.position.y = 0.05; m.castShadow = m.receiveShadow = true; return m;
}
function put(parent, geo, color, x, y, z, o = {}) {
  const m = new THREE.Mesh(geo, o.material || mat(color, o.mat)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}

const PIVOT_Y = 0.13;
function buildDS() {
  const ds = new THREE.Group(), U = new THREE.Group(), BODY = 0x9fc08f, DARK = 0x0a0f0c, KEY = 0xe3efd8;
  U.position.set(0, PIVOT_Y, 0); ds.add(U);                         // upper shell pivots on the hinge
  const up = slab(5.9, 3.3, 0.16, [0.6, 0.6, 0.18, 0.18], BODY); up.position.set(0, 0.05 - PIVOT_Y, -1.75); U.add(up);
  const lo = slab(5.9, 3.3, 0.16, [0.18, 0.18, 0.6, 0.6], BODY); lo.position.z = 1.75; ds.add(lo);
  put(ds, new THREE.CylinderGeometry(0.13, 0.13, 5.0, 8).rotateZ(Math.PI / 2), 0x5f7f55, 0, PIVOT_Y, 0);
  for (const sx of [-1, 1]) put(ds, new THREE.CylinderGeometry(0.15, 0.15, 0.5, 8).rotateZ(Math.PI / 2), 0x4c6a45, sx * 2.2, PIVOT_Y, 0);
  const Y = TOP - PIVOT_Y;                                           // upper-shell face height relative to the pivot
  const glass = (g, w, d, z, y) => put(g, new THREE.BoxGeometry(w, 0.03, d), DARK, 0, y + 0.015, z, { mat: { roughness: 0.25, metalness: 0.2 } });
  glass(U, 4.5, 2.7, TOPSCR.z, Y); glass(ds, 3.45, 2.7, BOTSCR.z, TOP);
  const scr = (g, s, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.h).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0c140f, roughness: 0.12, emissive: 0x000000 })); m.position.set(0, y + 0.04, s.z); m.receiveShadow = true; g.add(m); return m; };
  const screens = [scr(U, TOPSCR, Y), scr(ds, BOTSCR, TOP)];
  // speaker grills, inner camera, 3D slider
  const dots = new THREE.InstancedMesh(new THREE.CircleGeometry(0.036, 6).rotateX(-Math.PI / 2), mat(0x3b5636), 2 * 3 * 8), d = new THREE.Object3D(); let n = 0;
  for (const sx of [-1, 1]) for (let c = 0; c < 3; c++) for (let r = 0; r < 8; r++) { d.position.set(sx * (2.45 + c * 0.15), Y + 0.012, -2.7 + r * 0.14); d.updateMatrix(); dots.setMatrixAt(n++, d.matrix); }
  U.add(dots);
  put(U, new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), DARK, -0.14, Y + 0.01, -3.15); put(U, new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), DARK, 0.14, Y + 0.01, -3.15);
  put(U, new THREE.CylinderGeometry(0.03, 0.03, 0.02, 6), 0x9be39b, 0.5, Y + 0.01, -3.15, { mat: { emissive: 0x39a05a } });
  put(U, new THREE.BoxGeometry(0.07, 0.01, 0.85), 0x4c6a45, 2.62, Y + 0.005, -0.95); put(U, new THREE.BoxGeometry(0.16, 0.05, 0.14), KEY, 2.62, Y + 0.03, -0.75);
  // circle pad, d-pad, face buttons, start/home/select, power
  put(ds, new THREE.CylinderGeometry(0.38, 0.38, 0.03, 12), 0x587650, -2.2, TOP + 0.015, 1.0);
  put(ds, new THREE.CylinderGeometry(0.28, 0.3, 0.09, 12), 0xdcebd0, -2.2, TOP + 0.06, 1.0);
  put(ds, new THREE.TorusGeometry(0.15, 0.025, 4, 10).rotateX(Math.PI / 2), 0xb9cfae, -2.2, TOP + 0.105, 1.0);
  put(ds, new THREE.BoxGeometry(0.62, 0.07, 0.2), KEY, -2.2, TOP + 0.035, 2.2); put(ds, new THREE.BoxGeometry(0.2, 0.07, 0.62), KEY, -2.2, TOP + 0.035, 2.2);
  const btn = (x, z, c) => put(ds, new THREE.CylinderGeometry(0.15, 0.15, 0.06, 10), c, x, TOP + 0.03, z);
  btn(2.2, 1.28, 0xf1f8e8); btn(1.93, 1.55, 0xf1f8e8); btn(2.47, 1.55, 0xe6afc2); btn(2.2, 1.82, 0xcfe1a8);
  for (const [x, w] of [[-0.9, 0.3], [0, 0.5], [0.9, 0.3]]) put(ds, new THREE.CapsuleGeometry(0.07, w, 3, 6).rotateZ(Math.PI / 2), KEY, x, TOP + 0.03, 3.1);
  put(ds, new THREE.CylinderGeometry(0.09, 0.09, 0.04, 8), 0xc9ddbd, 2.3, TOP + 0.02, 2.65);
  put(ds, new THREE.CylinderGeometry(0.03, 0.03, 0.02, 6), 0x9be39b, -2.5, TOP + 0.01, 3.1, { mat: { emissive: 0x39a05a } });
  return { ds, U, screens };
}

function sheetMusic() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 320; const g = c.getContext('2d');
  g.fillStyle = '#f3f1e2'; g.fillRect(0, 0, 256, 320); g.strokeStyle = '#3a4a3c'; g.fillStyle = '#26332a'; g.lineWidth = 1;
  for (let s = 0; s < 6; s++) { const y0 = 30 + s * 48; for (let l = 0; l < 5; l++) { g.beginPath(); g.moveTo(16, y0 + l * 5); g.lineTo(240, y0 + l * 5); g.stroke(); } for (let k = 0; k < 6; k++) { const x = 40 + k * 32 + (s * 7 % 13), y = y0 + ((k * 3 + s) % 5) * 5 - 4; g.beginPath(); g.ellipse(x, y, 4, 3, -0.4, 0, 7); g.fill(); g.fillRect(x + 3, y - 18, 1.5, 18); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function terminalTex() {
  const c = document.createElement('canvas'); c.width = 320; c.height = 200; const g = c.getContext('2d');
  g.fillStyle = '#0c140f'; g.fillRect(0, 0, 320, 200); g.font = '14px monospace';
  ['$ git push origin main', 'ok  tests passed (42)', '$ npm run build', 'built in 78ms', '$ curl /api/health', '{"status":"ok"}', '$ _'].forEach((l, i) => { g.fillStyle = l[0] === '$' ? '#cfe1a8' : '#6fa07a'; g.fillText(l, 12, 26 + i * 22); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function violaProp() {
  const G = new THREE.Group(), half = [[0, -1.85], [0.7, -1.75], [1.1, -1.25], [1.18, -0.65], [0.88, -0.15], [0.62, 0.05], [0.82, 0.45], [1.0, 0.95], [0.75, 1.45], [0, 1.6]];
  const pts = [...half, ...half.slice(1, -1).reverse().map(([x, y]) => [-x, y]), half[0]].map(([x, y]) => new THREE.Vector2(x, y));
  const shape = new THREE.Shape(new THREE.SplineCurve(pts).getPoints(70));
  const body = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.07, bevelSegments: 2, curveSegments: 4 }).rotateX(-Math.PI / 2), mat(0x8a4f2e));
  body.position.y = 0.07; body.castShadow = body.receiveShadow = true; G.add(body);
  const top = 0.07 + 0.5 + 0.07;                                    // y of the top plate
  put(G, new THREE.BoxGeometry(0.34, 0.1, 2.6), 0x2a1d16, 0, top + 0.06, -2.7);  // fingerboard
  put(G, new THREE.BoxGeometry(0.3, 0.2, 1.4), 0x8a4f2e, 0, top - 0.1, -3.0 + 0.15);         // neck
  put(G, new THREE.IcosahedronGeometry(0.28, 0), 0x8a4f2e, 0, top - 0.1, -4.0);               // scroll
  put(G, new THREE.BoxGeometry(0.7, 0.28, 0.06), 0xe8e7d3, 0, top + 0.16, 0.55);              // bridge
  for (const sx of [-1, 1]) put(G, new THREE.BoxGeometry(0.07, 0.02, 0.5), 0x1a120d, sx * 0.55, top + 0.01, 0.2).rotation.y = sx * 0.2; // f-holes
  for (let i = 0; i < 4; i++) put(G, new THREE.CylinderGeometry(0.008, 0.008, 4.6, 3).rotateX(Math.PI / 2), 0xd9d3b8, -0.12 + i * 0.08, top + 0.27, -1.7);
  put(G, new THREE.BoxGeometry(0.5, 0.12, 0.36), 0x2a1d16, 0, top + 0.02, 1.58);               // tailpiece
  return G;
}
function bowProp() {
  const G = new THREE.Group();
  put(G, new THREE.CylinderGeometry(0.045, 0.045, 7.4, 5).rotateZ(Math.PI / 2), 0x5a3a28, 0, 0.1, 0); put(G, new THREE.BoxGeometry(7.0, 0.03, 0.12), 0xf1eed9, 0, 0.03, 0.14);
  put(G, new THREE.BoxGeometry(0.5, 0.2, 0.22), 0x1b1b1b, -3.6, 0.1, 0.03); put(G, new THREE.CylinderGeometry(0.1, 0.1, 0.14, 6).rotateZ(Math.PI / 2), 0xd9c9a0, -4.0, 0.1, 0);
  return G;
}
function laptopProp() {
  const G = new THREE.Group();
  put(G, new THREE.BoxGeometry(6.4, 0.18, 4.2), 0x9aa59c, 0, 0.09, 0, { mat: { metalness: 0.4, roughness: 0.5 } });
  put(G, new THREE.BoxGeometry(5.6, 0.02, 1.3), 0x2f3a33, 0, 0.19, 0.5); put(G, new THREE.BoxGeometry(1.8, 0.02, 1.1), 0x838f86, 0, 0.19, 1.6);
  const lid = new THREE.Group(); lid.position.set(0, 0.18, -2.1); lid.rotation.x = -1.75; G.add(lid);   // tilted back
  put(lid, new THREE.BoxGeometry(6.4, 4.2, 0.12), 0x9aa59c, 0, 2.1, 0, { mat: { metalness: 0.4, roughness: 0.5 } });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 3.7), new THREE.MeshStandardMaterial({ map: terminalTex(), emissive: 0xffffff, emissiveMap: terminalTex(), emissiveIntensity: 0.55 })); scr.position.set(0, 2.1, 0.07); lid.add(scr);
  return G;
}
function buildProps(scene) {
  const P = new THREE.Group(); scene.add(P);
  const desk = put(P, new THREE.BoxGeometry(60, 1, 34), 0x3b3228, 0, -0.55, 0); desk.castShadow = false;
  const pad = slab(17, 10, 0.04, [.5, .5, .5, .5], 0x203a2c); pad.position.y = -0.1; P.add(pad);
  const v = violaProp(); v.position.set(-8.4, 0, -1.4); v.rotation.y = 0.55; v.scale.setScalar(1.15); P.add(v);
  const bow = bowProp(); bow.position.set(-3.8, 0.02, 6.3); bow.rotation.y = 0.12; P.add(bow);
  const lap = laptopProp(); lap.position.set(7.6, 0, -4.4); lap.rotation.y = -0.45; P.add(lap);
  const sm = sheetMusic(); for (let i = 0; i < 2; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.3).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: i ? sm : null, color: i ? 0xffffff : 0xe8e6d6, roughness: 0.95 })); p.position.set(6.9 - i * 0.2, 0.012 + i * 0.012, 3.4 + i * 0.1); p.rotation.y = 0.28 - i * 0.12; p.receiveShadow = p.castShadow = true; P.add(p); }
}

export function createDesk(canvas, { onLayout }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0f1812);
  scene.add(new THREE.HemisphereLight(0xe9f5db, 0x24352b, 1.5));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.6); sun.position.set(-6, 12, 7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 12, bottom: -12, near: 1, far: 40 }); scene.add(sun);
  buildProps(scene);
  const { ds, U, screens } = buildDS(); scene.add(ds);
  const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  let state = 'desk', hover = false, dirty = true, anim = null, mx = 0, my = 0;
  const REST = { x: 0.3, z: 0.4, r: -0.3, e: 1.0 };     // e: how far the top shell is tipped back (radians)
  ds.position.set(REST.x, 0, REST.z); ds.rotation.y = REST.r; U.rotation.x = REST.e;

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(e) { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); return ray.intersectObject(ds, true).length > 0; }

  function overviewPose() {
    const dir = new THREE.Vector3(0, 11, 11.5), aspect = cam.aspect, need = (aspect > 1.15 ? 14.5 : 7.4) / (2 * TAN * aspect), base = dir.length();
    dir.multiplyScalar(Math.max(1, need / base)); const tx = mx * 0.6, tz = 0.4 + my * 0.4;
    const pos = dir.clone().add(new THREE.Vector3(0, 0, 0.4)); const m = new THREE.Matrix4().lookAt(pos, new THREE.Vector3(tx, 0, tz), new THREE.Vector3(0, 1, 0));
    return { pos, q: new THREE.Quaternion().setFromRotationMatrix(m), x: REST.x, z: REST.z, r: REST.r, e: REST.e, ox: aspect > 1.15 ? 0.24 : 0 };
  }
  function zoomPose() {
    // "go into the DS": straight down, framing just the two screens (the DS never turns)
    const a = cam.aspect, hv = Math.max(2.72 / 0.975, 2.0 / (0.97 * a));
    const pos = new THREE.Vector3(0, hv / TAN + SCREEN_Y, 0); const m = new THREE.Matrix4().lookAt(pos, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1));
    return { pos, q: new THREE.Quaternion().setFromRotationMatrix(m), x: 0, z: 0, r: 0, e: 0, ox: 0 };
  }
  function apply(a, b, t) { cam.position.lerpVectors(a.pos, b.pos, t); cam.quaternion.slerpQuaternions(a.q, b.q, t); ds.position.set(a.x + (b.x - a.x) * t, 0, a.z + (b.z - a.z) * t); ds.rotation.y = a.r + (b.r - a.r) * t; U.rotation.x = a.e + (b.e - a.e) * t;
    const ox = a.ox + (b.ox - a.ox) * t; if (ox > 0.001) cam.setViewOffset(innerWidth, innerHeight, -ox * innerWidth, 0, innerWidth, innerHeight); else cam.clearViewOffset();
    dirty = true; }

  function rects() {
    cam.updateMatrixWorld(); ds.updateMatrixWorld(true); const W = canvas.clientWidth, H = canvas.clientHeight, v = new THREE.Vector3();
    const of = (mesh, s) => { const xs = [], ys = []; for (const [sx, sz] of [[-1, -1], [1, 1]]) { v.set(sx * s.w / 2, 0, sz * s.h / 2); mesh.localToWorld(v); v.project(cam); xs.push((v.x + 1) / 2 * W); ys.push((1 - v.y) / 2 * H); } return { x: Math.min(...xs), y: Math.min(...ys), w: Math.abs(xs[1] - xs[0]), h: Math.abs(ys[1] - ys[0]) }; };
    return { top: of(screens[0], TOPSCR), bottom: of(screens[1], BOTSCR) };
  }
  function resize() {
    const w = innerWidth, h = innerHeight; renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    if (state === 'zoomed') { const z = zoomPose(); apply(z, z, 1); onLayout(rects()); } else if (state === 'desk') { const o = overviewPose(); apply(o, o, 1); }
    dirty = true;
  }
  addEventListener('resize', resize);

  let onDone = null;
  function go(from, to, ms, st, done) {
    state = st; onDone = done; const t0 = performance.now(); anim = { from, to, ms, t0 };
  }
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function enter(done) { if (state !== 'desk') return; canvas.style.cursor = ''; go(overviewPose(), zoomPose(), RM ? 1 : 1500, 'in', () => { state = 'zoomed'; done(rects()); }); }
  function leave(done) { if (state !== 'zoomed') return; go(zoomPose(), overviewPose(), RM ? 1 : 1100, 'out', () => { state = 'desk'; done && done(); }); }

  canvas.addEventListener('pointermove', e => {
    if (state !== 'desk') return; mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2;
    const h = hit(e); if (h !== hover) { hover = h; canvas.style.cursor = h ? 'pointer' : ''; screens.forEach(s => s.material.emissive.set(h ? 0x2c5a3c : 0x000000)); }
    const o = overviewPose(); apply(o, o, 1);
  });
  canvas.addEventListener('click', e => { if (state === 'desk' && hit(e)) canvas.dispatchEvent(new CustomEvent('ds-click')); });

  function frame(now) {
    requestAnimationFrame(frame); if (document.hidden) return;
    if (anim) { const p = Math.min(1, (now - anim.t0) / anim.ms); apply(anim.from, anim.to, ease(p)); if (p >= 1) { anim = null; const d = onDone; onDone = null; d && d(); } }
    if (dirty) { renderer.render(scene, cam); dirty = false; }
  }
  resize(); requestAnimationFrame(frame);
  return { enter, leave, rects, resize, get state() { return state; } };
}
