/* Terowongan Hutan: buku terowongan. Kelopak kertas di sampul mekar, lapisan hutan memanjang ke belakang seperti akordeon,
   lalu kamera terbang menembusnya sampai ke tanah lapang dengan kabin, pohon lentera, dan aurora. */
Kartu.register({
  id: 'hutan', name: 'Terowongan Hutan', opening: 'Jendela mekar, lalu terbang menembus hutan', tune: 'tannen', bg: '#0c2b33',
  defaults: { to: 'Hai, sahabat petualang', message: 'Selamat Natal! Sejauh apa pun jalan yang kita tempuh, semoga selalu ada cahaya yang memanggil pulang.', from: 'Dari teman seperjalananmu' },

  cover(c, w, h) {
    const X = 250, Y = 350;
    c.fillStyle = '#0f3d42'; c.fillRect(0, 0, w, h);
    // lapisan hutan mengelilingi jendela, makin ke dalam makin terang
    const acak = s => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    const ring = (R, col, n, amp, seed) => { const r = acak(seed); c.fillStyle = col; c.beginPath(); for (let i = 0; i <= n * 2; i++) { const a = (i * Math.PI) / n, up = Math.sin(a) < 0.35, q = R + (i % 2 && up ? amp : 0) + (r() - 0.5) * (up ? 8 : 3); c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } c.fill(); };
    const fir = (x, y, s, col) => { c.fillStyle = col; for (let i = 0; i < 4; i++) { const q = s * (0.5 - i * 0.09), yy = y - i * s * 0.36; c.beginPath(); c.moveTo(x - q, yy); c.lineTo(x, yy - s * 0.62); c.lineTo(x + q, yy); c.fill(); } };
    for (const [x, s] of [[20, 180], [482, 200], [95, 130], [410, 140]]) fir(x, 700, s, '#175253');
    ring(232, '#1c5f5c', 34, 16, 5); ring(206, '#2f8377', 30, 16, 11);
    c.save(); c.beginPath(); c.arc(X, Y, 184, 0, 7); c.clip();
    const sky = c.createLinearGradient(0, Y - 190, 0, Y + 160); sky.addColorStop(0, '#0d3444'); sky.addColorStop(0.45, '#2f9a97'); sky.addColorStop(1, '#d9f5df'); c.fillStyle = sky; c.fillRect(0, 0, w, h);
    for (let j = 0; j < 3; j++) { const g = c.createLinearGradient(0, 190 + j * 30, 0, 350 + j * 24); g.addColorStop(0, 'rgba(170,255,214,0)'); g.addColorStop(1, 'rgba(190,255,220,.5)'); c.fillStyle = g; c.beginPath(); for (let x = 60; x <= 440; x += 10) c.lineTo(x, 205 + j * 34 + Math.sin(x * 0.02 + j * 2) * 24); for (let x = 440; x >= 60; x -= 10) c.lineTo(x, 300 + j * 32 + Math.sin(x * 0.02 + j * 2) * 24); c.fill(); }
    c.fillStyle = '#f4fff4'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(70 + ((i * 97) % 360), 180 + ((i * 53) % 130), 1.4 + (i % 3) * 0.6, 0, 7); c.fill(); }
    fir(130, 470, 120, '#3c9183'); fir(385, 465, 135, '#3c9183'); fir(172, 480, 90, '#1d6660'); fir(338, 482, 100, '#1d6660');
    c.fillStyle = '#f2faf3'; c.beginPath(); c.moveTo(50, 480); c.quadraticCurveTo(250, 430, 450, 480); c.lineTo(450, 560); c.lineTo(50, 560); c.fill();
    // rubah: badan, ekor, kepala
    c.fillStyle = 'rgba(20,90,90,.18)'; c.beginPath(); c.ellipse(262, 500, 74, 9, 0, 0, 7); c.fill();
    c.fillStyle = '#d9621f'; c.beginPath(); c.moveTo(262, 498); c.bezierCurveTo(330, 512, 356, 462, 330, 416); c.bezierCurveTo(322, 452, 300, 462, 280, 462); c.fill();
    c.fillStyle = '#fff3e2'; c.beginPath(); c.moveTo(330, 416); c.bezierCurveTo(341, 438, 341, 452, 336, 465); c.bezierCurveTo(328, 456, 322, 450, 320, 446); c.fill();
    c.fillStyle = '#ee7a2e'; c.beginPath(); c.moveTo(208, 498); c.bezierCurveTo(200, 430, 222, 392, 246, 390); c.bezierCurveTo(284, 398, 296, 450, 290, 498); c.fill();
    c.fillStyle = '#fff3e2'; c.beginPath(); c.moveTo(222, 498); c.bezierCurveTo(214, 450, 228, 412, 241, 410); c.bezierCurveTo(258, 420, 262, 466, 250, 498); c.fill();
    c.fillStyle = '#ee7a2e'; c.beginPath(); c.moveTo(196, 316); c.lineTo(222, 340); c.lineTo(256, 340); c.lineTo(282, 316); c.lineTo(284, 366); c.lineTo(239, 410); c.lineTo(194, 366); c.fill();
    c.fillStyle = '#7a3014'; c.beginPath(); c.moveTo(202, 330); c.lineTo(215, 343); c.lineTo(203, 353); c.fill(); c.beginPath(); c.moveTo(276, 330); c.lineTo(263, 343); c.lineTo(275, 353); c.fill();
    c.fillStyle = '#fff3e2'; c.beginPath(); c.moveTo(194, 366); c.quadraticCurveTo(222, 366, 239, 392); c.quadraticCurveTo(256, 366, 284, 366); c.lineTo(239, 410); c.fill();
    c.fillStyle = '#3a1c14'; for (const [x, y, r] of [[221, 366, 5], [257, 366, 5], [239, 405, 7]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
    c.restore();
    c.strokeStyle = 'rgba(240,255,244,.9)'; c.lineWidth = 3; c.beginPath(); c.arc(X, Y, 186, 0, 7); c.stroke();
    // batang birch dan jamur bercahaya
    for (const [x, t] of [[36, 22], [452, 26]]) { c.fillStyle = '#eef4ea'; c.fillRect(x - t / 2, 0, t, h); c.fillStyle = 'rgba(30,80,80,.25)'; c.fillRect(x + t * 0.15, 0, t * 0.35, h); c.fillStyle = '#23474a'; for (let i = 0; i < 16; i++) c.fillRect(x - t / 2 + (i % 2 ? 0 : t * 0.45), 20 + i * 45 + ((i * 17) % 20), t * 0.55, 4 + (i % 3) * 2); }
    c.fillStyle = '#e6f5ec'; c.beginPath(); c.moveTo(0, 628); c.quadraticCurveTo(140, 590, 270, 634); c.quadraticCurveTo(390, 668, 500, 616); c.lineTo(500, 700); c.lineTo(0, 700); c.fill();
    for (const [x, y, s] of [[128, 622, 1], [160, 634, 0.7], [372, 652, 0.85]]) { c.fillStyle = '#fff9e6'; c.fillRect(x - 6 * s, y - 26 * s, 12 * s, 30 * s); c.fillStyle = '#ffd98c'; c.beginPath(); c.arc(x, y - 24 * s, 24 * s, Math.PI, 0); c.fill(); c.fillStyle = '#fff6d8'; for (const q of [-12, 2, 13]) { c.beginPath(); c.arc(x + q * s, y - 32 * s - (q === 2 ? 7 * s : 0), 3.4 * s, 0, 7); c.fill(); } }
    c.fillStyle = '#eafff2'; c.textAlign = 'center'; c.font = '58px "Yeseva One", Georgia, serif'; c.fillText('Salam Natal', 244, 92);
  },

  build(k) {
    const { seg, E, THREE: T } = k, W = 5, H = 7, GAP = 1.9, N = 8, Z = -20;
    k.sky('#071c2c', '#0f4a55', '#2b8580', '#5fae9e');
    k.scene.fog = new T.Fog('#2a7f7e', 16, 46);
    const sun = k.light({ key: '#e4fff4', power: 1.75, from: [-3, 7, 9], sky: '#b8fff0', ground: '#2a5c60', fill: 1.0, size: 9, env: 0.3 });
    const live = o => { o.userData.live = true; return o; };

    /* gabungkan mesh diam dalam satu grup per material supaya ringan */
    const bake = g => {
      g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), sets = new Map(), old = [];
      (function walk(o) { for (const c of o.children) { if (c.userData.live) continue; if (c.isMesh) { const key = c.material.uuid + c.castShadow; if (!sets.has(key)) sets.set(key, []); sets.get(key).push(c); old.push(c); } walk(c); } })(g);
      for (const list of sets.values()) {
        const P = [], M = [], U = [];
        for (const m of list) { const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); q.applyMatrix4(inv.clone().multiply(m.matrixWorld)); for (const [arr, n] of [[P, 'position'], [M, 'normal'], [U, 'uv']]) for (const v of q.attributes[n].array) arr.push(v); }
        const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(M, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(U, 2));
        const m = new T.Mesh(geo, list[0].material); m.castShadow = list[0].castShadow; m.receiveShadow = true; g.add(m);
      }
      old.forEach(m => { m.parent.remove(m); m.geometry.dispose(); }); return g;
    };

    const field = k.mesh(new T.CircleGeometry(34, 48), '#5f9f9f', k.scene, [0, -3.56, -8]); field.rotation.x = -Math.PI / 2;

    /* ---- sampul: bingkai berlubang segi delapan + 8 kelopak berengsel ---- */
    const AP = 1.9, RV = AP / Math.cos(Math.PI / 8), oct = Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4 + Math.PI / 8; return new T.Vector2(Math.cos(a) * RV, Math.sin(a) * RV); });
    const uvByPos = g => { const p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / W + 0.5, p.getY(i) / H + 0.5); return g; };
    const backTex = k.canvasTex(512, 717, (c, w, h) => { c.fillStyle = '#d5eee2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8cc5b5'; c.lineWidth = 3; for (let i = 0; i < 48; i++) { const a = (i * Math.PI) / 24; c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + Math.cos(a) * 400, h / 2 + Math.sin(a) * 400); c.stroke(); } for (let r = 34; r < 400; r += 34) { c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.stroke(); } });
    const front = new T.MeshBasicMaterial({ map: k.coverTex, toneMapped: false, fog: false }), backM = new T.MeshStandardMaterial({ map: backTex, side: T.BackSide, roughness: 0.9 });
    const book = k.group(), ring = k.group(book), rect = (w, h) => new T.Shape([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(p => new T.Vector2(...p)));
    const sheet = (shape, parent) => { const g = uvByPos(new T.ShapeGeometry(shape)); const a = new T.Mesh(g, front), b = new T.Mesh(g, backM); a.position.z = 0.02; b.castShadow = b.receiveShadow = true; parent.add(a, b); return [a, b]; };
    const frame = rect(W, H); frame.holes.push(new T.Path(oct)); sheet(frame, ring);
    const petals = oct.map((v, i) => {
      const q = oct[(i + 1) % 8], a = (i * Math.PI) / 4 + Math.PI / 4, hinge = k.group(ring, [Math.cos(a) * AP, Math.sin(a) * AP, 0.005]); hinge.rotation.z = a; const turn = k.group(hinge), flat = k.group(turn); flat.rotation.z = -a; flat.position.set(-AP, 0, 0);
      sheet(new T.Shape([new T.Vector2(0, 0), v, q]), flat); return turn;
    });

    /* ---- potongan kertas ---- */
    const tun = k.group(ring); // skala z = panjang akordeon
    const el = (g, x, y, rx, ry, col, z = 0, rot = 0, d = 0.06) => { const s = new T.Shape(); s.absellipse(0, 0, rx, ry, 0, Math.PI * 2); const m = k.mesh(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 10 }), col, g, [x, y, z]); m.rotation.z = rot; return m; };
    const limb = (g, x0, y0, x1, y1, a, b, col, z = 0, d = 0.06) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l; return k.cut([[x0 + nx * a, y0 + ny * a], [x0 - nx * a, y0 - ny * a], [x1 - nx * b, y1 - ny * b], [x1 + nx * b, y1 + ny * b]], d, col, g, [0, 0, z + d / 2]); };
    const deer = (g, x, y, s, col, belly, dir = 1) => {
      const q = k.group(g, [x, y, 0.06]); q.scale.setScalar(s); if (dir < 0) q.rotation.y = Math.PI;
      for (const [a, b] of [[-0.36, -0.03], [-0.22, 0.02], [0.24, -0.02], [0.36, 0.05]]) { limb(q, a, 0.55, a + b, 0.28, 0.065, 0.035, col, b > 0 ? -0.05 : 0); limb(q, a + b, 0.3, a + b * 0.4, 0, 0.033, 0.026, col, b > 0 ? -0.05 : 0); }
      el(q, 0, 0.68, 0.46, 0.2, col); el(q, 0.02, 0.6, 0.34, 0.08, belly, 0.012); limb(q, 0.3, 0.7, 0.52, 1.14, 0.15, 0.085, col); el(q, 0.62, 1.18, 0.17, 0.085, col, 0, -0.25); el(q, 0.42, 1.24, 0.11, 0.04, col, 0.01, 2.7); limb(q, -0.42, 0.74, -0.54, 0.62, 0.06, 0.02, belly);
      for (const e of [0, 0.13]) { limb(q, 0.5 - e * 0.6, 1.22, 0.36 - e, 1.62, 0.022, 0.018, belly); limb(q, 0.36 - e, 1.6, 0.52 - e, 1.9, 0.018, 0.01, belly); limb(q, 0.42 - e, 1.45, 0.62 - e, 1.66, 0.015, 0.008, belly); limb(q, 0.37 - e, 1.6, 0.22 - e, 1.82, 0.015, 0.008, belly); }
      el(q, 0.63, 1.2, 0.017, 0.017, '#0d2c30', 0.03); for (let i = 0; i < 5; i++) el(q, -0.3 + i * 0.12, 0.78 - (i % 2) * 0.07, 0.022, 0.022, belly, 0.02); return q;
    };
    const birch = (g, x, w, col = '#e9f1e6', y0 = -3.4, y1 = 3.45) => { k.box(w, y1 - y0, 0.07, col, g, [x, (y0 + y1) / 2, 0.06]); for (let i = 0; i < 15; i++) k.box(w * 0.5, 0.035 + (i % 3) * 0.015, 0.02, '#28494b', g, [x + (i % 2 ? 0.25 : -0.25) * w, y0 + 0.25 + i * 0.45 + ((i * 7) % 5) * 0.03, 0.098]); };
    const bird = (g, x, y, s, col, dir = 1) => { const q = k.group(g, [x, y, 0.1]); q.scale.setScalar(s); if (dir < 0) q.rotation.y = Math.PI; el(q, 0, 0, 0.17, 0.12, col, 0, 0.2); el(q, 0.14, 0.1, 0.085, 0.08, col, 0.01); k.cut([[0.2, 0.13], [0.3, 0.09], [0.2, 0.07]], 0.04, '#ffd98c', q, [0, 0, 0.04]); limb(q, -0.12, -0.02, -0.38, -0.1, 0.05, 0.035, col); el(q, -0.03, 0, 0.1, 0.055, '#f4fbf4', 0.03, 0.4); el(q, 0.16, 0.12, 0.013, 0.013, '#0d2c30', 0.04); return q; };
    const glowM = new T.MeshStandardMaterial({ color: '#ffe0a0', emissive: '#ffbf5c', emissiveIntensity: 1, roughness: 0.6 }), mintM = new T.MeshStandardMaterial({ color: '#b6ffe0', emissive: '#5fe6bd', emissiveIntensity: 0.9, roughness: 0.6 });
    const shroom = (g, x, y, s, m, z = 0.16) => { const q = k.group(g, [x, y, z]); q.scale.setScalar(s); k.cyl(0.05, 0.075, 0.28, '#f6f3e2', q, [0, 0.14, 0], 9); const c = k.mesh(new T.SphereGeometry(0.19, 14, 6, 0, 6.3, 0, Math.PI / 2), m, q, [0, 0.24, 0], false); c.scale.y = 0.85; for (let i = 0; i < 4; i++) k.ball(0.026, '#ffffff', q, [Math.cos(i * 1.7) * 0.11, 0.35, Math.sin(i * 1.7) * 0.11 + 0.03], 6); };
    const lantern = (g, x, y, len) => { k.box(0.015, len, 0.015, '#173d40', g, [x, y + len / 2 + 0.12, 0.08]); k.box(0.16, 0.035, 0.12, '#173d40', g, [x, y + 0.12, 0.08]); k.box(0.12, 0.2, 0.09, glowM, g, [x, y, 0.08]).castShadow = false; k.box(0.16, 0.035, 0.12, '#173d40', g, [x, y - 0.12, 0.08]); };
    const fir = (g, x, y, s, a, snow = '#eef8f2', z = 0.05) => { x = Math.sign(x) * Math.min(Math.abs(x), 2.46 - s * 0.44); for (let i = 0; i < 4; i++) { const q = s * (0.44 - i * 0.085), yy = y + i * s * 0.27; k.cut([[x - q, yy], [x - q * 0.5, yy + s * 0.06], [x, yy], [x + q * 0.5, yy + s * 0.06], [x + q, yy], [x, yy + s * 0.44]], 0.05, k.mat(a, { emissive: a, emissiveIntensity: 0.4 }), g, [0, 0, z + i * 0.06]); k.cut([[x - q * 0.42, yy + s * 0.255], [x - q * 0.15, yy + s * 0.22], [x + q * 0.1, yy + s * 0.27], [x + q * 0.42, yy + s * 0.255], [x, yy + s * 0.45]], 0.02, snow, g, [0, 0, z + 0.032 + i * 0.06]); } };

    /* ---- 8 lapisan hutan: pucat di depan, gelap di dekat tanah lapang ---- */
    const cols = ['#c4e6d8', '#97cfbf', '#66b3a4', '#3f9385', '#2f857b', '#26746d', '#1f655f', '#185552'], layers = [];
    const holes = [[1.92, 2.3], [1.9, 2.2], [1.88, 2.15], [1.9, 2.1], [1.85, 2.05], [1.7, 1.9], [1.72, 1.95], [2.25, 2.45]];
    for (let i = 0; i < N; i++) {
      const g = k.group(tun, [0, 0, -0.35 - i * GAP]), [rx, ry] = holes[i], r = k.rng(20 + i), s = rect(W, H), pts = [], n = 44;
      for (let j = 0; j < n * 2; j++) { const a = (j * Math.PI) / n, up = Math.sin(a) > -0.45, q = 1 - (up ? (j % 2 ? 0.0 : 0.1 + r() * 0.09) : 0) ; pts.push(new T.Vector2(Math.cos(a) * rx * q, Math.max(Math.sin(a) * ry * q, -ry * 0.82 - 0.05 * Math.sin(j)))); }
      s.holes.push(new T.Path(pts)); k.cut(s, 0.06, k.mat(cols[i], { emissive: cols[i], emissiveIntensity: 0.32 }), g);
      // tepi salju di bagian bawah
      const by = i > 5 ? -1.55 : -ry * 0.82, bank = new T.Shape(); bank.moveTo(-2.46, -3.45); bank.lineTo(-2.46, by + 0.28 + r() * 0.2); bank.quadraticCurveTo(-1.2, by + 0.1, -0.2, by - 0.12); bank.quadraticCurveTo(1.2, by - 0.1, 2.46, by + 0.3 + r() * 0.2); bank.lineTo(2.46, -3.45); k.cut(bank, 0.05, k.mat(i < 4 ? '#f1faf4' : '#cfe9e2', { emissive: '#7fc4b8', emissiveIntensity: 0.22 }), g, [0, 0, 0.06]);
      layers.push({ g, by, wide: i > 5 ? 1.4 : 1 });
    }
    const L = i => layers[i].g, B = i => layers[i].by;
    birch(L(0), -2.2, 0.26); birch(L(0), 2.28, 0.2); shroom(L(0), -1.25, B(0) + 0.05, 1.2, glowM); shroom(L(0), -0.95, B(0) - 0.05, 0.8, glowM); bird(L(0), 1.35, 1.45, 1, '#2a786f', -1); limb(L(0), 2.3, 1.1, 0.95, 1.36, 0.06, 0.025, '#e9f1e6', 0.08); lantern(L(0), -1.3, 1.1, 1.0);
    deer(L(1), 1.25, B(1) - 0.02, 0.95, '#2a786f', '#e4f5ec', -1); fir(L(1), -2.0, B(1) - 0.3, 2.0, '#3f9385'); lantern(L(1), 0.95, 1.35, 0.7);
    // kelinci
    { const q = k.group(L(2), [-1.2, B(2) + 0.02, 0.1]); const c = '#f6fbf4'; el(q, 0, 0.16, 0.2, 0.17, c); el(q, 0.17, 0.36, 0.12, 0.11, c, 0.01); el(q, 0.12, 0.58, 0.04, 0.16, c, 0, 0.15); el(q, 0.22, 0.58, 0.04, 0.16, c, 0.01, -0.1); el(q, -0.2, 0.14, 0.06, 0.06, '#d5eee2', 0.01); el(q, 0.21, 0.38, 0.016, 0.016, '#0d2c30', 0.03); }
    fir(L(2), 2.05, B(2) - 0.35, 2.2, '#2a786f'); fir(L(2), -2.25, B(2) - 0.3, 1.7, '#3f9385'); shroom(L(2), 1.1, B(2) - 0.05, 1, mintM); shroom(L(2), 0.82, B(2) - 0.1, 0.7, mintM);
    // burung hantu di dahan
    limb(L(3), -2.4, 0.75, -0.95, 0.95, 0.09, 0.04, '#e9f1e6', 0.07); const owl = live(k.group(L(3), [-1.3, 1.28, 0.15])); { const c = '#e4d9c0'; el(owl, 0, 0, 0.24, 0.33, c); el(owl, 0, -0.08, 0.14, 0.2, '#fbf5e4', 0.02); for (const s of [-1, 1]) { el(owl, s * 0.21, -0.05, 0.07, 0.22, '#9c8c72', 0.015, s * 0.2); el(owl, s * 0.095, 0.14, 0.092, 0.092, '#fff', 0.03); el(owl, s * 0.095, 0.14, 0.05, 0.05, '#ffcf6b', 0.045); el(owl, s * 0.095, 0.14, 0.026, 0.026, '#12292c', 0.06); k.cut([[s * 0.06, 0.28], [s * 0.21, 0.24], [s * 0.2, 0.42]], 0.05, c, owl, [0, 0, 0.03]); } k.cut([[-0.035, 0.09], [0.035, 0.09], [0, 0.01]], 0.05, '#e8a94a', owl, [0, 0, 0.08]); bake(owl); }
    birch(L(3), 2.05, 0.28); birch(L(3), -2.35, 0.24); shroom(L(3), 1.2, B(3) - 0.02, 1.1, glowM); lantern(L(3), 1.0, 1.15, 0.8);
    deer(L(4), -1.35, B(4) - 0.02, 1.0, '#e6dcc6', '#fbf7ea'); deer(L(4), -0.98, B(4) - 0.12, 0.62, '#d9cdb4', '#fbf7ea'); fir(L(4), 2.1, B(4) - 0.35, 2.4, '#1f655f');
    birch(L(5), -2.05, 0.3); birch(L(5), 2.1, 0.24); shroom(L(5), -1.2, B(5), 1.1, mintM); shroom(L(5), 1.3, B(5) + 0.02, 1.3, glowM); lantern(L(5), -1.1, 0.95, 0.9); bird(L(5), 1.55, 0.45, 1, '#8fd3c0', -1);
    fir(L(6), -1.95, B(6) - 0.4, 1.9, '#1f6a62'); fir(L(6), 1.95, B(6) - 0.45, 2.1, '#1f6a62'); shroom(L(6), -1.18, B(6) + 0.0, 0.6, glowM); shroom(L(6), 1.12, B(6) - 0.02, 0.5, mintM);
    birch(L(7), -2.32, 0.26, '#d5e6de'); birch(L(7), 2.34, 0.22, '#d5e6de'); fir(L(7), 2.0, B(7) - 0.3, 1.5, '#1c605c'); bird(L(7), -1.75, 0.95, 0.9, '#8fd3c0'); limb(L(7), -2.3, 0.72, -1.4, 0.85, 0.05, 0.02, '#d5e6de', 0.08);
    layers.forEach(l => bake(l.g));

    /* sisi akordeon + lantai salju */
    const folds = 5 * (N - 1), len = GAP * (N - 1);
    for (const s of [-1, 1]) {
      const P = []; for (let i = 0; i < folds * 2; i++) { const a = -0.35 - (i / (folds * 2)) * len, b = -0.35 - ((i + 1) / (folds * 2)) * len, xa = s * (i % 2 ? 2.22 : 2.5), xb = s * (i % 2 ? 2.5 : 2.22), h = 3.46; P.push(xa, -h, a, xb, -h, b, xb, h, b, xa, -h, a, xb, h, b, xa, h, a); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2));
      const m = k.mesh(g, new T.MeshStandardMaterial({ color: '#7cc0b0', side: T.DoubleSide, roughness: 0.9, flatShading: true }), tun); m.castShadow = m.receiveShadow = false;
    }
    const lane = k.mesh(new T.PlaneGeometry(4.4, len), '#dff2ea', tun, [0, -2.08, -0.35 - len / 2]); lane.rotation.x = -Math.PI / 2;

    /* ---- tanah lapang ---- */
    const open = k.group(book), GY = -1.75, snowM = k.mat('#dcf2ec', { emissive: '#6fb8ae', emissiveIntensity: 0.18 });
    const mound = k.ball(1, snowM, open, [0, GY - 1.9, Z], 40); mound.scale.set(12, 1.95, 11);
    const hill = k.ball(1, '#7fb9b1', open, [0.2, GY - 0.6, Z - 6.4], 36); hill.scale.set(5.6, 4.85, 4.2);
    for (const [x, s, z] of [[-7, 3.4, -4.5], [7.2, 3.0, -4.5]]) { const m = k.ball(1, '#6fada8', open, [x, GY - 0.8, Z + z], 28); m.scale.set(4.4, s, 3.5); }
    // pohon cemara bundar di sekeliling
    const pine = (g, x, y, z, s, a = '#1c605c', sn = '#eaf7f1') => { k.cyl(0.08 * s, 0.1 * s, 0.4 * s, '#5b4238', g, [x, y + 0.15 * s, z], 8); for (let i = 0; i < 4; i++) { k.cone((0.72 - i * 0.14) * s, 0.72 * s, a, g, [x, y + (0.62 + i * 0.4) * s, z], 10); k.cone((0.47 - i * 0.1) * s, 0.34 * s, sn, g, [x, y + (0.83 + i * 0.4) * s, z], 10); } };
    const woods = k.group(open);
    [[-5.6, -0.6, 1.5], [-4.6, -3, 1.8], [-6.8, -3.2, 2.2], [-3.3, -4.2, 1.2], [5.4, -0.4, 1.5], [4.5, -2.8, 1.9], [6.9, -3, 2.2], [3.5, -4.4, 1.1], [-8.4, -1.4, 1.9], [8.4, -1.2, 1.9], [-3.6, 0.7, 0.9], [3.7, 0.5, 1.0], [-5.8, -6, 2.4], [6.0, -6, 2.3]].forEach(([x, z, s], i) => pine(woods, x, GY - 0.2 + (z < -2.5 ? 0.7 : 0) - (Math.abs(x) > 5 ? 0.25 : 0), Z + z, s, i % 3 ? '#1c605c' : '#2a786f'));
    for (const [x, z, s] of [[-1.7, -3.1, 0.6], [1.9, -3.2, 0.65], [-0.75, -2.9, 0.42], [0.95, -2.8, 0.45], [-2.7, -3.4, 0.8], [2.9, -3.5, 0.8]]) { const q = 1 - ((x - 0.2) / 5.6) ** 2 - ((z + 6.4) / 4.2) ** 2; pine(woods, x, GY - 0.7 + 4.85 * Math.sqrt(Math.max(0, q)), Z + z, s, '#2a786f'); }
    bake(woods);

    // kabin kayu di atas bukit
    const cabin = k.group(open, [-0.95, 2.35, Z - 6.1]); cabin.rotation.y = 0.22; const log = '#8a5b41', log2 = '#74492f', winM = new T.MeshStandardMaterial({ color: '#ffd98c', emissive: '#ffae42', emissiveIntensity: 1 });
    k.box(2.0, 1.25, 1.5, log2, cabin, [0, 0.6, 0]); for (let i = 0; i < 7; i++) { for (const z of [-0.76, 0.76]) { const l = k.cyl(0.1, 0.1, 2.3, i % 2 ? log : '#7d5139', cabin, [0, 0.1 + i * 0.18, z], 8); l.rotation.z = Math.PI / 2; } for (const x of [-1, 1]) { const l = k.cyl(0.1, 0.1, 1.8, i % 2 ? log : '#7d5139', cabin, [x, 0.1 + i * 0.18, 0], 8); l.rotation.x = Math.PI / 2; } }
    k.cut([[-1.05, 0], [1.05, 0], [0, 0.95]], 1.5, log, cabin, [0, 1.25, 0]); for (const s of [-1, 1]) { const r = k.box(1.62, 0.08, 2.1, '#4d3428', cabin, [s * 0.62, 1.78, 0]); r.rotation.z = -s * 0.735; const q = k.box(1.56, 0.14, 2.04, '#f3fbf6', cabin, [s * 0.65, 1.88, 0]); q.rotation.z = -s * 0.735; }
    k.box(0.32, 0.9, 0.32, '#6f7f80', cabin, [0.6, 2.2, -0.3]); k.box(0.4, 0.1, 0.4, '#f3fbf6', cabin, [0.6, 2.66, -0.3]);
    k.box(0.44, 0.8, 0.06, '#1c605c', cabin, [0, 0.42, 0.86]); for (const s of [-1, 1]) { k.box(0.46, 0.46, 0.05, '#f3e6cc', cabin, [s * 0.6, 0.66, 0.85]); k.box(0.36, 0.36, 0.06, winM, cabin, [s * 0.6, 0.66, 0.86], false); k.box(0.03, 0.38, 0.07, '#f3e6cc', cabin, [s * 0.6, 0.66, 0.865]); k.box(0.38, 0.03, 0.07, '#f3e6cc', cabin, [s * 0.6, 0.66, 0.865]); } const rw = k.cyl(0.17, 0.17, 0.05, winM, cabin, [0, 1.62, 0.77], 18); rw.rotation.x = Math.PI / 2;
    bake(cabin); const cabHalo = k.halo('#ffb65c', 3.2, open, [-0.8, 3.0, Z - 5.0], 0.4);
    const smoke = [0, 1, 2, 3, 4].map(i => { const m = new T.Mesh(new T.SphereGeometry(0.16, 10, 8), new T.MeshStandardMaterial({ color: '#dff5ee', transparent: true, roughness: 1 })); open.add(m); return m; });

    // pohon berlentera di sebelah kabin
    const big = k.group(open, [1.45, 2.05, Z - 5.7]); pine(big, 0, 0, 0, 1.55, '#1a5a55'); bake(big);
    const lamps = [], lampGeo = new T.SphereGeometry(0.07, 10, 8); for (let j = 0; j < 3; j++) { const m = new T.MeshStandardMaterial({ color: '#ffe2a0', emissive: '#ffb84d', emissiveIntensity: 1 }); lamps.push(m); const h = k.group(big); for (let i = 0; i < 9; i++) { const n = i * 3 + j, p = n / 27, a = n * 1.25, r = 0.98 * (1 - p) + 0.12; k.mesh(lampGeo, m, h, [Math.cos(a) * r, 0.62 + p * 2.25, Math.sin(a) * r], false); } bake(h); }
    const topStar = k.star(0.24, glowM, big, [0, 3.28, 0]); k.halo('#ffd98a', 1.5, big, [0, 3.28, 0.1], 0.45);

    // rubah duduk di depan papan (satu-satunya warna jingga)
    const fox = k.group(open, [k.portrait ? -1.0 : -2.25, GY - 0.04, Z + (k.portrait ? 1.9 : 1.3)]), or = '#e8702a', cr = '#fff1de', dk = '#5a2a1c'; fox.scale.setScalar(k.portrait ? 0.66 : 1.15); fox.rotation.y = 0.45;
    const fb = k.ball(0.25, or, fox, [0, 0.33, 0], 16); fb.scale.set(0.85, 1.3, 0.95); const ch = k.ball(0.16, cr, fox, [0, 0.4, 0.13], 14); ch.scale.set(0.85, 1.35, 0.8); for (const s of [-1, 1]) { k.cyl(0.045, 0.045, 0.36, or, fox, [s * 0.08, 0.2, 0.2], 9); k.ball(0.055, dk, fox, [s * 0.08, 0.04, 0.22], 10); const hq = k.ball(0.14, or, fox, [s * 0.17, 0.15, 0.02], 12); hq.scale.set(0.7, 1, 1.15); }
    const fh = live(k.group(fox, [0, 0.76, 0.06])); { const a = k.ball(0.2, or, fh, [0, 0, 0], 16); a.scale.set(1.1, 0.9, 0.95); for (const s of [-1, 1]) { const c = k.ball(0.11, cr, fh, [s * 0.085, -0.06, 0.12], 10); c.scale.set(1, 0.75, 0.9); const e = k.cone(0.085, 0.24, or, fh, [s * 0.13, 0.22, -0.01], 4); e.rotation.set(0, 0.78, 0); const e2 = k.cone(0.045, 0.14, dk, fh, [s * 0.13, 0.2, 0.045], 4); e2.rotation.y = 0.78; k.ball(0.024, '#2a1512', fh, [s * 0.08, 0.035, 0.185], 8); } const sn = k.cone(0.09, 0.2, cr, fh, [0, -0.05, 0.24], 12); sn.rotation.x = Math.PI / 2; k.ball(0.032, '#2a1512', fh, [0, -0.045, 0.345], 8); bake(fh); }
    const ft = live(k.group(fox, [0.1, 0.1, -0.16])); k.tube([[0, 0, 0], [0.24, 0.02, -0.02], [0.42, 0.16, 0.06], [0.44, 0.36, 0.08]], 0.1, or, ft, 16); const tip = k.ball(0.115, cr, ft, [0.44, 0.42, 0.08], 10); tip.scale.y = 1.5; bake(ft); bake(fox);
    // jamur bercahaya + lentera jalan setapak
    const spots = k.group(open); for (const [x, z, s, m] of [[k.portrait ? 1.05 : 2.35, 1.3, 1.3, glowM], [k.portrait ? 1.35 : 2.75, 1.05, 0.9, glowM], [k.portrait ? 0.75 : 2.0, 1.5, 0.8, mintM], [-3.3, 0.9, 1.4, mintM], [-3.0, 1.2, 0.8, glowM], [0.15, 1.55, 0.6, mintM]]) shroom(spots, x, GY - 0.03 , s, m, Z + z); bake(spots);

    // papan ucapan besar dari kayu, bersalju di atasnya
    const board = k.group(open, [0, 0.1, Z]), SW = 3.62, SH = 3.0, bw = '#7a5038';
    for (const s of [-1, 1]) { k.cyl(0.1, 0.12, 4.3, bw, board, [s * 1.62, -0.3, -0.14], 10); const c = k.ball(0.15, '#f3fbf6', board, [s * 1.62, 1.86, -0.14], 12); c.scale.y = 0.7; }
    for (let i = 0; i < 5; i++) k.box(SW + 0.16 + (i % 2) * 0.07, SH / 5 + 0.03, 0.1, i % 2 ? '#8d6044' : '#81563c', board, [(i % 3 - 1) * 0.02, (i - 2) * (SH / 5 + 0.03), 0]);
    const snowTop = new T.Shape(); snowTop.moveTo(-1.95, 0); snowTop.quadraticCurveTo(-1.7, -0.1, -1.5, 0.0); snowTop.quadraticCurveTo(-1.1, 0.03, -0.8, -0.03); snowTop.quadraticCurveTo(0, 0.05, 0.7, -0.02); snowTop.quadraticCurveTo(1.2, 0.03, 1.55, -0.04); snowTop.quadraticCurveTo(1.8, -0.1, 1.95, 0); snowTop.quadraticCurveTo(1.7, 0.26, 0.6, 0.23); snowTop.quadraticCurveTo(-0.9, 0.3, -1.95, 0); k.cut(snowTop, 0.22, '#f6fcf8', board, [0, 1.56, 0], 0.03);
    bake(board);
    k.message(SW, SH, { bg: '#f4ead2', ink: '#173f40', accent: '#b4501a', pad: 0.095, radius: 0.03, decor(c, w, h) { c.strokeStyle = 'rgba(150,105,60,.22)'; c.lineWidth = 2; const r = k.rng(6); for (let i = 0; i < 46; i++) { const y = r() * h, x = r() * w; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 60, y - 5, x + 120, y + 5, x + 80 + r() * 200, y); c.stroke(); } c.strokeStyle = '#2a786f'; c.lineWidth = 7; c.beginPath(); c.roundRect(w * 0.025, w * 0.025, w * 0.95, h - w * 0.05, 18); c.stroke(); } }, board, [0, 0, 0.065]).material.fog = false;

    /* ---- aurora bergelombang ---- */
    const auTex = k.canvasTex(512, 128, (c, w, h) => { const r = k.rng(12); for (let x = 0; x < w; x += 2) { const a = 0.45 + 0.35 * Math.sin(x * 0.05) + r() * 0.2, g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(120,255,220,0)'); g.addColorStop(0.7, `rgba(150,255,214,${a * 0.7})`); g.addColorStop(0.92, `rgba(225,255,225,${a})`); g.addColorStop(1, 'rgba(200,255,225,0)'); c.fillStyle = g; c.fillRect(x, 0, 2, h); } for (const [x0, x1] of [[0, 60], [w, w - 60]]) { const g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.globalCompositeOperation = 'destination-out'; c.fillStyle = g; c.fillRect(0, 0, w, h); } });
    const aur = [['#4fe0c0', 5.4, -14, 30, 6.5], ['#8ff0c8', 7.2, -17, 34, 6], ['#3fb8c8', 3.8, -19, 40, 8]].map(([col, y, z, w, h], i) => { const g = new T.PlaneGeometry(w, h, 48, 1), m = new T.Mesh(g, new T.MeshBasicMaterial({ map: auTex, color: col, transparent: true, opacity: 0.6, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, fog: false, toneMapped: false })); m.position.set(0, y, Z + z); open.add(m); return { m, base: g.attributes.position.array.slice(), i }; });
    const warm = k.bulb('#ffb45c', 0, 6, open, [-0.6, 3.1, Z - 4.3]), front2 = k.bulb('#ffe0a8', 0, 6, open, [0, -0.9, Z + 2.2]);
    const snow = k.snow(260, [13, 9, 9], [0, 1.5, -16], { dot: 0.06, speed: 0.45 }), snow2 = k.snow(160, [12, 9, 8], [0, 0.5, 1], { dot: 0.07, speed: 0.5, seed: 3 });

    /* saat pengguna memutar pandangan, lapisan di depan papan melebar supaya ucapan tidak tertutup */
    let settled = 0;
    k.scene.onBeforeRender = (r, s, cam) => { const a = Math.max(0, Math.abs(Math.atan2(cam.position.x, cam.position.z - Z)) - 0.07) * settled, q = 1 + a * 11; ring.scale.set(q, q, 1); ring.updateMatrixWorld(true); };

    return {
      duration: 7.8, sway: 0.045,
      shots: [
        { t: 0, look: [0, 0, 0], dir: [0, 0.02, 1], fit: [5.6, 7.7] }, { t: 1.0, look: [0, 0, 0], dir: [0, 0.02, 1], fit: [5.6, 7.7] },
        { t: 2.8, look: k.portrait ? [0.6, 0, -4] : [1.2, 0, -7], dir: [0.95, 0.42, 1], fit: k.portrait ? [11, 11] : [15, 11], ease: E.sine },
        { t: 3.9, look: [0, 0, 0], dir: [0, 0, 1], fit: k.portrait ? [3.4, 5.5] : [5, 5.6], ease: E.sine },
        { t: 7.7, look: [0, 0.55, Z], dir: [0, 0.015, 1], fit: [4.35, 6.75], ease: E.sine }
      ],
      update(t) {
        petals.forEach((p, i) => (p.rotation.y = 2.75 * seg(t, 0.8 + i * 0.06, 1.75 + i * 0.06, E.io) + 0.03 * Math.sin(t * 1.1 + i)* seg(t, 2, 3)));
        const p = seg(t, 1.5, 3.0, E.io); tun.visible = t > 0.75; tun.scale.z = k.lerp(0.012, 1, p); layers.forEach(l => { const s = k.lerp(1, l.wide, p); l.g.scale.set(s, 1, 1); });
        open.visible = t > 2; const og = Math.max(0.03, seg(t, 2.0, 3.1)); open.scale.set(og, og, Math.max(0.01, p));
        k.scene.fog.near = k.lerp(34, 16, seg(t, 3, 5.5)); k.scene.fog.far = k.lerp(80, 46, seg(t, 3, 5.5));
        // cahaya dan bayangannya ikut pindah ke tanah lapang
        const ml = seg(t, 4.5, 6.8, E.sine), mv = Z * ml; sun.key.position.set(-3 - ml, 7 + 2.5 * ml, 9 - 4.5 * ml + mv); sun.key.target.position.set(0, 0, mv);
        const pulse = 1 + 0.18 * Math.sin(t * 1.9); glowM.emissiveIntensity = pulse; mintM.emissiveIntensity = 0.8 + 0.3 * Math.sin(t * 1.4 + 1); winM.emissiveIntensity = 1.05 + 0.08 * Math.sin(t * 5.3) + 0.05 * Math.sin(t * 8.1);
        lamps.forEach((m, i) => (m.emissiveIntensity = seg(t, 5.6 + i * 0.3, 6.1 + i * 0.3) * (1.1 + 0.6 * Math.sin(t * 1.8 + i * 2.1)))); topStar.rotation.y = t * 0.7;
        owl.rotation.z = 0.08 * Math.sin(t * 1.2); fh.rotation.y = 0.35 * Math.sin(t * 0.7); fh.rotation.z = 0.12 * Math.sin(t * 0.45 + 1); ft.rotation.y = 0.25 * Math.sin(t * 1.3);
        cabHalo.material.opacity = 0.34 + 0.05 * Math.sin(t * 5.3); warm.intensity = 5 * p; front2.intensity = 3 * seg(t, 5.8, 7);
        smoke.forEach((m, i) => { const q = (((t * 0.16 + i / 5) % 1) + 1) % 1; m.position.set(-0.3 + 0.35 * q * q + 0.08 * Math.sin(t + i * 2), 5.05 + q * 1.7, Z - 6.5); m.scale.setScalar(0.5 + q * 1.5); m.material.opacity = 0.5 * Math.sin(Math.PI * q); });
        for (const { m, base, i } of aur) { const a = m.geometry.attributes.position; for (let j = 0; j < a.count; j++) { const x = base[j * 3]; a.setY(j, base[j * 3 + 1] + 0.7 * Math.sin(x * 0.28 + t * 0.35 + i * 2)); a.setZ(j, 1.3 * Math.sin(x * 0.4 + t * 0.5 + i)); } a.needsUpdate = true; m.material.opacity = 0.5 + 0.12 * Math.sin(t * 0.8 + i * 2); }
        // papan naik dari salju saat kamera sampai
        const b = seg(t, 4.7, 5.9, E.back); board.position.y = 0.1 - 5 * (1 - b); board.visible = t > 4.7; board.rotation.z = 0.05 * (1 - b);
        snow.material.opacity = 0.9 * seg(t, 3, 5); snow2.material.opacity = 0.8 * (1 - seg(t, 4.5, 5.5)); settled = seg(t, 5.5, 6.8);
      }
    };
  }
});
