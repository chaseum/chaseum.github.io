// Desk scene: a low-poly 3DS lying open on a desk. Click it and the camera drops to a top-down view
// where the two screens line up with the HTML screens (see rects()).
import * as THREE from 'three';

const TOP = 0.26;                       // height of the shell's top face
const SCREEN_Y = TOP + 0.04;
const TOPSCR = { w: 4.0, h: 2.4, z: -1.7 }, BOTSCR = { w: 3.2, h: 2.4, z: 1.7 }; // 1 unit = 100 DS pixels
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

function buildDS() {
  const ds = new THREE.Group(), BODY = 0x9fc08f, DARK = 0x0a0f0c, KEY = 0xe3efd8;
  const up = slab(5.9, 3.45, 0.16, [0.6, 0.6, 0.18, 0.18], BODY); up.position.z = -1.825; ds.add(up);
  const lo = slab(5.9, 3.45, 0.16, [0.18, 0.18, 0.6, 0.6], BODY); lo.position.z = 1.825; ds.add(lo);
  put(ds, new THREE.CylinderGeometry(0.13, 0.13, 5.0, 8).rotateZ(Math.PI / 2), 0x5f7f55, 0, 0.14, 0);
  // glass + screens
  const glass = (w, d, z) => put(ds, new THREE.BoxGeometry(w, 0.03, d), DARK, 0, TOP + 0.015, z, { mat: { roughness: 0.25, metalness: 0.2 } });
  glass(4.5, 2.8, TOPSCR.z); glass(3.45, 2.8, BOTSCR.z);
  const scr = (s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.h).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0c140f, roughness: 0.12, emissive: 0x000000 })); m.position.set(0, SCREEN_Y, s.z); m.receiveShadow = true; ds.add(m); return m; };
  const screens = [scr(TOPSCR), scr(BOTSCR)];
  // speaker grills, inner camera, 3D slider
  const dots = new THREE.InstancedMesh(new THREE.CircleGeometry(0.036, 6).rotateX(-Math.PI / 2), mat(0x3b5636), 2 * 3 * 8), d = new THREE.Object3D(); let n = 0;
  for (const sx of [-1, 1]) for (let c = 0; c < 3; c++) for (let r = 0; r < 8; r++) { d.position.set(sx * (2.45 + c * 0.15), TOP + 0.012, -2.85 + r * 0.14); d.updateMatrix(); dots.setMatrixAt(n++, d.matrix); }
  ds.add(dots);
  put(ds, new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), DARK, -0.14, TOP + 0.01, -3.3); put(ds, new THREE.CylinderGeometry(0.06, 0.06, 0.02, 10), DARK, 0.14, TOP + 0.01, -3.3);
  put(ds, new THREE.CylinderGeometry(0.03, 0.03, 0.02, 6), 0x9be39b, 0.5, TOP + 0.01, -3.3, { mat: { emissive: 0x39a05a } });
  put(ds, new THREE.BoxGeometry(0.07, 0.01, 0.85), 0x4c6a45, 2.62, TOP + 0.005, -1.0); put(ds, new THREE.BoxGeometry(0.16, 0.05, 0.14), KEY, 2.62, TOP + 0.03, -0.8);
  // circle pad + d-pad
  put(ds, new THREE.CylinderGeometry(0.38, 0.38, 0.03, 12), 0x587650, -2.2, TOP + 0.015, 1.0);
  put(ds, new THREE.CylinderGeometry(0.28, 0.3, 0.09, 12), 0xdcebd0, -2.2, TOP + 0.06, 1.0);
  put(ds, new THREE.TorusGeometry(0.15, 0.025, 4, 10).rotateX(Math.PI / 2), 0xb9cfae, -2.2, TOP + 0.105, 1.0);
  put(ds, new THREE.BoxGeometry(0.62, 0.07, 0.2), KEY, -2.2, TOP + 0.035, 2.2); put(ds, new THREE.BoxGeometry(0.2, 0.07, 0.62), KEY, -2.2, TOP + 0.035, 2.2);
  // ABXY, start/home/select, power
  const btn = (x, z, c) => put(ds, new THREE.CylinderGeometry(0.15, 0.15, 0.06, 10), c, x, TOP + 0.03, z);
  btn(2.2, 1.28, 0xf1f8e8); btn(1.93, 1.55, 0xf1f8e8); btn(2.47, 1.55, 0xe6afc2); btn(2.2, 1.82, 0xcfe1a8);
  for (const [x, w] of [[-0.9, 0.3], [0, 0.5], [0.9, 0.3]]) put(ds, new THREE.CapsuleGeometry(0.07, w, 3, 6).rotateZ(Math.PI / 2), KEY, x, TOP + 0.03, 3.2);
  put(ds, new THREE.CylinderGeometry(0.09, 0.09, 0.04, 8), 0xc9ddbd, 2.3, TOP + 0.02, 2.75);
  put(ds, new THREE.CylinderGeometry(0.03, 0.03, 0.02, 6), 0x9be39b, -2.5, TOP + 0.01, 3.2, { mat: { emissive: 0x39a05a } });
  return { ds, screens };
}

