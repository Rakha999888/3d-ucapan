/* Desa Bersalju: kartu pop-up. Sampul terbuka ke atas, rumah dan pohon kertas berdiri satu per satu, lampu jendela menyala. */
Kartu.register({
  id: 'desa', name: 'Desa Bersalju', opening: 'Kartu pop-up berdiri jadi desa kecil', tune: 'jingle', bg: '#16324f',
  defaults: { to: 'Untuk keluarga tersayang', message: 'Selamat Natal! Semoga rumah kita selalu hangat, penuh tawa, dan penuh damai.', from: 'Dari kami sekeluarga' },

  cover(c, w, h) {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#12294a'); g.addColorStop(0.65, '#3d6d99'); g.addColorStop(1, '#a9cde0'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff6dc'; c.beginPath(); c.arc(405, 215, 46, 0, 7); c.fill();
    const hill = (y, a, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); c.lineTo(0, y); c.bezierCurveTo(150, y - a, 330, y + a, w, y - a * 0.5); c.lineTo(w, h); c.fill(); };
    const tree = (x, y, s, a, b) => { for (let i = 0; i < 3; i++) { const q = s * (1 - i * 0.24), yy = y - i * s * 0.62; c.fillStyle = a; c.beginPath(); c.moveTo(x - q * 0.6, yy); c.lineTo(x, yy - s); c.lineTo(x + q * 0.6, yy); c.fill(); c.fillStyle = b; c.beginPath(); c.moveTo(x, yy - s); c.lineTo(x + q * 0.6, yy); c.lineTo(x + q * 0.12, yy); c.fill(); } };
    const house = (x, y, s, wall, roof) => { c.fillStyle = wall; c.fillRect(x, y - s, s, s); c.fillStyle = 'rgba(20,20,60,.18)'; c.fillRect(x + s * 0.62, y - s, s * 0.38, s); c.fillStyle = roof; c.beginPath(); c.moveTo(x - s * 0.14, y - s * 0.95); c.lineTo(x + s / 2, y - s * 1.7); c.lineTo(x + s * 1.14, y - s * 0.95); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = s * 0.11; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x - s * 0.12, y - s * 0.98); c.lineTo(x + s / 2, y - s * 1.7); c.lineTo(x + s * 1.12, y - s * 0.98); c.stroke(); c.fillStyle = '#ffd36b'; c.fillRect(x + s * 0.16, y - s * 0.75, s * 0.22, s * 0.28); c.fillRect(x + s * 0.62, y - s * 0.75, s * 0.22, s * 0.28); c.fillStyle = '#6b2b22'; c.fillRect(x + s * 0.4, y - s * 0.42, s * 0.2, s * 0.42); };
    hill(430, 40, '#dcecf3'); tree(60, 440, 70, '#2f6b5c', '#24564b'); tree(435, 425, 80, '#2f6b5c', '#24564b'); house(130, 470, 90, '#c8443c', '#7d2630'); house(285, 465, 82, '#e0a13c', '#8a4a2a');
    hill(530, 34, '#f3f9fb'); tree(265, 560, 100, '#1f574a', '#17453b'); house(60, 610, 118, '#e7d6b8', '#a8323a'); house(320, 620, 125, '#4f8f8a', '#7d2630'); hill(630, -22, '#ffffff'); tree(225, 690, 78, '#2f6b5c', '#24564b');
    c.fillStyle = '#fff'; for (let i = 0; i < 90; i++) { c.globalAlpha = 0.5 + ((i * 7) % 5) / 10; c.beginPath(); c.arc((i * 137.5) % w, (i * 89.3) % 560, 1.5 + (i % 4), 0, 7); c.fill(); } c.globalAlpha = 1;
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '62px "Yeseva One", Georgia, serif'; c.fillText('Selamat', 200, 105); c.fillText('Natal', 200, 170);
  },

  build(k) {
    const { seg, E } = k; k.sky('#0d1f3c', '#27507a', '#8fb7cf');
    k.light({ key: '#dfe8ff', power: 2.0, from: [-4, 9, 7], sky: '#bcd6ff', ground: '#54709a', fill: 1.1 });
    const table = k.mesh(new k.THREE.CircleGeometry(60, 48), '#3a5570', k.scene, [0, -0.12, 0]); table.rotation.x = -Math.PI / 2;
    // bukit dan hutan kertas di sekeliling meja supaya kartu berada di tengah alam
    const far = k.group(), rnd = k.rng(5);
    [[-15, 26, 4.6, '#5f86a3'], [-12, 24, 3.1, '#7fa3bb'], [-9, 22, 1.7, '#a9c6d6']].forEach(([z, w, h, col], n) => {
      const s = new k.THREE.Shape(); s.moveTo(-w, -0.2); for (let i = 0; i <= 40; i++) { const x = -w + (i / 40) * 2 * w; s.lineTo(x, h * (0.62 + 0.38 * Math.sin(x * 0.42 + n * 2.1))); } s.lineTo(w, -0.2);
      k.cut(s, 0.12, col, far, [0, -0.1, z]);
    });
    for (let i = 0; i < 34; i++) { const side = i % 2 ? 1 : -1, x = side * (4.6 + rnd() * 8), z = -8 + rnd() * 9, s = 0.8 + rnd() * 1.1, b = k.group(far, [x, -0.1, z]); b.scale.setScalar(s); for (let j = 0; j < 3; j++) k.cone(0.55 - j * 0.13, 0.75, ['#2c5a63', '#356b70', '#e6f0f5'][j === 2 ? 2 : i % 2], b, [0, 0.45 + j * 0.42, 0], 7); }
    const book = k.group();
    const W = 5, H = 7, page = k.box(W, 0.06, H, '#f4f8fb', book, [0, -0.03, 0]);
    // sampul berengsel di tepi belakang; bagian dalamnya menjadi langit malam + ucapan
    const hinge = k.group(book, [0, 0.03, -H / 2]), cov = k.cover(W, H, hinge, [0, H / 2, -0.02]); cov.rotation.x = Math.PI;
    k.plane(W, H, k.canvasTex(500, 700, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#12294a'); g.addColorStop(1, '#6f9fc0'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; for (let i = 0; i < 120; i++) { c.globalAlpha = 0.25 + (i % 5) / 8; c.beginPath(); c.arc((i * 137.5) % w, (i * 71.3) % h, 1 + (i % 3) * 0.7, 0, 7); c.fill(); } }), hinge, [0, H / 2, 0.012]);
    k.message(4.6, 3.7, { bg: '#fffaf0', ink: '#22344e', accent: '#a81e2d', radius: 0.05, pad: 0.11 }, hinge, [0, H - 2.05, 0.05]);

    // semua benda pop-up: grup dengan engsel di tanah, rotasi x dari -90° (rebah ke belakang) ke 0
    const pops = [];
    const pop = (x, z, at) => { const g = k.group(book, [x, 0, z]); pops.push([g, at]); return g; };
    const windows = [], winGeo = new k.THREE.BoxGeometry(0.2, 0.26, 0.03);
    const house = (x, z, s, wall, roof, at) => {
      const g = pop(x, z, at), b = k.group(g); b.scale.setScalar(s);
      k.box(1.1, 0.9, 0.9, wall, b, [0, 0.45, 0]); k.cut([[-0.55, 0], [0.55, 0], [0, 0.62]], 0.9, wall, b, [0, 0.9, 0]);
      for (const sx of [-1, 1]) { const r = k.box(0.94, 0.07, 1.12, roof, b, [sx * 0.31, 1.23, 0]); r.rotation.z = -sx * 0.845; const q = k.box(0.9, 0.09, 1.08, '#ffffff', b, [sx * 0.33, 1.3, 0]); q.rotation.z = -sx * 0.845; }
      k.box(0.18, 0.5, 0.18, roof, b, [0.3, 1.5, -0.15]); k.box(0.24, 0.08, 0.24, '#fff', b, [0.3, 1.78, -0.15]); k.box(0.26, 0.48, 0.04, '#6b2b22', b, [0, 0.24, 0.46]); k.ball(0.025, k.gold(), b, [0.08, 0.24, 0.49], 8);
      for (const sx of [-0.35, 0.35]) { const m = new k.THREE.MeshStandardMaterial({ color: '#5b4a3a', emissive: '#ffc04d', emissiveIntensity: 0 }), v = k.mesh(winGeo, m, b, [sx, 0.55, 0.46]); windows.push([m, at + 1.4 + windows.length * 0.09]); k.box(0.26, 0.05, 0.08, '#fff', b, [sx, 0.4, 0.48]); }
    };
    const tree = (x, z, s, at) => { const g = pop(x, z, at), b = k.group(g); b.scale.setScalar(s); k.cyl(0.08, 0.1, 0.3, '#6b4431', b, [0, 0.15, 0], 8); for (let i = 0; i < 3; i++) { k.cone(0.55 - i * 0.13, 0.62, '#2f6b5c', b, [0, 0.5 + i * 0.36, 0], 9); k.cone(0.4 - i * 0.1, 0.3, '#f4faff', b, [0, 0.69 + i * 0.36, 0], 9); } };
    house(-1.55, -1.5, 1.15, '#c8443c', '#7d2630', 1.7); house(0.1, -2.1, 1.05, '#e0a13c', '#8a4a2a', 1.9); house(1.6, -1.35, 1.2, '#4f8f8a', '#7d2630', 2.1); house(-1.35, 0.75, 1.05, '#e7d6b8', '#a8323a', 2.4);
    [[-2.1, -2.8, 1.2], [1.0, -2.95, 1.3], [2.15, -2.7, 1.1], [-0.7, -1.0, 0.8], [2.1, 0.2, 1.0], [-2.2, 1.9, 0.8], [1.3, 2.35, 0.7]].forEach(([x, z, s], i) => tree(x, z, s, 2.1 + i * 0.13));
    // pohon Natal di alun-alun dengan bintang + lampu
    const sq = pop(0.65, 0.45, 2.7), lamps = [], cols = ['#ff5a4d', '#ffd257', '#7fe0ff', '#ffffff']; k.cyl(0.1, 0.12, 0.3, '#6b4431', sq, [0, 0.15, 0], 8);
    for (let i = 0; i < 4; i++) k.cone(0.72 - i * 0.15, 0.68, '#1f574a', sq, [0, 0.55 + i * 0.36, 0], 14);
    for (let i = 0; i < 22; i++) { const p = i / 21, a = i * 1.35, r = 0.66 * (1 - p) + 0.08, m = new k.THREE.MeshStandardMaterial({ color: cols[i % 4], emissive: cols[i % 4], emissiveIntensity: 0 }); k.mesh(new k.THREE.SphereGeometry(0.045, 8, 6), m, sq, [Math.cos(a) * r, 0.36 + p * 1.4, Math.sin(a) * r], false); lamps.push(m); }
    const star = k.star(0.2, k.glow('#ffd257', 1.4), sq, [0, 2.08, 0]), halo = k.halo('#ffd98a', 1.6, sq, [0, 2.08, 0], 0);
    // boneka salju
    const sn = pop(-0.35, 2.1, 3.1); k.ball(0.32, '#ffffff', sn, [0, 0.28, 0]); k.ball(0.22, '#ffffff', sn, [0, 0.7, 0]); k.ball(0.15, '#ffffff', sn, [0, 1.0, 0]); const nose = k.cone(0.03, 0.2, '#f07a2b', sn, [0, 1.0, 0.2], 8); nose.rotation.x = Math.PI / 2; k.cyl(0.12, 0.12, 0.17, '#2b2438', sn, [0, 1.2, 0]); k.cyl(0.19, 0.19, 0.03, '#2b2438', sn, [0, 1.12, 0]); const sc = k.mesh(new k.THREE.TorusGeometry(0.16, 0.045, 8, 20), '#c8443c', sn, [0, 0.86, 0]); sc.rotation.x = Math.PI / 2; for (const x of [-0.05, 0.05]) k.ball(0.02, '#2b2438', sn, [x, 1.05, 0.14], 8);
    const warm = k.bulb('#ffb347', 0, 7, book, [0.2, 1.3, 1.2]);
    const snow = k.snow(420, [11, 9, 9], [0, 4, 0]);

    return {
      duration: 6,
      shots: k.portrait
        ? [{ t: 0, look: [0, 0, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }, { t: 1.1, look: [0, 0, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }, { t: 3.4, look: [0, 1.6, 0], dir: [0.45, 0.75, 1], fit: [6.4, 8.4] }, { t: 6, look: [0, 3.0, -1.6], dir: [0, 0.3, 1], fit: [4.7, 8.2] }]
        : [{ t: 0, look: [0, 0, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }, { t: 1.1, look: [0, 0, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }, { t: 3.4, look: [0, 1.4, 0], dir: [0.6, 0.6, 1], fit: [7, 6.5] }, { t: 6, look: [0, 3.05, -1.6], dir: [0, 0.24, 1], fit: [6, 8.0] }],
      update(t) {
        hinge.rotation.x = (Math.PI / 2) * (1 - seg(t, 0.9, 2.9, E.io));
        for (const [g, at] of pops) { const p = seg(t, at, at + 1.1, E.spring); g.rotation.x = -(Math.PI / 2) * (1 - p); g.scale.set(1, 1, Math.max(0.02, Math.min(1, p))); g.visible = t > at; }
        for (const [m, at] of windows) m.emissiveIntensity = seg(t, at, at + 0.4) * (1.5 + 0.12 * Math.sin(t * 3 + at * 9));
        lamps.forEach((m, i) => (m.emissiveIntensity = seg(t, 4 + i * 0.05, 4.3 + i * 0.05) * (1.3 + 0.9 * Math.sin(t * 3 + i * 1.7))));
        const s = seg(t, 4.9, 5.6, E.spring); star.scale.setScalar(Math.max(0.001, s)); star.rotation.y = t * 0.8; halo.material.opacity = 0.4 * s; warm.intensity = 4 * seg(t, 3.4, 5);
        snow.material.opacity = seg(t, 1.5, 3) * 0.95;
      }
    };
  }
});
