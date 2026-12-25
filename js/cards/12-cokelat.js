/* Cokelat Hangat: sampul jadi selongsong mug, lepas dan menggulung jadi wafer, lalu tercebur ke cokelat berisi manusia salju marshmallow. */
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
  const YC = 3.62;                                                          // tinggi permukaan cokelat

  /* ---------- meja dan suasana dapur malam ---------- */
  const ruang = (k, A) => {
    const T = k.THREE, r = k.rng(12);
    k.scene.fog = new T.Fog('#4a2114', 16, 40);
    const latar = k.canvasTex(2048, 1024, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#26100b'); g.addColorStop(0.34, '#5a2414'); g.addColorStop(0.47, '#a35228'); g.addColorStop(0.54, '#6b3019'); g.addColorStop(1, '#3a180d'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      const bulat = (x, y, R, warna, a) => { const q = c.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, warna); q.addColorStop(0.72, warna); q.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = a; c.fillStyle = q; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); };
      A.kabur(c, w, h, 10, c => { for (const x of [40, 420, 800, 1180, 1560, 1940]) { c.fillStyle = '#23405f'; c.fillRect(x - 74, 330, 148, 140); c.fillStyle = '#6d3520'; c.fillRect(x - 5, 330, 10, 140); c.fillRect(x - 74, 396, 148, 8); c.strokeStyle = '#7d4026'; c.lineWidth = 14; c.strokeRect(x - 78, 326, 156, 150); c.fillStyle = '#7a2f1c'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(x + s * 40, 316); c.lineTo(x + s * 104, 316); c.lineTo(x + s * 104, 486); c.quadraticCurveTo(x + s * 84, 400, x + s * 40, 316); c.fill(); } } });                                             // jendela malam yang kabur di kejauhan
      c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 230; i++) { const x = r() * w, y = 425 + Math.sin(x / 81.5) * 26 + (r() - 0.5) * (i % 3 ? 60 : 190); bulat(x, y, 4 + r() * 11, ['#ffb45c', '#ff8a4a', '#ffd48a', '#e8503c', '#6fc0a8'][Math.floor(r() * 5)], 0.22 + r() * 0.4); }
      c.globalAlpha = 1;
    });
    A.kubah(latar, 36, 1.5);
    const papan = (bump) => (c, w, h) => {
      const q = k.rng(5); for (let i = 0; i < 6; i++) {
        const y = (i * h) / 6; c.fillStyle = bump ? '#aaa' : ['#8a4a26', '#7c4122', '#935230', '#824525', '#8f4d29', '#77401f'][i]; c.fillRect(0, y, w, h / 6);
        for (let j = 0; j < 46; j++) { const yy = y + q() * (h / 6), a = 3 + q() * 7; c.strokeStyle = bump ? `rgba(40,40,40,${0.1 + q() * 0.25})` : `rgba(${q() > 0.6 ? '196,122,70' : '58,24,10'},${0.06 + q() * 0.16})`; c.lineWidth = 0.6 + q() * 2; c.beginPath(); for (let x = 0; x <= w; x += 32) c.lineTo(x, yy + Math.sin((x / w) * 6.283 * (1 + (j % 3)) + j) * a); c.stroke(); }
        c.fillStyle = bump ? '#000' : 'rgba(30,10,4,.85)'; c.fillRect(0, y, w, 4);
      }
    };
    const kayu = new T.MeshPhysicalMaterial({ map: A.kanvas(1024, 1024, papan(false), 3, 3), bumpMap: A.kanvas(1024, 1024, papan(true), 3, 3, false), bumpScale: 1.6, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.35 });
    const meja = k.mesh(new T.CircleGeometry(34, 64), kayu, k.scene); meja.rotation.x = -Math.PI / 2; meja.castShadow = false;
  };

  /* ---------- marshmallow: silinder empuk bersudut bulat ---------- */
  const empuk = (k, r, h, m, induk, pos) => { const b = r * 0.42, p = [[0.001, 0]]; for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + (i / 5) * Math.PI / 2; p.push([r - b + Math.cos(a) * b, b + Math.sin(a) * b]); } for (let i = 0; i <= 5; i++) { const a = (i / 5) * Math.PI / 2; p.push([r - b + Math.cos(a) * b, h - b + Math.sin(a) * b]); } p.push([0.001, h]); return k.lathe(p, m, induk, pos, 26); };

  const tongkatPermen = (k, A, tinggi, r, lengkung, induk, warna = '#c9232d') => {
    const T = k.THREE, L = tinggi + lengkung * 4, p = [[0, 0, 0], [0, tinggi * 0.33, 0], [0, tinggi * 0.66, 0], [0, tinggi, 0]]; for (let i = 1; i <= 6; i++) { const a = Math.PI - (i / 6) * Math.PI * 1.12; p.push([lengkung + Math.cos(a) * lengkung, tinggi + Math.sin(a) * lengkung, 0]); }
    const garis = A.kanvas(128, 128, (c, w) => { c.fillStyle = '#fff4e4'; c.fillRect(0, 0, w, w); c.fillStyle = warna; for (const o of [-w, 0, w]) { c.beginPath(); c.moveTo(o, 0); c.lineTo(o + w * 0.46, 0); c.lineTo(o + w * 1.46, w); c.lineTo(o + w, w); c.fill(); c.beginPath(); c.moveTo(o + w * 0.64, 0); c.lineTo(o + w * 0.74, 0); c.lineTo(o + w * 1.74, w); c.lineTo(o + w * 1.64, w); c.fill(); } }, Math.round(L / (r * 5)), 1);
    const kurva = new T.CatmullRomCurve3(p.map(v => new T.Vector3(...v))), m = new T.MeshPhysicalMaterial({ map: garis, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12 });
    const g = k.group(induk); k.mesh(new T.TubeGeometry(kurva, Math.max(40, Math.round(L * 5)), r, 10), m, g);
    const e = kurva.getPoint(1); k.ball(r, A.glasir('#fff4e4'), g, [e.x, e.y, 0], 14); return g;
  };

  /* ---------- mug dan isinya, dipakai sampul dan adegan ---------- */
  const buatMug = (k, A) => {
    const T = k.THREE, PI = Math.PI, r = k.rng(3), G = k.group(), { gerak, glasir, kain } = A;
    // alas rajut
    const rj = A.kanvas(64, 64, A.rajut, 30, 1, false), alas = k.group(G);
    [['#b8352f', 2.72, 0.17], ['#f1dcb6', 2.36, 0.19], ['#b8352f', 2.05, 0.2]].forEach(([w, R, t]) => { const m = new T.MeshPhysicalMaterial({ color: w, roughness: 0.95, bumpMap: rj, bumpScale: 5, sheen: 0.5, sheenColor: new T.Color('#ffd9c4') }), q = k.mesh(new T.TorusGeometry(R, t, 8, 56), m, alas, [0, 0.16, 0]); q.rotation.x = PI / 2; });
    k.cyl(2.1, 2.1, 0.2, kain('#b8352f'), alas, [0, 0.14, 0], 40);
    for (let i = 0; i < 40; i++) { const a = (i / 40) * 2 * PI; k.ball(0.1, kain('#f1dcb6'), alas, [Math.cos(a) * 2.95, 0.12, Math.sin(a) * 2.95], 7); }

    // mug berglasir dengan lukisan tangan
    const mug = gerak(G, [0, 0.26, 0]), prof = new T.CatmullRomCurve3([[1.2, 0], [1.62, 0.02], [1.86, 0.3], [1.97, 1.1], [2.0, 2.2], [2.03, 3.2], [2.08, 3.68], [2.03, 3.8], [1.93, 3.72], [1.88, 3.3]].map(p => new T.Vector3(p[0], p[1], 0))).getSpacedPoints(40).map(p => [p.x, p.y]);
    const lukis = k.canvasTex(2048, 1024, (c, w, h) => {
      const g = c.createLinearGradient(0, h, 0, 0); g.addColorStop(0, '#0f5257'); g.addColorStop(0.4, '#1b7a7b'); g.addColorStop(1, '#2b9590'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(${r() > 0.5 ? '180,235,220' : '8,50,56'},.16)`; c.beginPath(); c.arc(r() * w, r() * h, 1 + r() * 3, 0, 7); c.fill(); }
      const Y = f => h * (1 - f), krem = '#fdf0d6';
      c.fillStyle = krem; c.fillRect(0, Y(0.23), w, 9); c.fillRect(0, Y(0.25), w, 4);
      for (let i = 0; i < 16; i++) {
        const x = (i + 0.5) * w / 16, y = Y(0.4); c.fillStyle = krem; c.strokeStyle = krem; c.lineCap = 'round';
        if (i % 2) { for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(x, y - 92 + q * 34); c.lineTo(x + 24 + q * 9, y - 36 + q * 34); c.lineTo(x - 24 - q * 9, y - 36 + q * 34); c.fill(); } c.fillRect(x - 5, y + 30, 10, 20); }
        else { c.lineWidth = 6; for (let a = 0; a < 6; a++) { c.save(); c.translate(x, y - 20); c.rotate(a * PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -54); c.moveTo(0, -32); c.lineTo(-15, -46); c.moveTo(0, -32); c.lineTo(15, -46); c.stroke(); c.restore(); } }
        c.fillStyle = '#f0a24b'; c.beginPath(); c.arc(x + w / 32, y - 50, 8, 0, 7); c.arc(x + w / 32, y + 12, 8, 0, 7); c.fill();
      }
      // glasir krem meleleh dari bibir mug
      c.fillStyle = krem; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, Y(0.66)); const n = 28; for (let i = 0; i < n; i++) { const x0 = i * w / n, s = w / n, d = i % 2 ? -22 : 34 + ((i * 37) % 5) * 16; c.bezierCurveTo(x0 + s * 0.45, Y(0.66), x0 + s * 0.1, Y(0.66) + d, x0 + s * 0.5, Y(0.66) + d); c.bezierCurveTo(x0 + s * 0.9, Y(0.66) + d, x0 + s * 0.55, Y(0.66), x0 + s, Y(0.66)); } c.lineTo(w, 0); c.fill();
    });
    const bodi = new T.MeshPhysicalMaterial({ map: lukis, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.1 }); k.lathe(prof, bodi, mug, null, 60);
    const teal = glasir('#1b7a7b', { roughness: 0.32 }), telinga = k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[1.85, 3.05, 0], [2.6, 3.25, 0], [3.25, 2.75, 0], [3.3, 1.9, 0], [2.75, 1.1, 0], [1.9, 0.95, 0]].map(p => new T.Vector3(...p))), 40, 0.27, 16), teal, mug); telinga.scale.z = 1.25;

    // cokelat, buih, dan krim kocok
    k.mesh(new T.CircleGeometry(1.93, 56), glasir('#5b2a12', { roughness: 0.22 }), G, [0, YC, 0]).rotation.x = -PI / 2;
    const buih = k.group(G); for (let i = 0; i < 64; i++) { const a = r() * 2 * PI, R = 1.88 - r() * r() * 0.35; const b = k.ball(0.035 + r() * 0.07, glasir(i % 3 ? '#a9683a' : '#8a4f28'), buih, [Math.cos(a) * R, YC, Math.sin(a) * R], 6); b.scale.y = 0.5; }
    const krim = kain('#fff1dd', '#fff'), ks = k.group(G, [0.55, YC, -0.75]);
    const sp = []; for (let i = 0; i <= 110; i++) { const f = i / 110, a = f * 2 * PI * 4.2, R = 0.92 * (1 - f) ** 0.8; sp.push(new T.Vector3(Math.cos(a) * R, 0.08 + f * 1.25, Math.sin(a) * R * 0.86)); }
    const kg = new T.TubeGeometry(new T.CatmullRomCurve3(sp), 200, 0.3, 14), kp = kg.attributes.position, tengah = new T.CatmullRomCurve3(sp);
    for (let i = 0; i <= 200; i++) { const c = tengah.getPointAt(i / 200), s = 1 - 0.62 * (i / 200); for (let j = 0; j <= 14; j++) { const q = i * 15 + j, al = s * (1 + 0.16 * Math.cos(j / 14 * 2 * PI * 5)); kp.setXYZ(q, c.x + (kp.getX(q) - c.x) * al, c.y + (kp.getY(q) - c.y) * al, c.z + (kp.getZ(q) - c.z) * al); } } kg.computeVertexNormals(); k.mesh(kg, krim, ks); k.cone(0.13, 0.35, krim, ks, [0, 1.42, 0], 14);
    const meses = ['#e2453b', '#f3b23f', '#2b9590', '#fff', '#e98aa0']; for (let i = 0; i < 28; i++) { const f = r() * 0.8, a = r() * 6.28, R = 0.95 * (1 - f) + 0.2; const s = k.cyl(0.025, 0.025, 0.14, glasir(meses[i % 5]), ks, [Math.cos(a) * R, 0.25 + f * 1.2, Math.sin(a) * R * 0.86], 7); s.rotation.set(r() * 3, r() * 3, r() * 3); }

    // kayu manis, bunga lawang, tongkat permen
    const manis = (x, z, rz, rx, h) => { const g = k.group(G, [x, YC - 0.5, z]); g.rotation.set(rx, 0, rz); const pts = []; for (let i = 0; i <= 40; i++) { const f = i / 40, a = (f - 0.5) * 4.4 * PI, R = 0.07 + Math.abs(f - 0.5) * 0.2; pts.push([Math.sign(f - 0.5) * 0.13 + Math.cos(a * Math.sign(f - 0.5)) * R, Math.sin(a) * R]); } const m = k.mat('#a5612c', { roughness: 0.75 }); for (const s of [-1, 1]) { const sh = new T.Shape(), p = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 2.6 * PI, R = 0.17 - i * 0.0042; p.push([s * (0.14 + Math.cos(a + 1.2) * R), Math.sin(a + 1.2) * R]); } p.forEach((v, i) => sh[i ? 'lineTo' : 'moveTo'](...v)); for (let i = 26; i >= 0; i--) { const a = i / 26 * 2.6 * PI, R = 0.14 - i * 0.0042; sh.lineTo(s * (0.14 + Math.cos(a + 1.2) * R), Math.sin(a + 1.2) * R); } const e = k.mesh(new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }), m, g); e.rotation.x = -PI / 2; } return g; };
    manis(1.5, -0.5, -0.42, -0.1, 2.5); manis(1.28, 0.05, -0.34, 0.02, 2.0);
    const tp = tongkatPermen(k, A, 1.75, 0.12, 0.34, G); tp.position.set(-0.35, YC - 0.5, -1.3); tp.rotation.set(-0.12, PI, 0.22);

    // manusia salju marshmallow
    const putih = kain('#fff0e2', '#ffffff'), hitam = glasir('#2a1510'), jeruk = glasir('#ee7a2c'), pipi = k.mat('#f3a08e');
    const wajah = (g, R, y, tidur) => {
      for (const s of [-1, 1]) { const a = s * 0.42; if (tidur) k.tube([[-0.07, 0, 0], [0, -0.05, 0.012], [0.07, 0, 0]].map(p => [Math.sin(a) * R + p[0], y + 0.09 + p[1], Math.cos(a) * R + p[2]]), 0.02, hitam, g, 10); else { const m = k.ball(0.062, hitam, g, [Math.sin(a) * R, y + 0.09, Math.cos(a) * R], 12); m.scale.y = 1.25; } const p = k.ball(0.075, pipi, g, [Math.sin(s * 0.72) * R * 0.985, y - 0.06, Math.cos(s * 0.72) * R * 0.985], 10); p.scale.set(1, 0.7, 0.35); p.rotation.y = s * 0.72; }
      const h = k.cone(0.055, 0.26, jeruk, g, [0, y + 0.01, R + 0.1], 12); h.rotation.x = PI / 2;
      k.tube([[-0.13, y - 0.12, R - 0.01], [-0.06, y - 0.175, R + 0.012], [0.06, y - 0.175, R + 0.012], [0.13, y - 0.12, R - 0.01]], 0.018, hitam, g, 12);
    };
    const orang = (x, z, ry, s, isi) => { const g = gerak(G, [x, YC, z]); g.rotation.y = ry; g.scale.setScalar(s); isi(g); return { g, x, z, ry }; };
    const syal = (g, R, y, warna) => { const m = kain(warna, '#ffe0c0'), t = k.mesh(new T.TorusGeometry(R, 0.11, 12, 32), m, g, [0, y, 0]); t.rotation.x = PI / 2; t.scale.z = 1.15; const u = k.rbox(0.2, 0.46, 0.09, 0.04, m, g, [0.22, y - 0.22, R + 0.05]); u.rotation.z = 0.18; };
    const kawan = [
      orang(-0.72, 0.78, -0.12, 1.12, g => { // si besar bertopi Santa, lengannya di bibir mug
        empuk(k, 0.6, 0.85, putih, g, [0, -0.42, 0]); empuk(k, 0.5, 0.74, putih, g, [0, 0.42, 0]); wajah(g, 0.5, 0.8); syal(g, 0.5, 0.46, '#2b9590');
        const mr = kain('#c8262e', '#ffb0a0'); const t = k.group(g, [0.03, 1.12, -0.02]); t.rotation.z = -0.16; const l = k.mesh(new T.TorusGeometry(0.42, 0.1, 12, 28), kain('#fff6ea'), t); l.rotation.x = PI / 2; k.lathe([[0.42, 0], [0.4, 0.15], [0.3, 0.38], [0.17, 0.58], [0.08, 0.68], [0.001, 0.7]], mr, t, null, 28); k.tube([[0, 0.6, 0], [0.18, 0.68, 0], [0.36, 0.55, 0.03], [0.44, 0.36, 0.05]], 0.09, mr, t, 14); k.ball(0.14, kain('#fff6ea'), t, [0.46, 0.27, 0.06], 14);
        const ranting = k.mat('#6b3c20'); k.tube([[-0.5, 0.2, 0.1], [-0.72, 0.42, 0.3], [-0.66, 0.3, 0.62]], 0.045, ranting, g, 12); k.tube([[0.5, 0.2, 0.1], [0.76, 0.5, 0.32], [0.72, 0.36, 0.52]], 0.045, ranting, g, 12);
      }),
      orang(0.72, 0.92, 0.2, 0.98, g => { // si santai: mata terpejam, handuk di kepala, ban permen
        empuk(k, 0.52, 0.7, putih, g, [0, -0.36, 0]); empuk(k, 0.45, 0.66, putih, g, [0, 0.3, 0]); wajah(g, 0.45, 0.64, true);
        const t = k.group(g, [0, 0.98, 0]); t.rotation.set(0.05, 0.3, 0.05); [0, 0.1].forEach(y => k.rbox(0.52, 0.1, 0.4, 0.045, kain(y ? '#f3b23f' : '#f7c76a'), t, [0, y, 0]));
        for (let i = 0; i < 12; i++) { const a0 = i / 12 * 2 * PI, q = k.mesh(new T.TorusGeometry(0.66, 0.19, 10, 4, PI / 6 + 0.002), glasir(i % 2 ? '#fff4e4' : '#d92f3a'), g, [0, 0.02, 0]); q.rotation.set(-PI / 2, 0, a0); }
      }),
      orang(-1.25, -0.42, 0.45, 0.72, g => { // si kecil
        empuk(k, 0.5, 0.7, putih, g, [0, -0.35, 0]); empuk(k, 0.44, 0.62, putih, g, [0, 0.3, 0]); wajah(g, 0.44, 0.6); syal(g, 0.44, 0.34, '#e9a13a');
        const b = kain('#7a4fa0', '#e8c8ff'); k.lathe([[0.42, 0], [0.4, 0.16], [0.27, 0.32], [0.001, 0.38]], b, g, [0, 0.85, 0], 24); k.ball(0.13, kain('#fff6ea'), g, [0, 1.28, 0], 12);
      })
    ];
    for (const [x, z, s, q] of [[0.05, 1.45, 0.17, 0.4], [1.45, 0.42, 0.16, 1], [-0.25, 0.1, 0.17, 2], [-1.55, 0.35, 0.14, 0.2]]) { const g = k.group(G, [x, YC - 0.03, z]); g.rotation.set(0.25, q, 0.2); empuk(k, s, s * 1.5, putih, g); }

    // uap
    const uapTex = k.canvasTex(128, 128, (c, w) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,240,222,.7)'); g.addColorStop(0.5, 'rgba(255,238,220,.25)'); g.addColorStop(1, 'rgba(255,238,220,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
    const uap = Array.from({ length: 12 }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({ map: uapTex, transparent: true, depthWrite: false, opacity: 0, rotation: i })); G.add(s); return { s, f: i / 12, x: (r() - 0.5) * 1.8, z: (r() - 0.7) * 1.3 }; });
    return { G, mug, kawan, hidup(t, kuat = 1) {
      kawan.forEach((q, i) => { const a = t * 1.5 + i * 2.1; q.g.position.set(q.x + Math.sin(t * 0.4 + i) * 0.03, YC + Math.sin(a) * 0.055, q.z); q.g.rotation.set(Math.sin(a * 0.8) * 0.05, q.ry + Math.sin(t * 0.5 + i * 2) * 0.13, Math.cos(a) * 0.05); });
      uap.forEach(u => { const p = ((t * 0.13 + u.f) % 1 + 1) % 1; u.s.position.set(u.x + Math.sin(p * 5 + u.f * 9 + t * 0.3) * 0.35, YC + 0.5 + p * 3.4, u.z - 0.4); u.s.scale.set(0.9 + p * 1.5, 1.3 + p * 1.9, 1); u.s.material.opacity = Math.sin(p * Math.PI) * 0.2 * kuat; });
    } };
  };

  /* ---------- kue dan rempah di meja ---------- */
  const kueKering = (k, A, x, y, z, R = 0.75, rx = 0, seed = 1) => {
    const r = k.rng(seed), g = k.group(k.scene, [x, y, z]); g.rotation.set(rx, r() * 6, 0);
    k.lathe([[0.001, 0], [R * 0.9, 0], [R, 0.07], [R * 0.97, 0.16], [R * 0.7, 0.24], [0.001, 0.27]], k.mat('#c98744', { roughness: 0.9 }), g, null, 32);
    for (let i = 0; i < 11; i++) { const a = r() * 6.28, q = Math.sqrt(r()) * R * 0.8, b = k.ball(0.07 + r() * 0.05, A.glasir('#4a2110'), g, [Math.cos(a) * q, 0.21, Math.sin(a) * q], 6); b.scale.set(1.1, 0.7, 0.9); b.rotation.y = r() * 3; }
    return g;
  };
  const lawang = (k, x, z, s, ry, y = 0.05) => { const g = k.group(k.scene, [x, y, z]); g.scale.setScalar(s); g.rotation.y = ry; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = k.ball(0.2, k.mat('#7a3a1c', { roughness: 0.6 }), g, [Math.cos(a) * 0.3, 0.05, Math.sin(a) * 0.3], 10); q.scale.set(1.35, 0.42, 0.5); q.rotation.y = -a; k.ball(0.07, k.phys('#c9803a', { clearcoat: 1, clearcoatRoughness: 0.2 }), g, [Math.cos(a) * 0.32, 0.11, Math.sin(a) * 0.32], 8); } };
  const beri = (k, A, x, z, ry) => { const T = k.THREE, g = k.group(k.scene, [x, 0.06, z]); g.rotation.y = ry; const s = new T.Shape(); s.moveTo(0, 0); for (let i = 0; i < 4; i++) { const u = i * 0.3; s.quadraticCurveTo(u + 0.13, 0.12, u + 0.2, 0.34); s.quadraticCurveTo(u + 0.24, 0.16, u + 0.3, 0.14); } s.lineTo(1.4, 0); for (let i = 3; i >= 0; i--) { const u = i * 0.3; s.quadraticCurveTo(u + 0.24, -0.16, u + 0.2, -0.34); s.quadraticCurveTo(u + 0.13, -0.12, u, i ? -0.14 : 0); } for (const a of [-0.4, 0.75, 2.6]) { const d = k.mesh(new T.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 4 }), A.glasir('#1f6b45'), g); d.rotation.set(-Math.PI / 2, 0, a); d.position.y = 0.03; } for (const [u, v] of [[0, 0], [0.24, 0.1], [0.08, 0.26]]) k.ball(0.15, A.glasir('#d3222c'), g, [u, 0.13, v], 16); };

  Kartu.register({
    id: 'cokelat', name: 'Cokelat Hangat', opening: 'Sampul menggulung jadi wafer, lalu tercebur', tune: 'wish', bg: '#3a180d', img: 'img/cokelat.jpg',
    defaults: { to: 'Untuk teman begadangku', message: 'Selamat Natal! Semoga harimu semanis cokelat ini, dan pelukan selalu datang sebelum dingin.', from: 'Dari yang paling suka marshmallow' },

    cover(c, w) {
      c.textAlign = 'center'; c.fillStyle = '#fff0d8'; c.shadowColor = 'rgba(30,8,2,.75)'; c.shadowBlur = 16; c.shadowOffsetY = 4;
      c.font = '78px "Yeseva One", serif'; c.fillText('Hangatnya', w / 2, 92); c.fillText('Natal', w / 2, 168);
    },

    poster(k) {
      const A = alat(k); ruang(k, A);
      k.light({ key: '#ffdfb0', power: 2.5, from: [-5, 9, 6], sky: '#ffdcc0', ground: '#6b2f18', fill: 0.75, size: 7, env: 0.55, map: 2048 });
      k.bulb('#ff9a4a', 26, 14, k.scene, [4.5, 5.5, -3.5]);
      const m = buatMug(k, A); m.mug.rotation.y = -0.5; m.hidup(1.2, 1.3);
      kueKering(k, A, -2.9, 0, 2.2, 0.85, 0, 4); kueKering(k, A, -2.6, 0.26, 2.3, 0.8, 0.05, 8); lawang(k, 2.35, 3.1, 0.9, 0.3); beri(k, A, -1.1, 3.35, 0.2);
      A.lebur(k.scene);
      return { shots: [{ t: 0, look: [0.1, 3.75, 0], dir: [0.12, 0.42, 1], fit: [5.5, 7.9] }], update() {} };
    },

    build(k) {
      const T = k.THREE, { seg, E, lerp, clamp } = k, PI = Math.PI, A = alat(k), tegak = k.portrait, MX = tegak ? 0 : -2.75;
      ruang(k, A);
      k.light({ key: '#ffdfb0', power: 2.4, from: [-5, 11, 8], sky: '#ffdcc0', ground: '#6b2f18', fill: 0.8, size: 10, env: 0.5, map: 2048 });
      k.bulb('#ff9a4a', 26, 16, k.scene, [MX + 4, 5.5, -4]);
      const M = buatMug(k, A); M.G.position.x = MX;

      // isi meja
      const X = tegak ? 1 : 0;
      kueKering(k, A, MX - 3.1, 0, 1.7, 0.85, 0, 4); kueKering(k, A, MX - 3.0, 0.26, 1.75, 0.8, 0, 8); kueKering(k, A, MX - 3.2, 0.52, 1.65, 0.76, 0, 9); lawang(k, MX - 1.9, 3.5, 0.8, 0.3); lawang(k, MX + 1.9, 3.7, 0.65, 1); beri(k, A, MX - 0.7, 3.6, 0.1);
      if (!X) { kueKering(k, A, 5.7, 0, 1.6, 0.9, 0, 5); kueKering(k, A, 5.5, 0.26, 1.5, 0.85, 0.04, 6); beri(k, A, 3.2, 2.4, -0.3); lawang(k, 1.3, 2.7, 0.9, 0); kueKering(k, A, 0.9, 0, -2.6, 0.9, 0, 11); }
      kueKering(k, A, MX - 5, 0, -2.5, 1, 0, 12);
      for (const [x, z, s, w] of [[MX - 4.6, -0.6, 0.62, '#c8262e'], [tegak ? 4.2 : 7.4, -0.8, 0.75, '#e9a13a'], [tegak ? 4.6 : 6.9, 0.9, 0.5, '#1b7a7b']]) { k.ball(s, A.glasir(w), k.scene, [x, s, z], 28); k.cyl(s * 0.2, s * 0.2, s * 0.24, k.gold(), k.scene, [x + s * 0.3, s * 1.95, z], 14).rotation.z = -0.3; }

      /* ---------- kue jahe berisi ucapan, tergantung di dua tongkat permen ---------- */
      const PW = tegak ? 5.1 : 4.75, PH = tegak ? 4.0 : 3.75, PY = tegak ? 8.2 : 3.25, SX = tegak ? 0 : 2.85, SZ = tegak ? -1.9 : 0.4, tiang = A.gerak(k.scene, [SX, 0, SZ]);
      const TT = PY + PH / 2 + 0.75, LX = PW / 2 + 0.75;
      for (const s of [-1, 1]) { const q = tongkatPermen(k, A, TT, 0.2, 0.5, tiang); q.position.set(s * LX, 0, -0.25); q.rotation.y = s > 0 ? PI : 0; empuk(k, 0.55, 0.5, A.kain('#fff0e2'), tiang, [s * LX, 0, -0.25]); }
      const ayun = A.gerak(tiang, [0, TT, 0]), kue = k.group(ayun, [0, PY - TT, 0]);
      const X2 = PW / 2 + 0.34, Y2 = PH / 2 + 0.34, tepi = new T.Shape(), gel = (n, f) => { for (let i = 0; i < n; i++) f(i); }; const nx = 11, ny = 9;
      tepi.moveTo(-X2, -Y2); gel(nx, i => tepi.absarc(-X2 + (i + 0.5) * 2 * X2 / nx, -Y2, X2 / nx, PI, 2 * PI)); gel(ny, i => tepi.absarc(X2, -Y2 + (i + 0.5) * 2 * Y2 / ny, Y2 / ny, -PI / 2, PI / 2)); gel(nx, i => tepi.absarc(X2 - (i + 0.5) * 2 * X2 / nx, Y2, X2 / nx, 0, PI)); gel(ny, i => tepi.absarc(-X2, Y2 - (i + 0.5) * 2 * Y2 / ny, Y2 / ny, PI / 2, 1.5 * PI));
      const pori = (warna) => (c, w, h) => { const q = k.rng(8); c.fillStyle = warna ? '#b46a2f' : '#999'; c.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { c.fillStyle = warna ? `rgba(${q() > 0.5 ? '226,150,84' : '110,52,16'},.22)` : `rgba(0,0,0,${q() * 0.4})`; c.beginPath(); c.arc(q() * w, q() * h, 1 + q() * 6, 0, 7); c.fill(); } };
      const jahe = new T.MeshStandardMaterial({ map: A.kanvas(512, 512, pori(true), 0.3, 0.3), bumpMap: A.kanvas(512, 512, pori(false), 0.3, 0.3, false), bumpScale: 2.5, roughness: 0.85 });
      k.mesh(new T.ExtrudeGeometry(tepi, { depth: 0.2, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 4, curveSegments: 6 }), jahe, kue, [0, 0, -0.32]);
      const icing = A.glasir('#fff3df'), ombak = []; for (let i = 0; i <= 200; i++) { const f = i / 200, kel = 2 * (PW + PH) + 0.5, u = f * kel, a = PW + 0.16, b = PH + 0.16; let x, y; if (u < a) { x = -a / 2 + u; y = -b / 2; } else if (u < a + b) { x = a / 2; y = -b / 2 + u - a; } else if (u < 2 * a + b) { x = a / 2 - (u - a - b); y = b / 2; } else { x = -a / 2; y = b / 2 - Math.min(b, u - 2 * a - b); } ombak.push([x, y, 0.03]); }
      k.tube(ombak, 0.1, icing, kue, 210);
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const p = k.ball(0.3, A.glasir(sx * sy > 0 ? '#d3222c' : '#1f8a6b'), kue, [sx * (PW / 2 + 0.12), sy * (PH / 2 + 0.12), 0.06], 22); p.scale.z = 0.75; }
      for (let i = 0; i < 9; i++) for (const s of [-1, 1]) if (i !== 0 && i !== 8) k.ball(0.075, icing, kue, [(i / 8 - 0.5) * (PW + 0.3), s * (PH / 2 + 0.36), -0.03], 7);
      const pn = k.message(PW, PH, { px: 1500, bg: '#fff4e0', ink: '#43200f', accent: '#b3202a', radius: 0.045, pad: 0.115, decor: (c, w, h) => { c.strokeStyle = '#e4b27a'; c.lineWidth = 5; c.setLineDash([4, 22]); c.lineCap = 'round'; c.beginPath(); c.roundRect(48, 48, w - 96, h - 96, 40); c.stroke(); } }, kue, [0, 0, 0.09]); pn.renderOrder = 5;
      const pita = A.kain('#c8262e', '#ffb0a0'); for (const s of [-1, 1]) { const px = s * (LX - 0.98); k.tube([[px, 0.1, -0.24], [px + 0.02 * s, -0.3, -0.12], [px, PY + PH / 2 + 0.25 - TT, -0.12]], 0.06, pita, ayun, 12); k.mesh(new T.TorusGeometry(0.23, 0.06, 10, 24), pita, ayun, [px, 0.14, -0.25]).rotation.y = PI / 2; for (const q of [-1, 1]) { const b = k.mesh(new T.TorusGeometry(0.17, 0.065, 10, 20), pita, ayun, [px + q * 0.2, PY + PH / 2 + 0.34 - TT, 0.02]); b.scale.set(1.25, 0.8, 1); b.rotation.z = q * 0.35; } k.ball(0.1, pita, ayun, [px, PY + PH / 2 + 0.32 - TT, 0.06], 12); }
      A.lebur(k.scene);

      /* ---------- sampul: lembar -> selongsong -> gulungan wafer ---------- */
      const W = 5, H = 7, N = 150, r0 = 0.44, SY = 3.75, SZ0 = 3.35, gul = k.group();
      const wafer = k.canvasTex(1000, 700, (c, w, h) => { c.fillStyle = '#d9974f'; c.fillRect(0, 0, w, h); c.lineWidth = 15; for (let i = -14; i < 30; i++) { c.strokeStyle = i % 2 ? '#7a3c18' : '#efbd77'; c.beginPath(); c.moveTo(i * 50, 0); c.lineTo(i * 50 + 500, h); c.stroke(); } });
      const lg = new T.PlaneGeometry(W, H, N, 1), LP = lg.attributes.position, LC = new Float32Array(LP.count * 3), asal = Float32Array.from({ length: LP.count }, (_, i) => LP.getX(i) + W / 2); lg.setAttribute('color', new T.BufferAttribute(LC, 3));
      const jml = lg.index.count; lg.addGroup(0, jml, 0); lg.addGroup(0, jml, 1);
      const lembar = new T.Mesh(lg, [new T.MeshBasicMaterial({ map: k.coverTex, vertexColors: true, toneMapped: false }), new T.MeshBasicMaterial({ map: wafer, vertexColors: true, side: T.BackSide, toneMapped: false })]); lembar.frustumCulled = false; lembar.castShadow = true; gul.add(lembar);
      const lekuk = (p, b) => {
        const c0 = p * (W + 0.3);
        for (let i = 0; i < asal.length; i++) { const s = asal[i]; let x = s, z = 0, sh = 1; if (s < c0) { const f = (c0 - s) / r0, R = Math.max(0.12, r0 - f * 0.021); x = c0 - Math.sin(f) * R; z = r0 - Math.cos(f) * R; sh = 0.72 + 0.28 * Math.cos(f - 2.4); } const u = x - W / 2; z -= b * u * u * 0.17; sh *= 1 - b * 0.05 * Math.abs(u) - (s >= c0 ? 0.3 * clamp(1 - (s - c0) / 0.5) * clamp(p * 9) * (1 - p) : 0); LP.setX(i, u); LP.setZ(i, z); LC[i * 3] = LC[i * 3 + 1] = LC[i * 3 + 2] = sh; }
        LP.needsUpdate = lg.attributes.color.needsUpdate = true;
      };
      // percikan cokelat saat wafer tercebur
      const cip = new T.InstancedMesh(new T.SphereGeometry(0.13, 10, 8), A.glasir('#6b3316'), 18), cr = k.rng(9), cd = Array.from({ length: 18 }, () => [cr() * 6.28, 0.6 + cr() * 1.3, 2.6 + cr() * 2.4]), Q = new T.Object3D(); cip.frustumCulled = false; k.scene.add(cip);

      const akhir = tegak ? { look: [0, 5.2, 0], dir: [0.02, 0.1, 1], fit: [6.5, 11.1] } : { look: [0.5, 2.95, 0], dir: [0.0, 0.15, 1], fit: [12.7, 7.6] };
      return {
        duration: 6.4,
        shots: [{ t: 0, look: [MX, SY, SZ0], dir: [0, 0, 1], fit: [5.4, 7.6] }, { t: 0.8, look: [MX, SY, SZ0], dir: [0, 0, 1], fit: [5.4, 7.6] }, { t: 2.1, look: [MX, 3.2, 0], dir: [-0.35, 0.3, 1], fit: [6, 7.6] }, { t: 3.5, look: [MX, 3.9, 0.1], dir: [0.12, 0.85, 1], fit: [4.3, 4.6] }, { t: 4.1, look: [MX, 4.1, 0.1], dir: [0.12, 0.7, 1], fit: [4.3, 4.6] }, { t: 6.1, ...akhir }],
        update(t) {
          M.hidup(t); M.mug.rotation.y = lerp(PI * 0.62, tegak ? -0.55 : -2.3, seg(t, 1.4, 4.4, E.sine));
          // gulung, angkat, lalu terjun ke mug
          const p = seg(t, 1.05, 2.25, E.sine), b = seg(t, 0.7, 1.15, E.sine) * (1 - seg(t, 1.9, 2.3)); lekuk(p, b);
          const a = seg(t, 2.2, 2.95, E.sine), j = seg(t, 2.95, 3.4, E.in), s = lerp(1, 0.4, a), q = 1 - a;
          const px = MX + lerp(0, 0.2, a), py = lerp(SY, 7.1, a) + Math.sin(a * PI) * 0.8 - j * 2.75, pz = lerp(SZ0, -0.1, a);
          gul.scale.set(s, s, s); gul.rotation.set(-0.1 * a, a * PI * 2, -0.2 * a);
          // pusat gulungan (x=2.5) digeser ke poros
          const g2 = 1 - q; lembar.position.set(-(W / 2 + 0.3) * g2, 0, -r0 * g2); gul.position.set(px, py + (t > 3.4 ? Math.sin((t - 3.4) * 9) * Math.exp(-(t - 3.4) * 2.5) * 0.14 : 0), pz);
          for (let i = 0; i < 18; i++) { const [ar, v, u] = cd[i], e = t - 3.32 - i * 0.004, y = u * e - 5 * e * e; Q.position.set(MX + 0.2 + Math.cos(ar) * v * e, YC + y, -0.1 + Math.sin(ar) * v * e); Q.scale.setScalar(e > 0 && y > -0.1 ? 1 : 0.0001); Q.updateMatrix(); cip.setMatrixAt(i, Q.matrix); } cip.instanceMatrix.needsUpdate = true;
          // papan kue turun dari atas lalu berayun
          const d = seg(t, 3.9, 5.3, E.bounce); tiang.position.y = (1 - d) * 15; tiang.visible = t > 3.8; const e = Math.max(0, t - 4.4); ayun.rotation.x = Math.sin(e * 5) * Math.exp(-e * 1.3) * 0.16 * seg(t, 4.4, 4.7) + Math.sin(t * 1.1) * 0.012; ayun.rotation.z = Math.sin(t * 0.8) * 0.006;
        }
      };
    }
  });
})();