function sheetMusic() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 320; const g = c.getContext('2d');
  g.fillStyle = '#f3f1e2'; g.fillRect(0, 0, 256, 320); g.strokeStyle = '#3a4a3c'; g.fillStyle = '#26332a'; g.lineWidth = 1;
  for (let s = 0; s < 6; s++) { const y0 = 30 + s * 48; for (let l = 0; l < 5; l++) { g.beginPath(); g.moveTo(16, y0 + l * 5); g.lineTo(240, y0 + l * 5); g.stroke(); } for (let k = 0; k < 6; k++) { const x = 40 + k * 32 + (s * 7 % 13), y = y0 + ((k * 3 + s) % 5) * 5 - 4; g.beginPath(); g.ellipse(x, y, 4, 3, -0.4, 0, 7); g.fill(); g.fillRect(x + 3, y - 18, 1.5, 18); } }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function stickyNote() {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#e6afc2'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#4a2a38'; g.font = '17px monospace'; g.fillText('click the', 18, 56); g.fillText('3DS :)', 18, 80);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function buildProps(scene) {
  const P = new THREE.Group(); scene.add(P);
  const desk = put(P, new THREE.BoxGeometry(60, 1, 34), 0x3b3228, 0, -0.55, 0); desk.castShadow = false;
  const pad = slab(17, 10, 0.04, [.5, .5, .5, .5], 0x203a2c); pad.position.y = -0.1; pad.scale.set(1, 1, 1); P.add(pad);
  // mug
  const mug = new THREE.Group(); mug.position.set(-6.6, 0, -2.4); P.add(mug);
  put(mug, new THREE.CylinderGeometry(0.85, 0.7, 1.2, 9), 0xe8e7d3, 0, 0.6, 0); put(mug, new THREE.CylinderGeometry(0.72, 0.72, 0.04, 9), 0x9fbf7a, 0, 1.19, 0);
  put(mug, new THREE.TorusGeometry(0.38, 0.09, 4, 8, Math.PI * 1.2).rotateZ(-Math.PI * 0.6), 0xe8e7d3, 0.9, 0.62, 0);
  // sheet music, metronome, bow, plant, note
  const sm = sheetMusic(); for (let i = 0; i < 2; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.3).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: i ? sm : null, color: i ? 0xffffff : 0xe8e6d6, roughness: 0.95 })); p.position.set(6.9 - i * 0.2, 0.012 + i * 0.012, -1.1 + i * 0.1); p.rotation.y = 0.28 - i * 0.12; p.receiveShadow = p.castShadow = true; P.add(p); }
  const met = new THREE.Group(); met.position.set(8.2, 0, -4.5); met.rotation.y = -0.5; P.add(met);
  put(met, new THREE.CylinderGeometry(0.4, 0.95, 2.4, 4).rotateY(Math.PI / 4), 0x8a5c3c, 0, 1.2, 0);
  const pend = put(met, new THREE.BoxGeometry(0.05, 1.7, 0.05), 0xd9c9a0, 0, 1.4, 0.42); pend.rotation.z = 0.35; put(met, new THREE.BoxGeometry(0.22, 0.2, 0.12), 0xcfe1a8, -0.05, 1.8, 0.45);
  const bow = new THREE.Group(); bow.position.set(2.0, 0.09, 6.2); bow.rotation.y = 0.14; P.add(bow);
  put(bow, new THREE.CylinderGeometry(0.045, 0.045, 7.2, 5).rotateZ(Math.PI / 2), 0x5a3a28, 0, 0, 0); put(bow, new THREE.BoxGeometry(6.8, 0.03, 0.12), 0xf1eed9, 0, -0.06, 0.1); put(bow, new THREE.BoxGeometry(0.4, 0.18, 0.2), 0x1b1b1b, -3.5, 0, 0.02);
  const plant = new THREE.Group(); plant.position.set(-7.6, 0, 3.6); P.add(plant);
  put(plant, new THREE.CylinderGeometry(0.9, 0.65, 1.1, 7), 0xd9c9a0, 0, 0.55, 0);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28, l = put(plant, new THREE.ConeGeometry(0.28, 1.7, 4), i % 2 ? 0x6f9a5f : 0x86ad7a, Math.cos(a) * 0.35, 1.8, Math.sin(a) * 0.35); l.rotation.set(Math.sin(a) * 0.45, 0, -Math.cos(a) * 0.45); }
  const note = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.7).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: stickyNote(), roughness: 1 })); note.position.set(-4.7, 0.012, 4.3); note.rotation.y = 0.35; note.receiveShadow = true; P.add(note);
  put(P, new THREE.CylinderGeometry(0.07, 0.07, 3.0, 6).rotateZ(Math.PI / 2), 0xd9c9a0, -3.6, 0.07, 6.1).rotation.y = -0.4;
}

