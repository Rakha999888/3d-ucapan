/* Komidi Putar: sampul mekar seperti bunga, komidi putar naik dari tengah, kanopi membuka seperti payung, papan nama turun dari atas. */
(() => {
  const MERAH = '#b8244f', KREM = '#fbeeda', BIRU = '#9fc6de', EMAS = '#dca943', TUA = '#7c1638';

  /* siluet kuda (menghadap kanan) untuk sampul 2D dan badan 3D */
  const KUDA = [[-0.5, 0.42], [-0.54, 0.6], [-0.4, 0.73], [-0.1, 0.65], [0.1, 0.72], [0.24, 0.96], [0.35, 1.15], [0.48, 1.09], [0.64, 0.88], [0.67, 0.78], [0.57, 0.73], [0.46, 0.83], [0.42, 0.74], [0.42, 0.56], [0.33, 0.4], [0.1, 0.35], [-0.2, 0.36]];
  const RUSA = [[-0.46, 0.45], [-0.5, 0.6], [-0.38, 0.7], [-0.1, 0.64], [0.12, 0.68], [0.26, 0.92], [0.34, 1.16], [0.44, 1.19], [0.56, 1.08], [0.7, 1.0], [0.7, 0.93], [0.56, 0.92], [0.46, 0.95], [0.42, 0.8], [0.4, 0.58], [0.3, 0.43], [0.05, 0.38], [-0.22, 0.4]];

  Kartu.register({
    id: 'komidi', name: 'Komidi Putar', opening: 'Sampul mekar, komidi putar naik berputar', tune: 'deck', bg: '#3a2446',
    defaults: { to: 'Buat kamu yang selalu ceria', message: 'Natal kali ini, ayo naik lagi ke masa kecil. Tertawa lepas, berputar pelan, pulang dengan hati ringan.', from: 'Peluk hangat, sahabatmu' },

    cover(c, w, h) {
      c.fillStyle = KREM; c.fillRect(0, 0, w, h);
      // sinar dari balik kanopi
      c.save(); c.translate(250, 420); c.fillStyle = '#bcd9e8';
      for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(-105, -800); c.lineTo(105, -800); c.fill(); }
      c.restore();
      c.fillStyle = KREM; c.beginPath(); c.arc(250, 118, 178, 0, 7); c.fill(); c.fillRect(72, 0, 356, 118);
      c.fillStyle = MERAH; c.textAlign = 'center'; c.font = '700 84px "Grandstander", sans-serif'; c.fillText('Natal', 250, 106); c.fillText('Ceria', 250, 184);
      // tanah
      c.fillStyle = TUA; c.fillRect(0, 640, w, 60); c.fillStyle = MERAH; c.beginPath(); c.ellipse(250, 645, 330, 44, 0, 0, 7); c.fill();
      // kolom dan tiang
      c.fillStyle = '#efd7b4'; c.fillRect(212, 400, 76, 220); c.fillStyle = BIRU; c.fillRect(222, 420, 26, 180); c.fillStyle = '#7fa9c6'; c.fillRect(254, 420, 26, 180);
      const hewan = (pts, x, y, s, badan, gelap, arah) => {
        c.fillStyle = EMAS; c.fillRect(x - 3, 395, 6, 230);
        c.save(); c.translate(x, y); c.scale(s * arah, -s); c.lineCap = 'round'; c.lineJoin = 'round';
        c.strokeStyle = gelap; c.lineWidth = 0.13; for (const [a, b, d, e] of [[-0.36, 0.5, -0.6, 0.1], [0.28, 0.5, 0.56, 0.18]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
        c.fillStyle = badan; c.strokeStyle = badan; c.lineWidth = 0.05; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.closePath(); c.fill(); c.stroke();
        c.lineWidth = 0.13; for (const [a, b, d, e] of [[-0.4, 0.5, -0.4, 0.05], [0.3, 0.5, 0.38, 0.05]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
        c.fillStyle = MERAH; c.beginPath(); c.moveTo(-0.24, 0.72); c.lineTo(0.12, 0.74); c.lineTo(0.08, 0.46); c.lineTo(-0.2, 0.46); c.fill();
        c.fillStyle = '#3a1a22'; c.beginPath(); c.arc(0.46, 1.01, 0.03, 0, 7); c.fill();
        if (pts === RUSA) { c.strokeStyle = '#7a4a22'; c.lineWidth = 0.055; for (const l of [[[0.36, 1.16], [0.24, 1.4], [0.3, 1.62]], [[0.27, 1.34], [0.1, 1.48]], [[0.4, 1.18], [0.5, 1.42], [0.44, 1.62]], [[0.49, 1.38], [0.64, 1.5]]]) { c.beginPath(); l.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); } c.fillStyle = '#e0373f'; c.beginPath(); c.arc(0.71, 0.97, 0.065, 0, 7); c.fill(); }
        else { c.fillStyle = EMAS; c.beginPath(); c.moveTo(0.38, 1.2); c.lineTo(0.08, 1.02); c.lineTo(0, 0.74); c.lineTo(0.18, 0.8); c.lineTo(0.3, 1.02); c.fill(); c.beginPath(); c.moveTo(-0.5, 0.66); c.lineTo(-0.72, 0.5); c.lineTo(-0.7, 0.22); c.lineTo(-0.52, 0.48); c.fill(); }
        c.restore();
      };
      hewan(RUSA, 122, 612, 112, '#b9733c', '#8d5227', 1); hewan(KUDA, 378, 580, 118, '#fffaf0', '#d9c3a6', -1);
      // kanopi bergaris
      const n = 9, L = 38, R = 462, ax = 250, ay = 238, by = 372;
      for (let i = 0; i < n; i++) {
        const x0 = L + ((R - L) * i) / n, x1 = L + ((R - L) * (i + 1)) / n, m = i % 2;
        c.fillStyle = m ? '#fff7e8' : MERAH; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo((ax + x0) / 2, (ay + by) / 2 + 26, x0, by); c.lineTo(x1, by); c.quadraticCurveTo((ax + x1) / 2, (ay + by) / 2 + 26, ax, ay); c.fill();
        c.fillStyle = m ? MERAH : BIRU; c.beginPath(); c.moveTo(x0, by); c.lineTo(x1, by); c.arc((x0 + x1) / 2, by + 12, (x1 - x0) / 2, 0, Math.PI); c.fill();
      }
      c.fillStyle = 'rgba(70,10,50,.16)'; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo((ax + R) / 2, (ay + by) / 2 + 26, R, by); c.lineTo(320, by); c.fill();
      c.fillStyle = EMAS; c.fillRect(L - 6, by - 7, R - L + 12, 13); c.beginPath(); c.arc(ax, ay - 4, 11, 0, 7); c.fill();
      c.fillStyle = '#fff6cf'; for (let i = 0; i < 17; i++) { c.beginPath(); c.arc(L + (i * (R - L)) / 16, by, 5, 0, 7); c.fill(); }
      // panggung
      c.fillStyle = '#fff7e8'; c.fillRect(30, 612, 440, 34); c.fillStyle = EMAS; c.fillRect(24, 606, 452, 9); c.fillStyle = BIRU; for (let i = 0; i < 11; i++) { c.beginPath(); c.arc(50 + i * 40, 616, 16, 0, Math.PI); c.fill(); }
      c.fillStyle = TUA; c.fillRect(24, 644, 452, 14);
    },

    build(k) {
      const T = k.THREE, { seg, E, clamp } = k, PI = Math.PI;
      k.sky('#2a2350', '#7a4f80', '#c98a8f');
      k.light({ key: '#ffe6cc', power: 2.3, from: [-5, 10, 8], sky: '#cfd9f5', ground: '#8a4a5c', fill: 0.95, size: 8, env: 0.35 });

      /* satukan semua benda kecil dalam satu grup jadi satu-dua mesh agar ringan */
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
      const bentuk = pts => new T.Shape(new T.SplineCurve([...pts, pts[0]].map(p => new T.Vector2(...p))).getPoints(pts.length * 2));

      /* deretan bohlam kecil yang menyala bergantian */
      const lampu = (titik, r, parent) => {
        const m = new T.InstancedMesh(new T.SphereGeometry(r, 8, 6), new T.MeshBasicMaterial({ toneMapped: false }), titik.length), M = new T.Matrix4(), c = new T.Color();
        titik.forEach((p, i) => { m.setMatrixAt(i, M.makeTranslation(...p)); m.setColorAt(i, c.set('#ffffff')); }); m.frustumCulled = false; parent.add(m);
        const redup = new T.Color('#b06a3a'), terang = new T.Color('#fff3c4');
        return (t, nyala, jalan = 3) => { titik.forEach((_, i) => { const f = (((i / jalan - t * 1.6) % 1) + 1) % 1; m.setColorAt(i, c.copy(redup).lerp(terang, nyala * (0.25 + 0.75 * Math.pow(1 - f, 1.5)))); }); m.instanceColor.needsUpdate = true; };
      };

      /* ---------- latar: langit senja, lantai panggung, tirai ---------- */
      const langit = k.canvasTex(2048, 512, (c, w, h) => {
        const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a2350'); g.addColorStop(0.45, '#6b4a80'); g.addColorStop(0.78, '#c1808c'); g.addColorStop(1, '#e9b59a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
        const r = k.rng(4); c.fillStyle = '#fff3d8'; for (let i = 0; i < 170; i++) { c.globalAlpha = 0.25 + r() * 0.6; c.beginPath(); c.arc(r() * w, r() * h * 0.6, 0.8 + r() * 1.6, 0, 7); c.fill(); }
        for (let i = 0; i < 22; i++) { const x = (i * 97 + r() * 40) % (w - 260) + 130, y = h * (0.52 + r() * 0.36), s = 26 + r() * 30; c.globalAlpha = 0.35; c.fillStyle = i % 2 ? '#a9bfe0' : '#f3c9b8'; c.beginPath(); for (let j = -2; j <= 2; j++) { c.moveTo(x + j * s, y); c.arc(x + j * s * 0.85, y, s * (1 - Math.abs(j) * 0.24), PI, 0); } c.fill(); }
      });
      const kubah = new T.Mesh(new T.CylinderGeometry(24, 24, 30, 48, 1, true), new T.MeshBasicMaterial({ map: langit, side: T.BackSide, toneMapped: false })); kubah.position.y = 12; k.scene.add(kubah);
      const papan = k.canvasTex(1024, 1024, (c, w, h) => { const r = k.rng(9); for (let i = 0; i < 16; i++) { const x = (i * w) / 16; c.fillStyle = ['#8a4f5e', '#814857', '#935766', '#7b4454'][Math.floor(r() * 4)]; c.fillRect(x, 0, w / 16, h); c.fillStyle = 'rgba(50,15,40,.45)'; c.fillRect(x, 0, 3, h); c.fillRect(x, r() * h, w / 16, 3); c.strokeStyle = 'rgba(255,220,200,.07)'; for (let j = 0; j < 5; j++) { const q = x + 6 + r() * 50; c.beginPath(); c.moveTo(q, 0); c.lineTo(q + r() * 8 - 4, h); c.stroke(); } } });
      papan.wrapS = papan.wrapT = T.RepeatWrapping; papan.repeat.set(4, 4);
      const lantai = new T.Mesh(new T.CircleGeometry(24.2, 48), new T.MeshStandardMaterial({ map: papan, roughness: 0.75 })); lantai.rotation.x = -PI / 2; lantai.position.y = -0.12; lantai.receiveShadow = true; k.scene.add(lantai);
      const beludru = new T.MeshStandardMaterial({ color: '#a81f48', roughness: 0.7, side: T.DoubleSide });
      const tirai = sisi => {
        const wadah = k.group(), g = new T.PlaneGeometry(1, 11, 60, 36), p = g.attributes.position;
        for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, y = p.getY(i) + 5.5, ikat = Math.exp(-((y - 3.6) ** 2) / 3.2), lebar = 3.7 - 2.3 * ikat; p.setXYZ(i, sisi * (4.6 + 3.7 - u * lebar), y, Math.sin(u * 44) * 0.2 * (1 - ikat * 0.45) + ikat * 0.3); }
        g.computeVertexNormals(); k.mesh(g, beludru, wadah, [0, -0.1, -2.4], false).receiveShadow = true;
        const tali = k.mesh(new T.TorusGeometry(0.75, 0.1, 8, 24), k.gold(), wadah, [sisi * 7.6, 3.5, -2.1], false); tali.rotation.x = PI / 2; return [wadah, sisi];
      };
      const tirai2 = [tirai(1), tirai(-1)];
      const pelmet = new T.PlaneGeometry(18, 1.9, 180, 8), pp = pelmet.attributes.position;
      for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), v = 0.5 - pp.getY(i) / 1.9, lengkung = Math.abs(Math.sin((x * PI) / 2.25)); pp.setXYZ(i, x, -v * (0.9 + lengkung * 0.8), Math.sin(x * 9) * 0.12 * v); }
      pelmet.computeVertexNormals(); const atasan = k.mesh(pelmet, beludru, k.scene, [0, 10.9, -1.9], false);

      /* ---------- sampul: empat kelopak segitiga ---------- */
      const W = 5, H = 7, buku = k.group(k.scene, [0, 0, 0]); buku.rotation.x = -PI / 2;       // bidang xy buku = lantai
      const alas = k.mesh(new T.BoxGeometry(W, H, 0.06), KREM, buku, [0, 0, -0.04]);
      k.plane(W - 0.02, H - 0.02, k.canvasTex(750, 1050, (c, w, h) => {
        c.fillStyle = '#efe0c8'; c.fillRect(0, 0, w, h); c.save(); c.translate(w / 2, h / 2); c.fillStyle = '#b9d3e2'; for (let i = 0; i < 16; i++) { c.rotate(PI / 8); c.beginPath(); c.moveTo(0, 0); c.lineTo(-70, -720); c.lineTo(70, -720); c.fill(); } c.restore();
        c.strokeStyle = MERAH; c.lineWidth = 26; c.strokeRect(13, 13, w - 26, h - 26); c.strokeStyle = EMAS; c.lineWidth = 7; c.strokeRect(36, 36, w - 72, h - 72);
      }), buku, [0, 0, -0.006], { lit: true });
      const dalam = k.canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#c4335d'; c.fillRect(0, 0, w, h); c.fillStyle = '#d95b7c'; for (let i = 0; i < 16; i += 2) c.fillRect((i * w) / 16, 0, w / 16, h); c.fillStyle = '#fbeeda'; for (let i = 0; i < 64; i++) { c.beginPath(); c.arc((i % 8) * 64 + (Math.floor(i / 8) % 2 ? 48 : 16), Math.floor(i / 8) * 64 + 32, 5, 0, 7); c.fill(); } });
      const kelopak = [[[-W / 2, H / 2], [W / 2, H / 2]], [[W / 2, H / 2], [W / 2, -H / 2]], [[W / 2, -H / 2], [-W / 2, -H / 2]], [[-W / 2, -H / 2], [-W / 2, H / 2]]].map(([a, b], i) => {
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, pj = Math.hypot(b[0] - a[0], b[1] - a[1]), dlm = Math.hypot(mx, my), arah = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const poros = k.group(buku, [mx, my, 0.02]); poros.rotation.z = arah; const g = k.group(poros);             // sumbu x lokal = garis engsel, puncak segitiga di -y
        const bentukTri = new T.Shape([[-pj / 2, 0], [0, -dlm], [pj / 2, 0]].map(p => new T.Vector2(...p)));
        const depan = new T.ShapeGeometry(bentukTri), blk = new T.ShapeGeometry(bentukTri), P = depan.attributes.position, cs = Math.cos(arah), sn = Math.sin(arah);
        for (let j = 0; j < P.count; j++) { const x = P.getX(j), y = P.getY(j); depan.attributes.uv.setXY(j, (mx + x * cs - y * sn) / W + 0.5, (my + x * sn + y * cs) / H + 0.5); blk.attributes.uv.setXY(j, x / 2.4, y / 2.4); }
        const f = new T.Mesh(depan, new T.MeshBasicMaterial({ map: k.coverTex, toneMapped: false })); f.position.z = 0.012; g.add(f);
        const b2 = k.mesh(blk, new T.MeshStandardMaterial({ map: dalam, roughness: 0.85, side: T.BackSide }), g); b2.receiveShadow = true;
        const tepi = lebur((() => { const q = k.group(g); for (const s of [-1, 1]) { const e = k.box(Math.hypot(pj / 2, dlm) - 0.12, 0.07, 0.02, k.gold(), q, [(s * pj) / 4, -dlm / 2, -0.012]); e.rotation.z = s * Math.atan2(dlm, pj / 2); e.position.y += 0.045; e.position.x -= s * 0.045; } return q; })());
        tepi.visible = false; dalam.wrapS = dalam.wrapT = T.RepeatWrapping;
        return { g, tepi, mulai: [0.85, 1.05, 1.2, 1.05][i], buka: [2.86, 2.8, 3.06, 2.8][i] };
      });

      /* ---------- komidi putar ---------- */
      const komidi = k.group(), dasar = k.group(komidi), putar = k.group(komidi), LANTAI = 0.44, RIM = 2.14, PUNCAK = 3.42;
      k.cyl(2.32, 2.36, 0.16, MERAH, dasar, [0, 0.08, 0], 48); k.mesh(new T.TorusGeometry(2.32, 0.035, 8, 60), k.gold(), dasar, [0, 0.17, 0]).rotation.x = PI / 2;
      lebur(dasar);
      const tepiTex = k.canvasTex(2048, 64, (c, w, h) => { c.fillStyle = KREM; c.fillRect(0, 0, w, h); for (let i = 0; i < 32; i++) { c.fillStyle = i % 2 ? MERAH : BIRU; c.beginPath(); c.arc((i + 0.5) * 64, 0, 28, 0, PI); c.fill(); } c.fillStyle = EMAS; c.fillRect(0, 0, w, 7); });
      const pinggir = k.mesh(new T.CylinderGeometry(2.16, 2.16, 0.26, 64, 1, true), new T.MeshStandardMaterial({ map: tepiTex, roughness: 0.7 }), putar, [0, 0.3, 0]);
      const lantaiTex = k.canvasTex(512, 512, (c, w) => { c.translate(w / 2, w / 2); for (let i = 0; i < 32; i++) { c.fillStyle = i % 2 ? '#e8c79a' : '#dcb684'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, w / 2, (i * PI) / 16, ((i + 1) * PI) / 16); c.fill(); } c.strokeStyle = MERAH; c.lineWidth = 12; c.beginPath(); c.arc(0, 0, w * 0.45, 0, 7); c.stroke(); });
      const lk = new T.Mesh(new T.CircleGeometry(2.16, 48), new T.MeshStandardMaterial({ map: lantaiTex, roughness: 0.7 })); lk.rotation.x = -PI / 2; lk.position.y = LANTAI - 0.01; lk.receiveShadow = true; putar.add(lk);
      // kolom tengah berhias cermin
      const kolomTex = k.canvasTex(1024, 512, (c, w, h) => { for (let i = 0; i < 8; i++) { const x = i * 128; c.fillStyle = i % 2 ? KREM : '#c4335d'; c.fillRect(x, 0, 128, h); c.fillStyle = EMAS; c.fillRect(x, 0, 7, h); c.beginPath(); c.ellipse(x + 66, h * 0.5, 44, 150, 0, 0, 7); c.fill(); const g = c.createLinearGradient(x, 0, x + 128, h); g.addColorStop(0, '#dff0f8'); g.addColorStop(0.5, '#8fb8d2'); g.addColorStop(1, '#cfe6f0'); c.fillStyle = g; c.beginPath(); c.ellipse(x + 66, h * 0.5, 35, 138, 0, 0, 7); c.fill(); } c.fillStyle = EMAS; c.fillRect(0, 0, w, 22); c.fillRect(0, h - 22, w, 22); });
      const kolom = k.mesh(new T.CylinderGeometry(0.62, 0.62, 1, 8, 1, true), new T.MeshStandardMaterial({ map: kolomTex, roughness: 0.45, metalness: 0.1 }), putar);

      // kanopi: titik asal di puncak; dilipat dengan skala (sempit dan tinggi), lalu mengembang
      const kanopi = k.group(putar), profil = [[0.05, 0], [0.3, -0.3], [0.85, -0.6], [1.5, -0.8], [RIM, -0.92]], P = [], C = [], N = 16;
      const titik = (r, a, y) => [Math.cos(a) * r, y, Math.sin(a) * r], tri = (warna, ...v) => { const q = new T.Color(warna); v.forEach(p => { P.push(...p); C.push(q.r, q.g, q.b); }); };
      for (let j = 0; j < N; j++) for (let s = 0; s < 4; s++) {
        const a = ((j + s / 4) * 2 * PI) / N, b = ((j + (s + 1) / 4) * 2 * PI) / N, w1 = j % 2 ? '#fff4e2' : MERAH, w2 = j % 2 ? MERAH : BIRU;
        const cekung = q => 1 - 0.035 * Math.sin(q * PI);                                                        // kain sedikit kendur di antara rusuk
        for (let i = 0; i < profil.length - 1; i++) { const [r0, y0] = profil[i], [r1, y1] = profil[i + 1], A = titik(r0 * cekung(s / 4), a, y0), B = titik(r1 * cekung(s / 4), a, y1), D = titik(r1 * cekung((s + 1) / 4), b, y1), F = titik(r0 * cekung((s + 1) / 4), b, y0); tri(w1, A, D, B, A, F, D); }
        const ya = -0.99 - 0.17 * Math.sin((s / 4) * PI), yb = -0.99 - 0.17 * Math.sin(((s + 1) / 4) * PI); tri(w2, titik(RIM + 0.03, a, -0.88), titik(RIM + 0.03, b, yb), titik(RIM + 0.03, a, ya), titik(RIM + 0.03, a, -0.88), titik(RIM + 0.03, b, -0.88), titik(RIM + 0.03, b, yb));
      }
      const kg = new T.BufferGeometry(); kg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); kg.setAttribute('color', new T.Float32BufferAttribute(C, 3)); kg.computeVertexNormals();
      k.mesh(kg, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.8 }), kanopi);
      const ring = k.mesh(new T.TorusGeometry(RIM + 0.04, 0.045, 8, 64), k.gold(), kanopi, [0, -0.9, 0]); ring.rotation.x = PI / 2;
      const lampuKanopi = lampu(Array.from({ length: 36 }, (_, i) => titik(RIM + 0.1, (i * 2 * PI) / 36, -0.9)), 0.05, kanopi);
      const pucuk = k.group(putar); k.ball(0.12, k.gold(), pucuk, [0, 0.05, 0], 14); k.cone(0.045, 0.16, k.gold(), pucuk, [0, 0.21, 0], 10); lebur(pucuk);

      // hewan: kuda goyang dan rusa bergantian
      const kaki = (g, a, b, tebal, warna, z) => { const dx = b[0] - a[0], dy = b[1] - a[1], m = k.cyl(tebal, tebal * 0.7, Math.hypot(dx, dy), warna, g, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z], 8); m.rotation.z = Math.atan2(dy, dx) + PI / 2; };
      const pelana = (g, warna) => { const s = k.mesh(new T.CylinderGeometry(0.19, 0.19, 0.34, 14, 1, true, -PI * 0.72, PI * 1.44), new T.MeshStandardMaterial({ color: warna, side: T.DoubleSide }), g, [-0.06, 0.58, 0]); s.rotation.set(0, 0, PI / 2); s.rotation.order = 'XYZ'; s.scale.set(1, 1, 1); const b = k.box(0.36, 0.36, 0.36, warna, g, [-0.06, 0.56, 0]); b.scale.set(1, 1, 1); s.removeFromParent(); for (const z of [-0.185, 0.185]) { k.box(0.38, 0.045, 0.02, k.gold(), g, [-0.06, 0.4, z]); k.star(0.075, k.gold(), g, [-0.06, 0.57, z]); } const q = k.ball(0.16, warna, g, [-0.06, 0.74, 0], 12); q.scale.set(1.1, 0.4, 0.95); };
      const kuda = (badan, surai, kain) => {
        const g = new T.Group(); k.scene.add(g);
        k.cut(bentuk(KUDA), 0.14, badan, g, [0, 0, 0], 0.07); const perut = k.ball(0.3, badan, g, [-0.08, 0.54, 0], 14); perut.scale.set(1.45, 0.62, 0.62);
        for (const z of [-0.12, 0.12]) { kaki(g, [-0.36, 0.5], [-0.56, 0.02], 0.075, badan, z); kaki(g, [0.3, 0.5], [0.52, 0.02], 0.07, badan, z); k.cyl(0.055, 0.065, 0.08, TUA, g, [-0.57, 0.0, z], 8); k.cyl(0.055, 0.065, 0.08, TUA, g, [0.53, 0.0, z], 8); k.tube([[-0.86, 0.14, z], [-0.5, -0.05, z], [0, -0.12, z], [0.5, -0.05, z], [0.86, 0.14, z]], 0.04, kain, g, 18); k.ball(0.026, '#2b1620', g, [0.48, 1.0, z * 1.12], 8); }
        for (const x of [-0.45, 0.45]) k.box(0.07, 0.04, 0.3, kain, g, [x, -0.05, 0]);
        k.cut(bentuk([[0.4, 1.26], [0.26, 1.16], [0.1, 1.0], [0, 0.76], [0.06, 0.68], [0.18, 0.82], [0.28, 1.0], [0.42, 1.14]]), 0.1, surai, g, [0, 0, 0], 0.04);
        k.cut(bentuk([[-0.48, 0.7], [-0.68, 0.68], [-0.8, 0.46], [-0.74, 0.2], [-0.66, 0.4], [-0.52, 0.55]]), 0.07, surai, g, [0, 0, 0], 0.03);
        for (const z of [-0.06, 0.06]) k.cone(0.045, 0.16, badan, g, [0.37, 1.22, z], 8);
        const kekang = k.mesh(new T.TorusGeometry(0.135, 0.018, 6, 16), k.gold(), g, [0.56, 0.86, 0]); kekang.rotation.set(0, PI / 2, 0); kekang.rotation.order = 'ZYX'; kekang.rotation.z = -0.7;
        pelana(g, kain); return lebur(g);
      };
      const rusa = kain => {
        const g = new T.Group(), badan = '#a9683a', muda = '#f1dcc0', tanduk = '#e9c98f'; k.scene.add(g);
        k.cut(bentuk(RUSA), 0.12, badan, g, [0, 0, 0], 0.06); const perut = k.ball(0.28, badan, g, [-0.08, 0.54, 0], 14); perut.scale.set(1.4, 0.58, 0.6);
        const dada = k.ball(0.14, muda, g, [0.37, 0.66, 0], 10); dada.scale.set(0.75, 1.5, 0.9);
        for (const z of [-0.11, 0.11]) {
          kaki(g, [-0.36, 0.52], [-0.5, 0.24], 0.07, badan, z); kaki(g, [-0.5, 0.25], [-0.74, 0.04], 0.045, badan, z); kaki(g, [0.3, 0.52], [0.56, 0.36], 0.065, badan, z); kaki(g, [0.56, 0.37], [0.6, 0.08], 0.042, badan, z);
          k.ball(0.05, '#4a2a1c', g, [-0.75, 0.04, z], 8); k.ball(0.05, '#4a2a1c', g, [0.6, 0.06, z], 8); k.ball(0.028, '#2b1620', g, [0.5, 1.08, z * 1.0], 8);
          const s = z > 0 ? 1 : -1; k.tube([[0.36, 1.16, s * 0.05], [0.24, 1.36, s * 0.16], [0.28, 1.6, s * 0.24]], 0.03, tanduk, g, 8); k.tube([[0.25, 1.33, s * 0.15], [0.4, 1.46, s * 0.2]], 0.024, tanduk, g, 4); k.tube([[0.25, 1.45, s * 0.2], [0.1, 1.58, s * 0.24]], 0.024, tanduk, g, 4);
          const e = k.cone(0.05, 0.18, badan, g, [0.31, 1.15, s * 0.13], 8); e.rotation.set(s * 1.2, 0, 0.4);
        }
        k.ball(0.075, '#e0313a', g, [0.72, 0.98, 0], 12); const ekor = k.ball(0.09, muda, g, [-0.52, 0.68, 0], 8); ekor.scale.set(0.8, 1.2, 0.8);
        const kerah = k.mesh(new T.TorusGeometry(0.15, 0.04, 8, 18), kain, g, [0.3, 0.86, 0]); kerah.rotation.set(PI / 2, -0.45, 0); kerah.scale.set(1.15, 1, 1); k.ball(0.055, k.gold(), g, [0.45, 0.78, 0], 10);
        pelana(g, kain); return lebur(g);
      };
      const hewan = [kuda('#fff6e8', MERAH, '#4f8fb5'), rusa(MERAH), kuda('#a9cbe0', '#fff1dc', MERAH), rusa('#4f8fb5'), kuda('#fff6e8', '#d79a35', MERAH), rusa(MERAH), kuda('#dca45c', '#fff1dc', '#4f8fb5'), rusa('#4f8fb5')].map((g, i) => {
        const lengan = k.group(putar); lengan.rotation.y = (i * PI) / 4; const tempat = k.group(lengan, [1.52, 0, 0]);
        const tiang = k.cyl(0.032, 0.032, 1, k.gold(), tempat, [0, 0, 0], 8); g.removeFromParent(); g.rotation.y = PI / 2; tempat.add(g); return { g, tiang, i };
      });

      /* ---------- papan nama pasar malam ---------- */
      const papanNama = k.group(k.scene, [0, 0, -0.3]), PW = 4.7, PH = 3.9;
      const tiangTex = k.canvasTex(64, 1024, (c, w, h) => { c.fillStyle = KREM; c.fillRect(0, 0, w, h); c.fillStyle = MERAH; for (let y = -64; y < h; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y + 64); c.lineTo(w, y + 96); c.lineTo(0, y + 32); c.fill(); } });
      const tiangMat = new T.MeshStandardMaterial({ map: tiangTex, roughness: 0.6 });
      const tiang2 = [-1, 1].map(s => { const g = k.group(k.scene, [s * 2.42, 0, -0.5]), m = k.mesh(new T.CylinderGeometry(0.075, 0.075, 1, 12), tiangMat, g, [0, 0.5, 0]); const kk = k.group(k.scene, [s * 2.42, 0, -0.5]); k.cyl(0.14, 0.2, 0.22, k.gold(), kk, [0, 0.1, 0], 16); lebur(kk); return { g, kk }; });
      const hias = k.group(papanNama), X = PW / 2 + 0.2, Y = PH / 2 + 0.2;
      const kontur = new T.Shape(); kontur.moveTo(-X, -Y + 0.3); kontur.quadraticCurveTo(-X + 0.05, -Y, -X + 0.35, -Y); kontur.lineTo(X - 0.35, -Y); kontur.quadraticCurveTo(X - 0.05, -Y, X, -Y + 0.3); kontur.lineTo(X, Y - 0.25); kontur.quadraticCurveTo(X - 0.1, Y + 0.05, X - 0.6, Y + 0.03); kontur.quadraticCurveTo(1.1, Y + 0.05, 0.72, Y + 0.32); kontur.quadraticCurveTo(0, Y + 0.72, -0.72, Y + 0.32); kontur.quadraticCurveTo(-1.1, Y + 0.05, -X + 0.6, Y + 0.03); kontur.quadraticCurveTo(-X + 0.1, Y + 0.05, -X, Y - 0.25); kontur.closePath();
      k.cut(kontur, 0.14, MERAH, hias, [0, 0, -0.02], 0.04);
      const garis = kontur.getPoints(16); garis.pop(); const kurva = new T.CatmullRomCurve3(garis.map(p => new T.Vector3(p.x, p.y, 0.08)), true, 'centripetal');
      k.mesh(new T.TubeGeometry(kurva, 150, 0.05, 6, true), k.gold(), hias);
      const spiral = (x, y, s) => k.tube(Array.from({ length: 22 }, (_, i) => { const q = i / 21, a = q * PI * 3.2, r = 0.3 * (1 - q * 0.8); return [x + s * (Math.cos(a) * r), y + Math.sin(a) * r, 0.12]; }), 0.035, k.gold(), hias, 40);
      spiral(-0.98, Y + 0.0, -1); spiral(0.98, Y + 0.0, 1);
      k.mesh(new T.CircleGeometry(0.34, 24), BIRU, hias, [0, Y + 0.17, 0.11]); k.star(0.25, '#ffc94f', hias, [0, Y + 0.17, 0.14]);
      for (const s of [-1, 1]) { k.ball(0.12, k.gold(), hias, [s * X, -Y + 0.05, 0.06], 12); k.ball(0.12, k.gold(), hias, [s * X, Y - 0.05, 0.06], 12); k.cyl(0.02, 0.02, 9, k.gold(), hias, [s * 1.9, Y + 4.5, 0], 6); }
      lebur(hias);
      k.message(PW, PH, { bg: '#fff6e6', ink: '#4a1730', accent: '#a81a45', radius: 0.05, pad: 0.13, decor: (c, w, h) => {
        c.strokeStyle = '#d6a03c'; c.lineWidth = 7; c.beginPath(); c.roundRect(24, 24, w - 48, h - 48, 26); c.stroke(); c.lineWidth = 2.5; c.beginPath(); c.roundRect(40, 40, w - 80, h - 80, 18); c.stroke();
        for (const [x, y] of [[32, 32], [w - 32, 32], [32, h - 32], [w - 32, h - 32]]) { c.fillStyle = '#fff6e6'; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); c.fillStyle = '#5d98bb'; for (let i = 0; i < 5; i++) { const a = (i * 2 * PI) / 5 - PI / 2; c.beginPath(); c.arc(x + Math.cos(a) * 11, y + Math.sin(a) * 11, 8.5, 0, 7); c.fill(); } c.fillStyle = '#b8244f'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); }
      } }, papanNama, [0, 0, 0.1]);
      const lampuPapan = lampu(kurva.getSpacedPoints(54).slice(0, -1).map(p => [p.x * 0.975, p.y * 0.975, 0.13]), 0.055, papanNama);

      /* ---------- hiasan di sekeliling panggung ---------- */
      const pinggiran = [];
      const taruh = (x, z, at, isi) => { const g = k.group(k.scene, [x, -0.1, z]); isi(g); lebur(g); pinggiran.push([g, at]); };
      const pohon = (x, z, s, a, b, at) => taruh(x, z, at, g => { const q = k.group(g); q.scale.setScalar(s); k.cyl(0.07, 0.09, 0.4, '#7a4a35', q, [0, 0.2, 0], 8); for (let i = 0; i < 7; i++) k.cyl(0.62 - (i + 1) * 0.083, 0.62 - i * 0.083, 0.27, i % 2 ? b : a, q, [0, 0.48 + i * 0.27, 0], 18); k.star(0.17, '#ffc94f', q, [0, 2.38, 0]); });
      pohon(-3.6, -2.5, 1.15, '#7fb0cd', KREM, 4.0); pohon(3.6, -2.5, 1.15, '#7fb0cd', KREM, 4.1); pohon(-4.7, -1.5, 0.8, '#d5587a', KREM, 4.3); pohon(4.7, -1.5, 0.8, '#d5587a', KREM, 4.4);
      const kado = (x, z, s, a, b, at, putarY = 0.3) => taruh(x, z, at, g => { const q = k.group(g); q.rotation.y = putarY; q.scale.setScalar(s); k.box(0.8, 0.62, 0.8, a, q, [0, 0.31, 0]); k.box(0.86, 0.14, 0.86, a, q, [0, 0.62, 0]); k.box(0.16, 0.71, 0.88, b, q, [0, 0.355, 0]); k.box(0.88, 0.71, 0.16, b, q, [0, 0.355, 0]); for (const s2 of [-1, 1]) { const p = k.mesh(new T.TorusGeometry(0.14, 0.045, 8, 16), b, q, [s2 * 0.15, 0.78, 0]); p.rotation.z = s2 * 0.5; p.scale.y = 0.75; } });
      kado(-4.1, 1.4, 0.95, BIRU, MERAH, 4.5); kado(-3.45, 2.25, 0.65, KREM, k.gold(), 4.65, -0.4); kado(4.1, 1.4, 0.95, MERAH, KREM, 4.6, -0.3); kado(3.45, 2.25, 0.65, BIRU, k.gold(), 4.75, 0.5);
      const hangat = k.bulb('#ffc27a', 0, 7, k.scene, [0, 2.1, 0.2]), depanan = k.bulb('#ffd9b0', 0, 9, k.scene, [0, 2.4, 4.6]);
      const cahaya = k.halo('#ffcf8a', 6.5, k.scene, [0, 2.1, -1.5], 0), kilau = k.snow(90, [13, 10, 7], [0, 4.5, 0], { speed: 0.16, dot: 0.06, color: '#ffe2a0' });

      const awal = [{ t: 0, look: [0, 0, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }, { t: 0.95, look: [0, 0, 0], dir: [0, 1, 0.16], fit: [5.5, 7.6] }];
      return {
        duration: 7, sway: 0.07,
        shots: k.portrait
          ? [...awal, { t: 3.0, look: [0, 1.6, 0], dir: [0.5, 0.62, 1], fit: [6.2, 7] }, { t: 4.4, look: [0, 1.7, 0], dir: [0.35, 0.22, 1], fit: [4.9, 5] }, { t: 6.6, look: [0, 4.05, 0], dir: [0, 0.1, 1], fit: [5.7, 9.1] }]
          : [...awal, { t: 3.0, look: [0, 1.5, 0], dir: [0.55, 0.6, 1], fit: [7, 6.6] }, { t: 4.4, look: [0, 1.7, 0], dir: [0.4, 0.2, 1], fit: [6, 4.7] }, { t: 6.6, look: [0, 4.0, 0], dir: [0, 0.1, 1], fit: [6, 9.05] }],
        update(t) {
          for (const q of kelopak) { const p = seg(t, q.mulai, q.mulai + 1.25, E.io); q.g.rotation.x = -p * q.buka + Math.sin(PI * clamp((t - q.mulai - 1.25) / 0.7)) * 0.09; q.tepi.visible = p > 0.02; }
          alas.visible = t > 0.6;
          const tutup = 1 - seg(t, 2.3, 4.2, E.out); for (const [g, sisi] of tirai2) { g.position.x = sisi * tutup * 7; g.visible = t > 2.3; } atasan.visible = t > 2.3; atasan.position.y = 10.9 + tutup * 3;
          const naik = seg(t, 1.55, 2.7, E.out), buka = seg(t, 2.55, 3.6, E.spring);
          komidi.visible = t > 1.5; dasar.scale.set(k.lerp(0.25, 1, naik), Math.max(0.01, naik), k.lerp(0.25, 1, naik)); putar.scale.set(dasar.scale.x, 1, dasar.scale.x); putar.position.y = (naik - 1) * 0.42;
          const s = Math.max(0, t - 2.2), sudut = 0.42 * (s - 1.4 * (1 - Math.exp(-s / 1.4))); putar.rotation.y = -sudut;
          const puncak = k.lerp(0.5, PUNCAK, seg(t, 1.8, 2.8, E.back)); kolom.scale.y = Math.max(0.01, puncak - k.lerp(1.75, 0.5, clamp(buka)) - LANTAI); kolom.position.y = LANTAI + kolom.scale.y / 2;
          kanopi.position.y = pucuk.position.y = puncak; const r = k.lerp(0.32, 1, buka); kanopi.scale.set(r, k.lerp(1.9, 1, buka), r); pucuk.visible = kanopi.visible = t > 1.7;
          for (const { g, tiang, i } of hewan) {
            const a = 3.1 + i * 0.09, pj = seg(t, a - 0.2, a + 0.5, E.out) * (PUNCAK - 0.95 - LANTAI); tiang.scale.y = Math.max(0.001, pj); tiang.position.y = LANTAI + pj / 2; tiang.visible = pj > 0.01;
            const p = seg(t, a + 0.15, a + 0.95, E.spring); g.visible = p > 0.001; g.scale.setScalar(Math.max(0.001, (i % 2 ? 0.86 : 0.92) * p)); g.position.y = LANTAI + (i % 2 ? 0.2 : 0.3) + 0.15 * Math.sin(t * 2.1 + i * PI * 0.75) * seg(t, a + 0.8, a + 1.8); g.rotation.x = 0; g.rotation.z = 0.09 * Math.sin(t * 2.1 + i * PI * 0.75 + 1.2);
          }
          const tk = seg(t, 3.9, 4.8, E.out); for (const { g, kk } of tiang2) { g.scale.y = Math.max(0.001, tk * 7.2); g.visible = tk > 0; kk.scale.setScalar(Math.max(0.001, seg(t, 3.8, 4.2, E.back))); }
          const turun = seg(t, 4.55, 5.85, E.bounce); papanNama.visible = t > 4.5; papanNama.position.y = 5.78 + (1 - turun) * 8; papanNama.rotation.z = Math.sin(t * 9) * 0.03 * (1 - seg(t, 5, 6.6)) * turun;
          for (const [g, at] of pinggiran) { const p = seg(t, at, at + 0.8, E.spring); g.visible = p > 0; g.scale.set(Math.max(0.001, p), Math.max(0.001, p * (2 - p)), Math.max(0.001, p)); }
          const nyala = seg(t, 3.5, 4.5); lampuKanopi(t, nyala); lampuPapan(-t, seg(t, 5.6, 6.4), 4.5); hangat.intensity = 5 * nyala; depanan.intensity = 4 * nyala; cahaya.material.opacity = 0.3 * nyala; kilau.material.opacity = 0.8 * seg(t, 3, 5);
        }
      };
    }
  });
})();
