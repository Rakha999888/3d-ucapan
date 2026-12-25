/* Buku Dongeng: sampul kulit terbuka di punggungnya, lembar demi lembar melengkung, lalu istana salju tumbuh dari halaman. */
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
  const UNGU = '#41236b', EMAS = '#e2b04a', BATU = '#c9d3ee', ATAP = '#2b6f9e', KERTAS = '#f5e7c8';
  const bahan = k => ({
    kulit: k._kulit || (k._kulit = (() => { const b = bintik(k, 256, 5200, 1, 3.4, 8); b.repeat.set(2.2, 2.2); return new k.THREE.MeshPhysicalMaterial({ color: UNGU, roughness: 0.52, clearcoat: 0.35, clearcoatRoughness: 0.45, bumpMap: b, bumpScale: 2.4 }); })()),
    emas: k.gold(), batu: k._batu || (k._batu = (() => { const x = k.canvasTex(512, 512, (c, w, h) => { const r = k.rng(4); c.fillStyle = '#aab6da'; c.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let i = -1; i < 9; i++) { c.fillStyle = ['#c6d0ec', '#d2dbf3', '#bcc7e6', '#ccd6f0'][Math.floor(r() * 4)]; c.beginPath(); c.roundRect(i * 64 + (y % 2) * 32 + 2, y * 32 + 2, 60, 28, 6); c.fill(); } }); x.wrapS = x.wrapT = k.THREE.RepeatWrapping; return new k.THREE.MeshStandardMaterial({ map: x, bumpMap: x, bumpScale: 1.2, roughness: 0.85 }); })()),
    atap: k.phys(ATAP, { clearcoat: 0.9, clearcoatRoughness: 0.2, roughness: 0.4 }), merah: k.phys('#c4283a', { sheen: 1, sheenColor: '#ff9a90', roughness: 0.85 }), krem: k.phys('#f3e9d8', { sheen: 1, sheenColor: '#ffffff', roughness: 0.92 }),
    salju: k.phys('#dfe8f8', { sheen: 0.6, sheenColor: '#cfe0ff', roughness: 0.95 }), kayu: k.phys('#7a4a2c', { clearcoat: 0.4, clearcoatRoughness: 0.4, roughness: 0.55 }), nyala: k.glow('#ffc766', 1.15)
  });

  /* ---------- istana ---------- */
  const jendela = (k, g, x, y, z, s, ry = 0) => { const B = bahan(k), q = k.group(g, [x, y, z]); q.rotation.y = ry; const sh = (w, h) => { const p = new k.THREE.Shape(); p.moveTo(-w, -h); p.lineTo(w, -h); p.lineTo(w, h * 0.35); p.quadraticCurveTo(w * 0.8, h, 0, h * 1.25); p.quadraticCurveTo(-w * 0.8, h, -w, h * 0.35); p.closePath(); return p; }; k.cut(sh(0.085 * s, 0.13 * s), 0.03, B.emas, q); k.cut(sh(0.058 * s, 0.1 * s), 0.045, B.nyala, q); };
  const bendera = (k, g, y, warna, h = 0.42) => { const B = bahan(k), T = k.THREE; k.cyl(0.014, 0.018, h, B.emas, g, [0, y + h / 2, 0], 6); k.ball(0.035, B.emas, g, [0, y + h, 0], 8); const G = new T.PlaneGeometry(0.42, 0.2, 8, 1); G.translate(0.21, 0, 0); const p = G.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (1 - p.getX(i) * 1.5)); const m = hidup(k.mesh(G, new T.MeshStandardMaterial({ color: warna, side: T.DoubleSide, roughness: 0.8 }), g, [0.015, y + h - 0.13, 0])); m.userData.kibar = Float32Array.from(p.array); return m; };
  const kibarkan = (m, t) => { const p = m.geometry.attributes.position, a = m.userData.kibar; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(a[i * 3] * 11 - t * 6) * a[i * 3] * 0.22); p.needsUpdate = true; m.geometry.computeVertexNormals(); };
  /* menara bundar: r jari-jari, h tinggi badan, ha tinggi atap */
  const menara = (k, parent, [x, z], r, h, ha, kibar, warna) => {
    const B = bahan(k), g = hidup(k.group(parent, [x, 0, z])), S = 22; const atap = warna ? k.phys(warna, { clearcoat: 0.9, clearcoatRoughness: 0.2, roughness: 0.4 }) : B.atap;
    const badan = k.lathe([[r * 1.12, 0], [r * 1.05, h * 0.12], [r * 0.95, h * 0.5], [r * 0.95, h - 0.3], [r * 1.18, h - 0.12], [r * 1.18, h]], B.batu, g, null, S), uv = badan.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(r * 5)) * 0.5, badan.geometry.attributes.position.getY(i) * 0.72);
    for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2; const q = k.box(r * 0.42, 0.13, 0.07, '#d5dcf0', g, [Math.sin(a) * r * 1.13, h + 0.05, Math.cos(a) * r * 1.13]); q.rotation.y = a; const s = k.box(r * 0.44, 0.04, 0.09, B.salju, g, [Math.sin(a) * r * 1.13, h + 0.13, Math.cos(a) * r * 1.13]); s.rotation.y = a; }
    k.lathe([[r * 0.9, h - 0.02], [r * 0.9, h + 0.14]], '#b7c3e4', g, null, S); k.lathe([[0.02, h + 0.12], [r * 1.16, h + 0.1], [r * 1.05, h + 0.17], [r * 0.68, h + ha * 0.38], [r * 0.3, h + ha * 0.72], [0.012, h + ha]], atap, g, null, S);
    const sn = k.lathe([[r * 0.56, h + ha * 0.44], [r * 0.6, h + ha * 0.5], [r * 0.34, h + ha * 0.74], [0.03, h + ha * 1.02]], B.salju, g, null, 20), p = sn.geometry.attributes.position; for (let i = 0; i < p.count; i++) if (i % 4 < 2) p.setY(i, p.getY(i) + 0.05 * Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 5)); k.mesh(new k.THREE.TorusGeometry(r * 1.17, 0.022, 5, S), B.emas, g, [0, h - 0.13, 0]).rotation.x = PI / 2;
    const n = Math.max(1, Math.floor(h / 0.95)); for (let i = 0; i < n; i++) jendela(k, g, 0.0, h - 0.62 - i * 0.85, r * 0.97, Math.min(1.35, r * 2.6)); for (const s of [-1, 1]) jendela(k, g, s * r * 0.8, h - 0.95, r * 0.55, Math.min(1, r * 2.1), s * 0.96);
    const b = kibar ? bendera(k, g, h + ha - 0.03, kibar) : null; if (!b) { k.cyl(0.012, 0.02, 0.2, B.emas, g, [0, h + ha + 0.08, 0], 6); k.ball(0.045, B.emas, g, [0, h + ha + 0.2, 0], 10); } lebur(k, g); return { g, b };
  };
  const cren = (k, g, x0, x1, y, z, n, dalam) => { for (let i = 0; i < n; i++) { const x = x0 + ((x1 - x0) * (i + 0.5)) / n, w = ((x1 - x0) / n) * 0.55; k.box(w, 0.17, dalam, '#d5dcf0', g, [x, y + 0.08, z]); k.box(w * 1.08, 0.05, dalam * 1.1, bahan(k).salju, g, [x, y + 0.18, z]); } };
  const kotakBatu = (k, g, w, h, d, pos) => { const m = k.box(w, h, d, bahan(k).batu, g, pos), uv = m.geometry.attributes.uv, n = m.geometry.attributes.normal; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (Math.abs(n.getX(i)) > 0.5 ? d : w) * 0.6, uv.getY(i) * (Math.abs(n.getY(i)) > 0.5 ? d : h) * 0.72); return m; };
  const lengkungG = (T, w, h) => { const p = new T.Shape(); p.moveTo(-w, 0); p.lineTo(-w, h); p.absarc(0, h, w, PI, 0, true); p.lineTo(w, 0); p.closePath(); return p; };

  /* bagian istana dalam urutan tumbuh; tiap entri {g, at} */
  const buatIstana = (k, parent, kipas = true) => {
    const T = k.THREE, B = bahan(k), bagian = [], kibar = [], tambah = (g, at) => bagian.push({ g, at }), M = (p, r, h, ha, at, w, c) => { const m = menara(k, parent, p, r, h, ha, w, c); if (m.b) kibar.push(m.b); tambah(m.g, at); };
    // gundukan salju dan parit beku
    const tanah = hidup(k.group(parent)); for (const [x, y, z, a, b, c] of [[0, -0.1, -1.35, 2.75, 0.42, 1.35], [-2.3, -0.1, -0.6, 1.25, 0.26, 1.5], [2.4, -0.1, -0.7, 1.25, 0.24, 1.4]]) k.ball(1, B.salju, tanah, [x, y, z], 26).scale.set(a, b, c); const es = k.cyl(1, 1, 0.05, k.phys('#5fa6d8', { clearcoat: 1, clearcoatRoughness: 0.08, roughness: 0.15 }), tanah, [0, 0.03, 0.42], 40); es.scale.set(2.05, 1, 0.62); const tp = k.mesh(new T.TorusGeometry(1, 0.06, 8, 40), B.salju, tanah, [0, 0.03, 0.42]); tp.rotation.x = PI / 2; tp.scale.set(2.08, 0.66, 1.2); lebur(k, tanah); tambah(tanah, 0);
    // jembatan melengkung
    const jb = hidup(k.group(parent, [0, 0, 0.42])), sj = new T.Shape(); sj.moveTo(-0.95, 0); sj.quadraticCurveTo(0, 0.62, 0.95, 0); sj.lineTo(0.58, 0); sj.quadraticCurveTo(0, 0.42, -0.58, 0); sj.closePath(); const dj = k.cut(sj, 0.72, k.mat('#b6c2e2'), jb); dj.rotation.y = PI / 2; for (const s of [-1, 1]) { const pg = new T.Shape(); pg.moveTo(-0.95, 0); pg.quadraticCurveTo(0, 0.62, 0.95, 0); pg.lineTo(0.95, 0.16); pg.quadraticCurveTo(0, 0.8, -0.95, 0.16); pg.closePath(); const q = k.cut(pg, 0.08, '#d5dcf0', jb, [s * 0.38, 0, 0]); q.rotation.y = PI / 2; k.tube([[s * 0.38, 0.18, -0.95], [s * 0.38, 0.4, -0.48], [s * 0.38, 0.5, 0], [s * 0.38, 0.4, 0.48], [s * 0.38, 0.18, 0.95]], 0.045, B.salju, jb, 16); for (const z of [-0.95, 0.95]) { k.cyl(0.06, 0.07, 0.36, '#d5dcf0', jb, [s * 0.38, 0.18, z], 10); k.ball(0.075, B.nyala, jb, [s * 0.38, 0.43, z], 12); } } lebur(k, jb); tambah(jb, 0.35);
    // gerbang depan
    const gb = hidup(k.group(parent, [0, 0.1, -0.72])); kotakBatu(k, gb, 1.25, 1.35, 0.55, [0, 0.67, 0]); cren(k, gb, -0.65, 0.65, 1.35, 0.22, 5, 0.14); k.cut(lengkungG(T, 0.36, 0.5), 0.62, B.emas, gb); k.cut(lengkungG(T, 0.3, 0.47), 0.66, k.mat('#3a2233'), gb); k.cut(lengkungG(T, 0.3, 0.47), 0.67, k.glow('#e89a4a', 0.5), gb, [0, 0, -0.012]).scale.set(0.82, 0.86, 1); for (let i = -2; i <= 2; i++) k.box(0.022, 0.42, 0.02, B.emas, gb, [i * 0.1, 0.62, 0.345]); for (const y of [0.5, 0.66]) k.box(0.5, 0.022, 0.02, B.emas, gb, [0, y, 0.345]); k.star(0.13, B.emas, gb, [0, 1.13, 0.3]); lebur(k, gb); tambah(gb, 0.5);
    // tembok
    for (const s of [-1, 1]) { const w = hidup(k.group(parent, [s * 1.55, 0.05, -0.98])); kotakBatu(k, w, 1.5, 0.95, 0.35, [0, 0.47, 0]); cren(k, w, -0.72, 0.72, 0.95, 0.12, 6, 0.12); jendela(k, w, 0, 0.55, 0.18, 1.1); lebur(k, w); tambah(w, 0.65 + (s > 0 ? 0.1 : 0)); }
    // bangunan utama
    const ut = hidup(k.group(parent, [0, 0.15, -1.75])); kotakBatu(k, ut, 1.7, 2.05, 1.0, [0, 1.02, 0]); cren(k, ut, -0.86, 0.86, 2.05, 0.46, 7, 0.12); k.cut([[-0.8, 0], [0.8, 0], [0, 0.95]], 0.9, B.atap, ut, [0, 2.1, -0.05], 0.03); for (const s of [-1, 1]) { const q = k.rbox(0.95, 0.1, 1.0, 0.045, B.salju, ut, [s * 0.32, 2.72, -0.05]); q.rotation.z = -s * Math.atan2(0.95, 0.8); } k.mesh(new T.TorusGeometry(0.2, 0.04, 8, 28), B.emas, ut, [0, 2.4, 0.44]); const mw = k.cyl(0.19, 0.19, 0.04, B.nyala, ut, [0, 2.4, 0.43], 24); mw.rotation.x = PI / 2; for (let i = 0; i < 3; i++) { const q = k.box(0.36, 0.022, 0.02, B.emas, ut, [0, 2.4, 0.46]); q.rotation.z = (i * PI) / 3; } for (const x of [-0.5, 0, 0.5]) jendela(k, ut, x, 1.6, 0.51, 1.35); lebur(k, ut); tambah(ut, 0.8);
    M([-0.72, -0.66], 0.25, 1.62, 0.78, 0.6, '#e2b04a', '#a63a63'); M([0.72, -0.66], 0.25, 1.62, 0.78, 0.7, '#e2b04a', '#a63a63'); M([-1.45, -1.7], 0.36, 2.15, 1.0, 0.95, null); M([1.45, -1.7], 0.36, 2.15, 1.0, 1.05, null); M([-2.35, -1.0], 0.33, 1.35, 0.85, 1.0, '#c4283a', '#a63a63'); M([2.35, -1.0], 0.33, 1.35, 0.85, 1.1, '#c4283a', '#a63a63');
    if (kipas) { M([-3.18, -2.35], 0.38, 3.7, 1.35, 1.2, '#c4283a'); M([3.18, -2.35], 0.38, 3.7, 1.35, 1.3, '#c4283a'); }
    return { bagian, kibar };
  };

  /* ---------- naga kecil bersyal ---------- */
  const buatNaga = (k, parent, pos) => {
    const T = k.THREE, B = bahan(k), g = hidup(k.group(parent, pos)), sisik = bintik(k, 256, 900, 5, 9, 14); sisik.repeat.set(3, 3); const H = k.phys('#2f9e6e', { clearcoat: 0.7, clearcoatRoughness: 0.28, roughness: 0.42 }), P = k.phys('#f4dfa8', { clearcoat: 0.4, roughness: 0.55 }), D = k.phys('#f2a03d', { clearcoat: 0.8, roughness: 0.4 });
    const b = k.group(g); k.lathe([[0.001, 0], [0.34, 0.02], [0.47, 0.2], [0.46, 0.42], [0.34, 0.72], [0.22, 0.98], [0.2, 1.12], [0.001, 1.16]], H, b, null, 30); const pr = k.ball(0.36, P, b, [0, 0.42, 0.18], 24); pr.scale.set(0.92, 1.18, 0.86); for (let i = 0; i < 5; i++) { const y = 0.16 + i * 0.13, w = 0.3 * Math.sin(0.75 + i * 0.42), zz = 0.18 + 0.31 * Math.sqrt(Math.max(0, 1 - ((y - 0.42) / 0.425) ** 2)); k.tube([[-w * 0.8, y + 0.015, zz * 0.9], [0, y, zz + 0.012], [w * 0.8, y + 0.015, zz * 0.9]], 0.011, '#d9b872', b, 10); }
    for (const s of [-1, 1]) { const paha = k.ball(0.24, H, b, [s * 0.36, 0.2, 0.08], 18); paha.scale.set(0.85, 1, 1.15); const kk = k.ball(0.15, H, b, [s * 0.36, 0.08, 0.38], 16); kk.scale.set(1, 0.62, 1.35); for (let j = -1; j <= 1; j++) k.ball(0.042, P, b, [s * 0.36 + j * 0.085, 0.07, 0.56], 8); lonjong(k, [[s * 0.25, 0.78, 0.1], [s * 0.4, 0.62, 0.26], [s * 0.27, 0.56, 0.46]], [0.1, 0.09, 0.075], H, b, 10, 12); k.ball(0.085, H, b, [s * 0.25, 0.56, 0.48], 12); }
    for (let i = 0; i < 6; i++) { const c = k.cone(0.085 - i * 0.006, 0.2, D, b, [0, 0.95 - i * 0.16, -0.24 - 0.21 * Math.sin((i / 5) * 1.6)], 8); c.rotation.x = -1.0 - i * 0.12; }
    const ekor = hidup(k.group(g)); lonjong(k, [[0, 0.16, -0.3], [0.38, 0.13, -0.52], [0.8, 0.11, -0.3], [0.88, 0.11, 0.18], [0.66, 0.13, 0.55], [0.72, 0.28, 0.76]], [0.26, 0.2, 0.15, 0.11, 0.075, 0.045], H, ekor, 30, 14); const uj = k.cut([[0, 0.24], [0.15, 0], [0.05, 0.02], [0, -0.05], [-0.05, 0.02], [-0.15, 0]], 0.05, D, ekor, [0.75, 0.33, 0.8], 0.015); uj.rotation.z = -0.3; lebur(k, ekor);
    // syal
    k.mesh(new T.TorusGeometry(0.25, 0.085, 10, 30), B.merah, b, [0, 0.98, 0.0]).rotation.x = PI / 2 - 0.08; for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2, q = k.ball(0.088, B.krem, b, [Math.sin(a) * 0.25, 0.98 - Math.cos(a) * 0.02, Math.cos(a) * 0.25], 10); q.scale.set(Math.abs(Math.cos(a)) > 0.7 ? 0.32 : 1.02, 1.02, Math.abs(Math.cos(a)) > 0.7 ? 1.02 : 0.32); }
    const sy = hidup(k.group(g, [-0.12, 0.95, 0.27])); k.rbox(0.17, 0.44, 0.055, 0.025, B.merah, sy, [0, -0.2, 0.03]); for (const y of [-0.16, -0.32]) k.rbox(0.176, 0.055, 0.062, 0.02, B.krem, sy, [0, y, 0.03]); for (let i = 0; i < 4; i++) k.cyl(0.014, 0.01, 0.09, B.krem, sy, [-0.06 + i * 0.04, -0.45, 0.03], 6); lebur(k, sy);
    // kepala
    const kp = hidup(k.group(g, [0, 1.16, 0.05])); k.ball(0.37, H, kp, [0, 0.27, 0], 28).scale.set(1.04, 0.95, 0.98); const mc = k.ball(0.25, H, kp, [0, 0.15, 0.3], 24); mc.scale.set(1.1, 0.76, 0.98); const dg = k.ball(0.22, P, kp, [0, 0.08, 0.3], 20); dg.scale.set(1.04, 0.62, 0.98);
    for (const s of [-1, 1]) { k.ball(0.026, '#1c5a40', kp, [s * 0.09, 0.23, 0.525], 8); k.ball(0.105, k.phys('#fbf6e8', { clearcoat: 1 }), kp, [s * 0.165, 0.37, 0.265], 18).scale.set(0.9, 1.1, 0.7); k.ball(0.064, k.phys('#2a1530', { clearcoat: 1, roughness: 0.15 }), kp, [s * 0.155, 0.37, 0.318], 14).scale.set(0.9, 1.12, 0.6); k.ball(0.021, k.glow('#ffffff', 0.9), kp, [s * 0.155 + 0.02, 0.4, 0.355], 6); k.ball(0.06, k.phys('#ef7f73', { roughness: 0.7 }), kp, [s * 0.26, 0.19, 0.29], 10).scale.set(1, 0.7, 0.5); lonjong(k, [[s * 0.23, 0.52, -0.08], [s * 0.3, 0.68, -0.14], [s * 0.29, 0.83, -0.24]], [0.06, 0.045, 0.006], D, kp, 8, 10); const t = k.cut([[0, 0.02], [0.16, 0.15], [0.3, 0.14], [0.24, 0.02], [0.27, -0.1], [0.12, -0.1]].map(p => [s * p[0], p[1]]), 0.035, D, kp, [s * 0.33, 0.27, -0.02], 0.012); t.rotation.y = s * 0.55; }
    k.tube([[-0.19, 0.115, 0.44], [-0.1, 0.07, 0.53], [0, 0.06, 0.555], [0.1, 0.07, 0.53], [0.19, 0.115, 0.44]], 0.013, '#1c5a40', kp, 14); for (const s of [-1, 1]) k.cone(0.024, 0.055, '#fffaf0', kp, [s * 0.1, 0.05, 0.525], 6).rotation.x = PI;
    const tp = k.group(kp, [0.06, 0.55, 0]); tp.rotation.z = -0.14; k.mesh(new T.TorusGeometry(0.2, 0.06, 10, 26), B.krem, tp, [0, 0.03, 0]).rotation.x = PI / 2; lonjong(k, [[0, 0.02, 0], [0.01, 0.2, -0.02], [0.08, 0.36, -0.05], [0.22, 0.4, -0.05], [0.31, 0.3, -0.03]], [0.2, 0.16, 0.11, 0.07, 0.03], B.merah, tp, 14, 16); k.ball(0.065, B.krem, tp, [0.33, 0.27, -0.03], 12); lebur(k, kp); lebur(k, b);
    // sayap berselaput
    const sayap = [-1, 1].map(s => { const q = k.group(g, [s * 0.2, 0.82, -0.2]), f = new T.Shape(); f.moveTo(0, 0); f.quadraticCurveTo(s * 0.25, 0.55, s * 0.62, 0.72); f.quadraticCurveTo(s * 0.66, 0.4, s * 0.88, 0.22); f.quadraticCurveTo(s * 0.62, 0.22, s * 0.56, -0.02); f.quadraticCurveTo(s * 0.4, 0.08, s * 0.28, -0.16); f.quadraticCurveTo(s * 0.12, -0.04, 0, -0.1); f.closePath(); k.cut(f, 0.025, D, q, null, 0.01); lonjong(k, [[0, 0, 0.02], [s * 0.28, 0.46, 0.03], [s * 0.63, 0.73, 0.02]], [0.05, 0.04, 0.02], H, q, 10, 8); for (const [x, y] of [[0.87, 0.22], [0.55, 0]]) lonjong(k, [[s * 0.1, 0.12, 0.02], [s * x * 0.6, y * 0.6 + 0.14, 0.03], [s * x, y, 0.02]], [0.03, 0.022, 0.012], H, q, 6, 6); lebur(k, q); return q; });
    return { g, kp, ekor, sy, sayap, gerak(t) { kp.rotation.set(0.05 * Math.sin(t * 1.6), -0.16 + 0.2 * Math.sin(t * 0.8), 0.07 * Math.sin(t * 1.2)); ekor.rotation.y = 0.09 * Math.sin(t * 1.5); sy.rotation.set(-0.5 + 0.05 * Math.sin(t * 2), 0, 0.09 * Math.sin(t * 1.9)); sayap.forEach((q, i) => (q.rotation.y = (i ? 1 : -1) * (0.35 + 0.4 * Math.sin(t * 4.2)))); b.scale.y = 1 + 0.012 * Math.sin(t * 2.2); } };
  };
  /* raja salju bermahkota */
  const buatRaja = (k, parent, pos) => { const B = bahan(k), T = k.THREE, g = hidup(k.group(parent, pos)); k.ball(0.4, B.salju, g, [0, 0.32, 0], 24).scale.y = 0.92; k.ball(0.27, B.salju, g, [0, 0.84, 0], 22); k.mesh(new T.TorusGeometry(0.2, 0.065, 8, 24), k.phys('#2b6f9e', { sheen: 1, roughness: 0.8 }), g, [0, 0.65, 0]).rotation.x = PI / 2; const c = k.cone(0.045, 0.24, k.phys('#ee7f2d', { roughness: 0.5 }), g, [0, 0.84, 0.36], 10); c.rotation.x = PI / 2; for (const s of [-1, 1]) { k.ball(0.032, '#1c1a26', g, [s * 0.095, 0.93, 0.235], 8); lonjong(k, [[s * 0.33, 0.45, 0.02], [s * 0.52, 0.6, 0.06], [s * 0.66, 0.8, 0.05]], [0.022, 0.018, 0.012], '#5a3a28', g, 6, 6); } for (let i = -2; i <= 2; i++) k.ball(0.017, '#1c1a26', g, [i * 0.045, 0.745 + i * i * 0.01, 0.25], 6); for (const y of [0.3, 0.45]) k.ball(0.034, B.emas, g, [0, y, 0.385], 8); k.cyl(0.18, 0.17, 0.1, B.emas, g, [0, 1.09, 0], 20); for (let i = 0; i < 7; i++) { const a = (i / 7) * PI * 2; k.cone(0.055, 0.15, B.emas, g, [Math.sin(a) * 0.155, 1.2, Math.cos(a) * 0.155], 6); k.ball(0.024, B.merah, g, [Math.sin(a) * 0.155, 1.29, Math.cos(a) * 0.155], 6); } lebur(k, g); return g; };

  /* percikan emas berpilin; faktor kuat 0..1 */
  const buatPercik = (k, n, parent, tinggi = 3.3, dot = 0.17) => { const T = k.THREE, r = k.rng(33), b = Array.from({ length: n }, () => [Math.floor(r() * 3) * 2.094 + r() * 0.7, r(), 0.88 + r() * 0.24, r() * 6.28, r()]), G = new T.BufferGeometry(); G.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); G.setAttribute('color', new T.BufferAttribute(new Float32Array(n * 4), 4)); const tex = k.canvasTex(64, 64, c => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.5)'); g.addColorStop(0.55, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(255,255,255,.95)'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i * PI) / 4, q = i % 2 ? 4 : 30; c.lineTo(32 + Math.cos(a) * q, 32 + Math.sin(a) * q); } c.fill(); }), p = new T.Points(G, new T.PointsMaterial({ map: tex, size: dot, vertexColors: true, transparent: true, depthWrite: false, toneMapped: false })); p.frustumCulled = false; parent.add(p);
    return (t, kuat, buka = 1) => { const P = G.attributes.position, C = G.attributes.color; b.forEach(([a, h, q, f, w], i) => { const y = (h + t * 0.09 * q) % 1, s = a + y * 6 + t * 0.6, R = (0.5 + 2.7 * (1 - y) ** 0.8) * q * buka; P.setXYZ(i, Math.sin(s) * R, y * tinggi, Math.cos(s) * R * 0.72 - 0.5); const l = kuat * Math.sin(PI * y) ** 0.6 * (0.55 + 0.45 * Math.sin(t * 5 + f)); C.setXYZW(i, 1, 0.68 + 0.18 * w, 0.16 + 0.3 * w, Math.min(1, l)); }); P.needsUpdate = C.needsUpdate = true; }; };

  /* ---------- halaman ---------- */
  const CERITA = ['Pada suatu malam Natal, ketika', 'salju turun tanpa suara, sebuah', 'buku tua terbuka dengan sendirinya.', 'Dari sela halamannya tumbuhlah', 'istana kecil, lengkap dengan', 'jembatan, menara, dan seekor naga', 'yang selalu kedinginan.'], CERITA2 = ['Naga itu tidak menyemburkan api.', 'Ia menyemburkan bintang, satu', 'untuk setiap orang yang namanya', 'disebut dalam doa malam itu.', 'Maka langit pun penuh cahaya,', 'dan tidak ada yang merasa', 'sendirian lagi.'];
  const halaman = (k, kiri, n = 0) => k.canvasTex(700, 980, (c, w, h) => {
    const g = c.createLinearGradient(kiri ? w : 0, 0, kiri ? 0 : w, 0); g.addColorStop(0, '#d3bd92'); g.addColorStop(0.1, '#ecdcb8'); g.addColorStop(0.3, KERTAS); g.addColorStop(1, '#f1e0bb'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.strokeStyle = '#b98a35'; c.lineWidth = 4; c.strokeRect(42, 42, w - 84, h - 84); c.lineWidth = 1.5; c.strokeRect(52, 52, w - 104, h - 104);
    c.fillStyle = '#4a2c22'; c.font = 'italic 500 33px Lora, serif'; c.textBaseline = 'alphabetic'; const isi = kiri ? CERITA : CERITA2;
    if (n % 2) { c.fillStyle = '#33608f'; c.beginPath(); c.roundRect(110, 110, w - 220, 330, 14); c.fill(); c.fillStyle = '#f3e7c4'; c.beginPath(); c.arc(w - 210, 190, 34, 0, 7); c.fill(); c.fillStyle = '#e8effa'; c.beginPath(); c.ellipse(w / 2, 450, 250, 70, 0, PI, 0); c.fill(); for (const [x, s] of [[200, 1], [270, 1.4], [440, 1.2]]) { c.fillStyle = '#2f7a5c'; for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(x, 270 + q * 34 * s - 40 * s + 60); c.lineTo(x + (22 + q * 9) * s, 330 + q * 34 * s); c.lineTo(x - (22 + q * 9) * s, 330 + q * 34 * s); c.fill(); } } c.fillStyle = '#4a2c22'; }
    c.textAlign = 'left'; const atas = n % 2 ? 520 : 150; isi.concat(n % 2 ? [] : isi.slice(0, 5)).forEach((s, i) => { if (n % 2 && i > 5) return; c.fillText(s, 100, atas + i * 58); });
    c.textAlign = 'center'; c.fillStyle = '#b98a35'; c.font = '500 28px Lora, serif'; c.fillText(String((kiri ? 24 : 25) + n * 2), w / 2, h - 70);
  });
  const kertasBelakang = k => k.canvasTex(1060, 880, (c, w, h) => { c.fillStyle = '#ead7ad'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b98a35'; c.lineWidth = 8; c.strokeRect(40, 40, w - 80, h - 80); c.fillStyle = '#c69a45'; c.beginPath(); k.starPts(150, 62, 8).forEach(([a, b]) => c.lineTo(w / 2 + a, h / 2 - b)); c.fill(); for (const x of [120, w - 120]) for (const y of [120, h - 120]) { c.beginPath(); k.starPts(42, 17, 6).forEach(([a, b]) => c.lineTo(x + a, y - b)); c.fill(); } });

  /* ---------- meja baca ---------- */
  const buatMeja = k => {
    const T = k.THREE, B = bahan(k); k.scene.background = new T.Color('#170d1c'); k.scene.fog = new T.Fog('#2c1a26', 22, 48);
    k.light({ key: '#ffe0b4', power: 1.9, from: [-6, 12, 7], sky: '#d8ccff', ground: '#5a3320', fill: 0.62, size: 9, env: 0.6, map: 2048 }); const tepi = new T.DirectionalLight('#8fb4ff', 1.1); tepi.position.set(7, 6, -8); k.scene.add(tepi);
    const kt = k.canvasTex(1024, 1024, (c, w, h) => { const r = k.rng(2); c.fillStyle = '#2b160e'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { c.fillStyle = ['#5b3320', '#643a24', '#532d1c'][i % 3]; c.fillRect(0, i * 171 + 2, w, 167); for (let j = 0; j < 16; j++) { const y = i * 171 + r() * 167; c.strokeStyle = `rgba(28,10,4,${0.08 + r() * 0.16})`; c.lineWidth = 1 + r() * 3; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(w * 0.3, y + 12, w * 0.7, y - 12, w, y); c.stroke(); } } }); kt.wrapS = kt.wrapT = T.RepeatWrapping; kt.repeat.set(2.5, 2.5);
    const mj = k.mesh(new T.CircleGeometry(19, 48), new T.MeshPhysicalMaterial({ map: kt, roughness: 0.45, clearcoat: 0.45, clearcoatRoughness: 0.35 }), k.scene, [0, -0.06, 0]); mj.rotation.x = -PI / 2; mj.castShadow = false;
    // alas beludru bersulam
    const al = k.canvasTex(1500, 960, (c, w, h) => { c.fillStyle = '#0f4a4a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d6a548'; c.lineWidth = 9; c.strokeRect(34, 34, w - 68, h - 68); c.lineWidth = 3; c.strokeRect(54, 54, w - 108, h - 108); const sal = (x, y, r) => { c.lineWidth = r * 0.09; c.lineCap = 'round'; for (let i = 0; i < 6; i++) { c.save(); c.translate(x, y); c.rotate((i * PI) / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r); for (const q of [0.45, 0.72]) { c.moveTo(0, -r * q); c.lineTo(r * 0.2, -r * (q + 0.18)); c.moveTo(0, -r * q); c.lineTo(-r * 0.2, -r * (q + 0.18)); } c.stroke(); c.restore(); } }; for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { c.strokeStyle = (i + j) % 2 ? '#d6a548' : '#4f9a94'; sal(130 + i * 155, 120 + j * 144, (i + j) % 2 ? 40 : 28); } });
    const bm = bintik(k, 256, 4000, 1, 2.4, 5); bm.repeat.set(6, 4); const at = k.rbox(13.2, 0.06, 8.6, 0.028, k.phys('#0f4a4a', { sheen: 1, sheenColor: '#59c0b4', roughness: 0.95 }), k.scene, [0, -0.03, 0.05]); const am = k.mesh(new T.PlaneGeometry(13.1, 8.5), new T.MeshPhysicalMaterial({ map: al, bumpMap: bm, bumpScale: 1.5, sheen: 0.8, sheenColor: '#59c0b4', roughness: 0.95 }), k.scene, [0, 0.004, 0.05]); am.rotation.x = -PI / 2; am.castShadow = false;
    // rak buku redup melingkar di belakang
    const rk = k.canvasTex(2048, 768, (c, w, h) => { const r = k.rng(12); c.fillStyle = '#1d0f16'; c.fillRect(0, 0, w, h); c.filter = 'blur(3px)'; for (let j = 0; j < 5; j++) { let x = 0; const y0 = j * 154; while (x < w) { const bw = 14 + r() * 24, bh = 84 + r() * 46; c.fillStyle = ['#4a2436', '#5b2f2a', '#2d3d52', '#335043', '#6b4a2c', '#43295a', '#6e3030'][Math.floor(r() * 7)]; if (r() > 0.09) { c.fillRect(x, y0 + 140 - bh, bw - 2, bh); c.fillStyle = 'rgba(226,176,74,.45)'; c.fillRect(x + 2, y0 + 140 - bh * 0.82, bw - 6, 4); c.fillRect(x + 2, y0 + 140 - bh * 0.2, bw - 6, 3); } x += bw; } c.fillStyle = '#3a2016'; c.fillRect(0, y0 + 140, w, 14); } for (let i = 0; i < 9; i++) { c.fillStyle = '#3a2016'; c.fillRect(i * 256 - 10, 0, 20, h); } c.filter = 'none'; const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(14,6,16,.75)'); g.addColorStop(0.5, 'rgba(14,6,16,.25)'); g.addColorStop(1, 'rgba(14,6,16,.6)'); c.fillStyle = g; c.fillRect(0, 0, w, h); }); rk.wrapS = T.RepeatWrapping; rk.repeat.set(2, 1);
    const dd = new T.Mesh(new T.CylinderGeometry(22, 22, 24, 48, 1, true), new T.MeshBasicMaterial({ map: rk, side: T.BackSide, fog: false, color: '#c9b6c4' })); dd.position.y = 5; k.scene.add(dd); const r = k.rng(9); for (let i = 0; i < 18; i++) k.halo(['#ffb75e', '#ff8f4e', '#ffe0a0', '#8fb8ff'][i % 4], 1 + r() * 1.5, k.scene, [(i - 8.5) * 1.75, 2 + r() * 10, -15 - r() * 3], 0.32).material.fog = false;
    // lilin
    const api = [[-5.9, -4.9, 1.7], [6.0, -4.7, 2.2], [6.95, -4.0, 1.3]].map(([x, z, h], i) => { const g = hidup(k.group(k.scene, [x, 0, z])); k.lathe([[0.62, 0], [0.66, 0.06], [0.6, 0.1], [0.2, 0.12], [0.12, 0.3], [0.2, 0.42], [0.36, 0.5], [0.36, 0.56], [0.001, 0.56]], B.emas, g, null, 32); k.lathe([[0.25, 0.5], [0.24, 0.5 + h], [0.2, 0.54 + h], [0.12, 0.5 + h], [0.001, 0.5 + h]], k.phys('#f3e3bf', { sheen: 0.4, roughness: 0.5, emissive: '#b8621e', emissiveIntensity: 0.18 }), g, null, 26); for (const a of [0.5, 2.2, 4.4]) lonjong(k, [[Math.sin(a) * 0.22, 0.52 + h, Math.cos(a) * 0.22], [Math.sin(a) * 0.26, 0.3 + h, Math.cos(a) * 0.26], [Math.sin(a) * 0.26, h - 0.1 * a, Math.cos(a) * 0.26]], [0.04, 0.04, 0.06], '#f3e3bf', g, 6, 8); k.cyl(0.012, 0.012, 0.14, '#241417', g, [0, 0.57 + h, 0], 6); lebur(k, g); const f = k.group(g, [0, 0.6 + h, 0]); const l1 = new T.Mesh(new T.LatheGeometry([[0.001, 0], [0.075, 0.08], [0.085, 0.16], [0.05, 0.3], [0.001, 0.46]].map(p => new T.Vector2(...p)), 16), new T.MeshBasicMaterial({ color: '#ffb347', toneMapped: false })); f.add(l1); const l2 = new T.Mesh(new T.LatheGeometry([[0.001, 0.03], [0.045, 0.09], [0.045, 0.16], [0.001, 0.3]].map(p => new T.Vector2(...p)), 12), new T.MeshBasicMaterial({ color: '#fff3c4', toneMapped: false })); l2.position.z = 0.05; f.add(l2); const hl = k.halo('#ffb050', 3.0, g, [0, 0.8 + h, 0.1], 0.45); return { f, hl, i }; });
    const cahaya = [k.bulb('#ffad5a', 8, 9, k.scene, [-5.6, 3.0, -4.0]), k.bulb('#ffad5a', 8, 9, k.scene, [5.8, 3.5, -3.8])];
    // botol tinta dan pena bulu, kacamata, tumpukan buku, ranting cemara
    const g = k.group(), tb = k.phys('#1f4f86', { clearcoat: 1, clearcoatRoughness: 0.05, roughness: 0.1 }); k.lathe([[0.001, 0], [0.42, 0], [0.48, 0.08], [0.46, 0.4], [0.2, 0.55], [0.19, 0.68], [0.25, 0.7], [0.25, 0.78], [0.15, 0.78], [0.15, 0.6]], tb, g, [6.35, 0, -1.9], 28); k.mesh(new T.TorusGeometry(0.21, 0.03, 6, 24), B.emas, g, [6.35, 0.62, -1.9]).rotation.x = PI / 2;
    const pn = k.group(g, [6.35, 0.55, -1.9]); pn.rotation.set(-0.15, 0.2, -0.38); lonjong(k, [[0, 0, 0], [0, 0.9, 0], [0.06, 1.8, 0], [0.24, 2.6, 0]], [0.018, 0.026, 0.02, 0.008], '#fbf3e0', pn, 14, 8); const bl = new T.Shape(); bl.moveTo(0, 0.75); bl.quadraticCurveTo(0.42, 1.3, 0.34, 2.05); bl.lineTo(0.42, 2.1); bl.quadraticCurveTo(0.42, 2.5, 0.25, 2.72); bl.quadraticCurveTo(-0.15, 2.3, -0.2, 1.7); bl.lineTo(-0.27, 1.62); bl.quadraticCurveTo(-0.27, 1.1, 0, 0.75); k.cut(bl, 0.02, k.phys('#e9e1f4', { sheen: 1, sheenColor: '#ffffff', roughness: 0.8 }), pn, null, 0.008);
    const km = k.group(g, [5.0, 0.03, 4.75]); km.rotation.y = 0.25; for (const s of [-1, 1]) { const c = k.mesh(new T.TorusGeometry(0.42, 0.04, 8, 32), B.emas, km, [s * 0.52, 0.42, 0]); c.rotation.x = -0.22; k.tube([[s * 0.94, 0.5, 0], [s * 1.0, 0.42, -0.5], [s * 0.96, 0.05, -1.25]], 0.03, B.emas, km, 14); } k.tube([[-0.12, 0.5, 0], [0, 0.57, 0.02], [0.12, 0.5, 0]], 0.03, B.emas, km, 8);
    [[-7.7, 0, -3.0, 3.0, 0.62, 2.2, '#7a2430', 0.2], [-7.6, 0.62, -3.05, 2.7, 0.5, 2.0, '#22566b', -0.1], [-7.7, 1.12, -3.0, 2.4, 0.42, 1.8, '#c08a34', 0.3]].forEach(([x, y, z, w, h, d, m, ry]) => { const q = k.group(g, [x, y, z]); q.rotation.y = ry; const c = k.phys(m, { clearcoat: 0.3, roughness: 0.55 }); k.rbox(w, 0.07, d, 0.03, c, q, [0, 0.035, 0]); k.rbox(w, 0.07, d, 0.03, c, q, [0, h - 0.035, 0]); k.rbox(w, h, 0.08, 0.035, c, q, [0, h / 2, d / 2 - 0.02]); k.box(w - 0.16, h - 0.12, d - 0.1, '#e9d6a8', q, [0, h / 2, -0.03]); for (const s of [-1, 1]) k.rbox(0.07, h + 0.02, 0.1, 0.02, B.emas, q, [s * w * 0.33, h / 2, d / 2]); });
    for (const [x, z, a] of [[-6.3, 4.6, 0.4], [-6.9, 3.7, -0.5]]) { const q = k.group(g, [x, 0.03, z]); q.rotation.y = a; k.cyl(0.03, 0.04, 2.0, '#5a3826', q, [0, 0.05, 0], 6).rotation.z = PI / 2; const rr = k.rng(3); for (let i = 0; i < 70; i++) { const c = k.cone(0.022, 0.46, i % 3 ? '#2f6e4e' : '#3f8560', q, [-0.95 + i * 0.026, 0.09, 0], 4), s = i % 2 ? 1 : -1; c.rotation.set(s * (PI / 2 - 0.2), 0, -0.85, 'YXZ'); c.position.z = s * 0.16; c.position.y += rr() * 0.12; } for (let i = 0; i < 3; i++) k.ball(0.11, k.phys('#c92b36', { clearcoat: 1 }), q, [0.75 + (i % 2) * 0.2, 0.13, (i - 1) * 0.17], 14); } lebur(k, g);
    return { tik(t) { api.forEach(({ f, hl, i }) => { const u = Math.sin(t * 9 + i * 2) * 0.05 + Math.sin(t * 5.3 + i) * 0.06; f.scale.set(1 - u * 0.6, 1 + u, 1 - u * 0.6); f.rotation.z = 0.07 * Math.sin(t * 3.1 + i * 2); hl.material.opacity = 0.42 + u * 0.8; }); cahaya.forEach((c, i) => (c.intensity = 8 + 0.9 * Math.sin(t * 7 + i * 2) * Math.sin(t * 3))); } };
  };

  Kartu.register({
    id: 'dongeng', name: 'Buku Dongeng', opening: 'Buku tua terbuka, istana salju tumbuh', tune: 'tannen', bg: '#24142f', img: 'img/dongeng.jpg',
    defaults: { to: 'Untuk Putri kecilku', message: 'Pada suatu Natal, ada anak yang sangat disayangi ayahnya. Cerita ini tentang kamu, dan belum tamat.', from: 'Dari Ayah, pembaca setiamu' },

    cover(c, w) {
      const g = c.createLinearGradient(0, 40, 0, 190); g.addColorStop(0, '#fff0bf'); g.addColorStop(0.5, '#f0c25c'); g.addColorStop(1, '#d9982f');
      c.textAlign = 'center'; c.shadowColor = 'rgba(16,4,32,.85)'; c.shadowBlur = 9; c.shadowOffsetY = 4; c.fillStyle = g; c.font = '58px "Yeseva One", Georgia, serif'; c.fillText('Dongeng', w / 2, 98); c.font = '72px "Yeseva One", Georgia, serif'; c.fillText('Natal', w / 2, 163);
    },

    poster(k) {
      pakaiKotakHemat(k, 40, 28); const T = k.THREE, B = bahan(k); k.scene.background = new T.Color('#120818');
      k.light({ key: '#ffe6c2', power: 2.3, from: [-5, 7, 9], sky: '#cfd6ff', ground: '#4a2a4a', fill: 0.6, size: 7, env: 0.75, map: 2048 });
      // papan kulit berjendela lengkung
      const s = new T.Shape(); s.moveTo(-3.2, -4.2); s.lineTo(3.2, -4.2); s.lineTo(3.2, 4.2); s.lineTo(-3.2, 4.2); s.closePath(); const lub = new T.Path(), JW = 1.88, JB = -2.9, JT = -0.72; lub.moveTo(-JW, JB - 0.12); lub.lineTo(-JW, JT); lub.absarc(0, JT, JW, PI, 0, true); lub.lineTo(JW, JB - 0.12); lub.closePath(); s.holes.push(lub); const pp = k.cut(s, 0.3, B.kulit, k.scene, [0, 0, -0.17], 0.05); { const uv = pp.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.5, uv.getY(i) * 0.5); }
      const lk = d => { const a = [[-JW - d, JB - d, 0]]; a.push([-JW - d, (JB + JT) / 2, 0]); for (let i = 0; i <= 20; i++) { const q = PI - (i / 20) * PI; a.push([Math.cos(q) * (JW + d), JT + Math.sin(q) * (JW + d), 0]); } a.push([JW + d, (JB + JT) / 2, 0], [JW + d, JB - d, 0]); return a; }, g = k.group(k.scene, [0, 0, 0.05]);
      const pl = k.tube(lk(0.06), 0.085, B.emas, g, 120); pl.geometry.computeVertexNormals(); k.tube(lk(0.24), 0.028, B.emas, g, 120); k.rbox(2 * JW + 0.62, 0.17, 0.86, 0.06, B.emas, g, [0, JB - 0.1, 0.2]); k.rbox(2 * JW + 0.4, 0.12, 0.8, 0.055, B.salju, g, [0, JB, 0.18]); for (let i = 0; i < 23; i++) { const q = PI - (i / 22) * PI; k.ball(0.04, B.emas, g, [Math.cos(q) * (JW + 0.38), JT + Math.sin(q) * (JW + 0.38), 0], 12); }
      // bingkai tepi dan siku emas
      for (const [w, h, r] of [[4.62, 6.62, 0.035], [4.4, 6.4, 0.018]]) for (const q of [-1, 1]) { k.rbox(w, r * 2, r * 2, r * 0.8, B.emas, g, [0, (q * h) / 2, 0]); k.rbox(r * 2, h, r * 2, r * 0.8, B.emas, g, [(q * w) / 2, 0, 0]); }
      for (const x of [-1, 1]) for (const y of [-1, 1]) { const q = k.group(g, [x * 2.42, y * 3.42, 0.02]); q.scale.set(-x, -y, 1); const f = new T.Shape(); f.moveTo(0, 0); f.lineTo(0.92, 0); f.quadraticCurveTo(0.84, 0.2, 0.6, 0.2); f.quadraticCurveTo(0.56, 0.42, 0.38, 0.38); f.quadraticCurveTo(0.42, 0.56, 0.2, 0.6); f.quadraticCurveTo(0.2, 0.84, 0, 0.92); f.closePath(); k.cut(f, 0.06, B.emas, q, null, 0.025); const pm = k.ball(0.105, k.phys(x * y > 0 ? '#c4283a' : '#1f8f74', { clearcoat: 1, clearcoatRoughness: 0.05, roughness: 0.12 }), q, [0.21, 0.21, 0.07], 20); pm.scale.z = 0.7; k.mesh(new T.TorusGeometry(0.115, 0.022, 8, 24), B.emas, q, [0.21, 0.21, 0.055]); k.ball(0.036, B.emas, q, [0.55, 0.09, 0.06], 10); k.ball(0.036, B.emas, q, [0.09, 0.55, 0.06], 10); }
      // diorama di dalam jendela
      k.plane(12, 10, k.canvasTex(600, 500, (c, w, h) => { const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#0d1747'); q.addColorStop(0.45, '#3a4b9c'); q.addColorStop(0.75, '#c98aa8'); q.addColorStop(1, '#f5bd8c'); c.fillStyle = q; c.fillRect(0, 0, w, h); const r = k.rng(3); c.fillStyle = '#fff'; for (let i = 0; i < 130; i++) { c.globalAlpha = 0.3 + r() * 0.6; c.beginPath(); c.arc(r() * w, r() * h * 0.6, 0.5 + r() * 1.1, 0, 7); c.fill(); } }), k.scene, [0, 0.4, -6.5]); const bl = new T.Mesh(new T.CircleGeometry(0.62, 40), new T.MeshBasicMaterial({ color: '#fff1cf', toneMapped: false })); bl.position.set(1.35, 1.35, -6.3); k.scene.add(bl); k.halo('#ffe0b0', 3.4, k.scene, [1.35, 1.35, -6.2], 0.4);
      const di = k.group(k.scene, [0, JB + 0.02, -2.15]); k.box(3.7, 0.12, 5.0, B.salju, di, [0, -0.045, 0.0]); k.box(7, 0.4, 3.6, B.salju, di, [0, -0.2, -0.1]); k.ball(1, B.salju, di, [0, -0.2, 0.2], 36).scale.set(3.2, 0.36, 1.7); const is = k.group(di, [-0.25, 0.1, -0.6]); is.scale.setScalar(0.96); buatIstana(k, is, false).kibar.forEach((m, i) => kibarkan(m, i)); const ng = buatNaga(k, di, [0.86, 0.03, 2.18]); ng.g.scale.setScalar(0.92); ng.g.rotation.y = -0.38; ng.gerak(0.9); 
      instans(k, (q) => cemara('#2c6a58', '#d5e2f5', 5, 20)(q, k), [[-1.55, 0.05, 1.75, 0.62, 0], [-1.98, 0.05, 1.2, 0.85, 1], [-1.1, 0.0, 1.95, 0.4, 2], [2.05, 0.1, 0.7, 0.75, 2]], undefined, di);
      const pc = buatPercik(k, 90, di, 3.6, 0.2); pc(3, 0.9, 0.7); k.bulb('#ffb765', 7, 5, k.scene, [0.2, -1.4, -0.9]); k.bulb('#ffd9a0', 4, 4, k.scene, [1.6, 0.0, 1.6]); const rim = new T.DirectionalLight('#9fc0ff', 1.6); rim.position.set(4, 5, -7); k.scene.add(rim); k.snow(60, [4, 5, 2], [0, -0.6, -1.2], { dot: 0.05, seed: 5 });
      return { shots: [{ t: 0, look: [0, 0, 0], dir: [0.0, 0.02, 1], fit: [4.98, 6.97] }], update() {} };
    },

    build(k) {
      pakaiKotakHemat(k); const T = k.THREE, { seg, E, lerp, clamp } = k, B = bahan(k), meja = buatMeja(k);
      const buku = k.group(), LP = 4.76, TP = 6.68, TB = 0.8, SP = TB + 0.1, NS = 7;                                    // LP lebar halaman, TB tebal kertas, SP lebar punggung
      const papanKulit = (g, x) => { k.rbox(5, 0.1, 7, 0.045, B.kulit, g, [x, 0, 0]); };
      const blk = k.group(buku, [0, 0.05, 0]); papanKulit(blk, 2.5); const ujung = tex => new T.MeshStandardMaterial({ map: tex, roughness: 0.85 });
      const marmer = k.canvasTex(500, 700, (c, w, h) => { c.fillStyle = '#6d3f8f'; c.fillRect(0, 0, w, h); const r = k.rng(8); for (let i = 0; i < 46; i++) { c.strokeStyle = ['#e2b04a', '#a873c4', '#3a1d5c', '#d98fae'][i % 4]; c.lineWidth = 3 + r() * 7; c.beginPath(); for (let x = -10; x <= w + 10; x += 12) c.lineTo(x, i * 16 + 14 * Math.sin(x * 0.025 + i * 0.35) + 8 * Math.sin(x * 0.07 + i)); c.stroke(); } });
      const dalamBlk = k.mesh(new T.PlaneGeometry(4.9, 6.9), ujung(marmer), blk, [2.5, 0.052, 0], false); dalamBlk.rotation.x = -PI / 2; dalamBlk.receiveShadow = true;
      const punggung = k.group(buku, [0, 0.05, 0]); k.rbox(0.1, SP, 7, 0.045, B.kulit, punggung, [0, SP / 2, 0]); for (const z of [-2.6, -1.3, 0, 1.3, 2.6]) k.rbox(0.15, SP * 0.92, 0.14, 0.05, B.emas, punggung, [0, SP / 2, z]); lebur(k, punggung);
      const depan = k.group(buku), dp = k.group(depan); papanKulit(dp, 2.5); const ck = k.plane(5, 7, k.coverTex, depan, [2.5, 0.056, 0]); ck.rotation.x = -PI / 2; const dl = k.mesh(new T.PlaneGeometry(4.9, 6.9), ujung(marmer), depan, [2.5, -0.053, 0], false); dl.rotation.x = PI / 2; dl.receiveShadow = true;

      /* blok kertas: profil atas melengkung ke lipatan, tepi bersepuh emas */
      const garis = k.canvasTex(8, 256, (c, w, h) => { for (let i = 0; i < 128; i++) { c.fillStyle = i % 2 ? '#e8bd5e' : ['#c8952f', '#b98428', '#d6a544'][i % 3]; c.fillRect(0, i * 2, w, 2); } }), sepuh = new T.MeshStandardMaterial({ map: garis, metalness: 0.75, roughness: 0.32, side: T.DoubleSide }), KOL = 16, u2x = i => (i / KOL) ** 1.7;
      const profil = (x, h, c) => h * (1 - c * Math.exp(-x / 0.42)) + 0.05 * c * Math.sin(Math.min(1, x / LP) * PI);
      const blok = (sgn, tex) => {
        const at = new T.PlaneGeometry(1, 1, KOL, 1), sd = new T.BufferGeometry(), n = KOL + 1, P = new Float32Array(n * 4 * 3 + 12), U = new Float32Array((n * 4 + 4) * 2), I = []; for (let q = 0; q < 2; q++) for (let i = 0; i < KOL; i++) { const a = q * n * 2 + i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const e = n * 4; I.push(e, e + 1, e + 2, e + 1, e + 3, e + 2);
        for (let q = 0; q < 2; q++) for (let i = 0; i < n; i++) { U.set([i / KOL, 0, i / KOL, 1], (q * n * 2 + i * 2) * 2); } U.set([0, 0, 0, 1, 1, 0, 1, 1], e * 2); sd.setAttribute('position', new T.BufferAttribute(P, 3)); sd.setAttribute('uv', new T.BufferAttribute(U, 2)); sd.setIndex(I);
        const g = k.group(buku), ma = k.mesh(at, new T.MeshStandardMaterial({ map: tex, roughness: 0.9, side: T.DoubleSide }), g), ms = k.mesh(sd, sepuh, g); ma.frustumCulled = ms.frustumCulled = false;
        return { g, atur(h, c) { g.visible = h > 0.012; const A = at.attributes.position; for (let j = 0; j < 2; j++) for (let i = 0; i <= KOL; i++) { const s = u2x(sgn > 0 ? i : KOL - i), x = s * LP; A.setXYZ(j * n + i, sgn * x, profil(x, h, c), (j ? 0.5 : -0.5) * TP); at.attributes.uv.setX(j * n + i, sgn > 0 ? s : 1 - s); } A.needsUpdate = true; at.attributes.uv.needsUpdate = true; at.computeVertexNormals();
          for (let q = 0; q < 2; q++) for (let i = 0; i < n; i++) { const x = u2x(i / KOL) * LP, z = (q ? 0.5 : -0.5) * TP, a = (q * n * 2 + i * 2) * 3; P.set([sgn * x, 0, z, sgn * x, profil(x, h, c), z], a); } P.set([sgn * LP, 0, -TP / 2, sgn * LP, profil(LP, h, c), -TP / 2, sgn * LP, 0, TP / 2, sgn * LP, profil(LP, h, c), TP / 2], e * 3); sd.attributes.position.needsUpdate = true; sd.computeVertexNormals(); } };
      };
      const kanan = blok(1, halaman(k, false, 0)), kiri = blok(-1, halaman(k, true, 0));
      /* lembar yang dibalik: sudut tiap ruas berbeda sehingga kertas benar-benar melengkung */
      const RS = 26, texD = [halaman(k, false, 1), halaman(k, false, 0)].map(m => m), texB = [halaman(k, true, 1), halaman(k, true, 0)], lembar = Array.from({ length: NS }, (_, i) => {
        const g1 = new T.PlaneGeometry(1, 1, RS, 1), g2 = g1.clone(); g2.setAttribute('position', g1.attributes.position); g2.setAttribute('normal', g1.attributes.normal); const uv = g2.attributes.uv; for (let j = 0; j < uv.count; j++) uv.setX(j, 1 - uv.getX(j)); const q = k.group(buku); const a = k.mesh(g1, new T.MeshStandardMaterial({ map: texD[i % 2], roughness: 0.9, side: T.FrontSide }), q), b = k.mesh(g2, new T.MeshStandardMaterial({ map: texB[i % 2], roughness: 0.9, side: T.BackSide }), q); b.castShadow = false; a.frustumCulled = b.frustumCulled = false;
        return { q, at: 1.75 + i * 0.17, atur(p, hk, hr, c) {
          const tumpuk = lerp(NS - i, i + 1, p) * 0.009;
          const P = g1.attributes.position, N = g1.attributes.normal, L = 0.62, d = LP / RS; let x = 0, y = lerp(profil(0, hr, c), profil(0, hk, c), p) + tumpuk; const lepas = Math.sin(PI * p) ** 0.5; for (let i2 = 0; i2 <= RS; i2++) { const u = i2 / RS, a = PI * E.sine(clamp(p * (1 + L) - L * (1 - u) ** 1.3)) + 0.5 * Math.sin(PI * p) * Math.sin(PI * u) * (p < 0.5 ? -0.35 : 0.35); if (i2) { x += Math.cos(a) * d; y += Math.sin(a) * d; } const dasar = profil(Math.abs(x), x >= 0 ? hr : hk, c) + tumpuk, yy = Math.max(dasar, lerp(dasar, y, lepas)); for (let j = 0; j < 2; j++) { P.setXYZ(j * (RS + 1) + i2, x, yy, (j ? 0.5 : -0.5) * TP); N.setXYZ(j * (RS + 1) + i2, -Math.sin(a), Math.cos(a), 0); } } P.needsUpdate = N.needsUpdate = true;
        } };
      });

      /* ---------- isi yang tumbuh ---------- */
      const Y0 = 0.52, dunia = k.group(k.scene, [0, Y0, 0]), istana = buatIstana(k, dunia), naga = buatNaga(k, dunia, [1.95, 0.02, 1.35]), raja = buatRaja(k, dunia, [-1.95, 0.0, 1.45]), rimba = k.group(dunia);
      instans(k, q => cemara('#2c6a58', '#d5e2f5', 5, 13)(q, k), [[-3.0, -0.02, 0.5, 0.62, 0], [-3.55, -0.02, -0.4, 0.85, 1], [-2.75, -0.02, 1.0, 0.42, 2], [3.15, -0.02, 0.2, 0.6, 2], [3.7, -0.02, -0.7, 0.88, 3], [-4.1, -0.02, 0.6, 0.6, 1.4], [4.15, -0.02, 0.4, 0.55, 0.4], [-1.3, 0.05, -2.55, 0.8, 2], [1.35, 0.05, -2.6, 0.8, 0]], undefined, rimba);
      const percik = buatPercik(k, 210, dunia, 3.3, 0.42); const lampuIstana = k.bulb('#ffb765', 0, 6, dunia, [0, 1.3, 1.6]);

      /* halaman perkamen besar: berdiri dari buku lalu naik di atas dua tiang emas */
      const PW = 5.4, PH = 4.7, engsel = k.group(k.scene, [0, Y0, -2.95]), hal = k.group(engsel), hb = k.group(hal, [0, PH / 2, 0]); k.rbox(PW + 0.1, PH + 0.06, 0.05, 0.02, k.mat('#e3cc97'), hb, [0, 0, -0.035]); const blkP = k.plane(PW, PH, kertasBelakang(k), hb, [0, 0, -0.065], { lit: true }); blkP.rotation.y = PI;
      for (const s of [-1, 1]) { const r = k.cyl(0.17, 0.17, PW + 0.1, k.mat('#ecd9ae'), hb, [0, (s * PH) / 2 + s * 0.08, 0.02], 22); r.rotation.z = PI / 2; for (const q of [-1, 1]) { const c = k.lathe([[0.001, 0], [0.2, 0.0], [0.2, 0.06], [0.09, 0.1], [0.15, 0.2], [0.1, 0.3], [0.001, 0.34]], B.emas, hb, [q * (PW / 2 + 0.04), (s * PH) / 2 + s * 0.08, 0.02], 20); c.rotation.z = (-q * PI) / 2; } } lebur(k, hb);
      const tiang = k.group(engsel); for (const s of [-1, 1]) { k.cyl(0.06, 0.06, 1, B.emas, tiang, [s * 2.15, 0.5, -0.1], 14); } lebur(k, tiang);
      k.message(PW, PH, { px: 1500, bg: '#fbeecd', ink: '#38203a', accent: '#8c2350', pad: 0.125, decor(c, w, h) {
        const r = k.rng(6); for (let i = 0; i < 70; i++) { c.fillStyle = `rgba(150,100,45,${0.02 + r() * 0.045})`; c.beginPath(); c.ellipse(r() * w, r() * h, 10 + r() * 80, 6 + r() * 34, r() * 3, 0, 7); c.fill(); } for (const [y0, y1] of [[0, 70], [h, h - 70]]) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, 'rgba(110,65,30,.4)'); g.addColorStop(1, 'rgba(110,65,30,0)'); c.fillStyle = g; c.fillRect(0, Math.min(y0, y1), w, 70); }
        c.strokeStyle = '#b98a35'; c.lineWidth = 7; c.strokeRect(46, 60, w - 92, h - 120); c.lineWidth = 2.5; c.strokeRect(60, 74, w - 120, h - 148); for (const [x, y, a, b] of [[46, 60, 1, 1], [w - 46, 60, -1, 1], [46, h - 60, 1, -1], [w - 46, h - 60, -1, -1]]) { c.save(); c.translate(x, y); c.scale(a, b); c.fillStyle = '#8c2350'; c.beginPath(); c.moveTo(0, 0); c.lineTo(92, 0); c.quadraticCurveTo(74, 30, 42, 28); c.quadraticCurveTo(44, 46, 28, 42); c.quadraticCurveTo(30, 74, 0, 92); c.closePath(); c.fill(); c.fillStyle = '#f0c25c'; c.beginPath(); c.arc(21, 21, 9, 0, 7); c.fill(); c.restore(); }
      } }, hb, [0, 0, 0.0]).material.fog = false;
      const salju = k.snow(150, [13, 9, 8], [0, 5, -0.5], { speed: 0.45, dot: 0.065 }), semburat = k.halo('#ffcf7a', 7, dunia, [0, 0.6, -0.2], 0);

      const awal = [{ t: 0, look: [0, 1.0, 0], dir: [0, 1, 0.1], fit: [5.75, 7.65] }, { t: 0.95, look: [0, 1.0, 0], dir: [0, 1, 0.1], fit: [5.75, 7.65] }];
      return {
        duration: 7.6, sway: 0.05,
        shots: k.portrait
          ? [...awal, { t: 2.5, look: [-0.3, 0.9, 0], dir: [0.45, 0.75, 1], fit: [7.6, 9] }, { t: 4.5, look: [0.2, 1.7, -0.3], dir: [0.4, 0.42, 1], fit: [5.6, 8] }, { t: 7.0, look: [0, 4.3, -0.9], dir: [0, 0.23, 1], fit: [6.7, 9.6] }]
          : [...awal, { t: 2.5, look: [-0.2, 0.9, 0], dir: [0.45, 0.72, 1], fit: [10.6, 7.4] }, { t: 4.5, look: [0.1, 1.6, -0.3], dir: [0.42, 0.42, 1], fit: [7.6, 5.6] }, { t: 7.0, look: [0, 4.16, -0.9], dir: [0, 0.23, 1], fit: [9, 9.65] }],
        update(t) {
          meja.tik(t);
          // sampul berayun di punggung, punggung ikut rebah
          const al = PI * seg(t, 0.7, 2.0, E.io), be = (PI / 2) * seg(t, 1.0, 2.0, E.io), geser = seg(t, 0.8, 2.1, E.io), hx = -Math.sin(be) * SP, hy = 0.05 + Math.cos(be) * SP; buku.position.x = lerp(-2.5, SP / 2, geser); punggung.rotation.z = be; depan.position.set(hx, hy, 0); depan.rotation.z = al;
          // lembar demi lembar
          const maju = lembar.map(l => seg(t, l.at, l.at + 0.95, E.lin)), jatuh = maju.reduce((a, p) => a + seg(p, 0.75, 1, E.sine), 0) / NS, angkat = maju.reduce((a, p) => a + seg(p, 0, 0.25, E.sine), 0) / NS, hr = TB * (1 - 0.48 * angkat), hk = TB * 0.48 * jatuh, c = 0.55 * seg(t, 1.5, 3.2, E.sine), px = -SP / 2 * geser;
          kanan.g.position.set(px - 0.02, 0.1, 0); kiri.g.position.set(px + 0.02, 0.1, 0); kanan.atur(hr, c); kiri.atur(hk, c * 0.8); lembar.forEach((l, i) => { const p = maju[i]; l.q.visible = p > 0 && p < 1; l.q.position.set(px, 0.1, 0); if (l.q.visible) l.atur(E.sine(p), hk, hr, c); });
          // perkamen berdiri lalu naik
          const diri = seg(t, 3.35, 4.3, E.io), naik = seg(t, 4.05, 5.6, E.io); engsel.visible = t > 3.3; hal.rotation.x = (PI / 2 - 0.02) * (1 - diri) * 1; hal.position.y = 3.12 * naik; hal.scale.setScalar(lerp(0.86, 1, diri)); tiang.scale.y = Math.max(0.001, hal.position.y + 0.1); hb.rotation.x = 0.012 * Math.sin(t * 1.3) * naik;
          // istana tumbuh
          dunia.visible = t > 3.5; const T0 = 3.75; for (const { g, at } of istana.bagian) { const p = seg(t, T0 + at, T0 + at + 1.15, E.spring), s = Math.max(0.0001, p); g.scale.set(lerp(0.55, 1, clamp(p * 1.4)) * (p > 0 ? 1 : 0.0001), s, lerp(0.55, 1, clamp(p * 1.4)) * (p > 0 ? 1 : 0.0001)); }
          istana.kibar.forEach((m, i) => kibarkan(m, t + i * 0.7)); rimba.scale.setScalar(Math.max(0.0001, seg(t, 4.5, 5.6, E.spring))); raja.scale.setScalar(Math.max(0.0001, 0.92 * seg(t, 5.0, 6.0, E.spring))); raja.rotation.set(0, 0.22 + 0.1 * Math.sin(t * 0.9), 0.05 * Math.sin(t * 1.7));
          const ng = seg(t, 5.05, 6.2, E.spring); naga.g.scale.setScalar(Math.max(0.0001, 1.05 * ng)); naga.g.rotation.y = -0.32 + (1 - ng) * 2.5; naga.g.position.y = 0.02 + 0.8 * Math.sin(PI * seg(t, 5.05, 6.1, E.lin)); naga.gerak(t); lampuIstana.intensity = 3 * seg(t, 4.6, 6);
          percik(t, seg(t, 3.5, 4.2) * lerp(1.3, 1, seg(t, 6, 7.5)), seg(t, 3.5, 5, E.out)); semburat.material.opacity = 0.2 * seg(t, 3.4, 4.0) * (1 - seg(t, 4.6, 6.2)) + 0.05; salju.material.opacity = 0.9 * seg(t, 4.2, 6);
        }
      };
    }
  });
})();