export function createDesk(canvas, { onLayout }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0f1812);
  scene.add(new THREE.HemisphereLight(0xe9f5db, 0x24352b, 1.5));
  const sun = new THREE.DirectionalLight(0xfff1d6, 2.6); sun.position.set(-6, 12, 7); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 12, bottom: -12, near: 1, far: 40 }); scene.add(sun);
  buildProps(scene);
  const { ds, screens } = buildDS(); scene.add(ds);
  const cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
  let state = 'desk', hover = false, dirty = true, anim = null, book = false, mx = 0, my = 0;
  const REST = { x: 0.3, z: 0.4, r: -0.3 };
  ds.position.set(REST.x, 0, REST.z); ds.rotation.y = REST.r;

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  function hit(e) { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); return ray.intersectObject(ds, true).length > 0; }

  function overviewPose() {
    const dir = new THREE.Vector3(0, 11, 11.5), aspect = cam.aspect, need = 7.4 / (2 * TAN * aspect), base = dir.length();
    dir.multiplyScalar(Math.max(1, need / base)); const tx = mx * 0.6, tz = 0.4 + my * 0.4;
    const pos = dir.clone().add(new THREE.Vector3(0, 0, 0.4)); const m = new THREE.Matrix4().lookAt(pos, new THREE.Vector3(tx, 0, tz), new THREE.Vector3(0, 1, 0));
    return { pos, q: new THREE.Quaternion().setFromRotationMatrix(m), x: REST.x, z: REST.z, r: REST.r };
  }
  function zoomPose() {
    const a = cam.aspect; book = a >= 1.15;
    // book mode: DS turned sideways so the two screens sit side by side and fill a wide window
    const hv = book ? Math.max(2.0 / 0.9, 2.9 / (0.96 * a)) : Math.max(2.9 / 0.9, 2.0 / (0.95 * a));
    const pos = new THREE.Vector3(0, hv / TAN + SCREEN_Y, 0); const m = new THREE.Matrix4().lookAt(pos, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1));
    return { pos, q: new THREE.Quaternion().setFromRotationMatrix(m), x: 0, z: 0, r: book ? Math.PI / 2 : 0 };
  }
  function apply(a, b, t) { cam.position.lerpVectors(a.pos, b.pos, t); cam.quaternion.slerpQuaternions(a.q, b.q, t); ds.position.set(a.x + (b.x - a.x) * t, 0, a.z + (b.z - a.z) * t); ds.rotation.y = a.r + (b.r - a.r) * t; dirty = true; }

  function rects() {
    cam.updateMatrixWorld(); ds.updateMatrixWorld(true); const W = canvas.clientWidth, H = canvas.clientHeight, v = new THREE.Vector3();
    const of = s => { const xs = [], ys = []; for (const [sx, sz] of [[-1, -1], [1, 1]]) { v.set(sx * s.w / 2, SCREEN_Y, s.z + sz * s.h / 2).applyMatrix4(ds.matrixWorld).project(cam); xs.push((v.x + 1) / 2 * W); ys.push((1 - v.y) / 2 * H); } return { x: Math.min(...xs), y: Math.min(...ys), w: Math.abs(xs[1] - xs[0]), h: Math.abs(ys[1] - ys[0]) }; };
    return { top: of(TOPSCR), bottom: of(BOTSCR), book };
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
