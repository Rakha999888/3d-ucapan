/* Kotak Kejutan: pita terurai, tutup kado terbang, empat dinding rebah, lalu beruang melompat keluar membawa kartu. */
(() => {
  const HIJAU = '#0f6b4c', HIJAU2 = '#0b5740', KORAL = '#e4493f', KORAL2 = '#b92f2f', KREM = '#fdf1da', EMAS = '#e3ae48';
  const PX = 172, PY = 468, PL = 34;                                       // titik silang pita di sampul 500x700 dan setengah lebarnya

  const bintang = (c, x, y, R, n = 5, r = R * 0.45) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };
  const kertas = (c, w, h, s = 1) => {                                       // motif kertas kado: pohon kecil dan bintang berselang
    c.fillStyle = HIJAU; c.fillRect(0, 0, w, h);
    for (let j = -1; j * 70 * s < h + 70; j++) for (let i = -1; i * 100 * s < w + 100; i++) {
      const x = (i * 100 + (j % 2 ? 72 : 22)) * s, y = (j * 70 + 35) * s;
      if ((i + j + 20) % 2) { c.fillStyle = '#5fae7f'; for (let q = 0; q < 3; q++) { c.beginPath(); c.moveTo(x, y - (24 - q * 13) * s); c.lineTo(x + (9 + q * 4) * s, y - (6 - q * 13) * s); c.lineTo(x - (9 + q * 4) * s, y - (6 - q * 13) * s); c.fill(); } c.fillStyle = EMAS; c.fillRect(x - 3 * s, y + 20 * s, 6 * s, 7 * s); }
      else { c.fillStyle = EMAS; bintang(c, x, y, 13 * s); }
      c.fillStyle = KREM; c.beginPath(); c.arc(x + 50 * s, y, 3.4 * s, 0, 7); c.fill();
    }
  };
  const label = c => {
    c.save(); c.translate(352, 200); c.rotate(0.05);
    const bentuk = () => { c.beginPath(); c.moveTo(-118, -122); c.lineTo(112, -122); c.lineTo(112, 122); c.lineTo(-62, 122); c.lineTo(-118, 66); c.closePath(); };
    c.save(); c.translate(7, 9); c.fillStyle = 'rgba(4,40,28,.4)'; bentuk(); c.fill(); c.restore();
    c.fillStyle = KREM; bentuk(); c.fill(); c.save(); c.scale(0.92, 0.92); c.strokeStyle = EMAS; c.lineWidth = 4; bentuk(); c.stroke(); c.restore();
    c.fillStyle = HIJAU; c.beginPath(); c.arc(-74, 78, 9, 0, 7); c.fill();
    c.fillStyle = KORAL2; c.textAlign = 'center'; c.font = '80px "Great Vibes", cursive'; c.fillText('Kado', -4, -22); c.fillText('Natal', 0, 58); c.restore();
  };
  const pita = c => {
    const pitaSatu = (x, y, w, h, tegak) => { const g = tegak ? c.createLinearGradient(x, 0, x + w, 0) : c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, KORAL2); g.addColorStop(0.12, KORAL); g.addColorStop(0.45, '#f4766a'); g.addColorStop(0.6, KORAL); g.addColorStop(0.9, KORAL); g.addColorStop(1, KORAL2); c.fillStyle = g; c.fillRect(x, y, w, h); };
    pitaSatu(0, PY - PL, 500, PL * 2, false); pitaSatu(PX - PL, 0, PL * 2, 700, true);
  };
  const simpul = c => {
    c.save(); c.translate(PX, PY);
    c.strokeStyle = EMAS; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(10, -90, 50, -170, 102, -195); c.stroke();
    for (const s of [-1, 1]) {
      c.save(); c.scale(s, 1);
      c.fillStyle = KORAL2; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(30, 50, 40, 90, 52, 158); c.lineTo(82, 128); c.lineTo(116, 134); c.bezierCurveTo(90, 80, 60, 30, 0, 0); c.fill();
      c.fillStyle = KORAL; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(40, -100, 150, -118, 146, -30); c.bezierCurveTo(146, 40, 60, 36, 0, 0); c.fill();
      c.fillStyle = KORAL2; c.beginPath(); c.moveTo(18, -8); c.bezierCurveTo(60, -62, 118, -66, 116, -28); c.bezierCurveTo(112, 6, 60, 10, 18, -8); c.fill();
      c.strokeStyle = '#f58d80'; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(34, -58); c.bezierCurveTo(70, -94, 128, -90, 134, -38); c.stroke(); c.restore();
    }
    c.fillStyle = KORAL; c.beginPath(); c.roundRect(-27, -29, 54, 56, 18); c.fill(); c.fillStyle = '#f58d80'; c.beginPath(); c.roundRect(-17, -21, 11, 38, 6); c.fill(); c.restore();
  };

  Kartu.register({
    id: 'kado', name: 'Kotak Kejutan', opening: 'Pita terurai, kado meletup penuh kejutan', tune: 'wish', bg: '#8a3a14',
    defaults: { to: 'Untuk si kecil di hatiku', message: 'Kado terbaik tahun ini bukan yang di dalam kotak, tapi kamu yang membukanya. Selamat Natal, ya!', from: 'Dari yang selalu rindu' },

    cover(c, w, h) {
      kertas(c, w, h); c.fillStyle = 'rgba(4,40,28,.38)'; c.fillRect(PX - PL + 8, 0, PL * 2, h); c.fillRect(0, PY - PL + 9, w, PL * 2);
      label(c); pita(c); simpul(c);
    },

    build(k) {
      const T = k.THREE, { seg, E, clamp, lerp } = k, PI = Math.PI;
      k.sky('#c4622a', '#e8963f', '#efb052');
      k.light({ key: '#fff0d2', power: 2.5, from: [-4.5, 11, 8], sky: '#fff0d8', ground: '#b5652c', fill: 1.0, size: 8.5, env: 0.35 });

      /* satukan benda kecil dalam satu grup jadi satu-dua mesh agar ringan */
      const lebur = grp => {
        grp.updateMatrixWorld(true); const inv = grp.matrixWorld.clone().invert(), ember = [[], []], buang = [];
        grp.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o.material.isMeshStandardMaterial && !o.material.map) { ember[o.material.metalness > 0.4 ? 1 : 0].push(o); buang.push(o); } });
        ember.forEach((list, metal) => {
          if (!list.length) return; const P = [], N = [], C = [];
          for (const o of list) { const g = (o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(inv.clone().multiply(o.matrixWorld)), c = o.material.color; for (const v of g.attributes.position.array) P.push(v); for (const v of g.attributes.normal.array) N.push(v); for (let i = 0; i < g.attributes.position.count; i++) C.push(c.r, c.g, c.b); }
          const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); g.setAttribute('color', new T.Float32BufferAttribute(C, 3));
          k.mesh(g, k.mat('#ffffff', metal ? { vertexColors: true, metalness: 0.85, roughness: 0.28 } : { vertexColors: true }), grp);
        });
        buang.forEach(o => o.removeFromParent()); return grp;
      };

      /* ---------- ruang hangat: lantai, latar melengkung, bintang gantung ---------- */
      const latar = k.canvasTex(2048, 512, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#b85524'); g.addColorStop(0.55, '#de8436'); g.addColorStop(1, '#efac52'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 32; i++) { c.fillStyle = 'rgba(255,226,160,.07)'; c.fillRect(i * 64, 0, 32, h); }
        for (let j = 0; j < 8; j++) for (let i = 0; i < 32; i++) { c.fillStyle = 'rgba(255,232,180,.3)'; bintang(c, i * 64 + 16 + (j % 2) * 32, j * 64 + 32, j % 2 ? 7 : 5, 4, 2); }
      });
      const kubah = new T.Mesh(new T.CylinderGeometry(24, 24, 30, 48, 1, true), new T.MeshBasicMaterial({ map: latar, side: T.BackSide, toneMapped: false })); kubah.position.y = 13; k.scene.add(kubah);
      const lantaiTex = k.canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = '#cf7b34'; c.fillRect(0, 0, w, h); const g = c.createRadialGradient(512, 512, 40, 512, 512, 512); g.addColorStop(0, '#dc8c44'); g.addColorStop(1, '#c86f2e'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,214,140,.3)'; for (let j = 0; j < 32; j++) for (let i = 0; i < 32; i++) bintang(c, i * 32 + 8 + (j % 2) * 16, j * 32 + 16, 3.6, 4, 1.2); });
      const lantai = new T.Mesh(new T.CircleGeometry(24.2, 48), new T.MeshStandardMaterial({ map: lantaiTex, roughness: 0.9 })); lantai.rotation.x = -PI / 2; lantai.position.y = -0.1; lantai.receiveShadow = true; k.scene.add(lantai);

      /* ---------- kotak kado ---------- */
      const W = 5, H = 7, BW = 4.84, BH = 6.84, TB = 2.5, TUTUP = 2.62;
      const wrapTex = k.canvasTex(700, 256, (c, w, h) => kertas(c, w, h, 0.72));
      const dalamTex = k.canvasTex(700, 256, (c, w, h) => { c.fillStyle = '#f6e6c8'; c.fillRect(0, 0, w, h); for (let j = 0; j < 6; j++) for (let i = 0; i < 16; i++) { c.fillStyle = ['#e2695a', '#dca945', '#4f9a78'][(i + j * 2) % 3]; c.beginPath(); c.arc(i * 46 + (j % 2) * 23 + 10, j * 44 + 20, 5.5, 0, 7); c.fill(); } c.strokeStyle = '#d9a441'; c.lineWidth = 8; c.strokeRect(10, 10, w - 20, h - 20); });
      const kertasLuar = new T.MeshStandardMaterial({ map: wrapTex, roughness: 0.6 }), kertasDalam = new T.MeshStandardMaterial({ map: dalamTex, roughness: 0.9 });
      const kotak = k.group();
      const alasTex = k.canvasTex(500, 700, (c, w, h) => { c.fillStyle = '#f6e6c8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9a441'; c.lineWidth = 7; c.strokeRect(16, 16, w - 32, h - 32); c.lineWidth = 2; c.strokeRect(28, 28, w - 56, h - 56); c.fillStyle = '#e9c98a'; for (let i = 0; i < 12; i++) for (const y of [52, h - 52]) bintang(c, 52 + i * 36, y, 8); for (let i = 1; i < 16; i++) for (const x of [52, w - 52]) bintang(c, x, 52 + i * 37.2, 8); });
      k.box(BW, 0.06, BH, '#efdcb8', kotak, [0, -0.03, 0]); const alas = k.plane(BW, BH, alasTex, kotak, [0, 0.004, 0], { lit: true }); alas.rotation.x = -PI / 2;
      // dinding: engsel di tepi bawah, z lokal = arah keluar
      const dinding = [[0, BH / 2, 0, BW], [BW / 2, 0, PI / 2, BH], [0, -BH / 2, PI, BW], [-BW / 2, 0, -PI / 2, BH]].map(([x, z, ry, lebar], i) => {
        const g = k.group(kotak, [x, 0.01, z]); g.rotation.y = ry; const e = k.group(g);
        const luar = k.mesh(new T.PlaneGeometry(lebar, TB), kertasLuar, e, [0, TB / 2, 0.02]), dlm = k.mesh(new T.PlaneGeometry(lebar, TB), kertasDalam, e, [0, TB / 2, -0.02]); dlm.rotation.y = PI;
        k.box(lebar, TB, 0.036, '#f3e2c2', e, [0, TB / 2, 0]); return { e, at: 2.75 + [0, 0.12, 0.22, 0.12][i] };
      });

      /* ---------- tutup, pita, simpul ---------- */
      const tutup = k.group(), muka = k.group(tutup); muka.rotation.x = -PI / 2;                                  // xy muka = permukaan sampul
      const gambar = isi => k.canvasTex(750, 1050, c => { c.scale(1.5, 1.5); isi(c); });
      const polos = k.plane(W, H, gambar(c => { kertas(c, 500, 700); label(c); }), muka, [0, 0, 0.012]);
      const lapis = k.plane(W - 0.1, H - 0.1, k.canvasTex(500, 700, (c, w, h) => { c.fillStyle = '#f0dcb6'; c.fillRect(0, 0, w, h); for (let j = 0; j < 15; j++) for (let i = 0; i < 11; i++) { c.fillStyle = ['#e2695a', '#dca945', '#4f9a78'][(i + j * 2) % 3]; bintang(c, i * 50 + (j % 2) * 25, j * 50 + 10, 10); } }), muka, [0, 0, -0.03], { lit: true }); lapis.rotation.y = PI;
      const pelat = k.box(W, H, 0.03, '#f3e2c2', muka, [0, 0, -0.01]);
      for (const [x, y, p, rz] of [[0, -H / 2, W, 0], [W / 2, 0, H, PI / 2], [0, H / 2, W, PI], [-W / 2, 0, H, -PI / 2]]) { const g = k.group(muka, [x, y, 0]); g.rotation.z = rz; const s = k.mesh(new T.PlaneGeometry(p, 0.62), kertasLuar, g, [0, 0.0, -0.31]); s.rotation.x = PI / 2; const d = k.mesh(new T.PlaneGeometry(p, 0.62), '#f3e2c2', g, [0, 0.015, -0.31]); d.rotation.x = -PI / 2; }
      // permukaan asli sampul dipakai sebelum pita bergerak, supaya sama persis dengan galeri
      const asli = k.plane(W, H, k.coverTex, muka, [0, 0, 0.05]);
      const pitaTex = gambar(pita), cx = (PX / 500 - 0.5) * W, cy = (0.5 - PY / 700) * H, lb = (PL / 500) * W;
      const gulungan = [[0, 1, H / 2 - cy, 1.05], [1, 0, W / 2 - cx, 1.15], [0, -1, cy + H / 2, 1.2], [-1, 0, cx + W / 2, 1.25]].map(([dx, dy, L, at], i) => {
        const n = 90, g = new T.PlaneGeometry(1, 1, n, 1), uv = g.attributes.uv, P = g.attributes.position, col = new Float32Array(P.count * 3);
        for (let j = 0; j < P.count; j++) { const s = uv.getX(j) * L, v = (uv.getY(j) - 0.5) * 2 * lb, x = cx + dx * s - dy * v, y = cy + dy * s + dx * v; uv.setXY(j, clamp(x / W + 0.5), clamp(y / H + 0.5)); P.setXYZ(j, s, v, 0); }
        g.setAttribute('color', new T.BufferAttribute(col, 3)); g.userData = Array.from({ length: P.count }, (_, j) => [P.getX(j), P.getY(j)]);
        const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: pitaTex, side: T.DoubleSide, vertexColors: true, toneMapped: false })); m.frustumCulled = false; muka.add(m);
        return { m, g, dx, dy, L, at, i };
      });
      const ikal = (q, p) => {                                                                                     // pita menggulung dari tengah ke tepi
        const P = q.g.attributes.position, C = q.g.attributes.color, c0 = p * q.L, r0 = 0.27, dasar = q.g.userData;
        for (let j = 0; j < dasar.length; j++) { const [s, v] = dasar[j]; let a = s, z = 0.03 + (q.dy ? 0.004 : 0), sh = 1; if (s < c0) { const f = (c0 - s) / r0, r = Math.max(0.09, r0 - f * 0.0105); a = c0 - Math.sin(f) * r; z += r0 - Math.cos(f) * r; sh = 0.8 + 0.2 * Math.cos(f + 0.5); } P.setXYZ(j, cx + q.dx * a - q.dy * v, cy + q.dy * a + q.dx * v, z); C.setXYZ(j, sh, sh, sh); }
        P.needsUpdate = C.needsUpdate = true;
      };
      const simpulTex = gambar(simpul), bungkus = k.group(), simpulG = k.group(bungkus), S0 = [cx, TUTUP + 0.06, -cy];
      const sayap = [-1, 1].map(s => { // simpul dibelah dua agar bisa mengepak seperti sayap
        const lw = 1.6, y0 = PY / 700, tinggi = [-3.7, 1.7], g = new T.PlaneGeometry(lw, 5.4), uv = g.attributes.uv, P = g.attributes.position; g.translate((s * lw) / 2, -1.0 + 2, 0);
        for (let j = 0; j < P.count; j++) uv.setXY(j, (cx + P.getX(j)) / W + 0.5, (cy + P.getY(j)) / H + 0.5);
        const m = new T.Mesh(g, new T.MeshStandardMaterial({ map: simpulTex, alphaTest: 0.5, side: T.DoubleSide, roughness: 0.6, emissive: '#ffffff', emissiveMap: simpulTex, emissiveIntensity: 0.25 })); m.castShadow = true; simpulG.add(m); return { m, s };
      });

      /* ---------- isi kejutan ---------- */
      const isi = k.group(), PW = 4.55, PH = 3.75, KY = 2.98;                                                      // KY = tengah kartu
      const ayun = k.group(isi);
      const bingkai = k.group(ayun, [0, KY, 0.35]);
      const tepi = new T.Shape(); { const X = PW / 2 + 0.1, Y = PH / 2 + 0.1, r = 0.115; const nx = 21, ny = 17; tepi.moveTo(-X, -Y); for (let i = 0; i < nx; i++) tepi.absarc(-X + ((i + 0.5) * 2 * X) / nx, -Y, X / nx, PI, 2 * PI, false); for (let i = 0; i < ny; i++) tepi.absarc(X, -Y + ((i + 0.5) * 2 * Y) / ny, Y / ny, -PI / 2, PI / 2, false); for (let i = 0; i < nx; i++) tepi.absarc(X - ((i + 0.5) * 2 * X) / nx, Y, X / nx, 0, PI, false); for (let i = 0; i < ny; i++) tepi.absarc(-X, Y - ((i + 0.5) * 2 * Y) / ny, Y / ny, PI / 2, 1.5 * PI, false); }
      const papan = k.mesh(new T.ExtrudeGeometry(tepi, { depth: 0.1, bevelEnabled: false, curveSegments: 5 }), KORAL, bingkai, [0, 0, -0.1]); papan.castShadow = true;
      k.message(PW, PH, { bg: '#fff8e8', ink: '#24443a', accent: '#c2332f', radius: 0.03, pad: 0.135, decor: (c, w, h) => {
        c.strokeStyle = '#17805b'; c.lineWidth = 9; c.beginPath(); c.roundRect(26, 26, w - 52, h - 52, 16); c.stroke(); c.strokeStyle = '#dba63f'; c.lineWidth = 3; c.beginPath(); c.roundRect(41, 41, w - 82, h - 82, 10); c.stroke();
        for (const [x, y, s] of [[62, h - 62, 1], [w - 62, h - 62, -1]]) { c.save(); c.translate(x, y); c.scale(s, 1); c.fillStyle = '#17805b'; for (const a of [-1.45, -0.75, -0.1]) { c.save(); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(30, -24, 66, 0); c.quadraticCurveTo(30, 24, 0, 0); c.fill(); c.restore(); } c.fillStyle = '#e4493f'; for (const [a, b] of [[2, -2], [20, 4], [6, -20]]) { c.beginPath(); c.arc(a, b, 11, 0, 7); c.fill(); } c.restore(); }
      } }, bingkai, [0, 0, 0.015]);

      // pegas kertas zigzag di bawah kartu
      const pegas = k.group(isi, [0, 0, 0.2]), lipat = []; for (let i = 0; i < 8; i++) lipat.push(k.box(1.5, 0.05, 0.75, i % 2 ? '#f3c766' : KORAL, pegas));

      // beruang kain di belakang kartu
      const bulu = '#b87a42', muda = '#f0d5a8', gelap = '#3a2118', beruang = k.group(ayun, [0, 0, -0.85]);
      const badan = k.group(beruang); const perut = k.ball(1.25, bulu, badan, [0, 2.3, 0], 24); perut.scale.set(1.05, 1.35, 0.75);
      for (const s of [-1, 1]) {
        const lengan = k.ball(0.42, bulu, badan, [s * 1.55, 4.25, 0.35], 18); lengan.scale.set(0.85, 1.6, 0.95); lengan.rotation.z = s * -0.25; const tapak = k.ball(0.36, bulu, badan, [s * 1.5, 4.93, 1.12], 18); tapak.scale.set(1.05, 0.8, 0.75);
        for (let j = -1; j <= 1; j++) { const jari = k.box(0.03, 0.17, 0.03, gelap, badan, [s * 1.5 + j * 0.14, 4.86, 1.385]); jari.rotation.x = 0.25; }
        const kaki = k.ball(0.55, bulu, badan, [s * 1.28, 0.55, 1.0], 20); kaki.scale.set(0.95, 0.98, 1.1); const sol = k.ball(0.36, muda, badan, [s * 1.28, 0.53, 1.36], 16); sol.scale.z = 0.72; for (let j = -1; j <= 1; j++) k.ball(0.09, muda, badan, [s * 1.28 + j * 0.2, 0.91 - Math.abs(j) * 0.07, 1.4], 8);
      }
      lebur(badan);
      const kepala = k.group(beruang, [0, 5.0, 0.1]), kb = k.group(kepala);
      const tengkorak = k.ball(1.08, bulu, kb, [0, 0.72, 0], 28); tengkorak.scale.set(1.12, 0.95, 0.92);
      for (const s of [-1, 1]) { const kuping = k.ball(0.4, bulu, kb, [s * 0.92, 1.52, -0.05], 18); kuping.scale.z = 0.6; const dk = k.ball(0.26, muda, kb, [s * 0.93, 1.52, 0.13], 14); dk.scale.z = 0.5; const pipi = k.ball(0.17, '#e98a6c', kb, [s * 0.74, 0.5, 0.72], 12); pipi.scale.set(1.1, 0.8, 0.45); pipi.rotation.y = s * 0.7; }
      const moncong = k.ball(0.47, muda, kb, [0, 0.45, 0.82], 20); moncong.scale.set(1.1, 0.78, 0.72); const hidung = k.ball(0.15, gelap, kb, [0, 0.66, 1.14], 14); hidung.scale.set(1.25, 0.8, 0.7);
      k.tube([[0, 0.54, 1.175], [0, 0.42, 1.18]], 0.018, gelap, kb, 4); k.tube([[-0.2, 0.4, 1.12], [-0.1, 0.33, 1.15], [0, 0.42, 1.18], [0.1, 0.33, 1.15], [0.2, 0.4, 1.12]], 0.018, gelap, kb, 16);
      // topi Santa miring
      const topi = k.group(kb, [0.12, 1.5, 0]); topi.rotation.z = -0.22; topi.scale.setScalar(0.92); const lipit = k.mesh(new T.TorusGeometry(0.62, 0.16, 12, 28), KREM, topi, [0, 0.06, 0]); lipit.rotation.x = PI / 2;
      for (const [y, r1, r2, h, x, rz] of [[0.28, 0.48, 0.62, 0.46, 0.02, -0.08], [0.6, 0.3, 0.48, 0.34, 0.12, -0.45], [0.74, 0.14, 0.3, 0.42, 0.42, -1.15]]) { const m = k.cyl(r1, r2, h, KORAL, topi, [x, y, 0], 24); m.rotation.z = rz; } k.ball(0.33, KORAL, topi, [0.2, 0.7, 0], 14); k.ball(0.19, KREM, topi, [0.7, 0.72, 0], 14);
      lebur(kb);
      const mata = [-1, 1].map(s => { const g = k.group(kepala, [s * 0.4, 0.88, 0.89]); k.ball(0.115, '#2a1712', g, [0, 0, 0], 14); k.mesh(new T.SphereGeometry(0.034, 8, 6), k.glow('#ffffff', 0.9), g, [0.035, 0.045, 0.095], false); return g; });

      // hiasan di ujung kawat, bergoyang seperti pegas
      const kawat = [];
      const tangkai = (x, z, tinggi, at, buat) => { const g = k.group(isi, [x * 0.55, 0, z]), q = k.group(g); const lx = x * 0.45; k.tube([[0, 0, 0], [lx * 0.3, tinggi * 0.35, 0], [lx * 0.8, tinggi * 0.75, 0], [lx, tinggi, 0]], 0.025, k.gold(), q, 20); const u = k.group(q, [lx, tinggi, 0]); buat(u); lebur(q); kawat.push({ g, at, f: x * 3 + tinggi }); };
      const bolaHias = (warna, r) => g => { k.ball(r, warna, g, [0, r, 0], 20); const s = k.mesh(new T.TorusGeometry(r * 0.995, 0.035, 6, 28), k.gold(), g, [0, r, 0]); s.rotation.x = PI / 2; const s2 = k.mesh(new T.TorusGeometry(r * 0.9, 0.025, 6, 28), KREM, g, [0, r * 1.45, 0]); s2.rotation.x = PI / 2; k.cyl(r * 0.24, r * 0.24, r * 0.25, k.gold(), g, [0, r * 2.05, 0], 12); };
      tangkai(-2.15, -1.4, 6.0, 3.65, bolaHias('#12805a', 0.37)); tangkai(2.2, -1.4, 5.75, 3.75, bolaHias(KORAL, 0.4)); tangkai(-2.35, -1.9, 5.05, 3.85, g => k.star(0.38, '#f6bf45', g, [0, 0.2, 0])); tangkai(1.75, -2.1, 7.1, 3.9, g => k.star(0.34, '#f6bf45', g, [0, 0.2, 0])); tangkai(-1.6, -2.2, 7.15, 3.8, bolaHias('#f3c766', 0.27));

      // tongkat permen
      const lepas = []; const muncul = (x, z, at, buat, induk = k.scene) => { const g = k.group(induk, [x, 0.03, z]); buat(g); lebur(g); lepas.push([g, at]); };
      const permen = (s, miring) => g => {
        const pts = [[0, 0], [0, 0.6], [0, 1.2], [0, 1.75], [0.08, 2.05], [0.32, 2.2], [0.56, 2.05], [0.62, 1.78]].map(p => new T.Vector3(p[0], p[1], 0)), geo = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 48, 0.13, 10).toNonIndexed(), q = k.group(g); q.scale.setScalar(Math.abs(s)); if (s < 0) q.rotation.y = PI; q.rotation.z = miring;
        // garis spiral: bagi segitiga ke dua warna
        const uv = geo.attributes.uv, P = geo.attributes.position.array, Nn = geo.attributes.normal.array, bag = [[[], []], [[], []]];
        for (let i = 0; i < uv.count; i += 3) { const sm = Math.min(uv.getX(i), uv.getX(i + 1), uv.getX(i + 2)), an = Math.min(uv.getY(i), uv.getY(i + 1), uv.getY(i + 2)), b = (Math.floor(sm * 24 + an * 5 + 0.01) % 5) < 2 ? 1 : 0; for (let j = i * 3; j < i * 3 + 9; j++) { bag[b][0].push(P[j]); bag[b][1].push(Nn[j]); } }
        bag.forEach(([p, n], i) => { const g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g2.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); k.mesh(g2, i ? '#e23c38' : '#fff6e8', q); });
      };
      const pitaKado = (g, w, h, d, a, b) => { k.box(w, h, d, a, g, [0, h / 2, 0]); k.box(w * 1.06, h * 0.2, d * 1.06, a, g, [0, h * 0.9, 0]); k.box(w * 0.18, h * 1.01, d * 1.08, b, g, [0, h * 0.505, 0]); k.box(w * 1.08, h * 1.01, d * 0.18, b, g, [0, h * 0.505, 0]); };
      const pitaSimpul = (g, y, r, b) => { for (const s of [-1, 1]) { const p = k.mesh(new T.TorusGeometry(r, r * 0.3, 8, 18), b, g, [s * r * 1.1, y + r * 0.7, 0]); p.rotation.z = s * 0.55; p.scale.set(1.2, 0.75, 1); } k.ball(r * 0.42, b, g, [0, y + r * 0.45, 0], 10); };
      const tumpuk = lapis => g => { let y = 0; lapis.forEach(([w, h, a, b, ry], i) => { const q = k.group(g, [0, y, 0]); q.rotation.y = ry; pitaKado(q, w, h, w, a, b); y += h; if (i === lapis.length - 1) pitaSimpul(q, h, 0.17, b); }); };
      muncul(-3.95, -0.9, 4.2, tumpuk([[1.6, 1.0, '#12805a', EMAS, 0.25], [1.2, 0.8, KORAL, KREM, -0.2], [0.8, 0.6, '#f0c25e', '#12805a', 0.4]]));
      muncul(3.95, -1.0, 4.35, tumpuk([[1.5, 0.9, KORAL, KREM, -0.3], [1.15, 0.95, KREM, KORAL, 0.15], [0.75, 0.55, '#12805a', EMAS, -0.3]]));
      muncul(-5.1, 0.7, 4.5, tumpuk([[0.9, 0.75, '#f0c25e', KORAL, -0.3]])); muncul(5.05, 0.9, 4.6, tumpuk([[0.95, 0.7, '#12805a', KREM, 0.5]]));
      muncul(-3.3, 1.15, 4.4, permen(0.95, 0.16)); muncul(3.3, 1.2, 4.5, permen(-0.95, 0.16)); muncul(-5.6, -1.6, 4.6, permen(-1.35, 0.1)); muncul(5.7, -1.7, 4.65, permen(1.35, 0.1));
      muncul(-3.2, 3.1, 4.7, g => { bolaHias(KORAL, 0.36)(g); }); muncul(4.3, 2.6, 4.75, g => { bolaHias('#f3c766', 0.42)(g); }); muncul(3.35, 3.35, 4.85, g => bolaHias('#12805a', 0.28)(g));

      /* ---------- kereta mainan di rel lonjong ---------- */
      const RX = 2.2, RZ = 2.4, rel = k.group(isi, [0, 0.0, 0]);
      for (const d of [-0.14, 0.14]) k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const a = (i * PI) / 20; return new T.Vector3(Math.cos(a) * (RX + d), 0.075, Math.sin(a) * (RZ + d)); }), true), 90, 0.022, 5, true), k.gold(), rel);
      for (let i = 0; i < 44; i++) { const a = (i * 2 * PI) / 44, b = k.box(0.44, 0.04, 0.1, '#8a5a34', rel, [Math.cos(a) * RX, 0.03, Math.sin(a) * RZ]); b.rotation.y = -Math.atan2(Math.sin(a) * RX, Math.cos(a) * RZ); } lebur(rel);
      const roda = (g, zs) => { for (const z of zs) for (const x of [-0.2, 0.2]) { const r = k.cyl(0.12, 0.12, 0.06, EMAS, g, [x, 0.12, z], 14); r.rotation.z = PI / 2; } };
      const gerbong = [g => { // lokomotif, maju ke +z
        k.box(0.42, 0.12, 0.86, KORAL2, g, [0, 0.24, 0]); const ket = k.cyl(0.18, 0.18, 0.52, '#12805a', g, [0, 0.46, 0.16], 18); ket.rotation.x = PI / 2; const mk = k.cyl(0.19, 0.19, 0.05, k.gold(), g, [0, 0.46, 0.43], 18); mk.rotation.x = PI / 2; k.box(0.42, 0.52, 0.34, KORAL, g, [0, 0.55, -0.26]); k.box(0.52, 0.06, 0.46, KREM, g, [0, 0.83, -0.26]); k.box(0.44, 0.18, 0.18, KREM, g, [0, 0.64, -0.26]); k.cyl(0.085, 0.055, 0.24, k.gold(), g, [0, 0.72, 0.28], 12); k.ball(0.07, k.gold(), g, [0, 0.66, 0.05], 10); const cp = k.cone(0.2, 0.2, k.gold(), g, [0, 0.16, 0.48], 4); cp.rotation.y = PI / 4; roda(g, [-0.28, 0.02, 0.3]);
      }, ...[['#f0c25e', '#12805a'], ['#12805a', KORAL], [KORAL, KREM]].map(([a, b], i) => g => { k.box(0.42, 0.08, 0.62, gelap, g, [0, 0.22, 0]); for (const x of [-0.19, 0.19]) k.box(0.05, 0.24, 0.62, a, g, [x, 0.36, 0]); for (const z of [-0.29, 0.29]) k.box(0.42, 0.24, 0.05, a, g, [0, 0.36, z]); roda(g, [-0.18, 0.18]); if (i === 1) { for (const [x, z, w] of [[-0.08, -0.14, KREM], [0.09, 0, '#f0c25e'], [-0.06, 0.15, KORAL]]) k.ball(0.13, w, g, [x, 0.5, z], 12); } else { const q = k.group(g, [0, 0.27, 0]); q.rotation.y = 0.2; pitaKado(q, 0.3, 0.32, 0.34, b, i ? '#12805a' : KREM); pitaSimpul(q, 0.32, 0.07, i ? '#12805a' : KREM); } })].map(buat => { const g = k.group(isi); buat(g); lebur(g); return g; });
      const asap = Array.from({ length: 4 }, () => k.mesh(new T.SphereGeometry(0.1, 10, 8), new T.MeshStandardMaterial({ color: '#fff4e0', transparent: true, roughness: 1 }), isi, null, false));

      /* ---------- konfeti: lintasan peluru dengan hambatan udara, waktu mendarat dihitung di awal ---------- */
      const r = k.rng(21), warna = [KORAL, '#f3c766', '#12805a', KREM, '#ef8a5f', '#7cc29b'], KN = 210, g0 = 9, kd = 1.7, konfeti = [];
      const mesh = new T.InstancedMesh(new T.PlaneGeometry(0.11, 0.19), new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.7 }), KN), mt = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), v3 = new T.Vector3(), satu = new T.Vector3(1, 1, 1);
      const tinggi = (q, s) => 2.6 + ((q.vy + g0 / kd) * (1 - Math.exp(-kd * s))) / kd - (g0 * s) / kd;
      for (let i = 0; i < KN; i++) { const a = r() * 6.28, v = 2 + r() * 9, q = { vx: Math.cos(a) * v, vz: Math.sin(a) * v * 0.75, vy: 9 + r() * 11, at: 3.12 + r() * 0.25, a: r() * 6, b: 3 + r() * 6, c: 2 + r() * 5 }; let s = 0.5; while (tinggi(q, s) > 0.05 && s < 9) s += 0.02; q.jatuh = s; konfeti.push(q); mesh.setColorAt(i, new T.Color(warna[i % 6])); }
      mesh.frustumCulled = false; mesh.castShadow = true; k.scene.add(mesh);
      const kilau = k.snow(80, [13, 10, 8], [0, 4.5, 0], { speed: 0.22, dot: 0.07, color: '#fff0b8' });

      // bintang kertas gantung di latar
      const gantung = [[-5.3, 7.0, -4, 0.5], [-3.6, 8.1, -5, 0.38], [5.2, 7.2, -4, 0.48], [3.7, 8.3, -5, 0.36], [-7.3, 6.0, -5, 0.42], [7.4, 5.9, -5, 0.45]].map(([x, y, z, s], i) => { const g = k.group(k.scene, [x, 14, z]); k.cyl(0.012, 0.012, 14 - y, EMAS, g, [0, -(14 - y) / 2, 0], 5); const w = i % 2 ? '#ffeecb' : KORAL; k.cut(k.starPts(s * 1.15, s * 0.55, i % 2 ? 8 : 5), 0.1, k.mat(w, { emissive: w, emissiveIntensity: 0.3 }), g, [0, y - 14 - s, 0], 0.03).castShadow = false; return g; });
      const hangat = k.bulb('#ffd08a', 0, 9, k.scene, [0, 1.6, 4.2]);

      const awal = [{ t: 0, look: [0, TUTUP, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }, { t: 1.0, look: [0, TUTUP, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }, { t: 2.0, look: [0, 1.8, 0], dir: [0.35, 0.8, 0.8], fit: [7, 9.4] }];
      return {
        duration: 7, sway: 0.06,
        shots: k.portrait
          ? [...awal, { t: 3.1, look: [0, 2.7, 0], dir: [0.4, 0.55, 1], fit: [7.2, 10.5] }, { t: 4.6, look: [0, 3.4, 0], dir: [-0.28, 0.3, 1], fit: [6.6, 9.4] }, { t: 6.5, look: [0, 3.7, 0], dir: [0, 0.15, 1], fit: [5.5, 9.2] }]
          : [...awal, { t: 3.1, look: [0, 2.8, 0], dir: [0.45, 0.5, 1], fit: [9, 9.8] }, { t: 4.6, look: [0, 3.4, 0], dir: [-0.35, 0.3, 1], fit: [9, 9.2] }, { t: 6.5, look: [0, 3.62, 0], dir: [0, 0.15, 1], fit: [6, 8.8] }],
        update(t) {
          // 1. simpul mengepak lalu melayang turun ke lantai, pita menggulung ke tepi
          asli.visible = t < 0.72; const terbang = seg(t, 0.72, 2.5, E.io), kepak = seg(t, 0.72, 1.2, E.sine);
          simpulG.visible = t >= 0.72; simpulG.position.set(lerp(S0[0], 3.7, terbang), lerp(S0[1], 0.16, terbang * terbang) + Math.sin(PI * terbang) * 1.6 + kepak * 0.03, lerp(S0[2], 3.9, terbang));
          simpulG.rotation.set(-PI / 2 + Math.sin(PI * terbang) * 0.7, 0, terbang * -5.6); simpulG.scale.setScalar(lerp(1, 0.62, terbang));
          for (const q of sayap) q.m.rotation.y = -q.s * (0.75 * kepak * (1 - terbang) + 0.16 * terbang + 0.35 * Math.sin(t * 13) * kepak * (1 - terbang));
          for (const q of gulungan) { const p = seg(t, q.at, q.at + 0.75, E.in), j = seg(t, q.at + 0.72, q.at + 1.5, E.lin); q.m.visible = t >= 0.72 && j < 1; if (q.m.visible) { ikal(q, clamp(p * 1.0)); q.m.position.set(q.dx * j * 2.2, q.dy * j * 2.2, -j * j * 4.2); } }
          // 2. tutup terlempar ke atas, berputar, lalu bersandar di belakang kiri
          const angkat = seg(t, 2.05, 3.9, E.lin), a1 = E.io(angkat), lengkung = Math.sin(PI * Math.min(1, angkat)) * 4.4;
          tutup.position.set(lerp(0, -4.9, a1), lerp(TUTUP, 2.75, a1) + lengkung, lerp(0, -5.6, a1)); tutup.rotation.set(lerp(0, -1.78, a1) , lerp(0, 0.0, a1), Math.sin(PI * angkat) * 0.5 + 0.12 * a1);
          // 3. dinding rebah
          for (const d of dinding) { const p = seg(t, d.at, d.at + 0.95, E.bounce); d.e.rotation.x = p * (PI / 2 - 0.012); }
          // 4. beruang dan kartu melompat
          const p = seg(t, 2.95, 4.35, E.spring), ada = t > 2.0; isi.visible = ada; const sk = Math.max(0.3, p), napas = Math.sin(t * 1.9) * 0.07 * seg(t, 4.6, 6);
          ayun.scale.set(lerp(0.42, 1, clamp(p)), lerp(0.34, 1, p), lerp(0.42, 1, clamp(p))); ayun.position.y = napas; ayun.rotation.z = Math.sin(t * 11) * 0.035 * seg(t, 3.2, 3.6) * (1 - seg(t, 4.2, 5.4));
          const bawah = (KY - PH / 2 - 0.2) * sk + napas; lipat.forEach((m, i) => { const h = bawah / 8; m.position.y = (i + 0.5) * h; m.rotation.x = (i % 2 ? 1 : -1) * Math.atan2(h, 0.75); });
          kepala.rotation.set(Math.sin(t * 0.95 + 1) * 0.04, Math.sin(t * 0.7) * 0.16, Math.sin(t * 1.25) * 0.075); const kedip = t % 3.4, tutupMata = kedip < 0.16 ? Math.max(0.1, Math.abs(kedip - 0.08) / 0.08) : 1; mata.forEach(m => (m.scale.y = tutupMata));
          for (const q of kawat) { const s = seg(t, q.at, q.at + 1.2, E.spring); q.g.visible = s > 0; q.g.scale.set(Math.max(0.001, clamp(s)), Math.max(0.001, s), Math.max(0.001, clamp(s))); q.g.rotation.z = Math.sin(t * 2.2 + q.f) * 0.025 + Math.sin(t * 9 + q.f) * 0.09 * (1 - seg(t, q.at + 0.3, q.at + 2)); }
          for (const [g, at] of lepas) { const s = seg(t, at, at + 0.9, E.spring); g.visible = s > 0; g.scale.setScalar(Math.max(0.001, s)); }
          // 5. kereta
          const sr = seg(t, 3.7, 4.5, E.back); rel.scale.setScalar(Math.max(0.001, sr)); const jalan = 1.9 - Math.max(0, t - 4.0) * 0.55;
          gerbong.forEach((g, i) => { const s = seg(t, 4.0 + i * 0.12, 4.6 + i * 0.12, E.back), a = jalan + i * (0.36 + 0.02 * Math.abs(Math.sin(jalan))); g.visible = s > 0; g.scale.setScalar(Math.max(0.001, s * 0.98)); g.position.set(Math.cos(a) * RX, 0.05 + Math.abs(Math.sin(t * 9 + i)) * 0.012, Math.sin(a) * RZ); g.rotation.y = Math.atan2(Math.sin(a) * RX, -Math.cos(a) * RZ); });
          asap.forEach((m, i) => { const u = (t * 0.7 + i / 4) % 1, a = 1.9 - Math.max(0, t - u / 0.7 - 4.0) * 0.55; m.visible = t > 5; m.position.set(Math.cos(a) * RX, 0.88 + u * 0.28, Math.sin(a) * RZ); m.scale.setScalar(0.45 + u * 0.5); m.material.opacity = 0.75 * (1 - u); });
          // 6. konfeti
          mesh.visible = t > 3.12; if (mesh.visible) { konfeti.forEach((q, i) => { const s = clamp(t - q.at, 0, q.jatuh), f = (1 - Math.exp(-kd * s)) / kd, d = s >= q.jatuh; v3.set(q.vx * f, d ? 0.055 + (i % 5) * 0.003 : tinggi(q, s), q.vz * f + 0.4); eu.set(d ? -PI / 2 : q.a + s * q.b, d ? 0 : s * q.c, q.a); mesh.setMatrixAt(i, mt.compose(v3, qt.setFromEuler(eu), satu)); }); mesh.instanceMatrix.needsUpdate = true; }
          gantung.forEach((g, i) => { g.rotation.y = Math.sin(t * 0.6 + i) * 0.5; g.rotation.z = Math.sin(t * 0.8 + i * 2) * 0.012; });
          hangat.intensity = 5 * seg(t, 3, 4.4); kilau.material.opacity = 0.8 * seg(t, 3.5, 5);
        }
      };
    }
  });
})();
