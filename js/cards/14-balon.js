/* Balon Udara Natal: sampul terlipat jadi kantong kertas, dari dalamnya balon rajut mengembang dan membawa Santa terbang. */
(() => {
  /* alat kecil milik kartu ini: gabung mesh diam, bahan kain/glasir, tekstur */
  const alat = k => {
    const T = k.THREE, PI = Math.PI;
    const gerak = (induk, pos) => { const g = k.group(induk, pos); g.userData.gerak = true; return g; };   // grup yang nanti dianimasikan
    const lebur = grp => {
      grp.updateMatrixWorld(true); const inv = grp.matrixWorld.clone().invert(), ember = new Map(), buang = [], anak = [];
      const jalan = o => o.children.forEach(c => {
        if (c.userData.gerak) return anak.push(c);
        const m = c.material;
        if (c.isMesh && !c.isInstancedMesh && !c.userData.tetap && m.isMeshStandardMaterial) {
          const polos = !m.map && !m.bumpMap && !m.vertexColors && !m.transparent;
          const kunci = (polos ? [m.type, m.roughness, m.metalness, m.clearcoat, m.sheen, m.sheenColor && m.sheenColor.getHex(), m.emissive.getHex(), m.emissiveIntensity, m.side].join() : m.uuid) + c.castShadow;
          if (!ember.has(kunci)) ember.set(kunci, { m, polos, bayang: c.castShadow, isi: [] });
          ember.get(kunci).isi.push(c); buang.push(c);
        }
        jalan(c);
      });
      jalan(grp);
      ember.forEach(({ m, polos, bayang, isi }) => {
        const geo = isi.map(o => { const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()), M = inv.clone().multiply(o.matrixWorld); g.applyMatrix4(M); g.balik = M.determinant() < 0; return g; });
        const n = geo.reduce((a, g) => a + g.attributes.position.count, 0), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), U = new Float32Array(n * 2); let q = 0;
        geo.forEach((g, j) => {
          const p = g.attributes.position, nn = g.attributes.normal, u = g.attributes.uv, c = isi[j].material.color;
          for (let i = 0; i < p.count; i++, q++) { const s = g.balik ? i - (i % 3) + [0, 2, 1][i % 3] : i; P.set([p.getX(s), p.getY(s), p.getZ(s)], q * 3); N.set([nn.getX(s), nn.getY(s), nn.getZ(s)], q * 3); C.set([c.r, c.g, c.b], q * 3); if (u) U.set([u.getX(s), u.getY(s)], q * 2); }
          g.dispose();
        });
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3));
        let bahan = m; if (polos) { g.setAttribute('color', new T.BufferAttribute(C, 3)); bahan = m.clone(); bahan.color.set('#fff'); bahan.vertexColors = true; } else g.setAttribute('uv', new T.BufferAttribute(U, 2));
        k.mesh(g, bahan, grp, null, bayang).userData.tetap = true;
      });
      buang.forEach(o => o.removeFromParent()); anak.forEach(lebur); return grp;
    };
    const kain = (warna, kilap = '#ffffff') => k.phys(warna, { roughness: 0.95, sheen: 0.6, sheenRoughness: 0.5, sheenColor: kilap });
    const glasir = (warna, o = {}) => k.phys(warna, { roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.14, ...o });
    const kanvas = (w, h, gambar, rx = 1, ry = 1, warna = true) => { const x = k.canvasTex(w, h, gambar); x.wrapS = x.wrapT = T.RepeatWrapping; x.repeat.set(rx, ry); if (!warna) x.colorSpace = T.NoColorSpace; return x; };
    const kubah = (tex, r = 40, y = 0) => { const m = new T.Mesh(new T.SphereGeometry(r, 36, 20), new T.MeshBasicMaterial({ map: tex, side: T.BackSide, toneMapped: false, fog: false, depthWrite: false })); m.position.y = y; m.rotation.y = PI / 2; m.renderOrder = -10; k.scene.add(m); return m; };
    const rajut = (c, w, h) => { c.fillStyle = '#555'; c.fillRect(0, 0, w, h); c.lineCap = 'round'; for (const [s, l] of [['#999', w * 0.3], ['#fff', w * 0.13]]) { c.strokeStyle = s; c.lineWidth = l; for (const y of [-h, 0, h]) { c.beginPath(); c.moveTo(w * 0.2, y + h * 0.1); c.lineTo(w * 0.42, y + h * 0.95); c.moveTo(w * 0.8, y + h * 0.1); c.lineTo(w * 0.58, y + h * 0.95); c.stroke(); } } };
    /* lukis di kanvas kecil lalu dibesarkan: kabur yang ringan dan jalan di semua peramban */
    const kabur = (c, w, h, f, lukis) => { const o = document.createElement('canvas'); o.width = w / f; o.height = h / f; const q = o.getContext('2d'); q.scale(1 / f, 1 / f); lukis(q); c.save(); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(o, 0, 0, w, h); c.restore(); };
    return { kabur, gerak, lebur, kain, glasir, kanvas, kubah, rajut };
  };
  const MERAH = '#c8332f', KREM = '#fff0d6', TOSKA = '#1f7f80', EMAS = '#efb23e';
  /* ---------- pola rajut: tiap piksel motif digambar sebagai satu tusukan ---------- */
  const SALJU = ['....#.....', '#...#...#.', '.#..#..#..', '..#.#.#...', '...###....', '#########.', '...###....', '..#.#.#...', '.#..#..#..', '#...#...#.', '....#.....'];
  const CEMARA = ['....#....', '...###...', '..#####..', '...###...', '..#####..', '.#######.', '..#####..', '.#######.', '#########', '....#....', '....#....'];
  const tusuk = (c, w, h, kol, bar, warna) => { const a = w / kol, b = h / bar; c.lineCap = 'round'; for (let j = -1; j <= bar; j++) for (let i = 0; i < kol; i++) { const v = warna(i, Math.max(0, Math.min(bar - 1, j))), x = i * a, y = j * b; c.strokeStyle = v; c.lineWidth = a * 0.5; c.beginPath(); c.moveTo(x + a * 0.2, y); c.lineTo(x + a * 0.44, y + b * 1.05); c.moveTo(x + a * 0.8, y); c.lineTo(x + a * 0.56, y + b * 1.05); c.stroke(); } };
  const motif = (p, x, y) => p[y] && p[y][x] === '#';
  const pola = (A, B, P) => (i, j) => {                                       // j dari puncak ke mulut balon
    const lajur = Math.floor(i / 16) % 2, dasar = lajur ? B : A;
    if (j < 7) return P; if (j < 10) return (i >> 1) % 2 === (j % 2) ? B : P;
    if (j > 38 && j < 71) { if (j === 39 || j === 70) return B; if (j === 40 || j === 69) return EMAS; if (j === 43 || j === 66) return i % 4 < 2 ? B : P; if (j > 48 && j < 60) { const q = Math.floor(i / 16) % 2; return motif(q ? CEMARA : SALJU, (i % 16) - 3, j - 49) ? (q ? EMAS : B) : P; } return P; }
    if (j > 96) return j % 4 < 2 ? P : B; if (j > 80 && j < 84) return (i + j) % 4 < 2 ? dasar : EMAS;
    return dasar;
  };
  const profil = v => { const p = [[0.42, 0], [0.78, 0.55], [1.36, 1.3], [1.88, 2.2], [2.1, 3.05], [1.98, 3.8], [1.55, 4.35], [0.85, 4.7], [0.0, 4.82]], f = v * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), t = f - i, g = n => p[Math.max(0, Math.min(p.length - 1, n))], h = d => { const [a, b, c, e] = [g(i - 1)[d], g(i)[d], g(i + 1)[d], g(i + 2)[d]]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t * t * t); }; return [Math.max(0, h(0)), h(1)]; };

  /* selubung balon; kembang(p): 0 = kain lemas, 1 = penuh */
  const selubung = (k, A, induk, warna, nu = 80, nv = 36, tex = 1) => {
    const T = k.THREE, PI = Math.PI, peta = k.canvasTex(2048 * tex, 1024 * tex, (c, w, h) => { c.fillStyle = '#5a1e1c'; c.fillRect(0, 0, w, h); tusuk(c, w, h, 256, 104, pola(...warna)); });
    const g = new T.PlaneGeometry(1, 1, nu, nv), P = g.attributes.position, m = k.mesh(g, new T.MeshPhysicalMaterial({ map: peta, roughness: 0.9, sheen: 0.5, sheenRoughness: 0.5, sheenColor: new T.Color('#ffd9c0'), side: T.DoubleSide, ...(tex >= 1 ? { bumpMap: A.kanvas(64, 64, A.rajut, 256, 104, false), bumpScale: 2.2 } : {}) }), induk); m.frustumCulled = false; let lama = -1;
    const kembang = (p, yb = -9, rx = 9, rz = 9) => { p = k.clamp(p); const kunci = p + '|' + (p < 1 || yb > 0 ? yb.toFixed(3) + rx : ''); if (kunci === lama) return; lama = kunci;   // yb: tinggi bibir kantong, di bawahnya kain tetap sempit
      const naik = k.lerp(0.04, 1, k.E.out(k.clamp(p * 1.5))); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const v = 1 - j / nv, a = i / nu * 2 * PI, [R, y] = profil(v), q = k.E.sine(k.clamp(p * 1.75 - (1 - v) * 0.6 - 0.15)), alur = 1 - 0.055 * (1 - Math.abs(Math.sin(a * 8))) ** 2, lemas = Math.min(R, 0.3 + 0.12 * Math.sin(a * 5 + v * 7) + 0.07 * Math.sin(a * 9 - v * 13)), r = k.lerp(lemas, R * alur * (1 + 0.05 * Math.sin(p * 14) * (1 - p)), q); const bebas = Math.max(0, y * naik - yb) * 1.5, sx = Math.min(1, (rx + bebas) / (r + 0.01)), sz = Math.min(1, (rz + bebas) / (r + 0.01)); P.setXYZ(j * (nu + 1) + i, Math.sin(a) * r * sx + (1 - q) * Math.sin(v * 5 + p * 9) * 0.18 * v * sx, y * naik, Math.cos(a) * r * sz + (1 - q) * Math.cos(v * 4 + p * 7) * 0.12 * v * sz); } P.needsUpdate = true; g.computeVertexNormals(); const N = g.attributes.normal; for (let j = 0; j <= nv; j++) { const s = j * (nu + 1), e = s + nu, x = N.getX(s) + N.getX(e), y = N.getY(s) + N.getY(e), z = N.getZ(s) + N.getZ(e), l = Math.hypot(x, y, z) || 1; N.setXYZ(s, x / l, y / l, z / l); N.setXYZ(e, x / l, y / l, z / l); } };
    kembang(1); return { m, kembang };
  };

  /* ---------- keranjang rotan, api, Santa, kado ---------- */
  const keranjang = (k, A, induk) => {
    const T = k.THREE, PI = Math.PI, G = k.group(induk);
    const rot = b => (c, w, h) => { c.fillStyle = b ? '#111' : '#6d421c'; c.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const o = (i + j) % 2, g = c.createLinearGradient(0, j * 32, 0, j * 32 + 32); g.addColorStop(0, b ? '#444' : '#9a6328'); g.addColorStop(0.45, b ? '#fff' : o ? '#e8bb74' : '#d6a358'); g.addColorStop(1, b ? '#333' : '#8a5622'); c.fillStyle = g; if (o) { c.beginPath(); c.ellipse(i * 32 + 16, j * 32 + 16, 20, 13, 0, 0, 7); c.fill(); } else { c.fillStyle = b ? '#777' : '#a9712f'; c.fillRect(i * 32 + 10, j * 32, 12, 32); } } };
    const rotan = new T.MeshPhysicalMaterial({ map: A.kanvas(256, 256, rot(false), 7, 1.5), bumpMap: A.kanvas(256, 256, rot(true), 7, 1.5, false), bumpScale: 4, roughness: 0.6, clearcoat: 0.3, side: T.DoubleSide });
    k.lathe([[0.001, 0], [0.6, 0], [0.68, 0.06], [0.76, 0.35], [0.84, 0.85], [0.8, 0.88], [0.72, 0.35], [0.001, 0.3]], rotan, G, null, 40); const tali = k.mat('#a8702f', { roughness: 0.7 });
    for (const [R, y, t] of [[0.84, 0.88, 0.075], [0.66, 0.05, 0.06], [0.775, 0.42, 0.035]]) for (const f of [0, PI]) k.tube(Array.from({ length: 49 }, (_, i) => { const a = i / 48 * 2 * PI, q = a * 12 + f; return [Math.cos(a) * (R + Math.cos(q) * t * 0.5), y + Math.sin(q) * t * 0.5, Math.sin(a) * (R + Math.cos(q) * t * 0.5)]; }), t * 0.62, f ? tali : k.mat('#d9a558', { roughness: 0.7 }), G, 72);
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * 2 * PI; k.tube([[Math.cos(a) * 0.82, 0.9, Math.sin(a) * 0.82], [Math.cos(a) * 0.62, 1.75, Math.sin(a) * 0.62], [Math.cos(a) * 0.41, 2.62, Math.sin(a) * 0.41]], 0.018, k.mat('#f0dcb4'), G, 6); }
    for (let i = 0; i < 5; i++) { const a = i / 5 * 2 * PI + 0.75, g = k.group(G, [Math.cos(a) * 0.95, 0.3, Math.sin(a) * 0.95]); k.lathe([[0.001, -0.2], [0.12, -0.18], [0.15, -0.05], [0.1, 0.1], [0.05, 0.16], [0.09, 0.22], [0.001, 0.2]], A.kain(['#d9c39a', MERAH, TOSKA][i % 3]), g, null, 16); k.tube([[0, 0.2, 0], [-Math.cos(a) * 0.05, 0.6, -Math.sin(a) * 0.05]], 0.012, k.mat('#f0dcb4'), g, 2); }
    // untaian cemara melingkari bibir keranjang
    const dg = new T.InstancedMesh(new T.ConeGeometry(0.026, 0.2, 4), A.kain('#2f7a4c'), 380), Q = new T.Object3D(), r = k.rng(5); for (let i = 0; i < 380; i++) { const a = i / 380 * 2 * PI, y = 0.72 - Math.abs(Math.sin(a * 3)) * 0.17; Q.position.set(Math.cos(a) * (0.86 + r() * 0.08), y + (r() - 0.5) * 0.09, Math.sin(a) * (0.86 + r() * 0.08)); Q.rotation.set(r() * 6, r() * 6, r() * 6); Q.updateMatrix(); dg.setMatrixAt(i, Q.matrix); } dg.castShadow = true; G.add(dg);
    for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI + 0.1; k.ball(i % 3 ? 0.05 : 0.085, i % 3 ? k.glow('#ffd070', 0.9) : A.glasir(i % 2 ? MERAH : EMAS), G, [Math.cos(a) * 0.99, 0.72 - Math.abs(Math.sin(a * 3)) * 0.17, Math.sin(a) * 0.99], 10); }
    // pembakar
    k.cyl(0.13, 0.16, 0.2, k.gold(), G, [0, 2.12, 0], 20); for (const s of [-1, 1]) k.tube([[s * 0.15, 2.1, 0], [s * 0.45, 2.05, 0.0], [s * 0.6, 1.8, 0]], 0.022, k.gold(), G, 8);
    const api = A.gerak(G, [0, 2.2, 0]); const apiM = new T.MeshBasicMaterial({ color: '#ffc44a', toneMapped: false }), f1 = k.lathe(Array.from({ length: 15 }, (_, i) => [Math.max(0.001, 0.13 * Math.sin(PI * (i / 14) ** 0.62) * (1 - i / 28)), i / 14 * 0.52]), apiM, api, null, 20), f2 = k.lathe([[0.001, 0], [0.05, 0.05], [0.055, 0.12], [0.001, 0.28]], new T.MeshBasicMaterial({ color: '#fff6d0', toneMapped: false }), api, [0, 0.01, 0.07], 10); f1.castShadow = f2.castShadow = false; const hl = k.halo('#ff9a3c', 1.9, G, [0, 2.45, 0], 0.5);

    // Santa
    const S = k.group(G, [-0.12, 0.42, 0.08]), mr = A.kain('#d22f2d', '#ffb0a0'), pt = A.kain('#fff6ea'), kulit = k.phys('#f6c3a0', { roughness: 0.6, sheen: 0.3, sheenColor: '#ffd8c8' }), hitam = A.glasir('#1d1412');
    const bl = (R, m, p, s, ind = S, n = 20) => { const b = k.ball(R, m, ind, p, n); s && b.scale.set(...s); return b; };
    bl(0.46, mr, [0, 0.42, 0], [1.05, 1.12, 0.95], S, 26); bl(0.1, pt, [0, 0.52, 0.42], [0.9, 3.2, 0.5]); const kr = k.mesh(new T.TorusGeometry(0.3, 0.09, 10, 28), pt, S, [0, 0.8, 0.02]); kr.rotation.x = PI / 2;
    const kp = A.gerak(S, [0, 0.86, 0.02]), K = k.group(kp); bl(0.33, kulit, [0, 0.27, 0], [1, 1, 0.95], K, 26); for (const s of [-1, 1]) { bl(0.038, hitam, [s * 0.12, 0.34, 0.295], [1, 1.25, 0.6], K, 12); bl(0.07, k.mat('#f0907c'), [s * 0.2, 0.23, 0.25], [1, 0.75, 0.45], K, 12); bl(0.05, pt, [s * 0.12, 0.44, 0.285], [1.5, 0.55, 0.6], K, 10); const ks = bl(0.1, pt, [s * 0.09, 0.17, 0.315], [1.45, 0.62, 0.75], K, 14); ks.rotation.z = s * -0.35; } bl(0.065, k.mat('#ee8f78'), [0, 0.26, 0.345], null, K, 14);
    for (const [x, y, z, R] of [[0, 0.0, 0.2, 0.2], [-0.16, 0.05, 0.19, 0.15], [0.16, 0.05, 0.19, 0.15], [-0.26, 0.16, 0.1, 0.12], [0.26, 0.16, 0.1, 0.12], [-0.09, -0.12, 0.2, 0.14], [0.09, -0.12, 0.2, 0.14], [0, -0.2, 0.19, 0.11]]) bl(R, pt, [x, y, z], null, K, 14); k.tube([[-0.05, 0.12, 0.395], [0, 0.095, 0.41], [0.05, 0.12, 0.395]], 0.014, k.mat('#a83a34'), K, 6);
    const tp = k.group(K, [0, 0.46, 0]); tp.rotation.z = -0.12; const l = k.mesh(new T.TorusGeometry(0.29, 0.075, 10, 28), pt, tp); l.rotation.x = PI / 2; k.lathe([[0.29, 0], [0.28, 0.12], [0.2, 0.3], [0.1, 0.44], [0.001, 0.5]], mr, tp, null, 26); k.tube([[0, 0.42, 0], [0.14, 0.5, 0], [0.28, 0.4, 0.03], [0.34, 0.24, 0.05]], 0.07, mr, tp, 12); bl(0.1, pt, [0.35, 0.18, 0.05], null, tp, 14);
    const lengan = (x, titik) => { const g = A.gerak(S, [x, 0.66, 0.05]); const e = titik[titik.length - 1], d = titik[1]; k.tube([[0, 0, 0], ...titik], 0.115, mr, g, 12); bl(0.115, mr, [0, 0, 0], null, g, 12); const c = k.mesh(new T.TorusGeometry(0.1, 0.045, 8, 20), pt, g, e); c.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), new T.Vector3(e[0] - d[0] * 0.8, e[1] - d[1] * 0.8, e[2] - d[2] * 0.8).normalize()); const u = new T.Vector3(...e).sub(new T.Vector3(...d).multiplyScalar(0.8)).normalize(); bl(0.12, A.kain('#2f7a4c'), [e[0] + u.x * 0.12, e[1] + u.y * 0.12, e[2] + u.z * 0.12], null, g, 14); return g; };
    const kanan = lengan(-0.4, [[-0.2, 0.06, 0.04], [-0.42, 0.42, 0.08]]); lengan(0.38, [[0.18, -0.08, 0.2], [0.22, -0.12, 0.5]]);
    const kado = (x, y, z, s, ry, a, b) => { const g = k.group(G, [x, y, z]); g.rotation.set(0.05, ry, -0.08); k.rbox(s, s, s, 0.04, A.glasir(a), g); k.rbox(s * 0.2, s * 1.03, s * 1.03, 0.02, A.glasir(b), g); k.rbox(s * 1.03, s * 1.03, s * 0.2, 0.02, A.glasir(b), g); for (const q of [-1, 1]) { const t = k.mesh(new T.TorusGeometry(s * 0.17, s * 0.06, 8, 18), A.glasir(b), g, [q * s * 0.16, s * 0.6, 0]); t.rotation.z = q * 0.5; t.scale.x = 1.25; } }; kado(0.46, 1.02, -0.18, 0.44, 0.4, TOSKA, EMAS); kado(-0.46, 0.98, -0.34, 0.38, -0.3, EMAS, MERAH); kado(0.2, 1.08, -0.48, 0.36, 0.1, KREM, MERAH);
    return { G, hidup: t => { const f = 1 + Math.sin(t * 13) * 0.12 + Math.sin(t * 7.3) * 0.12; api.scale.set(1, f, 1); hl.material.opacity = 0.35 + f * 0.12; kanan.rotation.set(0, 0, Math.sin(t * 4.2) * 0.26 - 0.05); kp.rotation.set(Math.sin(t * 1.1) * 0.05, Math.sin(t * 0.6) * 0.22, Math.sin(t * 0.9) * 0.06); } };
  };

  /* ---------- fajar di atas pegunungan ---------- */
  const fajar = (k, A, LY) => {
    const T = k.THREE, r = k.rng(9), PI = Math.PI; k.scene.fog = new T.Fog('#f3b9a6', 20, 66);
    A.kubah(k.canvasTex(2048, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2f63b8'); g.addColorStop(0.38, '#4f8ad6'); g.addColorStop(0.425, '#8fb0e6'); g.addColorStop(0.46, '#efb9c4'); g.addColorStop(0.49, '#ffc592'); g.addColorStop(0.52, '#ffdca6'); g.addColorStop(0.6, '#eab3b0'); g.addColorStop(1, '#a9a3cc'); c.fillStyle = g; c.fillRect(0, 0, w, h); const s = c.createRadialGradient(w * 0.44, h * 0.475, 6, w * 0.44, h * 0.475, 330); s.addColorStop(0, 'rgba(255,250,220,1)'); s.addColorStop(0.09, 'rgba(255,240,190,.95)'); s.addColorStop(0.3, 'rgba(255,214,140,.45)'); s.addColorStop(1, 'rgba(255,200,130,0)'); c.fillStyle = s; c.fillRect(0, 0, w, h); A.kabur(c, w, h, 5, q => { for (let i = 0; i < 40; i++) { const x = r() * w, y = h * (0.3 + r() * 0.17), L = 50 + r() * 120; q.fillStyle = `rgba(255,${226 + r() * 20},${210 + r() * 30},.4)`; for (let j = 0; j < 5; j++) { q.beginPath(); q.ellipse(x + (r() - 0.5) * L, y + (r() - 0.5) * 9, L * (0.2 + r() * 0.25), 3 + r() * 6, 0, 0, 7); q.fill(); } } }); }), 64, LY);
    // gunung bersalju dengan punggungan
    const C = new T.Color(), gunung = (x, z, R, H, sd) => { const q = k.rng(sd), f = [q() * 6, q() * 6, q() * 6], nr = 15, na = 48, V = [], K = [], I = []; for (let i = 0; i <= nr; i++) for (let j = 0; j <= na; j++) { const s = i / nr, a = j / na * 2 * PI, rg = Math.abs(Math.sin(a * 2.5 + f[0] + s * 2)) * 0.5 + Math.abs(Math.sin(a * 6 + f[1] - s * 3)) * 0.28 + Math.abs(Math.sin(a * 13 + f[2] + s * 7)) * 0.12, y = H * ((1 - s) ** 1.35) * (1 - rg * 0.42 * Math.sin(PI * Math.min(1, s * 1.3 + 0.06))) - s * 0.4; V.push(x + Math.cos(a) * s * R, y, z + Math.sin(a) * s * R); const batu = y / H < 0.62 && rg > 0.42 + 0.35 * (y / H) && s > 0.2; C.set(batu ? '#7f7fa6' : y / H < 0.12 ? '#eef0fb' : '#ffffff'); K.push(C.r, C.g, C.b); if (i < nr && j < na) { const o = i * (na + 1) + j; I.push(o, o + 1, o + na + 1, o + 1, o + na + 2, o + na + 1); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setAttribute('color', new T.Float32BufferAttribute(K, 3)); g.setIndex(I); g.computeVertexNormals(); const m = k.mesh(g, gm, k.scene, null, false); m.userData.tetap = true; }, gm = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 });
    [[-11, -17, 10, 9.5, 1], [9, -21, 12, 12.5, 2], [0, -31, 15, 13, 3], [-24, -26, 15, 13, 4], [25, -22, 14, 11, 5], [-20, -5, 9, 6, 6], [21, -5, 9, 6.5, 7]].forEach(a => gunung(...a));
    // tanah bersalju, cemara, dan pondok
    const tinggi = (x, z) => { const d = Math.hypot(x, z); return 0.12 * Math.sin(x * 0.9) * Math.cos(z * 0.7) * Math.min(1, d / 3) + (d > 5 ? 0.5 * Math.sin(x * 0.33 + 1) * Math.sin(z * 0.3) * Math.min(1, (d - 5) / 5) : 0); }, tg = new T.PlaneGeometry(90, 90, 52, 52), tp = tg.attributes.position; for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = -tp.getY(i); tp.setXYZ(i, x, tinggi(x, z), z); } tg.computeVertexNormals(); k.mesh(tg, k.phys('#f2f4ff', { roughness: 0.9, sheen: 0.5, sheenColor: '#ffd8c8' })).castShadow = false;
    const pos = []; for (let i = 0; i < 900 && pos.length < 62; i++) { const x = (r() - 0.5) * 46, z = 5 - r() * 32; if (Math.hypot(x, z + 0.5) < 5.2 || z > 3 && Math.abs(x) < 5) continue; pos.push([x, z, 0.8 + r() * 0.9]); }
    const Q = new T.Object3D(), hj = k.mat('#2f6b58'), sl = k.mat('#f4f5ff'); for (const [R, H, y, m] of [[0.62, 0.95, 0.75, hj], [0.47, 0.8, 1.22, hj], [0.32, 0.65, 1.66, hj], [0.42, 0.46, 1.0, sl], [0.32, 0.42, 1.44, sl], [0.21, 0.4, 1.84, sl]]) { const im = new T.InstancedMesh(new T.ConeGeometry(R, H, 9), m, pos.length); pos.forEach(([x, z, s], i) => { Q.position.set(x, tinggi(x, z) + y * s, z); Q.scale.setScalar(s); Q.rotation.y = i; Q.updateMatrix(); im.setMatrixAt(i, Q.matrix); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; k.scene.add(im); }
    for (const [x, z, ry, w] of [[-5.6, -3.4, 0.5, '#a8432f'], [5.2, -4.8, -0.5, '#8a5a3a'], [7.8, -1.6, -0.8, '#a8432f'], [-9, -7.5, 0.3, '#8a5a3a'], [1.5, -9.5, 0, '#a8432f']]) { const g = k.group(k.scene, [x, tinggi(x, z), z]); g.rotation.y = ry; k.rbox(1.7, 1.1, 1.4, 0.04, w, g, [0, 0.55, 0]); const at = k.cut([[-1.15, 0], [0, 0.95], [1.15, 0], [1.02, -0.02], [0, 0.72], [-1.02, -0.02]].reverse(), 1.75, sl, g, [0, 1.02, 0], 0.05); at.castShadow = true; k.cut([[-0.85, 0], [0.85, 0], [0, 0.72]], 1.36, w, g, [0, 1.08, 0]); for (const d of [-0.45, 0.45]) k.box(0.32, 0.36, 0.04, k.glow('#ffc25a', 1.1), g, [d, 0.62, 0.71]); k.box(0.26, 0.6, 0.05, '#5a3422', g, [0, 0.34, 0.71]); k.box(0.24, 0.6, 0.24, '#9a6a5a', g, [0.55, 1.75, -0.2]); }
    // awan empuk: tiga hamparan yang bergeser pelan
    const am = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffd2c6', emissiveIntensity: 0.34 }), awan = []; const buat = (n, daftar) => { for (const [x, y, z, s, v] of daftar) { const q = k.rng(Math.round(x * 7 + z * 13 + 900)), im = new T.InstancedMesh(new T.SphereGeometry(1, 13, 9), am, n); for (let i = 0; i < n; i++) { const f = i / (n - 1) - 0.5, b = 1 - Math.abs(f) * 1.3; Q.position.set(f * 4.6 + (q() - 0.5) * 0.6, b * 0.38 * q(), (q() - 0.5) * 1.3); Q.scale.set(0.62 + b * 0.55 + q() * 0.3, 0.42 + b * 0.55 + q() * 0.18, 0.6 + b * 0.4); Q.rotation.set(0, 0, 0); Q.updateMatrix(); im.setMatrixAt(i, Q.matrix); } im.frustumCulled = false; const g = A.gerak(k.scene, [x, y, z]); g.scale.setScalar(s); g.add(im); awan.push({ g, x, v, im }); } };
    buat(9, [[-8.5, LY - 4.6, -5, 1.25, 0.5], [8.8, LY - 5.0, -6, 1.4, 0.4], [-1, LY - 5.6, -9, 1.7, 0.3], [-14, LY - 2.6, -13, 1.8, 0.25], [14, LY - 1.9, -14, 1.9, 0.3], [4.5, LY + 2.6, -20, 1.7, 0.35], [-9, LY + 4.2, -23, 1.9, 0.3], [3.6, LY - 6.3, -7, 1.1, 0.6], [-5.5, LY - 6.6, -6, 1.0, 0.7]]);
    return { tinggi, awan, hidup: (t, buka = 1) => awan.forEach(a => (a.g.position.x = a.x + Math.sin(t * 0.12 * a.v + a.x) * 1.6 + (1 - buka) * (a.x < 0 ? -11 : 11))) };
  };
  const balonJauh = (k, A, daftar) => { const T = k.THREE, isi = daftar.map(([x, y, z, s, w]) => { const g = A.gerak(k.scene, [x, y, z]); g.scale.setScalar(s); const G = k.group(g); selubung(k, A, G, w, 40, 16, 0.25); k.lathe([[0.001, -1.9], [0.42, -1.9], [0.5, -1.25], [0.001, -1.3]], k.mat('#b9803c'), G, null, 16); for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.78; k.tube([[Math.cos(a) * 0.45, -1.3, Math.sin(a) * 0.45], [Math.cos(a) * 0.4, 0.05, Math.sin(a) * 0.4]], 0.025, k.mat('#f0dcb4'), G, 2); } return { g, x, y, s }; }); return t => isi.forEach((b, i) => { b.g.position.set(b.x + Math.sin(t * 0.17 + i * 2) * 0.6, b.y + Math.sin(t * 0.55 + i * 1.7) * 0.22, b.g.position.z); b.g.rotation.set(0, t * 0.08 + i, Math.sin(t * 0.6 + i) * 0.03); }); };
  const W2 = [[TOSKA, KREM, MERAH], [EMAS, KREM, TOSKA], ['#d8607a', KREM, '#7a3f78'], ['#4f7fc0', KREM, MERAH], [MERAH, EMAS, TOSKA]];

  Kartu.register({
    id: 'balon', name: 'Balon Udara Natal', opening: 'Sampul jadi kantong, balon mengembang dan terbang', tune: 'deck', bg: '#34508c', img: 'img/balon.jpg',
    defaults: { to: 'Untuk sahabat petualangku', message: 'Tahun baru sudah kelihatan dari atas sini! Selamat Natal, semoga semua mimpimu ikut lepas landas.', from: 'Dari kawan seperjalananmu' },

    cover(c, w, h) {
      c.textAlign = 'center'; c.fillStyle = '#a81f2f'; c.shadowColor = 'rgba(255,250,246,.95)'; c.shadowBlur = 18;
      c.font = '700 82px Grandstander, sans-serif'; c.fillText('Natal Ceria', w / 2, h - 82); c.font = '700 27px Grandstander, sans-serif'; c.fillStyle = '#5a2546'; c.fillText('naik balon, bawa kabar baik', w / 2, h - 42);
    },

    poster(k) {
      const A = alat(k), LY = 10, f = fajar(k, A, LY); k.light({ key: '#ffe2b4', power: 2.6, from: [-6, 8, 9], sky: '#cfdcff', ground: '#e8a898', fill: 0.95, size: 8, env: 0.5, map: 2048 }).key.position.set(-6, LY + 8, 9); k.scene.children.filter(o => o.isDirectionalLight).forEach(d => d.target.position.set(0, LY, 0));
      const b = k.group(k.scene, [0, LY - 2.35, 0]); b.rotation.z = -0.045; const e = k.group(b, [0, 2.6, 0]); e.rotation.y = 0.2; selubung(k, A, e, [MERAH, KREM, TOSKA]); const kr = keranjang(k, A, b); kr.G.scale.setScalar(1.12); kr.G.position.y = -0.3; k.bulb('#ffb050', 2.2, 5, b, [0.3, 2.45, 1.0]);
      balonJauh(k, A, [[-5.6, LY + 2.2, -11, 0.62, W2[0]], [5.4, LY - 1.2, -9, 0.55, W2[1]], [4.9, LY + 5.2, -17, 0.5, W2[2]]])(2); A.lebur(k.scene); kr.hidup(0.32); f.hidup(3);
      return { shots: [{ t: 0, look: [0, LY - 0.05, 0], dir: [0.1, -0.02, 1], fit: [6.6, 9.5] }], update() {} };
    },

    build(k) {
      const T = k.THREE, { seg, E, lerp, clamp } = k, PI = Math.PI, A = alat(k), tegak = k.portrait, LY = 11, f = fajar(k, A, LY);
      const L = k.light({ key: '#ffe2b4', power: 2.6, from: [-6, 11, 10], sky: '#cfdcff', ground: '#e8a898', fill: 0.95, size: 8.5, env: 0.5, map: 2048 }).key;
      const jauh = balonJauh(k, A, tegak ? [[-6.0, LY + 2.6, -13, 0.6, W2[0]], [6.2, LY + 0.4, -12, 0.55, W2[1]], [4.6, LY + 6.4, -21, 0.55, W2[2]], [-6.5, LY - 4, -11, 0.5, W2[3]]] : [[-11.5, LY + 1.8, -12, 0.62, W2[0]], [2.6, LY + 3.9, -17, 0.6, W2[1]], [12.5, LY + 3.0, -15, 0.65, W2[2]], [0.4, LY - 2.2, -12, 0.42, W2[3]]]);

      /* ---------- balon utama ---------- */
      const SB = tegak ? 0.72 : 0.95, BX = tegak ? 0 : -3.05, AY = tegak ? LY + 0.15 : LY - 3.3, terbang = A.gerak(k.scene), sel = A.gerak(terbang, [0, 2.6, 0]), S = selubung(k, A, sel, [MERAH, KREM, TOSKA]), kg = A.gerak(terbang), kr = keranjang(k, A, kg); k.bulb('#ffb050', 1.8, 5, kg, [0.3, 2.45, 1.0]);

      /* ---------- spanduk ucapan: digulung, lalu terbuka ke bawah ---------- */
      const PW = tegak ? 5.1 : 4.75, PH = 3.8, BW = PW + 0.5, BH = PH + 0.5, SP = A.gerak(k.scene), kain = k.canvasTex(1100, 900, (c, w, h) => { tusuk(c, w, h, 110, 90, (i, j) => { const e = Math.min(i, 109 - i, j, 89 - j); return e < 1 ? KREM : e < 4 ? ((i + j) % 4 < 2 ? KREM : MERAH) : MERAH; }); });
      const kainM = new T.Mesh(new T.PlaneGeometry(BW, BH), new T.MeshPhysicalMaterial({ map: kain, bumpMap: A.kanvas(64, 64, A.rajut, 110, 90, false), bumpScale: 2, roughness: 0.95, sheen: 0.4, sheenColor: new T.Color('#ffc8b0'), side: T.DoubleSide })); kainM.castShadow = kainM.receiveShadow = true; kainM.userData.tetap = true; SP.add(kainM);
      const pesan = k.message(PW, PH, { px: 1500, bg: '#fff6e4', ink: '#3a2030', accent: '#c02a2c', radius: 0.035, pad: 0.115, decor: (c, w, h) => { c.strokeStyle = '#1f7f80'; c.lineWidth = 6; c.setLineDash([26, 18]); c.lineCap = 'round'; c.beginPath(); c.roundRect(36, 36, w - 72, h - 72, 36); c.stroke(); } }, SP, [0, 0, 0.04]);
      const buka = (m, w, h, y, p) => { const a = m.geometry.attributes, y0 = y + h / 2, y1 = y0 - h * p; a.position.setXYZ(2, -w / 2, y1, 0); a.position.setXYZ(3, w / 2, y1, 0); a.uv.setY(2, 1 - p); a.uv.setY(3, 1 - p); a.position.needsUpdate = a.uv.needsUpdate = true; };
      const kayu = k.phys('#a8662f', { clearcoat: 0.6, clearcoatRoughness: 0.25 }), batang = (y, r) => { const g = A.gerak(SP, [0, y, 0]), q = k.cyl(r, r, BW + 0.5, kayu, g, null, 20); q.rotation.z = PI / 2; for (const s of [-1, 1]) k.ball(r * 1.9, k.gold(), g, [s * (BW / 2 + 0.3), 0, 0], 18); return g; }; batang(BH / 2, 0.085); const bawah = batang(0, 0.085), gulungan = A.gerak(SP), gl = k.cyl(1, 1, BW, A.kain(MERAH, '#ffc8b0'), gulungan, null, 28); gl.rotation.z = PI / 2;
      const rumbai = k.group(bawah); for (let i = 0; i < 11; i++) { const x = (i / 10 - 0.5) * (BW - 0.25); k.cone(0.09, 0.26, A.kain(i % 2 ? TOSKA : EMAS), rumbai, [x, -0.24, 0], 12); k.ball(0.07, A.kain(KREM), rumbai, [x, -0.11, 0], 10); }
      const sisi = [-1, 1].map(s => { const g = A.gerak(SP, [s * BW / 2, BH / 2, 0]); const c = k.cyl(0.07, 0.07, BH, A.kain(KREM), g, [0, -BH / 2, 0], 12); return g; });
      const tali = k.mat('#f0dcb4'), kecil = []; let gantung;
      if (tegak) { gantung = [0, LY - 2.35]; for (const s of [-1, 1]) for (const z of [-0.12, 0.12]) k.tube([[s * (BW / 2 - 0.35), BH / 2, 0], [s * 1.3, BH / 2 + 0.34, z], [s * 0.55, BH / 2 + 0.72, z * 3]], 0.024, tali, SP, 10); }
      else { gantung = [3.05, LY - 0.95]; for (const s of [-1, 1]) { const g = A.gerak(SP, [s * 1.72, BH / 2 + 0.85, 0]), q = k.group(g); q.scale.setScalar(0.37); const m = selubung(k, A, q, s > 0 ? W2[1] : W2[0], 48, 22, 0.5); kecil.push([g, s]); for (const d of [-1, 1]) k.tube([[s * 1.72 + d * 0.62, BH / 2, 0], [s * 1.72 + d * 0.3, BH / 2 + 0.6, 0], [s * 1.72 + d * 0.15, BH / 2 + 0.9, 0]], 0.02, tali, SP, 8); } }
      A.lebur(k.scene);

      /* ---------- sampul: panel berengsel yang terlipat menjadi kantong ---------- */
      const W = 5, H = 7, wS = 1.1, wC = 2.8, hB = 1.1, hT = 0.85, hM = H - hB - hT, KT = k.group(), CX = tegak ? 0 : BX, y0 = hB, kraf = '#d9ab72', u = [0, wS / W, 1 - wS / W, 1], v = [0, hB / H, 1 - hT / H, 1];
      const lembar = (w, h, induk, pos, part) => { const g = k.cover(w, h, induk, pos, part, '#e3bd8a'); g.children[0].material.side = T.FrontSide; return g; };
      const engsel = (induk, pos) => k.group(induk, pos), depan = k.group(KT);                         // titik nol = tepi bawah muka depan
      lembar(wC, hM, depan, [0, hM / 2, 0], [u[1], v[1], u[2], v[2]]);
      const dasar = engsel(depan, [0, 0, 0]); lembar(wC, hB, dasar, [0, -hB / 2, 0], [u[1], v[0], u[2], v[1]]); const manset = engsel(depan, [0, hM, 0]); lembar(wC, hT, manset, [0, hT / 2, 0], [u[1], v[2], u[2], v[3]]);
      const samping = [-1, 1].map(s => { const g = engsel(depan, [s * wC / 2, 0, 0]), a = s < 0 ? [u[0], u[1]] : [u[2], u[3]]; lembar(wS, hM, g, [s * wS / 2, hM / 2, 0], [a[0], v[1], a[1], v[2]]); const d = engsel(g); lembar(wS, hB, d, [s * wS / 2, -hB / 2, 0], [a[0], v[0], a[1], v[1]]); const m = engsel(g, [0, hM, 0]); lembar(wS, hT, m, [s * wS / 2, hT / 2, 0], [a[0], v[2], a[1], v[3]]); return { g, d, m, s }; });
      const belakang = k.group(depan); k.box(wC - 0.06, hM - 0.05, 0.02, kraf, belakang, [0, hM / 2, -0.02]); const mb = engsel(belakang, [0, hM, 0]); k.box(wC - 0.06, hT * 0.9, 0.02, kraf, mb, [0, hT * 0.45, -0.02]); const pita = k.group(depan, [0, hM * 0.8, 0.05]);

      const utuh = k.cover(W, H, k.scene, [CX, 0.25 + H / 2, 3], [0, 0, 1, 1], kraf);
      const akhir = tegak ? { look: [0, LY + 0.25, 0], dir: [0.02, 0.05, 1], fit: [6.5, 11.0] } : { look: [0.1, LY + 0.1, 0], dir: [0, 0.05, 1], fit: [12.6, 8.5] };
      const naikY = t => lerp(1.4, AY, seg(t, 3.7, 6.4, E.sine));
      return {
        duration: 7.6,
        shots: [{ t: 0, look: [CX, 3.75, 3], dir: [0, 0, 1], fit: [5.4, 7.6] }, { t: 0.8, look: [CX, 3.75, 3], dir: [0, 0, 1], fit: [5.4, 7.6] }, { t: 2.0, look: [CX, 2.2, 1.2], dir: [0.4, 0.34, 1], fit: [5.0, 5.4] }, { t: 3.4, look: [CX, 3.9, 0.5], dir: [0.25, 0.1, 1], fit: [5.8, 8.6], ease: E.sine }, { t: 5.1, look: [CX, lerp(1.4, AY, 0.52) + 2.2, 0], dir: [-0.22, 0.04, 1], fit: [5.6, 6.6], ease: E.sine }, { t: 7.2, ...akhir }],
        update(t) {
          f.hidup(t, seg(t, 3.4, 6.2, E.sine)); jauh(t); kr.hidup(t);
          // melipat kantong
          const a = seg(t, 0.75, 1.75, E.io) * PI / 2, d = seg(t, 1.0, 1.85, E.io) * PI / 2, m = seg(t, 1.7, 2.15, E.back) * 0.85, turun = seg(t, 0.8, 1.95, E.io), sk = lerp(1, 0.68, turun), hop = Math.sin(seg(t, 1.85, 2.2, E.lin) * PI) * 0.22, kedut = t > 2 && t < 3.9 ? Math.sin(t * 24) * 0.012 * seg(t, 2, 2.4) * (1 - seg(t, 3.3, 3.9)) : 0;
          KT.position.set(CX, lerp(0.25 + hB, 0.03, turun) + hop, lerp(3, 0.375, turun)); KT.scale.set(sk * (1 + kedut), sk * (1 - kedut), sk); KT.rotation.y = Math.sin(turun * PI) * 0.5;
          dasar.rotation.x = d; manset.rotation.x = m; samping.forEach(q => { q.g.rotation.y = q.s * a; q.d.rotation.x = d; q.d.position.y = 0.012 * (d > 0 ? 1 : 0); q.m.rotation.x = m; }); belakang.position.z = -Math.sin(a) * wS; mb.rotation.x = -m;
          utuh.visible = t < 0.75; KT.visible = t >= 0.75 && t < 6.6;
          // balon mengembang dari mulut kantong, lalu naik
          const p = seg(t, 2.05, 3.75, E.sine), kel = lerp(0.26, 1, seg(t, 4.2, 4.95, E.sine)), ny = naikY(t), ayun = seg(t, 4, 7), bob = Math.sin(t * 0.9) * 0.1 * ayun; const bs = lerp(0.6, 1, seg(t, 2.6, 4.2, E.sine)); sel.scale.setScalar(bs); sel.position.y = 2.6 * kel; S.kembang(p, t < 5 ? (3.42 - ny - SB * sel.position.y) / (SB * bs) : -9, 0.88 / (SB * bs), 0.31 / (SB * bs)); S.m.visible = t > 2.0; sel.rotation.y = 0.2 + Math.sin(t * 0.25) * 0.16;
          terbang.position.set(BX + Math.sin(t * 0.5) * 0.06 * ayun, ny + bob, 0); terbang.scale.setScalar(SB); terbang.rotation.z = Math.sin(t * 0.7) * 0.022 * ayun - (1 - Math.abs(seg(t, 3.7, 6.4, E.sine) * 2 - 1)) * 0.05;
          kg.visible = t > 3; kg.scale.setScalar(kel);
          // spanduk
          const b = seg(t, 5.6, 6.9, E.io), ada = seg(t, 5.0, 5.7, E.back); SP.visible = t > 5; SP.scale.setScalar(Math.max(0.001, ada)); const gy = gantung[1] + (tegak ? (ny - AY) + bob : Math.sin(t * 0.8 + 1) * 0.08 + (1 - seg(t, 5, 6.6, E.out)) * -4); SP.position.set(gantung[0], gy, tegak ? 0.15 : 0.5); SP.rotation.set(Math.sin(t * 1.1) * 0.012, tegak ? 0 : -0.05, Math.sin(t * 0.7 + 0.4) * 0.01);
          const pb = Math.max(0.02, b), s1 = BH / 2 - BH * pb; buka(kainM, BW, BH, 0, pb); buka(pesan, PW, PH, 0, clamp((pb * BH - (BH - PH) / 2) / PH, 0.0001, 1)); bawah.position.y = s1; const rr = 0.06 + 0.34 * Math.sqrt(1 - pb); gulungan.position.set(0, s1, rr * 0.8 * (1 - pb)); gulungan.scale.set(1, rr, rr); gulungan.visible = pb < 0.995; sisi.forEach(q => (q.scale.y = pb)); kecil.forEach(([g, s]) => { g.rotation.set(0, t * 0.15 * s, Math.sin(t * 0.9 + s) * 0.04); });
          const fy = lerp(3, ny + 2.5, seg(t, 2.5, 4)); L.target.position.set(0, fy, 0); L.position.set(-6, fy + 11, 10);
        }
      };
    }
  });
})();
