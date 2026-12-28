// Renders each project's low-poly model once, returns one PNG data URL per channel (null if WebGL is unavailable).
import * as THREE from 'three';
import worlds from './worlds.js';

export async function renderIcons(channels, folders = []) {
  try { await Promise.all([document.fonts.load('900 40px Nunito'), document.fonts.load('900 40px "M PLUS Rounded 1c"')]); } catch {}
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: document.createElement('canvas'), antialias: false, alpha: true }); if (!renderer.getContext()) return null; } catch { return null; }
  const COL = { bg: 0x142018, deep: 0x213327, mid: 0x355241, sage: 0xb5c99a, matcha: 0xcfe1a8, mint: 0xe9f5db, cream: 0xe8e7d3, pink: 0xe6afc2, ink: 0x0b120e, tan: 0xd9c9a0, dark: 0x0f1a13 };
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

  /* ---------- per-project worlds (hero model, island, backdrop) live in worlds.js ---------- */
  const W = worlds({ THREE, P, B, box, cyl, ico, COL });
  const FOLDERS = {
    Experience: g => { P(g, box(.95, .6, .12), COL.mid, 0, .55, .2); P(g, box(.4, .14, .12), COL.mid, 0, .95, .2); },
    Hackathons: g => { P(g, box(.24, .72, .1), COL.mid, .1, .85, .2).rotation.z = .45; P(g, box(.24, .72, .1), COL.mid, -.1, .42, .2).rotation.z = .45; },
    Tools: g => { P(g, box(.22, 1.05, .12), COL.mid, -.1, .6, .2).rotation.z = .6; P(g, cyl(.32, .32, .12, 6), COL.mid, .32, .95, .2).rotation.x = Math.PI / 2; },
  };
  const modelOf = Object.fromEntries(channels.map(c => [c.i, c.model]));
  const worldOf = i => W[modelOf[i]] || W.chase;
  function island(root, i) { // the themed ground, with a gentle float
    const isl = new THREE.Group(); root.add(isl);
    const tick = worldOf(i).island(isl);
    isl.userData.tick = t => { isl.position.y = Math.sin(t) * .08; tick(t); };
    isl.userData.tick(0); return isl;
  }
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
    const g = new THREE.Group(), build = key || worldOf(i).hero;
    if (raw) build(g); else { const isl = island(g, i); stand(isl, build); g.userData.tick = isl.userData.tick; }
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
  // game key art for the tile label: the project's themed backdrop, its hero object, and a chunky title logo
  const FONT = '"M PLUS Rounded 1c", Nunito, sans-serif';
  const keyart = (g, w, h, c, f) => { g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); worldOf(c.i).scene(g, w, h, c, f, f / F * Math.PI * 2); g.restore(); };
  function logo(g, w, h, c) {
    const words = c.title.split(' '), lines = [];
    for (let lim = 10; lim <= 18; lim += 2) { lines.length = 0; for (const wd of words) { const l = lines[lines.length - 1]; if (l && (l + ' ' + wd).length <= lim) lines[lines.length - 1] = l + ' ' + wd; else lines.push(wd); } if (lines.length <= 2) break; }
    let fs = 19; g.font = `900 ${fs}px ${FONT}`; while (fs > 9 && Math.max(...lines.map(l => g.measureText(l).width)) > w * .86) g.font = `900 ${--fs}px ${FONT}`;
    g.save(); g.translate(w / 2, h * (.1 + lines.length * .075)); g.rotate(-.05); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    lines.forEach((l, j) => { const y = (j - (lines.length - 1) / 2) * fs * 1.0; g.lineWidth = fs * .3; g.strokeStyle = '#0b120e'; g.strokeText(l, 1, y + 2); g.strokeText(l, 0, y); const gg = g.createLinearGradient(0, y - fs / 2, 0, y + fs / 2); gg.addColorStop(0, '#fff'); gg.addColorStop(1, c.color); g.fillStyle = gg; g.fillText(l, 0, y); });
    g.restore();
  }
  /* a removed model's buffers must be freed by hand, or every swap leaves them on the GPU (M and OUT are shared, so they stay) */
  const free = o => o.traverse(n => { if (!n.isMesh) return; n.geometry.dispose(); if (n.material !== M && n.material !== OUT) n.material.dispose(); });
  const blobUrl = cv => new Promise(res => cv.toBlob(x => res(URL.createObjectURL(x)), 'image/png'));
  const breathe = () => new Promise(res => setTimeout(res));
  /* one cartridge frame into sg at column f */
  function frame(sg, m, c, f) {
    const k = f / F * Math.PI * 2; m.rotation.y = -.5 + Math.sin(k) * .45; m.position.y = Math.sin(2 * k) * .04;
    sg.save(); sg.translate(f * T, 0); keyart(sg, T, TH, c, f); sg.restore(); const tc = document.createElement('canvas'); tc.width = T; tc.height = TH; const tg = tc.getContext('2d', { willReadFrequently: true });
    renderer.render(scene, cam); tg.drawImage(renderer.domElement, 0, 0); pixelate(tg, 0, T, TH); sg.drawImage(tc, f * T, 0); sg.save(); sg.translate(f * T, 0); logo(sg, T, TH, c); sg.restore();
  }
  function shoot() { renderer.setSize(T, TH, false); cam.aspect = T / TH; cam.updateProjectionMatrix(); cam.position.set(1.0, 1.6, 4.8); cam.lookAt(0, 1.05, 0); }
  const hero = c => { const m = make(c.i, null, true); m.scale.multiplyScalar(.9); scene.add(m); return m; };
  // the first frame of each is all the menu needs to appear; the spins are built afterwards
  for (const c of channels) {
    shoot(); const m = hero(c), cv = document.createElement('canvas'); cv.width = T; cv.height = TH;
    frame(cv.getContext('2d', { willReadFrequently: true }), m, c, 0); scene.remove(m); free(m);
    const url = await blobUrl(cv); art.push(url); icon.push(url); artCv[c.i] = cv;
  }
  async function spins(ready) {
    for (const c of channels) {
      const m = hero(c), sv = document.createElement('canvas'); sv.width = T * F; sv.height = TH; const sg = sv.getContext('2d', { willReadFrequently: true });
      scene.remove(m);
      let since = performance.now();
      for (let f = 0; f < F; f++) {
        shoot(); scene.add(m); frame(sg, m, c, f); scene.remove(m); // nothing else may draw this scene between breaths
        if (performance.now() - since > 12) { await breathe(); since = performance.now(); }
      }
      free(m); strip[c.i] = await blobUrl(sv); ready(c.i, strip[c.i]);
    }
    renderer.dispose();
  }
  cam.aspect = 1; cam.updateProjectionMatrix(); cam.position.set(1.4, 2.5, 5.2); cam.lookAt(0, 1.15, 0);
  // folder tiles: the open 3D folder with its projects hopping out, 16 looping frames each
  const fstrip = {};
  for (const fo of folders) {
    const m = make(0, openFolder(fo.title, fo.kids.map(k => k.i)), true); scene.add(m); renderer.setSize(S, S, false);
    const sv = document.createElement('canvas'); sv.width = S * F; sv.height = S; const sg = sv.getContext('2d', { willReadFrequently: true });
    for (let f = 0; f < F; f++) { m.userData.tick?.((f / F) * Math.PI * 2); renderer.render(scene, cam); sg.drawImage(renderer.domElement, f * S, 0); pixelate(sg, f * S, S, S); }
    fstrip[fo.title] = await blobUrl(sv); scene.remove(m); free(m);
  }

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
    let seen = true; // the canvas is hidden while something is being read: draw nothing then
    const run = () => { if (seen && !document.hidden && !still && !raf && obj) raf = requestAnimationFrame(loop); };
    function loop(now) { raf = document.hidden || !seen ? 0 : requestAnimationFrame(loop); draw(now); }
    new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; run(); }).observe(canvas);
    document.addEventListener('visibilitychange', run);
    new ResizeObserver(() => { size(); if (still) draw(t0); }).observe(canvas); // the box can change without a window resize
    return {
      size,
      show(ids, folderName) { // one model id, or a folder name plus its project ids
        size(); if (obj) { sc.remove(obj); free(obj); } obj = new THREE.Group(); ticks = []; // size first: the island's width follows the aspect
        const m = folderName ? make(0, openFolder(folderName, ids), true) : make(ids[0], null, false, 2.35 * cm.aspect); obj.add(m); if (m.userData.tick) ticks.push(m.userData.tick);
        obj.position.x = .1; sc.add(obj); t0 = performance.now(); if (still) draw(t0); else run();
      },
      point(x, y) { px = x; py = y; },
    };
  }
  return { icon, art, strip, fstrip, makeStage, spins };
}
