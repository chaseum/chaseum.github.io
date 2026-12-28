// One themed world per project: the hero object (tile icon and island centrepiece), its island, and the tile backdrop.
// Themes nod to games, films and anime. Everything is original: no characters or logos from them.
// Island top is y = .2, footprint about 7 x 4. Scenes are 128 x 100 and loop over k = 0..2pi.
export default function worlds({ THREE, P, B, box, cyl, ico, COL }) {
  const RED = 0xd9534a, BLUE = 0x4f8fd6, GOLD = 0xe8b84a, WHITE = 0xf4f4ec, STONE = 0x8f9a92, WOOD = 0xa65a2c, BARK = 0x6e5234, LEAF = 0x6f9a5c, GREEN = 0x3dff7a, WATER = 0x5d9fc0, ORANGE = 0xe07a3a;
  const TAU = Math.PI * 2;
  const grp = (g, x = 0, y = 0, z = 0) => { const q = new THREE.Group(); q.position.set(x, y, z); g.add(q); return q; };
  const cone = (r, h, s = 8) => new THREE.ConeGeometry(r, h, s), torus = (r, t, s = 24) => new THREE.TorusGeometry(r, t, 4, s);
  const flat = m => { m.rotation.x = Math.PI / 2; return m; };
  const tilt = (m, z) => { m.rotation.z = z; return m; };
  const slab = (g, r, h, y, col, seg = 10, rb = r, x = 0, z = 0, sx = 1.5) => { const m = P(g, cyl(r, rb, h, seg), col, x, y, z, 0); m.scale.x = sx; return m; };
  const rock = (g, col, r = 2.1, d = 1.4, seg = 9) => slab(g, r, d, -.2 - d / 2, col, seg, r * .25);
  const ring = (g, r, t, y, col, sx = 1.5) => { const m = flat(P(g, torus(r, t, 40), col, 0, y, 0, 0)); m.scale.x = sx; return m; };
  const tree = (g, x, z, k, leaf, trunk = BARK) => { const t = grp(g, x, .2, z); P(t, box(.14 * k, .5 * k, .14 * k), trunk, 0, .25 * k, 0, 0); P(t, ico(.42 * k), leaf, 0, .8 * k, 0, 0); return t; };
  // things that drift round the island: make(group, i) draws one
  const orbit = (g, n, make, y = 2.2, rx = 3.4, rz = 1.7) => { const all = Array.from({ length: n }, (_, i) => { const o = grp(g); make(o, i); return o; }); return t => all.forEach((o, i) => { const a = t + i * TAU / n; o.position.set(Math.cos(a) * rx, y + (i % 3) * .35 + Math.sin(2 * a) * .15, Math.sin(a) * rz - .3); o.rotation.y = -a - Math.PI / 2; }); };
  const all = (...ticks) => t => ticks.forEach(f => f && f(t));

  /* ---------- tile backdrop helpers ---------- */
  const fill = (g, col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  const sky = (g, w, h, a, b) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, a); q.addColorStop(1, b); fill(g, q, 0, 0, w, h); };
  const disc = (g, col, x, y, r) => { g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const poly = (g, col, pts) => { g.fillStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.fill(); };
  const line = (g, col, lw, pts) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const ground = (g, w, h, a, b) => { fill(g, a, 0, h * .8, w, h); fill(g, b, 0, h * .92, w, h); disc(g, 'rgba(0,0,0,.18)', w / 2, h * .9, 6); };
  const twinkle = (g, w, h, k, col, n = 7) => { for (let j = 0; j < n; j++) { const s = 1 + 1.6 * Math.abs(Math.sin(k + j * 1.7)); fill(g, col, (j * 41 + 7) % w - s, h * (.06 + (j * 29 % 55) / 100), s * 2 + 1, 1.4); fill(g, col, (j * 41 + 7) % w, h * (.06 + (j * 29 % 55) / 100) - s, 1.4, s * 2 + 1); } };

  return {
    /* Resume: an explorer's field journal */
    resume: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#7a5436', '#c79a63'); for (let y = 12; y < h * .8; y += 17) line(g, 'rgba(60,35,18,.35)', 1, [[0, y], [w, y + 3]]); poly(g, '#f4ecd8', [[14, 30], [w / 2, 38], [w / 2, 76], [14, 68]]); poly(g, '#fdf6e3', [[w - 14, 30], [w / 2, 38], [w / 2, 76], [w - 14, 68]]); for (let j = 0; j < 5; j++) { line(g, '#8a6a43', 1.5, [[20, 40 + j * 6], [w / 2 - 6, 45 + j * 6]]); line(g, '#8a6a43', 1.5, [[w / 2 + 6, 45 + j * 6], [w - 20, 40 + j * 6]]); } disc(g, '#c9523a', w - 28, 36 + Math.sin(k), 6); ground(g, w, h, '#5f3d26', '#4a2f1d'); },
      hero: g => { // an open journal with a ribbon, a medal and a quill
        const book = grp(g, 0, 1.15, 0); book.rotation.x = -.35;
        for (const s of [-1, 1]) { const page = grp(book, s * .66, 0, 0); page.rotation.y = -s * .22; P(page, box(1.36, 1.7, .14), WOOD, 0, 0, -.1); P(page, box(1.24, 1.55, .1), WHITE, 0, 0, .03); for (let j = 0; j < 6; j++) B(page, box(j % 3 === 2 ? .6 : .92, .06, .02), BARK, j % 3 === 2 ? -.16 : 0, .55 - j * .2, .1); }
        P(book, box(.14, 1.95, .08), RED, .06, -.12, .14); P(book, ico(.22, 1), GOLD, .72, -.5, .18).scale.z = .4;
        const q = grp(g, 1.45, 1.6, .2); tilt(q, -.6); P(q, cone(.2, 1.1, 5), WHITE, 0, .3, 0).scale.z = .2; P(q, cyl(.03, .03, .8, 5), COL.ink, 0, -.4, 0);
      },
      island: g => {
        slab(g, 2.2, .3, .05, 0xb08250, 10); rock(g, 0x7a5436, 2.2, 1.4);
        for (const [x, z, n] of [[-2.6, -.7, 4], [2.6, -.5, 3]]) for (let j = 0; j < n; j++) { const b = grp(g, x, .28 + j * .2, z); b.rotation.y = j * .35; P(b, box(.9, .18, .66), [RED, BLUE, 0x6f9a5c, GOLD][j], 0, 0, 0); B(b, box(.84, .1, .02), COL.cream, 0, 0, .34); }
        const map = P(g, box(1.3, .03, .9), 0xe8d9a8, -1.2, .22, .95); map.rotation.y = .3; B(g, box(.5, .02, .05), RED, -1.2, .25, .95).rotation.y = -.4;
        const papers = orbit(g, 4, o => tilt(P(o, box(.34, .42, .02), WHITE, 0, 0, 0, 0), .3), 1.9);
        return papers;
      },
    },

    /* Skills: a sphere grid of linked orbs, the way a role-playing game maps abilities */
    skills: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#0d1b3a', '#2a4a6a'); twinkle(g, w, h, k, '#cfe8ff', 9); const pts = [[w / 2, 50], [30, 34], [22, 62], [50, 74], [96, 30], [106, 60], [80, 72], [62, 22]]; const cols = ['#f4ecd8', '#ff8fb1', '#9fe07a', '#ffd166', '#7fd6e8', '#c7a6ff', '#ff8fb1', '#9fe07a']; for (let i = 1; i < pts.length; i++) line(g, 'rgba(180,220,255,.55)', 1.5, [pts[0], pts[i]]); line(g, 'rgba(180,220,255,.3)', 1, [...pts.slice(1), pts[1]]); pts.forEach(([x, y], i) => { const r = (i ? 6 : 10) + Math.sin(k + i) * 1.2; disc(g, 'rgba(255,255,255,.2)', x, y, r + 3); disc(g, cols[i], x, y, r); }); },
      hero: g => { // a core orb with five colored branches, one per skill group
        P(g, ico(.52, 1), COL.cream, 0, 1.3, 0);
        [COL.pink, 0x7fa65a, GOLD, 0x5f8f8a, 0x9a7bb0].forEach((col, i) => { const a = Math.PI / 2 + i * TAU / 5, x = Math.cos(a), y = Math.sin(a); tilt(B(g, box(1.05, .07, .07), WHITE, x * .62, 1.3 + y * .62, 0), a); P(g, ico(.3, 1), col, x * 1.25, 1.3 + y * 1.25, 0); for (const d of [-.45, .45]) P(g, ico(.13, 1), col, Math.cos(a + d) * 1.68, 1.3 + Math.sin(a + d) * 1.68, 0); });
      },
      island: g => {
        slab(g, 2.2, .16, .08, 0x1f3658, 6); ring(g, 1.9, .04, .19, 0x7fd6e8); ring(g, 1.1, .04, .19, 0x7fd6e8); rock(g, 0x2a4a6a, 2.1, 1.3, 6);
        const orbs = [-2.7, -1.6, 1.6, 2.7].map((x, i) => { P(g, cyl(.06, .1, .5, 6), STONE, x, .45, i % 2 ? -1 : .6); return B(g, ico(.2, 1), [0xff8fb1, 0x9fe07a, 0xffd166, 0x7fd6e8][i], x, .9, i % 2 ? -1 : .6); });
        const drift = orbit(g, 5, (o, i) => B(o, ico(.1, 1), [0xff8fb1, 0x9fe07a, 0xffd166, 0x7fd6e8, 0xc7a6ff][i], 0, 0, 0), 2.1);
        return all(drift, t => orbs.forEach((o, i) => o.position.y = .9 + .12 * Math.sin(3 * t + i)));
      },
    },

    /* About: cozy village life sim */
    chase: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#8fd0e8', '#e9f5db'); disc(g, '#fff3c4', w * .82, h * .3, 9); for (const [x, y] of [[20, 30], [70, 18]]) { disc(g, '#fff', x + (f / 16) * 8, y, 7); disc(g, '#fff', x + 9 + (f / 16) * 8, y + 2, 5); } poly(g, '#8fc46a', [[0, h], [0, 66], [34, 56], [74, 70], [w, 58], [w, h]]); ground(g, w, h, '#7ab356', '#e8d9a8'); },
      hero: g => { // a villager's house with a mailbox-red door and the viola leaning by it
        P(g, box(1.7, 1.2, 1.2), COL.cream, -.2, .6, 0); const roof = P(g, cone(1.45, .95, 4), ORANGE, -.2, 1.68, 0); roof.rotation.y = Math.PI / 4; P(g, box(.24, .5, .24), BARK, .35, 2.0, 0);
        P(g, box(.42, .7, .08), WOOD, -.2, .35, .62); for (const x of [-.75, .35]) { B(g, box(.32, .32, .04), 0x9fd7e6, x, .75, .62); B(g, box(.04, .32, .05), BARK, x, .75, .63); }
        const v = grp(g, 1.1, .55, .55); v.scale.setScalar(.42); tilt(v, .2); P(v, ico(.75, 1), WOOD, 0, -.3, 0).scale.z = .35; P(v, ico(.5, 1), WOOD, 0, .45, 0).scale.z = .35; P(v, box(.16, 1.3, .14), BARK, 0, 1.35, 0); P(v, ico(.18), WOOD, 0, 2.05, 0);
      },
      island: g => {
        slab(g, 2.35, .14, -.02, 0xe8d9a8, 14, 2.3); slab(g, 2.0, .2, .1, 0x86c25f, 12); rock(g, 0xc9a06a, 2.2, 1.2);
        for (const [x, z, k] of [[-2.5, -.6, 1.1], [2.4, -.9, 1.2], [2.7, .4, .8], [-1.7, -1.4, .9]]) { const t = tree(g, x, z, k, 0x4f9a55); for (const [dx, dy] of [[-.2, .7], [.22, .85], [0, 1.05]]) P(t, ico(.08), RED, dx * k, dy * k, .38 * k, 0); }
        for (let i = 0; i < 9; i++) slab(g, .14, .02, .22, COL.tan, 8, .14, -.2 + Math.sin(i) * .25, .6 + i * .17, 1);
        const fire = grp(g, -2.4, .2, .8); for (const r of [.6, -.6]) tilt(P(fire, box(.55, .1, .1), BARK, 0, .08, 0, 0), r); const fl = B(fire, cone(.16, .45, 5), ORANGE, 0, .35, 0);
        const fly = orbit(g, 3, (o, i) => { for (const x of [-.1, .1]) tilt(P(o, box(.17, .2, .02), [COL.pink, GOLD, 0x9fd1c7][i], x, 0, 0, 0), x * 4); }, 1.6);
        return all(fly, t => fl.scale.setScalar(.8 + .3 * Math.abs(Math.sin(5 * t))));
      },
    },

    /* Optometry research: a puzzle-game test chamber that watches you */
    lab: {
      scene: (g, w, h, c, f, k) => { fill(g, '#cdd3d6', 0, 0, w, h); for (let x = 0; x < w; x += 22) line(g, '#8d979c', 1, [[x, 0], [x, h]]); for (let y = 8; y < h; y += 22) line(g, '#8d979c', 1, [[0, y], [w, y]]); for (const [x, col] of [[14, '#4f8fd6'], [w - 14, '#e07a3a']]) { g.save(); g.translate(x, 62); g.scale(.45, 1); disc(g, col, 0, 0, 22 + 2 * Math.sin(k)); disc(g, '#142018', 0, 0, 15); g.restore(); } ground(g, w, h, '#9aa4a9', '#5f696e'); },
      hero: g => { // one large eye on a tripod, the gaze beam landing on a tracked box with a marker ball
        P(g, ico(.95, 2), WHITE, -.45, 1.55, 0); const iris = P(g, ico(.46, 1), BLUE, -.2, 1.55, .66); iris.scale.z = .45; B(g, ico(.2, 1), COL.ink, -.14, 1.55, .9); B(g, ico(.07), WHITE, -.05, 1.66, 1.05);
        for (const x of [-.95, .05]) tilt(P(g, cyl(.05, .05, 1.0, 5), COL.deep, x, .45, 0, 0), (x + .45) * -.5);
        P(g, box(.65, .65, .65), ORANGE, 1.15, .35, .4); P(g, ico(.17, 1), WHITE, 1.15, .86, .4); B(g, box(.8, .03, .03), RED, .55, 1.15, .6).rotation.z = -.55;
      },
      island: g => {
        P(g, box(6.6, .4, 3.8), WHITE, 0, 0, 0, 0); for (let x = -3; x <= 3; x += .66) B(g, box(.02, .01, 3.8), STONE, x, .21, 0); for (let z = -1.3; z <= 1.3; z += .66) B(g, box(6.6, .01, .02), STONE, 0, .21, z);
        for (const [w, y] of [[5.6, -.45], [4.2, -.9], [2.6, -1.35]]) P(g, box(w, .42, w * .5), STONE, 0, y, 0, 0);
        for (const [x, z] of [[-3, -1.6], [3, -1.6], [-3, 1.5], [3, 1.5]]) { P(g, cyl(.05, .07, 1.5, 6), COL.dark, x, .9, z, 0); const cam = grp(g, x, 1.75, z); cam.lookAt(0, .8, 0); P(cam, box(.34, .3, .42), COL.dark, 0, 0, 0, 0); B(cam, torus(.11, .03, 10), RED, 0, 0, .23); }
        const portals = [[-2.2, BLUE], [2.2, ORANGE]].map(([x, col]) => { const p = B(g, torus(.45, .08), col, x, .95, -1.55); p.scale.y = 1.4; return p; });
        const balls = orbit(g, 4, o => P(o, ico(.12, 1), WHITE, 0, 0, 0, 0), 1.9);
        return all(balls, t => portals.forEach((p, i) => p.scale.x = 1 + .08 * Math.sin(3 * t + i * 3)));
      },
    },

    /* Honors thesis: an anime concert hall under falling blossoms */
    thesis: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#5a2a45', '#f2a9c0'); for (const x of [0, w - 26]) { fill(g, '#a8324a', x, 0, 26, h); for (let j = 4; j < 26; j += 7) fill(g, '#7c1f34', x + j, 0, 3, h); } poly(g, 'rgba(255,240,200,.25)', [[w / 2 - 6, 0], [w / 2 + 6, 0], [w * .78, h * .85], [w * .22, h * .85]]); for (let j = 0; j < 12; j++) disc(g, '#ffd9e6', (j * 31 + 5) % w, (j * 17 + f / 16 * h) % h, 2); ground(g, w, h, '#a65a2c', '#6a3920'); },
      hero: g => { // a duo: two violas leaning in to each other, an EEG trace passing between them
        for (const [x, s] of [[-.85, -1], [.85, 1]]) { const v = grp(g, x, .9, 0); tilt(v, s * .22); P(v, ico(.62, 1), WOOD, 0, -.25, 0).scale.z = .38; P(v, ico(.45, 1), WOOD, 0, .4, 0).scale.z = .38; P(v, box(.14, 1.1, .12), BARK, 0, 1.2, 0); P(v, ico(.16), WOOD, 0, 1.82, 0); P(v, box(.1, .9, .04), COL.ink, 0, .35, .25, 0); P(v, box(.26, .06, .08), COL.cream, 0, -.3, .26, 0); }
        const ys = [0, 0, .25, -.2, .45, -.35, .15, 0, 0]; for (let i = 0; i < 8; i++) { const dy = ys[i + 1] - ys[i], s = B(g, box(Math.hypot(.19, dy), .07, .06), GREEN, -.67 + i * .19, 2.55 + (ys[i] + ys[i + 1]) / 2, .3); s.rotation.z = Math.atan2(dy, .19); }
      },
      island: g => {
        slab(g, 2.3, .4, 0, 0xb8753f, 8); for (let z = -1.5; z <= 1.5; z += .36) B(g, box(5.8 - Math.abs(z) * 1.3, .02, .03), BARK, 0, .21, z);
        slab(g, 2.1, .5, -.45, 0xa8324a, 8, 1.8); slab(g, 1.6, .5, -.95, 0x7c1f34, 8, .8);
        for (let x = -2.8; x <= 2.8; x += .4) P(g, cyl(.2, .24, 2.1 - (Math.abs(x) < 1 ? .5 : 0), 7), 0xa8324a, x, 1.2 - (Math.abs(x) < 1 ? -.3 : 0) * 0, -1.9, 0);
        P(g, box(6.2, .3, .3), GOLD, 0, 2.35, -1.9, 0);
        for (const x of [-2.9, 2.9]) tree(g, x, .3, 1.15, 0xf5b6cc);
        for (const x of [-1.9, -1.2, 1.2, 1.9]) { P(g, cyl(.02, .02, .55, 4), COL.ink, x, .48, 1.15, 0); tilt(P(g, box(.42, .3, .03), WHITE, x, .85, 1.15, 0), 0).rotation.x = -.35; }
        const petals = Array.from({ length: 16 }, (_, i) => B(g, box(.11, .03, .08), 0xffc4d8, 0, 0, 0));
        return t => petals.forEach((p, i) => { const u = (t / TAU + i / 16) % 1; p.position.set(-3.2 + (i * 2.3) % 6.4 + Math.sin(t + i) * .2, 3.2 - u * 2.9, -1.4 + (i * .9) % 2.8); p.rotation.set(t + i, t, i); });
      },
    },

    /* Messaging internship: a factory line that queues and ships */
    intern: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#e8a25a', '#f4e3b8'); for (const [x, bw, bh] of [[0, 26, 44], [30, 16, 62], [92, 36, 36]]) { fill(g, '#5a4a40', x, h * .82 - bh, bw, bh); for (let j = 0; j < 3; j++) disc(g, 'rgba(255,255,255,.7)', x + bw / 2 + j * 4 + (f / 16) * 5, h * .82 - bh - 7 - j * 8 - (f / 16) * 6, 4 + j); } ground(g, w, h, '#8a7258', '#4a3c30'); for (let x = -16; x < w; x += 16) fill(g, '#e8b84a', x + f, h * .92, 8, 4); },
      hero: g => { // a conveyor feeding message crates through, under a high-voltage sign
        P(g, box(2.7, .28, .9), COL.dark, 0, .55, 0); for (const x of [-1.1, -.4, .4, 1.1]) { flat(P(g, cyl(.2, .2, 1.0, 10), STONE, x, .55, 0, 0)); P(g, box(.14, .45, .14), COL.deep, x, .22, .25, 0); }
        for (const [x, col] of [[-.9, COL.cream], [0, GOLD], [.9, COL.cream]]) { P(g, box(.55, .42, .55), col, x, .9, 0); for (const s of [-1, 1]) tilt(B(g, box(.34, .045, .02), COL.ink, x + s * .13, 1.0, .29), s * .55); }
        const s = grp(g, 0, 2.05, -.2); tilt(P(s, box(.95, .95, .12), GOLD, 0, 0, 0), Math.PI / 4); for (const [x, y] of [[.07, .2], [-.07, -.2]]) tilt(B(s, box(.17, .46, .04), COL.ink, x, y, .09), -.45); B(s, box(.4, .12, .05), COL.ink, 0, 0, .1); P(g, cyl(.05, .05, .8, 5), COL.deep, 0, 1.3, -.3, 0);
      },
      island: g => {
        P(g, box(6.6, .4, 3.8), 0x8a7258, 0, 0, 0, 0); P(g, box(5.4, .5, 3), 0x6a5640, 0, -.45, 0, 0); for (const x of [-1.8, 0, 1.8]) { const gear = flat(P(g, cyl(.6, .6, .3, 10), STONE, x, -.95, 1.3, 0)); gear.name = 'gear'; }
        for (const z of [1.35, -1.35]) { P(g, box(6.2, .1, .42), COL.dark, 0, .26, z, 0); for (let x = -3; x <= 3; x += .4) B(g, box(.08, .02, .34), GOLD, x, .32, z); }
        for (const [x, z] of [[-2.7, -.3], [2.7, -.2]]) { P(g, box(.9, .9, .9), ORANGE, x, .65, z); P(g, cyl(.16, .2, 1.0, 8), COL.deep, x + .2, 1.5, z, 0); P(g, cyl(.19, .19, .12, 8), RED, x + .2, 2.0, z, 0); }
        for (const x of [-1.9, 1.9]) { P(g, cyl(.04, .12, 1.9, 4), COL.dark, x, 1.15, -.5, 0); P(g, box(.8, .07, .07), COL.dark, x, 2.05, -.5, 0); }
        B(g, box(3.8, .02, .02), COL.ink, 0, 2.08, -.5);
        const crates = [1.35, -1.35].flatMap(z => [0, 1, 2, 3].map(i => ({ m: P(g, box(.3, .26, .3), i % 2 ? COL.cream : GOLD, 0, .48, z), i, z })));
        const smoke = [-2.5, 2.9].flatMap(x => [0, 1, 2].map(i => ({ m: P(g, ico(.18), WHITE, x, 0, -.3, 0), i })));
        const gears = g.children.filter(o => o.name === 'gear');
        return t => { for (const q of crates) q.m.position.x = (((t / TAU + q.i / 4) % 1) * 5.8 - 2.9) * Math.sign(q.z); for (const q of smoke) { const u = (t / TAU + q.i / 3) % 1; q.m.position.y = 2.1 + u * 1.2; q.m.scale.setScalar(.5 + u); } gears.forEach((o, i) => o.rotation.y = t * (i % 2 ? -1 : 1)); };
      },
    },

    /* ProfCheck: report cards at a school of magic */
    profcheck: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#1a1f45', '#5a4a7a'); disc(g, '#f4f1dc', w * .84, h * .24, 8); twinkle(g, w, h, k, '#ffe9a8'); for (const [x, bw, bh] of [[0, 20, 40], [22, 12, 56], [96, 14, 62], [112, 16, 42]]) { fill(g, '#141229', x, h * .82 - bh, bw, bh); poly(g, '#141229', [[x, h * .82 - bh], [x + bw / 2, h * .82 - bh - 16], [x + bw, h * .82 - bh]]); fill(g, '#ffd36a', x + bw / 2 - 1.5, h * .82 - bh + 10, 3, 5); } ground(g, w, h, '#3b3357', '#231f3a'); },
      hero: g => { // a professor's chalkboard graded in stars, wizard hat on the corner
        P(g, box(2.4, 1.6, .14), WOOD, 0, 1.25, 0); P(g, box(2.15, 1.35, .06), 0x2f5a44, 0, 1.25, .09);
        for (let i = 0; i < 5; i++) { const s = grp(g, -.8 + i * .4, 1.55, .15); for (const r of [0, 1.256, 2.513, 3.77, 5.027]) { const ray = grp(s); ray.rotation.z = r; B(ray, cone(.06, .18, 3), i < 4 ? GOLD : STONE, 0, .09, 0); } B(s, ico(.075), i < 4 ? GOLD : STONE, 0, 0, 0); }
        for (const [i, v] of [.35, .55, .75, .5].entries()) B(g, box(.26, v, .03), [COL.pink, COL.mint, GOLD, COL.matcha][i], -.6 + i * .4, .68 + v / 2, .14);
        for (const x of [-.9, .9]) P(g, box(.14, .5, .14), BARK, x, .25, 0, 0);
        const hat = grp(g, .95, 2.15, .1); tilt(hat, -.3); P(hat, cyl(.55, .55, .06, 10), 0x5a3f8a, 0, 0, 0); P(hat, cone(.33, .85, 8), 0x5a3f8a, 0, .43, 0); B(hat, box(.55, .09, .5), GOLD, 0, .1, 0);
      },
      island: g => {
        slab(g, 2.3, .4, 0, 0x6d6488, 8); rock(g, 0x4a4264, 2.2, 1.6, 7);
        for (const [x, z, h] of [[-2.9, -.7, 1.7], [-2.1, -1.4, 1.2], [2.2, -1.3, 2.1], [3, -.4, 1.3]]) { P(g, cyl(.34, .4, h, 8), STONE, x, .2 + h / 2, z); P(g, cone(.5, .75, 8), 0x3d4f8a, x, .55 + h, z); B(g, box(.14, .22, .04), 0xffd36a, x, h * .75, z + .38); }
        for (const x of [-2.2, -1.5, 1.5, 2.2]) { P(g, box(.5, .14, .36), [RED, BLUE, LEAF, GOLD][Math.round(x + 2.2) % 4], x, .27, 1.3); P(g, box(.44, .14, .32), COL.cream, x + .05, .41, 1.3); }
        const candles = Array.from({ length: 7 }, (_, i) => { const q = grp(g, -2.7 + i * .9, 0, -.6 + (i % 2) * .5); P(q, cyl(.05, .05, .32, 5), COL.cream, 0, 0, 0, 0); B(q, ico(.07), ORANGE, 0, .24, 0); return q; });
        const owl = orbit(g, 2, o => { P(o, ico(.19, 1), COL.tan, 0, 0, 0); for (const x of [-1, 1]) { P(o, box(.34, .03, .18), BARK, x * .27, .03, 0, 0); B(o, ico(.05), GOLD, x * .07, .05, .17); } }, 2.6);
        return all(owl, t => candles.forEach((q, i) => q.position.y = 2.5 + (i % 3) * .22 + Math.sin(2 * t + i) * .1));
      },
    },

    /* Memento: a noir evidence board for finding lost things */
    face: {
      scene: (g, w, h, c, f, k) => { fill(g, '#b5875a', 0, 0, w, h); for (let j = 0; j < 120; j++) fill(g, j % 2 ? '#a5764a' : '#c49a6c', (j * 37) % w, (j * 53) % h, 2, 2); const pins = [[18, 44], [108, 36], [24, 74], [104, 72]]; line(g, '#d9534a', 1.4, [pins[0], pins[1], pins[2], pins[3]]); pins.forEach(([x, y], i) => { g.save(); g.translate(x, y); g.rotate((i - 1.5) * .12); fill(g, '#f4f4ec', -12, -8, 24, 26); fill(g, ['#5d8f9c', '#6f9a5c', '#a8324a', '#355241'][i], -10, -6, 20, 17); g.restore(); disc(g, '#d9534a', x, y - 6, 2.5); }); ground(g, w, h, '#6a4a30', '#4a3220'); },
      hero: g => { // lost keys under a magnifying glass, boxed by the detector
        const lens = grp(g, -.15, 1.55, .25); P(lens, torus(.85, .13, 20), COL.dark, 0, 0, 0); const glass = B(lens, cyl(.8, .8, .03, 24), 0xbfe4ee, 0, 0, -.2); flat(glass); tilt(P(lens, box(.24, 1.1, .2), WOOD, .92, -.95, 0), .75);
        const keys = grp(lens, -.1, 0, .05); P(keys, torus(.2, .07, 12), GOLD, -.22, .12, 0); tilt(P(keys, box(.62, .11, .09), GOLD, .18, -.06, 0), -.45); for (const x of [.28, .42]) tilt(P(keys, box(.09, .18, .08), GOLD, x, -.22, 0), -.45);
        for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { B(g, box(.42, .08, .06), GREEN, -.15 + sx * .99, 1.55 + sy * 1.2, .35); B(g, box(.08, .42, .06), GREEN, -.15 + sx * 1.2, 1.55 + sy * 1.03, .35); }
      },
      island: g => {
        P(g, box(6.4, .4, 3.8), 0xb5875a, 0, 0, 0, 0); P(g, box(6.6, .16, 4), BARK, 0, -.24, 0, 0); for (const x of [-2.8, 2.8]) for (const z of [-1.5, 1.5]) P(g, box(.3, 1.2, .3), BARK, x, -.9, z, 0); P(g, box(3, .7, 1.8), 0x6a4a30, 0, -.66, 0, 0); B(g, box(.5, .1, .05), GOLD, 0, -.62, .93);
        const shots = [[-2.7, .9, -.9], [-1.9, 1.5, -1.5], [1.9, 1.5, -1.5], [2.7, .9, -.9], [-2.4, .25, 1.1], [2.3, .25, 1.2]];
        shots.forEach(([x, y, z], i) => { const q = grp(g, x, y + .2, z); if (i > 3) q.rotation.x = -Math.PI / 2; tilt(q, (i % 3 - 1) * .15); P(q, box(.75, .85, .04), WHITE, 0, 0, 0, 0); B(q, box(.6, .55, .02), [0x5d8f9c, LEAF, 0xa8324a, 0x355241, BLUE, ORANGE][i], 0, .08, .03); if (i < 4) { P(g, cyl(.03, .03, y, 4), BARK, x, y / 2 + .1, z - .05, 0); P(q, ico(.07), RED, 0, .42, .05, 0); } });
        for (let i = 0; i < 3; i++) { const [ax, ay, az] = shots[i], [bx, by, bz] = shots[i + 1], d = new THREE.Vector3(bx - ax, by - ay, bz - az), s = B(g, box(d.length(), .03, .03), RED, (ax + bx) / 2, (ay + by) / 2 + .62, (az + bz) / 2 + .06); s.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), d.normalize()); }
        const lamp = grp(g, 3, .2, .1); P(lamp, cyl(.04, .04, 1.7, 5), COL.dark, 0, .85, 0, 0); P(lamp, cone(.34, .3, 8), 0x2f5a44, -.2, 1.8, 0); const bulb = B(lamp, ico(.11), 0xfff0b0, -.2, 1.62, 0);
        const prints = Array.from({ length: 6 }, (_, i) => B(g, box(.14, .02, .2), COL.ink, -1.6 + i * .34, .22, 1.5 - (i % 2) * .22));
        return t => { bulb.scale.setScalar(.8 + .35 * Math.abs(Math.sin(2 * t))); prints.forEach((p, i) => p.visible = i <= Math.floor((t / TAU % 1 + 1) % 1 * 8)); };
      },
    },

    /* The Successor: a quiet space-age AI with one red eye */
    successor: {
      scene: (g, w, h, c, f, k) => { fill(g, '#05070c', 0, 0, w, h); for (let j = 0; j < 40; j++) fill(g, '#dfe6f0', (j * 47) % w, (j * 29) % h, 1, 1); disc(g, '#e07a3a', w * .5, h + 34, 70); disc(g, '#05070c', w * .5, h + 42, 70); for (let r = 4; r > 0; r--) disc(g, `rgba(255,60,40,${.07 + .02 * Math.sin(k)})`, w * .5, h * .54, 12 * r); ground(g, w, h, '#1b1f2a', '#0b0d12'); },
      hero: g => { // the monolith with its red eye, leaning over the developer's laptop
        P(g, box(1.25, 2.7, .45), 0x171a22, -.25, 1.35, -.3); B(g, box(.9, .02, .02), STONE, -.25, 2.45, -.06);
        B(g, torus(.34, .07, 18), WHITE, -.25, 1.85, -.05); B(g, ico(.27, 1), RED, -.25, 1.85, -.09); B(g, ico(.09, 1), GOLD, -.25, 1.85, .16);
        for (let i = 0; i < 6; i++) B(g, box(.75, .045, .02), STONE, -.25, 1.05 - i * .11, -.06);
        P(g, box(1.0, .07, .65), STONE, .7, .2, .6, 0); const scr = grp(g, .7, .55, .3); scr.rotation.x = -.18; P(scr, box(1.0, .68, .06), STONE, 0, 0, 0, 0); B(scr, box(.88, .57, .02), 0x0b120e, 0, 0, .05); for (let i = 0; i < 4; i++) B(scr, box(.5 - i * .06, .04, .01), i === 3 ? RED : GREEN, -.14, .18 - i * .12, .07);
      },
      island: g => {
        slab(g, 2.3, .34, .02, 0x1b1f2a, 40); for (const r of [1.5, 2.25]) ring(g, r, .03, .22, WHITE); slab(g, 1.8, .4, -.4, 0x2b303d, 40); slab(g, 1.2, .5, -.85, 0x1b1f2a, 40, .5);
        const rot = grp(g); const rr = flat(P(rot, torus(2.35, .11, 40), WHITE, 0, -.55, 0, 0)); rr.scale.x = 1.5;
        for (let i = 0; i < 6; i++) { const x = (i < 3 ? -1 : 1) * (1.9 + (i % 3) * .5), z = -1.4 + (i % 3) * .65; P(g, box(.36, 1.1, .36), 0x2b303d, x, .75, z); for (let j = 0; j < 4; j++) B(g, box(.24, .05, .02), (i + j) % 3 ? RED : STONE, x, .45 + j * .22, z + .19); }
        const planet = grp(g, 2.7, 2.6, -1.5); P(planet, ico(.45, 2), ORANGE, 0, 0, 0); flat(P(planet, torus(.7, .04), COL.cream, 0, 0, 0, 0)).rotation.x = 1.8;
        const pods = orbit(g, 3, o => { P(o, ico(.19, 1), WHITE, 0, 0, 0); B(o, ico(.07), COL.ink, 0, 0, .17); }, 1.7);
        return all(pods, t => { rot.rotation.x = Math.sin(t) * .04; });
      },
    },

    /* Teraton: a post-apocalypse vault terminal */
    teraton: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#8a7a30', '#d9b25a'); disc(g, '#f4e3a0', w * .2, h * .34, 12); for (const [x, bw, bh] of [[0, 14, 34], [18, 10, 20], [96, 12, 46], [110, 18, 28]]) poly(g, '#5a4a28', [[x, h * .82], [x, h * .82 - bh], [x + bw * .4, h * .82 - bh - 6], [x + bw * .6, h * .82 - bh + 4], [x + bw, h * .82 - bh - 2], [x + bw, h * .82]]); ground(g, w, h, '#8a6a43', '#5a4630'); for (let y = 0; y < h; y += 3) fill(g, 'rgba(0,0,0,.1)', 0, y, w, 1); },
      hero: g => { // a chunky green-screen terminal showing a human it can't classify
        P(g, box(2.2, 1.85, 1.3), COL.tan, 0, 1.45, 0); P(g, box(2.4, .35, 1.5), 0xb3a27a, 0, .38, .05); P(g, box(1.8, .1, .5), COL.cream, 0, .2, 1.0, 0); B(g, box(1.55, .03, .28), COL.dark, 0, .26, 1.0);
        B(g, box(1.85, 1.45, .06), 0x08200f, 0, 1.5, .66);
        flat(B(g, torus(.17, .035, 12), GREEN, -.4, 1.95, .72)).rotation.x = 0; B(g, box(.06, .55, .03), GREEN, -.4, 1.5, .72); B(g, box(.6, .06, .03), GREEN, -.4, 1.62, .72); for (const s of [-1, 1]) tilt(B(g, box(.06, .42, .03), GREEN, -.4 + s * .12, 1.08, .72), s * .5);
        const q = [[.3, 1.92], [.45, 2.02], [.6, 1.92], [.6, 1.76], [.45, 1.64], [.45, 1.48], [.45, 1.26]]; for (const [x, y] of q) B(g, box(.13, .13, .03), GREEN, x, y, .72);
        for (const x of [-.95, .95]) P(g, cyl(.08, .08, .12, 8), RED, x, .62, .78, 0);
      },
      island: g => {
        slab(g, 2.25, .4, 0, 0xb08a55, 7); [[2.05, 0x8a6a43], [2.2, 0x6e5234], [1.7, 0x5a4630], [1.0, 0x4a3a28]].forEach(([r, col], i) => slab(g, r, .34, -.37 - i * .34, col, 7, r * .85));
        const door = grp(g, -2.6, 1.15, -1.0); flat(P(door, cyl(.95, .95, .22, 16), STONE, 0, 0, 0)); flat(P(door, cyl(.55, .55, .28, 8), 0x5f6f66, 0, 0, 0)); const teeth = grp(door); for (let i = 0; i < 8; i++) P(teeth, box(.22, .22, .26), STONE, Math.cos(i * TAU / 8) * 1.0, Math.sin(i * TAU / 8) * 1.0, 0, 0);
        for (const [x, z] of [[2.3, -1.1], [2.9, -.5], [2.3, .9]]) { P(g, cyl(.3, .3, .75, 10), 0xc9a92e, x, .58, z); for (const y of [.4, .78]) P(g, cyl(.32, .32, .06, 10), COL.ink, x, y, z, 0); B(g, ico(.1), COL.ink, x, .6, z + .3); }
        for (const [x, z] of [[-2.3, 1.1], [1.5, -1.6], [-1.2, -1.7]]) { P(g, box(.1, 1.0, .1), BARK, x, .7, z, 0); tilt(P(g, box(.5, .07, .07), BARK, x + .2, .95, z, 0), .6); tilt(P(g, box(.4, .07, .07), BARK, x - .16, .75, z, 0), -.7); }
        const glow = [0, 1, 2, 3, 4].map(i => B(g, ico(.06), GREEN, 0, 0, 0));
        return t => { teeth.rotation.z = t; glow.forEach((m, i) => m.position.set(-2.6 + i * 1.3, 1.6 + Math.sin(2 * t + i) * .5 + (i % 2) * .5, .4 - i % 3 * .5)); };
      },
    },

    /* Gym&I: an arcade boxing ring */
    gym: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#0d1030', '#3a2a6a'); for (let j = 0; j < 36; j++) disc(g, ['#e07a3a', '#e6afc2', '#9fd1c7'][j % 3], (j * 19) % w, 44 + (j * 7) % 26 + ((j + (f >> 1)) % 2) * 2, 2.6); for (const x of [16, w - 16]) poly(g, 'rgba(255,250,220,.22)', [[x - 3, 0], [x + 3, 0], [w / 2 + 14, h * .82], [w / 2 - 14, h * .82]]); ground(g, w, h, '#4f8fd6', '#d9534a'); for (const y of [58, 68]) fill(g, '#f4f4ec', 0, y, w, 1.5); },
      hero: g => { // a loaded barbell and a Pi camera counting reps
        const d = grp(g, 0, .75, .2); flat(P(d, cyl(.07, .07, 2.7, 8), STONE, 0, 0, 0, 0)).rotation.set(0, 0, Math.PI / 2); for (const s of [-1, 1]) for (const [x, r, col] of [[.85, .7, RED], [1.07, .55, BLUE], [1.24, .38, GOLD]]) tilt(P(d, cyl(r, r, .18, 12), col, s * x, 0, 0), Math.PI / 2);
        P(g, cyl(.05, .07, 1.7, 6), COL.dark, 0, .85, -.4, 0); P(g, box(.85, .55, .25), 0x2f7a4a, 0, 1.95, -.4); flat(P(g, cyl(.2, .2, .2, 12), COL.dark, -.14, 1.95, -.2, 0)); B(g, ico(.1, 1), BLUE, -.14, 1.95, -.08); B(g, ico(.06), RED, .28, 2.1, -.26);
      },
      island: g => {
        P(g, box(6.2, .4, 3.8), BLUE, 0, 0, 0, 0); P(g, box(6.4, .36, 4), RED, 0, -.37, 0, 0); P(g, box(5.6, .6, 3.2), COL.deep, 0, -.85, 0, 0); for (let x = -2.4; x <= 2.4; x += .8) B(g, box(.3, .14, .02), x % 1.6 ? GOLD : WHITE, x, -.37, 2.02);
        for (const [x, z, col] of [[-2.95, -1.75, RED], [2.95, -1.75, BLUE], [-2.95, 1.75, BLUE], [2.95, 1.75, RED]]) { P(g, cyl(.11, .11, 1.4, 8), COL.cream, x, .9, z, 0); P(g, ico(.2, 1), col, x, 1.65, z); }
        for (const y of [.65, 1.0, 1.35]) { P(g, box(5.9, .05, .05), WHITE, 0, y, -1.75, 0); for (const x of [-2.95, 2.95]) P(g, box(.05, .05, 3.5), y > 1.1 ? RED : WHITE, x, y, 0, 0); }
        const bag = grp(g, -2.1, 2.5, -.6); P(bag, cyl(.02, .02, .8, 4), COL.dark, 0, -.4, 0, 0); P(bag, cyl(.3, .3, 1.0, 10), RED, 0, -1.2, 0);
        P(g, cyl(.3, .34, .34, 10), STONE, 2.2, .4, -.7); const bell = P(g, ico(.3, 1), GOLD, 2.2, .75, -.7);
        for (const [x, col] of [[-1.9, RED], [2.0, BLUE]]) { P(g, ico(.3, 1), col, x, .5, 1.15); P(g, box(.3, .22, .26), WHITE, x, .3, 1.45); }
        return t => { bag.rotation.z = Math.sin(2 * t) * .25; bell.rotation.z = Math.sin(8 * t) * .08; };
      },
    },

    /* PocketPaws: a creature-collecting adventure */
    paws: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#6fc3f0', '#e9f5db'); disc(g, '#8fc46a', 20, 90, 34); disc(g, '#7ab356', 108, 92, 38); for (let x = 0; x < w; x += 9) { const s = Math.sin(k + x) * 1.5; poly(g, '#3f8f4a', [[x, h * .84], [x + 3 + s, h * .68], [x + 5, h * .8], [x + 8 + s, h * .7], [x + 10, h * .84]]); } ground(g, w, h, '#5fa84f', '#d9c28a'); twinkle(g, w, h, k, '#fff', 4); },
      hero: g => { // an original pet critter beside a paw-stamped capture capsule
        const pet = grp(g, -.35, 0, 0), FUR = 0xb48ad6, PATCH = 0x6a4a8a; P(pet, ico(.75, 1), FUR, 0, .75, 0).scale.set(1, .9, .9); P(pet, ico(.74, 1), FUR, 0, 1.75, .1);
        for (const s of [-1, 1]) { tilt(P(pet, ico(.3, 1), PATCH, s * .76, 1.68, .15), s * .35).scale.set(.65, 1.5, .55); B(pet, ico(.14, 1), COL.ink, s * .27, 1.85, .8); B(pet, ico(.05), WHITE, s * .23, 1.91, .93); P(pet, ico(.22, 1), COL.cream, s * .42, .2, .52); }
        P(pet, ico(.34, 1), COL.cream, 0, 1.55, .66).scale.set(1, .72, .7); B(pet, ico(.09, 1), COL.ink, 0, 1.66, .93); B(pet, box(.1, .17, .03), COL.pink, 0, 1.38, .9); P(pet, torus(.5, .07, 18), 0x6ac8b8, 0, 1.18, .1).rotation.x = Math.PI / 2; B(pet, ico(.11), GOLD, 0, 1.05, .66);
        P(pet, ico(.4, 1), COL.cream, 0, .7, .45).scale.z = .6; tilt(P(pet, cone(.2, .8, 6), PATCH, -.85, 1.15, -.2), .9);
        const orb = grp(g, 1.05, .46, .45); P(orb, ico(.46, 2), 0x6ac8b8, 0, 0, 0); P(orb, torus(.45, .06, 20), WHITE, 0, 0, 0).rotation.x = 1.25; B(orb, ico(.13, 1), COL.pink, 0, -.02, .46); for (const x of [-.14, 0, .14]) B(orb, ico(.055), COL.pink, x, .17 - Math.abs(x) * .3, .45);
      },
      island: g => {
        for (const [x, z, r] of [[0, 0, 2.05], [-2.3, .5, 1.15], [2.3, -.4, 1.2]]) { slab(g, r, .34, .03, 0x6fbf55, 6, r, x, z, 1); slab(g, r, .9, -.59, 0xb5875a, 6, r * .35, x, z, 1); }
        for (let i = 0; i < 9; i++) P(g, box(.42, .02, .3), 0xd9c28a, -.1 + Math.sin(i * .7) * .3, .22, .3 + i * .2, 0);
        const grass = []; for (const [x, z] of [[-2.9, .9], [-2.4, .1], [-1.9, 1.0], [2.0, .5], [2.6, -.9], [1.8, -1.2], [-1.5, -1.3]]) { const q = grp(g, x, .2, z); for (const dx of [-.16, 0, .16]) tilt(P(q, cone(.09, .42 - Math.abs(dx), 4), 0x2f8a45, dx, .2, 0, 0), -dx * 1.6); grass.push(q); }
        const heal = grp(g, 2.7, .2, -.5); P(heal, box(.95, .7, .7), WHITE, 0, .35, 0); P(heal, cone(.8, .55, 4), RED, 0, .96, 0).rotation.y = Math.PI / 4; B(heal, box(.08, .26, .02), RED, 0, .45, .37); B(heal, box(.26, .08, .02), RED, 0, .45, .37);
        for (const [x, z, k] of [[-3.1, -.2, 1.1], [-2.4, -.7, .8]]) tree(g, x, z, k, 0x3f8f4a);
        const orbs = [-.9, .5, 1.3].map((x, i) => { const q = grp(g, x * 1.6, .38, 1.35); P(q, ico(.18, 1), [0x6ac8b8, COL.pink, GOLD][i], 0, 0, 0); P(q, torus(.18, .025, 12), WHITE, 0, 0, 0).rotation.x = 1.3; return q; });
        const fly = orbit(g, 3, (o, i) => { P(o, ico(.16, 1), [0x9fd1c7, COL.pink, WHITE][i], 0, 0, 0); for (const x of [-1, 1]) tilt(P(o, box(.24, .03, .14), WHITE, x * .2, .06, 0, 0), x * .4); B(o, ico(.035), COL.ink, 0, .03, .15); }, 2.0);
        return all(fly, t => { grass.forEach((q, i) => q.rotation.z = Math.sin(2 * t + i) * .14); orbs.forEach((q, i) => q.rotation.z = Math.max(0, Math.sin(t + i * 2)) * Math.sin(10 * t) * .35); });
      },
    },

    /* SeKeyity: a locked dungeon keep */
    shield: {
      scene: (g, w, h, c, f, k) => { fill(g, '#3a4048', 0, 0, w, h); for (let y = 0, r = 0; y < h; y += 13, r++) { line(g, '#262a30', 1.5, [[0, y], [w, y]]); for (let x = (r % 2) * 12; x < w; x += 24) line(g, '#262a30', 1.5, [[x, y], [x, y + 13]]); } for (const x of [14, w - 14]) { for (let r = 3; r > 0; r--) disc(g, 'rgba(255,160,60,.16)', x, 52, 7 * r + Math.sin(3 * k + x) * 2); fill(g, '#6a3920', x - 2, 55, 4, 14); poly(g, '#ffb13a', [[x - 4, 55], [x, 42 + 3 * Math.sin(3 * k + x)], [x + 4, 55]]); } ground(g, w, h, '#5a6068', '#33383f'); },
      hero: g => { // a knight's shield with a keyhole, the matching key beside it
        const s = new THREE.Shape([[0, 1.3], [1.05, 1.05], [1.05, .15], [.6, -.65], [0, -1.15], [-.6, -.65], [-1.05, .15], [-1.05, 1.05]].map(([x, y]) => new THREE.Vector2(x, y)));
        const geo = new THREE.ExtrudeGeometry(s, { depth: .22, bevelEnabled: false }); geo.translate(0, 0, -.11);
        P(g, geo, GOLD, -.3, 1.35, 0); P(g, geo.clone(), 0x2f5fa8, -.3, 1.37, .08).scale.set(.82, .82, 1);
        B(g, cyl(.24, .24, .06, 12), COL.ink, -.3, 1.62, .25).rotation.x = Math.PI / 2; B(g, cone(.2, .55, 4), COL.ink, -.3, 1.25, .25);
        const key = grp(g, 1.15, 1.1, .45); tilt(key, -.35); P(key, torus(.28, .09, 14), GOLD, 0, .62, 0); P(key, box(.14, 1.2, .12), GOLD, 0, -.22, 0); for (const y of [-.72, -.45]) P(key, box(.28, .13, .11), GOLD, .18, y, 0);
      },
      island: g => {
        slab(g, 2.25, .4, 0, 0x6f7a74, 8); slab(g, 2.25, .9, -.65, STONE, 8, 1.9); slab(g, 1.9, .5, -1.35, 0x5f6f66, 8, .9);
        for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; if (Math.sin(a) < .75) P(g, box(.42, .5, .3), i % 2 ? STONE : 0x7d877f, Math.cos(a) * 3.2, .45, Math.sin(a) * 2.05, 0).rotation.y = -a; }
        const flames = []; for (const x of [-2.6, 2.6]) { P(g, cyl(.38, .44, 1.6, 8), STONE, x, 1.0, -1.2); for (let i = 0; i < 6; i++) P(g, box(.16, .2, .16), STONE, x + Math.cos(i) * .34, 1.9, -1.2 + Math.sin(i) * .34, 0); flames.push(B(g, cone(.2, .5, 5), ORANGE, x, 2.15, -1.2)); }
        const chest = grp(g, 2.1, .2, .9); chest.rotation.y = -.5; P(chest, box(.8, .45, .5), WOOD, 0, .23, 0); const lid = grp(chest, 0, .46, -.25); P(lid, box(.82, .2, .52), BARK, 0, .1, .25); P(chest, box(.14, .2, .04), GOLD, 0, .38, .27); B(chest, box(.6, .05, .3), GOLD, 0, .47, 0);
        for (const x of [-2.3, -1.8]) { P(g, ico(.24, 1), 0x9a6a4a, x, .42, 1.0); P(g, cyl(.11, .13, .14, 8), 0x9a6a4a, x, .68, 1.0); }
        const gems = orbit(g, 3, (o, i) => P(o, ico(.19), [0x4fd67a, RED, BLUE][i], 0, 0, 0).scale.y = 1.6, 2.2);
        return all(gems, t => { flames.forEach((m, i) => m.scale.setScalar(.8 + .3 * Math.abs(Math.sin(5 * t + i * 2)))); lid.rotation.x = -Math.max(0, Math.sin(t)) * 1.1; });
      },
    },

    /* Emotion detector: inside the code rain */
    emotion: {
      scene: (g, w, h, c, f, k) => { fill(g, '#020a04', 0, 0, w, h); for (let x = 3, i = 0; x < w; x += 8, i++) { const head = ((f / 16) + (i * .37) % 1) % 1 * (h + 40) - 10; for (let j = 0; j < 9; j++) { const y = head - j * 7; g.fillStyle = j ? `rgba(61,255,122,${.85 - j * .09})` : '#e9ffe9'; fill(g, g.fillStyle, x, y, 4, 2); fill(g, g.fillStyle, x + (j + i) % 3, y + 3, 2, 2); } } },
      hero: g => { // a wireframe face in green, boxed and labelled, with the two pills
        const head = new THREE.IcosahedronGeometry(1.0, 1); P(g, head, 0x0a3018, 0, 1.55, 0).scale.set(.95, 1.12, .9);
        const wire = new THREE.LineSegments(new THREE.EdgesGeometry(head), new THREE.LineBasicMaterial({ color: GREEN })); wire.position.set(0, 1.55, 0); wire.scale.set(.97, 1.14, .92); g.add(wire);
        for (const x of [-.34, .34]) B(g, box(.34, .16, .08), WHITE, x, 1.75, .9); for (const [x, y] of [[-.42, 1.14], [-.22, 1.02], [0, .98], [.22, 1.02], [.42, 1.14]]) B(g, box(.2, .1, .08), WHITE, x, y, .9);
        for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { B(g, box(.44, .08, .08), GREEN, sx * 1.03, 1.55 + sy * 1.3, .7); B(g, box(.08, .44, .08), GREEN, sx * 1.25, 1.55 + sy * 1.12, .7); }
        for (const [x, col] of [[-1.3, RED], [1.3, BLUE]]) { const pill = grp(g, x, .3, .7); tilt(pill, x * .6); P(pill, cyl(.18, .18, .34, 10), col, 0, 0, 0); for (const y of [-.17, .17]) P(pill, ico(.18, 1), col, 0, y, 0, 0); }
      },
      island: g => {
        const cells = []; for (let i = -4; i <= 4; i++) for (let j = -2; j <= 2; j++) { if (Math.abs(i) === 4 && Math.abs(j) === 2) continue; const d = .5 + ((i * 7 + j * 13 + 80) % 9) * .17; P(g, box(.72, .36, .72), (i + j) % 2 ? 0x0c2415 : 0x103018, i * .75, .02, j * .75, 0); P(g, box(.6, d, .6), 0x07160c, i * .75, -.16 - d / 2, j * .75, 0); B(g, box(.5, .02, .04), GREEN, i * .75, .21, j * .75 + .3); cells.push([i, j, d]); }
        const rain = []; for (let i = 0; i < 22; i++) { const x = -3.2 + (i * 1.37) % 6.4, z = i % 3 ? -1.6 : 1.3 * (i % 2 ? 1 : -1.2); if (Math.abs(x) < 1.7 && z > -1) continue; const q = grp(g, x, 0, z); for (let j = 0; j < 6; j++) B(q, box(.11, .14, .02), j ? (j < 3 ? GREEN : 0x1c8a44) : WHITE, 0, j * .2, 0); rain.push({ q, i }); }
        for (const x of [-2.5, 2.5]) { P(g, box(.9, .75, .7), COL.dark, x, .58, -.3); B(g, box(.72, .55, .02), 0x08200f, x, .6, .06); for (let j = 0; j < 3; j++) B(g, box(.5 - j * .1, .05, .01), GREEN, x - .08, .74 - j * .14, .08); }
        return t => { for (const { q, i } of rain) q.position.y = 3 - ((t / TAU + i * .137) % 1) * 2.8; };
      },
    },

    /* Spotify Sifter: a rhythm-game highway sorting songs into playlists */
    vinyl: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#12061f', '#3a1a55'); poly(g, '#0b0b14', [[w * .38, 30], [w * .62, 30], [w, h], [0, h]]); const cols = ['#4fd67a', '#d9534a', '#e8b84a']; for (let i = 0; i < 3; i++) { const tx = w * (.42 + i * .08), bx = w * (.18 + i * .32); line(g, cols[i], 1.5, [[tx, 30], [bx, h]]); const u = (f / 16 + i * .33) % 1, v = u * u; disc(g, cols[i], tx + (bx - tx) * v, 30 + (h - 30) * v, 2 + v * 7); disc(g, '#fff', tx + (bx - tx) * v, 30 + (h - 30) * v, 1 + v * 2.5); } twinkle(g, w, 40, k, '#e6afc2', 5); },
      hero: g => { // a record dropping into one of three playlist crates
        for (const [x, col] of [[-.95, 0x4fd67a], [0, RED], [.95, GOLD]]) { P(g, box(.85, .7, .75), col, x, .35, .25); B(g, box(.6, .14, .02), COL.ink, x, .45, .64); for (let j = 0; j < 3; j++) P(g, box(.7, .2, .05), [COL.cream, COL.pink, COL.mint][j], x, .76, .05 + j * .18, 0); }
        const rec = grp(g, 0, 1.75, 0); tilt(rec, -.18); flat(P(rec, cyl(.95, .95, .09, 28), 0x17171f, 0, 0, 0)); for (const r of [.75, .55]) B(rec, torus(r, .015, 28), STONE, 0, 0, .07); flat(P(rec, cyl(.33, .33, .14, 16), 0x4fd67a, 0, 0, .02, 0)); B(rec, ico(.07), WHITE, 0, 0, .14);
        P(g, ico(.19, 1), WHITE, 1.25, 1.85, .2); P(g, box(.07, .7, .07), WHITE, 1.41, 2.2, .2, 0); tilt(P(g, box(.34, .12, .07), WHITE, 1.55, 2.48, .2, 0), -.4);
      },
      island: g => {
        P(g, box(6.4, .4, 3.8), 0x17131f, 0, 0, 0, 0); P(g, box(5.6, .5, 3), 0x3a1a55, 0, -.45, 0, 0); P(g, box(4.2, .5, 2.2), 0x241036, 0, -.95, 0, 0);
        const lanes = [-2.7, -2.05, 2.05, 2.7], cols = [0x4fd67a, RED, GOLD, BLUE];
        lanes.forEach((x, i) => { B(g, box(.05, .02, 3.6), cols[i], x, .22, 0); P(g, cyl(.26, .26, .1, 12), cols[i], x, .26, 1.45); B(g, cyl(.13, .13, .02, 10), COL.ink, x, .32, 1.45); });
        const notes = lanes.flatMap((x, i) => [0, 1].map(j => ({ m: P(g, cyl(.2, .2, .14, 12), cols[i], x, .32, 0), u: j / 2 + i * .17 })));
        for (const x of [-1.6, 1.6]) for (let j = 0; j < 3; j++) { P(g, box(.75, .45, .4), COL.dark, x, .43 + j * .47, -1.65); flat(B(g, torus(.14, .04, 10), STONE, x, .43 + j * .47, -1.43)).rotation.x = 0; }
        const eq = Array.from({ length: 7 }, (_, i) => B(g, box(.22, 1, .1), cols[i % 4], -.9 + i * .3, .7, -1.8));
        const beams = [-3, 3].map(x => { const q = grp(g, x, .2, -1.7); B(q, cone(.3, 2.4, 6), 0x7a4ab0, 0, 1.2, 0).material.transparent = true; q.children[0].material.opacity = .45; return q; });
        return t => { for (const n of notes) n.m.position.z = -1.7 + ((t / TAU + n.u) % 1) * 3.15; eq.forEach((m, i) => { m.scale.y = .3 + Math.abs(Math.sin(3 * t + i * 1.3)); m.position.y = .2 + m.scale.y / 2; }); beams.forEach((q, i) => q.rotation.z = Math.sin(t + i * 3) * .3); };
      },
    },

    /* Battleship: a cel-shaded sea with a peg-board grid */
    ship: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#57bdf0', '#d8f3ff'); for (const [x, y] of [[26, 30], [96, 42]]) for (const [dx, r] of [[0, 9], [10, 7], [-10, 6]]) disc(g, '#fff', x + dx + Math.sin(k) * 2, y, r); for (let i = 0; i < 3; i++) { const y = h * (.68 + i * .11), pts = [[0, h]]; for (let x = 0; x <= w; x += 4) pts.push([x, y + 3 * Math.sin(x / 9 - k + i * 2)]); pts.push([w, h]); poly(g, ['#2fa8d0', '#1e86b8', '#136a9a'][i], pts); for (let x = 6 + i * 13; x < w; x += 34) line(g, '#eaffff', 1.3, [[x, y + 6], [x + 5, y + 4], [x + 10, y + 6]]); } },
      hero: g => { // a warship with turrets firing, red hit marker overhead
        const hs = new THREE.Shape([[-1.6, -.45], [.9, -.45], [1.7, 0], [.9, .45], [-1.6, .45]].map(([x, y]) => new THREE.Vector2(x, y))), hull = new THREE.ExtrudeGeometry(hs, { depth: .55, bevelEnabled: false }); hull.rotateX(-Math.PI / 2);
        P(g, hull, STONE, 0, .15, 0); P(g, box(2.6, .14, .94), RED, -.3, .22, 0, 0); P(g, box(.95, .5, .6), COL.cream, -.3, .95, 0); P(g, box(.55, .42, .45), WHITE, -.3, 1.4, 0); P(g, cyl(.04, .04, .75, 5), COL.dark, -.3, 1.95, 0, 0); B(g, box(.42, .24, .02), RED, -.08, 2.2, 0); P(g, cyl(.17, .2, .55, 8), COL.dark, -.95, 1.0, 0);
        for (const [x, d] of [[.75, 1], [-1.3, -1]]) { P(g, cyl(.3, .34, .24, 8), COL.deep, x, .82, 0); for (const z of [-.11, .11]) P(g, box(.85, .09, .09), COL.dark, x + d * .5, .9, z, 0); } B(g, ico(.17), ORANGE, 1.8, .92, 0); B(g, ico(.09), GOLD, 1.98, .92, .05);
      },
      island: g => {
        slab(g, 2.3, .28, .05, 0x2fa8d0, 40); slab(g, 2.3, .5, -.34, 0x1e86b8, 40, 2.0); slab(g, 2.0, .9, -1.04, 0x136a9a, 40, .6);
        for (let x = -2.8; x <= 2.8; x += .56) B(g, box(.02, .01, 3.3), 0xbfeaf5, x, .2, 0); for (let z = -1.4; z <= 1.4; z += .56) B(g, box(5.8, .01, .02), 0xbfeaf5, 0, .2, z);
        for (const [x, z, col] of [[-2.52, .84, RED], [-1.96, .84, RED], [2.24, .84, WHITE], [2.8, -.28, WHITE], [-2.52, -.84, WHITE], [1.68, 1.4, RED]]) { P(g, cyl(.08, .08, .5, 8), col, x, .45, z, 0); P(g, ico(.12, 1), col, x, .72, z); }
        const isle = grp(g, 2.5, .2, -1.0); slab(isle, .7, .22, .08, 0xf0dca0, 9, .8, 0, 0, 1); tilt(P(isle, cyl(.07, .1, 1.1, 6), BARK, 0, .7, 0, 0), -.15); for (let i = 0; i < 5; i++) { const q = grp(isle, .09, 1.25, 0); q.rotation.y = i * TAU / 5; tilt(P(q, box(.65, .04, .2), 0x3f9a4a, .28, -.04, 0, 0), -.35); }
        const ships = [[-2.3, -.9, .6], [-1.5, 1.4, .45]].map(([x, z, s]) => { const q = grp(g, x, .26, z); q.scale.setScalar(s); P(q, box(1.2, .22, .42), STONE, 0, 0, 0); P(q, box(.4, .3, .3), COL.cream, -.1, .26, 0); P(q, box(.45, .07, .07), COL.dark, .35, .2, 0, 0); return q; });
        const splash = [0, 1, 2].map(i => B(g, cone(.16, .7, 6), WHITE, [-2.0, 1.9, 2.8][i], .4, [.3, .3, .4][i]));
        const gulls = orbit(g, 3, o => { for (const x of [-1, 1]) tilt(P(o, box(.3, .03, .1), WHITE, x * .14, 0, 0, 0), -x * .35); }, 2.4);
        return all(gulls, t => { ships.forEach((q, i) => { q.position.y = .27 + Math.sin(2 * t + i * 2) * .05; q.rotation.z = Math.sin(2 * t + i) * .07; }); splash.forEach((m, i) => { const u = Math.max(0, Math.sin(t * 2 + i * 2.1)); m.scale.set(u, u, u); m.position.y = .2 + u * .35; }); });
      },
    },

    /* code-tips: the secret scroll of a kung-fu temple */
    tips: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#f0a25a', '#ffe9b8'); disc(g, '#fff3c4', w / 2, h * .62, 30); for (let i = 0; i < 3; i++) poly(g, ['#c9724a', '#a8523a', '#7c3a2a'][i], [[-10 + i * 20, h * .82], [20 + i * 36, 40 + i * 9], [56 + i * 40, h * .82]]); for (let j = 0; j < 8; j++) disc(g, '#ffd9e6', (j * 37 + f / 16 * 20) % w, (j * 23 + f / 16 * h) % h, 1.8); ground(g, w, h, '#8a2f28', '#5a1f1a'); },
      hero: g => { // an unrolled scroll: the bad line crossed, the good line ticked
        P(g, box(2.3, 1.7, .08), 0xf6e3b0, 0, 1.3, 0, .01); for (const y of [2.22, .38]) { tilt(P(g, cyl(.17, .17, 2.6, 10), RED, 0, y, 0), Math.PI / 2); for (const x of [-1.38, 1.38]) P(g, ico(.19, 1), GOLD, x, y, 0); }
        for (const [y, col, w] of [[1.72, COL.ink, .9], [1.5, COL.ink, .65], [1.0, COL.ink, 1.0], [.78, COL.ink, .75]]) B(g, box(w, .08, .02), col, -.42 + w / 2 - .5, y, .06);
        for (const s of [-1, 1]) tilt(B(g, box(.11, .55, .03), RED, .68, 1.61, .07), s * .78);
        tilt(B(g, box(.11, .3, .03), 0x2f8a45, .5, .84, .07), .8); tilt(B(g, box(.11, .62, .03), 0x2f8a45, .77, .96, .07), -.7);
      },
      island: g => {
        slab(g, 2.3, .34, .02, 0xb5875a, 8); slab(g, 2.3, .14, -.22, RED, 8); slab(g, 1.9, 1.5, -1.04, 0x7a6a60, 6, .35);
        ring(g, 1.6, .04, .22, GOLD);
        for (let j = 0; j < 3; j++) { const y = .65 + j * .7, w = 1.5 - j * .32; P(g, box(w * .7, .46, .6), RED, -2.5, y - .2, -.8); P(g, cone(w, .3, 4), COL.deep, -2.5, y + .18, -.8).rotation.y = Math.PI / 4; } P(g, ico(.12), GOLD, -2.5, 2.5, -.8);
        for (const x of [1.9, 3.0]) P(g, cyl(.1, .1, 1.5, 8), RED, x, .95, -1.0, 0); P(g, box(1.55, .14, .16), RED, 2.45, 1.5, -1.0, 0); P(g, box(1.85, .14, .22), COL.deep, 2.45, 1.75, -1.0, 0);
        const gong = grp(g, 2.45, 1.45, -1.0); const disk = grp(gong, 0, -.45, 0); flat(P(disk, cyl(.38, .38, .1, 16), GOLD, 0, 0, 0)); B(disk, torus(.2, .025, 14), BARK, 0, 0, .08);
        for (const [x, z] of [[-1.9, 1.1], [1.9, 1.1], [2.6, .4]]) { P(g, cyl(.08, .08, .7, 6), BARK, x, .55, z, 0); P(g, cyl(.12, .12, .1, 6), COL.cream, x, .95, z, 0); }
        const lanterns = [-1.3, 1.3].map(x => { const q = grp(g, x, 2.7, -1.2); B(q, ico(.26, 1), RED, 0, 0, 0).scale.y = 1.2; for (const y of [-.34, .34]) B(q, cyl(.13, .13, .08, 8), GOLD, 0, y, 0); return q; });
        const petals = Array.from({ length: 10 }, () => B(g, box(.11, .03, .08), 0xffc4d8, 0, 0, 0));
        return t => { gong.rotation.x = Math.sin(3 * t) * .15; lanterns.forEach((q, i) => q.rotation.z = Math.sin(2 * t + i * 3) * .2); petals.forEach((p, i) => { const u = (t / TAU + i / 10) % 1; p.position.set(-3 + (i * 1.9) % 6 + u, 3 - u * 2.7, -.8 + (i % 4) * .6); p.rotation.set(t, i, t); }); };
      },
    },

    /* Dark Matcha: an animated-film tea garden with tiny leaf spirits */
    cup: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#14251c', '#3f6b4a'); disc(g, '#e9f5db', w * .8, h * .26, 9); for (const [x, r] of [[0, 34], [30, 22], [104, 26], [w, 34]]) disc(g, '#24422c', x, 52, r); for (let j = 0; j < 14; j++) disc(g, `rgba(207,225,168,${.4 + .5 * Math.abs(Math.sin(k + j))})`, (j * 29) % w, 24 + (j * 17) % 56 + 3 * Math.sin(k + j), 1.6); ground(g, w, h, '#355241', '#213327'); },
      hero: g => { // a full matcha bowl, whisk, and a spirit peeking over the rim
        const prof = [[0, 0], [.65, 0], [1.05, .3], [1.2, .75], [1.2, 1.05], [1.08, 1.05], [0, 1.0]].map(([x, y]) => new THREE.Vector2(x, y));
        P(g, new THREE.LatheGeometry(prof, 14), 0x3a2f2a, -.2, .1, 0); P(g, cyl(1.08, 1.08, .06, 16), 0x9cc44f, -.2, 1.14, 0); B(g, torus(.45, .06, 14), 0xd4ec9a, -.3, 1.19, .1).rotation.x = Math.PI / 2;
        const sp = grp(g, .15, 1.6, .2); P(sp, ico(.38, 1), WHITE, 0, 0, 0); for (const x of [-.13, .13]) B(sp, ico(.065), COL.ink, x, .04, .35); tilt(P(sp, cone(.14, .42, 4), 0x6fbf55, .06, .5, 0), -.5);
        const wh = grp(g, 1.45, .65, .3); tilt(wh, -.25); P(wh, cyl(.12, .14, .6, 8), COL.tan, 0, .55, 0); for (let i = 0; i < 10; i++) { const a = i * TAU / 10; const t = P(wh, cyl(.015, .015, .6, 3), COL.tan, Math.cos(a) * .17, 0, Math.sin(a) * .17, 0); t.rotation.set(-Math.sin(a) * .35, 0, Math.cos(a) * .35); }
      },
      island: g => {
        slab(g, 2.3, .3, .05, 0x4f8a50, 16); slab(g, 2.3, .7, -.45, 0x6e5234, 9, 1.4); slab(g, 1.4, .7, -1.15, 0x4a3a28, 7, .3);
        for (const x of [-1.6, 1.4]) tilt(P(g, cyl(.09, .2, 1.3, 5), 0x4a3a28, x * 1.4, -1.1, .9, 0), x * .25);
        const house = grp(g, -2.5, .2, -.7); P(house, box(1.2, .75, .8), COL.cream, 0, .38, 0); for (const x of [-.3, .3]) B(house, box(.3, .45, .02), 0xffd98a, x, .38, .41); P(house, cone(1.15, .65, 4), 0x3a5a46, 0, 1.08, 0).rotation.y = Math.PI / 4;
        const big = grp(g, 2.5, .2, -.9); P(big, cyl(.34, .48, 1.5, 7), BARK, 0, .75, 0); for (const [x, y, r] of [[0, 2.1, .9], [-.6, 1.8, .6], [.6, 1.75, .6]]) P(big, ico(r, 1), 0x3f7a45, x, y, 0);
        for (let x = -1.4; x <= 1.4; x += .5) P(g, cyl(.06, .06, 1.5 + Math.sin(x * 3) * .4, 5), 0x9cc47a, x, .95, -1.8, 0);
        slab(g, .65, .04, .22, WATER, 12, .65, 1.9, .9, 1.3); for (const x of [1.6, 2.3]) slab(g, .14, .03, .26, 0x6fbf55, 8, .14, x, 1.0, 1);
        const spirits = [[-2.4, .9], [-1.9, 1.3], [1.4, 1.45], [3.0, .1]].map(([x, z]) => { const q = grp(g, x, .2, z); P(q, ico(.17, 1), WHITE, 0, .17, 0); for (const e of [-.06, .06]) B(q, ico(.03), COL.ink, e, .2, .16); P(q, cone(.07, .2, 4), 0x6fbf55, 0, .4, 0); return q; });
        const flies = orbit(g, 6, o => B(o, ico(.055), COL.matcha, 0, 0, 0), 1.6);
        return all(flies, t => spirits.forEach((q, i) => { q.position.y = .2 + Math.max(0, Math.sin(2 * t + i * 1.7)) * .25; q.rotation.z = Math.sin(4 * t + i) * .12; }));
      },
    },

    /* Contact: a flying courier's seaside town */
    mail: {
      scene: (g, w, h, c, f, k) => { sky(g, w, h, '#62b8e8', '#d8f3ff'); for (const [x, y] of [[18, 34], [100, 24]]) for (const [dx, r] of [[0, 8], [9, 6], [-9, 5]]) disc(g, '#fff', x + dx + (f / 16) * 6, y, r); fill(g, '#2f86b8', 0, 62, w, h); for (let x = 0, i = 0; x < w; x += 17, i++) { const bh = 12 + (i * 7) % 11; fill(g, ['#f4e3b8', '#e8c9a0', '#fdf3e0'][i % 3], x, h * .84 - bh, 14, bh); poly(g, '#c9523a', [[x - 2, h * .84 - bh], [x + 7, h * .84 - bh - 9], [x + 16, h * .84 - bh]]); } const bx = 20 + 8 * Math.sin(k), by = 40 + 3 * Math.cos(k); line(g, '#6a3920', 2, [[bx - 12, by + 4], [bx + 12, by - 2]]); poly(g, '#e8b84a', [[bx - 12, by + 4], [bx - 22, by + 2], [bx - 20, by + 10]]); disc(g, '#1b1f2a', bx, by - 4, 5); ground(g, w, h, '#b5875a', '#8a6a43'); },
      hero: g => { // a flying envelope riding a broom over the red mailbox
        P(g, box(.2, .8, .2), BARK, 0, .4, 0); P(g, box(1.35, .65, .85), RED, 0, 1.1, 0); tilt(P(g, cyl(.425, .425, 1.35, 12, 1), RED, 0, 1.42, 0), Math.PI / 2); B(g, box(.8, .09, .03), COL.ink, 0, 1.22, .44); P(g, box(.08, .55, .28), GOLD, .72, 1.6, 0, 0);
        const br = grp(g, 0, 2.3, .35); tilt(br, .12); tilt(P(br, cyl(.055, .055, 2.4, 6), BARK, 0, 0, 0), Math.PI / 2); tilt(P(br, cone(.3, .75, 7), GOLD, -1.45, 0, 0), -Math.PI / 2);
        const env = grp(br, .35, .28, .05); P(env, box(.95, .62, .1), WHITE, 0, 0, 0); for (const s of [-1, 1]) tilt(B(env, box(.56, .045, .02), COL.ink, s * .22, .1, .07), s * .55); B(env, ico(.1), RED, 0, -.02, .08);
      },
      island: g => {
        slab(g, 2.3, .34, .02, 0xd9c9a0, 6); slab(g, 2.3, .4, -.35, 0xb5875a, 6, 2.0); slab(g, 1.9, 1.0, -1.05, 0x8a6a43, 6, .6);
        for (let x = -2.4; x <= 2.4; x += .42) for (let z = .5; z <= 1.7; z += .38) P(g, box(.34, .02, .3), (x + z) % .8 > .4 ? STONE : COL.cream, x, .21, z, 0);
        const house = (x, z, w, h, wall, roof) => { P(g, box(w, h, .8), wall, x, .2 + h / 2, z); P(g, cone(w * .82, .6, 4), roof, x, .5 + h, z).rotation.y = Math.PI / 4; B(g, box(.2, .34, .02), BARK, x, .38, z + .41); for (const dx of [-.28, .28]) B(g, box(.17, .17, .02), 0x9fd7e6, x + dx * w, h * .8, z + .41); };
        house(-2.6, -.6, 1.0, 1.0, COL.cream, RED); house(-1.5, -1.45, .9, .7, 0xe8c9a0, ORANGE); house(1.6, -1.45, .95, .85, WHITE, RED);
        P(g, box(.75, 2.2, .75), COL.cream, 2.7, 1.3, -.6); P(g, cone(.68, .8, 4), RED, 2.7, 2.8, -.6).rotation.y = Math.PI / 4; flat(P(g, cyl(.27, .27, .06, 16), WHITE, 2.7, 2.0, -.2, 0)); const hand = grp(g, 2.7, 2.0, -.15); B(hand, box(.04, .2, .01), COL.ink, 0, .09, 0);
        for (const [x, z] of [[-2.5, 1.1], [2.3, 1.0]]) { P(g, box(.45, .35, .4), WOOD, x, .38, z); P(g, box(.3, .22, .28), COL.tan, x + .08, .66, z); }
        const post = orbit(g, 4, o => { P(o, box(.42, .27, .06), WHITE, 0, 0, 0, 0); B(o, ico(.05), RED, 0, 0, .05); }, 2.3);
        return all(post, t => { hand.rotation.z = -t; });
      },
    },
  };
}
