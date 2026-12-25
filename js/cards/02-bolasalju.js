/* Bola Salju: sampul terbelah jadi dua daun pintu, bola kaca naik dari meja kayu, diguncang, lalu salju berputar di dalamnya. */
Kartu.register({
  id: 'bolasalju', name: 'Bola Salju', opening: 'Dua pintu terbuka, bola salju berputar', tune: 'silent', bg: '#1c3a3f',
  defaults: { to: 'Untuk Ibu dan Bapak', message: 'Semoga Natal tahun ini setenang salju yang turun pelan, dan sehangat pelukan di rumah.', from: 'Peluk rindu, Dita' },

  cover(c, w, h) {
    const dot = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
    const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.fill(); };
    c.fillStyle = '#7d3a52'; c.fillRect(0, 0, w, h);
    // kertas dinding wajik + relung lengkung
    c.strokeStyle = 'rgba(240,190,170,.16)'; c.lineWidth = 2;
    for (let i = -14; i < 20; i++) { c.beginPath(); c.moveTo(i * 50, 0); c.lineTo(i * 50 + 700, 700); c.moveTo(i * 50 + 700, 0); c.lineTo(i * 50, 700); c.stroke(); }
    const arch = (m, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(m, h - 118); c.lineTo(m, 262); c.arc(w / 2, 262, w / 2 - m, Math.PI, 0); c.lineTo(w - m, h - 118); c.fill(); };
    arch(30, '#d9a65a'); arch(38, '#28585e'); arch(50, '#347178');
    // meja
    c.fillStyle = '#4a2a20'; c.fillRect(0, h - 118, w, 118); c.fillStyle = '#6a3f2c'; c.fillRect(0, h - 118, w, 14);
    // bola
    const X = 250, Y = 372, R = 152;
    const g = c.createRadialGradient(X - 40, Y - 50, 20, X, Y, R); g.addColorStop(0, '#a9d3cf'); g.addColorStop(1, '#5b9a9e'); dot(X, Y, R, g);
    c.save(); c.beginPath(); c.arc(X, Y, R, 0, 7); c.clip();
    c.fillStyle = '#d5e9e8'; c.beginPath(); c.ellipse(150, 470, 170, 70, 0, 0, 7); c.fill();
    c.fillStyle = '#f7f6f0'; c.beginPath(); c.ellipse(270, 520, 220, 82, 0, 0, 7); c.fill();
    const pine = (x, y, s) => { for (let i = 0; i < 3; i++) { const q = s * (0.5 - i * 0.12), yy = y - i * s * 0.36; poly([[x - q, yy], [x, yy - s * 0.62], [x + q, yy]], '#24595a'); poly([[x, yy - s * 0.62], [x + q, yy], [x + q * 0.15, yy]], '#1a4447'); } };
    pine(158, 462, 84); pine(345, 458, 96); pine(378, 474, 62); pine(125, 478, 56);
    poly([[205, 385], [305, 385], [305, 468], [205, 468]], '#8c4b38'); poly([[272, 385], [305, 385], [305, 468], [272, 468]], '#6e3529');
    for (let i = 1; i < 6; i++) { c.fillStyle = 'rgba(50,20,15,.35)'; c.fillRect(205, 385 + i * 14, 100, 2.5); }
    poly([[284, 330], [302, 330], [302, 380], [284, 380]], '#7d3a52'); poly([[186, 394], [255, 326], [324, 394]], '#fbfaf5'); poly([[255, 326], [324, 394], [285, 394]], '#cfe2e2');
    c.fillStyle = '#ffd277'; c.fillRect(217, 408, 24, 24); c.fillRect(276, 408, 20, 24); c.fillStyle = '#4b231c'; c.fillRect(248, 420, 20, 48);
    for (let i = 0; i < 46; i++) { const a = i * 2.4, r = Math.sqrt(i / 46) * R; c.globalAlpha = 0.95; dot(X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.95, 1.8 + (i % 4) * 0.9, '#fff'); }
    c.globalAlpha = 1; c.restore();
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath(); c.arc(X, Y, R - 17, Math.PI * 1.05, Math.PI * 1.36); c.stroke(); c.beginPath(); c.arc(X, Y, R - 17, Math.PI * 1.42, Math.PI * 1.46); c.stroke();
    c.lineWidth = 3; c.strokeStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(X, Y, R, 0, 7); c.stroke();
    // alas kayu
    poly([[142, 500], [358, 500], [376, 566], [124, 566]], '#7b4a30'); poly([[270, 500], [358, 500], [376, 566], [285, 566]], '#5d3423');
    c.fillStyle = '#e0ad5c'; c.beginPath(); c.roundRect(132, 492, 236, 13, 6); c.fill(); c.beginPath(); c.roundRect(108, 566, 284, 22, 8); c.fill(); c.fillStyle = '#b98238'; c.fillRect(108, 579, 284, 6);
    poly(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 9 : 21; return [250 + Math.cos(a) * r, 536 + Math.sin(a) * r]; }), '#f0c878');
    // daun dan buah di kaki alas
    for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) { c.save(); c.translate(250 + s * 160, 612); c.rotate(s * (0.5 + i * 0.42)); c.fillStyle = i % 2 ? '#2f6b63' : '#3f8376'; c.beginPath(); c.ellipse(0, -36, 11, 36, 0, 0, 7); c.fill(); c.restore(); } dot(250 + s * 158, 606, 14, '#c25670'); dot(250 + s * 184, 616, 12, '#a53f5b'); dot(250 + s * 154, 602, 4, '#f2a9b4'); }
    c.fillStyle = '#fdeed3'; c.textAlign = 'center'; c.font = '68px "Great Vibes", cursive'; c.fillText('Damai Natal', w / 2, 186);
  },

  build(k) {
    const { seg, E, lerp, portrait: P } = k, T = k.THREE, PI = Math.PI;
    k.sky('#17343a', '#2c5f66', '#3a2530');
    k.light({ key: '#ffe3c2', power: 2.1, from: [-5, 10, 9], sky: '#cfe6e6', ground: '#5a3040', fill: 0.85, size: 8, env: 0.4 });

    /* gabungkan mesh diam dalam satu grup: warna polos jadi satu mesh, sisanya per material */
    const bake = g => {
      g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), bags = new Map(), list = [];
      g.traverse(o => o.isMesh && !o.isInstancedMesh && list.push(o));
      for (const o of list) {
        const m = o.material, plain = m.isMeshStandardMaterial && !m.map && m.metalness < 0.1 && !m.transparent && m.emissiveIntensity * (m.emissive.r + m.emissive.g + m.emissive.b) === 0, key = plain ? 'polos' : m.uuid;
        if (!bags.has(key)) bags.set(key, { m: plain ? new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }) : m, p: [], n: [], u: [], c: [] });
        const b = bags.get(key), q = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld)), a = q.attributes;
        for (const v of a.position.array) b.p.push(v); for (const v of a.normal.array) b.n.push(v); for (const v of a.uv.array) b.u.push(v);
        if (plain) for (let i = 0; i < a.position.count; i++) b.c.push(m.color.r, m.color.g, m.color.b);
        o.removeFromParent();
      }
      for (const b of bags.values()) { const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(b.p, 3)); q.setAttribute('normal', new T.Float32BufferAttribute(b.n, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(b.u, 2)); if (b.c.length) q.setAttribute('color', new T.Float32BufferAttribute(b.c, 3)); k.mesh(q, b.m, g); }
      return g;
    };

    /* ---------- ruangan ---------- */
    const wood = (base, dark, planks) => k.canvasTex(1024, 1024, (c, w, h) => {
      const r = k.rng(planks + 3); c.fillStyle = base; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 260; i++) { c.strokeStyle = r() < 0.6 ? dark : '#a9714a'; c.globalAlpha = 0.05 + r() * 0.16; c.lineWidth = 1 + r() * 4; const y = r() * h, a = 6 + r() * 16, f = 1 + Math.floor(r() * 3); c.beginPath(); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin((x / w) * f * 2 * PI + i) * a); c.stroke(); }
      if (planks) for (let i = 0; i < planks; i++) { c.globalAlpha = 0.1 + r() * 0.14; c.fillStyle = r() < 0.5 ? '#000' : '#c98a5a'; c.fillRect(0, (i * h) / planks, w, h / planks); c.globalAlpha = 0.7; c.fillStyle = '#1f0f0a'; c.fillRect(0, (i * h) / planks, w, 4); }
    });
    const walnut = new T.MeshStandardMaterial({ map: wood('#6b412b', '#27120c', 0), roughness: 0.5 }), brass = k.mat('#dcaa52', { metalness: 0.62, roughness: 0.34 });
    const table = k.mesh(new T.CylinderGeometry(9.5, 9.2, 0.5, 64), new T.MeshStandardMaterial({ map: wood('#5a3524', '#1f0e09', 9), roughness: 0.55 }), k.scene, [0, -0.25, 0]); table.castShadow = false;
    const wallTex = k.canvasTex(512, 1024, (c, w, h) => {
      c.fillStyle = '#3b7278'; c.fillRect(0, 0, w, h);
      const leaf = (x, y, a, s, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 0.45, -s * 0.5, 0, -s); c.quadraticCurveTo(-s * 0.45, -s * 0.5, 0, 0); c.fill(); c.restore(); };
      for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const x = (i - 0.5 + (j % 2) * 0.5) * 170.7, y = 60 + j * 136; for (let n = 0; n < 5; n++) leaf(x, y, (n - 2) * 0.62, 58, '#4f8b8f'); leaf(x, y, PI, 34, '#c28a86'); c.fillStyle = '#d6ab63'; c.beginPath(); c.arc(x, y - 4, 6, 0, 7); c.fill(); }
      c.fillStyle = '#683a55'; c.fillRect(0, 690, w, h); c.fillStyle = '#c99a50'; c.fillRect(0, 684, w, 12); c.fillStyle = '#4f2a43'; for (let i = 0; i < 4; i++) c.fillRect(i * 128 + 14, 730, 100, 230); c.fillStyle = '#7b4a66'; for (let i = 0; i < 4; i++) c.fillRect(i * 128 + 20, 736, 94, 224);
    });
    wallTex.wrapS = T.RepeatWrapping; wallTex.repeat.x = 9;
    const wall = k.mesh(new T.CylinderGeometry(13, 13, 16, 64, 1, true), new T.MeshStandardMaterial({ map: wallTex, side: T.BackSide, roughness: 0.95 }), k.scene, [0, 5.2, 0]); wall.castShadow = false;

    // untaian lampu di dinding
    const bulbs = [], wire = []; for (let i = 0; i <= 60; i++) { const a = PI + ((i - 30) / 30) * 1.75, y = 8.3 - Math.abs(Math.sin((i / 10) * PI)) * 1.5 + (P ? 1.4 : 0); wire.push([Math.sin(a) * 12.6, y, Math.cos(a) * 12.6]); }
    k.tube(wire, 0.025, '#2a1a1c', k.scene, 120);
    wire.filter((_, i) => i % 2).forEach((p, i) => { const m = i < 4 ? new T.MeshStandardMaterial({ color: '#ffdf9a', emissive: '#ffb850', emissiveIntensity: 1 }) : bulbs[i % 4].m; const b = k.ball(0.11, m, k.scene, [p[0], p[1] - 0.12, p[2]], 8); b.castShadow = false; if (i < 4) bulbs.push({ m, h: [] }); if (i > 6 && i < 24) bulbs[i % 4].h.push(k.halo('#ffb45e', 1.7, k.scene, [p[0] * 0.98, p[1] - 0.12, p[2] * 0.98], 0.4)); });

    /* ---------- bola kaca ---------- */
    const home = P ? [0, 3.42, 0] : [-2.5, 0, 0], R = 2.1, cy = 2.56, globe = k.group(k.scene, home);
    const base = k.group(globe), lathe = (pts, m, parent) => k.mesh(new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), 48), m, parent);
    lathe([[0, 0], [2.02, 0], [2.06, 0.08], [2.06, 0.2], [1.92, 0.28], [1.78, 0.42], [1.72, 0.62], [1.76, 0.82], [1.88, 0.94], [1.9, 1.06], [1.7, 1.14], [1.6, 1.24], [0, 1.24]], walnut, base);
    for (const [r, y, d] of [[2.0, 0.25, 0.05], [1.86, 0.93, 0.045], [1.63, 1.22, 0.085]]) { const q = k.mesh(new T.TorusGeometry(r, d, 8, 48), brass, base, [0, y, 0]); q.rotation.x = PI / 2; }
    for (let i = 0; i < 32; i++) { const a = (i / 32) * 2 * PI, f = k.cyl(0.075, 0.09, 0.44, '#7d4c33', base, [Math.sin(a) * 1.76, 0.6, Math.cos(a) * 1.76], 6); f.scale.z = 0.8; const b = k.ball(0.05, brass, base, [Math.sin(a) * 1.9, 0.87, Math.cos(a) * 1.9], 6); b.castShadow = false; }
    k.star(0.3, brass, base, [0, 0.6, 1.86]);
    bake(base);
    const crank = k.group(globe, [1.86, 0.6, 0]), c1 = k.cyl(0.05, 0.05, 0.4, brass, crank, [0.12, 0, 0], 10); c1.rotation.z = PI / 2; k.box(0.06, 0.4, 0.09, brass, crank, [0.3, 0.16, 0]); const c2 = k.cyl(0.07, 0.07, 0.24, walnut, crank, [0.44, 0.33, 0], 10); c2.rotation.z = PI / 2;

    // desa kecil di dalam bola
    const land = k.group(globe, [0, 1.5, 0]), st = k.group(land), snowM = '#f3f7f7';
    lathe([[1.55, -0.3], [1.76, 0.05], [1.7, 0.11], [1.5, 0], [0, 0]], snowM, st);
    for (const [x, z, r, y] of [[-1.05, -0.6, 0.6, 0.35], [0.9, -0.85, 0.55, 0.4], [1.2, 0.35, 0.36, 0.3], [-1.15, 0.45, 0.42, 0.25], [0, -1.15, 0.5, 0.4]]) k.ball(r, snowM, st, [x, 0, z], 14).scale.y = y;
    const cabin = k.group(st, [-0.38, 0, -0.38]); cabin.rotation.y = 0.3;
    for (let i = 0; i < 6; i++) { for (const z of [-0.42, 0.42]) { const l = k.cyl(0.062, 0.062, 1.28, i % 2 ? '#9a5a3c' : '#8a4d33', cabin, [0, 0.07 + i * 0.115, z], 7); l.rotation.z = PI / 2; } for (const x of [-0.53, 0.53]) { const l = k.cyl(0.062, 0.062, 1.05, i % 2 ? '#8a4d33' : '#9a5a3c', cabin, [x, 0.12 + i * 0.115, 0], 7); l.rotation.x = PI / 2; } }
    k.box(1, 0.7, 0.8, '#6b3a27', cabin, [0, 0.36, 0]); for (const z of [-0.42, 0.42]) k.cut([[-0.62, 0], [0.62, 0], [0, 0.55]], 0.08, '#8a4d33', cabin, [0, 0.74, z]);
    for (const s of [-1, 1]) { const a = k.box(0.92, 0.05, 1.16, '#7d3a52', cabin, [s * 0.33, 1.0, 0]); a.rotation.z = -s * 0.725; const b = k.box(0.88, 0.09, 1.2, '#ffffff', cabin, [s * 0.35, 1.06, 0]); b.rotation.z = -s * 0.725; }
    k.box(0.2, 0.55, 0.2, '#8d8781', cabin, [0.32, 1.12, -0.15]); k.box(0.26, 0.09, 0.26, '#ffffff', cabin, [0.32, 1.42, -0.15]);
    const lamp = new T.MeshStandardMaterial({ color: '#ffd98f', emissive: '#ffae3d', emissiveIntensity: 1.3 });
    for (const x of [-0.31, 0.31]) { k.box(0.24, 0.26, 0.04, '#f4e6cf', cabin, [x, 0.42, 0.48]); k.box(0.18, 0.2, 0.05, lamp, cabin, [x, 0.42, 0.485]); k.box(0.02, 0.2, 0.06, '#f4e6cf', cabin, [x, 0.42, 0.487]); k.box(0.3, 0.05, 0.1, '#ffffff', cabin, [x, 0.285, 0.5]); }
    k.box(0.22, 0.42, 0.05, '#2f6267', cabin, [0, 0.22, 0.48]); const wr = k.mesh(new T.TorusGeometry(0.06, 0.022, 6, 14), '#3f7d5c', cabin, [0, 0.32, 0.515]); wr.scale.z = 0.7; k.cyl(0.02, 0.02, 0.02, '#c23b4f', cabin, [0, 0.26, 0.53], 6); k.cyl(0.055, 0.055, 0.04, lamp, cabin, [0, 0.93, 0.47], 12).rotation.x = PI / 2;
    const pine = (x, z, s) => { const g = k.group(st, [x, 0, z]); g.scale.setScalar(s); k.cyl(0.05, 0.07, 0.25, '#5b382a', g, [0, 0.1, 0], 6); for (let i = 0; i < 4; i++) { k.cone(0.42 - i * 0.085, 0.42, i % 2 ? '#2f6f66' : '#28625a', g, [0, 0.36 + i * 0.25, 0], 9); k.cone(0.3 - i * 0.065, 0.2, '#f6fbfb', g, [0, 0.48 + i * 0.25, 0], 9).rotation.y = i; } };
    [[-1.15, -0.5, 0.95], [0.5, -1.05, 1.25], [0.95, -0.55, 1.05], [1.25, -0.1, 0.7], [-1.32, 0.15, 0.62], [-0.55, -1.2, 1.15]].forEach(p => pine(...p));
    // sungai beku dan jembatan
    const river = k.mesh(new T.ShapeGeometry(new T.Shape([[-1.58, -0.42], [-0.9, -0.55], [-0.2, -0.62], [0.5, -0.85], [1.15, -1.02], [0.85, -1.3], [0.2, -1.12], [-0.5, -0.92], [-1.2, -0.82], [-1.5, -0.72]].map(p => new T.Vector2(...p))), 8), k.mat('#7fb9c0', { roughness: 0.15 }), st, [0, 0.012, 0]); river.rotation.x = -PI / 2;
    const br = k.group(st, [0.12, 0.02, 0.86]); br.rotation.y = -0.2;
    for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.2, z = Math.sin(a) * 0.55, y = Math.cos(a) * 0.55 - 0.37; const p = k.box(0.44, 0.035, 0.115, i % 2 ? '#8c553a' : '#a3694a', br, [0, y, z]); p.rotation.x = a; if (i % 2 === 0) for (const s of [-0.2, 0.2]) k.cyl(0.018, 0.018, 0.2, '#6b3d2a', br, [s, y + 0.1, z], 6); }
    for (const s of [-0.2, 0.2]) k.tube([-4, -2, 0, 2, 4].map(i => [s, Math.cos(i * 0.2) * 0.55 - 0.16, Math.sin(i * 0.2) * 0.55]), 0.022, '#7a462f', br, 14);
    // rusa kecil
    const deer = k.group(st, [0.98, 0.04, 0.5]); deer.rotation.y = 2.5; deer.scale.setScalar(0.85); const fur = '#a9714a';
    const bd = k.mesh(new T.CapsuleGeometry(0.1, 0.22, 4, 10), fur, deer, [0, 0.4, 0]); bd.rotation.z = PI / 2; for (const x of [-0.12, 0.12]) for (const z of [-0.05, 0.05]) k.cyl(0.026, 0.016, 0.34, fur, deer, [x, 0.17, z], 6);
    const nk = k.cyl(0.045, 0.07, 0.26, fur, deer, [0.19, 0.54, 0], 8); nk.rotation.z = -0.5; const hd = k.ball(0.07, fur, deer, [0.27, 0.68, 0], 10); hd.scale.set(1.45, 0.95, 0.9); k.ball(0.022, '#3a211a', deer, [0.37, 0.67, 0], 6); k.ball(0.04, '#ffffff', deer, [-0.2, 0.44, 0], 6);
    for (const s of [-1, 1]) { k.tube([[0.24, 0.73, s * 0.03], [0.2, 0.85, s * 0.09], [0.24, 0.98, s * 0.12]], 0.013, '#5d3a28', deer, 6); k.tube([[0.2, 0.85, s * 0.09], [0.28, 0.9, s * 0.15]], 0.011, '#5d3a28', deer, 4); }
    // tiang lentera
    k.cyl(0.02, 0.025, 0.5, '#2b2230', st, [0.42, 0.25, 0.2], 6); k.box(0.1, 0.12, 0.1, lamp, st, [0.42, 0.54, 0.2]); k.cone(0.1, 0.08, '#2b2230', st, [0.42, 0.64, 0.2], 4);
    bake(st); const inner = k.bulb('#ffc070', 0, 4.5, land, [0.05, 0.75, 0.75]);

    // kaca: lapisan bening + tepi terang + pantulan jendela
    const sph = new T.SphereGeometry(R, 48, 32, 0, PI * 2, 0, PI * 0.73);
    const glass = new T.Mesh(sph, new T.MeshPhysicalMaterial({ color: '#dff4f2', transparent: true, opacity: 0.2, roughness: 0.04, metalness: 0, clearcoat: 1, depthWrite: false })); glass.position.y = cy; glass.renderOrder = 2; globe.add(glass);
    const rim = new T.Mesh(sph, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      vertexShader: 'varying vec3 n; varying vec3 v; void main(){ vec4 p = modelViewMatrix * vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-p.xyz); gl_Position = projectionMatrix*p; }',
      fragmentShader: 'varying vec3 n; varying vec3 v; void main(){ float f = pow(1.-abs(dot(normalize(n),normalize(v))),3.2); vec3 c = mix(vec3(.45,.8,.82), vec3(1.,.86,.72), .5+.5*n.x); gl_FragColor = vec4(c*f*.75, 1.); }' })); rim.position.y = cy; rim.renderOrder = 3; globe.add(rim);
    const shine = k.canvasTex(128, 128, (c, w) => { c.fillStyle = '#fff'; c.filter = 'blur(3px)'; for (const [x, y] of [[14, 14], [68, 14], [14, 68], [68, 68]]) { c.beginPath(); c.roundRect(x, y, 46, 46, 8); c.fill(); } });
    for (const [a, b, s, o] of [[-1.05, 0.85, 0.5, 0.42], [0.75, 1.75, 0.3, 0.16]]) { const m = new T.Mesh(new T.SphereGeometry(R * 1.004, 12, 10, PI / 2 + a, s, b, s * 1.1), new T.MeshBasicMaterial({ map: shine, transparent: true, opacity: o, depthWrite: false })); m.position.y = cy; m.renderOrder = 4; globe.add(m); }

    // salju dalam bola
    const N = 460, rnd = k.rng(21), flakes = Array.from({ length: N }, () => [rnd(), rnd() * 6.283, rnd(), 0.6 + rnd() * 0.8]), pos = new Float32Array(N * 3), fg = new T.BufferGeometry(); fg.setAttribute('position', new T.BufferAttribute(pos, 3));
    const dotTex = k.canvasTex(32, 32, (c, w) => { const g = c.createRadialGradient(16, 16, 4, 16, 16, 15); g.addColorStop(0, '#fff'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
    const pts = new T.Points(fg, new T.PointsMaterial({ map: dotTex, size: 0.15, transparent: true, depthWrite: false, toneMapped: false })); pts.frustumCulled = false; pts.position.y = cy; pts.renderOrder = 1; globe.add(pts);
    const swirl = t => {
      const a = Math.max(0, t - 3.35), up = seg(a, 0, 1.1, E.out), wild = Math.exp(-a * 0.42), turn = 7 * (1 - wild) + a * 0.1;
      flakes.forEach(([q, th, d, sp], i) => {
        const fall = (((q - Math.max(0, a - 0.6) * 0.045 * sp) % 1) + 1) % 1, y = lerp(-1.0, lerp(-1.0, 1.85, fall) + Math.sin(a * 2.4 * sp + th * 3) * 0.3 * wild, up);
        const lim = Math.sqrt(Math.max(0, 3.8 - y * y)), r = Math.min(Math.sqrt(d) * lerp(1.7, lim, up), lim) * (0.97 - 0.12 * wild * up), an = th + turn * (1.25 - d * 0.6) + Math.sin(a * 0.6 + th) * 0.12;
        pos[i * 3] = Math.cos(an) * r; pos[i * 3 + 1] = Math.max(-1.02, Math.min(1.9, y)); pos[i * 3 + 2] = Math.sin(an) * r;
      });
      fg.attributes.position.needsUpdate = true;
    };

    /* ---------- panel ucapan ---------- */
    const decor = (c, W, H) => {
      const q = Math.min(W, H); c.strokeStyle = '#b98a3e'; c.lineWidth = q * 0.008; c.strokeRect(q * 0.045, q * 0.045, W - q * 0.09, H - q * 0.09); c.lineWidth = q * 0.003; c.strokeRect(q * 0.062, q * 0.062, W - q * 0.124, H - q * 0.124);
      for (const [x, y, a] of [[0, 0, 0], [W, 0, 1], [W, H, 2], [0, H, 3]]) { c.save(); c.translate(x, y); c.rotate((a * PI) / 2); c.fillStyle = '#fff8ea'; c.fillRect(q * 0.03, q * 0.03, q * 0.08, q * 0.08); for (let i = 0; i < 3; i++) { c.save(); c.translate(q * 0.05, q * 0.05); c.rotate(-PI / 4 - 0.55 + i * 0.55 + PI / 2 + PI / 4); c.fillStyle = i === 1 ? '#2f6b63' : '#4d8a7d'; c.beginPath(); c.ellipse(q * 0.05, 0, q * 0.045, q * 0.014, 0, 0, 7); c.fill(); c.restore(); } c.fillStyle = '#a53f5b'; c.beginPath(); c.arc(q * 0.052, q * 0.052, q * 0.016, 0, 7); c.fill(); c.restore(); }
    };
    const style = { bg: '#fff8ea', ink: '#233f44', accent: '#8c2f4c', pad: 0.125, decor };
    const frame = (w, h, parent) => { for (const s of [-1, 1]) { k.box(w + 0.3, 0.17, 0.16, walnut, parent, [0, s * (h / 2 + 0.065), 0]); k.box(0.17, h + 0.3, 0.16, walnut, parent, [s * (w / 2 + 0.065), 0, 0]); k.box(w, 0.035, 0.05, brass, parent, [0, s * (h / 2 - 0.018), 0.07]); k.box(0.035, h, 0.05, brass, parent, [s * (w / 2 - 0.018), 0, 0.07]); for (const u of [-1, 1]) k.ball(0.1, brass, parent, [s * (w / 2 + 0.065), u * (h / 2 + 0.065), 0.07], 10); } };
    const stand = k.group();
    if (P) {   // kotak musik kayu, ucapan ada di sisi yang berputar ke depan
      const b = k.group(stand); k.box(4.62, 3.1, 4.4, walnut, b, [0, 1.65, 0]); k.box(4.86, 0.16, 4.64, walnut, b, [0, 0.08, 0]); k.box(4.86, 0.18, 4.64, walnut, b, [0, 3.29, 0]);
      for (const y of [0.2, 3.16]) { k.box(4.68, 0.05, 4.46, brass, b, [0, y, 0]); } for (const x of [-1, 1]) k.star(0.7, brass, b, [x * 1.3, 1.65, -2.23]); for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.ball(0.14, brass, b, [sx * 2.2, 3.45, sz * 2.1], 10);
      const f = k.group(b, [0, 1.68, 2.23]); frame(4.1, 2.62, f); bake(b); k.message(4.1, 2.62, style, stand, [0, 1.68, 2.32]);
    } else {
      const f = k.group(stand); k.box(4.5, 3.7, 0.08, '#4b2a1d', f, [0, 0, -0.05]); frame(4.5, 3.7, f); const leg = k.box(0.3, 3.6, 0.1, walnut, f, [0, -0.35, -0.75]); leg.rotation.x = 0.36; bake(f); k.message(4.5, 3.7, style, stand, [0, 0, 0.08]);
    }
    const ringY = P ? 3.4 : 0.02, ring = k.mesh(new T.TorusGeometry(2.2, 0.06, 8, 56), brass, k.scene, [home[0], ringY, 0]); ring.rotation.x = PI / 2;
    const well = k.mesh(new T.CircleGeometry(2.2, 40), '#1a0d0a', k.scene, [home[0], ringY + 0.005, 0], false); well.rotation.x = -PI / 2;

    /* ---------- hiasan meja ---------- */
    const deco = k.group();
    const sprig = (x, y, z, ry, s) => { const g = k.group(deco, [x, y, z]); g.rotation.set(0, ry, 0.06); g.scale.setScalar(s); k.cyl(0.02, 0.035, 1.5, '#5b382a', g, [0.75, 0.05, 0], 6).rotation.z = -PI / 2; for (let i = 0; i < 48; i++) { const u = 0.1 + (i / 48) * 1.4, a = i * 2.4, n = k.cone(0.026, 0.4 - u * 0.1, i % 3 ? '#2f6b5c' : '#458873', g, [u + 0.12, 0.08 + Math.cos(a) * 0.12, Math.sin(a) * 0.14], 4); n.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(0.8, Math.cos(a) * 0.7, Math.sin(a)).normalize()); } };
    const bauble = (x, y, z, r, col) => { k.ball(r, k.mat(col, { metalness: 0.45, roughness: 0.25 }), deco, [x, y + r, z], 18); k.cyl(r * 0.22, r * 0.22, r * 0.25, brass, deco, [x, y + r * 2.05, z], 10); };
    const candles = [];
    const candle = (x, z, h) => { k.cyl(0.42, 0.5, 0.1, brass, deco, [x, 0.05, z], 24); k.cyl(0.1, 0.16, 0.4, brass, deco, [x, 0.28, z], 14); k.cyl(0.3, 0.16, 0.12, brass, deco, [x, 0.52, z], 20); k.cyl(0.17, 0.18, h, '#f3e4cd', deco, [x, 0.56 + h / 2, z], 16); const fl = k.mesh(new T.SphereGeometry(0.075, 10, 8), new T.MeshBasicMaterial({ color: '#ffd88a', toneMapped: false }), k.scene, [x, 0.72 + h, z], false); fl.scale.y = 2; candles.push([fl, k.halo('#ffa84d', 1.5, k.scene, [x, 0.74 + h, z], 0.45)]); };
    if (P) { candle(-3.4, -2.2, 1.6); candle(3.4, -2.2, 2.2); candle(3.9, -0.6, 1.2); sprig(-2.35, 0.05, 2.75, 0.12, 0.85); sprig(2.35, 0.05, 2.75, PI - 0.12, 0.85); bauble(-2.05, 0, 3.0, 0.2, '#b2506c'); bauble(2.05, 0, 3.05, 0.19, '#d6a24c'); bauble(1.6, 0, 3.15, 0.14, '#3f8087'); }
    else { candle(-5.25, -1.6, 1.3); candle(-4.6, -2.7, 2.2); candle(4.9, -2.6, 2.4); sprig(-0.9, 0, 2.05, 0.35, 0.9); sprig(-3.6, 0, 2.3, PI + 0.4, 0.95); sprig(-2.0, 0, 2.55, PI - 0.1, 0.8); bauble(-0.75, 0, 2.35, 0.26, '#b2506c'); bauble(-3.95, 0, 2.5, 0.3, '#3f8087'); bauble(-3.35, 0, 2.85, 0.2, '#d6a24c'); bauble(-0.25, 0, 2.0, 0.17, '#d6a24c'); }
    bake(deco); const warm = k.bulb('#ffae5c', 5, 12, k.scene, [P ? 3 : -4.6, 4, -1.5]);

    /* ---------- sampul: dua daun pintu ---------- */
    const inside = k.canvasTex(500, 1400, (c, w, h) => { c.fillStyle = '#6a3a55'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c99a50'; c.lineWidth = 8; c.strokeRect(34, 34, w - 68, h - 68); c.lineWidth = 3; c.strokeRect(52, 52, w - 104, h - 104); for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) { const x = 125 + i * 125, y = 140 + j * 140; c.fillStyle = (i + j) % 2 ? '#c99a50' : '#8d5a78'; c.beginPath(); for (let n = 0; n < 16; n++) { const a = (n * PI) / 8, r = n % 2 ? 9 : 34; c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.fill(); } });
    const doors = [-1, 1].map(s => { const h = k.group(k.scene, [s * 2.5, 3.5, 4]); k.cover(2.5, 7, h, [-s * 1.25, 0, 0], s < 0 ? [0, 0, 0.5, 1] : [0.5, 0, 1, 1]); k.plane(2.5, 7, inside, h, [-s * 1.25, 0, -0.014], { lit: true }).rotation.y = PI; return [h, s]; });

    const end = P ? { look: [0, 4.0, 2.2], dir: [0, 0.1, 1], fit: [5.0, 8.4] } : { look: [0.3, 2.3, 0.7], dir: [0, 0.15, 1], fit: [10.7, 6.3] };
    return {
      duration: 6.5, sway: 0.06,
      shots: [
        { t: 0, look: [0, 3.5, 4], dir: [0, 0, 1], fit: [5.5, 7.6] }, { t: 0.9, look: [0, 3.5, 4], dir: [0, 0, 1], fit: [5.5, 7.6] },
        P ? { t: 3.2, look: [0, 5.6, 0.5], dir: [0.12, 0.12, 1], fit: [5.4, 6.4] } : { t: 3.2, look: [-2.0, 2.5, 0], dir: [0.3, 0.2, 1], fit: [6, 5.6] },
        P ? { t: 4.7, look: [0, 5.7, 0.5], dir: [-0.1, 0.1, 1], fit: [4.9, 5.4] } : { t: 4.7, look: [-1.9, 2.5, 0], dir: [0.1, 0.16, 1], fit: [6, 5.3] }, { t: 6.3, ...end }],
      update(t) {
        const open = seg(t, 0.7, 2.1, E.io), away = seg(t, 1.7, 3.3, E.io);
        for (const [h, s] of doors) { h.rotation.y = s * (open * 2.0 + away * 0.85); h.position.set(s * (2.5 + away * 0.9 + Math.sin(away * PI) * 4.5), 3.5, lerp(4, -3.6, away)); }
        const rise = seg(t, 1.5, 3.15, E.out), sh = seg(t, 3.3, 4.4, E.lin), env = Math.sin(sh * PI);
        globe.position.set(home[0] + Math.sin(sh * 26) * 0.1 * env, home[1] - 5 * (1 - rise) + 0.45 * env, 0);
        globe.rotation.set(0, (1 - rise) * -5, Math.sin(sh * 26 + 0.6) * 0.17 * env);
        well.visible = rise < 0.75; ring.visible = !P || rise > 0;
        land.rotation.y = Math.sin(Math.max(0, t - 4.4) * 0.35) * 0.4; crank.visible = rise > 0.97; crank.rotation.x = Math.max(0, t - 4.4) * 1.6; swirl(t);
        lamp.emissiveIntensity = seg(t, 2.4, 3.2) * (1.35 + 0.15 * Math.sin(t * 5.3) * Math.sin(t * 2.1)); inner.intensity = 3 * seg(t, 2.4, 3.2);
        if (P) stand.rotation.y = PI * (1 - seg(t, 4.5, 6, E.io));
        else { const s = seg(t, 4.5, 5.9, E.out), w = Math.max(0, t - 5.5); stand.position.set(lerp(13, 2.65, s), 2.06, lerp(1.6, 0.7, s)); stand.rotation.set(-0.1, lerp(-0.9, -0.04, s), 0); stand.rotation.z = Math.sin(w * 9) * 0.02 * Math.exp(-w * 2.5) * (t > 5.5 ? 1 : 0); }
        bulbs.forEach((b, i) => { const v = 0.5 + 0.5 * Math.sin(t * 1.7 + i * 1.6); b.m.emissiveIntensity = 0.7 + v; b.h.forEach(q => (q.material.opacity = 0.16 + 0.26 * v)); });
        candles.forEach(([f, h], i) => { const v = Math.sin(t * 9 + i * 2) * Math.sin(t * 5.7 + i); f.scale.set(1, 2 + v * 0.25, 1); h.material.opacity = 0.42 + v * 0.06; }); warm.intensity = 5 + Math.sin(t * 7) * 0.3;
      }
    };
  }
});
