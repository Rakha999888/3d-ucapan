/* Malam Betlehem: sampul terbuka seperti altar lipat tiga. Dua sayap membuka ke samping, bagian tengah rebah menjadi jalan pasir
   menuju kandang. Bintang melintas, berhenti di atas kandang, lalu gulungan perkamen terbuka. */
Kartu.register({
  id: 'betlehem', name: 'Malam Betlehem', opening: 'Altar lipat terbuka ke malam Betlehem', tune: 'silent', bg: '#17133a',
  defaults: { to: 'Untuk Ayah dan Ibu', message: 'Selamat Natal. Semoga damai yang lahir di malam kudus tinggal di hati dan rumah kita.', from: 'Peluk hangat, anak-anakmu' },

  cover(c, w, h) {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#120f33'); sky.addColorStop(0.5, '#33296b'); sky.addColorStop(0.8, '#8a5a78'); sky.addColorStop(1, '#c98d62');
    c.fillStyle = sky; c.fillRect(0, 0, w, h);
    c.fillStyle = '#f7e6bd';
    for (let i = 0; i < 70; i++) { c.globalAlpha = 0.25 + (i % 5) * 0.12; c.beginPath(); c.arc((i * 137.5) % w, (i * 61.7) % 400, 1 + (i % 3) * 0.7, 0, 7); c.fill(); }
    c.globalAlpha = 1;

    // berkas cahaya dari bintang ke kandang
    const beam = c.createLinearGradient(0, 270, 0, 600); beam.addColorStop(0, 'rgba(255,226,150,.75)'); beam.addColorStop(1, 'rgba(255,214,130,.12)');
    c.fillStyle = beam; c.beginPath(); c.moveTo(246, 270); c.lineTo(254, 270); c.lineTo(352, 610); c.lineTo(148, 610); c.fill();

    // rumah beratap datar, sisi kanan lebih gelap
    const house = (x, y, a, b, wall, shade, dome) => {
      c.fillStyle = wall; c.fillRect(x, y - b, a, b); c.fillStyle = shade; c.fillRect(x + a * 0.68, y - b, a * 0.32, b);
      if (dome) { c.fillStyle = wall; c.beginPath(); c.arc(x + a / 2, y - b, a * 0.33, Math.PI, 0); c.fill(); }
      c.fillStyle = shade; c.fillRect(x - 4, y - b - 7, a + 8, 9);
      c.fillStyle = '#ffcf70'; c.beginPath(); c.roundRect(x + a * 0.2, y - b * 0.7, 13, 22, [7, 7, 0, 0]); c.fill(); c.beginPath(); c.roundRect(x + a * 0.46, y - b * 0.7, 13, 22, [7, 7, 0, 0]); c.fill();
    };
    house(-10, 520, 78, 110, '#5d4678', '#48365f'); house(60, 520, 70, 78, '#6b5080', '#503c66', true); house(372, 520, 66, 88, '#6b5080', '#503c66', true); house(430, 520, 90, 128, '#5d4678', '#48365f');
    const dune = (y, a, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); c.lineTo(0, y); c.bezierCurveTo(140, y - a, 330, y + a, w, y - a * 0.6); c.lineTo(w, h); c.fill(); };
    dune(520, 34, '#a87058');
    const palm = (x, y, s, dir) => {
      c.strokeStyle = '#33244c'; c.lineWidth = s * 0.09; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dir * s * 0.1, y - s * 0.6, x + dir * s * 0.3, y - s); c.stroke();
      c.fillStyle = '#33244c';
      for (let i = 0; i < 7; i++) { const a = -Math.PI * 1.08 + (i * Math.PI * 1.16) / 6, X = x + dir * s * 0.3, Y = y - s, ex = X + Math.cos(a) * s * 0.6, ey = Y + Math.sin(a) * s * 0.36 + s * 0.12; c.beginPath(); c.moveTo(X, Y); c.quadraticCurveTo((X + ex) / 2, Y - s * 0.3, ex, ey); c.quadraticCurveTo((X + ex) / 2, Y - s * 0.08, X, Y); c.fill(); }
    };
    palm(70, 575, 150, 1); palm(445, 570, 130, -1);

    // kandang
    c.fillStyle = '#2b1c34'; c.fillRect(162, 505, 176, 105); c.beginPath(); c.moveTo(150, 520); c.lineTo(250, 450); c.lineTo(350, 520); c.fill();
    const glow = c.createRadialGradient(250, 590, 5, 250, 590, 95); glow.addColorStop(0, '#ffe09a'); glow.addColorStop(1, 'rgba(255,190,90,0)'); c.fillStyle = glow; c.fillRect(162, 505, 176, 105);
    c.fillStyle = '#6b422c'; for (const x of [156, 330]) c.fillRect(x, 500, 14, 112);
    c.fillStyle = '#8c5a38'; c.beginPath(); c.moveTo(130, 520); c.lineTo(250, 440); c.lineTo(370, 520); c.lineTo(360, 532); c.lineTo(250, 460); c.lineTo(140, 532); c.fill();
    const doll = (x, s, robe) => { c.strokeStyle = '#ffd98a'; c.lineWidth = 3; c.beginPath(); c.arc(x, 612 - s * 0.86, s * 0.23, 0, 7); c.stroke(); c.fillStyle = robe; c.beginPath(); c.moveTo(x - s * 0.33, 612); c.quadraticCurveTo(x - s * 0.24, 612 - s * 1.12, x, 612 - s * 1.1); c.quadraticCurveTo(x + s * 0.24, 612 - s * 1.12, x + s * 0.33, 612); c.fill(); c.fillStyle = '#e2ab80'; c.beginPath(); c.arc(x, 612 - s * 0.84, s * 0.13, 0, 7); c.fill(); };
    doll(207, 74, '#4f74b8'); doll(294, 84, '#8a4a3a');
    c.fillStyle = '#7a4d30'; c.beginPath(); c.moveTo(226, 588); c.lineTo(276, 588); c.lineTo(268, 612); c.lineTo(234, 612); c.fill();
    c.fillStyle = '#fff3d6'; c.beginPath(); c.ellipse(251, 586, 20, 9, 0, 0, 7); c.fill();
    dune(622, 20, '#d9a26a'); dune(664, -14, '#e8bd84');

    // bintang bersudut delapan
    const star = (x, y, R, r, n, rot) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
    const hal = c.createRadialGradient(250, 262, 4, 250, 262, 95); hal.addColorStop(0, 'rgba(255,226,150,.8)'); hal.addColorStop(1, 'rgba(255,226,150,0)'); c.fillStyle = hal; c.fillRect(150, 165, 200, 200);
    c.fillStyle = '#f3c462'; star(250, 262, 36, 10, 4, Math.PI / 4); c.fillStyle = '#fff0c0'; star(250, 262, 62, 11, 4, Math.PI / 2);
    // bingkai emas
    c.strokeStyle = '#d9a94e'; c.lineWidth = 5; c.beginPath(); c.roundRect(15, 15, w - 30, h - 30, [150, 150, 6, 6]); c.stroke();
    c.lineWidth = 1.5; c.beginPath(); c.roundRect(24, 24, w - 48, h - 48, [142, 142, 3, 3]); c.stroke();
    c.fillStyle = '#ffe9b8'; c.textAlign = 'center'; c.font = '64px "Yeseva One", Georgia, serif'; c.fillText('Malam', 250, 112); c.fillText('Kudus', 250, 176);
  },

  build(k) {
    const { seg, E, THREE: T } = k, W = 5, H = 7;
    k.sky('#0d0b2b', '#2b2260', '#7c5478', '#a06f63');
    k.scene.fog = new T.Fog('#4a3568', 17, 40);
    k.light({ key: '#cfd0ff', power: 1.7, from: [-5, 9, 8], sky: '#8f8ae0', ground: '#7a5236', fill: 1.15, size: 8, env: 0.3 });
    const live = o => { o.userData.live = true; return o; };

    /* gabungkan mesh diam dalam satu grup per material supaya ringan */
    const bake = g => {
      g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), sets = new Map(), old = [];
      (function walk(o) { for (const c of o.children) { if (c.userData.live) continue; if (c.isMesh) { const key = c.material.uuid + c.castShadow; if (!sets.has(key)) sets.set(key, []); sets.get(key).push(c); old.push(c); } walk(c); } })(g);
      for (const list of sets.values()) {
        const P = [], N = [], U = [];
        for (const m of list) { const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); q.applyMatrix4(inv.clone().multiply(m.matrixWorld)); for (const [arr, n] of [[P, 'position'], [N, 'normal'], [U, 'uv']]) for (const v of q.attributes[n].array) arr.push(v); }
        const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
        const m = new T.Mesh(geo, list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = true; g.add(m);
      }
      old.forEach(m => { m.parent.remove(m); m.geometry.dispose(); }); return g;
    };

    /* ---- tanah dan bukit pasir ---- */
    const sand = '#c08f5c', sandDark = '#8f6656';
    const floor = k.mesh(new T.CircleGeometry(15, 64), sand, k.scene, [0, -0.03, 1]); floor.rotation.x = -Math.PI / 2;
    const dunes = [[-5.5, -5.5, 5, 1.7, 2.4, sandDark, 1.5], [5.2, -6, 6, 2.0, 2.4, sandDark, 1.6], [0, -7.5, 7, 1.6, 2, sandDark, 1.7], [3.7, -2.9, 2.9, 0.85, 1.3, sand, 2.0], [-4.6, -2.4, 2.6, 0.6, 1.4, sand, 2.1], [-6.5, 1.5, 2.6, 0.5, 2, sand, 2.2], [6.8, 1.2, 2.6, 0.5, 2, sand, 2.2]]
      .map(([x, z, a, b, d, col, at]) => { const m = k.ball(1, col, k.scene, [x, -0.06, z], 32); m.scale.set(a, b, d); return [m, b, at]; });

    /* ---- bintang kecil di langit ---- */
    const R = k.rng(5), skies = [0, 1].map(j => {
      const p = []; for (let i = 0; i < 130; i++) { const a = -Math.PI * (0.02 + 0.96 * R()), e = 0.02 + R() * 0.75; p.push(Math.cos(a) * Math.cos(e) * 34, Math.sin(e) * 34, Math.sin(a) * Math.cos(e) * 34); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
      const dot = k.canvasTex(32, 32, c => { const q = c.createRadialGradient(16, 16, 0, 16, 16, 16); q.addColorStop(0, '#fff'); q.addColorStop(0.35, 'rgba(255,240,205,.8)'); q.addColorStop(1, 'rgba(255,240,205,0)'); c.fillStyle = q; c.fillRect(0, 0, 32, 32); });
      const m = new T.PointsMaterial({ map: dot, size: 0.32 + j * 0.16, transparent: true, depthWrite: false, fog: false, toneMapped: false }); k.scene.add(new T.Points(g, m)); return m;
    });

    /* ---- sampul: sayap kiri, sayap kanan, bagian tengah ---- */
    const inner = k.canvasTex(256, 1434, (c, w, h) => {
      c.fillStyle = '#2f2864'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9a94e'; c.lineWidth = 9; c.strokeRect(14, 14, w - 28, h - 28); c.lineWidth = 3; c.strokeRect(28, 28, w - 56, h - 56);
      c.fillStyle = '#e7bd66'; for (let y = 0; y < 11; y++) for (let x = 0; x < 2; x++) { const X = 82 + x * 92, Y = 100 + y * 124 + x * 62; if (Y > h - 70) continue; c.beginPath(); for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, q = i % 2 ? 6 : i % 4 ? 15 : 26; c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } c.fill(); }
    });
    const road = k.canvasTex(256, 716, (c, w, h) => {
      c.fillStyle = '#d6a76e'; c.fillRect(0, 0, w, h); const r = k.rng(9);
      for (let i = 0; i < 700; i++) { c.fillStyle = r() > 0.5 ? 'rgba(255,226,170,.35)' : 'rgba(120,74,44,.22)'; c.fillRect(r() * w, r() * h, 2 + r() * 4, 2); }
      c.strokeStyle = 'rgba(130,82,50,.4)'; c.lineWidth = 3; for (let y = 20; y < h; y += 38) { c.beginPath(); for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * 0.03 + y) * 8); c.stroke(); }
    });
    const back = (p, w, tex, m = {}) => { const q = k.plane(w, H, tex, p, [0, 0, -0.014], { lit: true, ...m }); q.rotation.y = Math.PI; return q; };
    const wings = [-1, 1].map(s => {
      const hinge = k.group(k.scene, [(s * W) / 2, 0, 0]), u = s < 0 ? 0 : 0.75, p = k.cover(W / 4, H, hinge, [(-s * W) / 8, H / 2, 0], [u, 0, u + 0.25, 1], '#d9a94e'); back(p, W / 4, inner); return hinge;
    });
    const mid = k.group(k.scene, [0, 0, 0]), midP = k.cover(W / 2, H, mid, [0, H / 2, 0], [0.25, 0, 0.75, 1], '#d6a76e'); back(midP, W / 2, road);
    // tiang engsel dengan bola emas
    const posts = k.group(); for (const s of [-1, 1]) { k.cyl(0.045, 0.045, 6.9, k.gold(), posts, [s * 2.5, 3.45, -0.07], 10); k.box(0.3, 0.14, 0.3, '#7a4a30', posts, [s * 2.5, 0.05, -0.17]); } bake(posts);

    /* ---- benda yang berdiri dari pasir ---- */
    const pops = [], pop = (x, z, at, y = 0) => { const g = k.group(k.scene, [x, y, z]); pops.push([g, at]); return g; };
    const winMat = new T.MeshStandardMaterial({ color: '#6b4a30', emissive: '#ffb648', emissiveIntensity: 0 });
    const arch = (w, h) => { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h - w / 2); s.absarc(0, h - w / 2, w / 2, 0, Math.PI); s.closePath(); return s; };
    const house = (g, x, z, w, h, d, col, o = {}) => {
      k.box(w, h, d, col, g, [x, h / 2, z]); const rim = o.rim || '#e0b384';
      for (const s of [-1, 1]) { k.box(w + 0.1, 0.13, 0.07, rim, g, [x, h + 0.03, z + (s * d) / 2]); k.box(0.07, 0.13, d, rim, g, [x + (s * w) / 2, h + 0.03, z]); }
      if (o.dome) { const q = k.mesh(new T.SphereGeometry(w * 0.33, 18, 9, 0, 6.3, 0, Math.PI / 2), rim, g, [x, h, z]); q.scale.y = 0.95; }
      k.cut(arch(0.26, 0.5), 0.05, '#5b3626', g, [x + (o.door ?? -0.22) * w, 0, z + d / 2 + 0.02]);
      for (const [u, v] of o.win || [[0.2, 0.55]]) { k.cut(arch(0.24, 0.36), 0.03, rim, g, [x + u * w, v * h - 0.03, z + d / 2 + 0.005]); k.cut(arch(0.16, 0.28), 0.04, winMat, g, [x + u * w, v * h, z + d / 2 + 0.015]).castShadow = false; }
      for (let i = -1; i <= 1; i++) { const b = k.cyl(0.025, 0.025, 0.12, '#5b3626', g, [x + i * w * 0.28, h - 0.12, z + d / 2 + 0.04], 6); b.rotation.x = Math.PI / 2; }
      if (o.awn) { const a = k.box(w * 0.5, 0.03, 0.42, o.awn, g, [x + (o.door ?? -0.22) * w, 0.66, z + d / 2 + 0.2]); a.rotation.x = 0.35; }
    };
    let g = pop(-3.6, -4.2, 1.7); house(g, 0, 0, 1.7, 2.3, 1.2, '#a9765c', { win: [[0.2, 0.62], [-0.2, 0.62], [0.22, 0.25]] }); house(g, -1.6, 0.35, 1.3, 1.5, 1.1, '#b98566', { dome: true }); house(g, 1.35, 0.5, 1.1, 1.25, 1, '#c4936c', { awn: '#8d3b46' }); bake(g);
    g = pop(3.3, -4.4, 1.85); house(g, 0, 0, 1.5, 2.6, 1.2, '#a9765c', { dome: true, win: [[0.22, 0.68], [-0.18, 0.68], [0.22, 0.3]] }); house(g, 1.6, 0.3, 1.5, 1.9, 1.1, '#b98566', { win: [[0.2, 0.55], [-0.15, 0.6]] }); house(g, -1.4, 0.3, 1.2, 1.6, 1, '#c4936c', { door: 0.2, win: [[-0.2, 0.55]] }); bake(g);
    g = pop(0, -5.4, 2.0); house(g, -0.9, 0, 1.5, 3.0, 1, '#94665c', { win: [[0.2, 0.8], [-0.2, 0.8]] }); house(g, 0.8, 0, 1.5, 2.7, 1, '#9f6f5e', { dome: true, win: [[0.2, 0.8], [-0.2, 0.8]] }); bake(g);
    g = pop(-6.6, -3.2, 1.9); house(g, 0, 0, 1.6, 1.8, 1.2, '#b98566', { win: [[0.2, 0.55]] }); house(g, -1.5, 0.2, 1.4, 1.1, 1, '#c4936c'); bake(g);
    g = pop(6.9, -3.4, 2.05); house(g, 0, 0, 1.5, 1.5, 1.2, '#b98566', { dome: true }); bake(g);

    // pohon kurma: batang + mahkota daun yang bergoyang
    const crowns = [], leaf = new T.Shape(); leaf.moveTo(0, 0); leaf.quadraticCurveTo(0.45, 0.2, 1.05, -0.18); leaf.quadraticCurveTo(0.45, -0.06, 0, -0.07);
    const palm = (x, z, h, lean, at) => {
      const p = pop(x, z, at), n = 7; for (let i = 0; i < n; i++) { const q = i / n, c = k.cyl(0.085 - q * 0.025, 0.1 - q * 0.02, h / n + 0.03, i % 2 ? '#7a4f3a' : '#8a5c42', p, [lean * q * q, h * (q + 0.5 / n), 0], 9); c.rotation.z = -lean * q * 0.7; }
      const c = live(k.group(p, [lean * 0.92, h, 0]));
      for (let i = 0; i < 9; i++) { const a = k.group(c); a.rotation.y = i * 0.7; const l = k.cut(leaf, 0.03, i % 2 ? '#3c6b58' : '#2f5a52', a); l.scale.setScalar(h * 0.36); l.rotation.set(0.5, 0, i % 3 ? -0.05 : 0.28); }
      for (let i = 0; i < 5; i++) k.ball(0.05, '#a8542f', c, [Math.cos(i * 1.3) * 0.1, -0.1, Math.sin(i * 1.3) * 0.1], 8);
      bake(c); bake(p); crowns.push([c, x]);
    };
    palm(-2.35, -2.2, 2.9, 0.35, 2.3); palm(-3.2, -2.6, 2.2, -0.3, 2.4); palm(2.75, -3.3, 2.9, -0.3, 2.45); palm(5.3, -1.6, 2.5, 0.35, 2.5); palm(-5.4, -0.6, 2.7, -0.4, 2.55);

    /* ---- kandang ---- */
    const barn = pop(0, -0.9, 2.6), wood = '#7d5034', dark = '#5a3826', straw = '#e0b45c';
    for (let i = 0; i < 9; i++) k.box(0.3, 1.75 + (4 - Math.abs(i - 4)) * 0.17, 0.05, i % 2 ? '#6a4330' : '#5f3b2b', barn, [(i - 4) * 0.31, 0.87 + (4 - Math.abs(i - 4)) * 0.085, -0.75]);
    for (const x of [-1.38, 1.38]) for (const z of [-0.7, 0.65]) k.box(0.15, 1.8, 0.15, wood, barn, [x, 0.9, z]);
    for (const x of [-1.38, 1.38]) { k.box(0.1, 0.1, 1.4, wood, barn, [x, 0.6, 0]); k.box(0.1, 0.1, 1.4, wood, barn, [x, 1.15, 0]); }
    k.box(3.1, 0.15, 0.15, wood, barn, [0, 1.8, 0.65]); k.box(0.12, 0.85, 0.12, wood, barn, [0, 2.15, 0.65]);
    for (const s of [-1, 1]) {
      const r = k.group(barn, [s * 0.86, 2.22, 0]); r.rotation.z = -s * 0.46;
      k.box(2.02, 0.07, 1.8, dark, r); for (let i = 0; i < 4; i++) k.box(0.56, 0.08, 1.94 - (i % 2) * 0.08, i % 2 ? '#c4954a' : '#d3a656', r, [s * (0.76 - i * 0.5), 0.07 + i * 0.03, 0]).rotation.z = s * 0.06;
      const br = k.box(0.09, 0.6, 0.09, wood, barn, [s * 1.18, 1.6, 0.65]); br.rotation.z = s * 0.8;
    }
    const hay = k.mesh(new T.CylinderGeometry(1.25, 1.35, 0.06, 28), straw, barn, [0, 0.03, 0.1]); hay.scale.z = 0.7;
    const r2 = k.rng(3); for (let i = 0; i < 26; i++) { const s = k.box(0.3, 0.02, 0.02, i % 2 ? '#f0cd7c' : '#c9963f', barn, [(r2() - 0.5) * 2.5, 0.075, 0.1 + (r2() - 0.5) * 1.5]); s.rotation.y = r2() * 3; }

    /* boneka kayu: jubah, kerudung, lingkaran cahaya */
    const lathe = (pts, col, p, a = 0, len = Math.PI * 2) => k.mesh(new T.LatheGeometry(pts.map(q => new T.Vector2(...q)), 16, a, len), k.mat(col, { side: T.DoubleSide }), p);
    const doll = (p, o) => {
      lathe([[0, 0], [0.31, 0], [0.32, 0.05], [0.25, 0.4], [0.18, 0.68], [0.08, 0.79]], o.robe, p);
      lathe([[0.335, 0], [0.34, 0.05], [0.27, 0.4], [0.2, 0.69], [0.1, 0.8]], o.cape, p, 0.65, Math.PI * 2 - 1.3);
      k.ball(0.17, o.skin, p, [0, 0.93, 0], 14);
      const v = k.mesh(new T.SphereGeometry(0.2, 14, 9, Math.PI / 2 + 0.8, Math.PI * 2 - 1.6, 0, 2.2), k.mat(o.veil || o.cape, { side: T.DoubleSide }), p, [0, 0.94, -0.015]); v.rotation.x = -0.08;
      const cap = k.mesh(new T.SphereGeometry(0.203, 14, 6, 0, 6.3, 0, 0.8), o.veil || o.cape, p, [0, 0.945, -0.015]); cap.rotation.x = -0.25;
      for (const s of [-1, 1]) { const e = k.ball(0.017, '#3a241c', p, [s * 0.062, 0.935, 0.158], 8); e.scale.set(1.25, 0.6, 0.5); k.tube([[s * 0.17, 0.66, 0.02], [s * 0.2, 0.52, 0.17], [s * 0.05, 0.5, 0.29]], 0.052, o.cape, p, 10); k.ball(0.045, o.skin, p, [s * 0.035, 0.505, 0.305], 8); }
      if (o.beard) { const b = k.ball(0.115, o.beard, p, [0, 0.85, 0.085], 12); b.scale.set(1, 0.95, 0.65); }
      if (o.halo) { const h = k.mesh(new T.TorusGeometry(0.29, 0.018, 6, 30), k.gold(), p, [0, 0.98, -0.12]); h.castShadow = false; }
      if (o.crown) { k.cyl(0.15, 0.135, 0.09, k.gold(), p, [0, 1.11, -0.02], 12); for (let i = 0; i < 6; i++) k.cone(0.035, 0.12, k.gold(), p, [Math.cos(i * 1.047) * 0.125, 1.2, Math.sin(i * 1.047) * 0.125 - 0.02], 6); }
      if (o.turban) { const q = k.mesh(new T.TorusGeometry(0.135, 0.07, 8, 20), o.turban, p, [0, 1.07, -0.02]); q.rotation.x = 1.35; k.ball(0.12, o.turban, p, [0, 1.12, -0.03], 12); k.ball(0.035, k.gold(), p, [0, 1.12, 0.15], 8); }
      if (o.gift === 'box') { k.box(0.2, 0.13, 0.15, k.gold(), p, [0, 0.58, 0.36]); k.box(0.22, 0.05, 0.17, '#8d3b46', p, [0, 0.66, 0.36]); }
      if (o.gift === 'jar') { k.ball(0.085, k.gold(), p, [0, 0.61, 0.36], 12); k.cyl(0.035, 0.05, 0.11, k.gold(), p, [0, 0.71, 0.36], 10); }
      if (o.sash) k.cyl(0.226, 0.236, 0.05, o.sash, p, [0, 0.47, 0], 20);
    };
    const maria = live(k.group(barn, [-0.62, 0.06, 0.2])); maria.rotation.y = 0.55; doll(maria, { robe: '#e9e2d6', cape: '#4d76bd', skin: '#e0a987', halo: 1 }); bake(maria);
    const yusuf = live(k.group(barn, [0.66, 0.06, 0.12])); yusuf.rotation.y = -0.5; yusuf.scale.setScalar(1.15); doll(yusuf, { robe: '#b98a56', cape: '#7a4434', skin: '#cf946c', beard: '#54362a', veil: '#d8c29a', halo: 1, sash: '#54362a' }); k.tube([[0.3, 0, 0.2], [0.3, 1.0, 0.2], [0.27, 1.25, 0.2], [0.16, 1.27, 0.2], [0.15, 1.17, 0.2]], 0.022, dark, yusuf, 24); bake(yusuf);
    // palungan dan bayi
    const crib = k.group(barn, [0, 0.06, 0.55]);
    for (const s of [-1, 1]) { for (const z of [-0.17, 0.17]) { const l = k.box(0.05, 0.44, 0.05, dark, crib, [s * 0.2, 0.18, z]); l.rotation.x = z > 0 ? 0.45 : -0.45; } const q = k.box(0.62, 0.2, 0.04, wood, crib, [0, 0.35, s * 0.17]); q.rotation.x = s * 0.4; k.box(0.04, 0.18, 0.36, wood, crib, [s * 0.3, 0.35, 0]); }
    const hy = k.ball(0.3, straw, crib, [0, 0.38, 0], 14); hy.scale.set(1, 0.32, 0.62);
    const baby = live(k.group(crib, [0, 0.48, 0.04])); baby.rotation.x = 0.35; const wrap = k.ball(0.14, '#fdf3de', baby, [0.05, 0, 0], 14); wrap.scale.set(1.45, 0.75, 0.8); k.ball(0.085, '#ecb794', baby, [-0.17, 0.03, 0.02], 14); const bh = k.mesh(new T.TorusGeometry(0.135, 0.011, 6, 28), k.gold(), baby, [-0.18, 0.04, -0.02]); bh.castShadow = false;
    // lembu dan keledai menengok dari belakang
    const beast = (x, col, muz, donkey) => { const p = k.group(barn, [x, 0, -0.35]); const b = k.ball(0.34, col, p, [0, 0.55, -0.1], 14); b.scale.set(0.95, 0.95, 1); const h = k.group(p, [0, 0.98, 0.18]); const f = k.ball(0.17, col, h, [0, 0, 0], 14); f.scale.set(0.95, 1.15, 1); const m = k.ball(0.115, muz, h, [0, -0.13, 0.12], 12); m.scale.set(1.1, 0.8, 0.85); for (const s of [-1, 1]) { k.ball(0.02, '#2a1a1a', h, [s * 0.09, 0.04, 0.145], 6); const e = k.ball(0.07, col, h, donkey ? [s * 0.09, 0.27, -0.02] : [s * 0.22, 0.07, -0.02], 8); e.scale.set(donkey ? 0.55 : 1.4, donkey ? 2.1 : 0.55, 0.5); if (!donkey) k.tube([[s * 0.1, 0.13, 0], [s * 0.2, 0.2, 0], [s * 0.19, 0.31, 0.02]], 0.026, '#f0dfb8', h, 8); } };
    beast(-1.02, '#8d5a3c', '#e2bd98', false); beast(1.05, '#7f7684', '#d8cfd0', true);
    // lentera di balok kandang
    k.cyl(0.01, 0.01, 0.28, dark, barn, [0, 1.62, 0.65], 6); k.cyl(0.05, 0.09, 0.06, dark, barn, [0, 1.47, 0.65], 8); k.cyl(0.09, 0.09, 0.03, dark, barn, [0, 1.25, 0.65], 8);
    const flameMat = new T.MeshStandardMaterial({ color: '#ffcf80', emissive: '#ffa940', emissiveIntensity: 0 }), lamp = live(k.mesh(new T.CylinderGeometry(0.065, 0.065, 0.18, 10), flameMat, barn, [0, 1.36, 0.65], false));
    bake(barn);
    const warm = k.bulb('#ffb055', 0, 6, k.scene, [0, 1.35, 0.35]), lampHalo = k.halo('#ffb65c', 0.9, k.scene, [0, 1.36, -0.2], 0);

    // domba
    const sheep = []; const domba = (x, z, ry, s, at) => { const p = pop(x, z, at), b = k.group(p); b.rotation.y = ry; b.scale.setScalar(s); const r = k.rng(Math.round(x * 50)); const wool = '#f1e6d2'; const bd = k.ball(0.25, wool, b, [0, 0.36, 0], 12); bd.scale.set(1.3, 0.95, 0.95); for (let i = 0; i < 16; i++) { const a = r() * 6.28, q = r() * 2 - 0.7; k.ball(0.1, wool, b, [Math.cos(a) * 0.25, 0.37 + q * 0.12, Math.sin(a) * 0.17], 8); } for (const [u, v] of [[-0.16, 0.1], [0.16, 0.1], [-0.16, -0.1], [0.16, -0.1]]) k.cyl(0.03, 0.03, 0.2, '#4d3a3c', b, [u, 0.1, v], 7); const h = live(k.group(b, [0.33, 0.48, 0])); const f = k.ball(0.11, '#5a4547', h, [0.05, 0, 0], 12); f.scale.set(1.25, 1, 0.85); k.ball(0.09, wool, h, [-0.02, 0.08, 0], 8); for (const s2 of [-1, 1]) { const e = k.ball(0.045, '#5a4547', h, [-0.01, 0.03, s2 * 0.12], 8); e.scale.set(0.6, 0.6, 1.3); k.ball(0.014, '#fff', h, [0.13, 0.03, s2 * 0.06], 6); } bake(h); bake(b); sheep.push(h); };
    domba(-1.75, 0.75, 0.2, 1, 3.1); domba(-2.25, 0.1, -0.35, 0.85, 3.25); domba(-1.2, 1.35, 0.6, 0.72, 3.4);

    /* ---- orang majus dan unta, berjalan dari kanan ---- */
    const walkers = [], king = (x, z, o, i) => { if (k.portrait) x -= 0.22; const p = k.group(k.scene, [x, 0, z]); p.scale.setScalar(1.12); doll(p, o); bake(p); walkers.push({ g: p, x, z, y: 0, i }); };
    king(1.55, 0.85, { robe: '#e6c98f', cape: '#8d3b46', skin: '#d9a27c', beard: '#efe8dc', crown: 1, gift: 'box' }, 0);
    king(2.08, 0.25, { robe: '#c98c3e', cape: '#4a3a82', skin: '#8a563c', beard: '#2b1c1c', turban: '#e9ddc4', gift: 'jar' }, 1);
    king(2.6, 0.95, { robe: '#ddd2bc', cape: '#3f6f78', skin: '#c18a62', beard: '#6b4431', crown: 1, gift: 'box' }, 2);
    const camel = (x, z, y, s, cloth, i) => {
      const p = k.group(k.scene, [x, y, z]), c = '#c99a62', leg = []; p.scale.setScalar(s);
      const b = k.ball(0.36, c, p, [0, 0.98, 0], 16); b.scale.set(1.35, 0.85, 0.8); const h = k.ball(0.22, c, p, [0.02, 1.3, 0], 12); h.scale.set(0.95, 1, 0.75);
      const sd = k.mesh(new T.CylinderGeometry(0.33, 0.36, 0.42, 18, 1, true, -1.9, 3.8), k.mat(cloth, { side: T.DoubleSide }), p, [0.02, 1.0, 0]); sd.rotation.set(-Math.PI / 2, 0, Math.PI / 2, 'YXZ'); sd.scale.set(1, 1, 1);
      const sad = k.ball(0.2, '#8d3b46', p, [0.02, 1.47, 0], 12); sad.scale.set(1.1, 0.4, 0.95);
      k.tube([[-0.38, 1.0, 0], [-0.62, 0.95, 0], [-0.72, 1.2, 0], [-0.76, 1.5, 0]], 0.095, c, p, 18);
      const hd = k.ball(0.125, c, p, [-0.84, 1.57, 0], 12); hd.scale.set(1.5, 0.9, 0.85); for (const q of [-1, 1]) { k.ball(0.018, '#2a1a1a', p, [-0.87, 1.62, q * 0.09], 6); k.cone(0.035, 0.1, c, p, [-0.74, 1.7, q * 0.06], 6); }
      const col = k.mesh(new T.TorusGeometry(0.11, 0.022, 6, 16), k.gold(), p, [-0.71, 1.17, 0]); col.rotation.set(1.4, 0, 0); for (let j = 0; j < 3; j++) k.ball(0.03, k.gold(), p, [0.02 + (j - 1) * 0.17, 0.78, 0.36], 6);
      k.tube([[0.46, 1.05, 0], [0.56, 0.9, 0], [0.55, 0.7, 0]], 0.022, c, p, 8);
      for (const [u, v] of [[-0.3, 0.14], [0.3, 0.14], [-0.3, -0.14], [0.3, -0.14]]) { const l = live(k.group(p, [u, 0.85, v])); k.cyl(0.075, 0.045, 0.82, c, l, [0, -0.41, 0], 9); k.ball(0.06, '#8d6440', l, [-0.02, -0.82, 0], 8); bake(l); leg.push(l); }
      bake(p); walkers.push({ g: p, x, z, y, i, leg });
    };
    const px = k.portrait; camel(px ? 2.6 : 2.75, px ? -0.35 : -1.7, px ? 0.22 : 0.42, 0.95, '#4a3a82', 3); camel(px ? 3.8 : 4.5, -1.3, 0.2, 1.05, '#3f6f78', 4);

    /* ---- bintang penuntun, ekor, dan berkas cahaya ---- */
    const guide = k.group(), sMat = new T.MeshStandardMaterial({ color: '#ffdf8f', emissive: '#ffc04d', emissiveIntensity: 1.15, roughness: 0.4 });
    const pts = []; for (let i = 0; i < 16; i++) { const a = Math.PI / 2 + (i * Math.PI) / 8, q = i % 2 ? 0.12 : i % 4 ? 0.3 : i === 8 ? 0.72 : 0.5; pts.push([Math.cos(a) * q, Math.sin(a) * q]); }
    k.cut(pts, 0.07, sMat, guide, null, 0.012).castShadow = false; const halo = k.halo('#ffd487', 2.6, guide, [0, 0, -0.1], 0.5);
    const tailTex = k.canvasTex(256, 64, (c, w, h) => { const q = c.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(255,214,140,0)'); q.addColorStop(1, 'rgba(255,226,170,.9)'); c.fillStyle = q; c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w, 4); c.lineTo(w, h - 4); c.fill(); });
    const tail = new T.Mesh(new T.PlaneGeometry(3.4, 0.36).translate(-1.7, 0, 0), new T.MeshBasicMaterial({ map: tailTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false, fog: false })); tail.position.z = -0.08; guide.add(tail);
    const beamTex = k.canvasTex(8, 256, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(255,226,160,.95)'); q.addColorStop(0.6, 'rgba(255,214,140,.4)'); q.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); });
    const beam = new T.Mesh(new T.CylinderGeometry(0.06, 1.55, 3.75, 40, 1, true).translate(0, -1.87, 0), new T.MeshBasicMaterial({ map: beamTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false, fog: false })); beam.position.set(0, 3.85, -0.55); k.scene.add(beam);

    /* ---- gulungan perkamen, dibawa dua malaikat ---- */
    const SW = 4.7, SH = 4.0, top = 8.45, scroll = k.group(k.scene, [0, top, 0.1]), paper = new T.MeshStandardMaterial({ color: '#ecd8a8', emissive: '#a8834a', emissiveIntensity: 0.55, roughness: 0.9 });
    const panel = k.message(SW, SH, {
      bg: '#f3e2b8', ink: '#3a2438', accent: '#8a2c3e', pad: 0.125,
      decor(c, w, h) {
        for (const [x0, x1] of [[0, w * 0.09], [w, w * 0.91]]) { const q = c.createLinearGradient(x0, 0, x1, 0); q.addColorStop(0, 'rgba(158,104,48,.5)'); q.addColorStop(1, 'rgba(158,104,48,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); }
        for (const [y0, y1] of [[0, h * 0.1], [h, h * 0.9]]) { const q = c.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, 'rgba(110,66,30,.55)'); q.addColorStop(1, 'rgba(110,66,30,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); }
        const r = k.rng(4); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(140,92,44,${0.05 + r() * 0.1})`; c.fillRect(r() * w, r() * h, 3 + r() * 26, 1.5); }
        c.strokeStyle = '#b98a3c'; c.lineWidth = 4; c.strokeRect(w * 0.035, h * 0.06, w * 0.93, h * 0.88);
      }
    }, scroll, [0, -SH / 2, 0], );
    panel.material.side = T.DoubleSide; panel.material.fog = false;
    const roll = y => { const q = k.group(scroll, [0, y, -0.02]), a = k.cyl(0.13, 0.13, SW + 0.06, paper, q); a.rotation.z = Math.PI / 2; for (const s of [-1, 1]) { const e = k.cyl(0.05, 0.05, 0.2, '#7d5034', q, [s * (SW / 2 + 0.1), 0, 0], 10); e.rotation.z = Math.PI / 2; k.ball(0.085, k.gold(), q, [s * (SW / 2 + 0.2), 0, 0], 12); } return bake(q); };
    roll(0.08); const low = roll(-SH);
    const angels = [-1, 1].map(s => {
      const a = k.group(scroll, px ? [s * 1.85, -0.12, -0.36] : [s * 3.05, -1.25, 0.2]); a.scale.setScalar(px ? 0.72 : 0.92); a.rotation.y = px ? 0 : -s * 0.35; doll(a, { robe: '#f2dfae', cape: '#fff1cf', veil: s < 0 ? '#8a5a38' : '#4a3128', skin: s < 0 ? '#e0a987' : '#b57b55', halo: 1, sash: '#d9a94e' }); bake(a); a.traverse(m => { if (m.isMesh && m.material.metalness < 0.5) { m.material = m.material.clone(); m.material.emissive.copy(m.material.color); m.material.emissiveIntensity = 0.28; } });
      const ws = [-1, 1].map(q => { const w = k.group(a, [q * 0.1, 0.62, -0.16]), sh = new T.Shape(); sh.moveTo(0, -0.12); sh.quadraticCurveTo(q * 0.25, -0.4, q * 0.62, -0.25); sh.quadraticCurveTo(q * 0.6, 0.0, q * 0.85, 0.42); sh.quadraticCurveTo(q * 0.3, 0.45, 0, 0.12); k.cut(sh, 0.03, new T.MeshStandardMaterial({ color: '#f3d58e', emissive: '#b98a3c', emissiveIntensity: 0.4 }), w); return [w, q]; });
      return [a, ws, s];
    });

    /* bintang: melintas dari kiri atas, lalu berhenti di atas kandang */
    const path = new T.CatmullRomCurve3([[-10, 5.2, -4], [-5.5, 7.6, -3.4], [0.5, 7.9, -2.6], [2.6, 6.2, -1.6], [0, 3.85, -0.5]].map(p => new T.Vector3(...p))), dirv = new T.Vector3();
    const fit = px ? [5.95, 10] : [9, 9.5];
    return {
      duration: 7.6, sway: 0.06,
      shots: [
        { t: 0, look: [0, 3.5, 0], dir: [0, 0.03, 1], fit: [5.6, 7.7] }, { t: 0.9, look: [0, 3.5, 0], dir: [0, 0.03, 1], fit: [5.6, 7.7] },
        { t: 3.4, look: [0, 2.6, -1.5], dir: [-0.3, 0.2, 1], fit: px ? [6, 8] : [8, 7], ease: E.sine },
        { t: 5.2, look: [0.2, 2.6, -0.8], dir: [0.12, 0.13, 1], fit: px ? [5.4, 7] : [7, 6.2], ease: E.sine },
        { t: 7.4, look: [0, px ? 4.5 : 4.2, -0.2], dir: [0, 0.075, 1], fit, ease: E.io }
      ],
      update(t) {
        const o = seg(t, 0.8, 2.3, E.io); wings[0].rotation.y = -2.45 * o; wings[1].rotation.y = 2.45 * o;
        mid.rotation.x = (Math.PI / 2) * seg(t, 1.0, 2.6, p => (p < 0.75 ? (p / 0.75) ** 2.4 : 1 - 0.045 * Math.sin((Math.PI * (p - 0.75)) / 0.25))); posts.visible = t > 0.8;
        for (const [m, b, at] of dunes) { const p = seg(t, at - 0.6, at + 0.8, E.out); m.visible = p > 0; m.scale.y = Math.max(0.001, b * p); }
        for (const [p, at] of pops) { const q = seg(t, at - 0.4, at + 0.7, E.spring); p.visible = t > at - 0.4; p.rotation.x = -(Math.PI / 2) * (1 - q); }
        winMat.emissiveIntensity = seg(t, 2.8, 4) * (1.1 + 0.08 * Math.sin(t * 2.3));
        const fl = 1 + 0.08 * Math.sin(t * 7.1) + 0.05 * Math.sin(t * 11.3); warm.intensity = 6 * seg(t, 3.3, 4.5) * fl; flameMat.emissiveIntensity = 1.6 * seg(t, 3.2, 4) * fl; lampHalo.material.opacity = 0.4 * seg(t, 3.2, 4) * fl;
        crowns.forEach(([c, x]) => { c.rotation.z = 0.05 * Math.sin(t * 0.9 + x); c.rotation.x = 0.04 * Math.sin(t * 0.7 + x * 2); });
        sheep.forEach((h, i) => (h.rotation.z = 0.12 * Math.sin(t * 0.8 + i * 2) + 0.18 * Math.max(0, Math.sin(t * 0.5 + i * 1.7)) ** 3));
        maria.rotation.x = 0.05 + 0.03 * Math.sin(t * 0.8); yusuf.rotation.z = 0.02 * Math.sin(t * 0.7 + 1); baby.scale.setScalar(1 + 0.02 * Math.sin(t * 1.7));
        for (const w of walkers) { // langkah kecil selama berjalan, lalu berhenti
          const s = 3.0 + w.i * 0.14, e = 5.4 + w.i * 0.22, p = seg(t, s, e, E.sine), far = 7.5 * (1 - p), move = Math.sin(Math.PI * p), ph = far * 5 + w.i;
          w.g.visible = p > 0; w.g.position.set(w.x + far, w.y * (1 - 0.3 * (1 - p)) + Math.abs(Math.sin(ph)) * 0.07 * move, w.z + 0.35 * (1 - p)); w.g.rotation.z = Math.sin(ph) * 0.05 * move + 0.012 * Math.sin(t + w.i);
          if (w.leg) w.leg.forEach((l, i) => (l.rotation.z = Math.sin(ph * 1.2 + (i % 3 ? Math.PI : 0)) * 0.35 * move)); else w.g.rotation.y = -0.45 - 0.45 * (1 - p) + 0.03 * Math.sin(t * 0.6 + w.i);
        }
        const sp = seg(t, 2.4, 5.0, E.sine), tw = 1 + 0.05 * Math.sin(t * 2.1); guide.visible = t > 2.3; path.getPoint(sp, guide.position); path.getTangent(Math.min(sp, 0.995), dirv);
        guide.scale.setScalar(seg(t, 2.3, 2.8, E.out) * (0.9 + 0.1 * tw) || 0.001); halo.material.opacity = 0.42 + 0.08 * Math.sin(t * 2.1); tail.rotation.z = Math.atan2(dirv.y, dirv.x); tail.material.opacity = 0.75 * (1 - seg(t, 4.5, 5.1)); tail.visible = t < 5.1;
        const b = seg(t, 4.9, 5.9, E.out); beam.visible = b > 0; beam.scale.set(1, Math.max(0.01, b), 1); beam.material.opacity = 0.3 * b * (1 + 0.12 * Math.sin(t * 1.3));
        skies.forEach((m, i) => (m.opacity = 0.7 + 0.28 * Math.sin(t * (0.9 + i * 0.5) + i * 2)));
        // gulungan: turun dari langit, lalu terbuka ke bawah
        const come = seg(t, 5.0, 6.1, E.out), p = Math.max(0.02, seg(t, 5.9, 7.2, E.io)); scroll.visible = t > 5; scroll.position.y = top + 4 * (1 - come) + 0.05 * Math.sin(t * 0.9); scroll.rotation.z = 0.006 * Math.sin(t * 0.7);
        const pos = panel.geometry.attributes.position, uv = panel.geometry.attributes.uv; for (const i of [2, 3]) { pos.setY(i, SH / 2 - SH * p); uv.setY(i, 1 - p); } pos.needsUpdate = uv.needsUpdate = true; low.position.y = -SH * p; low.children.forEach(c => (c.rotation.x = p * 14));
        for (const [a, ws, s] of angels) { a.position.y = (px ? -0.12 : -1.25) + 0.03 * Math.sin(t * 1.3 + s); for (const [w, q] of ws) w.rotation.y = q * (0.25 + 0.3 * Math.sin(t * 2.4 + s)); }
      }
    };
  }
});
