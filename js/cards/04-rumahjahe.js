/* Rumah Kue Jahe: tutup kotak kue terangkat, dinding kue jahe berdiri, atap jatuh, icing menetes, lalu permen bermunculan. */
Kartu.register({
  id: 'rumahjahe', name: 'Rumah Kue Jahe', opening: 'Kotak kue terbuka, rumah jahe tersusun sendiri', tune: 'wish', bg: '#7a2b4a',
  defaults: { to: 'Buat sahabatku Mei', message: 'Semoga harimu semanis kue jahe, serenyah tawa kita, dan tidak ada yang kebagian remahnya saja!', from: 'Dari Sari, tukang icip' },

  cover(c, w, h) {
    const disc = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.fill(); };
    const line = (pts, wd, col) => { c.strokeStyle = col; c.lineWidth = wd; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); };
    c.fillStyle = '#f48fae'; c.fillRect(0, 0, w, h); for (let j = 0; j < 15; j++) for (let i = 0; i < 10; i++) disc(i * 56 + (j % 2) * 28 - 6, j * 48 + 90, 6, '#f9a9c0');
    // icing menetes dari tepi atas
    c.fillStyle = '#fffaf5'; c.fillRect(0, 0, w, 34); [44, 70, 38, 88, 52, 74, 40, 92, 50, 66].forEach((d, i) => { c.beginPath(); c.roundRect(i * 50 + 1, 0, 48, d, 24); c.fill(); });
    [['#e23b57', 26, 22], ['#58c7a8', 88, 30], ['#ffc64d', 150, 18], ['#8a5bd0', 214, 30], ['#e23b57', 276, 20], ['#58c7a8', 340, 30], ['#ffc64d', 404, 20], ['#e23b57', 466, 26]].forEach(([col, x, y], i) => { c.save(); c.translate(x, y); c.rotate(i * 1.3); c.fillStyle = col; c.beginPath(); c.roundRect(-10, -3.5, 20, 7, 3.5); c.fill(); c.restore(); });
    c.textAlign = 'center'; c.lineJoin = 'round'; c.font = '700 84px "Grandstander", "Comic Sans MS", sans-serif';
    for (const [s, y] of [['Natal', 170], ['Manis', 245]]) { c.strokeStyle = '#a82a50'; c.lineWidth = 16; c.strokeText(s, w / 2, y + 5); c.fillStyle = '#fffaf5'; c.fillText(s, w / 2, y); }
    // tanah gula
    c.fillStyle = '#fff3f0'; c.beginPath(); c.moveTo(0, 622); c.quadraticCurveTo(250, 580, 500, 622); c.lineTo(500, 700); c.lineTo(0, 700); c.fill();
    // lolipop dan tongkat permen
    const lolly = (x, y, r, a, b) => { line([[x, y], [x, 640]], 9, '#fff'); line([[x + 3, y], [x + 3, 640]], 3, '#e9cfd6'); disc(x, y, r, a); for (let i = 0; i < 6; i++) { const q = (i * Math.PI) / 3; c.fillStyle = b; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(q) * r * 0.7, y + Math.sin(q) * r * 0.7, x + Math.cos(q + 0.7) * r, y + Math.sin(q + 0.7) * r); c.arc(x, y, r, q + 0.7, q + 1.2); c.quadraticCurveTo(x + Math.cos(q + 0.5) * r * 0.7, y + Math.sin(q + 0.5) * r * 0.7, x, y); c.fill(); } c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 5; c.beginPath(); c.arc(x, y, r - 8, 3.4, 4.4); c.stroke(); };
    lolly(64, 442, 44, '#58c7a8', '#eafff6'); lolly(438, 428, 48, '#e23b57', '#fff0ee');
    // rumah
    poly([[118, 470], [250, 330], [382, 470], [382, 622], [118, 622]], '#b8713d'); poly([[300, 383], [382, 470], [382, 622], [300, 622]], '#a05e30');
    for (let i = 0; i < 40; i++) { c.globalAlpha = 0.35; disc(124 + (Math.sin(i * 12.9) * 0.5 + 0.5) * 252, 482 + (Math.sin(i * 78.2 + 1) * 0.5 + 0.5) * 132, 2, i % 2 ? '#7d4522' : '#e0a066'); } c.globalAlpha = 1;
    poly([[84, 478], [250, 296], [416, 478], [396, 500], [250, 346], [104, 500]], '#8c4a26'); line([[92, 476], [250, 303], [408, 476]], 24, '#fffaf5');
    [100, 126, 152, 178, 204, 230].forEach((x, i) => { const y = 476 - (x - 92) * 1.095; for (const s of [0, 1]) { const X = s ? 500 - x : x; c.fillStyle = '#fffaf5'; c.beginPath(); c.roundRect(X - 8, y, 16, 24 + ((i * 11) % 17), 8); c.fill(); } });
    ['#e23b57', '#58c7a8', '#ffc64d', '#e23b57', '#58c7a8', '#ffc64d', '#e23b57'].forEach((col, i) => { const q = (i - 3) * 48; disc(250 + q, 300 + Math.abs(q) * 1.095 - (i === 3 ? 8 : 0), 13, col); disc(246 + q, 296 + Math.abs(q) * 1.095 - (i === 3 ? 8 : 0), 4, 'rgba(255,255,255,.7)'); });
    c.fillStyle = '#6b3219'; c.beginPath(); c.moveTo(216, 622); c.lineTo(216, 550); c.arc(250, 550, 34, Math.PI, 0); c.lineTo(284, 622); c.fill(); c.strokeStyle = '#fffaf5'; c.lineWidth = 9; c.beginPath(); c.moveTo(216, 620); c.lineTo(216, 550); c.arc(250, 550, 34, Math.PI, 0); c.lineTo(284, 620); c.stroke(); disc(270, 586, 6, '#ffc64d');
    for (const x of [148, 306]) { c.fillStyle = '#ffd66e'; c.beginPath(); c.roundRect(x, 520, 48, 52, 8); c.fill(); c.strokeStyle = '#fffaf5'; c.lineWidth = 8; c.stroke(); line([[x + 24, 522], [x + 24, 570]], 5, '#fffaf5'); line([[x + 2, 546], [x + 46, 546]], 5, '#fffaf5'); }
    c.fillStyle = '#e23b57'; c.beginPath(); c.moveTo(250, 478); c.bezierCurveTo(212, 452, 222, 424, 250, 440); c.bezierCurveTo(278, 424, 288, 452, 250, 478); c.fill(); c.strokeStyle = '#fffaf5'; c.lineWidth = 5; c.stroke();
    // manusia jahe di depan
    const man = (x, y, s) => { c.save(); c.translate(x, y); c.scale(s, s); const b = '#c98246'; line([[-26, 2], [0, -4], [26, -10]], 19, '#8c4a26'); line([[-12, 42], [0, 12], [12, 42]], 21, '#8c4a26'); line([[-26, 0], [0, -6], [26, -12]], 17, b); line([[-12, 40], [0, 10], [12, 40]], 19, b); line([[0, 0], [0, 12]], 26, b); disc(0, -32, 23, '#8c4a26'); disc(0, -33, 21, b); disc(-7, -36, 3, '#4b2110'); disc(7, -36, 3, '#4b2110'); c.strokeStyle = '#fffaf5'; c.lineWidth = 3; c.beginPath(); c.arc(0, -32, 10, 0.4, 2.7); c.stroke(); disc(0, -4, 3.6, '#e23b57'); disc(0, 8, 3.6, '#58c7a8'); line([[-19, 36], [-6, 41]], 3, '#fffaf5'); line([[19, 36], [6, 41]], 3, '#fffaf5'); c.restore(); };
    man(92, 610, 1.0); man(412, 612, 1.0);
    ['#58c7a8', '#e23b57', '#ffc64d', '#8a5bd0', '#e23b57', '#58c7a8'].forEach((col, i) => { const x = 40 + i * 84; c.fillStyle = col; c.beginPath(); c.moveTo(x - 21, 682); c.quadraticCurveTo(x - 19, 644, x, 644); c.quadraticCurveTo(x + 19, 644, x + 21, 682); c.closePath(); c.fill(); disc(x - 7, 659, 4, 'rgba(255,255,255,.65)'); });
  },

  build(k) {
    const { seg, E, lerp, clamp, portrait: P } = k, T = k.THREE, PI = Math.PI;
    k.sky('#ffb3c6', '#f58aab', '#ea6c94');
    k.light({ key: '#fff0dc', power: 2.6, from: [-5, 11, 9], sky: '#fff0f2', ground: '#d9688a', fill: 1.25, size: 9, env: 0.35 });
    k.scene.fog = new T.Fog('#f796b3', 20, 48);

    /* gabungkan mesh diam dalam satu grup: warna polos jadi satu mesh, sisanya per material */
    const bake = g => {
      g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), bags = new Map(), list = [];
      g.traverse(o => o.isMesh && !o.isInstancedMesh && list.push(o));
      for (const o of list) {
        const m = o.material, plain = m.isMeshStandardMaterial && !m.map && m.metalness < 0.1 && !m.transparent && m.emissive.r + m.emissive.g + m.emissive.b === 0, key = plain ? 'polos' : m.uuid;
        if (!bags.has(key)) bags.set(key, { m: plain ? new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }) : m, p: [], n: [], u: [], c: [] });
        const b = bags.get(key), q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld)), a = q.attributes;
        for (const v of a.position.array) b.p.push(v); for (const v of a.normal.array) b.n.push(v); for (const v of a.uv.array) b.u.push(v);
        if (plain) for (let i = 0; i < a.position.count; i++) b.c.push(m.color.r, m.color.g, m.color.b);
        o.removeFromParent();
      }
      for (const b of bags.values()) { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); if (b.c.length) q.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); k.mesh(q, b.m, g); }
      return g;
    };
    const ICE = '#fff7f0', RED = '#dc2f4e', MINT = '#4fc3a1', LEMON = '#ffc446', GRAPE = '#9561cf', ROSE = '#f7a3b9', CANDY = [RED, MINT, LEMON, GRAPE, '#ff8a3c'];
    const rep = (w, h, draw) => { const x = k.canvasTex(w, h, draw); x.wrapS = x.wrapT = T.RepeatWrapping; return x; };
    const cookie = (base, dark, light) => { const x = rep(512, 512, (c, w, h) => { const r = k.rng(12); c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { c.globalAlpha = 0.1 + r() * 0.3; c.fillStyle = r() < 0.6 ? dark : light; c.beginPath(); c.arc(r() * w, r() * h, 0.8 + r() * 3, 0, 7); c.fill(); } }); x.repeat.set(0.6, 0.6); return new T.MeshStandardMaterial({ map: x, roughness: 0.88 }); };
    const ginger = cookie('#b8703a', '#7a4320', '#e2a467'), gingerD = cookie('#9a5a2c', '#5f3217', '#c88748');
    const stripe = (a, b) => rep(128, 128, (c, w) => { c.fillStyle = a; c.fillRect(0, 0, w, w); c.fillStyle = b; for (let i = -1; i < 3; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64 + 30, 0); c.lineTo(i * 64 + 94, w); c.lineTo(i * 64 + 64, w); c.fill(); } });
    const caneMat = new T.MeshStandardMaterial({ map: stripe('#fffaf5', '#dc2f4e'), roughness: 0.3 }), caneMint = new T.MeshStandardMaterial({ map: stripe('#fffaf5', '#3fae8d'), roughness: 0.3 });
    const swirl = (a, b) => new T.MeshStandardMaterial({ roughness: 0.28, map: k.canvasTex(256, 256, (c, w) => { c.fillStyle = a; c.fillRect(0, 0, w, w); c.fillStyle = b; c.translate(w / 2, w / 2); for (let i = 0; i < 6; i++) { c.rotate(PI / 3); c.beginPath(); c.moveTo(0, 0); for (let n = 0; n <= 20; n++) { const q = n / 20; c.lineTo(Math.cos(q * 1.5) * q * 130, Math.sin(q * 1.5) * q * 130); } for (let n = 20; n >= 0; n--) { const q = n / 20; c.lineTo(Math.cos(q * 1.5 + 0.52) * q * 130, Math.sin(q * 1.5 + 0.52) * q * 130); } c.fill(); } }) });
    const swR = swirl('#fff6f2', RED), swM = swirl('#f4fff9', MINT), swP = swirl('#fff0d8', '#f0648c');
    const tubeUV = (pts, r, m, parent, n) => { const q = k.tube(pts, r, m, parent, n), uv = q.geometry.attributes.uv, len = q.geometry.parameters.path.getLength(); for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * Math.round(len / r / 5)); return q; };

    /* ---------- panggung merah muda ---------- */
    const prof = [[25, 28], [25, 10]]; for (let i = 0; i <= 10; i++) { const a = (i / 10) * PI / 2; prof.push([16 + Math.cos(a) * 9, 9 - Math.sin(a) * 9 - 0.02]); } prof.push([0, -0.02]);
    const cyc = k.mesh(new T.LatheGeometry(prof.map(p => new T.Vector2(...p)), 32), new T.MeshStandardMaterial({ color: '#ee5f8d', roughness: 1 }), k.scene); cyc.castShadow = false;
    const pops = [], bits = [], X = P ? 0 : -2.45;
    const pop = (x, y, z, at, s = 1, parent = k.scene, spin = 0) => { const g = k.group(parent, [x, y, z]); g.rotation.y = spin; pops.push({ g, at, s }); return g; };

    /* ---------- kotak kue ---------- */
    const box = k.group(k.scene, [X, 0, 0]), BW = 4.8, BH = 6.8, side = 0.8, boxTex = rep(256, 64, (c, w, h) => { c.fillStyle = '#fff2ee'; c.fillRect(0, 0, w, h); c.fillStyle = '#58bfa2'; for (let i = 0; i < 4; i++) c.fillRect(i * 64, 0, 30, h); c.fillStyle = '#dc2f4e'; c.fillRect(0, h - 7, w, 7); c.fillRect(0, 0, w, 7); });
    const boxM = new T.MeshStandardMaterial({ map: boxTex, roughness: 0.8 }), strip = (L, h, parent, pos, ry) => { const m = k.box(L, h, 0.05, boxM, parent, pos), uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * L * 0.55); m.rotation.y = ry; return m; };
    const paper = k.canvasTex(480, 680, (c, w, h) => { c.fillStyle = '#fff3ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#fbdcd8'; for (let j = 0; j < 17; j++) for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(i * 40 + 20, j * 40 + 20, (i + j) % 2 ? 8 : 3, 0, 7); c.fill(); } });
    const mat = k.plane(BW, BH, paper, box, [0, 0.03, 0], { lit: true }); mat.rotation.x = -PI / 2;
    const flaps = [[0, BH / 2, 0, BW], [0, -BH / 2, PI, BW], [BW / 2, 0, PI / 2, BH], [-BW / 2, 0, -PI / 2, BH]].map(([x, z, ry, L]) => { const o = k.group(box, [x, 0.03, z]); o.rotation.y = ry; const f = k.group(o); strip(L, 0.72, f, [0, 0.36, 0], 0); return f; });
    const lid = k.group(box, [0, side, 0]), lc = k.cover(5, 7, lid, [0, 0.1, 0]); lc.rotation.x = -PI / 2; const lr = k.group(lid); for (const s of [-1, 1]) { strip(5, 0.36, lr, [0, -0.15, s * 3.47], 0); strip(6.96, 0.36, lr, [s * 2.47, -0.15, 0], PI / 2); } bake(lr);

    /* ---------- rumah kue jahe ---------- */
    const W = 2.3, D = 2.0, H = 1.25, G = 1.1, th = 0.12, house = k.group(k.scene, [X, 0.05, 0]), glassM = new T.MeshStandardMaterial({ color: '#ffd873', emissive: '#ffa92e', emissiveIntensity: 0, roughness: 0.2 });
    const ice = (pts, r, parent) => k.tube(pts, r, ICE, parent, Math.max(8, pts.length * 3));
    const loopIce = (pts, r, parent) => { for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], v = new T.Vector3(b[0] - a[0], b[1] - a[1], 0), m = k.mesh(new T.CapsuleGeometry(r, v.length(), 1, 6), ICE, parent, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]]); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()); } };
    const window4 = (x, y, w, h, z, parent) => { k.box(w, h, 0.05, glassM, parent, [x, y, z]); const q = z + 0.03; loopIce([[x - w / 2, y - h / 2, q], [x + w / 2, y - h / 2, q], [x + w / 2, y + h / 2, q], [x - w / 2, y + h / 2, q]], 0.035, parent); loopIce([[x, y - h / 2, q], [x, y + h / 2, q]], 0.02, parent); loopIce([[x - w / 2, y, q], [x + w / 2, y, q]], 0.02, parent); };
    const gable = [[-W / 2, 0], [W / 2, 0], [W / 2, H], [0, H + G], [-W / 2, H]];
    const wall = (pos, axis, dir, at) => { const g = k.group(house, pos), b = k.group(g); bits.push({ g, axis, dir, at }); return b; };
    const front = wall([0, 0, D / 2], 'x', 1, 2.25), back = wall([0, 0, -D / 2], 'x', -1, 2.4), left = wall([-W / 2, 0, 0], 'z', 1, 2.6), right = wall([W / 2, 0, 0], 'z', -1, 2.75);
    k.cut(gable, th, ginger, front); k.cut(gable, th, ginger, back);
    for (const [b, s] of [[front, 1], [back, -1]]) { const z = s * (th / 2 + 0.01), g = k.group(b); for (const q of [z, -z]) loopIce([[-W / 2, 0.03, q], [W / 2, 0.03, q], [W / 2, H, q], [0, H + G, q], [-W / 2, H, q]], 0.035, g); }
    const fz = th / 2, door = new T.Shape(); door.moveTo(-0.27, 0); door.lineTo(0.27, 0); door.lineTo(0.27, 0.6); door.absarc(0, 0.6, 0.27, 0, PI, false); k.cut(door, 0.07, '#6a3018', front, [0, 0.02, fz + 0.02]);
    ice([[-0.3, 0.02, fz + 0.05], [-0.3, 0.6, fz + 0.05], [-0.21, 0.81, fz + 0.05], [0, 0.9, fz + 0.05], [0.21, 0.81, fz + 0.05], [0.3, 0.6, fz + 0.05], [0.3, 0.02, fz + 0.05]], 0.042, front); k.ball(0.045, LEMON, front, [0.16, 0.42, fz + 0.08], 10); for (const y of [0.24, 0.62]) k.ball(0.05, y > 0.5 ? RED : MINT, front, [0, y, fz + 0.05], 10).scale.z = 0.6;
    for (const s of [-1, 1]) { window4(s * 0.74, 0.7, 0.44, 0.5, fz + 0.01, front); for (let i = 0; i < 4; i++) k.ball(0.055, CANDY[i], front, [s * (0.56 + i * 0.12), 0.27, fz + 0.01], 8).scale.z = 0.6; }
    const hs = new T.Shape(); hs.moveTo(0, -0.2); hs.bezierCurveTo(-0.38, 0.06, -0.24, 0.32, 0, 0.14); hs.bezierCurveTo(0.24, 0.32, 0.38, 0.06, 0, -0.2); k.cut(hs, 0.08, RED, front, [0, 1.55, fz + 0.01], 0.02);
    ice(Array.from({ length: 17 }, (_, i) => [lerp(-W / 2 + 0.08, W / 2 - 0.08, i / 16), 1.2 - (i % 2) * 0.09, fz + 0.01]), 0.026, front); window4(0, 1.0, 0.7, 0.6, fz, k.group(back, [0, 0, 0])); back.children[back.children.length - 1].rotation.y = PI;
    for (const [b, s] of [[left, -1], [right, 1]]) { const g = k.group(b); g.rotation.y = s * PI / 2; k.box(D - th, H, th, ginger, g, [0, H / 2, 0]); for (const x of [-0.45, 0.45]) window4(x, 0.7, 0.46, 0.5, fz + 0.01, g); ice(Array.from({ length: 15 }, (_, i) => [lerp(-0.88, 0.88, i / 14), 0.28 - (i % 2) * 0.09, fz + 0.01]), 0.026, g); for (const q of [fz, -fz]) loopIce([[-0.94, 0.03, q], [0.94, 0.03, q], [0.94, H, q], [-0.94, H, q]], 0.03, g); }
    [front, back, left, right].forEach(bake);
    // atap: kue + lapisan icing + permen warna warni
    const ang = Math.atan2(G, W / 2), RL = Math.hypot(G, W / 2) + 0.36, roofs = [], drips = [];
    for (const s of [-1, 1]) {
      const g = k.group(house, [0, H + G + 0.05, 0]), b = k.group(g); b.rotation.z = -s * ang; k.box(RL, 0.1, D + 0.5, gingerD, b, [s * RL / 2, 0.03, 0]);
      const cap = k.group(b, [s * (RL / 2 - 0.02), 0.11, 0]), rs = new T.Shape(), a = RL / 2 - 0.02, d = D / 2 + 0.22; rs.moveTo(-a, -d); for (let i = 0; i < 6; i++) { const x0 = -a + (i * 2 * a) / 6; rs.quadraticCurveTo(x0 + a / 6, -d - 0.12, x0 + a / 3, -d); } rs.lineTo(a, d); for (let i = 0; i < 6; i++) { const x0 = a - (i * 2 * a) / 6; rs.quadraticCurveTo(x0 - a / 6, d + 0.12, x0 - a / 3, d); } const sn = k.cut(rs.getPoints(4).slice(0, -1).map(q => [q.x, q.y]), 0.05, ICE, cap, null, 0.025); sn.rotation.x = -PI / 2;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 6; j++) { const m = k.ball(0.1, CANDY[(i * 2 + j) % 5], cap, [s * (-0.48 + i * 0.52), 0.05, -1.0 + j * 0.36 + (i % 2) * 0.18], 10); m.scale.y = 0.6; }
      bake(b); roofs.push({ g, s, at: s < 0 ? 3.35 : 3.6 });
      const ex = s * (Math.cos(ang) * RL - 0.03), ey = -Math.sin(ang) * RL + 0.06, dg = k.group(g, [ex, ey, 0]); k.box(0.12, 0.1, D + 0.46, ICE, dg, [0, 0.02, 0]); for (let i = 0; i < 12; i++) { const L = 0.12 + ((i * 5) % 7) * 0.035, z = -D / 2 - 0.16 + i * ((D + 0.32) / 11), m = k.mesh(new T.CapsuleGeometry(0.06, L, 2, 6), ICE, dg, [0, -L / 2, z]); m.scale.set(0.95, 1, 1.25); } bake(dg); drips.push(dg);
    }
    // tetesan di sisi muka atap
    const fg = k.group(house, [0, H + G + 0.05, D / 2 + 0.24]); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const u = 0.12 + i * 0.185, L = 0.1 + ((i * 4) % 5) * 0.035, m = k.mesh(new T.CapsuleGeometry(0.05, L, 2, 6), ICE, fg, [s * u * Math.cos(ang), -u * Math.sin(ang) - L / 2 + 0.03, 0]); m.userData.i = i; } loopIce([[0, 0.02, 0], [Math.cos(ang) * (RL - 0.06), -Math.sin(ang) * (RL - 0.06) + 0.02, 0]], 0.075, fg); loopIce([[0, 0.02, 0], [-Math.cos(ang) * (RL - 0.06), -Math.sin(ang) * (RL - 0.06) + 0.02, 0]], 0.075, fg); bake(fg);
    for (let i = 0; i < 6; i++) { const g = pop(0, H + G + 0.17, -1.0 + i * 0.4, 4.15 + i * 0.09, 1, house); k.mesh(new T.SphereGeometry(0.13, 14, 8, 0, 2 * PI, 0, PI / 2), CANDY[i % 5], g).scale.y = 1.4; }
    const chim = pop(0.62, H + G - 0.72, -0.42, 3.95, 1, house); k.box(0.38, 0.95, 0.38, ginger, chim, [0, 0.4, 0]); k.box(0.5, 0.12, 0.5, ICE, chim, [0, 0.9, 0]); for (const s of [-1, 1]) for (const q of [-0.12, 0.12]) k.mesh(new T.CapsuleGeometry(0.045, 0.1, 3, 8), ICE, chim, [q, 0.82, s * 0.24]); bake(chim);
    const puffM = new T.MeshStandardMaterial({ color: '#ffe3ea', roughness: 1 }), puffs = Array.from({ length: 5 }, () => k.mesh(new T.SphereGeometry(0.16, 12, 9), puffM, house, [0, 0, 0], false));

    /* ---------- kebun permen ---------- */
    const cane = (g, h, r, m, dir = 1) => { const R = r * 3.6, p = [[0, 0, 0], [0, h * 0.35, 0], [0, h - R, 0]]; for (let i = 1; i <= 8; i++) { const a = PI - (i / 8) * PI * 1.12; p.push([dir * (R + Math.cos(a) * R), h - R + Math.sin(a) * R, 0]); } tubeUV(p, r, m, g, 24); const e = p[p.length - 1]; k.ball(r, ICE, g, e, 8); return g; };
    const lolly = (x, z, h, r, face, rim, at) => { const g = pop(x, 0, z, at); k.cyl(0.055, 0.055, h, '#fffaf5', g, [0, h / 2, 0], 10); const d = k.group(g, [0, h, 0]); k.mesh(new T.TorusGeometry(r, 0.085, 7, 26), rim, d); for (const s of [0, PI]) { const f = k.mesh(new T.SphereGeometry(r * 1.6, 24, 4, 0, 2 * PI, 0, Math.asin(1 / 1.6)), face, d), p = f.geometry.attributes.position, uv = f.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / r / 2, 0.5 + p.getZ(i) / r / 2); f.geometry.translate(0, -r * 1.6 * Math.cos(Math.asin(1 / 1.6)) + 0.02, 0); f.scale.y = 0.45; f.rotation.set(PI / 2, 0, 0); const w = k.group(d); w.rotation.y = s; w.add(f); } const bow = k.group(g, [0, h - r - 0.12, 0.05]); for (const s of [-1, 1]) { const q = k.ball(0.1, rim, bow, [s * 0.11, 0, 0], 10); q.scale.set(1.2, 0.75, 0.5); } k.ball(0.05, ICE, bow, [0, 0, 0.03], 8); bake(d); return { d, g }; };
    const gumTree = (x, z, s, at, col = '#3fae8d') => { const g = pop(x, 0, z, at, s); k.cyl(0.1, 0.12, 0.3, '#8a4a24', g, [0, 0.15, 0], 10); for (let i = 0; i < 3; i++) { const r = 0.56 - i * 0.14, y = 0.28 + i * 0.46; k.mesh(new T.LatheGeometry([[r * 0.9, 0], [r, 0.08], [r * 0.78, 0.4], [r * 0.5, 0.56], [0, 0.6]].map(p => new T.Vector2(...p)), 14), col, g, [0, y, 0]); const q = k.mesh(new T.TorusGeometry(r * 0.96, 0.05, 5, 16), ICE, g, [0, y + 0.06, 0]); q.rotation.x = PI / 2; for (let n = 0; n < 5; n++) { const a = n * 1.257 + i; k.ball(0.055, CANDY[(n + i) % 5], g, [Math.sin(a) * r * 0.9, y + 0.26, Math.cos(a) * r * 0.9], 5); } } k.ball(0.12, RED, g, [0, 1.85, 0], 10); return bake(g); };
    const man = (x, z, s, at, col, spin) => { const g = pop(x, 0, z, at, s, k.scene, spin), limb = (a, b, r) => { const v = new T.Vector3(b[0] - a[0], b[1] - a[1], 0), m = k.mesh(new T.CapsuleGeometry(r, v.length(), 3, 8), ginger, g, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()); m.scale.z = 0.55; return v; }; limb([-0.17, 0.14], [-0.07, 0.42], 0.13); limb([0.17, 0.14], [0.07, 0.42], 0.13); limb([0, 0.42], [0, 0.62], 0.19); limb([-0.36, 0.86], [-0.08, 0.66], 0.1); limb([0.38, 0.56], [0.08, 0.66], 0.1); const hd = k.cyl(0.27, 0.27, 0.16, ginger, g, [0, 1.06, 0], 28); hd.rotation.x = PI / 2; for (const q of [-1, 1]) { const t = k.mesh(new T.TorusGeometry(0.25, 0.06, 6, 20), ginger, g, [0, 1.06, q * 0.03]); t.scale.z = 0.7; }
      const z0 = 0.095; for (const q of [-1, 1]) { k.ball(0.032, '#3e1b0c', g, [q * 0.09, 1.11, z0], 8); k.ball(0.036, ROSE, g, [q * 0.155, 1.02, z0 - 0.01], 8).scale.z = 0.4; } ice([[-0.1, 1.0, z0], [-0.05, 0.955, z0], [0, 0.94, z0], [0.05, 0.955, z0], [0.1, 1.0, z0]], 0.015, g); for (const [y, c] of [[0.68, RED], [0.55, MINT], [0.42, LEMON]]) k.ball(0.036, c, g, [0, y, 0.105], 8); for (const q of [-1, 1]) { ice([[q * 0.08, 0.2, 0.075], [q * 0.15, 0.24, 0.085], [q * 0.19, 0.18, 0.085], [q * 0.27, 0.22, 0.07]], 0.016, g); } for (const q of [-1, 1]) { const b = k.ball(0.075, col, g, [q * 0.09, 0.82, 0.1], 10); b.scale.set(1.2, 0.8, 0.5); } k.ball(0.035, ICE, g, [0, 0.82, 0.13], 8); bake(g); return g; };
    const lollies = [], men = [];
    const mint = (x, z, r, m, at) => { const g = pop(x, 0.03, z, at), d = k.cyl(r, r, 0.09, ICE, g, [0, 0.045, 0], 24), f = k.mesh(new T.CircleGeometry(r * 0.97, 28), m, g, [0, 0.093, 0], false); f.rotation.x = -PI / 2; f.receiveShadow = true; };
    if (P) {
      lollies.push(lolly(-2.45, 0.75, 1.75, 0.42, swP, '#f0648c', 4.3), lolly(2.5, 0.6, 2.0, 0.46, swM, MINT, 4.45), lolly(-3.6, -2.6, 3.4, 0.7, swR, RED, 4.6), lolly(3.7, -2.8, 3.0, 0.7, swP, '#f0648c', 4.7));
      gumTree(-1.95, -1.6, 1.15, 4.4); gumTree(2.75, -1.9, 1.3, 4.5); gumTree(-4.2, -0.9, 1.2, 4.6, '#7fd3b8'); gumTree(4.3, -0.6, 1.1, 4.7, '#7fd3b8');
      men.push(man(-1.72, 2.1, 0.88, 4.75, RED, 0.2), man(1.75, 2.1, 0.88, 4.9, MINT, -0.2)); [[0, 1.75, 0.27], [0.12, 2.4, 0.29], [-0.05, 3.1, 0.32]].forEach((q, i) => mint(q[0], q[1], q[2], [swR, swM, swP][i], 4.5 + i * 0.12));
    } else {
      lollies.push(lolly(-4.85, -0.6, 2.7, 0.55, swP, '#f0648c', 4.3), lolly(0.05, -2.2, 4.1, 0.68, swM, MINT, 4.5), lolly(-6.6, -2.8, 3.6, 0.75, swR, RED, 4.6), lolly(6.0, -2.4, 3.7, 0.75, swP, '#f0648c', 4.7));
      gumTree(-4.4, -2.4, 1.6, 4.4); gumTree(-0.55, -1.0, 1.05, 4.5); gumTree(5.9, -0.6, 1.25, 4.6); gumTree(3.0, -4.2, 2.0, 4.65, '#7fd3b8'); gumTree(-6.4, 0.4, 1.1, 4.7, '#7fd3b8');
      men.push(man(-4.4, 1.7, 1.05, 4.75, RED, 0.25), man(-0.4, 1.6, 1.05, 4.9, MINT, -0.1)); [[-2.1, 1.9, 0.27], [-1.95, 2.55, 0.3], [-2.05, 3.3, 0.33]].forEach((q, i) => mint(q[0], q[1], q[2], [swR, swM, swP][i], 4.5 + i * 0.12));
    }
    [[-0.8, 2.35, -1, 0.95], [0.75, 2.35, 1, 0.95]].forEach(([x, z, d, h], i) => bake(cane(pop(X + x + (P ? -0.05 : 0.2), 0, z, 4.35 + i * 0.12), h, 0.08, i ? caneMint : caneMat, d)));
    // bukit krim dan permen di kejauhan
    const far = k.group(); [[-9, -9, 4.2, '#ff9dba'], [-2, -12, 5.5, '#ffb3c8'], [6, -10, 4.6, '#ff9dba'], [12, -7, 4, '#ffb3c8'], [-13, -4, 4, '#ffb3c8'], [12, 3, 3, '#ff9dba'], [-12, 5, 3, '#ff9dba']].forEach(([x, z, r, c]) => { const m = k.ball(r, c, far, [x, -0.5, z], 18); m.scale.y = 0.55; }); far.children.forEach(m => (m.castShadow = false));
    for (const [x, z, h, m, d] of [[-7.6, -6, 4.6, caneMat, 1], [1.6, -7.5, 5.4, caneMint, -1], [8.2, -6, 4.8, caneMat, -1], [-10, -1, 3.6, caneMint, 1], [9.6, -0.5, 3.8, caneMint, -1]]) { const g = k.group(far, [x, 0, z]); cane(g, h, 0.22, m, d); } bake(far); far.children.forEach(m => (m.castShadow = m.receiveShadow = false));
    // jelly berjajar dan meses bertabur (instanced)
    const rnd = k.rng(44), gum = [], jelly = new T.MeshStandardMaterial({ roughness: 0.35 }), M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), U = new T.Vector3(), up = new T.Vector3(0, 1, 0);
    const ringPts = P ? [[-2.45, 1.2], [-2.6, 1.9], [-2.3, 2.6], [-1.6, 2.95], [-0.8, 2.75], [0.8, 2.75], [1.6, 2.95], [2.3, 2.6], [2.6, 1.9], [2.45, 1.2], [-3.2, 0.6], [3.2, 0.6]] : [[-5.3, 0.6], [-5.2, 1.5], [-4.9, 2.3], [-4.1, 2.6], [-3.3, 2.75], [-2.7, 2.9], [-1.3, 2.9], [-0.5, 2.7], [0.2, 2.3], [1.1, 2.0], [2.0, 2.15], [2.9, 2.0], [3.8, 2.15], [4.7, 2.0], [5.4, 1.5], [6.2, 1.9], [-6.1, 1.9]];
    ringPts.forEach(([x, z], i) => gum.push({ x, z, s: 0.9 + rnd() * 0.5, c: CANDY[i % 5], at: 4.7 + i * 0.05 }));
    const dome = new T.LatheGeometry([[0.2, 0], [0.215, 0.04], [0.17, 0.2], [0.1, 0.28], [0, 0.3]].map(p => new T.Vector2(...p)), 12), gums = new T.InstancedMesh(dome, jelly, gum.length); gum.forEach((q, i) => gums.setColorAt(i, new T.Color(q.c))); gums.castShadow = gums.receiveShadow = true; gums.frustumCulled = false; k.scene.add(gums);
    const NSP = 140, spr = new T.InstancedMesh(new T.CylinderGeometry(0.035, 0.035, 0.18, 6), new T.MeshStandardMaterial({ roughness: 0.5 }), NSP), eu = new T.Euler(); spr.receiveShadow = true; spr.frustumCulled = false; k.scene.add(spr);
    for (let i = 0; i < NSP; i++) { let x, z; do { x = (rnd() - 0.5) * 20; z = (rnd() - 0.5) * 16 - 1; } while (Math.abs(x - X) < 3.4 && Math.abs(z) < 4.5); eu.set(PI / 2, 0, rnd() * PI); spr.setMatrixAt(i, M.compose(V.set(x, 0.035, z), Q.setFromEuler(eu), U.setScalar(1))); spr.setColorAt(i, new T.Color([ICE, ICE, RED, MINT, LEMON][i % 5])); }

    /* ---------- papan kue ucapan ---------- */
    const [w, h] = P ? [4.5, 3.3] : [4.5, 3.55], pl = k.group(k.scene, P ? [0, 6.0, 0] : [2.85, 2.35, 0.35]), pb = k.group(pl);
    const wavy = (W2, H2, amp, n) => { const s = new T.Shape(), nx = n, ny = Math.round((n * H2) / W2), p = []; for (let i = 0; i < nx; i++) p.push([-W2 / 2 + (i * W2) / nx, -H2 / 2, 0, -1]); for (let i = 0; i < ny; i++) p.push([W2 / 2, -H2 / 2 + (i * H2) / ny, 1, 0]); for (let i = 0; i < nx; i++) p.push([W2 / 2 - (i * W2) / nx, H2 / 2, 0, 1]); for (let i = 0; i < ny; i++) p.push([-W2 / 2, H2 / 2 - (i * H2) / ny, -1, 0]); s.moveTo(p[0][0], p[0][1]); p.forEach((a, i) => { const b = p[(i + 1) % p.length]; s.bezierCurveTo(a[0] + a[2] * amp + (b[0] - a[0]) * 0.1, a[1] + a[3] * amp + (b[1] - a[1]) * 0.1, b[0] + a[2] * amp - (b[0] - a[0]) * 0.1, b[1] + a[3] * amp - (b[1] - a[1]) * 0.1, b[0], b[1]); }); return s.getPoints(4).slice(0, -1).map(q => [q.x, q.y]); };
    k.cut(wavy(w + 0.36, h + 0.36, 0.17, 11), 0.2, ginger, pb, [0, 0, -0.06], 0.05); k.cut(wavy(w + 0.06, h + 0.06, 0.1, 13), 0.13, ICE, pb, [0, 0, 0.09]);
    for (let i = 0; i < 4; i++) { const sx = i % 2 ? 1 : -1, sy = i < 2 ? 1 : -1; const f = k.group(pb, [sx * (w / 2 - 0.02), sy * (h / 2 - 0.02), 0.17]); k.ball(0.17, i % 3 ? MINT : RED, f, [0, 0, 0], 16).scale.z = 0.6; k.ball(0.09, CANDY[i], f, [-sx * 0.25, sy * 0.03, 0], 10).scale.z = 0.6; k.ball(0.09, CANDY[(i + 2) % 5], f, [sx * 0.03, -sy * 0.25, 0], 10).scale.z = 0.6; } bake(pb);
    k.message(w, h, { bg: '#fff9f3', ink: '#5b2a17', accent: '#c01f45', radius: 0.08, pad: 0.12, decor: (c, W2, H2) => { const q = Math.min(W2, H2); c.strokeStyle = '#f19ab2'; c.lineWidth = q * 0.012; c.setLineDash([q * 0.001, q * 0.035]); c.lineCap = 'round'; c.beginPath(); c.roundRect(q * 0.045, q * 0.045, W2 - q * 0.09, H2 - q * 0.09, q * 0.06); c.stroke(); } }, pl, [0, 0, 0.165]);
    // tiang tongkat permen penyangga
    const posts = [-1, 1].map((s, i) => { const g = P ? pop(s * 2.12, 0, -0.32, 4.5 + i * 0.1) : pop(2.85 + s * 1.7, 0, 0.0, 4.7 + i * 0.1); cane(g, P ? 8.75 : 4.85, 0.13, i ? caneMint : caneMat, s); return bake(g); });
    const plY = pl.position.y, warm = k.bulb('#ffb648', 0, 6, k.scene, [X + 0.2, 0.9, 2.1]), sugar = k.snow(170, [15, 10, 10], [0, 4.5, 0], { speed: 0.4, dot: 0.075, color: '#fffdf8' });

    const end = P ? { look: [0, 3.74, 0], dir: [0, 0.14, 1], fit: [5.5, 9.6] } : { look: [0.15, 2.45, 0.3], dir: [0, 0.17, 1], fit: [11.3, 6.6] };
    return {
      duration: 7, sway: 0.06,
      shots: [
        { t: 0, look: [X, side, 0], dir: [0, 1, 0.14], fit: [5.6, 7.7] }, { t: 1.0, look: [X, side, 0], dir: [0, 1, 0.14], fit: [5.6, 7.7] },
        { t: 2.7, look: [X, 0.9, 0], dir: [0.55, 0.8, 1], fit: P ? [6.6, 8] : [8, 7] }, { t: 4.6, look: [X, 1.8, 0], dir: [P ? 0.25 : -0.3, 0.3, 1], fit: P ? [5.4, 6] : [7, 5.6] }, { t: 6.5, ...end }],
      update(t) {
        const up1 = seg(t, 0.7, 1.4, E.io), fly = seg(t, 1.15, 2.3, E.in); lid.position.set(-1.5 * fly, side + 1.6 * up1 + 11 * fly, -7 * fly); lid.rotation.set(-0.28 * up1 - 2.6 * fly, 0, 0.25 * fly); lid.visible = t < 2.3;
        flaps.forEach((f, i) => { const a = 1.75 + i * 0.1; f.rotation.x = (PI / 2 - 0.02) * seg(t, a, a + 0.75, E.bounce); });
        const grow = seg(t, 2.3, 3.5, E.io); house.scale.setScalar(lerp(1, P ? 1.22 : 1.3, grow)); house.rotation.y = lerp(0, P ? -0.2 : 0.2, grow);
        for (const { g, axis, dir, at } of bits) g.rotation[axis] = dir * (PI / 2) * (1 - seg(t, at, at + 0.85, E.back));
        roofs.forEach(({ g, s, at }, i) => { const p = seg(t, at, at + 0.75, E.bounce); g.visible = t > at; g.position.y = H + G + 0.05 + 3.6 * (1 - p); g.rotation.z = s * 0.7 * (1 - seg(t, at, at + 0.4)); drips[i].scale.y = lerp(0.05, 1, seg(t, 4.05 + i * 0.1, 4.8 + i * 0.1, E.back)); });
        fg.visible = t > 4.1; fg.scale.setScalar(1); fg.position.y = H + G + 0.05; fg.scale.y = 1; fg.position.z = D / 2 + lerp(-0.1, 0.24, seg(t, 4.1, 4.5, E.back));
        for (const { g, at, s } of pops) { const p = seg(t, at, at + 0.9, E.spring); g.visible = t > at; g.scale.set(s * Math.max(0.01, p), s * Math.max(0.01, 2 * seg(t, at, at + 0.45, E.out) - p), s * Math.max(0.01, p)); }
        gum.forEach((q, i) => { const p = Math.max(0.001, seg(t, q.at, q.at + 0.8, E.spring)) * q.s; gums.setMatrixAt(i, M.compose(V.set(q.x, 0, q.z), Q.setFromAxisAngle(up, i), U.set(p, p * (1 + 0.06 * Math.sin(t * 3 + i)), p))); }); gums.instanceMatrix.needsUpdate = true;
        lollies.forEach(({ d, g }, i) => { d.rotation.y = Math.sin(t * 0.9 + i * 1.7) * 0.45; g.rotation.z = Math.sin(t * 1.3 + i) * 0.025; });
        men.forEach((g, i) => { const q = t * 4 + i * PI, a = seg(t, 5.4, 6.4); g.rotation.z = Math.sin(q) * 0.13 * a; g.position.y = Math.abs(Math.cos(q)) * 0.09 * a; });
        glassM.emissiveIntensity = seg(t, 4.2, 5) * (0.95 + 0.12 * Math.sin(t * 4.3)); warm.intensity = 3 * seg(t, 4.2, 5);
        puffs.forEach((m, i) => { const q = ((t * 0.28 + i / 5) % 1), a = seg(t, 5, 6); m.visible = a > 0; m.position.set(0.62 + Math.sin(q * 5 + i) * 0.08 + q * 0.3, H + G + 0.25 + q * 1.1, -0.42); m.scale.setScalar(Math.max(0.001, a * Math.sin(q * PI) * 1.05)); });
        const f = seg(t, 5.0, 5.95, E.bounce), wob = Math.max(0, t - 5.35); pl.visible = t > 5; pl.position.y = plY + 7 * (1 - f); pl.rotation.set(P ? 0.02 : -0.06, P ? 0 : -0.05, (t > 5.35 ? Math.sin(wob * 8) * 0.05 * Math.exp(-wob * 2.2) : 0) + Math.sin(t * 0.9) * 0.006);
        sugar.material.opacity = 0.85 * seg(t, 2.5, 4);
      }
    };
  }
});
