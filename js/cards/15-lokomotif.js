/* Kereta Api Kutub: papan jadwal kedip terbuka seperti sisir, lalu lokomotif uap masuk ke stasiun bersalju. */
(() => {
  /* ---------- perkakas kecil ---------- */
  const PI = Math.PI;
  const hidup = o => { o.userData.hidup = true; return o; };                 // tandai benda yang bergerak sendiri supaya tidak ikut dilebur
  /* gabungkan semua mesh diam di dalam grup; warna dipindah ke vertex color supaya jumlah gambar kecil */
  const lebur = (k, grp, satu) => {
    const T = k.THREE, ember = new Map(), buang = []; grp.updateWorldMatrix(true, true); const inv = grp.matrixWorld.clone().invert();
    (function jalan(o) {
      for (const c of o.children) {
        if (c.userData.hidup) continue;
        if (c.isMesh && !c.isInstancedMesh && c.material.isMeshStandardMaterial) {
          const m = c.material, pola = m.map || m.bumpMap || m.transparent;
          const kunci = (satu ? 'satu' : pola ? m.uuid : [m.type, m.roughness, m.metalness, m.clearcoat, m.sheen, m.sheenColor && m.sheen ? m.sheenColor.getHex() : 0, m.emissive.getHex(), m.emissiveIntensity, m.side, m.envMapIntensity].join()) + c.castShadow;
          if (!ember.has(kunci)) ember.set(kunci, { list: [], pola, m, bayang: c.castShadow }); ember.get(kunci).list.push(c); buang.push(c);
        }
        jalan(c);
      }
    })(grp);
    const cache = k.leburMat || (k.leburMat = new Map());
    for (const [kunci, { list, pola, m, bayang }] of ember) {
      const P = [], N = [], U = [], C = [];
      for (const o of list) {
        const mx = inv.clone().multiply(o.matrixWorld), g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(mx), balik = mx.determinant() < 0;
        const p = g.attributes.position.array, n = g.attributes.normal.array, u = g.attributes.uv && g.attributes.uv.array, w = o.material.color, vc = g.attributes.color && g.attributes.color.array;
        for (let i = 0; i < p.length / 3; i++) {
          const j = balik ? i - (i % 3) + (2 - (i % 3)) : i;
          P.push(p[j * 3], p[j * 3 + 1], p[j * 3 + 2]); N.push(n[j * 3], n[j * 3 + 1], n[j * 3 + 2]); U.push(u ? u[j * 2] : 0, u ? u[j * 2 + 1] : 0);
          if (vc) C.push(vc[j * 3], vc[j * 3 + 1], vc[j * 3 + 2]); else C.push(w.r, w.g, w.b);
        }
      }
      const g = new T.BufferGeometry(), attr = (n, a, s) => g.setAttribute(n, new T.Float32BufferAttribute(a, s));
      attr('position', P, 3); attr('normal', N, 3); attr('uv', U, 2);
      let mat = satu || m; if (!pola || satu) { attr('color', C, 3); if (!satu) { const q = kunci.replace(/true$|false$/, ''); if (!cache.has(q)) { const b = m.clone(); b.color.set('#ffffff'); b.vertexColors = true; cache.set(q, b); } mat = cache.get(q); } }
      const h = new T.Mesh(g, mat); h.castShadow = bayang; h.receiveShadow = true; grp.add(h);
    }
    buang.forEach(o => { o.removeFromParent(); o.geometry.dispose(); }); return grp;
  };
  /* pengganti k.rbox yang hemat: 108 segitiga dengan normal halus di sudut */
  const pakaiKotakHemat = (k, bulat = 28, bola = 16) => {
    k.batas = [bulat, bola]; const lathe = k.lathe, ball = k.ball, cyl = k.cyl; k.lathe = (p, m, g, o, n = 48) => lathe(p, m, g, o, Math.min(n, k.batas[0])); k.ball = (r, m, g, o, n = 20) => ball(r, m, g, o, Math.min(n, r < 0.09 ? Math.min(8, k.batas[1]) : k.batas[1])); k.cyl = (a, b, h, m, g, o, n = 24) => cyl(a, b, h, m, g, o, Math.min(n, k.batas[0]));
    const T = k.THREE; k.rbox = (w, h, d, r, m, parent, pos) => {
      const H = [w / 2, h / 2, d / 2]; r = Math.min(r, H[0] * 0.98, H[1] * 0.98, H[2] * 0.98); const g = new T.BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, v = [0, 0, 0], q = [0, 0, 0];
      for (let i = 0; i < p.count; i++) { let L = 0; for (let a = 0; a < 3; a++) { const x = p.array[i * 3 + a], dalam = H[a] - r; v[a] = Math.abs(x) > H[a] * 0.9 ? Math.sign(x) * dalam : Math.sign(x) * dalam; q[a] = Math.abs(x) > H[a] * 0.9 ? Math.sign(x) : 0; L += q[a] * q[a]; } L = Math.sqrt(L); for (let a = 0; a < 3; a++) { p.array[i * 3 + a] = v[a] + (q[a] / L) * r; n.array[i * 3 + a] = q[a] / L; } }
      return k.mesh(g, m, parent, pos);
    }; return k;
  };
  const hemat = (k, bulat, bola, f) => { const b = k.batas; k.batas = [bulat, bola]; const r = f(); k.batas = b; return r; };     // benda jauh cukup dengan segi lebih sedikit
  /* balok tipis dari titik a ke b */
  const batang = (k, a, b, w, m, parent, d = w) => {
    const T = k.THREE, A = new T.Vector3(...a), B = new T.Vector3(...b), q = k.box(w, A.distanceTo(B), d, m, parent, A.clone().lerp(B, 0.5).toArray());
    q.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.sub(A).normalize()); return q;
  };
  /* tekstur abu-abu berbintik untuk bumpMap */
  const bintik = (k, n = 256, jumlah = 2600, kecil = 1, besar = 5, seed = 3) => {
    const x = k.canvasTex(n, n, (c, w) => { const r = k.rng(seed); c.fillStyle = '#808080'; c.fillRect(0, 0, w, w); for (let i = 0; i < jumlah; i++) { const v = Math.floor(70 + r() * 120), s = kecil + r() * (besar - kecil); c.fillStyle = `rgba(${v},${v},${v},.35)`; const X = r() * w, Y = r() * w; for (const dx of [0, -w]) for (const dy of [0, -w]) { c.beginPath(); c.arc(X + dx, Y + dy, s, 0, 7); c.fill(); } } });
    x.wrapS = x.wrapT = k.THREE.RepeatWrapping; return x;
  };
  /* satu geometri instans: isi grup sementara dilebur menjadi satu mesh berwarna */
  const cetak = (k, buat, bahan) => { const g = new k.THREE.Group(); buat(g); lebur(k, g, bahan || new k.THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 })); return g.children.find(c => c.isMesh); };
  const instans = (k, buat, tempat, bahan, parent = k.scene) => {              // tempat = [[x,y,z,skala,putar], ...]
    const T = k.THREE, m = cetak(k, buat, bahan), q = new T.InstancedMesh(m.geometry, m.material, tempat.length), O = new T.Object3D();
    tempat.forEach(([x, y, z, s = 1, r = 0], i) => { O.position.set(x, y, z); O.scale.setScalar(s); O.rotation.set(0, r, 0); O.updateMatrix(); q.setMatrixAt(i, O.matrix); });
    q.castShadow = q.receiveShadow = true; q.frustumCulled = false; parent.add(q); return q;
  };
  /* cemara mainan: tajuk bertingkat, salju hanya di pundak tiap tingkat */
  const cemara = (hijau, salju, n = 5, sisi = 14) => (g, k) => {
    k.cyl(0.09, 0.13, 0.5, '#5a3a28', g, [0, 0.2, 0], 6);
    for (let i = 0; i < n; i++) {
      const p = i / n, r = 0.84 * (1 - p * 0.8), y = 0.42 + p * 1.75, h = (3.1 / n) * (1 - p * 0.2);
      k.lathe([[0.02, y + 0.06], [r, y - 0.09], [r * 0.96, y - 0.02], [r * 0.45, y + h * 0.55]], hijau, g, null, sisi).rotation.y = i * 0.7;
      const s = k.lathe([[r * 0.72, y + 0.12], [r * 0.7, y + 0.2], [r * 0.4, y + h * 0.64], [0.02, y + h * (i === n - 1 ? 1.1 : 0.8)]], salju, g, null, sisi), q = s.geometry.attributes.position; s.rotation.y = i * 0.7;
      for (let j = 0; j < q.count; j++) if (j % 4 < 2) { const a = Math.atan2(q.getZ(j), q.getX(j)), f = 1 + 0.16 * Math.sin(a * 5 + i * 2); q.setX(j, q.getX(j) * f); q.setZ(j, q.getZ(j) * f); q.setY(j, q.getY(j) - 0.16 * (f - 1) * 2); }
    }
  };
  /* selang lentur dengan jari-jari berubah: lengan, topi, leher, ekor. pts = titik, jari = jari-jari di sepanjang kurva */
  const lonjong = (k, pts, jari, m, parent, n = 16, sisi = 12) => {
    const T = k.THREE, kurva = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), g = new T.TubeGeometry(kurva, n, 1, sisi), p = g.attributes.position, c = new T.Vector3(), v = new T.Vector3();
    for (let i = 0; i <= n; i++) { const u = i / n, q = u * (jari.length - 1), a = Math.min(jari.length - 2, Math.floor(q)), r = Math.max(0.001, jari[a] + (jari[a + 1] - jari[a]) * (q - a)); kurva.getPointAt(u, c); for (let j = 0; j <= sisi; j++) { const s = i * (sisi + 1) + j; v.fromBufferAttribute(p, s).sub(c).multiplyScalar(r).add(c); p.setXYZ(s, v.x, v.y, v.z); } }
    g.computeVertexNormals(); return k.mesh(g, m, parent);
  };
  /* ---------- rel: lengkung lalu lurus. s = jarak dari titik berhenti lokomotif, a = arah hadap ---------- */
  const R = 9, A0 = 0.5, A1 = 1.33, P0 = [0.55, -0.1], S1 = (A1 - A0) * R;
  const busur = s => { const a = A0 - s / R; return [P0[0] + R * (Math.cos(a) - Math.cos(A0)), P0[1] - R * (Math.sin(a) - Math.sin(A0)), a]; };
  const rel = s => { if (s > -S1) return busur(s); const [x, z] = busur(-S1), d = s + S1; return [x + Math.sin(A1) * d, z + Math.cos(A1) * d, A1]; };

  const MERAH = '#b3202a', HITAM = '#1a1c22', KREM = '#f3e3c3', HIJAU = '#1d4a43', SALJU = '#dfe8f6';
  const bahan = k => ({
    hitam: k.phys(HITAM, { clearcoat: 1, clearcoatRoughness: 0.12, roughness: 0.32 }), merah: k.phys(MERAH, { clearcoat: 1, clearcoatRoughness: 0.15, roughness: 0.35 }),
    krem: k.phys(KREM, { clearcoat: 1, clearcoatRoughness: 0.15, roughness: 0.35 }), hijau: k.phys(HIJAU, { clearcoat: 1, clearcoatRoughness: 0.2, roughness: 0.4 }),
    jelaga: k.mat('#2b2d33', { roughness: 0.55, metalness: 0.3 }), emas: k.gold(), baja: k.mat('#c3c9d2', { metalness: 0.9, roughness: 0.25 }), salju: k.phys(SALJU, { sheen: 0.6, sheenColor: '#cfe0ff', roughness: 0.95 })
  });

  /* roda berjari-jari sebagai satu geometri warna */
  const buatRoda = (k, r, jari, engkol) => g => {
    const sg = engkol ? 24 : 11;
    const t = 0.13; k.lathe([[r * 0.8, -t / 2], [r * 0.99, -t / 2], [r, -t * 0.3], [r, t * 0.3], [r * 0.99, t / 2], [r * 0.8, t / 2], [r * 0.8, -t / 2]], MERAH, g, null, sg);
    const cincin = k.mesh(new k.THREE.TorusGeometry(r * 0.93, 0.022, engkol ? 6 : 4, sg), '#e2b04a', g, [0, t / 2, 0]); cincin.rotation.x = PI / 2;
    for (let i = 0; i < jari; i++) { const a = (i / jari) * PI * 2, q = k.box(0.05, 0.06, r * 0.8, MERAH, g, [Math.sin(a) * r * 0.42, 0, Math.cos(a) * r * 0.42]); q.rotation.y = a; }
    k.cyl(r * 0.24, r * 0.24, t * 1.1, '#8d1620', g, null, 12); k.cyl(r * 0.13, r * 0.15, t * 1.5, '#e2b04a', g, [0, 0.01, 0], 10);
    if (engkol) { k.box(r * 0.62, t * 0.6, r * 0.34, '#8d1620', g, [0, 0, -r * 0.62]); k.cyl(0.055, 0.055, 0.2, '#c3c9d2', g, [0, 0.1, r * 0.55], 12); }
    g.children.forEach(c => c.applyMatrix4(new k.THREE.Matrix4().makeRotationZ(-PI / 2)));                          // poros sejajar sumbu x
  };

  const krans = (k, r, parent, pos) => {                                                                         // krans daun dengan buah dan pita
    const g = k.group(parent, pos), a0 = k.rng(12); for (let i = 0; i < 64; i++) { const a = (i / 64) * PI * 2, c = k.cone(0.042, 0.22, ['#2c6b45', '#3d8455', '#235a3b'][i % 3], g, [Math.cos(a) * r, Math.sin(a) * r, 0.03], 4); c.rotation.set((a0() - 0.3) * 1.4, 0, a + (a0() - 0.5) * 2.2); }
    for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2 + 0.2; k.ball(0.045, k.phys('#d3262f', { clearcoat: 1 }), g, [Math.cos(a) * r, Math.sin(a) * r, 0.1], 10); }
    const m = k.phys('#d3262f', { sheen: 1, sheenColor: '#ff9a8a', roughness: 0.6 }); for (const s of [-1, 1]) { const p = k.mesh(new k.THREE.TorusGeometry(0.1, 0.035, 6, 14), m, g, [s * 0.11, -r + 0.03, 0.13]); p.scale.set(1.15, 0.72, 1); p.rotation.z = s * 0.35; const e = k.box(0.07, 0.24, 0.02, m, g, [s * 0.07, -r - 0.13, 0.12]); e.rotation.z = s * 0.35; } k.ball(0.055, m, g, [0, -r + 0.03, 0.16], 12); return g;
  };

  /* lokomotif, maju ke +z, permukaan rel di y = 0 */
  const buatLoko = (k, parent) => {
    const T = k.THREE, B = bahan(k), g = k.group(parent), b = k.group(g), RD = 0.44;
    k.rbox(0.9, 0.2, 3.3, 0.05, B.merah, b, [0, 0.62, -0.05]); k.rbox(1.56, 0.07, 2.6, 0.03, B.hitam, b, [0, 0.99, 0.25]); for (const s of [-1, 1]) k.rbox(0.05, 0.1, 2.6, 0.02, B.emas, b, [s * 0.78, 0.97, 0.25]);
    const bulat = (r, p, m, z, y = 1.58) => { const c = k.cyl(r, r, p, m, b, [0, y, z], 40); c.rotation.x = PI / 2; return c; }, gelang = (r, tb, z, m = B.emas, y = 1.58) => k.mesh(new T.TorusGeometry(r, tb, 6, 32), m, b, [0, y, z]);
    bulat(0.56, 1.95, B.hitam, 0.3); bulat(0.6, 0.55, B.jelaga, 1.45); for (const z of [-0.45, 0.05, 0.6, 1.16]) gelang(0.565, 0.026, z); gelang(0.59, 0.035, 1.72);
    const pintu = k.lathe([[0.001, 0.13], [0.2, 0.12], [0.38, 0.07], [0.46, 0.0], [0.46, -0.05]].reverse(), B.jelaga, b, [0, 1.58, 1.73], 40); pintu.rotation.x = PI / 2; const pusat = k.cyl(0.07, 0.09, 0.1, B.emas, b, [0, 1.58, 1.87], 16); pusat.rotation.x = PI / 2; for (const a of [0.4, 1.97]) { const q = k.rbox(0.3, 0.035, 0.03, 0.012, B.emas, b, [0, 1.58, 1.92]); q.rotation.z = a; }
    krans(k, 0.42, b, [0, 1.58, 1.82]);
    // cerobong, kubah uap, kubah pasir, lonceng
    k.lathe([[0.24, 0], [0.19, 0.06], [0.16, 0.14], [0.17, 0.42], [0.27, 0.56], [0.29, 0.66], [0.25, 0.7], [0.18, 0.7], [0.17, 0.5]], B.hitam, b, [0, 2.12, 1.32], 32); k.mesh(new T.TorusGeometry(0.283, 0.03, 6, 26), B.emas, b, [0, 2.78, 1.32]).rotation.x = PI / 2;
    k.lathe([[0.3, 0], [0.24, 0.07], [0.22, 0.2], [0.2, 0.33], [0.13, 0.43], [0.001, 0.47]], B.emas, b, [0, 2.08, 0.72], 32); k.lathe([[0.28, 0], [0.23, 0.07], [0.215, 0.16], [0.17, 0.27], [0.001, 0.33]], B.merah, b, [0, 2.08, -0.18], 32); k.mesh(new T.TorusGeometry(0.225, 0.02, 6, 20), B.emas, b, [0, 2.18, -0.18]).rotation.x = PI / 2;
    for (const s of [-1, 1]) batang(k, [s * 0.15, 2.05, 0.28], [s * 0.15, 2.45, 0.28], 0.035, B.emas, b); batang(k, [-0.17, 2.44, 0.28], [0.17, 2.44, 0.28], 0.035, B.emas, b);
    const lonceng = hidup(k.group(b, [0, 2.42, 0.28])); k.lathe([[0.13, -0.24], [0.115, -0.2], [0.085, -0.12], [0.07, -0.04], [0.001, 0]], B.emas, lonceng, null, 20); k.ball(0.035, B.jelaga, lonceng, [0, -0.24, 0], 8);
    k.cyl(0.03, 0.04, 0.22, B.emas, b, [0.2, 2.2, -0.42], 10); k.ball(0.045, B.emas, b, [0.2, 2.33, -0.42], 10);
    for (const s of [-1, 1]) k.tube([[s * 0.54, 1.86, -0.55], [s * 0.62, 1.86, 0.2], [s * 0.64, 1.84, 1.2], [s * 0.6, 1.8, 1.66]], 0.018, B.emas, b, 24);
    // lampu depan
    const lampu = k.group(b, [0, 2.36, 1.72]), lt = k.lathe([[0.08, -0.22], [0.17, -0.12], [0.19, 0.1], [0.225, 0.12], [0.225, 0.17], [0.18, 0.17]], B.emas, lampu, null, 32); lt.rotation.x = PI / 2; k.rbox(0.16, 0.16, 0.2, 0.03, B.jelaga, lampu, [0, -0.2, -0.08]);
    const kaca = k.ball(0.18, new T.MeshStandardMaterial({ color: '#fff0c4', emissive: '#ffd98a', emissiveIntensity: 1.5, roughness: 0.2 }), lampu, [0, 0, 0.1], 20); kaca.scale.z = 0.45;
    // kabin
    const cab = k.group(b, [0, 0, -1.12]); k.rbox(1.5, 0.1, 1.05, 0.03, B.hitam, cab, [0, 0.96, 0]);
    for (const s of [-1, 1]) { k.rbox(0.07, 0.72, 1.0, 0.03, B.merah, cab, [s * 0.71, 1.34, 0]); k.rbox(0.09, 0.05, 1.0, 0.02, B.emas, cab, [s * 0.71, 1.71, 0]); for (const z of [-0.45, 0.45]) k.rbox(0.07, 0.75, 0.1, 0.02, B.merah, cab, [s * 0.71, 2.0, z]); k.rbox(0.02, 0.4, 0.62, 0.01, B.krem, cab, [s * 0.75, 1.36, 0]); k.rbox(0.03, 0.3, 0.52, 0.01, B.merah, cab, [s * 0.755, 1.36, 0]); }
    k.rbox(1.44, 1.42, 0.07, 0.03, B.merah, cab, [0, 1.68, 0.47]); for (const s of [-1, 1]) { const w = k.cyl(0.13, 0.13, 0.02, k.glow('#ffc873', 0.9), cab, [s * 0.47, 2.14, 0.515], 24); w.rotation.x = PI / 2; k.mesh(new T.TorusGeometry(0.135, 0.022, 6, 20), B.emas, cab, [s * 0.47, 2.14, 0.52]); }
    k.rbox(1.36, 1.35, 0.04, 0.01, k.glow('#b8763a', 0.35), cab, [0, 1.68, -0.42]);
    const atap = (r, h) => { const s = new T.Shape(); s.moveTo(-r, 0); s.quadraticCurveTo(-r * 0.72, h, 0, h); s.quadraticCurveTo(r * 0.72, h, r, 0); s.lineTo(r, -0.05); s.lineTo(-r, -0.05); return s; };
    k.cut(atap(0.86, 0.3), 1.2, B.hitam, cab, [0, 2.4, 0], 0.02); k.cut(atap(0.8, 0.36), 1.12, B.salju, cab, [0, 2.44, 0], 0.05);
    // Sinterklas melongok dari jendela kabin
    const san = hidup(k.group(cab, [-0.62, 1.86, 0.02])), kulit = k.phys('#e9a988', { sheen: 0.5, sheenColor: '#ffc9b0', roughness: 0.6 }), wol = k.phys('#efe9de', { sheen: 1, sheenColor: '#ffffff', roughness: 0.95 }), kain = k.phys('#c02530', { sheen: 1, sheenColor: '#ff8f80', roughness: 0.85 });
    k.ball(0.24, kain, san, [0.12, -0.12, 0], 18); k.ball(0.17, kulit, san, [-0.06, 0.17, 0.08], 20); const jg = k.ball(0.17, wol, san, [-0.1, 0.07, 0.12], 18); jg.scale.set(0.95, 0.95, 0.8); k.ball(0.04, '#d9806a', san, [-0.15, 0.17, 0.23], 10); for (const [x, z] of [[-0.205, 0.17], [-0.06, 0.245]]) k.ball(0.021, '#20161a', san, [x, 0.22, z], 8);
    const lp = k.mesh(new T.TorusGeometry(0.155, 0.045, 6, 18), wol, san, [-0.05, 0.27, 0.06]); lp.rotation.x = PI / 2 + 0.1; const tp = k.cone(0.155, 0.32, kain, san, [-0.03, 0.42, 0.02], 20); tp.rotation.x = -0.35; k.ball(0.055, wol, san, [-0.03, 0.55, -0.07], 12);
    const lengan = hidup(k.group(san, [-0.06, -0.06, 0.18])); const ln = k.cyl(0.055, 0.07, 0.36, kain, lengan, [0, 0.18, 0], 14); k.mesh(new T.TorusGeometry(0.06, 0.028, 5, 12), wol, lengan, [0, 0.35, 0]).rotation.x = PI / 2; k.ball(0.065, HIJAU, lengan, [0, 0.42, 0], 12); lebur(k, lengan); lebur(k, san);
    // silinder, balok depan, tameng salju
    for (const s of [-1, 1]) { const c = k.cyl(0.19, 0.19, 0.56, B.merah, b, [s * 0.72, 0.66, 1.42], 28); c.rotation.x = PI / 2; for (const z of [1.13, 1.71]) { const q = k.cyl(0.2, 0.2, 0.05, B.emas, b, [s * 0.72, 0.66, z], 28); q.rotation.x = PI / 2; } k.rbox(0.3, 0.2, 0.4, 0.04, B.hitam, b, [s * 0.68, 0.86, 1.42]); }
    k.rbox(1.62, 0.26, 0.14, 0.04, B.merah, b, [0, 0.72, 1.98]); k.rbox(1.5, 0.05, 0.36, 0.02, B.hitam, b, [0, 0.9, 1.84]);
    for (const s of [-1, 1]) { const q = k.cyl(0.06, 0.08, 0.16, B.jelaga, b, [s * 0.58, 0.72, 2.1], 16); q.rotation.x = PI / 2; const d = k.lathe([[0.001, 0.05], [0.09, 0.035], [0.135, 0], [0.135, -0.03], [0.001, -0.03]].reverse(), B.emas, b, [s * 0.58, 0.72, 2.2], 24); d.rotation.x = PI / 2; const l = k.cyl(0.06, 0.06, 0.13, B.emas, b, [s * 0.62, 0.98, 1.95], 14); k.ball(0.055, k.glow('#ff9a5a', 1.2), b, [s * 0.62, 1.07, 1.95], 12); }
    for (let i = -5; i <= 5; i++) { const u = i / 5; batang(k, [u * 0.7, 0.62, 2.0], [u * 0.74, 0.1, 2.42 - Math.abs(u) * 0.38], 0.055, B.merah, b); } for (const s of [-1, 1]) batang(k, [0, 0.1, 2.43], [s * 0.76, 0.1, 2.03], 0.06, B.emas, b);
    k.rbox(0.42, 0.2, 0.03, 0.012, B.emas, b, [0, 0.72, 2.06]); k.plane(0.38, 0.16, k.canvasTex(152, 64, (c, w, h) => { c.fillStyle = '#7d1119'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffe2a0'; c.font = '700 50px Grandstander, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('2512', w / 2, h / 2 + 4); }), b, [0, 0.72, 2.08]);
    // salju menempel
    for (const [x, y, z, sx, sy, sz] of [[0, 2.13, 0.28, 0.2, 0.05, 0.13], [0, 2.14, -0.44, 0.22, 0.05, 0.1], [-0.68, 1.03, 0.75, 0.09, 0.04, 0.4], [0.68, 1.03, 0.3, 0.09, 0.04, 0.5], [0, 0.94, 1.93, 0.42, 0.05, 0.09], [0, 2.56, 1.66, 0.15, 0.05, 0.15], [0, 2.53, 0.72, 0.13, 0.05, 0.13]]) { const q = k.ball(1, B.salju, b, [x, y, z], 14); q.scale.set(sx, sy, sz); }
    lebur(k, lonceng); lebur(k, b);
    // roda
    const catRoda = new T.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 0.8, clearcoatRoughness: 0.2, roughness: 0.4 }), besar = instans(k, buatRoda(k, RD, 10, true), Array(6).fill([0, 0, 0]), catRoda, g), kecil = instans(k, buatRoda(k, 0.24, 7), Array(4).fill([0, 0, 0]), catRoda, g), O = new T.Object3D(), ZR = [-0.95, -0.02, 0.91];
    const sambung = [-1, 1].map(s => { const q = k.group(g); k.rbox(0.05, 0.1, 2.02, 0.02, B.baja, q); for (const z of [-0.93, 0, 0.93]) { const c = k.cyl(0.085, 0.085, 0.07, B.emas, q, [0, 0, z], 16); c.rotation.z = PI / 2; } lebur(k, q); return { q, s }; });
    const dorong = [-1, 1].map(s => { const q = k.group(g); k.rbox(0.045, 0.075, 1.0, 0.02, B.baja, q, [0, 0, 0.5]); lebur(k, q); const p = k.group(g); const c = k.cyl(0.032, 0.032, 0.5, B.baja, p, [0, 0, 0.25], 10); c.rotation.x = PI / 2; k.rbox(0.1, 0.16, 0.16, 0.03, B.emas, p); lebur(k, p); return { q, p, s }; });
    const putar = d => {
      const a = d / RD; let n = 0; for (const s of [-1, 1]) for (const z of ZR) { O.position.set(s * 0.6, RD, z); O.rotation.set(a + (s > 0 ? PI / 2 : 0), s < 0 ? PI : 0, 0, 'XYZ'); if (s < 0) { O.rotation.set(0, 0, 0); O.quaternion.setFromAxisAngle(new T.Vector3(1, 0, 0), a).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), PI)); } O.updateMatrix(); besar.setMatrixAt(n++, O.matrix); } besar.instanceMatrix.needsUpdate = true;
      n = 0; for (const s of [-1, 1]) for (const z of [1.52, -1.55]) { O.position.set(s * 0.55, 0.24, z); O.rotation.set(d / 0.24, 0, 0); O.updateMatrix(); if (s < 0) { O.quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), PI)); O.updateMatrix(); } kecil.setMatrixAt(n++, O.matrix); } kecil.instanceMatrix.needsUpdate = true;
      const r = RD * 0.55; for (const { q, s } of sambung) { const f = a + (s > 0 ? PI / 2 : 0); q.position.set(s * 0.76, RD - Math.sin(f) * r, ZR[1] + Math.cos(f) * r); }
      for (const { q, p, s } of dorong) { const f = a + (s > 0 ? PI / 2 : 0), y = RD - Math.sin(f) * r, z = ZR[1] + Math.cos(f) * r, dy = 0.6 - y, L = 0.98, dz = Math.sqrt(L * L - dy * dy); q.position.set(s * 0.83, y, z); q.rotation.x = -Math.atan2(dy, dz); p.position.set(s * 0.8, 0.6, z + dz); }
    };
    putar(0); return { g, putar, lonceng, san, lengan, kaca };
  };

  const jendelaTex = (k, seed) => k.canvasTex(1024, 256, (c, w, h) => {                                             // empat jendela hangat dengan siluet penumpang
    for (let i = 0; i < 4; i++) {
      const x = i * 256; const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ffe3a2'); g.addColorStop(1, '#f0a24c'); c.fillStyle = g; c.fillRect(x, 0, 256, h); c.fillStyle = '#7d3b22'; const X = x + 128, n = (i + seed) % 4; c.beginPath();
      if (n === 0) { c.arc(X, 150, 52, 0, 7); c.arc(X - 42, 104, 20, 0, 7); c.arc(X + 42, 104, 20, 0, 7); c.fill(); c.beginPath(); c.ellipse(X, 262, 84, 74, 0, 0, 7); c.fill(); }
      else if (n === 1) { c.arc(X, 160, 44, 0, 7); c.fill(); c.beginPath(); c.moveTo(X - 50, 134); c.quadraticCurveTo(X, 40, X + 66, 60); c.lineTo(X + 48, 138); c.fill(); c.beginPath(); c.arc(X + 70, 66, 14, 0, 7); c.fill(); c.beginPath(); c.ellipse(X, 262, 78, 66, 0, 0, 7); c.fill(); }
      else if (n === 2) { c.fillRect(X - 62, 168, 124, 90); c.fillRect(X - 70, 156, 140, 26); c.beginPath(); c.ellipse(X - 26, 140, 28, 16, 0.5, 0, 7); c.ellipse(X + 26, 140, 28, 16, -0.5, 0, 7); c.fill(); }
      else { c.arc(X, 166, 46, 0, 7); c.fill(); c.beginPath(); c.arc(X, 108, 24, 0, 7); c.fill(); c.beginPath(); c.ellipse(X, 262, 80, 64, 0, 0, 7); c.fill(); }
      c.fillStyle = 'rgba(178,38,44,.85)'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(X + s * 128, 0); c.lineTo(X + s * 40, 0); c.quadraticCurveTo(X + s * 60, 110, X + s * 128, 170); c.fill(); }
    }
  });
  const atapGerbong = (T, r, h) => { const s = new T.Shape(); s.moveTo(-r, 0); s.bezierCurveTo(-r, h * 0.75, -r * 0.5, h, 0, h); s.bezierCurveTo(r * 0.5, h, r, h * 0.75, r, 0); s.closePath(); return s; };
  const buatGerbong = (k, parent, warna, seed) => {
    const T = k.THREE, B = bahan(k), g = k.group(parent), W = B[warna], L = 2.7;
    k.rbox(1.0, 0.16, L, 0.04, B.jelaga, g, [0, 0.6, 0]); k.rbox(1.42, 0.62, L, 0.08, W, g, [0, 1.0, 0]); k.rbox(1.38, 0.72, L - 0.04, 0.06, B.krem, g, [0, 1.6, 0]); k.rbox(1.46, 0.06, L + 0.02, 0.025, B.emas, g, [0, 1.3, 0]); k.rbox(1.46, 0.05, L + 0.02, 0.02, B.emas, g, [0, 0.76, 0]);
    k.cut(atapGerbong(T, 0.8, 0.36), L + 0.1, W, g, [0, 1.94, 0], 0.03); k.cut(atapGerbong(T, 0.73, 0.4), L, B.salju, g, [0, 1.99, 0], 0.05);
    const tex = jendelaTex(k, seed); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const z = (i - 1.5) * 0.62, G = new T.PlaneGeometry(0.44, 0.44), uv = G.attributes.uv; for (let j = 0; j < 4; j++) uv.setX(j, (i + uv.getX(j)) / 4); const m = new T.Mesh(G, new T.MeshBasicMaterial({ map: tex, toneMapped: false, color: '#f4e6d2' })); m.position.set(s * 0.698, 1.61, z); m.rotation.y = (s * PI) / 2; g.add(m); m.userData.kaca = 1; for (const q of [-1, 1]) { k.box(0.03, 0.5, 0.035, B.emas, g, [s * 0.705, 1.61, z + q * 0.235]); k.box(0.03, 0.035, 0.5, B.emas, g, [s * 0.705, 1.61 + q * 0.235, z]); } }
    // satukan kaca agar hemat
    const kc = g.children.filter(c => c.userData.kaca), P = [], U = []; for (const m of kc) { m.updateMatrix(); const q = m.geometry.toNonIndexed().applyMatrix4(m.matrix); P.push(...q.attributes.position.array); U.push(...q.attributes.uv.array); m.removeFromParent(); } const G = new T.BufferGeometry(); G.setAttribute('position', new T.Float32BufferAttribute(P, 3)); G.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.add(new T.Mesh(G, kc[0].material));
    for (const z of [-L / 2, L / 2]) { k.rbox(0.6, 1.1, 0.03, 0.01, B.emas, g, [0, 1.35, z]); k.rbox(0.52, 1.02, 0.05, 0.01, W, g, [0, 1.35, z]); }
    k.box(0.1, 0.08, 0.5, B.jelaga, g, [0, 0.55, L / 2 + 0.2]); for (const z of [-0.85, 0.85]) k.rbox(0.9, 0.12, 0.7, 0.03, B.jelaga, g, [0, 0.36, z]);
    lebur(k, g); return g;
  };
  const buatTender = (k, parent) => {
    const B = bahan(k), g = k.group(parent), r = k.rng(5); k.rbox(1.0, 0.16, 1.5, 0.04, B.merah, g, [0, 0.6, 0]); k.rbox(1.42, 0.85, 1.5, 0.08, B.hitam, g, [0, 1.1, 0]); k.rbox(1.47, 0.06, 1.54, 0.025, B.emas, g, [0, 1.52, 0]); for (const s of [-1, 1]) { k.rbox(0.02, 0.5, 1.1, 0.01, B.emas, g, [s * 0.705, 1.1, 0]); k.rbox(0.03, 0.42, 1.02, 0.01, B.merah, g, [s * 0.707, 1.1, 0]); }
    for (let i = 0; i < 26; i++) { const q = k.mesh(new k.THREE.DodecahedronGeometry(0.13 + r() * 0.07), k.mat('#22242b', { roughness: 0.4 }), g, [(r() - 0.5) * 1.1, 1.55 + r() * 0.14, (r() - 0.5) * 1.2]); q.rotation.set(r() * 6, r() * 6, 0); }
    kado(k, g, [0.2, 1.62, 0.1], 0.5, B.krem, B.merah, 0.4); kado(k, g, [-0.35, 1.62, -0.3], 0.38, B.hijau, B.emas, -0.3); k.rbox(0.9, 0.12, 0.9, 0.03, B.jelaga, g, [0, 0.36, 0]); lebur(k, g); return g;
  };
  const kado = (k, parent, pos, s, a, b, ry = 0) => { const g = k.group(parent, pos); g.rotation.y = ry; k.rbox(s, s * 0.8, s, 0.03, a, g, [0, s * 0.4, 0]); k.rbox(s * 0.2, s * 0.83, s * 1.03, 0.01, b, g, [0, s * 0.4, 0]); k.rbox(s * 1.03, s * 0.83, s * 0.2, 0.01, b, g, [0, s * 0.4, 0]); for (const q of [-1, 1]) { const t = k.mesh(new k.THREE.TorusGeometry(s * 0.16, s * 0.045, 5, 12), b, g, [q * s * 0.16, s * 0.92, 0]); t.rotation.z = q * 0.5; t.scale.y = 0.7; } return g; };

  /* rangkaian lengkap; atur(s) menempatkan semuanya pada jarak s */
  const buatRangkaian = k => {
    const T = k.THREE, loko = buatLoko(k, k.scene), ikut = [[buatTender(k, k.scene), 2.75, 0.45], [buatGerbong(k, k.scene, 'merah', 0), 5.1, 0.85], [buatGerbong(k, k.scene, 'hijau', 1), 8.15, 0.85], [buatGerbong(k, k.scene, 'merah', 2), 11.2, 0.85]], O = new T.Object3D();
    const roda = instans(k, buatRoda(k, 0.27, 7), Array(16).fill([0, 0, 0]), new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.4 })), setengah = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), PI), Y = new T.Vector3(0, 1, 0), X = new T.Vector3(1, 0, 0);
    const pasang = (g, s) => { const [x, z, a] = rel(s); g.position.set(x, 0.2, z); g.rotation.y = a; return a; };
    return { loko, atur(s) {
      pasang(loko.g, s); loko.putar(s); let n = 0; for (const [g, d, j] of ikut) { pasang(g, s - d); g.updateMatrixWorld(); for (const z of [-j, j]) for (const q of [-1, 1]) { O.position.set(q * 0.56, 0.27, z); O.quaternion.setFromAxisAngle(X, s / 0.27); if (q < 0) O.quaternion.multiply(setengah); O.scale.setScalar(1); O.updateMatrix(); O.matrix.premultiply(g.matrixWorld); roda.setMatrixAt(n++, O.matrix); } } roda.instanceMatrix.needsUpdate = true;
    } };
  };

  /* ---------- dunia: langit, bukit, jembatan, cemara, rel ---------- */
  const buatDunia = k => {
    const T = k.THREE, B = bahan(k); k.sky('#0a1534', '#24406f', '#8d6f8f', '#e0936c'); k.scene.fog = new T.Fog('#5b6690', 20, 58);
    k.light({ key: '#c9dcff', power: 1.9, from: [-6, 10, 8], sky: '#9fb8ea', ground: '#6a5a72', fill: 0.85, size: 10, env: 0.6, map: 2048 });
    const kanan = new T.DirectionalLight('#ffae74', 1.1); kanan.position.set(9, 4, -7); k.scene.add(kanan);                          // cahaya tepi hangat dari ufuk
    const bs = bintik(k, 256, 1800, 1, 6); bs.repeat.set(16, 16); const tanahG = new T.PlaneGeometry(90, 70, 44, 34); tanahG.rotateX(-PI / 2); const p = tanahG.attributes.position;
    const jarakRel = (x, z) => { let d = 99; for (let s = -34; s < 14; s += 0.7) { const [a, b] = rel(s); d = Math.min(d, Math.hypot(x - a, z - b)); } return d; };
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 8; p.setZ(i, z); const datar = Math.min(1, Math.max(0, (Math.min(jarakRel(x, z), Math.hypot(Math.max(0, Math.abs(x - 5.5) - 4), z + 2.5)) - 1.4) / 2.5)); p.setY(i, -0.04 + datar * (0.28 + 0.3 * Math.sin(x * 0.7 + 1) * Math.cos(z * 0.6) + Math.max(0, -z - 7) * 0.05 + Math.max(0, Math.abs(x) - 9) * 0.1)); } tanahG.computeVertexNormals();
    const tanah = k.mesh(tanahG, new T.MeshPhysicalMaterial({ color: '#b7c6e2', roughness: 0.95, bumpMap: bs, bumpScale: 2.2, sheen: 0.5, sheenColor: '#bcd2ff' })); tanah.castShadow = false;
    const seng = new T.Shape(); // pegunungan jauh berlapis
    for (const [z, y, w, seed, h] of [[-46, 1, '#46568c', 3, 13], [-38, -0.5, '#5a6a9e', 8, 9]]) { const r = k.rng(seed), pts = [[-60, -3]]; for (let i = 0; i <= 26; i++) pts.push([-60 + i * 4.6, y + (i % 2 ? h * (0.55 + r() * 0.45) : h * (0.15 + r() * 0.2))]); pts.push([60, -3]); const m = new T.Mesh(new T.ShapeGeometry(new T.Shape(pts.map(q => new T.Vector2(...q)))), new T.MeshBasicMaterial({ color: w, fog: false })); m.position.z = z; k.scene.add(m);
      const sg = new T.BufferGeometry(), sp = []; for (let i = 2; i < pts.length - 2; i++) if (pts[i][1] > pts[i - 1][1] && pts[i][1] > pts[i + 1][1]) { const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]], L = (u, v, q) => [u[0] + (v[0] - u[0]) * q, u[1] + (v[1] - u[1]) * q, 0.05], kiri = L(b, a, 0.42), kn = L(b, c, 0.5), t1 = [b[0] - 0.6, kiri[1] + 0.7, 0.05], t2 = [b[0] + 0.7, kn[1] - 0.6, 0.05], pc = [b[0], b[1], 0.05]; sp.push(...pc, ...kiri, ...t1, ...pc, ...t1, ...t2, ...pc, ...t2, ...kn); } sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); const sn = new T.Mesh(sg, new T.MeshBasicMaterial({ color: '#a9b7de', fog: false, side: T.DoubleSide })); sn.position.z = z; k.scene.add(sn); }
    const bulan = k.group(k.scene, [-15.5, 11.6, -44]); const bl = new T.Mesh(new T.CircleGeometry(1.9, 40), new T.MeshBasicMaterial({ color: '#fff3d6', fog: false, toneMapped: false })); bulan.add(bl); k.halo('#cfdcff', 13, bulan, [0, 0, -2], 0.4).material.fog = false;
    const rb = k.rng(77), st = [], sg = new T.BufferGeometry(); for (let i = 0; i < 160; i++) { const a = -1.5 + rb() * 3, e = 0.16 + rb() * 0.75; st.push(Math.sin(a) * 60 * Math.cos(e), 60 * Math.sin(e), -Math.cos(a) * 60 * Math.cos(e)); } sg.setAttribute('position', new T.Float32BufferAttribute(st, 3)); const bin = new T.Points(sg, new T.PointsMaterial({ color: '#f4f2ff', size: 2.2, sizeAttenuation: false, fog: false, toneMapped: false, transparent: true, opacity: 0.85 })); k.scene.add(bin);

    // jembatan lengkung di belakang kiri
    const jb = k.group(k.scene, [-9, 0, -17]); jb.rotation.y = 0.1; const batu = k.canvasTex(512, 512, (c, w, h) => { const r = k.rng(4); c.fillStyle = '#6f6a7c'; c.fillRect(0, 0, w, h); for (let y = 0; y < 12; y++) for (let x = -1; x < 7; x++) { c.fillStyle = ['#a39bab', '#958da0', '#b0a7b2', '#8a8398'][Math.floor(r() * 4)]; c.beginPath(); c.roundRect(x * 85 + (y % 2) * 42 + 3, y * 42.7 + 3, 79, 37, 7); c.fill(); } }); batu.wrapS = batu.wrapT = T.RepeatWrapping; batu.repeat.set(0.35, 0.35);
    const js = new T.Shape(); js.moveTo(-17, -1); js.lineTo(-17, 4.6); js.lineTo(17, 4.6); js.lineTo(17, -1); js.closePath(); for (let i = -5; i <= 5; i++) { const h = new T.Path(), x = i * 3; h.moveTo(x - 1.1, -0.9); h.lineTo(x - 1.1, 2.4); h.absarc(x, 2.4, 1.1, PI, 0, true); h.lineTo(x + 1.1, -0.9); h.closePath(); js.holes.push(h); }
    k.cut(js, 1.7, new T.MeshStandardMaterial({ map: batu, roughness: 0.95 }), jb); k.rbox(34, 0.22, 2.0, 0.08, '#8a8398', jb, [0, 4.62, 0]); for (const z of [-0.85, 0.85]) k.rbox(34, 0.4, 0.16, 0.06, B.salju, jb, [0, 4.95, z]); lebur(k, jb);
    const kecil = k.group(jb, [0, 4.75, 0]), kc = k.group(kecil); for (let i = 0; i < 5; i++) { k.rbox(1.7, 0.85, 0.8, 0.12, i ? (i % 2 ? MERAH : HIJAU) : HITAM, kc, [-i * 1.9, 0.75, 0]); k.rbox(1.6, 0.14, 0.85, 0.06, SALJU, kc, [-i * 1.9, 1.22, 0]); for (let j = 0; j < 3; j++) k.box(0.3, 0.3, 0.84, k.glow('#ffc56b', 1.1), kc, [-i * 1.9 + (j - 1) * 0.48, 0.85, 0]); } k.cyl(0.12, 0.1, 0.5, HITAM, kc, [0.6, 1.4, 0], 10); lebur(k, kc);

    // rel dan bantalan
    const jalur = d => new T.CatmullRomCurve3(Array.from({ length: 60 }, (_, i) => { const [x, z, a] = rel(-36 + i * 0.88); return new T.Vector3(x + Math.cos(a) * d, 0.155, z - Math.sin(a) * d); }));
    const relG = k.group(); for (const d of [-0.55, 0.55]) k.mesh(new T.TubeGeometry(jalur(d), 90, 0.05, 5), B.baja, relG); lebur(k, relG);
    const bt = []; for (let s = -34; s < 14; s += 0.5) { const [x, z, a] = rel(s); bt.push([x, 0.06, z, 1, a]); } instans(k, g => { k.box(1.7, 0.12, 0.22, '#6b4630', g); k.box(1.5, 0.02, 0.17, '#c9d6ec', g, [0, 0.062, 0]).scale.x = 0.98; }, bt);
    // cemara
    const r = k.rng(19), ph = []; for (let i = 0; i < 400 && ph.length < 16; i++) { const x = -20 + r() * 40, z = -15 + r() * 14, s = 1 + r() * 1.1; if (jarakRel(x, z) < 1.9 || (x > 1.6 && x < 10 && z > -5.8) || Math.abs(x) < 3.4 && z > -9 || ph.some(q => Math.hypot(q[0] - x, q[2] - z) < 1.1)) continue; ph.push([x, 0.1 + Math.max(0, -z - 7) * 0.05, z, s, r() * 6]); } ph.push([-5.6, 0.1, 1.2, 1.15, 1], [-7.3, 0.1, 2.2, 1.5, 2], [-4.9, 0.05, 2.7, 0.7, 3], [6.9, 0.1, 2.6, 1.0, 4], [-9.5, 0.3, -0.2, 1.9, 5]);
    ph.forEach(q => (q[1] -= 0.05)); instans(k, g => cemara('#2c6a58', '#d5e2f5', 5, 11)(g, k), ph.slice(-5)); instans(k, g => cemara('#2c6a58', '#d5e2f5', 4, 8)(g, k), ph.slice(0, -5));
    return { bulan, kecil, jb, tik(t) { kecil.position.x = -16 + ((t * 1.6) % 44); kecil.visible = kecil.position.x < 25; kecil.children[0].visible = kecil.position.x > -8 && kecil.position.x < 16.5; } };
  };

  const muka = (k, r) => k.canvasTex(256, 256, c => { c.translate(128, 128); c.fillStyle = '#fff6e0'; c.beginPath(); c.arc(0, 0, 128, 0, 7); c.fill(); c.fillStyle = '#3a2320'; for (let i = 0; i < 12; i++) { c.save(); c.rotate((i * PI) / 6); c.fillRect(i % 3 ? -4 : -7, -114, i % 3 ? 8 : 14, i % 3 ? 18 : 30); c.restore(); } });
  const buatJam = (k, r, parent, pos) => {                                                                       // jam bulat berbingkai kuningan
    const g = hidup(k.group(parent, pos)), T = k.THREE, B = bahan(k); const c = k.cyl(r * 1.12, r * 1.12, 0.2, B.hitam, g, [0, 0, -0.02], 40); c.rotation.x = PI / 2; k.mesh(new T.TorusGeometry(r * 1.06, r * 0.1, 8, 32), B.emas, g, [0, 0, 0.08]); lebur(k, g);
    const m = new T.Mesh(new T.CircleGeometry(r, 40), new T.MeshBasicMaterial({ map: muka(k), toneMapped: false, color: '#fbeed2' })); m.position.z = 0.1; g.add(m);
    const jarum = [[0.55, 0.11], [0.82, 0.07]].map(([p, l], i) => { const q = k.group(g, [0, 0, 0.12 + i * 0.015]); k.box(r * l, r * p, 0.012, '#2a1a1c', q, [0, r * p * 0.42, 0]); return q; }); return { g, jarum };
  };
  const lampuTiang = (k, parent, x, z, h = 2.6) => { const B = bahan(k), g = k.group(parent, [x, 0, z]); k.lathe([[0.17, 0], [0.16, 0.12], [0.08, 0.2], [0.05, 0.34], [0.045, h - 0.1], [0.09, h - 0.05], [0.13, h]], B.hijau, g, null, 18); k.mesh(new k.THREE.TorusGeometry(0.06, 0.02, 5, 12), B.emas, g, [0, h * 0.55, 0]).rotation.x = PI / 2; k.ball(0.2, k.glow('#ffd48a', 1.3), g, [0, h + 0.18, 0], 20); k.lathe([[0.23, 0], [0.2, 0.06], [0.05, 0.16], [0.001, 0.24]], B.hijau, g, [0, h + 0.3, 0], 20); k.lathe([[0.22, 0.05], [0.16, 0.13], [0.001, 0.23]], B.salju, g, [0, h + 0.32, 0], 16); k.halo('#ffc070', 2.4, parent, [x, h + 0.18, z + 0.1], 0.42); };
  const koper = (k, parent, pos, w, h, d, warna, ry = 0) => { const B = bahan(k), g = k.group(parent, pos), m = k.phys(warna, { clearcoat: 0.4, clearcoatRoughness: 0.4, roughness: 0.55 }); g.rotation.y = ry; k.rbox(w, h, d, 0.06, m, g, [0, h / 2, 0]); for (const s of [-1, 1]) { k.rbox(0.06, h + 0.03, d + 0.03, 0.015, '#4a2a1c', g, [s * w * 0.28, h / 2, 0]); k.rbox(0.08, 0.06, 0.02, 0.01, B.emas, g, [s * w * 0.28, h * 0.62, d / 2 + 0.02]); for (const q of [-1, 1]) k.ball(0.05, B.emas, g, [(s * w) / 2 - s * 0.03, h / 2 + q * (h / 2 - 0.03), d / 2 - 0.03], 8); } const t = k.mesh(new k.THREE.TorusGeometry(0.1, 0.022, 8, 16, PI), '#4a2a1c', g, [0, h, 0]); return g; };

  /* kepala stasiun penguin dengan topi merah dan lentera */
  const buatPenguin = (k, parent, pos) => {
    const T = k.THREE, B = bahan(k), g = hidup(k.group(parent, pos)), b = k.group(g), bulu = k.phys('#262c3d', { sheen: 1, sheenColor: '#7f93c9', roughness: 0.8 }), putih = k.phys('#f0ebe0', { sheen: 1, sheenColor: '#ffffff', roughness: 0.9 }), oranye = k.phys('#ef9a35', { clearcoat: 0.6, roughness: 0.4 });
    k.lathe([[0.001, 0], [0.26, 0.03], [0.36, 0.2], [0.37, 0.42], [0.29, 0.68], [0.25, 0.82], [0.26, 0.98], [0.2, 1.14], [0.08, 1.22], [0.001, 1.23]], bulu, b, [0, 0.05, 0], 32); const pr = k.ball(0.33, putih, b, [0, 0.43, 0.145], 24); pr.scale.set(0.92, 1.12, 0.86); for (const s of [-1, 1]) { const w = k.ball(0.125, putih, b, [s * 0.085, 1.07, 0.175], 16); w.scale.set(0.95, 1.15, 0.8); k.ball(0.042, '#14141c', b, [s * 0.075, 1.05, 0.268], 10); k.ball(0.014, k.glow('#ffffff', 0.8), b, [s * 0.075 + 0.015, 1.07, 0.303], 6); const kk = k.ball(0.13, oranye, b, [s * 0.15, 0.05, 0.16], 14); kk.scale.set(0.9, 0.4, 1.4); }
    const pr2 = k.cone(0.07, 0.18, oranye, b, [0, 0.97, 0.33], 14); pr2.rotation.x = PI / 2; pr2.scale.y = 1; const sy = k.mesh(new T.TorusGeometry(0.25, 0.07, 6, 22), B.merah, b, [0, 0.82, 0.02]); sy.rotation.x = PI / 2 + 0.08; const ek = k.rbox(0.13, 0.36, 0.05, 0.02, B.merah, b, [0.13, 0.62, 0.32]); ek.rotation.set(-0.12, 0.2, 0.12);
    k.cyl(0.24, 0.21, 0.15, B.merah, b, [0, 1.33, 0], 24); k.cyl(0.215, 0.215, 0.05, B.emas, b, [0, 1.27, 0], 24); const pet = k.cyl(0.19, 0.19, 0.025, B.hitam, b, [0, 1.25, 0.12], 20); pet.rotation.x = 0.12; k.ball(0.035, B.emas, b, [0, 1.34, 0.23], 10); lebur(k, b);
    const sayap = [-1, 1].map(s => { const q = k.group(g, [s * 0.31, 0.72, 0.02]); const m = k.ball(0.1, bulu, q, [s * 0.05, -0.22, 0], 16); m.scale.set(0.5, 2.6, 1.1); if (s > 0) { k.cyl(0.075, 0.085, 0.15, k.glow('#ffd07a', 1.4), q, [0.07, -0.62, 0.08], 14); k.cyl(0.1, 0.1, 0.03, B.emas, q, [0.07, -0.7, 0.08], 14); k.cone(0.1, 0.08, B.emas, q, [0.07, -0.5, 0.08], 14); } lebur(k, q); return q; }); return { g, sayap };
  };

  /* stasiun di peron kanan */
  const buatStasiun = k => {
    const T = k.THREE, B = bahan(k), g = k.group(), kayu = k.mat('#7b4a30', { roughness: 0.7 }), papan = k.canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#6e4a37'; c.fillRect(0, 0, w, h); for (let i = 0; i < 8; i++) { c.fillStyle = ['#9c6d4e', '#a87858', '#90634a'][i % 3]; c.fillRect(0, i * 64 + 2, w, 60); } });
    k.rbox(8.4, 0.42, 5.9, 0.08, k.mat('#8b5a4a'), g, [6.4, 0.2, -2.6]); k.rbox(8.5, 0.1, 6.0, 0.04, B.salju, g, [6.4, 0.45, -2.6]); k.box(0.1, 0.02, 5.8, '#e5c04f', g, [2.4, 0.505, -2.6]);
    const Y = 0.5, st = k.group(g, [6.3, Y, -3.6]), krem = k.mat('#efd9b2', { roughness: 0.8 });
    k.rbox(4.2, 2.6, 2.4, 0.05, krem, st, [0, 1.3, 0]); k.rbox(4.28, 0.7, 2.48, 0.04, B.hijau, st, [0, 0.35, 0]); for (const x of [-2.08, -0.72, 0.72, 2.08]) k.rbox(0.14, 2.6, 0.1, 0.03, kayu, st, [x, 1.3, 1.22]); k.rbox(4.3, 0.14, 0.1, 0.03, kayu, st, [0, 2.5, 1.22]);
    k.cut([[-2.1, 0], [2.1, 0], [0, 1.75]], 2.3, krem, st, [0, 2.6, 0]); const mr = Math.atan2(1.75, 2.1); for (const s of [-1, 1]) { const a = k.rbox(3.05, 0.14, 3.0, 0.05, B.merah, st, [s * 1.15, 3.42, 0.1]); a.rotation.z = -s * mr; const b = k.rbox(3.0, 0.2, 2.9, 0.09, B.salju, st, [s * 1.2, 3.56, 0.08]); b.rotation.z = -s * mr; }
    for (let i = 0; i < 13; i++) { const x = -2.35 + i * 0.39; k.cone(0.045, 0.2 + (i % 3) * 0.1, k.phys('#cfe4fb', { clearcoat: 1, roughness: 0.15 }), st, [x, 4.28 - Math.abs(x) * 0.833 - 0.05, 1.58], 7).rotation.x = PI; }
    for (const x of [-1.4, 1.4]) { k.rbox(1.0, 1.05, 0.08, 0.03, kayu, st, [x, 1.5, 1.24]); k.box(0.84, 0.9, 0.04, k.glow('#ffc672', 0.95), st, [x, 1.5, 1.28]); k.box(0.05, 0.9, 0.05, kayu, st, [x, 1.5, 1.3]); k.box(0.84, 0.05, 0.05, kayu, st, [x, 1.55, 1.3]); k.rbox(1.15, 0.1, 0.26, 0.04, B.salju, st, [x, 0.97, 1.36]); }
    k.rbox(1.0, 1.95, 0.08, 0.03, kayu, st, [0, 0.98, 1.24]); k.rbox(0.82, 1.8, 0.06, 0.02, B.merah, st, [0, 0.92, 1.29]); k.box(0.56, 0.7, 0.04, k.glow('#ffc672', 0.8), st, [0, 1.3, 1.31]); krans(k, 0.22, st, [0, 1.3, 1.36]); k.rbox(0.42, 1.0, 0.42, 0.04, k.mat('#8d4a3b'), st, [1.35, 3.9, -0.5]); k.rbox(0.52, 0.16, 0.52, 0.06, B.salju, st, [1.35, 4.42, -0.5]);
    // atap peron
    for (const x of [2.95, 4.9, 7.7]) k.lathe([[0.1, 0], [0.09, 0.2], [0.05, 0.3], [0.05, 2.3], [0.1, 2.45]], B.hijau, g, [x, Y, -1.55], 14); const tp = k.rbox(5.2, 0.1, 1.6, 0.04, B.hijau, g, [5.35, 3.02, -1.85]); tp.rotation.x = 0.1; const ts = k.rbox(5.25, 0.17, 1.6, 0.08, B.salju, g, [5.35, 3.14, -1.86]); ts.rotation.x = 0.1; for (let i = 0; i < 22; i++) { const q = k.cyl(0.11, 0.11, 0.03, i % 2 ? B.krem : B.merah, g, [2.9 + i * 0.234, 2.9, -1.07], 12); q.rotation.x = PI / 2; }
    lampuTiang(k, g, 4.15, 0.02, 2.75); k.scene.updateMatrixWorld();
    koper(k, g, [3.55, Y, -0.35], 0.85, 0.5, 0.45, '#8a4a2b', 0.2); koper(k, g, [3.58, Y + 0.5, -0.35], 0.62, 0.36, 0.38, '#2f6a63', -0.15); kado(k, g, [5.0, Y, 0.0], 0.6, B.merah, B.emas, 0.5); kado(k, g, [5.65, Y, -0.3], 0.45, B.krem, B.hijau, -0.2); k.rbox(1.6, 0.08, 0.45, 0.03, kayu, g, [7.6, Y + 0.45, -0.6]); k.rbox(1.6, 0.4, 0.07, 0.03, kayu, g, [7.6, Y + 0.8, -0.82]); for (const s of [-1, 1]) k.rbox(0.07, 0.45, 0.4, 0.02, B.hitam, g, [7.6 + s * 0.65, Y + 0.22, -0.6]);
    const jam = buatJam(k, 0.42, st, [0, 3.18, 1.22]); lebur(k, g); return { g, jam };
  };

  /* gumpalan uap: bola kapas; tiap gumpal lahir dari cerobong pada waktu tertentu */
  const buatUap = (k, n, warna = '#e6ebf6') => {
    const T = k.THREE, mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, emissive: warna, emissiveIntensity: 0.16 });
    const q = instans(k, g => { for (const [x, y, z, r] of [[0, 0, 0, 0.6], [0.45, 0.1, 0.1, 0.42], [-0.42, 0.12, -0.1, 0.45], [0.05, 0.42, 0.05, 0.42], [-0.1, -0.05, 0.42, 0.4]]) k.ball(r, warna, g, [x, y, z], 8); }, Array(n).fill([0, 0, 0, 0.0001]), mat), O = new T.Object3D(); q.castShadow = false;
    return (i, x, y, z, s, a) => { O.position.set(x, y, z); O.scale.setScalar(Math.max(0.0001, s)); O.rotation.set(a, a * 1.3, a * 0.7); O.updateMatrix(); q.setMatrixAt(i, O.matrix); q.instanceMatrix.needsUpdate = true; };
  };

  const jalan = (k, t) => { const p = k.clamp((t - 0.6) / 5.6); return -19 * (1 - p) ** 2.1; };                       // posisi kereta: cepat lalu mengerem halus

  Kartu.register({
    id: 'lokomotif', name: 'Kereta Api Kutub', opening: 'Papan jadwal berkedip, kereta uap datang', tune: 'jingle', bg: '#14223f', img: 'img/lokomotif.jpg',
    defaults: { to: 'Untuk Mas Bagas di rantau', message: 'Tiket pulangmu selalu berlaku. Kami tunggu di stasiun, bawa rindu saja, oleh-oleh tidak wajib.', from: 'Dari Ibu, Bapak, dan Adik' },

    cover(c, w, h) {
      const g = c.createLinearGradient(0, 0, 0, 250); g.addColorStop(0, 'rgba(8,16,42,.78)'); g.addColorStop(1, 'rgba(8,16,42,0)'); c.fillStyle = g; c.fillRect(0, 0, w, 250);
      c.textAlign = 'center'; c.shadowColor = 'rgba(4,8,24,.75)'; c.shadowBlur = 14; c.shadowOffsetY = 4; c.fillStyle = '#ffe9bd'; c.font = '62px "Yeseva One", Georgia, serif'; c.fillText('Stasiun', w / 2, 88); c.font = '104px "Yeseva One", Georgia, serif'; c.fillText('Natal', w / 2, 180);
      c.shadowColor = 'transparent'; c.strokeStyle = 'rgba(240,198,110,.9)'; c.lineWidth = 3; c.beginPath(); c.roundRect(14, 14, w - 28, h - 28, 14); c.stroke();
    },

    poster(k) {
      pakaiKotakHemat(k, 26, 14);       const dunia = buatDunia(k), r = buatRangkaian(k); r.atur(0); dunia.tik(8); dunia.jb.position.y = -1.9; r.loko.lengan.rotation.set(0.3, 0, 0.9); buatStasiun(k);
      const uap = buatUap(k, 12), [x, z] = rel(1.32); [[0, 0.1, 0.17], [-0.3, 0.3, 0.24], [-0.75, 0.42, 0.32], [-1.35, 0.46, 0.38], [-2.0, 0.44, 0.42], [-2.7, 0.4, 0.46]].forEach(([a, b, s], i) => uap(i, x + a, 3.02 + b, z - 0.15 - i * 0.16, s, i * 1.7)); [[-0.75, 0.25, 0.9, 0.2], [-1.15, 0.3, 1.0, 0.28], [-1.65, 0.3, 0.95, 0.24]].forEach(([a, b, c, s], i) => uap(6 + i, x + a, b, z + c, s, i * 2)); 
      k.halo('#ffd08a', 2.8, r.loko.g, [0, 2.36, 2.0], 0.4); k.bulb('#ffc27a', 3.5, 6, k.scene, [1.6, 1.7, 4.2]); k.bulb('#ffb870', 2.5, 7, k.scene, [4.15, 3.2, 0.8]);
      k.snow(260, [14, 9, 14], [0, 4, 2], { dot: 0.075, seed: 5 });
      return { shots: [{ t: 0, look: [0.35, 2.35, 0.6], dir: [0.02, 0.1, 1], fit: [4.9, 6.9] }], update() {} };
    },

    build(k) {
      pakaiKotakHemat(k, 26, 14);
      const T = k.THREE, { seg, E, lerp } = k, B = bahan(k), dunia = buatDunia(k), kereta = buatRangkaian(k), stasiun = buatStasiun(k), loko = kereta.loko;
      const penguin = buatPenguin(k, k.scene, [2.66, 0.5, -0.12]); penguin.g.scale.setScalar(1.08);

      /* ---------- gawang papan nama ---------- */
      const GZ = -1.75, gw = k.group(k.scene, [0, 0, GZ]), PW = 5.35, PH = 4.45, PY = 5.45;
      for (const s of [-1, 1]) { const x = s * 3.05; for (const d of [-0.17, 0.17]) k.rbox(0.1, 8.0, 0.1, 0.03, B.hijau, gw, [x + d, 4.0, 0]); for (let i = 0; i < 13; i++) batang(k, [x - 0.17, 0.5 + i * 0.58, 0], [x + 0.17, 1.08 + i * 0.58, 0], 0.045, B.hijau, gw); k.rbox(0.62, 0.55, 0.62, 0.06, k.mat('#8b7f8c'), gw, [x, 0.25, 0]); k.rbox(0.66, 0.14, 0.66, 0.06, B.salju, gw, [x, 0.56, 0]); k.ball(0.15, B.emas, gw, [x, 8.16, 0], 18); }
      for (const y of [7.88, 8.0]) k.rbox(6.5, 0.09, 0.3, 0.03, B.hijau, gw, [0, y, 0]); k.rbox(6.5, 0.15, 0.36, 0.07, B.salju, gw, [0, 8.09, 0]); for (const x of [-1.9, 1.9]) k.rbox(0.05, 0.3, 0.05, 0.01, B.emas, gw, [x, 7.8, 0]);
      const papan = k.group(gw, [0, PY, 0.12]); k.rbox(PW + 0.42, PH + 0.42, 0.24, 0.1, B.merah, papan, [0, 0, -0.06]); k.rbox(PW + 0.18, PH + 0.18, 0.3, 0.06, B.emas, papan, [0, 0, -0.05]); k.rbox(PW + 0.04, PH + 0.04, 0.3, 0.04, B.krem, papan, [0, 0, -0.035]); for (let i = 0; i < 9; i++) { const q = k.ball(0.3, B.salju, papan, [(i - 4) * 0.64, PH / 2 + 0.24, -0.02], 14); q.scale.set(1.25, 0.3 + (i % 3) * 0.08, 0.55); }
      for (const x of [-1.55, 1.55]) { k.tube([[x, PY + PH / 2 + 0.25, 0], [x, PY + PH / 2 + 0.55, 0.35], [x, PY + PH / 2 + 0.52, 0.8]], 0.035, B.hitam, gw, 16); const l = k.lathe([[0.24, 0], [0.2, 0.08], [0.08, 0.18], [0.05, 0.26]], B.hijau, gw, [x, PY + PH / 2 + 0.3, 0.84], 20); k.ball(0.09, k.glow('#ffdf9c', 1.6), gw, [x, PY + PH / 2 + 0.32, 0.84], 10); }
      const jamAtas = buatJam(k, 0.42, gw, [0, 8.35, 0.1]); lebur(k, papan); hidup(papan); lebur(k, gw);
      const G2 = k.plane(PW, PH, k.canvasTex(1070, 870, (c, w, h) => {                                             // sisi belakang papan, terlihat sebelum papan berbalik
        c.fillStyle = '#17403a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9ab4c'; c.lineWidth = 10; c.beginPath(); c.roundRect(34, 34, w - 68, h - 68, 40); c.stroke(); c.fillStyle = '#d9ab4c'; c.beginPath(); k.starPts(120, 52).forEach(([a, b]) => c.lineTo(w / 2 + a, 240 - b)); c.fill(); c.fillStyle = '#fdf1d8'; c.textAlign = 'center'; c.font = '150px "Yeseva One", serif'; c.fillText('Peron 25', w / 2, 540); c.font = '500 74px Lora, serif'; c.fillText('Arah Kutub Utara', w / 2, 690);
      }), papan, [0, 0, -0.215]); G2.rotation.x = PI; G2.material.fog = false;
      k.message(PW, PH, { px: 1500, bg: '#fdf1d8', ink: '#2a2030', accent: '#a51d29', radius: 0.04, pad: 0.13, decor(c, w, h) {
        c.strokeStyle = '#a51d29'; c.lineWidth = 12; c.beginPath(); c.roundRect(34, 34, w - 68, h - 68, 44); c.stroke(); c.strokeStyle = '#c99534'; c.lineWidth = 4; c.beginPath(); c.roundRect(54, 54, w - 108, h - 108, 30); c.stroke();
        for (const x of [90, w - 90]) for (const y of [90, h - 90]) { c.fillStyle = '#c99534'; c.beginPath(); k.starPts(20, 8).forEach(([a, b]) => c.lineTo(x + a, y - b)); c.fill(); }
      } }, papan, [0, 0, 0.125]).material.fog = false;

      /* ---------- papan jadwal kedip: bilah ganjil ikut tiang kiri, genap ikut tiang kanan ---------- */
      const N = 14, W = 5, H = 7, BZ = 9, BY = 4.4, pj = k.group(k.scene, [0, BY, BZ]), kota = ['KUTUB UTARA', 'DESA CEMARA', 'BUKIT SALJU', 'RUMAH NENEK', 'TELUK BINTANG', 'LEMBAH PERMEN', 'KOTA LONCENG'];
      const jadwal = k.canvasTex(1000, 1400, (c, w, h) => { c.fillStyle = '#15181f'; c.fillRect(0, 0, w, h); c.textBaseline = 'middle'; for (let i = 0; i < N; i++) { const y = i * 100; c.fillStyle = i % 2 ? '#1d212b' : '#222733'; c.beginPath(); c.roundRect(14, y + 7, w - 28, 86, 8); c.fill(); c.fillStyle = '#ffd061'; c.font = '700 50px Grandstander, sans-serif'; c.textAlign = 'left'; c.fillText(kota[i % 7], 46, y + 54); c.fillStyle = '#f5ecd8'; c.fillText(`${18 + (i % 6)}.${10 + ((i * 7) % 5) * 10}`, 600, y + 54); c.fillStyle = i % 4 === 1 ? '#ff7a62' : '#8fe0a8'; c.font = '500 38px Grandstander, sans-serif'; c.textAlign = 'right'; c.fillText(i % 4 === 1 ? 'TIBA' : 'TEPAT', w - 40, y + 54); c.fillStyle = 'rgba(0,0,0,.55)'; c.fillRect(14, y + 48, w - 28, 3); } });
      const pintu = [-1, 1].map(s => { const g = k.group(pj, [s * (W / 2 + 0.16), 0, 0]), rg = k.group(g); k.rbox(0.24, H + 0.5, 0.36, 0.07, B.hitam, rg, [0, 0, -0.02]); k.rbox(0.05, H + 0.4, 0.4, 0.02, B.emas, rg, [0, 0, 0]); for (const y of [-H / 2 - 0.2, H / 2 + 0.2]) k.ball(0.17, B.emas, rg, [0, y, 0], 16); lebur(k, rg); return g; });
      const matJ = new T.MeshBasicMaterial({ map: jadwal, toneMapped: false }), bilah = Array.from({ length: N }, (_, i) => {
        const s = i % 2 ? 1 : -1, y = H / 2 - (i + 0.5) * (H / N), g = k.group(pintu[(s + 1) / 2], [-s * (W / 2 + 0.16), y, 0]); k.cover(W, H / N, g, null, [0, 1 - (i + 1) / N, 1, 1 - i / N], '#15181f');
        const G = new T.PlaneGeometry(W, H / N - 0.01), uv = G.attributes.uv; for (let j = 0; j < 4; j++) uv.setY(j, 1 - (i + 1 - uv.getY(j)) / N); const b = new T.Mesh(G, matJ); b.rotation.x = PI; b.position.z = -0.012; g.add(b); return g;
      });

      /* ---------- uap, sorot, salju ---------- */
      const NP = 16, uap = buatUap(k, NP + 4), sorotTex = k.canvasTex(4, 128, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,226,160,.2)'); g.addColorStop(0.4, 'rgba(255,226,160,.05)'); g.addColorStop(1, 'rgba(255,226,160,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
      const sg = new T.CylinderGeometry(0.16, 1.25, 5, 32, 1, true); sg.translate(0, -2.5, 0); sg.rotateX(-PI / 2); const sorot = new T.Mesh(sg, new T.MeshBasicMaterial({ map: sorotTex, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide, toneMapped: false, fog: false })); sorot.position.set(0, 2.36, 1.9); sorot.rotation.x = 0.14; loko.g.add(sorot);
      const hl = k.halo('#ffd08a', 2.6, loko.g, [0, 2.36, 2.05], 0.5), lampuDepan = k.bulb('#ffc27a', 2.4, 6, loko.g, [-0.5, 1.9, 3.3]); k.bulb('#ffb870', 2.2, 8, k.scene, [4.15, 3.1, 1.2]);
      k.snow(420, [22, 12, 20], [0, 5, 1], { dot: 0.075, speed: 0.6 });
      
      const awal = [{ t: 0, look: [0, BY, BZ], dir: [0, 0.0, 1], fit: [5.75, 7.65] }, { t: 1.0, look: [0, BY, BZ], dir: [0, 0, 1], fit: [5.75, 7.65] }];
      return {
        duration: 7.6, sway: 0.05,
        shots: k.portrait
          ? [...awal, { t: 2.7, look: [-1.2, 2.6, 0], dir: [0.3, 0.12, 1], fit: [5.2, 8] }, { t: 4.7, look: [0.2, 2.2, 0.6], dir: [0.55, 0.12, 1], fit: [4.6, 7] }, { t: 7.0, look: [0, 4.25, -0.4], dir: [0, 0.17, 1], fit: [6.5, 9.3] }]
          : [...awal, { t: 2.7, look: [-1.8, 2.2, -1], dir: [0.32, 0.12, 1], fit: [8, 6.2] }, { t: 4.7, look: [0.2, 1.9, 0.6], dir: [0.6, 0.12, 1], fit: [7, 4.9] }, { t: 7.0, look: [0.3, 4.12, -0.4], dir: [0, 0.17, 1], fit: [9, 9.75] }],
        update(t) {
          papan.rotation.x = -PI * (1 - seg(t, 5.0, 6.5, E.io));
          const s = jalan(k, t), laju = Math.abs(jalan(k, t + 0.05) - jalan(k, t - 0.05)) * 10; kereta.atur(s); dunia.tik(t);
          loko.g.position.y += Math.sin(t * 17) * 0.004 * seg(t, 0, 1); loko.lonceng.rotation.x = Math.sin(t * 5.5) * (0.12 + 0.4 * seg(t, 1, 2) * (1 - seg(t, 6.5, 8.5)));
          loko.lengan.rotation.set(0.25, 0, 0.85 + Math.sin(t * 5) * 0.38); loko.san.rotation.z = 0.05 * Math.sin(t * 2.5);
          sorot.material.opacity = 1 - 0.85 * seg(t, 5, 7); hl.material.opacity = 0.36 + 0.06 * Math.sin(t * 9) * Math.sin(t * 3.1); lampuDepan.intensity = 2.3 + 0.25 * Math.sin(t * 7);
          // papan jadwal
          pj.visible = t < 4; bilah.forEach((b, i) => { const p = seg(t, 0.72 + i * 0.045, 1.2 + i * 0.045, E.io); b.rotation.x = -PI * p; b.position.z = Math.sin(PI * p) * 0.12; });
          const buka = seg(t, 1.75, 2.75, E.io), geser = seg(t, 2.05, 3.3, E.in); pintu.forEach((g, i) => { const q = i ? 1 : -1; g.rotation.y = q * -1.75 * buka * -1; g.position.x = q * (W / 2 + 0.16 + geser * 9); });
          // uap cerobong: umur tiap gumpal dihitung dari t
          const jeda = 0.24, hidupU = NP * jeda * 0.92; for (let i = 0; i < NP; i++) {
            const siklus = NP * jeda, u = (((t - i * jeda) % siklus) + siklus) % siklus, lahir = t - u, v = Math.min(1, Math.abs(jalan(k, lahir + 0.05) - jalan(k, lahir - 0.05)) * 3), [x, z, a] = rel(jalan(k, lahir)), cx = x + Math.sin(a) * 1.32, cz = z + Math.cos(a) * 1.32, diam = 1 - v, q = u / hidupU;
            const besar = (0.1 + 0.42 * Math.min(1, u / (1.1 + 1.6 * diam))) * (i % 2 && diam > 0.7 ? 0.8 : 1) * (1 - seg(q, 0.55, 1, E.sine)) * lerp(1, 0.62, diam);
            uap(i, cx + u * lerp(0.15, 0.78, diam) + 0.05 * Math.sin(i * 9), 3.0 + lerp(u * 0.75, 0.3 * Math.min(u, 1.4) + 0.06 * u, Math.max(diam, seg(t, 5.5, 6.8))), cz - u * lerp(0.1, -0.1, diam) , q < 1 ? besar : 0, i * 1.9 + u * 0.4);
          }
          for (let i = 0; i < 4; i++) { const sis = i % 2 ? 1 : -1, u = (((t * 0.55 + i / 4) % 1) + 1) % 1, [x, z, a] = rel(s), lx = sis * (0.95 + u * 1.0), lz = 1.45 + 0.25 * Math.sin(i * 5); uap(NP + i, x + Math.cos(a) * lx + Math.sin(a) * lz, 0.32 + u * 0.35, z - Math.sin(a) * lx + Math.cos(a) * lz, (0.06 + 0.26 * u) * (1 - u * u) * seg(t, 4.2, 5.6), i + u); }
          // penguin menyambut
          penguin.g.position.y = 0.5 + Math.abs(Math.sin(t * 3.2)) * 0.07 * (0.4 + 0.6 * seg(t, 3, 4)); penguin.g.rotation.set(0, -0.35 + 0.12 * Math.sin(t * 1.1), 0.05 * Math.sin(t * 3.2)); penguin.sayap[0].rotation.z = -1.9 - 0.4 * Math.sin(t * 6.5); penguin.sayap[1].rotation.z = 0.35 + 0.1 * Math.sin(t * 3.2);
          for (const [j, f] of [[jamAtas, 1], [stasiun.jam, 1]]) { const m = Math.floor(t) + E.back(Math.min(1, (t - Math.floor(t)) * 4)); j.jarum[1].rotation.z = (-m * PI) / 30 + 0.55; j.jarum[0].rotation.z = (-m * PI) / 360 - 0.06; }
        }
      };
    }
  });
})();
