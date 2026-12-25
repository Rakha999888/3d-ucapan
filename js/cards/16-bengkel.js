/* Bengkel Peri: roda gigi memutar gerigi, gerbang terbelah naik dan turun, lalu kamera masuk ke bengkel mainan Sinterklas. */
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
  const MERAH = '#c22b2f', TOSCA = '#1f6a68', KREM = '#f4e4c4', EMAS = '#e2b04a', KAYU = '#a8683c', TUA = '#6a3d24', HIJAU = '#2f8a57', KUNING = '#f0b63c';
  const PUTAR = 1;                                                                                                // laju dasar roda gigi (radian per detik)

  const bahan = k => ({
    merah: k.phys(MERAH, { clearcoat: 1, clearcoatRoughness: 0.18, roughness: 0.38 }), tosca: k.phys(TOSCA, { clearcoat: 0.8, clearcoatRoughness: 0.25, roughness: 0.42 }), krem: k.phys(KREM, { clearcoat: 0.8, clearcoatRoughness: 0.25, roughness: 0.42 }), kuning: k.phys(KUNING, { clearcoat: 1, clearcoatRoughness: 0.18, roughness: 0.38 }),
    hijau: k.phys(HIJAU, { clearcoat: 1, clearcoatRoughness: 0.18, roughness: 0.38 }), biru: k.phys('#3f7fb8', { clearcoat: 1, clearcoatRoughness: 0.18, roughness: 0.38 }), kayu: k.phys(KAYU, { clearcoat: 0.25, clearcoatRoughness: 0.5, roughness: 0.6 }), tua: k.phys(TUA, { clearcoat: 0.25, clearcoatRoughness: 0.5, roughness: 0.62 }),
    besi: k.mat('#3b3f48', { metalness: 0.7, roughness: 0.42 }), baja: k.mat('#c3c9d2', { metalness: 0.9, roughness: 0.28 }), emas: k.gold(), tembaga: k.mat('#c9764a', { metalness: 0.85, roughness: 0.32 }), salju: k.phys('#e3ebf7', { sheen: 0.6, sheenColor: '#cfe0ff', roughness: 0.95 })
  });
  const kain = (k, w) => k.phys(w, { sheen: 1, sheenColor: '#ffe2c8', sheenRoughness: 0.5, roughness: 0.88 });
  const papanTex = (k, dasar, warna, n, seed, w = 1024, h = 1024) => { const x = k.canvasTex(w, h, c => { const r = k.rng(seed), q = w / n; c.fillStyle = dasar; c.fillRect(0, 0, w, h); for (let i = 0; i < n; i++) { c.fillStyle = warna[Math.floor(r() * warna.length)]; c.fillRect(i * q + 2, 0, q - 4, h); for (let j = 0; j < 9; j++) { const X = i * q + 6 + r() * (q - 12); c.strokeStyle = `rgba(40,16,6,${0.05 + r() * 0.12})`; c.lineWidth = 1 + r() * 2.5; c.beginPath(); c.moveTo(X, 0); c.bezierCurveTo(X + 9, h * 0.3, X - 9, h * 0.7, X, h); c.stroke(); } const s = r() * h; c.fillStyle = dasar; c.fillRect(i * q, s, q, 3); c.beginPath(); c.arc(i * q + q / 2, (s + 16) % h, 3.2, 0, 7); c.fill(); } }); x.wrapS = x.wrapT = k.THREE.RepeatWrapping; return x; };

  /* ---------- roda gigi ---------- */
  const MODUL = 0.105;                                                                                            // ukuran gigi sama supaya semua roda saling pas
  const jariGigi = n => (n * MODUL) / 2;
  const gir = (k, n, tebal, m, parent, pos, ruji = 5) => {
    const T = k.THREE, r = jariGigi(n), s = new T.Shape(), ra = r + MODUL * 0.95, rd = r - MODUL * 1.05;
    for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2, q = (PI * 2) / n; for (const [f, R] of [[-0.3, rd], [-0.14, ra], [0.14, ra], [0.3, rd]]) s[i || f > -0.3 ? 'lineTo' : 'moveTo'](Math.cos(a + f * q) * R, Math.sin(a + f * q) * R); } s.closePath();
    if (r > 0.3) for (let i = 0; i < ruji; i++) { const a = (i / ruji) * PI * 2, d = PI / ruji - 0.2, h = new T.Path(), r1 = r * 0.36, r2 = r * 0.76; h.absarc(0, 0, r2, a - d, a + d, false); h.absarc(0, 0, r1, a + d * 0.75, a - d * 0.75, true); h.closePath(); s.holes.push(h); }
    const g = new T.ExtrudeGeometry(s, { depth: tebal, bevelEnabled: k.batas[0] > 20, bevelSize: 0.012, bevelThickness: 0.018, bevelSegments: 1, curveSegments: 3 }); g.translate(0, 0, -tebal / 2);
    const q = hidup(k.group(parent, pos)); k.mesh(g, m, q); const o = k.cyl(r * 0.2, r * 0.24, tebal * 1.9, k.gold(), q, null, 16); o.rotation.x = PI / 2; const o2 = k.cyl(r * 0.09, r * 0.09, tebal * 2.3, k.mat('#3b3f48', { metalness: 0.7, roughness: 0.42 }), q, null, 8); o2.rotation.x = PI / 2; q.userData.n = n; lebur(k, q); return q;
  };
  /* sudut roda kedua supaya giginya masuk ke celah roda pertama; f = arah dari roda 1 ke roda 2 */
  const pasangan = (a, n1, n2, f) => f + PI + PI / n2 - ((a - f) * n1) / n2;

  /* ---------- mainan ---------- */
  const kado = (k, g, s, a, b) => { k.rbox(s, s * 0.78, s, 0.03, a, g, [0, s * 0.39, 0]); k.box(s * 0.2, s * 0.81, s * 1.03, b, g, [0, s * 0.39, 0]); k.box(s * 1.03, s * 0.81, s * 0.2, b, g, [0, s * 0.39, 0]); for (const q of [-1, 1]) { const t = k.mesh(new k.THREE.TorusGeometry(s * 0.17, s * 0.05, 5, 11), b, g, [q * s * 0.17, s * 0.9, 0]); t.rotation.z = q * 0.5; t.scale.y = 0.7; } k.ball(s * 0.08, b, g, [0, s * 0.85, 0], 8); };
  const MAINAN = {
    beruang(k, g) { const m = k.phys('#b9793f', { sheen: 1, sheenColor: '#ffd9a8', roughness: 0.9 }), t = k.phys('#efd3a4', { sheen: 1, roughness: 0.9 }), h = '#2a1712'; const b = k.ball(0.2, m, g, [0, 0.2, 0], 14); b.scale.set(1, 1.05, 0.85); k.ball(0.13, t, g, [0, 0.2, 0.09], 12).scale.z = 0.7; k.ball(0.17, m, g, [0, 0.49, 0.01], 14); for (const s of [-1, 1]) { k.ball(0.065, m, g, [s * 0.13, 0.62, 0], 10); k.ball(0.095, m, g, [s * 0.14, 0.07, 0.13], 10); k.ball(0.075, m, g, [s * 0.2, 0.28, 0.07], 10); k.ball(0.02, h, g, [s * 0.06, 0.53, 0.155], 6); } k.ball(0.075, t, g, [0, 0.45, 0.13], 10); k.ball(0.027, h, g, [0, 0.475, 0.2], 6); const p = k.phys(MERAH, { sheen: 1, roughness: 0.7 }); for (const s of [-1, 1]) k.cone(0.06, 0.1, p, g, [s * 0.055, 0.345, 0.16], 6).rotation.z = (s * PI) / 2; },
    bola(k, g) { const B = bahan(k); k.ball(0.25, B.krem, g, [0, 0.25, 0], 24); for (const a of [0, 1.05, 2.09]) { const t = k.mesh(new k.THREE.TorusGeometry(0.247, 0.02, k.batas[0] > 30 ? 8 : 4, k.batas[0] > 30 ? 36 : 20), a ? B.merah : B.biru, g, [0, 0.25, 0]); t.rotation.set(0.4, a, 0); } k.ball(0.05, B.emas, g, [0, 0.48, 0.09], 10); },
    bebek(k, g) { const B = bahan(k); const b = k.ball(0.22, B.kuning, g, [0, 0.26, 0], 18); b.scale.set(1.25, 0.85, 0.95); k.ball(0.15, B.kuning, g, [0.16, 0.52, 0], 16); const p = k.cone(0.06, 0.13, k.phys('#ee7a2b', { clearcoat: 1 }), g, [0.33, 0.5, 0], 10); p.rotation.z = -PI / 2; p.scale.z = 1.3; for (const s of [-1, 1]) { k.ball(0.024, '#20161a', g, [0.23, 0.56, s * 0.115], 6); const w = k.ball(0.11, B.kuning, g, [-0.05, 0.29, s * 0.2], 10); w.scale.set(1.3, 0.75, 0.4); for (const x of [-0.16, 0.16]) { const r = k.cyl(0.085, 0.085, 0.05, B.merah, g, [x, 0.085, s * 0.16], 14); r.rotation.x = PI / 2; } } k.rbox(0.5, 0.05, 0.26, 0.02, B.kayu, g, [0, 0.11, 0]); const e = k.cone(0.07, 0.16, B.kuning, g, [-0.28, 0.36, 0], 8); e.rotation.z = 0.8; },
    drum(k, g) { const B = bahan(k); k.cyl(0.24, 0.24, 0.3, B.merah, g, [0, 0.17, 0], 24); k.cyl(0.225, 0.225, 0.32, B.krem, g, [0, 0.18, 0], 24); for (const y of [0.03, 0.32]) k.mesh(new k.THREE.TorusGeometry(0.24, 0.024, 4, 20), B.emas, g, [0, y, 0]).rotation.x = PI / 2; for (let i = 0; i < 10; i++) { const a = (i / 10) * PI * 2, b = ((i + 0.5) / 10) * PI * 2, c = ((i + 1) / 10) * PI * 2, q = u => [Math.cos(u) * 0.245, 0, Math.sin(u) * 0.245], A = q(a), C = q(b), D = q(c); A[1] = D[1] = 0.05; C[1] = 0.3; batang(k, A, C, 0.014, B.emas, g); batang(k, C, D, 0.014, B.emas, g); } for (const s of [-1, 1]) { batang(k, [s * 0.18, 0.36, 0.08], [-s * 0.12, 0.4, -0.02], 0.024, B.kayu, g); k.ball(0.036, B.kayu, g, [-s * 0.13, 0.4, -0.02], 8); } },
    balok(k, g) { const B = bahan(k), w = [B.biru, B.kuning, B.merah]; [[-0.14, 0.13, 0.05, 0.1], [0.15, 0.13, -0.02, -0.15], [0, 0.38, 0, 0.3]].forEach(([x, y, z, r], i) => { const q = k.group(g, [x, y, z]); q.rotation.y = r; k.rbox(0.25, 0.25, 0.25, 0.03, w[i], q); k.box(0.17, 0.17, 0.262, B.krem, q); k.box(0.262, 0.17, 0.17, B.krem, q); k.cut(k.starPts(0.065, 0.03), 0.27, w[(i + 1) % 3], q); }); },
    roket(k, g) { const B = bahan(k); k.lathe([[0.1, 0.1], [0.15, 0.2], [0.17, 0.38], [0.13, 0.58], [0.05, 0.72], [0.001, 0.76]], B.krem, g, null, 22); k.lathe([[0.133, 0.575], [0.052, 0.72], [0.001, 0.775]], B.merah, g, null, 22); k.cyl(0.07, 0.1, 0.09, B.besi, g, [0, 0.07, 0], 14); for (let i = 0; i < 3; i++) { const q = k.group(g); q.rotation.y = (i * PI * 2) / 3 + 0.5; k.cut([[0.12, 0.34], [0.29, 0.14], [0.29, 0.0], [0.11, 0.14]], 0.035, B.merah, q, null, 0.006); } const c = k.cyl(0.06, 0.06, 0.05, B.biru, g, [0, 0.42, 0.155], 14); c.rotation.x = PI / 2; k.mesh(new k.THREE.TorusGeometry(0.06, 0.015, 6, 16), B.emas, g, [0, 0.42, 0.18]); }
  };

  /* ---------- peri ---------- */
  const buatPeri = (k, parent, pos, { baju, topi, kulit = '#eeb491', rambut = '#7b3f1f', mata = '#22161a' }) => {
    const T = k.THREE, B = bahan(k), g = hidup(k.group(parent, pos)), b = k.group(g), K = k.phys(kulit, { sheen: 0.4, sheenColor: '#ffd0b8', roughness: 0.58 }), W = kain(k, baju), H = kain(k, topi), wol = kain(k, '#f3ead9'), R = kain(k, rambut);
    // badan
    k.lathe([[0.001, 0.62], [0.44, 0.62], [0.45, 0.68], [0.36, 0.95], [0.3, 1.2], [0.27, 1.42], [0.2, 1.56], [0.001, 1.6]], W, b, null, 26); for (let i = 0; i < 10; i++) { const a = (i / 10) * PI * 2, c = k.cone(0.1, 0.2, H, b, [Math.sin(a) * 0.24, 1.47, Math.cos(a) * 0.24], 6); c.rotation.set(PI - 0.55 * Math.cos(a), 0, 0.55 * Math.sin(a)); c.scale.z = 0.9; }
    k.mesh(new T.TorusGeometry(0.335, 0.04, 6, 24), '#3a2118', b, [0, 1.0, 0]).rotation.x = PI / 2; k.rbox(0.16, 0.14, 0.05, 0.02, B.emas, b, [0, 1.0, 0.355]); for (const y of [1.18, 1.32]) k.ball(0.035, B.emas, b, [0, y, 0.305 - (y - 1.18) * 0.15], 8);
    for (const s of [-1, 1]) { for (let i = 0; i < 5; i++) k.cyl(0.085, 0.085, 0.1, i % 2 ? wol : W, b, [s * 0.16, 0.15 + i * 0.1, 0], k.batas[0] > 30 ? 16 : 9); lonjong(k, [[s * 0.16, 0.07, -0.1], [s * 0.17, 0.07, 0.12], [s * 0.18, 0.09, 0.28], [s * 0.18, 0.2, 0.34]], [0.08, 0.1, 0.07, 0.02], H, b, 10, 10); k.ball(0.04, B.emas, b, [s * 0.18, 0.22, 0.33], 8); }
    // kepala
    const kp = hidup(k.group(g, [0, 1.62, 0])); const ke = k.ball(0.42, K, kp, [0, 0.36, 0], 28); ke.scale.set(1.06, 0.95, 0.95);
    for (const s of [-1, 1]) {
      const t = lonjong(k, [[s * 0.38, 0.36, 0], [s * 0.54, 0.41, -0.03], [s * 0.72, 0.53, -0.08]], [0.12, 0.1, 0.005], K, kp, 8, 10); t.scale.z = 0.7;
      k.ball(0.062, k.phys(mata, { clearcoat: 1, roughness: 0.2 }), kp, [s * 0.155, 0.39, 0.365], 14).scale.set(0.9, 1.15, 0.6); k.mesh(new T.SphereGeometry(0.02, 8, 6), k.glow('#ffffff', 0.8), kp, [s * 0.155 + 0.02, 0.418, 0.402], false);
      const p = k.ball(0.085, k.phys('#e9806a', { sheen: 0.5, roughness: 0.7 }), kp, [s * 0.265, 0.27, 0.29], 12); p.scale.set(1, 0.72, 0.4); p.rotation.y = s * 0.65; k.tube([[s * 0.09, 0.5, 0.375], [s * 0.155, 0.525, 0.36], [s * 0.225, 0.495, 0.32]], 0.016, R, kp, 6);
      for (const [x, y, z, r] of [[0.33, 0.5, 0.12, 0.13], [0.37, 0.4, 0.03, 0.1], [0.24, 0.6, 0.2, 0.12]]) k.ball(r, R, kp, [s * x, y, z], 10);
    }
    k.ball(0.07, k.phys('#e58f74', { sheen: 0.4, roughness: 0.55 }), kp, [0, 0.31, 0.41], 14); k.tube([[-0.13, 0.215, 0.36], [-0.07, 0.17, 0.375], [0, 0.155, 0.38], [0.07, 0.17, 0.375], [0.13, 0.215, 0.36]], 0.015, '#8d3a30', kp, 10); k.ball(0.12, R, kp, [0.05, 0.63, 0.24], 10); k.ball(0.11, R, kp, [-0.11, 0.64, 0.23], 10);
    const pin = k.mesh(new T.TorusGeometry(0.345, 0.085, 7, 22), wol, kp, [0, 0.64, 0]); pin.rotation.x = PI / 2 - 0.1; lonjong(k, [[0, 0.62, 0], [0.01, 0.86, -0.02], [0.08, 1.08, -0.05], [0.24, 1.2, -0.05], [0.4, 1.12, -0.03]], [0.35, 0.29, 0.19, 0.11, 0.04], H, kp, 12, k.batas[0] > 30 ? 22 : Math.min(16, k.batas[0])); k.ball(0.085, wol, kp, [0.43, 1.07, -0.02], 12);
    lebur(k, kp); lebur(k, b);
    const lengan = [-1, 1].map(s => { const q = k.group(g, [s * 0.27, 1.4, 0]); lonjong(k, [[0, 0, 0], [s * 0.1, -0.14, 0.03], [s * 0.12, -0.32, 0.08], [s * 0.1, -0.46, 0.14]], [0.1, 0.11, 0.1, 0.09], W, q, 10, 12); const c = k.mesh(new T.TorusGeometry(0.085, 0.035, 6, 16), wol, q, [s * 0.1, -0.46, 0.14]); c.rotation.x = PI / 2 - 0.35; const h = k.ball(0.095, H, q, [s * 0.095, -0.56, 0.18], 12); k.ball(0.04, H, q, [s * 0.02, -0.53, 0.22], 8); const alat = k.group(q, [s * 0.095, -0.57, 0.19]); return { q, alat, selesai: () => lebur(k, q) }; });
    return { g, kp, lengan };
  };
  const palu = (k, g) => { const B = bahan(k); const t = k.cyl(0.025, 0.03, 0.5, B.kayu, g, [0, 0, 0.2], 10); t.rotation.x = PI / 2; k.rbox(0.13, 0.26, 0.13, 0.03, B.merah, g, [0, 0, 0.45]); for (const s of [-1, 1]) k.rbox(0.15, 0.04, 0.15, 0.015, B.emas, g, [0, s * 0.12, 0.45]); };
  const kuas = (k, g) => { const B = bahan(k); const t = k.cyl(0.018, 0.026, 0.42, B.kuning, g, [0, 0, 0.16], 8); t.rotation.x = PI / 2; const f = k.cyl(0.035, 0.03, 0.07, B.emas, g, [0, 0, 0.39], 10); f.rotation.x = PI / 2; const c = k.cone(0.045, 0.14, B.merah, g, [0, 0, 0.48], 10); c.rotation.x = PI / 2; };

  /* ---------- ban berjalan ---------- */
  const YB = 1.2, ZB = 0.75, PJ = 19.2, NB = 12, LAJU = 0.62;
  const buatBan = k => {
    const T = k.THREE, B = bahan(k), g = k.group(), O = new T.Object3D(); for (const z of [ZB - 0.52, ZB + 0.52]) { k.rbox(PJ, 0.2, 0.09, 0.03, B.tosca, g, [0, YB - 0.07, z]); k.rbox(PJ, 0.045, 0.12, 0.018, B.emas, g, [0, YB + 0.045, z]); } k.box(PJ, 0.06, 0.96, B.besi, g, [0, YB - 0.12, ZB]);
    for (let x = -9; x <= 9; x += 1.8) { for (const z of [ZB - 0.45, ZB + 0.45]) k.box(0.14, YB - 0.15, 0.14, B.tua, g, [x, (YB - 0.15) / 2, z]); batang(k, [x, 0.85, ZB + 0.45], [x + 0.55, YB - 0.16, ZB + 0.45], 0.08, B.tua, g); batang(k, [x, 0.85, ZB + 0.45], [x - 0.55, YB - 0.16, ZB + 0.45], 0.08, B.tua, g); } lebur(k, g);
    const jb = 96, bilah = new T.InstancedMesh(new T.BoxGeometry(0.17, 0.035, 0.96), k.phys('#4a4248', { roughness: 0.6 }), jb); bilah.receiveShadow = true; bilah.frustumCulled = false; k.scene.add(bilah);
    const rol = instans(k, q => { const c = k.cyl(0.075, 0.075, 0.03, B.emas, q, null, 12); c.rotation.x = PI / 2; const d = k.box(0.02, 0.1, 0.035, '#6a3d24', q); }, Array(22).fill([0, 0, 0]));
    const jenis = ['beruang', 'bebek', 'drum', 'roket'], warna = [[B.merah, B.emas], [B.hijau, B.krem], [B.kuning, B.merah], [B.biru, B.krem]], cat = () => new T.MeshPhysicalMaterial({ vertexColors: true, clearcoat: 0.6, clearcoatRoughness: 0.3, roughness: 0.5 }), kosong = Array(NB / 4).fill([0, -9, 0]);
    const isi = jenis.map(n => instans(k, q => hemat(k, Math.min(24, k.batas[0]), Math.min(20, k.batas[1]) - 4, () => MAINAN[n](k, q)), kosong, cat())), hasil = warna.map(([a, b]) => instans(k, q => kado(k, q, 0.6, a, b), kosong, cat()));
    return { g, tik(t) {
      const geser = t * LAJU; for (let i = 0; i < jb; i++) { O.position.set(-PJ / 2 + ((((i * 0.2 + geser) % PJ) + PJ) % PJ), YB + 0.0, ZB); O.rotation.set(0, 0, 0); O.scale.setScalar(1); O.updateMatrix(); bilah.setMatrixAt(i, O.matrix); } bilah.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < 22; i++) { O.position.set(-PJ / 2 + 0.4 + i * 0.875, YB - 0.07, ZB + 0.575); O.rotation.set(0, 0, -geser / 0.075 + i); O.updateMatrix(); rol.setMatrixAt(i, O.matrix); } rol.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < NB; i++) { const x = -PJ / 2 + ((((i * PJ) / NB + geser + 0.55) % PJ) + PJ) % PJ, j = i % 4, n = Math.floor(i / 4), mainan = x < 0; for (const [m, ya] of [[isi[j], mainan], [hasil[j], !mainan]]) { O.position.set(x, YB + 0.02 + 0.012 * Math.abs(Math.sin(t * 9 + i)), ZB); O.rotation.set(0, mainan ? (j === 1 ? -0.5 : 0.25 * Math.sin(i * 3)) : 0.25 * Math.sin(i * 5), 0.02 * Math.sin(t * 8 + i)); O.scale.setScalar(ya ? (mainan ? 1.12 : 0.72 + 0.28 * k.clamp((x - 0.7) * 3)) : 0.0001); O.updateMatrix(); m.setMatrixAt(n, O.matrix); m.instanceMatrix.needsUpdate = true; } }
    } };
  };

  /* ---------- mesin pembungkus ---------- */
  const buatMesin = k => {
    const T = k.THREE, B = bahan(k), g = k.group(k.scene, [0, 0, ZB]), b = k.group(g); k.rbox(2.15, 0.95, 1.62, 0.12, B.tosca, b, [0, 0.5, 0]); k.rbox(2.3, 0.14, 1.75, 0.05, B.emas, b, [0, 1.02, 0]);
    k.rbox(1.9, 1.3, 1.5, 0.16, B.merah, b, [0, 1.86, 0]); k.rbox(1.98, 0.1, 1.58, 0.04, B.emas, b, [0, 2.42, 0]); k.rbox(1.98, 0.1, 1.58, 0.04, B.emas, b, [0, 1.3, 0]); for (const s of [-1, 1]) { k.rbox(0.12, 0.86, 1.06, 0.04, B.emas, b, [s * 0.95, 1.64, 0]); k.rbox(0.13, 0.76, 0.94, 0.03, k.mat('#2a1416'), b, [s * 0.956, 1.62, 0]); for (let i = 0; i < 6; i++) k.box(0.02, 0.5, 0.13, i % 2 ? B.krem : B.merah, b, [s * 1.03, 1.76, (i - 2.5) * 0.15]); }
    // jendela bundar dan pengukur
    const cin = (r, x, y, m) => { k.mesh(new T.TorusGeometry(r, 0.045, 8, 28), B.emas, b, [x, y, 0.77]); const c = k.cyl(r, r, 0.05, m, b, [x, y, 0.745], 28); c.rotation.x = PI / 2; }; cin(0.3, -0.42, 1.88, k.glow('#ffb347', 0.9)); cin(0.17, 0.62, 2.12, B.krem);
    for (let i = 0; i < 4; i++) k.ball(0.055, k.glow(['#ff6a55', '#ffd25e', '#7fe08a', '#7fc8ff'][i], 0.9), b, [0.32 + (i % 2) * 0.0 + i * 0.17, 1.44, 0.77], 10);
    // cerobong mainan, gulungan pita, pipa
    k.lathe([[0.2, 0], [0.22, 0.14], [0.46, 0.44], [0.5, 0.46], [0.5, 0.5], [0.45, 0.5], [0.2, 0.2]], B.emas, b, [-0.36, 2.44, 0], 30); for (const [x, m] of [[0.32, B.hijau], [0.62, B.kuning]]) { const c = k.cyl(0.24, 0.24, 0.14, m, b, [x, 2.78, 0.1], 24); c.rotation.z = PI / 2; for (const s of [-1, 1]) { const d = k.cyl(0.3, 0.3, 0.03, B.krem, b, [x + s * 0.085, 2.78, 0.1], 24); d.rotation.z = PI / 2; } } k.rbox(0.09, 0.42, 0.09, 0.02, B.tua, b, [0.47, 2.6, 0.1]); k.tube([[0.8, 2.78, 0.1], [0.92, 2.78, 0.1], [1.0, 2.7, 0.1], [1.0, 2.1, 0.12]], 0.045, B.tembaga, b, 20); k.tube([[-1.0, 1.1, 0.72], [-1.12, 1.5, 0.74], [-1.1, 2.2, 0.72], [-0.85, 2.4, 0.7]], 0.05, B.tembaga, b, 20);
    lebur(k, b);
    const jarum = hidup(k.group(g, [0.62, 2.12, 0.78])); k.box(0.022, 0.14, 0.012, '#a51d29', jarum, [0, 0.055, 0]);
    const g1 = gir(k, 14, 0.1, B.kuning, g, [-0.15, 0.52, 0.88]), g2 = gir(k, 9, 0.1, B.krem, g, [-0.15 + (jariGigi(23) + 0) * Math.cos(0.35), 0.52 + jariGigi(23) * Math.sin(0.35), 0.88], 4), g3 = gir(k, 8, 0.1, B.tembaga, g, [-0.15 - jariGigi(22) * Math.cos(-0.3), 0.52 - jariGigi(22) * Math.sin(-0.3) - 0.0, 0.88], 4);
    const uap = Array.from({ length: 3 }, () => k.mesh(new T.SphereGeometry(0.11, 10, 8), new T.MeshStandardMaterial({ color: '#f4ead9', roughness: 1, emissive: '#ffe6c0', emissiveIntensity: 0.15 }), g, null, false));
    return { g, b, tik(t) {
      const a = t * 1.6; g1.rotation.z = a; g2.rotation.z = pasangan(a, 14, 9, 0.35); g3.rotation.z = pasangan(a, 14, 8, PI - 0.3); b.scale.set(1 + 0.008 * Math.sin(t * 12), 1 + 0.012 * Math.sin(t * 12 + 1.5), 1); jarum.rotation.z = -0.6 + 0.9 * Math.sin(t * 1.7) + 0.08 * Math.sin(t * 21);
      uap.forEach((m, i) => { const u = (((t * 0.45 + i / 3) % 1) + 1) % 1; m.position.set(-1.0 - u * 0.12, 2.5 + u * 0.4, 0.55); m.scale.setScalar(0.3 + u * 1.1 * (1 - u) * 1.8); });
    } };
  };

  /* ---------- ruang bengkel ---------- */
  const buatRuang = (k, jauh, sampul) => {
    const T = k.THREE, B = bahan(k); k.scene.background = new T.Color('#1b0f10'); k.scene.fog = new T.Fog('#4a2618', 24, 60);
    k.light({ key: '#ffe3ba', power: 1.75, from: [-6, 11, 9], sky: '#ffd9b0', ground: '#5a2f1e', fill: 0.55, size: 11, env: 0.6, map: 2048 });
    const lt = papanTex(k, '#4c2a18', ['#8f5229', '#9a5c30', '#824a25', '#8c5530'], 8, 5); lt.repeat.set(3, 5); const lantai = k.mesh(new T.PlaneGeometry(19.4, jauh + 6), new T.MeshPhysicalMaterial({ map: lt, bumpMap: lt, bumpScale: 0.8, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5 }), k.scene, [0, 0, jauh / 2 - 1.2]); lantai.rotation.x = -PI / 2; lantai.castShadow = false;
    const dt = papanTex(k, '#143f42', ['#23686a', '#28706f', '#1f6264', '#2b7674'], 9, 8), dm = new T.MeshStandardMaterial({ map: dt, bumpMap: dt, bumpScale: 1, roughness: 0.75 }); const blk = k.mesh(new T.PlaneGeometry(19.4, 11), dm, k.scene, [0, 5.5, -4.2]); blk.castShadow = false;
    const st = dt.clone(); st.repeat.set(2, 1); const sm = new T.MeshStandardMaterial({ map: st, roughness: 0.75 }); for (const s of [-1, 1]) { const w = k.mesh(new T.PlaneGeometry(jauh + 6, 11), sm, k.scene, [s * 9.6, 5.5, jauh / 2 - 1.2]); w.rotation.y = (-s * PI) / 2; w.castShadow = false; }
    const lg = k.mesh(new T.PlaneGeometry(19.4, jauh + 6), new T.MeshStandardMaterial({ color: '#5b3420', roughness: 0.9 }), k.scene, [0, 10.8, jauh / 2 - 1.2]); lg.rotation.x = PI / 2; lg.castShadow = false;
    const g = k.group(); for (let i = 0; i < 6; i++) { const b = k.rbox(19.2, 0.42, 0.4, 0.05, B.tua, g, [0, 10.4, -3 + i * 3.6]); b.castShadow = false; } for (const x of [-9.2, -3.25, 3.25, 9.2]) k.box(0.34, 10.6, 0.26, B.tua, g, [x, 5.3, -4.05]); k.rbox(19, 0.3, 0.3, 0.05, B.tua, g, [0, 9.2, -4.02]); k.rbox(19, 0.5, 0.16, 0.05, B.tua, g, [0, 0.25, -4.1]);
    // jendela bersalju di kiri
    const J = k.group(g, [-6.1, 5.6, -4.05]); hidup(k.plane(3.5, 3.5, k.canvasTex(700, 700, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#0f2350'); q.addColorStop(0.7, '#4b77ad'); q.addColorStop(1, '#a9c4e2'); c.fillStyle = q; c.fillRect(0, 0, w, h); c.fillStyle = '#fff2cc'; c.beginPath(); c.arc(520, 150, 52, 0, 7); c.fill(); for (const [y, col, n] of [[470, '#2d527c', 11], [540, '#1f4164', 8]]) { c.fillStyle = col; for (let i = 0; i < n; i++) { const x = (i + 0.4) * (w / n), s = 90 + ((i * 37) % 60); c.beginPath(); c.moveTo(x - 46, y + 60); c.lineTo(x, y + 60 - s * 1.6); c.lineTo(x + 46, y + 60); c.fill(); } } c.fillStyle = '#e6effa'; c.beginPath(); c.moveTo(0, 590); c.quadraticCurveTo(230, 520, 430, 590); c.quadraticCurveTo(580, 630, w, 570); c.lineTo(w, h); c.lineTo(0, h); c.fill(); }), J, [0, 0, 0.02]));
    for (const s of [-1, 1]) { k.rbox(0.22, 3.9, 0.24, 0.05, B.krem, J, [s * 1.8, 0, 0.1]); k.rbox(3.9, 0.22, 0.24, 0.05, B.krem, J, [0, s * 1.8, 0.1]); } k.rbox(0.1, 3.5, 0.12, 0.03, B.krem, J, [0, 0, 0.1]); k.rbox(3.5, 0.1, 0.12, 0.03, B.krem, J, [0, 0, 0.1]); k.rbox(4.2, 0.16, 0.5, 0.05, B.kayu, J, [0, -1.95, 0.2]); for (const [x, y, w] of [[-0.9, -1.62, 1.5], [0.9, -1.64, 1.4], [-0.9, 0.12, 1.2], [0.95, 0.12, 1.3]]) { const q = k.ball(0.5, B.salju, J, [x, y, 0.14], 14); q.scale.set(w, 0.24, 0.16); }
    const lp = k.group(J); for (let i = 0; i < 12; i++) k.ball(0.075, k.glow(['#ffcf6a', '#ff7a5c', '#8fe0a0', '#7fc4ff'][i % 4], 1.1), lp, [-1.9 + i * 0.345, 2.02 + 0.13 * Math.cos(i * 1.7), 0.28], 8); k.tube(Array.from({ length: 12 }, (_, i) => [-1.9 + i * 0.345, 2.08 + 0.13 * Math.cos(i * 1.7), 0.26]), 0.018, '#2b4a38', J, 40);
    // rak mainan di kanan
    const taruh = (n, x, y, z, s, r = 0) => { const q = k.group(g, [x, y, z]); q.scale.setScalar(s); q.rotation.y = r; hemat(k, 14, 9, () => MAINAN[n](k, q)); };
    for (const y of [3.6, 5.3, 7.0]) { k.rbox(4.7, 0.13, 0.95, 0.04, B.kayu, g, [6.1, y, -3.6]); for (const x of [4.1, 8.1]) batang(k, [x, y - 0.55, -4.0], [x, y - 0.05, -3.3], 0.1, B.tua, g); }
    [['beruang', 4.35, 5.36, 1.7, 0.15], ['balok', 5.6, 5.36, 1.4, 0.2], ['roket', 6.7, 5.36, 1.5, 0], ['drum', 7.8, 5.36, 1.5, 0.3], ['bola', 4.4, 3.66, 1.6, 0], ['roket', 5.5, 3.66, 1.35, 0.4], ['bebek', 6.7, 3.66, 1.5, -0.5], ['beruang', 7.9, 3.66, 1.5, -0.3], ['drum', 4.5, 7.06, 1.5, 0], ['bola', 5.7, 7.06, 1.4, 0], ['beruang', 6.8, 7.06, 1.5, 0.1], ['balok', 7.95, 7.06, 1.4, 0]].forEach(([n, x, y, s, r]) => taruh(n, x, y, -3.55, s, r));
    // meja kerja kiri dan kanan
    for (const s of [-1, 1]) { const q = k.group(g, [s * 6.4, 0, -1.6]); k.rbox(3.4, 0.16, 1.3, 0.05, B.kayu, q, [0, 1.35, 0]); for (const x of [-1.5, 1.5]) for (const z of [-0.5, 0.5]) k.box(0.18, 1.3, 0.18, B.tua, q, [x, 0.65, z]); k.rbox(3.2, 0.4, 0.08, 0.03, B.tua, q, [0, 1.1, 0.56]); }
    k.lathe([[0.18, 0], [0.18, 0.3], [0.2, 0.32], [0.17, 0.32], [0.17, 0.05]], B.baja, g, [-5.2, 1.43, -1.4], 18); k.cyl(0.165, 0.165, 0.02, B.merah, g, [-5.2, 1.7, -1.4], 18); k.lathe([[0.18, 0], [0.18, 0.3], [0.2, 0.32]], B.baja, g, [-4.85, 1.43, -1.7], 18); k.cyl(0.165, 0.165, 0.02, B.biru, g, [-4.85, 1.7, -1.7], 18); taruh('roket', -6.35, 1.43, -1.25, 1.5, 0.2); taruh('beruang', 6.4, 1.43, -1.25, 1.6, -0.2); k.lathe([[0.16, 0], [0.16, 0.04], [0.08, 0.05], [0.08, 0.3], [0.16, 0.31], [0.16, 0.35]], B.kayu, g, [5.3, 1.43, -1.3], 14); k.cyl(0.13, 0.13, 0.24, B.merah, g, [5.3, 1.6, -1.3], 14);
    // tumpukan kado di lantai
    for (const [x, y, z, s, a, b, r] of [[7.6, 0, 2.6, 1.3, B.merah, B.emas, 0.3], [7.5, 1.02, 2.6, 0.9, B.krem, B.hijau, -0.2], [6.2, 0, 3.0, 0.9, B.hijau, B.krem, 0.6], [-7.6, 0, 2.7, 1.2, B.kuning, B.merah, -0.3], [-6.4, 0, 3.1, 0.85, B.biru, B.krem, 0.4], [-7.6, 0.95, 2.7, 0.8, B.merah, B.krem, 0.3]]) { const q = k.group(g, [x, y, z]); q.rotation.y = r; kado(k, q, s, a, b); }
    // lampu gantung berkap enamel
    const lampu = (sampul ? [] : [[-3.9, 7.7, 0.6], [3.9, 7.7, 0.6]]).map(([x, y, z], i) => { const q = hidup(k.group(k.scene, [x, 10.4, z])), d = k.group(q, [0, y - 10.4, 0]); k.cyl(0.02, 0.02, 10.4 - y, B.besi, q, [0, (y - 10.4) / 2, 0], 6); k.lathe([[0.62, 0], [0.6, 0.05], [0.42, 0.24], [0.16, 0.36], [0.12, 0.5], [0.001, 0.54]], B.hijau, d, null, 32); k.lathe([[0.001, 0.34], [0.15, 0.33], [0.4, 0.2], [0.58, 0.01]], B.krem, d, null, 32); k.ball(0.19, k.glow('#ffe2a0', 1.5), d, [0, 0.08, 0], 16); lebur(k, q); k.halo('#ffb860', 4.2, q, [0, y - 10.5, 0.2], 0.42); k.bulb('#ffb05a', 10, 11, q, [0, y - 11.0, 0.9]); return q; });
    lebur(k, g); const kaca = k.snow(70, [3.4, 3.4, 0.05], [-6.1, 5.6, -3.98], { speed: 0.35, dot: 0.06, seed: 4 });
    // roda gigi dinding
    const G = [[24, -3.35, 7.35, MERAH], [15, 0, 0, KUNING], [11, 0, 0, KREM], [22, 3.45, 7.5, TOSCA], [14, 0, 0, KUNING], [18, 0, 0, MERAH]], hub = [[0, 1, 2.3], [1, 2, 3.5], [3, 4, 0.9], [3, 5, 5.35]], pos = G.map(([, x, y]) => [x, y]); hub.forEach(([a, b, f]) => { const d = jariGigi(G[a][0] + G[b][0]) * 1.35; pos[b] = [pos[a][0] + Math.cos(f) * d, pos[a][1] + Math.sin(f) * d]; });
    const wn = { [MERAH]: B.merah, [KUNING]: B.kuning, [KREM]: B.krem, [TOSCA]: B.tembaga }, roda = G.map(([n, , , w], i) => { const q = hemat(k, 18, 12, () => gir(k, n, 0.16, wn[w], k.scene, [...pos[i], -3.72])); q.scale.set(1.35, 1.35, 1); return q; });
    const debu = k.snow(60, [16, 9, 8], [0, 5, 1], { speed: 0.12, dot: 0.05, color: '#ffe0a0', seed: 9 }); debu.material.opacity = 0.6;
    return { tik(t) { const a = t * 0.7 * PUTAR, r = [a, 0, 0, -a * 1.1, 0, 0]; hub.forEach(([p, q, f]) => (r[q] = pasangan(r[p], G[p][0], G[q][0], f))); roda.forEach((q, i) => (q.rotation.z = r[i])); lampu.forEach((q, i) => (q.rotation.z = 0.025 * Math.sin(t * 1.1 + i * 2))); } };
  };

  Kartu.register({
    id: 'bengkel', name: 'Bengkel Peri', opening: 'Roda gigi berputar, gerbang bengkel terbelah', tune: 'deck', bg: '#2c1712', img: 'img/bengkel.jpg',
    defaults: { to: 'Untuk Dimas yang baik hati', message: 'Namamu ada di baris paling atas daftar anak baik tahun ini. Kadonya sedang dibungkus, sabar sedikit ya!', from: 'Dari para peri Kutub Utara' },

    cover(c, w, h) {
      const g = c.createLinearGradient(0, h - 230, 0, h); g.addColorStop(0, 'rgba(38,14,8,0)'); g.addColorStop(0.55, 'rgba(38,14,8,.72)'); g.addColorStop(1, 'rgba(38,14,8,.86)'); c.fillStyle = g; c.fillRect(0, h - 230, w, 230);
      c.textAlign = 'center'; c.shadowColor = 'rgba(30,8,4,.8)'; c.shadowBlur = 12; c.shadowOffsetY = 4; c.fillStyle = '#ffd98a'; c.font = '700 66px "Grandstander", sans-serif'; c.fillText('Bengkel', w / 2, h - 126); c.fillStyle = '#fff3dc'; c.font = '700 88px "Grandstander", sans-serif'; c.fillText('Natal', w / 2, h - 36);
    },

    poster(k) {
      pakaiKotakHemat(k, 40, 28); buatRuang(k, 12, true).tik(1.3); const B = bahan(k), T = k.THREE, ban = buatBan(k), mesin = buatMesin(k); ban.tik(1.32); mesin.tik(2); mesin.g.position.x = -1.3;
      const p = buatPeri(k, k.scene, [0.75, 0.16, -0.25], { baju: HIJAU, topi: MERAH }); p.g.rotation.y = -0.1; p.kp.rotation.set(0.05, -0.12, -0.1); p.lengan[0].q.rotation.set(-1.0, 0.3, 0); p.lengan[1].q.rotation.set(-2.5, 0, 0.35); palu(k, p.lengan[1].alat); p.lengan[1].alat.rotation.x = 1.9; p.lengan.forEach(l => l.selesai());
      // latar dekat: rak mainan, roda gigi, dan lampu kerja
      const g = k.group(); for (const y of [3.05, 4.35]) k.rbox(7, 0.11, 0.8, 0.04, B.kayu, g, [0, y, -2.4]); k.rbox(0.16, 5, 0.16, 0.03, B.tua, g, [-0.42, 2.6, -2.75]); [['roket', -0.95, 3.11, 1.35], ['beruang', 1.9, 3.11, 1.45], ['drum', 0.1, 3.11, 1.2], ['bola', -1.7, 3.11, 1.3], ['balok', 1.2, 4.41, 1.2], ['beruang', -0.4, 4.41, 1.3], ['bebek', 0.5, 4.41, 1.2], ['drum', -1.35, 4.41, 1.2], ['roket', 2.1, 4.41, 1.2]].forEach(([n, x, y, s], i) => { const q = k.group(g, [x, y, -2.3]); q.scale.setScalar(s); q.rotation.y = 0.2 * Math.sin(i * 4); MAINAN[n](k, q); }); lebur(k, g);
      const r1 = gir(k, 20, 0.14, B.kuning, k.scene, [2.35, 2.0, -3.0]), r2 = gir(k, 13, 0.14, B.tembaga, k.scene, [2.35 + jariGigi(33) * Math.cos(2.2), 2.0 + jariGigi(33) * Math.sin(2.2), -3.0]); r1.rotation.z = 0.2; r2.rotation.z = pasangan(0.2, 20, 13, 2.2);
      const l = k.group(k.scene, [-0.62, 3.95, 0.35]); k.cyl(0.018, 0.018, 3, B.besi, l, [0, 1.6, 0], 6); k.lathe([[0.46, 0], [0.44, 0.04], [0.31, 0.18], [0.12, 0.27], [0.09, 0.38], [0.001, 0.4]], B.hijau, l); k.lathe([[0.001, 0.25], [0.11, 0.24], [0.3, 0.15], [0.43, 0.01]], B.krem, l); k.ball(0.14, k.glow('#ffe2a0', 1.6), l, [0, 0.05, 0]); k.halo('#ffb860', 2.6, l, [0, -0.02, 0.2], 0.5); k.bulb('#ffb45e', 11, 7, l, [0.25, -0.45, 0.5]);
      const tepi = new T.DirectionalLight('#8fd0ff', 1.6); tepi.position.set(5, 4, -5); k.scene.add(tepi); k.bulb('#ff9a4a', 5, 4, k.scene, [-0.4, 1.9, -1.4]);
      return { shots: [{ t: 0, look: [0.42, 2.3, 0], dir: [0.1, 0.1, 1], fit: [3.3, 4.62] }], update() {} };
    },

    build(k) {
      pakaiKotakHemat(k); const T = k.THREE, { seg, E, lerp } = k, B = bahan(k), GZ = 20.6, ruang = buatRuang(k, GZ), ban = buatBan(k), mesin = buatMesin(k);
      const peri = [
        { p: buatPeri(k, k.scene, [-2.32, 0.12, -0.35], { baju: '#2f8a57', topi: MERAH }), alat: palu },
        { p: buatPeri(k, k.scene, [2.2, 0.12, -0.35], { baju: MERAH, topi: '#2f8a57', kulit: '#c98862', rambut: '#2f1b14' }), alat: null },
        { p: hemat(k, 16, 10, () => buatPeri(k, k.scene, [-6.4, 0.45, -2.55], { baju: '#e0a02f', topi: '#23686a', kulit: '#f0bd9c', rambut: '#d98a3a' })), alat: kuas },
        { p: hemat(k, 16, 10, () => buatPeri(k, k.scene, [6.4, 0.45, -2.55], { baju: '#3f7fb8', topi: MERAH, kulit: '#a96a48', rambut: '#20130f' })), alat: palu }
      ]; peri.forEach(({ p, alat }) => { if (alat) alat(k, p.lengan[1].alat); p.lengan.forEach(l => l.selesai()); });

      /* ---------- daftar raksasa digantung rantai ---------- */
      const PW = 5.2, PH = 4.5, DY = 5.5, daftar = k.group(k.scene, [0, DY, -1.7]), db = k.group(daftar); const kt = papanTex(k, '#6a3d24', ['#a8683c', '#b27245', '#9c5e35'], 7, 21, 1024, 512);
      k.rbox(PW + 0.62, PH + 0.62, 0.2, 0.09, B.kayu, db, [0, 0, -0.14]); k.rbox(PW + 0.72, 0.2, 0.28, 0.07, B.tua, db, [0, PH / 2 + 0.3, -0.13]); k.rbox(PW + 0.72, 0.2, 0.28, 0.07, B.tua, db, [0, -PH / 2 - 0.3, -0.13]); for (const x of [-1, 1]) for (const y of [-1, 1]) k.ball(0.09, B.emas, db, [x * (PW / 2 + 0.24), y * (PH / 2 + 0.3), 0.02], 12);
      k.rbox(PW + 0.06, PH + 0.04, 0.03, 0.012, k.mat('#e2cb9c'), db, [0, 0, -0.02]); const gl = k.cyl(0.17, 0.17, PW + 0.12, k.mat('#ecd9b2'), db, [0, -PH / 2 - 0.06, 0.12], 20); gl.rotation.z = PI / 2; for (const s of [-1, 1]) { const c = k.lathe([[0.001, 0], [0.1, 0.02], [0.13, 0.08], [0.06, 0.16], [0.1, 0.22], [0.001, 0.28]], B.emas, db, [s * (PW / 2 + 0.05), -PH / 2 - 0.06, 0.12], 16); c.rotation.z = (-s * PI) / 2; }
      k.rbox(1.7, 0.34, 0.22, 0.07, B.emas, db, [0, PH / 2 + 0.2, 0.08]); const kl = k.cyl(0.13, 0.13, 1.2, B.baja, db, [0, PH / 2 + 0.4, 0.05], 16); kl.rotation.z = PI / 2; k.mesh(new T.TorusGeometry(0.17, 0.045, 8, 20), B.emas, db, [0, PH / 2 + 0.58, 0.02]); lebur(k, db);
      const rantai = instans(k, g => k.mesh(new T.TorusGeometry(0.095, 0.026, 4, 8), k.gold(), g).scale.set(0.7, 1.2, 1), [-2.1, 2.1].flatMap(x => Array.from({ length: 24 }, (_, i) => [x, PH / 2 + 0.45 + i * 0.17, -0.13, 1, i % 2 ? PI / 2 : 0])), new T.MeshStandardMaterial({ vertexColors: true, metalness: 0.8, roughness: 0.35 }), daftar);
      k.message(PW, PH, { px: 1500, bg: '#fbeccb', ink: '#3a2115', accent: '#a5232b', pad: 0.115, decor(c, w, h) {
        const r = k.rng(6); for (let i = 0; i < 90; i++) { c.fillStyle = `rgba(150,95,40,${0.03 + r() * 0.05})`; c.beginPath(); c.ellipse(r() * w, r() * h, 10 + r() * 70, 6 + r() * 30, r() * 3, 0, 7); c.fill(); } const g = c.createLinearGradient(0, h - 90, 0, h); g.addColorStop(0, 'rgba(120,70,30,0)'); g.addColorStop(1, 'rgba(120,70,30,.28)'); c.fillStyle = g; c.fillRect(0, h - 90, w, 90);
        c.strokeStyle = 'rgba(165,35,43,.75)'; c.lineWidth = 5; for (const x of [58, w - 58]) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x, h - 40); c.stroke(); } c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; for (let i = 0; i < 9; i++) for (const x of [30, w - 30]) { const y = 90 + i * ((h - 180) / 8); c.strokeStyle = i % 3 === 1 ? '#c98a2a' : '#2f8a57'; c.beginPath(); c.moveTo(x - 12, y); c.lineTo(x - 3, y + 10); c.lineTo(x + 13, y - 13); c.stroke(); }
      } }, daftar, [0, 0, 0.012]).material.fog = false;

      /* ---------- muka bangunan dan gerbang ---------- */
      const muka = k.group(k.scene, [0, 0, GZ]), W = 5, H = 7, CY = 3.75, bt = k.canvasTex(1024, 1024, (c, w, h) => { const r = k.rng(3); c.fillStyle = '#d8c3a6'; c.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = -1; x < 8; x++) { c.fillStyle = ['#a8453a', '#b8523f', '#9a3c36', '#b04a3c'][Math.floor(r() * 4)]; c.beginPath(); c.roundRect(x * 128 + (y % 2) * 64 + 4, y * 64 + 4, 120, 56, 8); c.fill(); } }); bt.wrapS = bt.wrapT = T.RepeatWrapping; bt.repeat.set(0.24, 0.24);
      const ds = new T.Shape(); ds.moveTo(-14, 0); ds.lineTo(14, 0); ds.lineTo(14, 14); ds.lineTo(-14, 14); ds.closePath(); const lub = new T.Path(); lub.moveTo(-W / 2, CY - H / 2); lub.lineTo(-W / 2, CY + H / 2); lub.lineTo(W / 2, CY + H / 2); lub.lineTo(W / 2, CY - H / 2); lub.closePath(); ds.holes.push(lub);
      const mb = k.group(muka); k.cut(ds, 0.3, new T.MeshStandardMaterial({ map: bt, bumpMap: bt, bumpScale: 1.5, roughness: 0.9 }), mb, [0, 0, -0.22]); k.rbox(7.6, 0.5, 0.5, 0.08, B.tua, mb, [0, CY + H / 2 + 0.55, 0.1]); k.rbox(7.9, 0.24, 0.62, 0.11, B.salju, mb, [0, CY + H / 2 + 0.86, 0.12]); k.box(28, 0.25, 9, k.mat('#a9b8d6', { roughness: 0.95 }), mb, [0, 0.1, 4.6]); for (let i = 0; i < 9; i++) k.box(5.6, 0.12, 0.5, i % 2 ? B.kayu : B.tua, mb, [0, 0.24, 0.35 + i * 0.54]); for (const [x, w] of [[-4.1, 1.5], [4.3, 1.7], [-6.6, 1.9], [6.9, 1.6]]) k.ball(1, k.mat('#c3cfe6', { roughness: 0.95 }), mb, [x, 0.15, 0.8], 12).scale.set(w, 0.5, 0.9);
      for (const s of [-1, 1]) { k.rbox(0.36, 7.4, 0.3, 0.05, B.tua, mb, [s * 5.35, 3.9, 0.1]); k.rbox(0.2, 0.7, 0.2, 0.03, B.emas, mb, [s * 5.35, 6.6, 0.4]); k.rbox(0.42, 0.55, 0.42, 0.05, k.glow('#ffcf85', 1.0), mb, [s * 5.35, 6.0, 0.55]); k.cone(0.36, 0.25, B.besi, mb, [s * 5.35, 6.4, 0.55], 4).rotation.y = PI / 4; k.halo('#ffc070', 2.4, muka, [s * 5.35, 6.0, 0.9], 0.4); } lebur(k, mb); muka.traverse(o => (o.castShadow = false));
      const NG = 21, S = 1, RG = jariGigi(NG), xr = W / 2 + 0.1, bagian = [1, -1].map(s => { const g = k.group(muka, [0, CY, 0]); k.cover(W, H / 2, g, [0, (s * H) / 4, -0.02], s > 0 ? [0, 0.5, 1, 1] : [0, 0, 1, 0.5], '#6a3d24'); const r = k.group(g); for (const q of [-1, 1]) { k.rbox(0.09, H / 2, 0.14, 0.02, B.emas, r, [q * (xr - 0.05), (s * H) / 4, 0.08]); const ng = Math.floor(H / 2 / (PI * MODUL)); for (let i = 0; i < ng; i++) k.box(0.1, 0.15, 0.12, B.emas, r, [q * (xr + 0.04), s * (0.16 + i * PI * MODUL), 0.08]); } lebur(k, r); return { g, s }; });
      const girGerbang = [-1, 1].flatMap(q => [1, -1].map(s => ({ q, s, m: gir(k, NG, 0.16, s > 0 ? B.merah : B.kuning, muka, [q * (xr + 0.06 + RG), CY + s * RG, 0.1], 6) })));
      const sinar = k.halo('#ffc875', 7, muka, [0, CY, -0.8], 0);

      const awal = [{ t: 0, look: [0, CY, GZ], dir: [0, 0, 1], fit: [5.75, 7.6] }, { t: 1.35, look: [0, CY, GZ], dir: [0, 0, 1], fit: [5.75, 7.6] }, { t: 2.9, look: [0, 3.3, 8], dir: [0, 0.03, 1], fit: [3.75, 6.2], ease: p => p * p }], P = k.portrait, lanjut = p => 1 - (1 - p) ** 2;
      return {
        duration: 7.2, sway: 0.05,
        shots: P
          ? [...awal, { t: 4.0, look: [-1.3, 2.3, 0.2], dir: [-0.35, 0.16, 1], fit: [4.4, 7], ease: lanjut }, { t: 5.3, look: [1.2, 2.6, 0], dir: [0.35, 0.18, 1], fit: [4.6, 7.4] }, { t: 7.0, look: [0, 4.35, -0.8], dir: [0, 0.13, 1], fit: [6.3, 9.4] }]
          : [...awal, { t: 4.0, look: [-1.5, 2.0, 0.2], dir: [-0.4, 0.18, 1], fit: [6, 4.6], ease: lanjut }, { t: 5.3, look: [1.5, 2.4, 0], dir: [0.4, 0.2, 1], fit: [6, 5.2] }, { t: 7.0, look: [0, 4.2, -0.8], dir: [0, 0.13, 1], fit: [9, 9.75] }],
        update(t) {
          ruang.tik(t); ban.tik(t); mesin.tik(t);
          // gerbang: roda gigi mendorong gerigi, atas naik dan bawah turun
          const buka = 0.06 * seg(t, 0.7, 0.95, E.out) + 3.75 * seg(t, 1.0, 2.55, E.sine); muka.visible = t < 4.2; bagian.forEach(b => (b.g.position.y = CY + b.s * buka)); for (const { q, s, m } of girGerbang) { const v = q * s * -1; m.rotation.z = (v * buka) / RG + (q > 0 ? PI + PI / NG : PI / NG) + 0; } sinar.material.opacity = 0.75 * seg(t, 0.75, 1.3) * (1 - seg(t, 2.2, 3.1));
          // daftar turun dengan rantai
          const p = seg(t, 4.3, 6.2, E.spring); daftar.position.y = DY + 6.6 * (1 - p); daftar.rotation.z = 0.05 * Math.sin((t - 4.3) * 5) * seg(t, 4.3, 4.6) * (1 - seg(t, 5.2, 7)) + 0.004 * Math.sin(t * 0.9); 
          // peri bekerja
          const pukul = f => { const u = (((t * f) % 1) + 1) % 1; return u < 0.55 ? E.sine(u / 0.55) : 1 - E.in((u - 0.55) / 0.2 > 1 ? 1 : (u - 0.55) / 0.2) ; };
          const [a, b, c, d] = peri.map(q => q.p), n = Math.sin(t * 2.2);
          a.g.rotation.y = 0.22; a.g.position.y = 0.12 + 0.02 * Math.abs(Math.sin(t * 3)); { const u = pukul(1.25); a.lengan[1].q.rotation.set(-0.75 - 1.45 * u, 0.1, 0.1); a.lengan[0].q.rotation.set(-1.0, 0.25, 0); a.kp.rotation.set(0.12 - 0.1 * u, 0.12 * Math.sin(t * 0.8), 0.06 * n); }
          b.g.rotation.y = -0.2; b.g.position.y = 0.12 + 0.05 * Math.abs(Math.sin(t * 2.6)); b.lengan[1].q.rotation.set(-0.25, 0, 2.55 + 0.32 * Math.sin(t * 6.2)); b.lengan[0].q.rotation.set(-1.05 + 0.1 * Math.sin(t * 5), 0.35, 0); b.kp.rotation.set(-0.04, -0.12 + 0.14 * Math.sin(t * 0.9 + 1), -0.09 + 0.07 * Math.sin(t * 2.6));
          c.g.rotation.y = 0.05; c.lengan[1].q.rotation.set(-1.25 + 0.18 * Math.sin(t * 4), -0.25 + 0.22 * Math.sin(t * 2), 0); c.lengan[0].q.rotation.set(-1.05, 0.2, 0); c.kp.rotation.set(0.16, 0.1 * Math.sin(t * 2), 0.07 * Math.sin(t * 1.3));
          { const u = pukul(0.95); d.lengan[1].q.rotation.set(-0.7 - 1.3 * u, 0, 0.1); d.lengan[0].q.rotation.set(-1.1, 0.2, 0); d.kp.rotation.set(0.14 - 0.1 * u, -0.1 + 0.1 * Math.sin(t * 0.7), 0.05 * Math.sin(t * 1.9)); }
        }
      };
    }
  });
})();
