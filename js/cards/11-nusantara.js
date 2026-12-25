/* Natal Nusantara: sampul anyaman bambu terurai bilah demi bilah, lalu tampak tongkonan, nyiur, dan pohon Natal bambu saat senja. */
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
  const MERAH = '#b0341f', KUNING = '#e8ab3e', PUTIH = '#f6e8cc', HITAM = '#261712';
  /* ---------- motif: ukiran Toraja dan batik kawung ---------- */
  const ukir = (c, w, h, sel = 64) => {
    c.fillStyle = HITAM; c.fillRect(0, 0, w, h); c.lineCap = 'round';
    for (let j = 0; j < h / sel; j++) for (let i = 0; i < w / sel; i++) {
      const x = (i + 0.5) * sel, y = (j + 0.5) * sel, q = sel / 2 - 4, m = (i + j * 2) % 3; c.fillStyle = m === 1 ? '#8e2817' : HITAM; c.fillRect(x - q, y - q, q * 2, q * 2); c.strokeStyle = KUNING; c.lineWidth = sel * 0.035; c.strokeRect(x - q, y - q, q * 2, q * 2);
      if (m === 0) { for (let a = 0; a < 12; a++) { c.save(); c.translate(x, y); c.rotate(a * Math.PI / 6); c.fillStyle = a % 2 ? MERAH : KUNING; c.beginPath(); c.moveTo(-q * 0.14, -q * 0.42); c.lineTo(0, -q * 0.9); c.lineTo(q * 0.14, -q * 0.42); c.fill(); c.restore(); } for (const [f, z] of [[0.42, PUTIH], [0.3, MERAH], [0.15, KUNING]]) { c.fillStyle = z; c.beginPath(); c.arc(x, y, q * f, 0, 7); c.fill(); } }
      else for (const s of [-1, 1]) { c.strokeStyle = m === 1 ? PUTIH : KUNING; c.lineWidth = sel * 0.055; c.beginPath(); for (let t = 0; t < 40; t++) { const a = t * 0.27 + (s > 0 ? 0 : Math.PI), R = q * 0.46 * (1 - t / 42); c.lineTo(x + s * q * 0.46 + Math.cos(a) * R * s, y + Math.sin(a) * R * 1.4); } c.stroke(); }
    }
  };
  const kawung = (dasar, kelopak, isi) => (c, w, h) => { const s = w / 4; c.fillStyle = dasar; c.fillRect(0, 0, w, h); for (let j = 0; j <= 8; j++) for (let i = 0; i <= 8; i++) { if ((i + j) % 2) continue; const x = i * s / 2, y = j * s / 2; for (let a = 0; a < 4; a++) { c.save(); c.translate(x, y); c.rotate(a * Math.PI / 2 + Math.PI / 4); c.fillStyle = kelopak; c.beginPath(); c.ellipse(0, -s * 0.33, s * 0.15, s * 0.25, 0, 0, 7); c.fill(); c.fillStyle = isi; c.beginPath(); c.ellipse(0, -s * 0.33, s * 0.05, s * 0.13, 0, 0, 7); c.fill(); c.restore(); } c.fillStyle = kelopak; c.beginPath(); c.arc(x, y, s * 0.05, 0, 7); c.fill(); } };

  /* ---------- langit senja, laut, pulau ---------- */
  const alam = (k, A, matahari = 0) => {
    const T = k.THREE, r = k.rng(17), PI = Math.PI; k.scene.fog = new T.Fog('#e88a5a', 26, 74);
    const MU = 0.5 - matahari;                                               // letak matahari pada tekstur langit
    A.kubah(k.canvasTex(4096, 2048, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h * 0.5); g.addColorStop(0, '#2b1c5c'); g.addColorStop(0.42, '#6a2f78'); g.addColorStop(0.66, '#c14a6e'); g.addColorStop(0.84, '#f2834f'); g.addColorStop(1, '#ffc466'); c.fillStyle = g; c.fillRect(0, 0, w, h * 0.5); c.fillStyle = '#7a3a5c'; c.fillRect(0, h * 0.5, w, h);
      const mx = w * MU, my = h * 0.482, s = c.createRadialGradient(mx, my, 10, mx, my, 560); s.addColorStop(0, 'rgba(255,238,170,1)'); s.addColorStop(0.12, 'rgba(255,214,120,.75)'); s.addColorStop(0.45, 'rgba(255,170,90,.3)'); s.addColorStop(1, 'rgba(255,140,80,0)'); c.fillStyle = s; c.fillRect(mx - 600, my - 600, 1200, 1200); c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(mx, my, 46, 0, 7); c.fill();
      for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(255,236,214,${0.3 + r() * 0.5})`; c.beginPath(); c.arc(r() * w, h * (0.1 + r() * 0.2), 0.8 + r(), 0, 7); c.fill(); }
      A.kabur(c, w, h, 7, c => { for (let i = 0; i < 46; i++) { const x = r() * w, y = h * (0.3 + r() * 0.15), L = 110 + r() * 300; for (let j = 0; j < 5; j++) { const xx = x + (r() - 0.5) * L, yy = y + (r() - 0.5) * 20, W = L * (0.2 + r() * 0.3), H = 7 + r() * 13; c.fillStyle = 'rgba(255,196,140,.5)'; c.beginPath(); c.ellipse(xx, yy + 5, W, H, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(150,62,112,.42)'; c.beginPath(); c.ellipse(xx, yy - 3, W * 0.96, H * 0.9, 0, 0, 7); c.fill(); } } });
      for (const [warna, dasar, tg, n, sd] of [['#d9705f', 0, 56, 9, 3], ['#93436c', 0, 50, 13, 8]]) { const q = k.rng(sd), gr = c.createLinearGradient(0, h * 0.5 - tg * 1.5, 0, h * 0.5); gr.addColorStop(0, warna); gr.addColorStop(1, dasar || '#f0a070'); c.fillStyle = gr; for (let i = 0; i < n; i++) { const x = (i + q() * 0.8) * w / n, W = 150 + q() * 190, H = tg * (0.6 + q() * 0.9); c.beginPath(); c.moveTo(x - W, h * 0.5 + 6); c.quadraticCurveTo(x - W * 0.35, h * 0.5 - H * 0.35, x - 18, h * 0.5 - H); c.lineTo(x + 16, h * 0.5 - H * 0.96); c.quadraticCurveTo(x + W * 0.38, h * 0.5 - H * 0.3, x + W, h * 0.5 + 6); c.fill(); } }
    }), 62);
    // laut: warna mendatar ditambah kilau matahari yang bergerak
    const laut = new T.Mesh(new T.PlaneGeometry(124, 124), new T.MeshBasicMaterial({ toneMapped: false, fog: false, map: k.canvasTex(1024, 1024, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f6a062'); g.addColorStop(0.16, '#c96a6c'); g.addColorStop(0.36, '#5b5b86'); g.addColorStop(0.5, '#1f6f86'); g.addColorStop(1, '#125a72'); c.fillStyle = g; c.fillRect(0, 0, w, h); }) })); laut.rotation.x = -PI / 2; laut.position.y = -1.35; k.scene.add(laut);
    const kilauT = A.kanvas(1024, 1024, (c, w, h) => { for (let i = 0; i < 2600; i++) { const u = (r() + r() + r()) / 3, x = u * w, a = Math.exp(-((u - 0.5) ** 2) * 40); c.fillStyle = `rgba(255,${200 + r() * 50},150,${0.12 + a * r()})`; const L = 5 + r() * 26; c.beginPath(); c.ellipse(x, r() * h, L, 0.8 + r() * 1.3, 0, 0, 7); c.fill(); } }, 1, 3); const kilau = [0, 1].map(i => { const t = kilauT.clone(); t.needsUpdate = true; const m = new T.Mesh(new T.PlaneGeometry(74, 90), new T.MeshBasicMaterial({ map: t, transparent: true, opacity: 0.6, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); m.rotation.x = -PI / 2; const a = matahari * 2 * PI; m.rotation.z = -a; m.position.set(Math.sin(a) * 30, -1.32 + i * 0.01, -Math.cos(a) * 30); k.scene.add(m); return t; });
    // burung pulang
    const burung = Array.from({ length: 7 }, (_, i) => { const g = A.gerak(k.scene), m = new T.MeshBasicMaterial({ color: '#4a2348', side: T.DoubleSide, fog: false }), sy = [-1, 1].map(s => { const q = new T.Mesh(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([0, 0, -0.1, 0, 0, 0.07, s * 0.3, 0.09, -0.06, s * 0.3, 0.09, -0.06, 0, 0, 0.07, s * 0.3, 0.09, 0.03, s * 0.3, 0.09, -0.06, s * 0.3, 0.09, 0.03, s * 0.66, 0.02, 0.12], 3)), m); g.add(q); return [q, s]; }); return { g, sy, i }; });
    return t => { kilau[0].offset.set(Math.sin(t * 0.3) * 0.006, t * 0.012); kilau[1].offset.set(0.02 + Math.cos(t * 0.26) * 0.006, 0.37 - t * 0.009); burung.forEach(({ g, sy, i }) => { const f = ((t * 0.018 + 0.42) % 1 + 1) % 1, b = i - 3; g.position.set(-22 + f * 44 - Math.abs(b) * 0.85, 9.4 + b * 0.4 + Math.sin(t * 0.6 + i) * 0.15, -19 + b * 0.5); g.rotation.set(0.35, -PI / 2 + 0.2, 0); sy.forEach(([q, s]) => (q.rotation.z = s * (0.25 + Math.sin(t * 5 + i) * 0.5))); }); };
  };

  /* pulau dengan bukit sawah berundak; bukit = [x, z, tinggi, r0, r1, undakan] */
  const pulau = (k, A, bukit, R = 11) => {
    const T = k.THREE, halus = x => { x = k.clamp(x); return x * x * (3 - 2 * x); };
    const undak = (x, z) => { let y = 0, tepi = 0; for (const [bx, bz, h, r0, r1, n] of bukit) { const a = Math.atan2(z - bz, x - bx), d = Math.hypot(x - bx, z - bz) * (1 + 0.05 * Math.sin(a * 3 + bx) + 0.03 * Math.sin(a * 7)), q = k.clamp((d - r0) / (r1 - r0)) * n, l = Math.floor(q) + halus(((q % 1) - 0.62) / 0.38), v = h * (1 - Math.min(l, n) / n); if (v > y) { y = v; tepi = q > 0.02 && q < n ? q % 1 : 0; } } return [y, tepi]; };
    const tinggi = (x, z) => { const a = Math.atan2(z, x), d = Math.hypot(x, z) / (R * (1 + 0.06 * Math.sin(a * 4 + 1) + 0.04 * Math.sin(a * 7))), [y] = undak(x, z); return y + 0.05 * Math.sin(x * 1.3) * Math.cos(z * 1.1) - 1.9 * halus((d - 0.84) / 0.24); };
    const r = k.rng(3), w = new T.Color(), cat = (C, y, tp, dasar) => { if (y < -0.28) w.set('#eec48e'); else if (tp > 0.6) w.set('#587a2a'); else if (tp > 0.12) w.set(r() > 0.3 ? '#a9bd4a' : '#93ae40'); else if (tp > 0) w.set('#c9cf70'); else w.set(r() > 0.5 ? '#7f9c3a' : '#8aa640'); w.offsetHSL(0, 0, (r() - 0.5) * 0.03); C.push(w.r, w.g, w.b); }, lembah = (x, z) => { const [u] = undak(x, z); return tinggi(x, z) - u; };
    const g = new T.PlaneGeometry(R * 2.5, R * 2.5, 64, 64), p = g.attributes.position, C = []; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = -p.getY(i), y = lembah(x, z); p.setXYZ(i, x, y, z); cat(C, y, 0); } g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
    // tiap bukit punya jaring melingkar sendiri supaya tepi undakannya halus
    const bukitG = bukit.map(([bx, bz, h, r0, r1, n]) => { const ring = [0, r0 * 0.5, r0 * 0.85]; for (let i = 0; i < n; i++) for (const f of [0.01, 0.3, 0.6, 0.68, 0.76, 0.86, 0.96]) ring.push(r0 + (i + f) / n * (r1 - r0)); ring.push(r1 + 0.05); const m = 64, V = [], K = [], U = [], I = []; ring.forEach((d, i) => { for (let j = 0; j <= m; j++) { const a = -j / m * Math.PI * 2, q = d / (1 + 0.05 * Math.sin(a * 3 + bx) + 0.03 * Math.sin(a * 7)), x = bx + Math.cos(a) * q, z = bz + Math.sin(a) * q, [u, tp] = undak(x, z); const y = i === ring.length - 1 ? -0.4 : tinggi(x, z) + 0.02; V.push(x, y, z); U.push(x / R / 2.5, z / R / 2.5 + u * 0.05); cat(K, y, i < 3 ? 0 : i === ring.length - 1 ? 0.7 : Math.max(tp, 0.05)); if (i && j < m) { const o = i * (m + 1) + j, e = o - m - 1; I.push(e, o, e + 1, e + 1, o, o + 1); } } }); const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(V, 3)); e.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); e.setAttribute('color', new T.Float32BufferAttribute(K, 3)); e.setIndex(I); e.computeVertexNormals(); return e; });
    const q = k.rng(8), b = A.kanvas(256, 256, (c, W) => { c.fillStyle = '#777'; c.fillRect(0, 0, W, W); for (let i = 0; i < 1500; i++) { const v = Math.floor(q() * 255), x = q() * W, y = q() * W; c.strokeStyle = `rgba(${v},${v},${v},.5)`; c.beginPath(); c.moveTo(x, y); c.lineTo(x + q() * 6 - 3, y - 5 - q() * 8); c.stroke(); } }, 18, 18, false);
    const rumput = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, bumpMap: b, bumpScale: 2 }); for (const e of [g, ...bukitG]) k.mesh(e, rumput).userData.tetap = true;
    // rumpun padi dan rumput
    const rump = new T.InstancedMesh(new T.ConeGeometry(0.05, 0.3, 4, 1), k.mat('#ffffff', { roughness: 0.9 }), 430), Q = new T.Object3D(); let n = 0; for (let i = 0; i < 5000 && n < 430; i++) { const x = (r() - 0.5) * R * 2, z = (r() - 0.5) * R * 2, y = tinggi(x, z), [, tp] = undak(x, z); if (y < -0.1 || !(tp > 0.05 && tp < 0.55) && r() > 0.08) continue; Q.position.set(x, y + 0.1, z); Q.rotation.set((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5); Q.scale.setScalar(0.6 + r() * 0.8); Q.updateMatrix(); rump.setMatrixAt(n, Q.matrix); rump.setColorAt(n++, w.set(['#b7cc4e', '#8fb23e', '#d6cf62'][Math.floor(r() * 3)])); } rump.count = n; k.scene.add(rump);
    return tinggi;
  };

  /* ---------- nyiur ---------- */
  const nyiur = (k, A, x, y, z, H, condong, seed = 1) => {
    const T = k.THREE, r = k.rng(seed), PI = Math.PI, G = k.group(k.scene, [x, y, z]);
    const jalur = new T.CatmullRomCurve3([[0, -0.2, 0], [condong * 0.12, H * 0.33, 0], [condong * 0.45, H * 0.7, 0], [condong, H, 0]].map(p => new T.Vector3(...p))), bt = new T.TubeGeometry(jalur, 40, 0.15, 12), bp = bt.attributes.position; for (let i = 0; i <= 40; i++) { const c = jalur.getPointAt(i / 40), s = (1.35 - 0.6 * i / 40) * (1 + (i % 2) * 0.12) * (i < 3 ? 1.25 : 1); for (let j = 0; j <= 12; j++) { const q = i * 13 + j; bp.setXYZ(q, c.x + (bp.getX(q) - c.x) * s, c.y + (bp.getY(q) - c.y) * s, c.z + (bp.getZ(q) - c.z) * s); } } bt.computeVertexNormals(); k.mesh(bt, k.mat('#8d6244', { roughness: 0.95 }), G);
    const T0 = A.gerak(G, [condong, H, 0]); for (let i = 0; i < 4; i++) k.ball(0.17, A.glasir(i % 2 ? '#7a8f2e' : '#9a6a2c', { clearcoat: 0.4 }), T0, [Math.cos(i * 1.6) * 0.2, -0.18, Math.sin(i * 1.6) * 0.2], 12);
    const V = [], C = [], w = new T.Color(), n = 13; for (let f = 0; f < n; f++) {
      const a = f / n * 2 * PI + r() * 0.3, L = 1.9 + r() * 0.6, naik = 0.25 + r() * 0.75, ca = Math.cos(a), sa = Math.sin(a), tk = s => [s * L * (1 - 0.12 * s), naik * s * 1.1 - 1.75 * s * s, 0], seg = 15; w.set(['#5b8f34', '#79a83a', '#4a7d36', '#93b545'][f % 4]);
      const put = (p, sh) => { V.push(p[0] * ca - p[2] * sa, p[1], p[0] * sa + p[2] * ca); C.push(w.r * sh, w.g * sh, w.b * sh); };
      for (let i = 0; i < seg; i++) { const s = i / seg, s2 = (i + 1) / seg, p = tk(s), q = tk(s2), l = 0.75 * Math.sin(PI * Math.min(1, 0.16 + s * 0.86)) + 0.05; for (const d of [-1, 1]) { const u = [q[0] + l * 0.45, q[1] - l * 0.55, d * l]; put(p, 0.75); put(d > 0 ? u : q, d > 0 ? 1.1 : 0.8); put(d > 0 ? q : u, d > 0 ? 0.8 : 1.1); } }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(V, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); k.mesh(g, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.6 }), T0).userData.tetap = true;
    return t => { T0.rotation.set(Math.sin(t * 0.8 + seed) * 0.05, Math.sin(t * 0.5 + seed) * 0.06, Math.sin(t * 1.1 + seed * 2) * 0.07); };
  };

  /* ---------- tongkonan: atap perahu melengkung, dinding berukir ---------- */
  const tongkonan = (k, A, induk = k.scene) => {
    const T = k.THREE, PI = Math.PI, G = k.group(induk), Lr = 2.95, Le = 1.95, W = 1.22, yr = u => 3.25 + 1.55 * Math.abs(u) ** 2.3, ye = u => 2.2 + 0.78 * Math.abs(u) ** 2.2;
    const titik = (u, v, turun) => { const a = Math.abs(v); return [Math.sign(v) * W * a ** 0.8, k.lerp(yr(u), ye(u), a) - Math.sin(PI * a) * 0.1 - turun, u * k.lerp(Lr, Le, a ** 0.9)]; };
    const nu = 44, m = 16, V = [], U = [], I = [], cincin = 2 * (m + 1); for (let i = 0; i <= nu; i++) { const u = i / nu * 2 - 1; for (let j = 0; j <= m; j++) { V.push(...titik(u, j / m * 2 - 1, 0)); U.push(i / nu * 9, Math.abs(j / m * 2 - 1) * 2); } for (let j = m; j >= 0; j--) { const p = titik(u, (j / m * 2 - 1) * 0.985, 0.2); V.push(...p); U.push(i / nu * 9, 0.1); } }
    for (let i = 0; i < nu; i++) for (let j = 0; j < cincin; j++) { const a = i * cincin + j, b = i * cincin + (j + 1) % cincin, c = a + cincin, d = b + cincin; I.push(a, c, b, b, c, d); } for (const i of [0, nu]) for (let j = 0; j < m; j++) { const o = i * cincin, a = o + j, b = o + j + 1, c = o + cincin - 1 - j, d = c - 1; i ? I.push(a, c, b, b, c, d) : I.push(a, b, c, b, d, c); }
    const ag = new T.BufferGeometry(); ag.setAttribute('position', new T.Float32BufferAttribute(V, 3)); ag.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); ag.setIndex(I); ag.computeVertexNormals();
    const susun = b => (c, w, h) => { const q = k.rng(4); c.fillStyle = b ? '#666' : '#6b3a24'; c.fillRect(0, 0, w, h); for (let j = 0; j < 6; j++) { const y = j * h / 6, g = c.createLinearGradient(0, y, 0, y + h / 6); g.addColorStop(0, b ? '#222' : '#3c1c12'); g.addColorStop(0.35, b ? '#999' : '#8a4c2c'); g.addColorStop(1, b ? '#eee' : '#b06a3a'); c.fillStyle = g; c.fillRect(0, y, w, h / 6); for (let i = 0; i < 24; i++) { c.fillStyle = b ? `rgba(0,0,0,${0.3 + q() * 0.3})` : `rgba(${q() > 0.5 ? '40,16,8' : '220,150,90'},${0.12 + q() * 0.2})`; c.fillRect(i * w / 24 + q() * 3, y, 2 + q() * 4, h / 6); } } };
    k.mesh(ag, new T.MeshStandardMaterial({ map: A.kanvas(512, 512, susun(false)), bumpMap: A.kanvas(512, 512, susun(true), 1, 1, false), bumpScale: 3, roughness: 0.85, side: T.DoubleSide }), G);
    const garis = (v, dy) => Array.from({ length: 25 }, (_, i) => { const p = titik(i / 12 - 1, v, 0); p[1] += dy; return p; }), merah = A.glasir(MERAH, { clearcoat: 0.5 }), emas = A.glasir(KUNING, { clearcoat: 0.6 }); k.tube(garis(0.0001, 0.03), 0.085, merah, G, 40); for (const s of [-1, 1]) { k.tube(garis(s, -0.02), 0.055, merah, G, 40); k.tube(garis(s, -0.13), 0.04, emas, G, 40); }
    for (const e of [-1, 1]) for (const s of [-1, 1]) k.tube(Array.from({ length: 9 }, (_, j) => { const p = titik(e, s * (j / 8) || 0.0001 * s, 0); p[2] += e * 0.02; return p; }), 0.06, emas, G, 16);
    // badan rumah
    const uk = new T.MeshPhysicalMaterial({ map: A.kanvas(512, 256, (c, w, h) => ukir(c, w, h, 128)), roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.3 }), kayu = k.mat('#7a4527', { roughness: 0.7 }), tua = k.mat('#4d2817', { roughness: 0.75 });
    k.box(1.5, 1.35, 2.5, uk, G, [0, 1.85, 0]); k.rbox(1.78, 0.16, 2.8, 0.05, kayu, G, [0, 1.14, 0]); k.rbox(1.66, 0.11, 2.64, 0.04, merah, G, [0, 1.28, 0]); k.rbox(1.62, 0.1, 2.62, 0.04, merah, G, [0, 2.5, 0]);
    for (const x of [-0.68, 0, 0.68]) for (const z of [-1.1, -0.37, 0.37, 1.1]) { k.cyl(0.095, 0.11, 1.15, kayu, G, [x, 0.55, z], 12); k.cyl(0.17, 0.19, 0.12, k.mat('#8d8078'), G, [x, 0.02, z], 12); } for (const z of [-1.1, 1.1]) k.rbox(1.6, 0.1, 0.1, 0.03, tua, G, [0, 0.62, z]); for (const x of [-0.68, 0.68]) k.rbox(0.1, 0.1, 2.5, 0.03, tua, G, [x, 0.62, 0]);
    for (const [x, z, ry] of [[0, 1.27, 0], [0.77, 0, PI / 2], [-0.77, 0, PI / 2]]) { const j = k.group(G, [x, 1.88, z]); j.rotation.y = ry; k.rbox(0.56, 0.76, 0.06, 0.03, merah, j); k.box(0.42, 0.62, 0.075, k.glow('#ffb347', 0.75), j); k.box(0.045, 0.64, 0.09, merah, j); k.box(0.44, 0.045, 0.09, merah, j); }
    // gewel berukir miring ke luar + tiang tulak somba bertanduk kerbau
    for (const e of [-1, 1]) {
      const g = k.group(G, [0, 2.42, e * 1.24]); g.rotation.y = e > 0 ? 0 : PI; const s = new T.Shape(); s.moveTo(-0.82, 0); s.lineTo(0.82, 0); s.lineTo(0.62, 0.5); s.lineTo(0.06, 1.95); s.lineTo(-0.06, 1.95); s.lineTo(-0.62, 0.5); const gg = new T.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: false }), uv = gg.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.61, uv.getY(i) * 1.22); const q = k.mesh(gg, uk, g); q.rotation.x = 0.5;
      const tg = e * 2.72; k.cyl(0.1, 0.12, 4.35, uk, G, [0, 2.12, tg], 14); k.cyl(0.13, 0.13, 0.12, merah, G, [0, 3.2, tg], 14);
      for (let i = 0; i < 6; i++) { const y = 1.05 + i * 0.3, l = 0.52 - i * 0.03; k.tube([[0, y, tg + e * 0.13], [l * 0.55, y - 0.04, tg + e * 0.16], [l, y + 0.14, tg + e * 0.16], [l * 0.92, y + 0.36, tg + e * 0.15]], 0.036, k.mat('#e9dcc0', { roughness: 0.5 }), G, 9); k.tube([[0, y, tg + e * 0.13], [-l * 0.55, y - 0.04, tg + e * 0.16], [-l, y + 0.14, tg + e * 0.16], [-l * 0.92, y + 0.36, tg + e * 0.15]], 0.036, k.mat('#e9dcc0', { roughness: 0.5 }), G, 9); }
    }
    // tangga dan lampu hias di tepi atap
    const tg = k.group(G, [1.15, 0.58, 0.75]); tg.rotation.z = -0.62; tg.position.set(1.22, 0.55, 0.0); for (const z of [-0.25, 0.25]) k.rbox(0.09, 1.5, 0.06, 0.02, tua, tg, [0, 0, z]); for (let i = 0; i < 5; i++) k.rbox(0.13, 0.05, 0.5, 0.02, kayu, tg, [0, -0.6 + i * 0.28, 0]);
    const L = []; for (const s of [-1, 1]) for (let i = 0; i < 19; i++) { const p = titik((i / 18) * 1.94 - 0.97, s, 0); L.push([p[0] + s * 0.05, p[1] - 0.27 - Math.abs(Math.sin(i * PI / 3)) * 0.07, p[2]]); } for (const e of [-1, 1]) for (let i = 1; i < 6; i++) for (const s of [-1, 1]) { const p = titik(e, s * i / 6, 0); L.push([p[0], p[1] - 0.06, p[2] + e * 0.1]); }
    const lampu = new T.InstancedMesh(new T.SphereGeometry(0.052, 7, 5), new T.MeshBasicMaterial({ toneMapped: false }), L.length), Q = new T.Object3D(), w = ['#ffe08a', '#ff8a5a', '#fff0c0', '#8fe6b0'].map(x => new T.Color(x)), c = new T.Color(); L.forEach((p, i) => { Q.position.set(...p); Q.updateMatrix(); lampu.setMatrixAt(i, Q.matrix); lampu.setColorAt(i, w[i % 4]); }); G.add(lampu);
    return { G, hidup: t => { L.forEach((_, i) => lampu.setColorAt(i, c.copy(w[i % 4]).multiplyScalar(0.8 + 0.3 * Math.sin(t * 2.6 + i * 2.2)))); lampu.instanceColor.needsUpdate = true; } };
  };

  /* ---------- pohon Natal bambu ---------- */
  const pohonBambu = (k, A, induk = k.scene) => {
    const T = k.THREE, r = k.rng(23), PI = Math.PI, G = k.group(induk), bambu = A.glasir('#c9a24a', { clearcoat: 0.4 }), hijau = A.glasir('#8ea23c', { clearcoat: 0.4 }); k.cyl(0.075, 0.12, 4.2, bambu, G, [0, 2.1, 0], 14); for (let i = 0; i < 9; i++) k.cyl(0.115 - i * 0.003, 0.115, 0.05, hijau, G, [0, 0.3 + i * 0.45, 0], 14);
    const pot = k.lathe([[0.001, 0], [0.42, 0], [0.56, 0.2], [0.6, 0.46], [0.52, 0.62], [0.46, 0.6], [0.001, 0.56]], new T.MeshStandardMaterial({ map: A.kanvas(256, 256, (c, w, h) => { c.fillStyle = '#8f5f2c'; c.fillRect(0, 0, w, h); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const o = (i + j) % 2; c.fillStyle = o ? '#dcae66' : '#b47f3e'; c.fillRect(i * 32 + 2, j * 32 + (o ? 3 : 8), 28, o ? 26 : 16); } }, 5, 2), roughness: 0.85 }), G); pot.castShadow = true;
    const daun = [], tempat = []; const n = 30; for (let i = 0; i < n; i++) { const f = i / (n - 1), y = 0.85 + f * 3.05, L = 1.42 * (1 - f) ** 0.92 + 0.16, a = i * 2.4; for (const s of [0, PI]) { const x = Math.cos(a + s), z = Math.sin(a + s), b = k.cyl(0.028, 0.045, L, i % 3 ? bambu : hijau, G, [x * L / 2, y - L * 0.11, z * L / 2], 8); b.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(x, -0.22, z).normalize()); const jm = Math.ceil(L * 13); for (let j = 0; j < jm; j++) { const u = 0.22 + 0.8 * (j + r()) / jm; daun.push([x * L * u, y - L * 0.22 * u + 0.02, z * L * u, a + s + (r() - 0.5) * 2.2, r()]); } if (i % 2 === 0 && L > 0.35) tempat.push([x * L, y - L * 0.22, z * L]); } }
    const dg = new T.BufferGeometry(); dg.setAttribute('position', new T.Float32BufferAttribute([0, 0, 0, 0.16, 0.03, 0.055, 0.46, -0.13, 0, 0, 0, 0, 0.46, -0.13, 0, 0.16, 0.03, -0.055], 3)); dg.computeVertexNormals(); const dm = new T.InstancedMesh(dg, new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.55 }), daun.length), Q = new T.Object3D(), w = new T.Color(); dm.castShadow = true; daun.forEach((d, i) => { Q.position.set(d[0], d[1], d[2]); Q.rotation.set(0, -d[3], (d[4] - 0.62) * 0.9, 'YXZ'); Q.scale.setScalar(0.85 + d[4] * 0.55); Q.updateMatrix(); dm.setMatrixAt(i, Q.matrix); dm.setColorAt(i, w.set(['#3f7d3a', '#5b9a40', '#2f6a3c', '#79ad46'][i % 4])); }); G.add(dm);
    const bt = [['#8e2417', '#f3d9a2', '#e0a03a'], ['#20335e', '#efe2c2', '#c8803a'], ['#6a3a1c', '#f0cf92', '#2c1710'], ['#d9952c', '#7a2416', '#fff0cc']].map(x => new T.MeshPhysicalMaterial({ map: A.kanvas(256, 256, kawung(...x), 2, 1), roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.12 })); tempat.forEach((p, i) => { const R = 0.13 + (i % 3) * 0.022; k.ball(R, bt[i % 4], G, [p[0] * 1.02, p[1] - R - 0.05, p[2] * 1.02], 14); k.cyl(0.03, 0.03, 0.06, k.gold(), G, [p[0] * 1.02, p[1] - 0.03, p[2] * 1.02], 8); });
    // bintang rotan
    const B = A.gerak(G, [0, 4.55, 0]), rotan = new T.MeshPhysicalMaterial({ color: '#e0a044', roughness: 0.45, clearcoat: 0.6, emissive: '#ff9a2a', emissiveIntensity: 0.35 }); for (const [R, z] of [[0.52, 0.05], [0.52, -0.05], [0.42, 0.0]]) { const p = k.starPts(R, R * 0.45); p.forEach((a, i) => { const b = p[(i + 1) % 10]; k.tube([[...a, z], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], [...b, z]], 0.024, rotan, B, 4); }); } for (let i = 0; i < 5; i++) { const p = k.starPts(0.5)[i * 2], q = k.starPts(0.5)[(i * 2 + 5) % 10]; k.tube([[...p, 0], [...q, 0.03]].map((v, j) => [v[0], v[1], j * 0.02]), 0.018, rotan, B, 3); } const hl = k.halo('#ffc060', 2.6, B, [0, 0, 0], 0.45);
    return { G, hidup: t => { B.rotation.y = Math.sin(t * 0.9) * 0.45; hl.material.opacity = 0.4 + Math.sin(t * 2) * 0.08; } };
  };

  /* ---------- kerbau belang bertopi Santa ---------- */
  const kerbau = (k, A, induk = k.scene) => {
    const T = k.THREE, PI = Math.PI, G = k.group(induk), kulit = k.phys('#5c545c', { roughness: 0.6, sheen: 0.5, sheenColor: '#d8b8b0' }), muda = k.phys('#e6b8a4', { roughness: 0.6, sheen: 0.4, sheenColor: '#fff' }), tn = A.glasir('#e4d3b0', { clearcoat: 0.6 }), hitam = A.glasir('#1c1416');
    const bl = (r, m, p, s, ind = G, n = 20, rot) => { const b = k.ball(r, m, ind, p, n); s && b.scale.set(...s); rot && b.rotation.set(...rot); return b; };
    bl(0.72, kulit, [0, 1.02, -0.35], [0.95, 0.92, 1.3], G, 28); bl(0.4, muda, [0.47, 1.12, -0.62], [0.55, 0.72, 0.9]); bl(0.3, muda, [-0.48, 0.95, 0.0], [0.6, 0.8, 0.9]); for (const x of [-0.36, 0.36]) for (const z of [0.25, -0.95]) { k.lathe([[0.001, 0], [0.17, 0], [0.18, 0.1], [0.145, 0.16], [0.15, 0.4], [0.2, 0.75]], kulit, G, [x, 0, z], 18); k.cyl(0.175, 0.185, 0.13, hitam, G, [x, 0.065, z], 18); }
    const ek = A.gerak(G, [0, 1.3, -1.25]); k.tube([[0, 0, 0], [0, -0.1, -0.16], [0.02, -0.55, -0.2]], 0.035, kulit, ek, 12); bl(0.075, hitam, [0.02, -0.62, -0.2], [1, 1.6, 1], ek, 10);
    const kp = A.gerak(G, [0, 1.32, 0.55]), K = k.group(kp); bl(0.42, kulit, [0, 0.16, 0.12], [0.95, 0.98, 0.95], K, 26); bl(0.3, muda, [0, -0.08, 0.44], [1.12, 0.82, 0.82], K, 22); bl(0.12, muda, [0, 0.27, 0.46], [0.85, 1.35, 0.55], K, 14); for (const s of [-1, 1]) { bl(0.045, hitam, [s * 0.12, -0.02, 0.685], [1, 0.8, 0.5], K, 8); bl(0.066, hitam, [s * 0.21, 0.22, 0.47], [1, 1.2, 0.6], K, 14); k.mesh(new T.SphereGeometry(0.02, 8, 6), k.glow('#fff', 0.8), K, [s * 0.21 + 0.02, 0.25, 0.515], false); bl(0.17, kulit, [s * 0.5, 0.2, 0.02], [1.25, 0.55, 0.45], K, 14, [0, 0, s * -0.35]); bl(0.08, k.mat('#ee9a86'), [s * 0.29, 0.06, 0.42], [1, 0.75, 0.4], K, 10); const c = new T.CatmullRomCurve3([[s * 0.22, 0.42, 0.02], [s * 0.62, 0.5, 0], [s * 0.98, 0.78, 0.02], [s * 0.92, 1.12, 0.06]].map(p => new T.Vector3(...p))), g = new T.TubeGeometry(c, 24, 0.1, 12), p = g.attributes.position; for (let i = 0; i <= 24; i++) { const o = c.getPointAt(i / 24), f = 1 - 0.85 * (i / 24) ** 1.3; for (let j = 0; j <= 12; j++) { const q = i * 13 + j; p.setXYZ(q, o.x + (p.getX(q) - o.x) * f, o.y + (p.getY(q) - o.y) * f, o.z + (p.getZ(q) - o.z) * f); } } g.computeVertexNormals(); k.mesh(g, tn, K); }
    k.tube([[-0.1, -0.2, 0.655], [0, -0.235, 0.675], [0.1, -0.2, 0.655]], 0.014, hitam, K, 8);
    const tp = k.group(K, [0, 0.52, 0.08]); tp.rotation.set(-0.1, 0, -0.14); const l = k.mesh(new T.TorusGeometry(0.26, 0.075, 10, 26), A.kain('#fff6ea'), tp); l.rotation.x = PI / 2; const mr = A.kain('#cf2c2a', '#ffb0a0'); k.lathe([[0.26, 0], [0.25, 0.1], [0.18, 0.28], [0.1, 0.42], [0.001, 0.5]], mr, tp, null, 24); k.tube([[0, 0.42, 0], [0.12, 0.48, 0], [0.24, 0.38, 0.02], [0.28, 0.24, 0.03]], 0.06, mr, tp, 12); k.ball(0.09, A.kain('#fff6ea'), tp, [0.29, 0.19, 0.03], 12);
    // kalung janur, buah merah, dan lonceng
    for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI, b = bl(0.1, k.mat(i % 2 ? '#3f7d3a' : '#79ad46'), [Math.cos(a) * 0.46, 1.17 + Math.sin(a) * 0.44, 0.34 - Math.sin(a) * 0.08], null, G, 8); if (i % 3 === 0) bl(0.06, A.glasir('#d3222c'), [Math.cos(a) * 0.5, 1.17 + Math.sin(a) * 0.48, 0.43 - Math.sin(a) * 0.08], null, G, 10); } k.lathe([[0.001, 0.2], [0.06, 0.19], [0.09, 0.08], [0.14, 0], [0.12, -0.01], [0.001, 0.02]], k.gold(), G, [0, 0.55, 0.52], 20);
    return { G, hidup: t => { kp.rotation.set(Math.sin(t * 0.9) * 0.06, Math.sin(t * 0.55) * 0.2, Math.sin(t * 0.7) * 0.05); ek.rotation.set(0, 0, Math.sin(t * 2.3) * 0.35); } };
  };

  const kunang = (k, n, kotak, pusat) => { const T = k.THREE, r = k.rng(40), tx = k.canvasTex(64, 64, (c, w) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fffbd8'); g.addColorStop(0.2, 'rgba(255,226,120,.85)'); g.addColorStop(1, 'rgba(255,200,80,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); }), g = new T.BufferGeometry(), P = new Float32Array(n * 3), C = new Float32Array(n * 3), b = Array.from({ length: n }, () => [(r() - 0.5) * kotak[0] + pusat[0], r() * kotak[1] + pusat[1], (r() - 0.5) * kotak[2] + pusat[2], r() * 6.28, 0.6 + r()]); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3)); const m = new T.Points(g, new T.PointsMaterial({ map: tx, size: 0.3, vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); m.frustumCulled = false; k.scene.add(m); return t => { b.forEach(([x, y, z, f, v], i) => { P.set([x + Math.sin(t * 0.4 * v + f) * 0.7, y + Math.sin(t * 0.7 * v + f * 2) * 0.35, z + Math.cos(t * 0.35 * v + f) * 0.6], i * 3); const s = Math.max(0, Math.sin(t * 1.6 * v + f * 3)) ** 1.5; C.set([s, s * 0.95, s * 0.7], i * 3); }); g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; }; };

  /* perahu jukung bercadik */
  const jukung = (k, A, x, z, s, warna) => { const T = k.THREE, g = A.gerak(k.scene, [x, -1.3, z]); g.scale.setScalar(s); const lb = new T.Shape(); lb.moveTo(-1.5, 0.5); lb.quadraticCurveTo(-1, -0.12, 0, -0.12); lb.quadraticCurveTo(1, -0.12, 1.5, 0.5); lb.quadraticCurveTo(0.8, 0.22, 0, 0.22); lb.quadraticCurveTo(-0.8, 0.22, -1.5, 0.5); k.cut(lb, 0.36, A.glasir(PUTIH), g, null, 0.05); k.box(2.0, 0.08, 0.5, MERAH, g, [0, 0.12, 0]); k.cyl(0.03, 0.04, 2.3, '#7a4527', g, [0.1, 1.2, 0], 8); const l = new T.Shape(); l.moveTo(-1.1, 0.5); l.quadraticCurveTo(0.3, 0.5, 1.25, 0.75); l.quadraticCurveTo(0.7, 1.5, 0.1, 2.5); l.quadraticCurveTo(-0.3, 1.3, -1.1, 0.5); k.cut(l, 0.03, new T.MeshStandardMaterial({ map: A.kanvas(256, 256, (c, w) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff0d0' : warna; c.fillRect(0, i * w / 8, w, w / 8); } }, 0.8, 0.8), side: T.DoubleSide }), g, [0, 0, 0.05]); for (const d of [-0.7, 0.7]) { k.tube([[-1, 0, d], [0, -0.03, d], [1.1, 0.06, d]], 0.045, '#c9a24a', g, 10); for (const q of [-0.5, 0.6]) k.tube([[q, 0.25, 0], [q, 0.25, d * 0.6], [q, 0.02, d]], 0.025, '#7a4527', g, 8); } return t => { g.position.y = -1.3 + Math.sin(t * 1.1 + x) * 0.07; g.rotation.set(Math.sin(t * 0.8 + x) * 0.05, 0.35 + x * 0.02, Math.sin(t * 0.9 + z) * 0.05); }; };

  const cahaya = (k, size) => k.light({ key: '#ffc98a', power: 2.5, from: [-7, 9, 8], sky: '#ffc9b0', ground: '#6a5a3a', fill: 0.95, size, env: 0.45, map: 2048 });

  Kartu.register({
    id: 'nusantara', name: 'Natal Nusantara', opening: 'Anyaman bambu terurai bilah demi bilah', tune: 'joy', bg: '#4a2450', img: 'img/nusantara.jpg',
    defaults: { to: 'Untuk keluarga di kampung', message: 'Selamat Natal! Tahun ini kami pulang kampung. Siapkan kopi, cerita, dan tempat di beranda, ya.', from: 'Dari kami yang rindu rumah' },

    cover(c, w) {
      c.textAlign = 'center'; c.fillStyle = '#fff1cf'; c.shadowColor = 'rgba(50,8,40,.8)'; c.shadowBlur = 14; c.shadowOffsetY = 3;
      c.font = '34px "Yeseva One", serif'; c.fillText('Selamat Natal', w / 2, 72); c.font = '70px "Yeseva One", serif'; c.fillText('Nusantara', w / 2, 138);
      c.shadowBlur = 6; c.fillStyle = '#ffd27a'; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { c.save(); c.translate(w / 2 + s * (140 + i * 18), 61); c.rotate(Math.PI / 4); const q = 5.5 - i * 1.3; c.fillRect(-q, -q, q * 2, q * 2); c.restore(); }
    },

    poster(k) {
      const A = alat(k), a = alam(k, A, -0.012), tinggi = pulau(k, A, [[-9, -9, 3.2, 2, 6, 5], [8.5, -8, 2.2, 1.4, 5, 4]]); cahaya(k, 7);
      const rumah = tongkonan(k, A); rumah.G.position.set(-0.55, 0, -1.9); rumah.G.rotation.y = 0.72;
      const ph = pohonBambu(k, A); ph.G.position.set(1.85, 0, 1.3); ph.G.scale.setScalar(0.78); const kb = kerbau(k, A); kb.G.position.set(-0.75, 0, 2.55); kb.G.rotation.y = 0.42; kb.G.scale.setScalar(0.95);
      const n = [nyiur(k, A, -3.3, 0, -3.2, 5.3, 0.7, 2), nyiur(k, A, 3.2, 0, -3.4, 4.6, -0.6, 5)]; jukung(k, A, 6.5, -15, 1.1, '#e2633a')(0);
      k.bulb('#ffb050', 5, 6, k.scene, [0.6, 1.4, 1.2]); A.lebur(k.scene); a(32); rumah.hidup(1); ph.hidup(0.4); kb.hidup(0.6); n.forEach(f => f(1)); kunang(k, 26, [7, 4, 4], [0, 0.4, 2])(3);
      return { shots: [{ t: 0, look: [0.05, 2.75, 0], dir: [0.02, 0.13, 1], fit: [5.6, 7.9] }], update() {} };
    },

    build(k) {
      const T = k.THREE, { seg, E, lerp, clamp } = k, PI = Math.PI, A = alat(k), tegak = k.portrait, HB = tegak ? 5.3 : 0.5;
      const a = alam(k, A, tegak ? 0.02 : -0.01), RX = tegak ? -0.35 : -2.55, RZ = tegak ? -4.6 : -2.6;
      const tinggi = pulau(k, A, tegak ? [[0, -5.2, HB, 4.1, 6.5, 5], [-11, -8, 3, 2, 6, 5]] : [[RX, RZ - 0.3, HB, 3.6, 4.6, 1], [-10.5, -9, 4.2, 2, 7.5, 6], [10, -9.5, 2.4, 1.5, 5, 4]], tegak ? 12 : 12.5); cahaya(k, 11);
      const rumah = tongkonan(k, A); rumah.G.position.set(RX, HB, RZ); rumah.G.rotation.y = tegak ? 0.85 : 0.72; rumah.G.scale.setScalar(tegak ? 0.86 : 1.02);
      const ph = pohonBambu(k, A), PP = tegak ? [2.35, -3.0] : [-4.95, 0.7]; ph.G.position.set(PP[0], tinggi(...PP), PP[1]); ph.G.scale.setScalar(tegak ? 0.62 : 0.86);
      const kb = kerbau(k, A), KP = tegak ? [-2.05, -2.35] : [-1.55, 1.7]; kb.G.position.set(KP[0], tinggi(...KP), KP[1]); kb.G.rotation.y = 0.35; kb.G.scale.setScalar(tegak ? 0.7 : 0.92);
      const goyang = (tegak ? [[-3.6, -5.4, 4.6, 0.6, 2], [3.5, -6.2, 4.2, -0.5, 5], [-4.6, 0.4, 3.4, -0.7, 7], [4.8, 0.2, 3.6, 0.6, 3]] : [[-6.6, -3.0, 5.2, 0.7, 2], [1.0, -4.6, 5.0, -0.6, 5], [7.0, -2.2, 5.4, -0.9, 3], [-8.2, 0.6, 4.0, -0.6, 7]]).map(([x, z, H, c, s]) => nyiur(k, A, x, tinggi(x, z), z, H, c, s));
      const perahu = [jukung(k, A, tegak ? 6 : 8, -17, 1.2, '#e2633a'), jukung(k, A, tegak ? -8 : 2.5, -23, 1.2, '#2c8a86')], kk = kunang(k, 44, [12, tegak ? 8 : 5, 6], [0, 0.4, 1.5]);
      k.bulb('#ffb050', 6, 7, k.scene, [RX + 1.6, HB + 1.4, RZ + 2.9]);

      /* ---------- papan kayu berbingkai batik ---------- */
      const PW = tegak ? 4.8 : 4.75, PH = 3.75, SX = tegak ? 0 : 3.1, SZ = tegak ? 1.9 : 0.8, PY = tegak ? 2.45 : 2.65, papan = A.gerak(k.scene, [SX, tinggi(SX, SZ) - 0.05, SZ]), ds = k.group(papan, [0, PY, 0]);
      const urat = b => (c, w, h) => { const q = k.rng(5); c.fillStyle = b ? '#999' : '#7d4424'; c.fillRect(0, 0, w, h); for (let j = 0; j < 70; j++) { const y = q() * h, m = q() * 6; c.strokeStyle = b ? `rgba(20,20,20,${0.1 + q() * 0.3})` : `rgba(${q() > 0.6 ? '200,124,70' : '52,22,10'},${0.1 + q() * 0.2})`; c.lineWidth = 1 + q() * 3; c.beginPath(); for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin(x / w * 6.283 + j) * m); c.stroke(); } };
      const jati = new T.MeshPhysicalMaterial({ map: A.kanvas(512, 512, urat(false), 0.5, 0.5), bumpMap: A.kanvas(512, 512, urat(true), 0.5, 0.5, false), bumpScale: 1.5, roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.35 }), batik = new T.MeshPhysicalMaterial({ map: A.kanvas(256, 256, kawung('#7c2016', '#f4d9a0', '#e39a32'), 1.6, 1.6), roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.2 });
      const X = PW / 2 + 0.2, Y = PH / 2 + 0.2; k.box(PW + 0.3, PH + 0.3, 0.12, jati, ds, [0, 0, -0.14]); for (const s of [-1, 1]) { k.rbox(PW + 0.76, 0.4, 0.26, 0.08, batik, ds, [0, s * Y, -0.08]); k.rbox(0.4, PH + 0.76, 0.26, 0.08, batik, ds, [s * X, 0, -0.082]); k.tube([[-PW / 2, s * PH / 2, 0.04], [0, s * PH / 2, 0.04], [PW / 2, s * PH / 2, 0.04]], 0.045, k.gold(), ds, 4); k.tube([[s * PW / 2, -PH / 2, 0.04], [s * PW / 2, 0, 0.04], [s * PW / 2, PH / 2, 0.04]], 0.045, k.gold(), ds, 4); }
      for (const x of [-1, 1]) { for (const y of [-1, 1]) { const g = k.group(ds, [x * X, y * Y, 0.05]); k.rbox(0.56, 0.56, 0.2, 0.06, jati, g); k.cyl(0.17, 0.2, 0.1, k.gold(), g, [0, 0, 0.11], 24).rotation.x = PI / 2; } k.cyl(0.13, 0.15, PY + PH / 2 + 0.9, jati, papan, [x * (X - 0.02), (PY + PH / 2 + 0.9) / 2 - 0.2, -0.3], 16); }
      // mahkota ukiran di atas papan
      const mk = new T.Shape(); mk.moveTo(-1.5, 0); mk.bezierCurveTo(-1.3, 0.3, -0.95, 0.05, -0.75, 0.26); mk.bezierCurveTo(-0.5, 0.5, -0.3, 0.3, 0, 0.72); mk.bezierCurveTo(0.3, 0.3, 0.5, 0.5, 0.75, 0.26); mk.bezierCurveTo(0.95, 0.05, 1.3, 0.3, 1.5, 0); k.cut(mk, 0.14, jati, ds, [0, Y + 0.17, -0.1], 0.04).scale.y = tegak ? 0.6 : 1; k.star(0.19, k.gold(), ds, [0, Y + (tegak ? 0.34 : 0.42), 0.04]);
      k.message(PW, PH, { px: 1500, bg: '#fff3d9', ink: '#3d1d12', accent: '#a32a1a', pad: 0.12, decor: (c, w, h) => { c.strokeStyle = '#c98a3c'; c.lineWidth = 5; c.strokeRect(36, 36, w - 72, h - 72); c.lineWidth = 2; c.strokeRect(50, 50, w - 100, h - 100); for (const [x, y] of [[36, 36], [w - 36, 36], [36, h - 36], [w - 36, h - 36]]) { c.fillStyle = '#fff3d9'; c.beginPath(); c.arc(x, y, 62, 0, 7); c.fill(); for (let i = 0; i < 4; i++) { c.save(); c.translate(x, y); c.rotate(i * PI / 2 + PI / 4); c.fillStyle = '#a32a1a'; c.beginPath(); c.ellipse(0, -36, 13, 25, 0, 0, 7); c.fill(); c.fillStyle = '#f1c46c'; c.beginPath(); c.ellipse(0, -36, 4, 13, 0, 0, 7); c.fill(); c.restore(); } } } }, ds, [0, 0, 0.0]);
      // lampion di kedua tiang
      const lp = [-1, 1].map(s => { const x = s * (X + 0.42), g = A.gerak(papan, [x, PY + PH / 2 + 0.55, 0.0]); k.tube([[s * (X - 0.02), PY + PH / 2 + 0.5, -0.3], [s * (X + 0.2), PY + PH / 2 + 0.62, -0.15], [x, PY + PH / 2 + 0.55, 0]], 0.03, k.gold(), papan, 10); k.cyl(0.012, 0.012, 0.3, HITAM, g, [0, -0.15, 0], 6); const b = k.ball(0.26, k.glow(s > 0 ? '#ff9a3c' : '#ff7a48', 1.0), g, [0, -0.52, 0], 20); b.scale.y = 1.15; for (let i = -2; i <= 2; i++) { const q = k.mesh(new T.TorusGeometry(Math.sqrt(1 - (i / 2.8) ** 2) * 0.265, 0.01, 5, 24), k.gold(), g, [0, -0.52 + i * 0.105, 0]); q.rotation.x = PI / 2; } k.cyl(0.1, 0.1, 0.05, k.gold(), g, [0, -0.23, 0], 14); k.cyl(0.1, 0.1, 0.05, k.gold(), g, [0, -0.81, 0], 14); k.cone(0.05, 0.26, MERAH, g, [0, -0.97, 0], 10); k.halo('#ff9a48', 1.5, g, [0, -0.52, 0.1], 0.35); return g; });
      A.lebur(k.scene);

      /* ---------- sampul anyaman: 10 bilah tegak x 14 bilah datar, saling tindih ---------- */
      const CW = 5, CH = 7, S = 0.5, CX = tegak ? 0 : -1.2, CY = 3.9, CZ = tegak ? 7.2 : 6, AN = k.group(k.scene, [CX, CY, CZ]), amp = 0.09;
      const bk = k.canvasTex(512, 64, (c, w, h) => { const q = k.rng(6), g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#b98a3c'); g.addColorStop(0.2, '#e6c06c'); g.addColorStop(0.8, '#d8ac56'); g.addColorStop(1, '#a87830'); c.fillStyle = g; c.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(120,76,24,${0.1 + q() * 0.18})`; c.fillRect(0, q() * h, w, 1 + q()); } for (const x of [90, 260, 430]) { c.fillStyle = 'rgba(110,66,20,.7)'; c.fillRect(x, 0, 6, h); } });
      const dpn = new T.MeshBasicMaterial({ map: k.coverTex, vertexColors: true, toneMapped: false }), blk = new T.MeshBasicMaterial({ map: bk, vertexColors: true, toneMapped: false, side: T.BackSide });
      const bilah = (datar, n) => { const L = datar ? CW : CH, m = datar ? 80 : 110, V = 2 * (m + 1), P = new Float32Array(V * 3), C = new Float32Array(V * 3), U = new Float32Array(V * 2), U2 = [], I = [], jl = datar ? CH : CW, pos = -jl / 2 + (n + 0.5) * S; for (let i = 0; i <= m; i++) for (let j = 0; j < 2; j++) { const s = i / m, q = (n + j) * S / jl; U.set(datar ? [s, q] : [q, s], (i * 2 + j) * 2); if (i < m && !j) { const a = i * 2; I.push(...(datar ? [a, a + 2, a + 1, a + 1, a + 2, a + 3] : [a, a + 1, a + 2, a + 1, a + 3, a + 2])); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.setAttribute('uv', new T.BufferAttribute(U, 2)); g.setIndex(I); const gb = new T.BufferGeometry(); for (let i = 0; i <= m; i++) U2.push(i / m * L / 2, 0, i / m * L / 2, 1); gb.setAttribute('position', g.attributes.position); gb.setAttribute('color', g.attributes.color); gb.setAttribute('uv', new T.Float32BufferAttribute(U2, 2)); gb.setIndex(I); const G = k.group(AN); for (const [q, w] of [[g, dpn], [gb, blk]]) { const o = new T.Mesh(q, w); o.frustumCulled = false; G.add(o); } return { G, g, L, m, n, datar, pos, arah: n % 2 ? 1 : -1 }; };
      const datar = Array.from({ length: 14 }, (_, n) => bilah(true, n)), berdiri = Array.from({ length: 10 }, (_, n) => bilah(false, n));
      const anyam = (b, geser, gulung, renggang) => { // geser: bilah ditarik menyusuri anyaman; gulung: menggulung di tempat
        const P = b.g.attributes.position, C = b.g.attributes.color, hw = S / 2 * (1 - 0.07 * renggang), H = b.L / 2, d = b.arah, R0 = 0.13 + 0.026 * (b.datar ? geser : gulung);
        for (let i = 0; i <= b.m; i++) { const s0 = i / b.m * b.L - H; let u = s0 * d + geser, z, sh = 1;                 // u searah tarikan
          const ujung = b.datar ? H : H - gulung, x0 = u * d, sel = (x0 + H) / S - 0.5; if (u <= ujung) { const g = Math.cos(PI * (sel + b.n)) * (b.datar ? 1 : -1) * (b.datar ? 1 : seg(ujung, -H, H, E.lin)); z = g * amp; sh = 1 - renggang * 0.5 * (0.5 - g / 2); }
          else { const f = (u - ujung) / R0, R = Math.max(0.05, R0 - f * 0.0042); z = R0 - Math.cos(f) * R; u = ujung + Math.sin(f) * R; sh = 0.72 + 0.28 * Math.cos(f - 2.2); }
          for (let j = 0; j < 2; j++) { const q = i * 2 + j, v = b.pos + (j ? hw : -hw); b.datar ? P.setXYZ(q, u * d, v, z) : P.setXYZ(q, v, u * d, z); const e = sh * (1 - renggang * 0.0); C.setXYZ(q, e, e, e); } }
        P.needsUpdate = C.needsUpdate = true;
      };

      const akhir = tegak ? { look: [0, 4.75, 0], dir: [0.02, 0.09, 1], fit: [6.1, 10.7] } : { look: [-0.05, 3.1, 0], dir: [0, 0.11, 1], fit: [12.8, 7.9] };
      return {
        duration: 7.2,
        shots: [{ t: 0, look: [CX, CY, CZ], dir: [0, 0, 1], fit: [5.4, 7.6] }, { t: 1.0, look: [CX, CY, CZ], dir: [0, 0, 1], fit: [5.4, 7.6] }, { t: 2.6, look: [CX, CY, CZ], dir: [-0.12, 0.05, 1], fit: [6.6, 8.2], ease: E.sine }, { t: 4.4, look: [RX, HB + 2.6, RZ], dir: [0.2, 0.12, 1], fit: [6.4, 6.0] }, { t: 5.0, look: [RX + 0.1, HB + 2.5, RZ], dir: [0.12, 0.12, 1], fit: [6.6, 6.2], ease: E.sine }, { t: 6.8, ...akhir }],
        update(t) {
          a(t); rumah.hidup(t); ph.hidup(t); kb.hidup(t); goyang.forEach(f => f(t)); perahu.forEach(f => f(t)); kk(t); lp.forEach((g, i) => g.rotation.set(Math.sin(t * 1.3 + i) * 0.06, 0, Math.sin(t * 1.1 + i * 2) * 0.09));
          const q = seg(t, 4.9, 6.2, E.back); papan.visible = t > 4.85; papan.rotation.x = lerp(-PI / 2, 0, q);
          AN.visible = t < 4.4; if (!AN.visible) return; const rg = seg(t, 0.68, 1.0, E.sine), urut = [6, 7, 3, 10, 0, 13, 5, 8, 2, 11, 4, 9, 1, 12];
          datar.forEach(b => { const m = 0.95 + urut.indexOf(b.n) * 0.075, g = seg(t, m, m + 0.95, E.sine) * (CW + 0.1), j = Math.max(0, t - m - 0.9); b.G.visible = j < 1.3; anyam(b, g, 0, rg); b.G.position.set(b.arah * j * 1.4, -4.6 * j * j + j * 0.8, j * 1.6 + 0); });
          berdiri.forEach(b => { const m = 2.05 + Math.abs(b.n - 4.5) * 0.09 + (b.n % 2) * 0.12, g = seg(t, m, m + 0.8, E.sine) * (CH + 0.1), j = Math.max(0, t - m - 0.72); b.G.visible = j < 1.2; anyam(b, 0, g, rg); b.G.position.set((b.n - 4.5) * j * 0.5, b.arah < 0 ? -4.2 * j * j + j * 1.4 : -3 * j * j - j * 0.4, j * 2.0); });
        }
      };
    }
  });
})();
