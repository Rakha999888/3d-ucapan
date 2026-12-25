/* Kereta Sinterklas: sampul tergulung ke atas seperti tirai, kereta rusa terbang melewati bulan, lalu surat turun dengan parasut. */
Kartu.register({
  id: 'kereta', name: 'Kereta Sinterklas', opening: 'Sampul tergulung, kereta rusa terbang mengantar surat', tune: 'jingle', bg: '#2a1d4f',
  defaults: { to: 'Hai, Raka dan Naya!', message: 'Kiriman kilat dari langit: segudang tawa, kue yang banyak, dan libur Natal yang seru!', from: 'Salam, Om Bagas' },

  cover(c, w, h) {
    const disc = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.fill(); };
    const g = c.createLinearGradient(0, 0, 0, h); [[0, '#2b1d57'], [0.4, '#5b3a86'], [0.7, '#c9748c'], [0.86, '#f6b98a']].forEach(s => g.addColorStop(...s)); c.fillStyle = g; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { c.globalAlpha = 0.35 + (i % 5) * 0.13; disc((i * 137.5) % w, (i * 53.7) % 330, 1 + (i % 3) * 0.8, '#fff2d8'); } c.globalAlpha = 1;
    disc(250, 262, 236, 'rgba(255,226,190,.10)'); disc(250, 262, 218, 'rgba(255,226,190,.14)'); disc(250, 262, 198, '#fdf0d2');
    c.save(); c.beginPath(); c.arc(250, 262, 198, 0, 7); c.clip(); disc(285, 235, 205, '#fff8e4'); disc(300, 425, 17, '#f6e6c4'); disc(205, 312, 11, '#f6e6c4'); disc(392, 168, 15, '#f6e6c4'); c.restore();
    c.fillStyle = '#4a2a72'; c.textAlign = 'center'; c.font = '78px "Yeseva One", Georgia, serif'; c.fillText('Natal', 250, 190); c.font = '49px "Yeseva One", Georgia, serif'; c.fillStyle = '#b3263a'; c.fillText('telah tiba', 250, 248);
    // awan kertas
    const cloud = (x, y, s, col) => { c.fillStyle = col; c.beginPath(); [[0, 0, 30], [34, -14, 34], [72, -4, 28], [104, 6, 20], [-28, 8, 20]].forEach(([a, b, r]) => { c.moveTo(x + a * s, y + b * s); c.arc(x + a * s, y + b * s, r * s, 0, 7); }); c.fill(); };
    cloud(20, 460, 1.1, '#e7a3a0'); cloud(400, 470, 1.2, '#eeb0a0'); cloud(-10, 492, 1, '#f7cdb0'); cloud(420, 505, 0.9, '#f9d8bb');
    // rusa: siluet yang jelas, menghadap kanan
    const deer = (x, y, s, red) => {
      c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.12); c.strokeStyle = c.fillStyle = '#6b3a2e'; c.lineCap = c.lineJoin = 'round';
      const l = (pts, wd, col = '#6b3a2e') => { c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); };
      l([[-20, 6], [-36, 18], [-50, 14]], 6, '#4d2822'); l([[20, 6], [38, 12], [46, 26]], 6, '#4d2822'); l([[-22, 4], [-30, 22], [-46, 26]], 7); l([[18, 4], [34, 4], [48, 12]], 7);
      c.fillStyle = '#6b3a2e'; c.beginPath(); c.ellipse(0, -4, 30, 14, -0.08, 0, 7); c.fill(); l([[22, -8], [36, -32]], 13); c.beginPath(); c.ellipse(45, -37, 14, 8, 0.35, 0, 7); c.fill(); poly([[34, -40], [22, -42], [32, -34]], '#6b3a2e');
      l([[37, -44], [32, -58], [38, -72]], 3.6, '#3c1f1d'); l([[32, -58], [22, -66]], 3.2, '#3c1f1d'); l([[41, -44], [46, -58], [56, -68]], 3.6, '#3c1f1d'); l([[46, -58], [44, -72]], 3.2, '#3c1f1d'); l([[-29, -10], [-36, -16]], 6, '#fff3dd');
      l([[24, -20], [36, -16]], 5, '#d3303f'); l([[-6, -17], [-5, 9]], 9, '#d3303f'); disc(58, -33, red ? 6 : 4, red ? '#ff4438' : '#2b1518'); disc(46, -40, 1.8, '#1d0d10'); c.restore();
    };
    c.strokeStyle = '#e3ae4a'; c.lineWidth = 3; c.beginPath(); c.moveTo(130, 402); c.quadraticCurveTo(260, 380, 400, 340); c.stroke();
    deer(236, 383, 0.88); deer(314, 364, 0.88); deer(396, 342, 0.92, true);
    // kereta
    c.save(); c.translate(116, 408); c.rotate(-0.14); poly([[-46, -34], [-30, -74], [-2, -70], [4, -34]], '#8a5a34'); poly([[-36, -66], [-18, -90], [-4, -68]], '#e3ae4a'); c.fillStyle = '#2f7a6b'; c.fillRect(-14, -88, 20, 22);
    disc(24, -42, 22, '#c92a3a'); disc(28, -66, 13, '#f3c39d'); c.fillStyle = '#fff'; c.beginPath(); c.ellipse(31, -55, 14, 13, 0, 0, 7); c.fill(); poly([[14, -72], [40, -74], [6, -100]], '#c92a3a'); c.strokeStyle = '#fff'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(14, -73); c.lineTo(41, -75); c.stroke(); disc(5, -99, 6, '#fff'); c.strokeStyle = '#c92a3a'; c.lineWidth = 11; c.beginPath(); c.moveTo(28, -44); c.lineTo(52, -42); c.stroke(); disc(56, -42, 6, '#fff');
    c.fillStyle = '#b31f33'; c.beginPath(); c.moveTo(-48, 2); c.bezierCurveTo(-78, -20, -76, -56, -56, -62); c.bezierCurveTo(-40, -60, -48, -28, -18, -28); c.bezierCurveTo(20, -26, 40, -22, 58, -44); c.bezierCurveTo(74, -40, 64, -6, 44, 2); c.closePath(); c.fill();
    c.strokeStyle = '#eebb58'; c.lineWidth = 5; c.beginPath(); c.moveTo(-56, -62); c.bezierCurveTo(-40, -60, -48, -28, -18, -28); c.bezierCurveTo(20, -26, 40, -22, 58, -44); c.stroke(); c.beginPath(); c.moveTo(-66, 16); c.lineTo(50, 16); c.bezierCurveTo(78, 16, 82, -8, 68, -12); c.stroke(); c.lineWidth = 4; for (const x of [-34, 32]) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 16); c.stroke(); } c.restore();
    for (let i = 0; i < 26; i++) { const x = 66 - i * 2.2, y = 424 + Math.sin(i * 2.1) * (6 + i * 0.7) + i * 1.5; c.globalAlpha = 1 - i * 0.022; disc(x, y, 2 + ((i * 7) % 5) * 0.9, i % 2 ? '#ffe3a0' : '#f6c65c'); } c.globalAlpha = 1;
    // atap bersalju
    poly([[0, 590], [90, 560], [190, 588], [300, 555], [410, 585], [500, 560], [500, 700], [0, 700]], '#7b5290');
    const house = (x, y, s, wall, dark) => { poly([[x, y], [x + s, y], [x + s, 700], [x, 700]], wall); poly([[x + s * 0.6, y], [x + s, y], [x + s, 700], [x + s * 0.6, 700]], dark); c.fillStyle = dark; c.fillRect(x + s * 0.68, y - s * 0.62, s * 0.16, s * 0.4); c.fillStyle = '#fff'; c.fillRect(x + s * 0.65, y - s * 0.66, s * 0.22, s * 0.08); poly([[x, y], [x + s / 2, y - s * 0.6], [x + s, y]], wall); poly([[x - s * 0.14, y + s * 0.08], [x + s / 2, y - s * 0.68], [x + s * 1.14, y + s * 0.08], [x + s * 0.96, y + s * 0.1], [x + s / 2, y - s * 0.44], [x + s * 0.04, y + s * 0.1]], '#fbf3fa'); poly([[x + s / 2, y - s * 0.68], [x + s * 1.14, y + s * 0.08], [x + s * 0.96, y + s * 0.1], [x + s / 2, y - s * 0.44]], '#d9cbe6'); c.fillStyle = '#ffd57f'; for (const q of [0.18, 0.6]) c.fillRect(x + s * q, y + s * 0.18, s * 0.2, s * 0.26); };
    house(20, 610, 92, '#5a2f63', '#46234f'); house(376, 606, 100, '#5a2f63', '#46234f'); house(250, 622, 84, '#9c3a50', '#7b2a42'); house(130, 632, 104, '#3f3a78', '#302b60'); house(328, 654, 88, '#3f3a78', '#302b60'); house(-36, 656, 90, '#9c3a50', '#7b2a42'); house(440, 652, 90, '#9c3a50', '#7b2a42');
  },

  build(k) {
    const { seg, E, lerp, clamp, portrait: P } = k, T = k.THREE, PI = Math.PI, V = (...a) => new T.Vector3(...a);
    k.sky('#251a4e', '#7a4a90', '#f0ae8c');
    k.light({ key: '#ffe6cc', power: 2.3, from: [-5, 11, 10], sky: '#cbb8f2', ground: '#8a4a5c', fill: 1.0, size: 9, env: 0.35 });

    /* gabungkan mesh diam dalam satu grup: warna polos jadi satu mesh, sisanya per material */
    const bake = g => {
      g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), bags = new Map(), list = [];
      g.traverse(o => o.isMesh && !o.isInstancedMesh && list.push(o));
      for (const o of list) {
        const m = o.material, plain = m.isMeshStandardMaterial && !m.map && m.metalness < 0.1 && !m.transparent && m.emissive.r + m.emissive.g + m.emissive.b === 0, key = plain ? 'polos' : m.uuid;
        if (!bags.has(key)) bags.set(key, { m: plain ? new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 }) : m, p: [], n: [], u: [], c: [] });
        const b = bags.get(key), q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld)), a = q.attributes;
        for (const v of a.position.array) b.p.push(v); for (const v of a.normal.array) b.n.push(v); for (const v of a.uv.array) b.u.push(v);
        if (plain) for (let i = 0; i < a.position.count; i++) b.c.push(m.color.r, m.color.g, m.color.b);
        o.removeFromParent();
      }
      for (const b of bags.values()) { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); if (b.c.length) q.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); k.mesh(q, b.m, g); }
      return g;
    };
    const gold = k.mat('#e8b451', { metalness: 0.6, roughness: 0.32 });
    /* lapisan yang bergeser tanpa akhir: isi satu periode, disalin 3 kali */
    const layers = [];
    const loop = (z, period, speed, fill, shade) => { const row = k.group(k.scene, [0, 0, z]), one = k.group(row); fill(one); bake(one); one.children.forEach(m => (m.castShadow = m.receiveShadow = !!shade)); for (const s of [-1, 1]) { const q = one.clone(); q.position.x = s * period; row.add(q); } layers.push(t => { row.position.x = period / 2 - ((t * speed) % period); }); return row; };

    /* ---------- langit kertas ---------- */
    const skyTex = k.canvasTex(1024, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h), r = k.rng(5); [[0, '#1f1645'], [0.3, '#3a2670'], [0.5, '#7b4a90'], [0.64, '#d9828c'], [0.74, '#f8bd90'], [1, '#f8c79c']].forEach(s => g.addColorStop(...s)); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#fff3dc'; for (let i = 0; i < 260; i++) { const y = r() * h * 0.56; c.globalAlpha = (0.3 + r() * 0.7) * (1 - y / h / 0.6); c.beginPath(); c.arc(r() * w, y, 0.7 + r() * 1.5, 0, 7); c.fill(); } });
    skyTex.wrapS = T.RepeatWrapping; skyTex.repeat.x = 3;
    const dome = new T.Mesh(new T.CylinderGeometry(46, 46, 70, 48, 1, true), new T.MeshBasicMaterial({ map: skyTex, side: T.BackSide, toneMapped: false, depthWrite: false })); dome.position.y = 14; dome.renderOrder = -2; k.scene.add(dome);
    const ground = new T.Mesh(new T.CircleGeometry(46, 48), new T.MeshBasicMaterial({ toneMapped: false, map: k.canvasTex(512, 512, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); [[0, '#a68cc4'], [0.35, '#b38fbf'], [0.75, '#e0a3a4'], [1, '#f8c49a']].forEach(s => g.addColorStop(...s)); c.fillStyle = g; c.fillRect(0, 0, w, w); }) })); ground.rotation.x = -PI / 2; ground.position.y = -3.6; k.scene.add(ground);

    // bulan besar dengan lingkaran kertas berlapis
    const moonP = P ? [0.4, 9.0, -21] : [-6.4, 5.4, -21], mr = P ? 4.9 : 5.9, moon = k.group(k.scene, moonP);
    for (const [r, o, z] of [[1.62, 0.1, -0.9], [1.38, 0.13, -0.6], [1.17, 0.18, -0.3]]) { const m = new T.Mesh(new T.CircleGeometry(mr * r, 64), new T.MeshBasicMaterial({ color: '#ffd9b0', transparent: true, opacity: o, depthWrite: false, toneMapped: false })); m.position.z = z; m.renderOrder = -1; moon.add(m); }
    const face = k.canvasTex(512, 512, (c, w) => { const r = k.rng(9); c.fillStyle = '#f7e6bf'; c.fillRect(0, 0, w, w); c.fillStyle = '#fff6de'; c.beginPath(); c.arc(w * 0.56, w * 0.45, w * 0.47, 0, 7); c.fill(); for (let i = 0; i < 15; i++) { const x = r() * w, y = r() * w, q = 9 + r() * 34; c.fillStyle = '#f2dfb4'; c.beginPath(); c.arc(x, y, q, 0, 7); c.fill(); c.fillStyle = '#ead3a2'; c.beginPath(); c.arc(x, y, q, 2.4, 5.2); c.arc(x + q * 0.18, y + q * 0.14, q * 0.95, 5.1, 2.5, true); c.fill(); } });
    const md = new T.Mesh(new T.CircleGeometry(mr, 72), new T.MeshBasicMaterial({ map: face, toneMapped: false })); moon.add(md);

    // awan
    const cloudShape = () => { const s = new T.Shape(); s.moveTo(-1.7, 0); s.absarc(-1.2, 0.18, 0.5, -2.6, -4.9, true); s.absarc(-0.35, 0.5, 0.72, 2.9, 0.5, true); s.absarc(0.65, 0.35, 0.55, 2.0, 0.1, true); s.absarc(1.4, 0.12, 0.38, 1.9, -0.4, true); s.lineTo(1.7, -0.08); s.lineTo(-1.6, -0.08); return s; };
    const cs = cloudShape(), clouds = (z, period, speed, items) => loop(z, period, speed, g => items.forEach(([x, y, s, col]) => { const m = k.cut(cs, 0.12, col, g, [x, y, 0]); m.scale.set(s, s, 1); }));
    clouds(-17, 36, 0.35, [[-14, 3.0, 2.2, '#e88fa2'], [-3, 1.8, 2.6, '#f7a7a4'], [8, 3.6, 2.0, '#d884a6'], [15, 1.6, 2.5, '#fbb0a4']]);
    clouds(-11, 34, 0.7, [[-12, 1.0, 1.7, '#ffb896'], [-1, 0.6, 1.9, '#ffa98e'], [10, 1.3, 1.6, '#ffcba6'], [4, 7.4, 0.9, '#8a5fa6'], [-7, 8.6, 0.8, '#7d549c']]);

    // bukit berlapis dengan siluet cemara
    const hill = (z, y, amp, col, tree, speed, seed) => loop(z, 34, speed, g => {
      const r = k.rng(seed), f = x => y + Math.sin((x / 34) * 2 * PI * 2 + seed) * amp + Math.sin((x / 34) * 2 * PI * 5 + seed * 2) * amp * 0.3, pts = [[-17.05, -4]]; for (let i = 0; i <= 48; i++) { const x = -17 + (i * 34) / 48; pts.push([x, f(x)]); } pts[1][0] = -17.05; pts[pts.length - 1][0] = 17.05; pts.push([17.05, -4]); const q = k.cut(pts, 0.25, col, g).geometry.attributes.position;
      for (let i = 0; i < q.count; i += 3) if ([-1, 1].some(e => [0, 1, 2].every(n => q.getX(i + n) * e > 17.04))) for (const n of [1, 2]) q.setXYZ(i + n, q.getX(i), q.getY(i), q.getZ(i));   // buang sisi ujung agar sambungan tak terlihat
      for (let i = 0; i < 15; i++) { const x = i ? -16.4 + i * 2.2 + r() * 0.9 : 17, s = 0.7 + r() * 0.7, q = [];   // pohon pertama menutup sambungan strip
        for (let n = 0; n < 4; n++) q.push([(0.12 + n * 0.17) * s, (2 - n * 0.5) * s], [(0.05 + n * 0.13) * s, (2 - n * 0.5) * s]); k.cut([[0, 2.3 * s], ...q, [0.7 * s, 0], [-0.7 * s, 0], ...q.map(p => [-p[0], p[1]]).reverse()], 0.12, tree, g, [x, f(x) - 0.15, 0.1 + r() * 0.2]); }
    });
    hill(-14, 0.4, 0.7, '#b9709a', '#9a5a90', 0.55, 1); hill(-9.5, -0.5, 0.6, '#8c5a9e', '#684086', 0.9, 2.4); hill(-6, -1.3, 0.5, '#cdb4e0', '#4b3277', 1.3, 4.1);

    /* ---------- deretan atap rumah ---------- */
    const win = k.glow('#ffc766', 1.0), snowC = '#f1eafa';
    const house = (g, x, z, w, y, wall, side) => {
      const h = y + 3.6, d = 1.7, b = k.group(g, [x, -3.6, z]); if (side) b.rotation.y = PI / 2;
      const W = side ? d : w, D = side ? w : d, rise = W * 0.52, a = Math.atan2(rise, W / 2), len = Math.hypot(rise, W / 2) + 0.2;
      k.box(W, h, D, wall, b, [0, h / 2, 0]); k.cut([[-W / 2, 0], [W / 2, 0], [0, rise]], D, wall, b, [0, h, 0]);
      for (const s of [-1, 1]) { const q = (len / 2 - 0.02), c = [s * Math.cos(a) * q, h + rise - Math.sin(a) * q, 0]; const r1 = k.box(len, 0.08, D + 0.3, '#4a2a5c', b, [c[0], c[1] + 0.03, 0]); r1.rotation.z = -s * a; const r2 = k.box(len - 0.03, 0.13, D + 0.26, snowC, b, [c[0] + s * 0.03, c[1] + 0.14, 0]); r2.rotation.z = -s * a; }
      const cx = W * 0.27; k.box(0.26, 0.8, 0.26, '#a8566a', b, [cx, h + rise * 0.75, D * 0.18]); k.box(0.36, 0.12, 0.36, snowC, b, [cx, h + rise * 0.75 + 0.45, D * 0.18]);
      const pane = (px, py, pz, ry) => { const p = k.group(b, [px, py, pz]); p.rotation.y = ry; k.box(0.38, 0.5, 0.05, snowC, p); k.box(0.28, 0.4, 0.07, win, p); k.box(0.03, 0.4, 0.09, snowC, p); k.box(0.28, 0.03, 0.09, snowC, p); };
      if (side) for (const q of [-0.3, 0.3]) { pane(-W / 2 - 0.02, h - 0.55, q * w, -PI / 2); pane(-W / 2 - 0.02, h - 1.7, q * w, -PI / 2); }
      else { for (const q of [-0.24, 0.24]) { pane(q * W, h - 0.45, D / 2 + 0.02, 0); pane(q * W, h - 1.6, D / 2 + 0.02, 0); } const o = k.cyl(0.17, 0.17, 0.06, win, b, [0, h + rise * 0.36, D / 2], 16); o.rotation.x = PI / 2; }
    };
    const roofs = loop(-1.2, 17, 1.7, g => {
      [[-7.4, 0, 1.9, -0.7, '#5a3372', 0], [-5.2, -0.5, 2.0, -1.0, '#a63e56', 1], [-2.9, 0.1, 1.8, -0.35, '#40407f', 0], [-0.8, -0.4, 1.9, -0.95, '#7a3f73', 0], [1.5, 0, 2.2, -0.75, '#b0563f', 1], [3.9, -0.2, 1.7, -0.3, '#5a3372', 0], [6.1, 0.1, 2.0, -0.9, '#40407f', 1]].forEach(q => house(g, ...q));
      [[-6.3, 1.5], [-3.9, 1.4], [0.3, 1.5], [2.9, 1.3], [5.0, 1.5], [7.5, 1.2]].forEach(([x, z], i) => { for (let n = 0; n < 4; n++) { k.cone(0.75 - n * 0.16, 0.85, '#3c5f78', g, [x, -2.6 + n * 0.5 + (i % 3) * 0.25, z], 9); k.cone(0.56 - n * 0.13, 0.4, snowC, g, [x, -2.33 + n * 0.5 + (i % 3) * 0.25, z], 9); } });
    }, true);

    /* ---------- kereta, Sinterklas, rusa ---------- */
    const S = P ? 0.68 : 0.87, team = k.group(), sled = k.group(team), body = k.group(sled); body.scale.setScalar(1.12);
    const side = new T.Shape(); side.moveTo(-0.7, 0.2); side.bezierCurveTo(-1.02, 0.45, -1.12, 0.95, -0.9, 1.18); side.bezierCurveTo(-0.72, 1.24, -0.66, 1.05, -0.58, 0.9); side.bezierCurveTo(-0.42, 0.62, 0, 0.66, 0.25, 0.62); side.bezierCurveTo(0.52, 0.6, 0.58, 0.92, 0.84, 0.92); side.bezierCurveTo(1.06, 0.86, 0.95, 0.45, 0.6, 0.2);
    for (const z of [-0.38, 0.38]) {
      k.cut(side, 0.07, '#c0253a', body, [0, 0, z], 0.012);
      k.tube([[-0.9, 1.19, z], [-0.74, 1.13, z], [-0.58, 0.9, z], [-0.36, 0.69, z], [0, 0.645, z], [0.3, 0.63, z], [0.55, 0.78, z], [0.8, 0.94, z], [0.97, 0.84, z]], 0.034, gold, body, 28);
      k.tube([[-1.05, 0.06, z], [-0.6, 0, z], [0.3, 0, z], [0.85, 0.02, z], [1.2, 0.2, z], [1.22, 0.45, z], [1.05, 0.48, z], [1.02, 0.36, z]], 0.036, gold, body, 36);
      for (const x of [-0.5, 0.45]) k.cyl(0.028, 0.028, 0.24, gold, body, [x, 0.11, z], 8);
      const o = Math.sign(z) * 0.05; k.star(0.13, gold, body, [-0.06, 0.4, z + o]); for (const x of [-0.42, 0.32, 0.6]) k.ball(0.04, gold, body, [x, 0.4 + Math.abs(x) * 0.06, z + o], 8);
    }
    k.cut([[-0.68, 0.2], [-0.92, 0.8], [-0.7, 0.92], [-0.5, 0.5], [0.5, 0.45], [0.8, 0.78], [0.88, 0.6], [0.58, 0.2]], 0.7, '#8a1c33', body);
    // karung hadiah
    const sack = k.ball(0.4, '#a87443', body, [-0.55, 0.98, 0], 16); sack.scale.set(0.95, 1.1, 0.85); k.cyl(0.24, 0.31, 0.14, '#b98450', body, [-0.55, 1.36, 0], 14);
    const gift = (x, y, z, s, a, b, r) => { const g = k.group(body, [x, y, z]); g.rotation.set(0.2, r, r * 0.5); k.box(s, s, s, a, g); k.box(s * 1.03, s * 1.03, s * 0.2, b, g); k.box(s * 0.2, s * 1.03, s * 1.03, b, g); };
    gift(-0.62, 1.5, 0.12, 0.26, '#2f8a86', '#fff0cf', 0.4); gift(-0.44, 1.5, -0.12, 0.24, '#d9a441', '#c0253a', -0.5); gift(-0.72, 1.45, -0.16, 0.2, '#e58aa0', '#fff', 0.9); k.tube([[-0.36, 1.35, 0.14], [-0.32, 1.68, 0.16], [-0.24, 1.76, 0.16], [-0.17, 1.68, 0.16]], 0.03, '#fff', body, 12);
    // Sinterklas
    const san = k.group(body, [0.12, 0.55, 0]), red = '#d22f3d', skin = '#f2bd97';
    const tum = k.ball(0.31, red, san, [0, 0.26, 0], 18); tum.scale.set(1, 1.12, 1.02); const belt = k.mesh(new T.TorusGeometry(0.305, 0.042, 8, 24), '#2a1a24', san, [0, 0.2, 0]); belt.rotation.x = PI / 2; k.box(0.05, 0.12, 0.13, gold, san, [0.32, 0.2, 0]); k.box(0.06, 0.3, 0.09, '#ffffff', san, [0.27, 0.38, 0]).rotation.z = 0.35;
    k.ball(0.175, skin, san, [0.05, 0.69, 0], 16); const beard = k.ball(0.18, '#ffffff', san, [0.13, 0.57, 0], 16); beard.scale.set(0.85, 1.05, 1); for (const s of [-1, 1]) { const m = k.ball(0.065, '#ffffff', san, [0.225, 0.645, s * 0.055], 8); m.scale.set(0.8, 0.6, 1.2); k.ball(0.02, '#22151c', san, [0.2, 0.735, s * 0.065], 6); } k.ball(0.036, '#e58b77', san, [0.245, 0.69, 0], 8);
    const br = k.mesh(new T.TorusGeometry(0.16, 0.05, 8, 20), '#ffffff', san, [0.03, 0.8, 0]); br.rotation.set(PI / 2, 0.12, 0); const h1 = k.cone(0.165, 0.32, red, san, [-0.02, 0.95, 0], 16); h1.rotation.z = 0.25; const h2 = k.cone(0.085, 0.28, red, san, [-0.15, 1.08, 0], 12); h2.rotation.z = 1.15; k.ball(0.06, '#ffffff', san, [-0.28, 1.1, 0], 10);
    const arm = (p, a, b) => { const v = V(...b).sub(V(...a)), m = k.mesh(new T.CapsuleGeometry(0.085, v.length(), 4, 10), red, p, V(...a).add(V(...b)).multiplyScalar(0.5).toArray()); m.quaternion.setFromUnitVectors(V(0, 1, 0), v.clone().normalize()); const c = k.cyl(0.095, 0.095, 0.07, '#ffffff', p, b, 12); c.quaternion.copy(m.quaternion); k.ball(0.078, '#2f6d6a', p, V(...b).add(v.setLength(0.09)).toArray(), 10); };
    arm(san, [0.02, 0.45, -0.24], [0.4, 0.34, -0.2]); bake(body);
    const wave = k.group(body, [0.14, 1.0, 0.27]); arm(wave, [0, 0, 0], [0.06, 0.34, 0.12]); bake(wave);

    const fur = '#a8693f', herd = [[2.05, -0.4], [2.05, 0.4], [3.3, -0.39], [3.3, 0.39], [4.5, 0]].map(([o, z], i) => {
      const g = k.group(team), b = k.group(g), f = i % 2 ? '#9c5f39' : fur; b.position.z = 0;
      const t1 = k.mesh(new T.CapsuleGeometry(0.165, 0.44, 5, 14), f, b, [-0.02, 0.8, 0]); t1.rotation.z = PI / 2 + 0.05; k.ball(0.19, f, b, [0.22, 0.82, 0], 14); const bel = k.ball(0.14, '#dcb48a', b, [0.02, 0.725, 0], 12); bel.scale.set(1.9, 0.75, 0.9);
      const n = k.cyl(0.075, 0.14, 0.42, f, b, [0.4, 1.03, 0], 12); n.rotation.z = -0.55; const ch = k.ball(0.105, '#ecd0ab', b, [0.37, 0.88, 0], 10); ch.scale.set(0.9, 1.35, 0.8);
      const hd = k.ball(0.125, f, b, [0.56, 1.25, 0], 14); hd.scale.set(1.2, 0.95, 0.9); const mz = k.ball(0.08, '#ecd0ab', b, [0.7, 1.195, 0], 12); mz.scale.set(1.35, 0.85, 0.95);
      const last = i === 4; k.ball(last ? 0.062 : 0.035, last ? k.glow('#ff2a22', 1.6) : '#2a1614', b, [0.805, 1.215, 0], 10);
      for (const s of [-1, 1]) {
        k.ball(0.022, '#1d0f12', b, [0.63, 1.29, s * 0.092], 8); const e = k.cone(0.045, 0.17, f, b, [0.47, 1.33, s * 0.14], 8); e.rotation.set(s * 1.1, 0, 0.5);
        const A = [[0.52, 1.34, s * 0.05], [0.44, 1.52, s * 0.14], [0.45, 1.7, s * 0.24], [0.56, 1.86, s * 0.27]]; k.tube(A, 0.022, '#5b3527', b, 14); k.tube([[0.44, 1.52, s * 0.14], [0.56, 1.6, s * 0.16], [0.62, 1.7, s * 0.17]], 0.017, '#5b3527', b, 6); k.tube([[0.45, 1.7, s * 0.24], [0.33, 1.8, s * 0.27], [0.3, 1.9, s * 0.28]], 0.016, '#5b3527', b, 6);
        k.ball(0.035, gold, b, [0.4, 0.86, s * 0.12], 8);
      }
      const tl = k.cone(0.07, 0.2, '#fff6e6', b, [-0.42, 0.9, 0], 8); tl.rotation.z = 0.9;
      const col = k.mesh(new T.TorusGeometry(0.135, 0.03, 8, 20), '#d22f3d', b, [0.34, 0.95, 0]); col.rotation.set(0, PI / 2, 0); col.rotation.x = 0.95; k.ball(0.045, gold, b, [0.46, 0.82, 0], 8);
      const bl = k.cyl(0.182, 0.182, 0.22, '#d22f3d', b, [-0.05, 0.808, 0], 18); bl.rotation.z = PI / 2; for (const x of [-0.17, 0.07]) { const r = k.mesh(new T.TorusGeometry(0.182, 0.014, 6, 22), gold, b, [x, 0.808, 0]); r.rotation.y = PI / 2; }
      bake(b); return { g, o, z, i };
    });
    const noseHalo = k.halo('#ff5a48', 0.75, herd[4].g, [0.84, 1.215, 0], 0.5);
    // kaki: dua InstancedMesh (atas dan bawah)
    const legU = new T.CylinderGeometry(0.075, 0.045, 0.34, 8); legU.translate(0, -0.16, 0);
    const lowG = k.group(null || k.scene), lw = k.cyl(0.04, 0.03, 0.32, fur, lowG, [0, -0.15, 0], 8); k.cyl(0.036, 0.05, 0.08, '#2f1c1a', lowG, [0, -0.33, 0], 8); bake(lowG); const lowMesh = lowG.children[0]; k.scene.remove(lowG);
    const iU = new T.InstancedMesh(legU, k.mat(fur), 20), iL = new T.InstancedMesh(lowMesh.geometry, lowMesh.material, 20); for (const m of [iU, iL]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; team.add(m); }

    /* ---------- lintasan ---------- */
    const home = P ? V(-1.6, 5.9, 0) : V(-4.35, 3.75, 0), D = V(0.96, 0.15, 0.24).normalize(), px = P ? 0.42 : 0.92;
    const curve = new T.CatmullRomCurve3([V(24 * px, -3, -19), V(13 * px, 3.5, -18), V(3 * px, 7.5, -16.5), V(-7 * px, P ? 10 : 8.6, -14), V(-12.5 * px, P ? 8.5 : 7, -8.5), V(-10.5 * px, P ? 6 : 4.2, -2.6), home.clone().addScaledVector(D, -2.6), home, ...[1.6, 3.2, 4.8, 7].map(q => home.clone().addScaledVector(D, q))], false, 'centripetal');
    curve.arcLengthDivisions = 500; const len = curve.getLength(), uHome = 1 - 7 / len, t0 = 1.15, t1 = 5.3;
    const uAt = t => uHome * E.sine(clamp((t - t0) / (t1 - t0))) ** 0.92;
    const p0 = V(), tan = V(), tan2 = V(), eu = new T.Euler(0, 0, 0, 'YZX');
    /* posisi dan arah sebuah titik pada jarak "o" di depan kereta */
    const place = (t, o, obj) => {
      const u = clamp(uAt(t) + (o * S) / len, 0, 0.9995); curve.getPointAt(u, p0); const live = seg(t, 4.8, 6);
      p0.y += Math.sin(t * 1.5 - o * 0.35) * 0.09 * live; p0.x += Math.sin(t * 0.6) * 0.1 * live;
      if (obj) { curve.getTangentAt(u, tan); curve.getTangentAt(Math.min(0.9995, u + 0.03), tan2); const y1 = Math.atan2(-tan.z, tan.x); let dy = Math.atan2(-tan2.z, tan2.x) - y1; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); eu.set(clamp(-dy * 1.1, -0.6, 0.6), y1, Math.asin(tan.y) * 0.8 + Math.sin(t * 1.5 - o * 0.35) * 0.03 * live); obj.quaternion.setFromEuler(eu); obj.position.copy(p0); obj.scale.setScalar(S); }
      return p0;
    };
    // tali kekang: pita tipis yang mengikuti lintasan
    const RN = 26, rg = new T.BufferGeometry(), rp = new Float32Array(RN * 2 * 2 * 3), ri = []; for (let s = 0; s < 2; s++) for (let j = 0; j < RN - 1; j++) { const a = (s * RN + j) * 2; ri.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } rg.setAttribute('position', new T.BufferAttribute(rp, 3)); rg.setIndex(ri);
    const reins = new T.Mesh(rg, new T.MeshBasicMaterial({ color: '#f0bd59', side: T.DoubleSide })); reins.frustumCulled = false; k.scene.add(reins);
    const probe = new T.Object3D(), M = new T.Matrix4(), M2 = new T.Matrix4(), q0 = V();

    // jejak kilau emas
    const NS = 320, rnd = k.rng(33), sp = Array.from({ length: NS }, () => [rnd(), rnd() - 0.5, rnd() - 0.5, rnd() - 0.5, 1.4 + rnd() * 1.8]), sg = new T.BufferGeometry(), sP = new Float32Array(NS * 3), sC = new Float32Array(NS * 4); sg.setAttribute('position', new T.BufferAttribute(sP, 3)); sg.setAttribute('color', new T.BufferAttribute(sC, 4));
    const starTex = k.canvasTex(64, 64, (c, w) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(0.2, 'rgba(255,255,255,.7)'); g.addColorStop(0.5, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * PI) / 4, r = i % 2 ? 4 : 30; c.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } c.fill(); });
    const spark = new T.Points(sg, new T.PointsMaterial({ map: starTex, size: 0.36, vertexColors: true, transparent: true, depthWrite: false, toneMapped: false })); spark.frustumCulled = false; k.scene.add(spark);
    const trail = t => sp.forEach(([o, a, b, c, L], i) => {
      const n = Math.floor((t - o * L) / L), te = (n + o) * L, age = t - te, live = te > t0 + 0.1 ? 1 : 0, p = place(te, -1.0), v = seg(te, 4.4, 5.4), q = 0.25 + age * 0.45;
      sP[i * 3] = p.x + a * q - age * 1.5 * v; sP[i * 3 + 1] = p.y + 0.3 * S + b * q - age * 0.22 - age * 0.12 * v; sP[i * 3 + 2] = p.z + c * q - age * 0.3 * v;
      const f = live * Math.sin(PI * Math.min(1, (age / L) * 0.86 + 0.14)) * (0.65 + 0.35 * Math.sin(t * 11 + i)); sC[i * 4] = 1; sC[i * 4 + 1] = 0.66 + (i % 4) * 0.1; sC[i * 4 + 2] = 0.12 + (i % 4) * 0.17; sC[i * 4 + 3] = f;
    });

    /* ---------- surat berparasut ---------- */
    const [w, h] = P ? [4.15, 3.15] : [4.6, 3.65], E1 = P ? V(0, 3.55, 1) : V(2.95, 4.1, 0.8), letter = k.group();
    const msg = k.message(w, h, { bg: '#fff1d6', ink: '#3a2350', accent: '#b01f35', pad: 0.12, decor: (c, W, H) => { const q = Math.min(W, H); c.strokeStyle = '#b01f35'; c.lineWidth = q * 0.012; c.strokeRect(q * 0.04, q * 0.04, W - q * 0.08, H - q * 0.08); c.strokeStyle = '#dca548'; c.lineWidth = q * 0.006; c.strokeRect(q * 0.062, q * 0.062, W - q * 0.124, H - q * 0.124); c.fillStyle = '#dca548'; for (const x of [0.04, 1]) for (const y of [0.04, 1]) { const X = x === 1 ? W - q * 0.05 : q * 0.05, Y = y === 1 ? H - q * 0.05 : q * 0.05; c.beginPath(); for (let n = 0; n < 10; n++) { const a = -PI / 2 + (n * PI) / 5, r = q * (n % 2 ? 0.018 : 0.042); c.lineTo(X + Math.cos(a) * r, Y + Math.sin(a) * r); } c.fill(); } } }, letter);
    const back = new T.Mesh(msg.geometry, new T.MeshStandardMaterial({ color: '#e9cfa0', side: T.BackSide, roughness: 0.9 })); letter.add(back);
    const rod = () => { const g = k.group(letter), a = k.cyl(0.1, 0.1, w + 0.3, '#8a1c33', g, [0, 0, 0], 16); a.rotation.z = PI / 2; for (const s of [-1, 1]) { k.ball(0.14, gold, g, [s * (w / 2 + 0.2), 0, 0], 12); const r = k.cyl(0.125, 0.125, 0.08, gold, g, [s * (w / 2 - 0.02), 0, 0], 14); r.rotation.z = PI / 2; } return bake(g); };
    const top = rod(), bot = rod(); bot.position.z = 0.02;
    const cr = P ? 0.95 : 1.15, cyY = P ? 0.78 : 1.15, chute = k.group(letter, [0, cyY, 0]);
    const gore = k.canvasTex(512, 64, (c, W, H) => { for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#fff0d4' : '#c8293c'; c.fillRect((i * W) / 12, 0, W / 12 + 1, H); } c.fillStyle = '#e8b451'; c.fillRect(0, H - 6, W, 6); });
    const cg = new T.SphereGeometry(cr, 48, 12, 0, PI * 2, 0, PI * 0.47), cp = cg.attributes.position; for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), z = cp.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z) / cr; const q = 1 + 0.05 * r * Math.abs(Math.sin(a * 6)); cp.setXYZ(i, x * q, cp.getY(i) * 0.72, z * q); } cg.computeVertexNormals();
    k.mesh(cg, new T.MeshStandardMaterial({ map: gore, side: T.DoubleSide, roughness: 0.75 }), chute); k.ball(0.07, gold, chute, [0, cr * 0.73, 0], 10);
    const ln = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * PI, x = Math.cos(a) * cr, s = Math.sign(x) || 1; ln.push(V(x, cr * 0.07, Math.sin(a) * cr), V(s * (w / 2 - 0.25), -cyY + 0.08, 0)); }
    chute.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(ln), new T.LineBasicMaterial({ color: '#fbe3b4' })));
    const gp = msg.geometry.attributes.position, gu = msg.geometry.attributes.uv;
    const unroll = f => { const y = h / 2 - h; for (const i of [0, 1]) gp.setY(i, 0); for (const i of [2, 3]) { gp.setY(i, -h * f); gu.setY(i, 1 - f); } gp.needsUpdate = gu.needsUpdate = true; bot.position.y = -h * f; };

    /* ---------- sampul yang tergulung ---------- */
    const CH = 7, NR = 170, cg2 = new T.PlaneGeometry(5, CH, 1, NR), c2p = cg2.attributes.position, c2n = cg2.attributes.normal, cov = k.group(k.scene, [0, 0, 5]);
    const f1 = new T.Mesh(cg2, new T.MeshBasicMaterial({ map: k.coverTex, toneMapped: false })), f2 = new T.Mesh(cg2, new T.MeshStandardMaterial({ side: T.BackSide, roughness: 0.9, map: k.canvasTex(256, 256, (c, W) => { c.fillStyle = '#fbe9cd'; c.fillRect(0, 0, W, W); c.fillStyle = '#e9b9a0'; for (let i = 0; i < 8; i++) c.fillRect(i * 32, 0, 9, W); }) })); f1.frustumCulled = f2.frustumCulled = false; f2.castShadow = true; cov.add(f1, f2);
    const rail = k.group(cov, [0, CH, 0]), rb = k.cyl(0.09, 0.09, 5.2, '#8a1c33', rail, [0, 0, 0], 14); rb.rotation.z = PI / 2; for (const s of [-1, 1]) k.ball(0.14, gold, rail, [s * 2.62, 0, 0], 12); bake(rail);
    const roll = L => { const th = 0.035, r0 = 0.17, R = Math.sqrt(r0 * r0 + (L * th) / PI); for (let i = 0; i < c2p.count; i++) { const s = CH * (1 - Math.floor(i / 2) / NR); if (s >= L) { c2p.setY(i, s); c2p.setZ(i, 0); c2n.setXYZ(i, 0, 0, 1); } else { const r = Math.sqrt(Math.max(1e-4, R * R - ((L - s) * th) / PI)), a = ((2 * PI) / th) * (R - r); c2p.setY(i, L - r * Math.sin(a)); c2p.setZ(i, R - r * Math.cos(a)); c2n.setXYZ(i, 0, Math.sin(a), Math.cos(a)); } } c2p.needsUpdate = c2n.needsUpdate = true; };

    const snow = k.snow(260, [16, 11, 10], [0, 3.6, 1], { speed: 0.5, dot: 0.08, color: '#fff4ea' });
    const end = P ? { look: [0, 3.75, 0.6], dir: [0, 0.07, 1], fit: [5.15, 8.7] } : { look: [0, 3.3, 0.4], dir: [0, 0.07, 1], fit: [12.0, 7.5] };
    return {
      duration: 7.2, sway: 0.05,
      shots: [
        { t: 0, look: [0, 3.5, 5], dir: [0, 0, 1], fit: [5.6, 7.7] }, { t: 1.0, look: [0, 3.5, 5], dir: [0, 0, 1], fit: [5.6, 7.7] },
        P ? { t: 2.7, look: [0, 5.2, -4], dir: [0.1, 0.02, 1], fit: [8, 13] } : { t: 2.7, look: [-3, 4.6, -4], dir: [0.16, 0.02, 1], fit: [16, 10] },
        P ? { t: 4.5, look: [-1.5, 5.6, -1.5], dir: [0.22, 0.0, 1], fit: [6.6, 9] } : { t: 4.4, look: [-4.6, 4.3, -1.5], dir: [0.35, 0.0, 1], fit: [11, 7] }, { t: 6.8, ...end }],
      update(t) {
        const L = CH * seg(t, 0.7, 2.3, E.io); roll(L); cov.position.y = 7.5 * seg(t, 2.0, 2.9, E.in); cov.visible = t < 2.9;
        layers.forEach(f => f(t)); md.rotation.z = Math.sin(t * 0.05) * 0.1;
        // rombongan
        place(t, 0, sled); wave.rotation.set(Math.sin(t * 6) * 0.35, 0, 0.1); team.visible = reins.visible = t > t0;
        herd.forEach(({ g, o, z, i }) => {
          const f = t * 8.5 - i * 0.9; probe.position.set(0, 0, 0); place(t, o, g); g.translateZ(z * S); g.translateY((0.07 * Math.sin(f) - 0.05) * S); g.rotateZ(Math.cos(f) * 0.05); g.updateMatrix();
          [[0.2, 1], [0.2, -1], [-0.27, 1], [-0.27, -1]].forEach(([x, s], n) => {
            const hind = n > 1, ph = f + (hind ? 2.5 : 0) + s * 0.35, a = (hind ? -0.15 : 0.3) + Math.sin(ph) * 0.8, b = -(0.2 + 0.95 * Math.max(0, Math.cos(ph)));
            M.makeRotationZ(a).setPosition(x, 0.74, s * 0.095).premultiply(g.matrix); iU.setMatrixAt(i * 4 + n, M); M2.makeRotationZ(b).setPosition(0, -0.31, 0); iL.setMatrixAt(i * 4 + n, M.multiply(M2));
          });
        });
        iU.instanceMatrix.needsUpdate = iL.instanceMatrix.needsUpdate = true; noseHalo.material.opacity = 0.42 + 0.14 * Math.sin(t * 5);
        for (let j = 0; j < RN; j++) { const o = lerp(0.62, 4.75, j / (RN - 1)); place(t, o, probe); probe.updateMatrix(); const y = lerp(0.98, 0.86, clamp(j / 6)) - 0.05 * Math.sin(clamp(j / 8) * PI), side = lerp(0.24, 0.62, clamp(j / 7)) * (1 - 0.66 * clamp((o - 3.5) / 0.8)); for (let s = 0; s < 2; s++) for (let v = 0; v < 2; v++) { q0.set(0, y + v * 0.045, (s ? -1 : 1) * side).applyMatrix4(probe.matrix).toArray(rp, ((s * RN + j) * 2 + v) * 3); } }
        rg.attributes.position.needsUpdate = true; trail(t); sg.attributes.position.needsUpdate = sg.attributes.color.needsUpdate = true;
        // surat
        const a = seg(t, 4.3, 6.0, E.io), idle = seg(t, 5.8, 7); letter.visible = t > 4.3; const from = place(Math.min(t, 6), -0.4).clone(); from.y += 0.9 * S;
        letter.position.lerpVectors(from, E1, a); letter.position.y += Math.sin(a * PI) * 1.1 + Math.sin(t * 1.3) * 0.06 * idle; letter.position.z += Math.sin(a * PI) * 0.8;
        letter.scale.setScalar(lerp(0.1, 1, a)); letter.rotation.z = Math.sin(t * 1.15) * 0.018 * idle + Math.sin(a * PI * 3) * 0.16 * (1 - a); unroll(Math.max(0.004, seg(t, 5.7, 6.8, E.io))); chute.scale.setScalar(Math.max(0.05, seg(t, 4.35, 5.1, E.spring))); chute.rotation.z = Math.sin(t * 1.15 + 0.8) * 0.02 * idle;
        snow.material.opacity = 0.35 + 0.5 * seg(t, 1, 3);
      }
    };
  }
});
