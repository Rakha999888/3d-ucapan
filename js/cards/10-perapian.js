/* Hangat Perapian: rumah boneka lipat. Sampul terbelah menjadi dua dinding samping, dinding belakang berdiri dari lantai,
   perapian maju ke depan, lalu api, lilin, kaus kaki, dan kucing tidur mengisi ruangan. */
Kartu.register({
  id: 'perapian', name: 'Hangat Perapian', opening: 'Sampul terbelah, ruang keluarga berdiri', tune: 'joy', bg: '#2c1713',
  defaults: { to: 'Untuk Nenek dan Kakek', message: 'Selamat Natal! Kursi, cokelat panas, dan cerita kita sudah menunggu di dekat api. Kami rindu.', from: 'Dari cucu-cucu yang bandel' },

  cover(c, w, h) {
    c.fillStyle = '#245240'; c.fillRect(0, 0, w, h);
    // kertas dinding bermotif ranting
    for (let y = 0; y < 9; y++) for (let x = 0; x < 8; x++) { const X = 25 + x * 66 + (y % 2) * 33, Y = 24 + y * 40; if (Y > 40 && Y < 205 && X > 60 && X < 440) continue; c.strokeStyle = '#356b53'; c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(X, Y + 13); c.lineTo(X, Y - 11); c.moveTo(X, Y + 5); c.lineTo(X - 8, Y - 3); c.moveTo(X, Y + 5); c.lineTo(X + 8, Y - 3); c.stroke(); c.fillStyle = '#c4574a'; c.beginPath(); c.arc(X, Y - 14, 2.6, 0, 7); c.fill(); }
    c.fillStyle = '#5b3524'; c.fillRect(0, 610, w, 90); c.fillStyle = '#6d412b'; for (let i = 0; i < 4; i++) c.fillRect(0, 614 + i * 23, w, 19);
    // badan bata
    c.fillStyle = '#8e3a2b'; c.fillRect(62, 285, 376, 335);
    for (let y = 0; y < 14; y++) for (let x = -1; x < 9; x++) { const X = 64 + x * 48 + (y % 2) * 24, Y = 288 + y * 24, a = Math.max(64, X), b = Math.min(436, X + 45); if (b - a < 5) continue; c.fillStyle = ['#b5503a', '#a84835', '#bf5d43'][(x * 5 + y * 3 + 12) % 3]; c.beginPath(); c.roundRect(a, Y, b - a, 21, 3); c.fill(); }
    // lubang api
    const mouth = () => { c.beginPath(); c.moveTo(142, 620); c.lineTo(142, 476); c.quadraticCurveTo(142, 398, 250, 398); c.quadraticCurveTo(358, 398, 358, 476); c.lineTo(358, 620); c.closePath(); };
    c.save(); mouth(); c.lineWidth = 22; c.strokeStyle = '#e9d9ba'; c.stroke(); c.fillStyle = '#2a1312'; c.fill(); c.clip();
    const gl = c.createRadialGradient(250, 600, 10, 250, 590, 170); gl.addColorStop(0, 'rgba(255,150,50,.85)'); gl.addColorStop(1, 'rgba(120,30,20,0)'); c.fillStyle = gl; c.fillRect(120, 380, 260, 250); c.restore();
    const flame = (s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(250 - 74 * s, 600); c.bezierCurveTo(250 - 96 * s, 600 - 70 * s, 250 - 50 * s, 600 - 84 * s, 250 - 56 * s, 600 - 132 * s); c.bezierCurveTo(250 - 22 * s, 600 - 108 * s, 250 - 24 * s, 600 - 84 * s, 250 - 16 * s, 600 - 78 * s); c.bezierCurveTo(250 - 14 * s, 600 - 120 * s, 250 + 4 * s, 600 - 150 * s, 250 + 12 * s, 600 - 178 * s); c.bezierCurveTo(250 + 40 * s, 600 - 130 * s, 250 + 30 * s, 600 - 100 * s, 250 + 36 * s, 600 - 80 * s); c.bezierCurveTo(250 + 48 * s, 600 - 92 * s, 250 + 50 * s, 600 - 104 * s, 250 + 54 * s, 600 - 118 * s); c.bezierCurveTo(250 + 94 * s, 600 - 60 * s, 250 + 84 * s, 600 - 26 * s, 250 + 72 * s, 600); c.fill(); };
    flame(1.0, '#d9441f'); flame(0.76, '#f27f22'); flame(0.52, '#ffbe3d'); flame(0.29, '#fff0b0');
    c.lineCap = 'round'; c.lineWidth = 24; c.strokeStyle = '#6a3d28'; c.beginPath(); c.moveTo(176, 604); c.lineTo(324, 604); c.stroke(); c.fillStyle = '#d8a46a'; for (const x of [176, 324]) { c.beginPath(); c.arc(x, 604, 10, 0, 7); c.fill(); }
    // rak dan lilin
    c.fillStyle = '#4a2a1c'; c.fillRect(44, 284, 412, 9); c.fillStyle = '#7d4c30'; c.fillRect(34, 256, 432, 30); c.fillStyle = '#94603d'; c.fillRect(34, 256, 432, 8);
    for (const [x, hh] of [[66, 44], [96, 30], [404, 30], [434, 44]]) { c.fillStyle = '#f7ead0'; c.fillRect(x - 8, 256 - hh, 16, hh); c.fillStyle = 'rgba(160,110,60,.25)'; c.fillRect(x + 2, 256 - hh, 6, hh); c.fillStyle = 'rgba(255,190,80,.28)'; c.beginPath(); c.arc(x, 246 - hh, 20, 0, 7); c.fill(); c.fillStyle = '#ffc44d'; c.beginPath(); c.ellipse(x, 246 - hh, 5, 10, 0, 0, 7); c.fill(); }
    // untaian daun
    for (let i = 0; i <= 60; i++) { const p = i / 60, x = 46 + p * 408, y = 278 + Math.abs(Math.sin(p * Math.PI * 3)) * 26; c.strokeStyle = i % 2 ? '#2f6b4c' : '#3f8159'; c.lineWidth = 6; for (const a of [0.6, 1.6, 2.6]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a + i) * 11, y + Math.sin(a) * 11); c.stroke(); } if (i % 6 === 3) { c.fillStyle = '#e8b23f'; c.beginPath(); c.arc(x, y + 5, 6, 0, 7); c.fill(); } }
    // kaus kaki
    const sock = (x, y, col, cuff, d) => { c.fillStyle = col; c.beginPath(); c.moveTo(x - 15, y); c.lineTo(x + 15, y); c.lineTo(x + 15, y + 50); c.quadraticCurveTo(x + (d > 0 ? 42 : 15), y + 56, x + (d > 0 ? 38 : 12), y + 78); c.quadraticCurveTo(x, y + 90, x - (d > 0 ? 12 : 38), y + 78); c.quadraticCurveTo(x - (d > 0 ? 15 : 42), y + 56, x - 15, y + 50); c.fill(); c.fillStyle = cuff; c.beginPath(); c.roundRect(x - 19, y - 6, 38, 18, 5); c.fill(); };
    sock(100, 322, '#efe0c0', '#a83232', 1); sock(400, 322, '#2f6b4c', '#f7ead0', -1);
    // karpet dan kucing tidur
    c.fillStyle = '#efe0c0'; c.beginPath(); c.ellipse(250, 660, 205, 30, 0, 0, 7); c.fill(); c.strokeStyle = '#b5503a'; c.lineWidth = 4; c.beginPath(); c.ellipse(250, 660, 190, 24, 0, 0, 7); c.stroke();
    c.fillStyle = '#3d3a45'; c.beginPath(); c.ellipse(262, 640, 78, 32, 0, 0, 7); c.fill(); c.beginPath(); c.arc(196, 644, 25, 0, 7); c.fill(); for (const s of [-1, 1]) { c.beginPath(); c.moveTo(196 + s * 22, 640); c.lineTo(196 + s * 19, 607); c.lineTo(196 + s * 3, 624); c.fill(); }
    c.strokeStyle = '#3d3a45'; c.lineWidth = 14; c.beginPath(); c.moveTo(334, 644); c.quadraticCurveTo(350, 672, 290, 670); c.lineTo(250, 668); c.stroke();
    c.strokeStyle = '#f7ead0'; c.lineWidth = 2.5; for (const s of [-1, 1]) { c.beginPath(); c.arc(196 + s * 10, 643, 5, 0.2, 2.9); c.stroke(); } c.fillStyle = '#e8a08c'; c.beginPath(); c.arc(196, 652, 3, 0, 7); c.fill();
    c.fillStyle = '#fbeccb'; c.textAlign = 'center'; c.font = '66px "Yeseva One", Georgia, serif'; c.fillText('Hangatnya', 250, 104); c.fillText('Natal', 250, 176);
  },

  build(k) {
    const { seg, E, THREE: T } = k, W = 5, H = 7, BZ = -3.4;
    k.sky('#1d0e0d', '#3a1d17', '#6b3824'); k.scene.fog = new T.Fog('#40211a', 20, 38);
    k.light({ key: '#ffe2bd', power: 1.9, from: [-3.5, 8, 8], sky: '#ffdcb8', ground: '#5a3020', fill: 0.95, size: 7.5, env: 0.35 });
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
    const texMat = (tex, o = {}) => new T.MeshStandardMaterial({ map: tex, roughness: 0.85, ...o });
    const repeat = (tex, x, y) => { tex.wrapS = tex.wrapT = T.RepeatWrapping; tex.repeat.set(x, y); return tex; };

    /* ---- tekstur ---- */
    const planks = (a, b, n) => (c, w, h) => { const r = k.rng(n); c.fillStyle = a; c.fillRect(0, 0, w, h); const q = w / n; for (let i = 0; i < n; i++) { c.fillStyle = b[i % b.length]; c.fillRect(i * q + 1.5, 0, q - 3, h); c.strokeStyle = 'rgba(40,16,8,.16)'; c.lineWidth = 2; for (let j = 0; j < 7; j++) { const x = i * q + 6 + r() * (q - 12); c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 8, h * 0.3, x - 8, h * 0.7, x, h); c.stroke(); } c.fillStyle = a; c.fillRect(i * q, r() * h, q, 3); } };
    const wallpaper = (pw, ph) => (c, w, h) => {
      const u = w / pw; c.fillStyle = '#2b5f4a'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
      for (let y = 0; y * 0.42 < ph + 0.4; y++) for (let x = 0; x * 0.5 < pw + 0.5; x++) { const X = (x * 0.5 + (y % 2) * 0.25) * u, Y = y * 0.42 * u, s = u / 100; c.strokeStyle = '#437b60'; c.lineWidth = 3.4 * s; c.beginPath(); c.moveTo(X, Y + 13 * s); c.lineTo(X, Y - 9 * s); for (const d of [-1, 1]) { c.moveTo(X, Y + 7 * s); c.lineTo(X + d * 9 * s, Y - 1 * s); c.moveTo(X, Y); c.lineTo(X + d * 7 * s, Y - 7 * s); } c.stroke(); c.fillStyle = '#d0705a'; c.beginPath(); c.arc(X, Y - 13 * s, 3 * s, 0, 7); c.fill(); }
      const wy = h - 1.0 * u; c.fillStyle = '#efe0c2'; c.fillRect(0, wy, w, u); c.fillStyle = '#d9c49c'; c.fillRect(0, wy, w, 0.05 * u); c.fillRect(0, h - 0.12 * u, w, 0.03 * u); c.strokeStyle = '#ccb68c'; c.lineWidth = 0.022 * u; for (let x = 0.12; x < pw; x += 0.62) c.strokeRect(x * u, wy + 0.17 * u, 0.5 * u, 0.58 * u); c.fillStyle = '#8a5736'; c.fillRect(0, wy - 0.05 * u, w, 0.07 * u);
    };
    const plaid = repeat(k.canvasTex(256, 256, (c, w) => { c.fillStyle = '#a8322f'; c.fillRect(0, 0, w, w); for (const [p, s, col] of [[30, 46, 'rgba(24,62,48,.75)'], [128, 14, 'rgba(24,62,48,.8)'], [186, 8, 'rgba(250,228,180,.9)'], [100, 5, 'rgba(250,228,180,.8)']]) { c.fillStyle = col; c.fillRect(p, 0, s, w); c.globalAlpha = 0.75; c.fillRect(0, p, w, s); c.globalAlpha = 1; } }), 1, 1);
    const brick = repeat(k.canvasTex(512, 512, (c, w, h) => { const r = k.rng(8); c.fillStyle = '#d3b08c'; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = -1; x < 4; x++) { c.fillStyle = ['#b04a35', '#9f4030', '#c05c42', '#a84a3a'][Math.floor(((x + 4) % 4) * 1.7 + y * 2.3) % 4]; c.beginPath(); c.roundRect(x * 128 + (y % 2) * 64 + 4, y * 64 + 4, 120, 56, 6); c.fill(); c.fillStyle = 'rgba(255,220,180,.12)'; c.fillRect(x * 128 + (y % 2) * 64 + 8, y * 64 + 6, 110, 6); } for (let i = 0; i < 300; i++) { c.fillStyle = 'rgba(60,20,10,.12)'; c.fillRect(r() * w, r() * h, 4, 3); } }), 0.95, 0.95);

    /* ---- meja kayu dan barang di sekitar kartu ---- */
    const table = k.mesh(new T.CircleGeometry(15, 56), texMat(repeat(k.canvasTex(1024, 1024, planks('#2e1710', ['#5c3323', '#673a27', '#54301f', '#613625'], 6)), 4, 4)), k.scene, [0, -0.1, -1]); table.rotation.x = -Math.PI / 2;
    const props = k.group();
    const gift = (g, x, y, z, w, h, d, col, rib, ry = 0) => { const q = k.group(g, [x, y, z]); q.rotation.y = ry; k.box(w, h, d, col, q, [0, h / 2, 0]); k.box(w * 0.16, h + 0.02, d + 0.02, rib, q, [0, h / 2, 0]); k.box(w + 0.02, h + 0.02, d * 0.16, rib, q, [0, h / 2, 0]); for (const s of [-1, 1]) { const b = k.mesh(new T.TorusGeometry(0.11 * w + 0.03, 0.028, 6, 14), rib, q, [s * (0.11 * w + 0.03), h + 0.07, 0]); b.rotation.x = 0.5; } return q; };
    gift(props, -4.5, -0.1, -1.9, 1.5, 0.9, 1.1, texMat(plaid), '#e6b550', 0.35); gift(props, -5.4, -0.1, -0.1, 1.0, 0.7, 1.0, '#2f6b52', '#f3e4c4', -0.3); gift(props, 4.9, -0.1, -2.5, 1.2, 1.2, 1.2, '#efe0c2', '#a8322f', 0.5); gift(props, 6.3, -0.1, -1.4, 1.1, 0.7, 0.9, '#a8322f', '#e6b550', -0.2);
    // cokelat panas
    k.cyl(0.55, 0.48, 0.95, '#f3e4c4', props, [4.55, 0.38, 0.9]); k.cyl(0.5, 0.5, 0.02, '#5b2d1c', props, [4.55, 0.83, 0.9]); k.cyl(0.555, 0.52, 0.22, '#a8322f', props, [4.55, 0.42, 0.9]); const ear = k.mesh(new T.TorusGeometry(0.27, 0.075, 8, 18), '#f3e4c4', props, [5.15, 0.4, 0.9]); ear.rotation.y = 0; for (const [x, z, r] of [[4.4, 0.8, 0.4], [4.72, 0.95, 1], [4.5, 1.15, 0.2]]) { const m = k.box(0.2, 0.14, 0.2, '#fff6e2', props, [x, 0.88, z]); m.rotation.y = r; }
    const sprig = (x, z, a, s) => { const q = k.group(props, [x, -0.05, z]); q.rotation.y = a; q.scale.setScalar(s); k.box(1.7, 0.05, 0.05, '#5a3826', q, [0.85, 0.05, 0]); for (let i = 0; i < 22; i++) { const u = 0.15 + i * 0.075, l = 0.55 * (1 - i / 34), n = k.box(l, 0.035, 0.05, i % 3 ? '#3b7558' : '#2c5d47', q, [u + l * 0.3, 0.07 + (i % 2) * 0.03, (i % 2 ? 1 : -1) * l * 0.33]); n.rotation.y = i % 2 ? -0.8 : 0.8; } for (let i = 0; i < 3; i++) k.ball(0.09, '#b8322f', q, [0.12 + i * 0.13, 0.12, (i - 1) * 0.12], 10); };
    sprig(-3.6, 2.7, 2.6, 1.2); sprig(3.5, 2.6, 0.45, 1.2); sprig(-3.4, -3.3, 2.9, 1.1); sprig(3.4, -4.0, 0.2, 1.1);
    for (const [x, z] of [[-4.4, 1.3], [-4.0, 1.75]]) { const p = k.cyl(0.36, 0.36, 0.09, '#c98a4b', props, [x, -0.05 + (x > -4.2 ? 0.05 : 0), z], 22); for (let i = 0; i < 6; i++) k.ball(0.045, '#5b2d1c', props, [x + Math.cos(i * 2.2) * 0.2, p.position.y + 0.05, z + Math.sin(i * 2.2) * 0.2], 6); }
    bake(props);
    // lampu kabur di kejauhan
    const bok = k.rng(31), bokeh = Array.from({ length: 16 }, (_, i) => k.halo(['#ffb35c', '#ff8a4c', '#ffd98c'][i % 3], 1.1 + bok() * 1.5, k.scene, [(i - 7.5) * 1.35, 3.2 + 2.2 * Math.sin(i * 0.8) + bok() * 1.5, -9 - bok() * 2], 0.3));

    /* ---- lantai, dinding ---- */
    const floor = k.box(W, 0.08, H, '#7a4a30', k.scene, [0, -0.045, 0]); const boards = k.mesh(new T.PlaneGeometry(W, H), texMat(k.canvasTex(700, 980, planks('#5a321f', ['#a9683f', '#b57447', '#9d5f3a', '#ae6c43'], 9)), { roughness: 0.6 }), k.scene, [0, 0.003, 0]); boards.rotation.x = -Math.PI / 2; floor.castShadow = false;
    const sideTex = k.canvasTex(1400, 500, wallpaper(7, 2.5)), sides = [-1, 1].map(s => {
      const hinge = k.group(k.scene, [(s * W) / 2, 0.1, 0]), flat = k.group(hinge); flat.rotation.x = -Math.PI / 2;
      k.cover(W / 2, H, flat, [(-s * W) / 4, 0, 0], s < 0 ? [0, 0, 0.5, 1] : [0.5, 0, 1, 1], '#8a5736');
      const inner = k.mesh(new T.PlaneGeometry(H, W / 2), texMat(sideTex), flat, [(-s * W) / 4, 0, -0.013]); inner.rotation.set(0, Math.PI, (-s * Math.PI) / 2, 'YXZ'); inner.castShadow = false;
      // jendela malam bersalju (z grup = arah ke dalam ruangan)
      const win = k.group(flat, [-s * 1.74, 1.3, -0.02]); win.rotation.set(0, Math.PI, (-s * Math.PI) / 2, 'YXZ');
      k.plane(1.7, 1.3, k.canvasTex(340, 260, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#16294f'); g.addColorStop(1, '#5f86b0'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#fff3cf'; c.beginPath(); c.arc(262, 62, 24, 0, 7); c.fill(); c.fillStyle = '#2b4d6e'; for (let i = 0; i < 6; i++) { const x = 20 + i * 62, q = 50 + (i % 3) * 22; c.beginPath(); c.moveTo(x - 30, 214); c.lineTo(x, 214 - q); c.lineTo(x + 30, 214); c.fill(); } c.fillStyle = '#e9f3fb'; c.beginPath(); c.moveTo(0, 212); c.quadraticCurveTo(170, 180, w, 216); c.lineTo(w, h); c.lineTo(0, h); c.fill(); }), win, [0, 0, 0.012]);
      const bars = k.group(win); for (const y of [-0.68, 0.68]) k.box(1.86, 0.1, 0.08, '#f3e4c4', bars, [0, y, 0.05]); for (const x of [-0.88, 0, 0.88]) k.box(x ? 0.1 : 0.05, 1.36, 0.07, '#f3e4c4', bars, [x, 0, 0.05]); k.box(1.7, 0.05, 0.06, '#f3e4c4', bars, [0, 0, 0.05]); k.box(2.1, 0.07, 0.22, '#8a5736', bars, [0, -0.75, 0.1]);
      for (const q of [-1, 1]) { const cu = new T.Shape(); cu.moveTo(q * 1.15, 0.8); cu.lineTo(q * 0.45, 0.8); cu.quadraticCurveTo(q * 0.55, 0.1, q * 0.98, -0.1); cu.lineTo(q * 1.0, -0.82); cu.lineTo(q * 1.22, -0.82); k.cut(cu, 0.06, '#a8322f', bars, [0, 0, 0.12]); } k.box(2.5, 0.05, 0.05, k.gold(), bars, [0, 0.82, 0.14]); bake(bars);
      const r = k.rng(50 + s), n = 46, seed = Array.from({ length: n }, () => [r() - 0.5, r(), 0.5 + r() * 0.7, r() * 6.3]), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3));
      const p = new T.Points(g, new T.PointsMaterial({ color: '#ffffff', size: 0.045, transparent: true, opacity: 0.95, toneMapped: false })); p.frustumCulled = false; win.add(p);
      return { hinge, s, win, snow: t => { const a = g.attributes.position; seed.forEach((q, i) => { const y = (((q[1] - t * 0.12 * q[2]) % 1) + 1) % 1; a.setXYZ(i, q[0] * 1.55 + 0.06 * Math.sin(t + q[3]), (y - 0.5) * 1.25, 0.03); }); a.needsUpdate = true; } };
    });

    const back = k.group(k.scene, [0, 0.02, BZ]), BH = 6.86, EV = 6.26;
    const gable = new T.Shape([[-2.5, 0], [2.5, 0], [2.5, EV], [0, BH], [-2.5, EV]].map(p => new T.Vector2(...p)));
    k.cut(gable, 0.05, '#c9a878', back, [0, 0, -0.03]); const wg = new T.ShapeGeometry(gable), wuv = wg.attributes.uv, wp = wg.attributes.position; for (let i = 0; i < wuv.count; i++) wuv.setXY(i, wp.getX(i) / 5 + 0.5, wp.getY(i) / 7);
    k.mesh(wg, texMat(k.canvasTex(1000, 1400, wallpaper(5, 7))), back).castShadow = false;
    // punggung dinding: kertas kado bermotif
    k.mesh(wg.clone(), texMat(k.canvasTex(700, 980, (c, w, h) => { c.fillStyle = '#efe0c2'; c.fillRect(0, 0, w, h); for (let y = 0; y < 15; y++) for (let x = 0; x < 11; x++) { const X = 35 + x * 70 + (y % 2) * 35, Y = 30 + y * 68; c.fillStyle = (x + y) % 2 ? '#a8322f' : '#2f6b52'; c.beginPath(); k.starPts(17, 7, 6).forEach(([a, b]) => c.lineTo(X + a, Y + b)); c.fill(); } c.strokeStyle = '#a8322f'; c.lineWidth = 16; c.beginPath(); c.moveTo(20, h); c.lineTo(20, h * (1 - EV / 7) + 14); c.lineTo(w / 2, h * (1 - BH / 7) + 20); c.lineTo(w - 20, h * (1 - EV / 7) + 14); c.lineTo(w - 20, h); c.stroke(); }), { side: T.BackSide }), back, [0, 0, -0.058]).castShadow = false;
    const trim = k.group(back); for (const s of [-1, 1]) { const b = k.box(2.68, 0.13, 0.2, '#8a5736', trim, [s * 1.27, (EV + BH) / 2 + 0.05, 0.04]); b.rotation.z = -s * Math.atan2(BH - EV, 2.5); k.box(0.1, EV, 0.12, '#8a5736', trim, [s * 2.46, EV / 2, 0.03]); }

    /* perapian: skala z tumbuh dari rata ke penuh */
    const hearth = k.group(back, [0, 0, 0]), brickM = texMat(brick, { roughness: 0.95 }), wood = '#7d4c30', FW = 2.9, FH = 1.95, FD = 0.75;
    const front = new T.Shape([[-FW / 2, 0], [FW / 2, 0], [FW / 2, FH], [-FW / 2, FH]].map(p => new T.Vector2(...p))), mouth = new T.Path(); mouth.moveTo(-0.76, 0.12); mouth.lineTo(-0.76, 0.95); mouth.quadraticCurveTo(-0.74, 1.4, 0, 1.4); mouth.quadraticCurveTo(0.74, 1.4, 0.76, 0.95); mouth.lineTo(0.76, 0.12); front.holes.push(mouth);
    k.cut(front, 0.12, brickM, hearth, [0, 0, FD - 0.06]); for (const s of [-1, 1]) k.box(0.1, FH, FD, brickM, hearth, [s * (FW / 2 - 0.05), FH / 2, FD / 2]);
    const ringS = new T.Shape(); ringS.moveTo(-0.88, 0.12); ringS.lineTo(-0.88, 0.97); ringS.quadraticCurveTo(-0.84, 1.52, 0, 1.52); ringS.quadraticCurveTo(0.84, 1.52, 0.88, 0.97); ringS.lineTo(0.88, 0.12); ringS.holes.push(mouth); k.cut(ringS, 0.06, '#ead9b6', hearth, [0, 0, FD + 0.03]);
    k.box(1.6, 1.42, 0.03, '#3a1a14', hearth, [0, 0.75, 0.03]); for (const s of [-1, 1]) k.box(0.03, 1.4, 0.66, '#4a2219', hearth, [s * 0.79, 0.75, 0.35]); k.box(1.6, 0.12, 0.7, '#4a2a20', hearth, [0, 0.06, 0.36]);
    k.box(3.2, 0.1, 0.5, '#b9a58a', hearth, [0, 0.05, FD + 0.24]); k.box(3.3, 0.15, FD + 0.3, wood, hearth, [0, FH + 0.1, (FD + 0.3) / 2]); k.box(3.12, 0.09, FD + 0.18, '#6a3d28', hearth, [0, FH - 0.02, (FD + 0.18) / 2]);
    for (const [x, y, z, r, l] of [[0, 0.22, 0.3, 0.05, 1.15], [0.02, 0.22, 0.52, -0.06, 1.1], [0, 0.38, 0.4, 0.12, 0.9]]) { const g = k.group(hearth, [x, y, z]); g.rotation.set(0, r, r * 0.5); const c = k.cyl(0.085, 0.085, l, '#6b4230', g, null, 10); c.rotation.z = Math.PI / 2; for (const s of [-1, 1]) { const e = k.cyl(0.07, 0.07, 0.01, '#dcae74', g, [(s * l) / 2, 0, 0], 10); e.rotation.z = Math.PI / 2; } }
    bake(hearth); const mantelY = FH + 0.175, mz = FD + 0.3;

    // api kertas: 4 lapis, tepi atas dihitung ulang dari t
    const fires = [['#c8371a', 1.18, 0.62, 0.2, 5], ['#ee6d1c', 0.98, 0.56, 0.3, 4], ['#ffa92e', 0.76, 0.46, 0.4, 4], ['#ffe08a', 0.5, 0.34, 0.5, 3]].map(([col, h, hw, z, n], i) => {
      const N = 40, P = new Float32Array((N + 1) * 6), ix = []; for (let j = 0; j < N; j++) ix.push(j * 2, j * 2 + 2, j * 2 + 1, j * 2 + 1, j * 2 + 2, j * 2 + 3);
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setIndex(ix); const m = new T.Mesh(g, new T.MeshBasicMaterial({ color: col, toneMapped: false, fog: false, side: T.DoubleSide })); m.frustumCulled = false; m.position.set(0, 0.2, z); hearth.add(m);
      return (t, on) => { for (let j = 0; j <= N; j++) { const u = j / N, x = (u * 2 - 1) * hw, f = (((u * n + 0.35 * Math.sin(t * 0.9 + i)) % 1) + 1) % 1, id = Math.floor(u * n + 0.35 * Math.sin(t * 0.9 + i)), tip = f < 0.55 ? (f / 0.55) ** 1.5 : ((1 - f) / 0.45) ** 1.1, env = Math.sin(Math.PI * (0.06 + 0.88 * u)) ** 0.8, y = on * h * env * (0.36 + 0.64 * tip * (0.78 + 0.22 * Math.sin(t * (4.3 + (id & 1)) + id * 2.1 + i))); P.set([x, 0, 0, x + (0.05 * Math.sin(t * 3.1 + u * 5 + i) + 0.03) * tip, y, 0], j * 6); } g.attributes.position.needsUpdate = true; };
    });
    const fireLight = k.bulb('#ff8a3a', 0, 6.5, k.scene, [0, 0.95, -1.9]), fireHalo = k.halo('#ff8a3a', 3.4, hearth, [0, 0.7, 0.9], 0);
    const sparks = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ color: '#ffc05c', size: 0.045, transparent: true, toneMapped: false, depthWrite: false })); sparks.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(42), 3)); sparks.frustumCulled = false; hearth.add(sparks);

    // bingkai ucapan
    const MW = 4.15, MH = 3.5, pic = k.group(back, [0, 4.36, 0.02]); for (const s of [-1, 1]) { k.box(MW + 0.3, 0.15, 0.14, k.gold(), pic, [0, s * (MH / 2 + 0.05), 0.07]); k.box(0.15, MH + 0.24, 0.14, k.gold(), pic, [s * (MW / 2 + 0.05), 0, 0.07]); for (const q of [-1, 1]) k.ball(0.12, k.gold(), pic, [s * (MW / 2 + 0.05), q * (MH / 2 + 0.05), 0.13], 12); } k.box(MW, MH, 0.04, '#f6e8cb', pic, [0, 0, 0.03]); bake(pic);
    k.message(MW, MH, {
      bg: '#fbf0d8', ink: '#3b231b', accent: '#a3292b', pad: 0.12,
      decor(c, w, h) {
        c.strokeStyle = '#2f6b52'; c.lineWidth = 6; c.strokeRect(30, 30, w - 60, h - 60); c.lineWidth = 2; c.strokeRect(42, 42, w - 84, h - 84);
        for (const [x, y, sx, sy] of [[52, 52, 1, 1], [w - 52, 52, -1, 1], [52, h - 52, 1, -1], [w - 52, h - 52, -1, -1]]) { c.save(); c.translate(x, y); c.scale(sx, sy); c.fillStyle = '#2f6b52'; for (const a of [0.12, 0.79, 1.45]) { c.save(); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(26, -20, 58, 0); c.quadraticCurveTo(26, 20, 0, 0); c.fill(); c.restore(); } c.fillStyle = '#b8322f'; for (const [u, v] of [[6, 6], [22, 8], [8, 22]]) { c.beginPath(); c.arc(u, v, 9, 0, 7); c.fill(); } c.restore(); }
      }
    }, pic, [0, 0, 0.062]).material.fog = false;
    // jendela bulat kecil di bawah atap
    k.cyl(0.2, 0.2, 0.05, k.gold(), trim, [0, 6.55, 0.03], 24).rotation.x = Math.PI / 2; k.cyl(0.16, 0.16, 0.06, '#3d6492', trim, [0, 6.55, 0.035], 24).rotation.x = Math.PI / 2; k.box(0.32, 0.025, 0.08, k.gold(), trim, [0, 6.55, 0.03]); k.box(0.025, 0.32, 0.08, k.gold(), trim, [0, 6.55, 0.03]); bake(trim);

    // untaian daun di rak, melorot dari lurus menjadi lengkung
    const gar = k.group(hearth, [0, mantelY - 0.04, mz + 0.03]), needles = new T.InstancedMesh(new T.ConeGeometry(0.035, 0.2, 5), k.mat('#3b7558'), 330), baubles = new T.InstancedMesh(new T.SphereGeometry(0.055, 10, 8), new T.MeshStandardMaterial({ roughness: 0.35 }), 21), gr = k.rng(17), gs = Array.from({ length: 330 }, (_, i) => [i / 329, gr() * 6.28, gr()]), O = new T.Object3D(), up = new T.Vector3(0, 1, 0), dv = new T.Vector3(), col = new T.Color();
    needles.castShadow = baubles.castShadow = true; needles.frustumCulled = baubles.frustumCulled = false; gar.add(needles, baubles); const wire = p => [-1.66 + 3.32 * p, -0.27 * Math.abs(Math.sin(p * Math.PI * 3)) ** 0.8];
    const gm = new T.Matrix4(), hang = (sag, len) => { gs.forEach(([p, a, q], i) => { const [x, y] = wire(p); O.position.set(x, y * sag, Math.cos(a) * 0.04 + 0.02); dv.set(Math.sin(a * 3) * 0.8, Math.sin(a), Math.cos(a) * 0.8).normalize(); O.quaternion.setFromUnitVectors(up, dv); O.position.addScaledVector(dv, 0.06); O.scale.setScalar(p <= len ? 0.8 + q * 0.5 : 0.0001); O.updateMatrix(); needles.setMatrixAt(i, O.matrix); }); for (let i = 0; i < 21; i++) { const p = (i + 0.5) / 21, [x, y] = wire(p), v = p <= len ? 1 : 0.0001; gm.makeScale(v, v, v).setPosition(x, y * sag - 0.03, 0.11); baubles.setMatrixAt(i, gm); } needles.instanceMatrix.needsUpdate = baubles.instanceMatrix.needsUpdate = true; };
    for (let i = 0; i < 21; i++) baubles.setColorAt(i, col.set(['#d8a63c', '#b8322f', '#f3e4c4'][i % 3])); for (let i = 0; i < 330; i++) needles.setColorAt(i, col.set(i % 3 ? '#ffffff' : '#a8d8b0'));

    // kaus kaki
    const sock = new T.Shape(); sock.moveTo(-0.13, 0); sock.lineTo(0.13, 0); sock.lineTo(0.13, -0.36); sock.quadraticCurveTo(0.36, -0.42, 0.33, -0.58); sock.quadraticCurveTo(0.2, -0.68, -0.04, -0.62); sock.quadraticCurveTo(-0.15, -0.56, -0.13, -0.36); sock.closePath();
    const plaidS = repeat(plaid.clone(), 2, 2); plaidS.needsUpdate = true;
    const socks = [[-1.3, '#f0e0bf', '#a8322f'], [-0.98, texMat(plaidS), '#f7ead0'], [0.98, '#2f6b52', '#f7ead0'], [1.27, '#d8a63c', '#a8322f']].map(([x, m, cuff], i) => { const g = k.group(hearth, [x, FH - 0.12, mz - 0.02 + (i % 2) * 0.1]); g.scale.setScalar(0.72); k.cut(sock, 0.09, m, g, null, 0.025); k.cut([[-0.18, -0.08], [0.18, -0.08], [0.18, 0.07], [-0.18, 0.07]], 0.13, cuff, g, null, 0.03); for (let j = 0; j < 2; j++) k.ball(0.035, cuff, g, [-0.02 + j * 0.1, -0.28 - j * 0.16, 0.06], 6); return bake(g); });
    // lilin di rak
    const candles = [[-1.5, 0.34], [-1.27, 0.22], [-1.02, 0.28], [1.02, 0.2], [1.27, 0.3], [1.5, 0.38]].map(([x, h], i) => { const g = k.group(hearth, [x, mantelY, 0.62]); k.cyl(0.095, 0.11, 0.035, k.gold(), g, [0, 0.017, 0], 14); k.cyl(0.06, 0.063, h * 0.8, '#f8ecd2', g, [0, 0.03 + h * 0.4, 0], 12); bake(g); const f = k.mesh(new T.SphereGeometry(0.032, 8, 8), new T.MeshBasicMaterial({ color: '#ffe6ad', toneMapped: false }), g, [0, 0.1 + h * 0.8, 0], false); const ha = k.halo('#ff9238', 0.55, g, [0, 0.1 + h * 0.8, 0.05], 0); return { f, ha, at: 5.0 + i * 0.16, i }; });

    /* ---- perabot yang terbuka dari lantai ---- */
    const pops = [], pop = (x, z, at, ry = 0) => { const g = k.group(k.scene, [x, 0.01, z]), q = k.group(g); q.rotation.y = ry; pops.push([g, at]); return q; };
    // karpet
    const rug = k.mesh(new T.CircleGeometry(1, 48), texMat(k.canvasTex(512, 512, (c, w) => { const m = w / 2; for (const [r, a] of [[256, '#a8322f'], [232, '#f0e0bf'], [196, '#2f6b52'], [180, '#f0e0bf'], [92, '#d8a63c'], [80, '#f0e0bf']]) { c.fillStyle = a; c.beginPath(); c.arc(m, m, r, 0, 7); c.fill(); } c.fillStyle = '#a8322f'; for (let i = 0; i < 20; i++) { const a = (i * Math.PI) / 10; c.beginPath(); c.arc(m + Math.cos(a) * 136, m + Math.sin(a) * 136, i % 2 ? 15 : 8, 0, 7); c.fill(); } })), k.scene, [0, 0.03, -1.15]); rug.rotation.x = -Math.PI / 2; rug.castShadow = false;
    // pohon Natal kecil di kiri
    const tree = pop(-1.78, -1.95, 3.0), lamps = [0, 1, 2].map(i => new T.MeshStandardMaterial({ color: ['#ffd36b', '#ff8a5c', '#fff0c4'][i], emissive: ['#ffb02e', '#ff5a2e', '#ffd98a'][i], emissiveIntensity: 0 }));
    const pot = k.cyl(0.24, 0.18, 0.3, texMat(plaid), tree, [0, 0.16, 0], 18); k.cyl(0.06, 0.07, 0.3, '#6b4230', tree, [0, 0.4, 0], 8); for (let i = 0; i < 5; i++) k.cone(0.62 - i * 0.105, 0.56, i % 2 ? '#33705a' : '#2a6049', tree, [0, 0.68 + i * 0.31, 0], 14);
    for (let i = 0; i < 26; i++) { const p = i / 26, a = i * 2.4, r = 0.56 * (1 - p) + 0.07; k.ball(0.045, i % 2 ? lamps[(i >> 1) % 3] : ['#b8322f', '#d8a63c'][(i >> 1) % 2], tree, [Math.cos(a) * r, 0.52 + p * 1.5, Math.sin(a) * r], 8); }
    k.star(0.15, k.glow('#ffcf5a', 1), tree, [0, 2.3, 0]); bake(tree); pot.visible = true;
    const gifts = pop(-1.45, -1.3, 3.4); gift(gifts, 0, 0, 0, 0.42, 0.3, 0.36, '#a8322f', '#f3e4c4', 0.4); gift(gifts, -0.52, 0, 0.12, 0.34, 0.42, 0.32, '#efe0c2', '#2f6b52', -0.3); gift(gifts, 0.02, 0.3, 0, 0.26, 0.18, 0.24, '#d8a63c', '#a8322f', 0.9); bake(gifts);
    // kursi berlengan dan selimut kotak-kotak
    const chair = pop(1.74, -1.55, 3.15, -0.62), cc = '#c9843c', pad = (w, h, d, m, p, r = 0.07) => k.cut([[-w / 2 + r, -h / 2 + r], [w / 2 - r, -h / 2 + r], [w / 2 - r, h / 2 - r], [-w / 2 + r, h / 2 - r]], d - r * 2, m, chair, p, r);
    pad(0.95, 0.3, 0.85, cc, [0, 0.36, 0]); const cushion = pad(0.68, 0.18, 0.7, '#dc9a4e', [0, 0.57, 0.06]); cushion.castShadow = false; const bk = pad(0.92, 1.15, 0.24, cc, [0, 0.9, -0.36], 0.09); bk.rotation.x = -0.12; for (const s of [-1, 1]) { pad(0.2, 0.42, 0.88, cc, [s * 0.48, 0.62, 0.02], 0.08); for (const z of [-0.32, 0.32]) k.cyl(0.04, 0.028, 0.2, '#5a3422', chair, [s * 0.38, 0.1, z], 8); }
    for (const [x, y] of [[-0.2, 1.05], [0.2, 1.05], [0, 0.85]]) k.ball(0.03, '#8a5226', chair, [x, y, -0.2], 8);
    const thr = new T.PlaneGeometry(0.46, 1.5, 6, 24), tp = thr.attributes.position; // selimut melengkung di atas sandaran
    const drape = [[0.62, -0.17], [1.42, -0.29], [1.56, -0.4], [1.42, -0.54], [0.72, -0.5]], curve = new T.CatmullRomCurve3(drape.map(([y, z]) => new T.Vector3(0, y, z))); for (let i = 0; i < tp.count; i++) { const u = tp.getY(i) / 1.5 + 0.5, x = tp.getX(i), q = curve.getPoint(1 - u); tp.setXYZ(i, x + 0.2, q.y, q.z + 0.012 * Math.sin(x * 26)); } thr.computeVertexNormals(); k.mesh(thr, texMat(plaid, { side: T.DoubleSide }), chair);
    const pil = pad(0.4, 0.36, 0.16, '#2f6b52', [-0.18, 0.83, -0.08], 0.08); pil.rotation.set(-0.25, 0.1, 0.15); bake(chair);
    // meja kecil: kue dan susu
    const stand = pop(1.0, -0.55, 3.6); k.cyl(0.3, 0.3, 0.045, wood, stand, [0, 0.42, 0], 24); k.cyl(0.035, 0.045, 0.4, wood, stand, [0, 0.2, 0], 8); k.cyl(0.17, 0.19, 0.04, wood, stand, [0, 0.02, 0], 16); k.cyl(0.075, 0.062, 0.16, '#a8322f', stand, [0.13, 0.52, 0.02], 14); k.cyl(0.066, 0.066, 0.01, '#5b2d1c', stand, [0.13, 0.6, 0.02], 14); const eh = k.mesh(new T.TorusGeometry(0.04, 0.013, 6, 12), '#a8322f', stand, [0.215, 0.52, 0.02]); eh.castShadow = false; k.cyl(0.13, 0.1, 0.02, '#f7ead0', stand, [-0.11, 0.455, 0.03], 18); for (let i = 0; i < 4; i++) k.cyl(0.05, 0.05, 0.022, '#c98a4b', stand, [-0.11 + Math.cos(i * 1.8) * 0.055, 0.475 + i * 0.014, 0.03 + Math.sin(i * 1.8) * 0.05], 10); bake(stand);
    const steam = [0, 1, 2].map(i => k.halo('#ffe9d0', 0.2, stand, [0.13, 0.7, 0.02], 0));

    // kucing tidur melingkar
    const cat = pop(-0.12, -1.0, 3.7, 0.25), fur = '#4b4854', fur2 = '#f3e6d0', body = live(k.group(cat)), b1 = k.ball(0.34, fur, body, [0.06, 0.2, 0], 22); b1.scale.set(1.35, 0.62, 0.95); const b2 = k.ball(0.23, fur, body, [0.3, 0.2, 0.04], 16); b2.scale.set(1, 0.9, 1.05);
    for (let i = 0; i < 4; i++) { const x = -0.14 + i * 0.14, f = Math.sqrt(1 - (x / 0.459) ** 2), st = k.mesh(new T.TorusGeometry(1, 0.05, 5, 18, 1.9).rotateZ(0.62), '#2f2c39', body, [0.06 + x, 0.2, 0], false); st.rotation.y = Math.PI / 2; st.scale.set(0.323 * f, 0.211 * f, 0.4); } bake(body);
    const head = live(k.group(cat, [-0.4, 0.19, 0.17])); { const h = k.ball(0.18, fur, head, null, 18); h.scale.set(1.12, 0.9, 0.95); for (const s of [-1, 1]) { const e = k.cone(0.07, 0.15, fur, head, [s * 0.12, 0.18, -0.02], 4); e.rotation.set(0, 0.78, 0); const e2 = k.cone(0.04, 0.09, '#d99a8c', head, [s * 0.12, 0.17, 0.02], 4); e2.rotation.y = 0.78; const m = k.ball(0.062, fur2, head, [s * 0.042, -0.05, 0.145], 10); m.scale.y = 0.8; const eye = k.mesh(new T.TorusGeometry(0.034, 0.009, 5, 10, Math.PI), '#1f1c26', head, [s * 0.08, 0.03, 0.158], false); eye.rotation.z = Math.PI; for (const q of [-0.1, 0.12]) { const w = k.box(0.13, 0.005, 0.005, fur2, head, [s * 0.17, -0.05 + q * 0.12, 0.15]); w.rotation.z = s * q; } } k.ball(0.02, '#d9867c', head, [0, -0.02, 0.2], 8); bake(head); }
    for (const s of [0, 1]) { const p = k.ball(0.07, fur2, cat, [-0.26 + s * 0.13, 0.06, 0.32], 10); p.scale.set(1.3, 0.7, 1); }
    const tail = []; { let p = live(k.group(cat, [0.5, 0.09, 0.05])); p.rotation.y = -0.9; for (let i = 0; i < 8; i++) { const s = k.ball(0.075 - i * 0.004, i > 5 ? fur2 : fur, p, [0.05, 0, 0], 9); s.scale.x = 1.35; tail.push(p); p = live(k.group(p, [0.1, 0, 0])); } } bake(cat);

    /* dinding samping merebah bila pengguna melihat dari samping */
    const wallAngle = [0, 0]; k.scene.onBeforeRender = (r, s, cam) => { const a = Math.atan2(cam.position.x, cam.position.z - BZ); sides.forEach((q, i) => { const side = Math.max(0, a * q.s - 0.12); q.hinge.rotation.z = -q.s * (wallAngle[i] + Math.min(0.85, side * 3.2) * (wallAngle[i] > 1.6 ? 1 : 0)); q.hinge.updateMatrixWorld(true); }); };
    const pt = k.portrait;
    return {
      duration: 7.4, sway: 0.05,
      shots: [
        { t: 0, look: [0, 0, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }, { t: 0.9, look: [0, 0, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] },
        { t: 3.0, look: [0, 2.2, -1], dir: [0.5, 0.6, 1], fit: pt ? [6.6, 9.4] : [9, 8.4], ease: E.sine },
        { t: 4.9, look: [0, 1.05, -2.2], dir: [-0.22, 0.26, 1], fit: pt ? [4.0, 5] : [5.4, 3.9], ease: E.sine },
        { t: 5.4, look: [0, 1.1, -2.2], dir: [-0.18, 0.24, 1], fit: pt ? [4.0, 5] : [5.4, 3.9], ease: E.lin },
        { t: 7.3, look: [0, pt ? 3.05 : 2.98, BZ], dir: [0, 0.055, 1], fit: pt ? [5.3, 8.6] : [8, 8.1], ease: E.io }
      ],
      update(t) {
        wallAngle[0] = 1.88 * seg(t, 0.8, 2.0, E.back); wallAngle[1] = 1.88 * seg(t, 0.95, 2.15, E.back); sides.forEach((s, i) => { s.snow(t); s.hinge.position.y = 0.1 - 0.08 * seg(t, 1.2, 2); s.win.visible = wallAngle[i] > 0.5; s.win.scale.z = seg(t, 1.6, 2.2) || 0.01; });
        const bw = seg(t, 1.5, 2.7, E.back); back.rotation.x = (Math.PI / 2) * (1 - bw); trim.scale.z = pic.scale.z = Math.max(0.01, seg(t, 2.2, 2.8)); trim.visible = pic.visible = t > 1.5;
        hearth.scale.z = Math.max(0.01, seg(t, 2.5, 3.3, E.spring)); hearth.visible = t > 1.5;
        for (const [g, at] of pops) { const p = seg(t, at - 0.4, at + 0.6, E.spring); g.visible = t > at - 0.4; g.scale.set(0.5 + 0.5 * p, Math.max(0.01, p), 0.5 + 0.5 * p); g.rotation.x = -0.9 * (1 - p); }
        const ru = seg(t, 2.7, 3.4, E.out); rug.visible = ru > 0; rug.scale.set(1.75 * Math.max(0.01, ru), 0.92 * Math.max(0.01, ru), 1);
        // api dan cahaya
        const on = seg(t, 3.7, 4.7, E.spring), fl = 1 + 0.1 * Math.sin(t * 9.1) + 0.07 * Math.sin(t * 13.7 + 1); fires.forEach(f => f(t, Math.max(0.001, on))); fireLight.intensity = 7.5 * Math.min(1, on) * fl; fireLight.position.x = 0.06 * Math.sin(t * 7); fireHalo.material.opacity = 0.32 * Math.min(1, on) * fl;
        const sp = sparks.geometry.attributes.position; for (let i = 0; i < 14; i++) { const u = (((t * (0.35 + (i % 4) * 0.07) + i * 0.37) % 1) + 1) % 1; sp.setXYZ(i, 0.45 * Math.sin(i * 2.7) + 0.07 * Math.sin(t * 3 + i), 0.35 + u * 0.95, 0.42 + 0.12 * Math.cos(i * 1.9)); } sp.needsUpdate = true; sparks.material.opacity = Math.min(1, on) * 0.9;
        hang(seg(t, 4.1, 5.0, E.spring) + 0.03 * Math.sin(t * 1.1), seg(t, 3.5, 4.2, E.lin)); gar.visible = t > 3.5;
        socks.forEach((s, i) => { const p = seg(t, 4.2 + i * 0.13, 4.9 + i * 0.13, E.bounce); s.visible = t > 4.2 + i * 0.13; s.position.y = FH - 0.12 + 0.5 * (1 - p); s.scale.y = 0.72 * Math.max(0.05, p); s.rotation.z = 0.35 * Math.exp(-2.2 * Math.max(0, t - 4.6 - i * 0.13)) * Math.sin(t * 7 + i) * p + 0.035 * Math.sin(t * 1.3 + i * 1.9); });
        for (const c of candles) { const p = seg(t, c.at, c.at + 0.35, E.back), w = 1 + 0.12 * Math.sin(t * 8 + c.i * 2.3); c.f.scale.set(p || 0.001, (2.1 * p * w) || 0.001, p || 0.001); c.f.rotation.z = 0.1 * Math.sin(t * 3.7 + c.i); c.ha.material.opacity = 0.42 * p * w; }
        lamps.forEach((m, i) => (m.emissiveIntensity = seg(t, 4.4 + i * 0.25, 4.9 + i * 0.25) * (1.15 + 0.7 * Math.sin(t * 2 + i * 2.1))));
        const br = Math.sin(t * 1.5); body.scale.set(1 + 0.012 * br, 1 + 0.06 * br, 1 + 0.02 * br); head.position.y = 0.19 + 0.008 * br; head.rotation.z = 0.1 + 0.015 * br; tail.forEach((g, i) => { if (i) g.rotation.y = -0.24 - (0.05 + i * 0.012) * Math.sin(t * 1.2 - i * 0.45); });
        steam.forEach((s, i) => { const u = (((t * 0.3 + i / 3) % 1) + 1) % 1; s.position.set(0.13 + 0.03 * Math.sin(t * 1.4 + i * 2), 0.64 + u * 0.4, 0.02); s.scale.setScalar(0.12 + u * 0.18); s.material.opacity = 0.28 * Math.sin(Math.PI * u) * seg(t, 4.2, 5); });
        bokeh.forEach((b, i) => (b.material.opacity = seg(t, 1.5, 3) * (0.24 + 0.1 * Math.sin(t * 0.8 + i * 1.9))));
      }
    };
  }
});
