/* Pohon Cahaya: sampul terlipat seperti akordeon, cakram kertas naik berpilin jadi pohon, pita cahaya memanjat sampai bintang. */
(() => {
  const EMAS = '#e6b450', KREM = '#fbeccf', ANGGUR = '#6d1630';
  const bintang = (c, x, y, R, r = R * 0.45) => { c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r : R; c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fill(); };

  Kartu.register({
    id: 'pohon', name: 'Pohon Cahaya', opening: 'Lipatan terbuka, pohon kertas berpilin naik', tune: 'tannen', bg: '#3a0d1c',
    defaults: { to: 'Untuk Bapak dan Ibu', message: 'Semoga terang Natal menyinari setiap sudut rumah, dan kasih-Nya menuntun langkah kita sepanjang tahun.', from: 'Salam sayang, anak-anakmu' },

    cover(c, w, h) {
      const g = c.createRadialGradient(250, 300, 30, 250, 330, 470); g.addColorStop(0, '#a32a44'); g.addColorStop(0.55, '#741a34'); g.addColorStop(1, '#4d0f25'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? 'rgba(30,0,12,.16)' : 'rgba(255,190,150,.05)'; c.fillRect(i * 62.5, 0, 62.5, h); }   // petunjuk lipatan
      c.strokeStyle = EMAS; c.lineWidth = 3; c.strokeRect(17, 17, w - 34, h - 34);
      c.fillStyle = '#f3c665'; c.textAlign = 'center'; c.font = '66px "Yeseva One", Georgia, serif'; c.fillText('Kasih Natal', 250, 104);
      // cahaya bintang
      const s = c.createRadialGradient(250, 196, 4, 250, 196, 130); s.addColorStop(0, 'rgba(255,226,150,.75)'); s.addColorStop(1, 'rgba(255,200,110,0)'); c.fillStyle = s; c.fillRect(90, 60, 320, 280);
      c.fillStyle = '#3a0a1b'; c.beginPath(); c.ellipse(250, 640, 205, 26, 0, 0, 7); c.fill(); c.fillStyle = '#7a4a2c'; c.fillRect(230, 590, 40, 44);
      // tingkat pohon, dari bawah ke atas
      const N = 8, dasar = 604, puncak = 206;
      for (let i = 0; i < N; i++) {
        const yb = dasar - i * 46, yt = yb - 78, r = 172 * (1 - i / (N + 0.35)) + 8, rt = r * 0.3, gigi = 11;
        c.fillStyle = i % 2 ? '#1f7150' : '#17593f'; c.beginPath(); c.moveTo(250 - rt, Math.max(yt, puncak)); for (let j = 0; j <= gigi; j++) { const u = j / gigi, x = 250 - r + 2 * r * u, y = yb + Math.sin(u * Math.PI) * 16; c.lineTo(x, y); if (j < gigi) c.lineTo(x + r / gigi, y - 13); } c.lineTo(250 + rt, Math.max(yt, puncak)); c.fill();
        c.fillStyle = 'rgba(5,40,30,.32)'; c.beginPath(); c.moveTo(250 + rt * 0.4, Math.max(yt, puncak)); c.lineTo(250 + rt, Math.max(yt, puncak)); c.lineTo(250 + r, yb); c.lineTo(250 + r * 0.42, yb + 10); c.fill();
      }
      // pita cahaya: hanya sisi depan yang terlihat
      c.lineCap = 'round'; for (const [lw, col] of [[15, 'rgba(255,205,110,.28)'], [7, '#ffd873']]) { c.lineWidth = lw; c.strokeStyle = col; for (let i = 0; i < 6; i++) { const y = 578 - i * 62, r = 162 * (1 - (578 - y) / 392) + 4, r2 = Math.max(4, r - 24); c.beginPath(); c.moveTo(250 - r, y); c.quadraticCurveTo(250 + 8, y + 20, 250 + r2, y - 36); c.stroke(); } }
      [[176, 560, 13, '#f3c665'], [262, 572, 14, '#e2485a'], [336, 556, 12, KREM], [210, 498, 12, '#e2485a'], [300, 492, 13, '#f3c665'], [232, 436, 11, KREM], [296, 424, 10, '#e2485a'], [226, 372, 10, '#f3c665'], [271, 356, 9, KREM], [240, 308, 8, '#e2485a']].forEach(([x, y, r, col]) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.arc(x - r * 0.35, y - r * 0.35, r * 0.24, 0, 7); c.fill(); });
      c.fillStyle = '#ffd873'; bintang(c, 250, 190, 44); c.fillStyle = '#fff0bd'; c.beginPath(); c.moveTo(250, 146); c.lineTo(250, 190); c.lineTo(239, 174); c.fill();
      // kado di kaki pohon
      const kado = (x, y, a, b, w1, w2) => { c.fillStyle = w1; c.fillRect(x, y - b, a, b); c.fillStyle = 'rgba(40,0,20,.2)'; c.fillRect(x + a * 0.68, y - b, a * 0.32, b); c.fillStyle = w2; c.fillRect(x + a * 0.41, y - b, a * 0.18, b); c.fillRect(x - 4, y - b - 5, a + 8, 13); c.lineWidth = 6; c.strokeStyle = w2; for (const q of [-1, 1]) { c.beginPath(); c.ellipse(x + a / 2 + q * 11, y - b - 12, 11, 7, q * 0.5, 0, 7); c.stroke(); } };
      kado(66, 646, 78, 52, KREM, '#c5354c'); kado(146, 654, 52, 36, '#d98f3b', KREM); kado(352, 648, 84, 60, '#c5354c', '#f3c665'); kado(304, 655, 50, 34, KREM, '#1f7150');
      c.fillStyle = '#f3c665'; for (const [x, y, r] of [[78, 210, 5], [128, 290, 3.5], [62, 380, 4], [420, 230, 4], [382, 316, 3.5], [440, 400, 5], [104, 470, 3], [410, 500, 3.5]]) { c.beginPath(); c.moveTo(x, y - r * 2.4); c.quadraticCurveTo(x, y, x + r * 2.4, y); c.quadraticCurveTo(x, y, x, y + r * 2.4); c.quadraticCurveTo(x, y, x - r * 2.4, y); c.quadraticCurveTo(x, y, x, y - r * 2.4); c.fill(); }
    },

    build(k) {
      const T = k.THREE, { seg, E, clamp, lerp, portrait: tegak } = k, PI = Math.PI;
      k.sky('#2c0815', '#4a1024', '#3a0d1c');
      k.light({ key: '#ffe2ba', power: 2.1, from: [-4, 10, 9], sky: '#ffdcc4', ground: '#5a1a28', fill: 0.85, size: 9, env: 0.35 });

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

      // tata letak: lanskap berdampingan; potret pohon di atas peti, gulungan di depan peti
      const TX = tegak ? 0 : -2.75, TS = tegak ? 0.7 : 1, ALAS = tegak ? 3.95 : 0, GX = tegak ? 0 : 2.85, GW = tegak ? 4.45 : 5.1, GH = tegak ? 3.35 : 4.7, GY = tegak ? 3.72 : 5.95, GZ = tegak ? 1.85 : 0.6;

      /* ---------- ruangan ---------- */
      const RD = 12, dindingTex = k.canvasTex(1024, 1024, (c, w, h) => {
        c.fillStyle = '#7b1b37'; c.fillRect(0, 0, w, h);
        for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#821f3c' : '#741832'; c.fillRect(i * 128, 0, 128, h * 0.72); }
        c.fillStyle = 'rgba(236,178,96,.34)'; for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) { const x = i * 128 + 64, y = j * 128 + (i % 2) * 64 + 20; if (y > h * 0.68) continue; for (const [a, r] of [[0, 27], [PI / 2, 17], [PI, 27], [-PI / 2, 17]]) { c.save(); c.translate(x, y); c.rotate(a + PI / 2); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(10, r * 0.6, 0, r); c.quadraticCurveTo(-10, r * 0.6, 0, 0); c.fill(); c.restore(); } c.beginPath(); c.arc(x, y, 4, 0, 7); c.fill(); }
        const y0 = h * 0.72; c.fillStyle = '#54132a'; c.fillRect(0, y0, w, h - y0); c.fillStyle = '#c98f3f'; c.fillRect(0, y0, w, 7); c.fillStyle = '#6d1a35'; c.fillRect(0, y0 + 7, w, 20); c.fillStyle = '#3e0c1d'; c.fillRect(0, y0 + 27, w, 5);
        for (let i = 0; i < 4; i++) { const x = i * 256 + 26; c.fillStyle = '#3e0c1d'; c.fillRect(x, y0 + 56, 204, 178); c.fillStyle = '#7a2140'; c.fillRect(x + 5, y0 + 61, 199, 173); c.fillStyle = '#5b152d'; c.fillRect(x + 12, y0 + 68, 180, 154); }
        c.fillStyle = '#6d1a35'; c.fillRect(0, h - 34, w, 34); c.fillStyle = '#3e0c1d'; c.fillRect(0, h - 38, w, 4);
      }); dindingTex.wrapS = T.RepeatWrapping; dindingTex.repeat.set(7, 1);
      const dinding = new T.Mesh(new T.CylinderGeometry(RD, RD, 13, 56, 1, true), new T.MeshStandardMaterial({ map: dindingTex, side: T.BackSide, roughness: 0.92 })); dinding.position.y = 6.5; dinding.receiveShadow = true; k.scene.add(dinding);
      const lantaiTex = k.canvasTex(1024, 1024, (c, w, h) => { const r = k.rng(3), a = 128, b = 32; c.fillStyle = '#4c2620'; c.fillRect(0, 0, w, h); for (let j = -5; j < 40; j++) for (let i = -2; i < 10; i++) for (const s of [0, 1]) { const x = i * 256 / 1.414 * 1 + (s ? 90.5 : 0), y = j * 45.25; c.save(); c.translate(x + 45, y); c.rotate(s ? -PI / 4 : PI / 4); c.fillStyle = ['#5c2f25', '#663629', '#552a22', '#6e3c2c'][Math.floor(r() * 4)]; c.fillRect(-a / 2, -b / 2, a - 2, b - 2); c.restore(); } }); lantaiTex.wrapS = lantaiTex.wrapT = T.RepeatWrapping; lantaiTex.repeat.set(4, 4);
      const lantai = new T.Mesh(new T.CircleGeometry(RD, 56), new T.MeshStandardMaterial({ map: lantaiTex, roughness: 0.6 })); lantai.rotation.x = -PI / 2; lantai.receiveShadow = true; k.scene.add(lantai);
      const karpetTex = k.canvasTex(1024, 1024, (c, w) => {
        c.translate(w / 2, w / 2); const cincin = (r, col) => { c.fillStyle = col; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); }; cincin(510, '#e9cf9c'); cincin(492, '#1d5a45'); cincin(420, '#e2b25a'); cincin(410, '#efdcb4'); cincin(300, '#a42a43'); cincin(286, '#8c2039');
        for (let i = 0; i < 32; i++) { c.save(); c.rotate((i * PI) / 16); c.fillStyle = '#e9cf9c'; bintang(c, 0, -456, 17); c.fillStyle = i % 2 ? '#1d5a45' : '#a42a43'; c.beginPath(); c.moveTo(0, -398); c.lineTo(30, -355); c.lineTo(0, -312); c.lineTo(-30, -355); c.fill(); c.restore(); }
      });
      const karpet = new T.Mesh(new T.CircleGeometry(6.6, 64), new T.MeshStandardMaterial({ map: karpetTex, roughness: 0.95 })); karpet.rotation.x = -PI / 2; karpet.position.set(0, 0.015, 0.4); karpet.receiveShadow = true; k.scene.add(karpet);

      // jendela lengkung bermalam salju, persis di belakang pohon
      const arah = (az, y, jarak = RD - 0.12) => { const g = k.group(k.scene, [Math.sin(az) * jarak, y, -Math.cos(az) * jarak]); g.rotation.y = -az; return g; };
      const jendela = az => {
        const g = arah(az, 3.9, RD - 0.55), W = 2.35, H = 4.0;
        const malam = k.canvasTex(512, 720, (c, w, h) => {
          const q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#142a56'); q.addColorStop(0.7, '#3f6d9d'); q.addColorStop(1, '#8db6d0'); c.fillStyle = q; c.fillRect(0, 0, w, h); c.fillStyle = '#fff2cf'; c.beginPath(); c.arc(365, 170, 42, 0, 7); c.fill();
          const r = k.rng(5); c.fillStyle = '#dceaf6'; for (let i = 0; i < 60; i++) { c.globalAlpha = 0.3 + r() * 0.6; c.beginPath(); c.arc(r() * w, r() * h * 0.7, 1 + r() * 1.6, 0, 7); c.fill(); } c.globalAlpha = 1;
          c.fillStyle = '#c9dfec'; c.beginPath(); c.moveTo(0, h); c.lineTo(0, 560); c.quadraticCurveTo(170, 500, 330, 570); c.quadraticCurveTo(430, 610, w, 560); c.lineTo(w, h); c.fill(); for (const [x, y, s] of [[70, 590, 60], [140, 610, 44], [440, 620, 66], [380, 615, 40]]) { c.fillStyle = '#28566a'; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - s * (0.55 - i * 0.13), y - i * s * 0.5); c.lineTo(x, y - s - i * s * 0.5); c.lineTo(x + s * (0.55 - i * 0.13), y - i * s * 0.5); c.fill(); } }
          c.fillStyle = '#eef6fa'; c.beginPath(); c.moveTo(0, h); c.lineTo(0, 640); c.quadraticCurveTo(260, 590, w, 650); c.lineTo(w, h); c.fill();
        });
        const s = new T.Shape(); s.moveTo(-W, 0); s.lineTo(W, 0); s.lineTo(W, H); s.absarc(0, H, W, 0, PI, false); s.lineTo(-W, 0); const geo = new T.ShapeGeometry(s, 24), uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / (2 * W) + 0.5, uv.getY(i) / (H + W)); g.add(new T.Mesh(geo, new T.MeshBasicMaterial({ map: malam, toneMapped: false })));
        const kayu = k.group(g, [0, 0, 0.14]), w = '#f0dcb8'; const lengk = r => Array.from({ length: 25 }, (_, i) => { const a = (i * PI) / 24; return [Math.cos(a) * r, H + Math.sin(a) * r, 0]; });
        k.tube([[W, 0, 0], [W, H * 0.5, 0], ...lengk(W), [-W, H * 0.5, 0], [-W, 0, 0]], 0.17, w, kayu, 70); k.box(0.12, H + W, 0.1, w, kayu, [0, (H + W) / 2, 0]); for (const y of [H * 0.34, H * 0.68, H]) k.box(W * 2, 0.11, 0.1, w, kayu, [0, y, 0]); for (const a of [PI / 4, (3 * PI) / 4]) { const b = k.box(W, 0.09, 0.09, w, kayu, [Math.cos(a) * W / 2, H + Math.sin(a) * W / 2, 0]); b.rotation.z = a; }
        k.box(W * 2 + 0.9, 0.24, 0.7, w, kayu, [0, -0.08, 0.15]); k.box(W * 2 + 0.7, 0.1, 0.5, '#ffffff', kayu, [0, 0.08, 0.1]); lebur(kayu);
        const pj = k.snow(70, [W * 1.8, H + 1.2, 0.05], [0, H / 2 + 0.6, 0.06], { speed: 0.5, dot: 0.1, parent: g, seed: 11 }); return pj;
      };
      const azT = tegak ? 0 : -0.27; jendela(azT); if (!tegak) jendela(azT + 0.95);

      // untaian cemara dengan lampu di dinding atas
      const YU = tegak ? 12.45 : 11.6, titikLampu = [], untai = k.group(), daun = [];
      for (let q = -4; q < 4; q++) { const a0 = azT + q * 0.475 + 0.0, a1 = a0 + 0.475, pts = []; for (let i = 0; i <= 14; i++) { const u = i / 14, a = lerp(a0, a1, u), y = YU - Math.sin(u * PI) * 0.95; pts.push([Math.sin(a) * (RD - 0.35), y, -Math.cos(a) * (RD - 0.35)]); for (let d = 0; d < 5; d++) daun.push([pts[i], q * 40 + i * 7 + d]); if (i % 2) titikLampu.push([pts[i][0] * 0.975, y - 0.12, pts[i][2] * 0.975]); } const s = k.ball(0.26, k.gold(), untai, [Math.sin(a0) * (RD - 0.5), YU - 0.15, -Math.cos(a0) * (RD - 0.5)], 12); s.castShadow = false; for (const z of [-1, 1]) { const p = k.mesh(new T.TorusGeometry(0.3, 0.09, 8, 16), '#c5354c', untai, [Math.sin(a0 + z * 0.032) * (RD - 0.45), YU, -Math.cos(a0 + z * 0.032) * (RD - 0.45)], false); p.rotation.set(0, -a0, z * 0.5); p.scale.y = 0.7; } }
      lebur(untai);
      { const m = new T.InstancedMesh(new T.ConeGeometry(0.11, 0.7, 4, 1, true), k.mat('#256b4c'), daun.length), M = new T.Matrix4(), r = k.rng(8), e = new T.Euler(), Q = new T.Quaternion(); daun.forEach(([p], i) => { e.set(r() * 6.3, r() * 6.3, r() * 6.3); M.compose(new T.Vector3(p[0] + r() * 0.2 - 0.1, p[1] + r() * 0.24 - 0.12, p[2] + r() * 0.2 - 0.1), Q.setFromEuler(e), new T.Vector3(1, 1, 1)); m.setMatrixAt(i, M); }); m.frustumCulled = false; k.scene.add(m); }

      /* deretan bohlam: nyala bergantian */
      const lampu = (titik, r, parent, redup = '#8a4a1c') => {
        const m = new T.InstancedMesh(new T.SphereGeometry(r, 8, 6), new T.MeshBasicMaterial({ toneMapped: false }), titik.length), M = new T.Matrix4(), c = new T.Color(), a = new T.Color(redup), b = new T.Color('#ffeeb0');
        titik.forEach((p, i) => { m.setMatrixAt(i, M.makeTranslation(...p)); m.setColorAt(i, a); }); m.frustumCulled = false; parent.add(m);
        return (f, jumlah = titik.length) => { m.count = jumlah; m.visible = jumlah > 0; titik.forEach((_, i) => m.setColorAt(i, c.copy(a).lerp(b, clamp(f(i))))); m.instanceColor.needsUpdate = true; };
      };
      const lampuUntai = lampu(titikLampu, 0.1, k.scene);

      /* ---------- alas pohon ---------- */
      if (tegak) { // peti kayu besar
        const p = k.group(); const X = 2.55, Z = 1.5; k.box(X * 2, 3.5, Z * 2, '#7e4028', p, [0, 1.95, 0]); k.box(X * 2 + 0.16, 0.3, Z * 2 + 0.16, '#5e2c1e', p, [0, 0.15, 0]); k.box(X * 2 + 0.24, 0.2, Z * 2 + 0.24, '#93502f', p, [0, 3.82, 0]); k.box(X * 2 + 0.12, 0.08, Z * 2 + 0.12, k.gold(), p, [0, 3.68, 0]);
        for (const s of [-1, 1]) { k.box(2.1, 2.7, 0.06, '#6a3421', p, [s * 1.2, 1.95, Z]); k.box(1.75, 2.35, 0.1, '#8d4a2d', p, [s * 1.2, 1.95, Z]); k.star(0.42, k.gold(), p, [s * 1.2, 1.95, Z + 0.04]); }
        for (const s of [-1, 1]) for (const z of [-0.72, 0.72]) k.box(0.05, 2.7, 1.2, '#6a3421', p, [s * (X + 0.01), 1.95, z]); lebur(p);
      }
      const pohon = k.group(k.scene, [TX, ALAS, 0]); pohon.scale.setScalar(TS);
      const tatakan = k.group(pohon); k.cyl(1.55, 1.7, 0.2, '#8c2039', tatakan, [0, 0.1, 0], 48); k.cyl(1.4, 1.5, 0.12, KREM, tatakan, [0, 0.26, 0], 48); for (const [r, y] of [[1.6, 0.2], [1.43, 0.32]]) k.mesh(new T.TorusGeometry(r, 0.03, 8, 60), k.gold(), tatakan, [0, y, 0]).rotation.x = PI / 2; lebur(tatakan);
      const batang = k.cyl(0.2, 0.26, 1, '#6b3b26', pohon, [0, 0, 0], 14);

      /* ---------- pohon kirigami: satu pita spiral, dari cakram datar menjadi kerucut ---------- */
      const HT = 4.55, R0 = 1.9, PUTAR = 10, GIGI = 24, SEG = PUTAR * GIGI * 2, jari = s => R0 * (1 - s) + 0.1, pitch = R0 / PUTAR;
      const tajuk = k.group(pohon), geo = new T.BufferGeometry(), pos = new Float32Array((SEG + 1) * 3 * 3), warna = new Float32Array((SEG + 1) * 3 * 3), idx = [];
      const cW = [['#0d3f2e', '#1c6a49', '#d9c078'], ['#0f4733', '#237a54', '#d9c078']].map(a => a.map(x => new T.Color(x)));
      for (let i = 0; i <= SEG; i++) { for (let j = 0; j < 3; j++) { const c = cW[i % 2][j]; warna.set([c.r, c.g, c.b], (i * 3 + j) * 3); } if (i < SEG) for (let j = 0; j < 2; j++) { const a = i * 3 + j; idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3); } }
      geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(warna, 3)); geo.setAttribute('normal', new T.BufferAttribute(new Float32Array(pos.length).fill(0.577), 3)); geo.setIndex(idx);
      const kertas = k.mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, flatShading: true, roughness: 0.85 }), tajuk); kertas.frustumCulled = false;
      const naikDi = (t, s) => seg(t, 2.05 + (1 - s) * 0.75, 3.55 + (1 - s) * 0.75, E.io);                       // bagian tengah terangkat lebih dulu
      const pilin = t => {
        for (let i = 0; i <= SEG; i++) {
          const s = i / SEG, p = naikDi(t, s), g = i % 2, a = s * PUTAR * 2 * PI - (1 - p) * (1.2 + s * 5.5), ro = jari(s) - (g ? pitch * 0.38 : 0), lipat = g ? 0.035 * p : 0, ri = Math.max(0.01, jari(s) - pitch * (1 + 1.1 * p * (1 - s * 0.6))), d = (0.34 + 0.42 * (1 - s)) * p;
          const co = Math.cos(a), si = Math.sin(a), y = HT * s * p + 0.004 * Math.sin(i), rt = lerp(ri, ro, 0.86);
          pos.set([co * ri, y + d, si * ri, co * rt, y + d * 0.2 + lipat, si * rt, co * ro, y + lipat * 1.3, si * ro], i * 9);
        }
        geo.attributes.position.needsUpdate = true;
      };
      const inti = k.cone(1.5, HT - 0.1, '#0c3829', tajuk, [0, HT / 2 + 0.12, 0], 24); inti.castShadow = false;
      const pucuk = k.cone(0.12, 0.55, '#1c6a49', tajuk, [0, HT + 0.32, 0], 12);

      // pita cahaya melilit berlawanan arah dari bawah ke atas
      const LILIT = 5.2, titikPita = (u, lebih = 0.07) => { const h = lerp(0.08, HT * 0.97, u), a = 1.1 - u * LILIT * 2 * PI, r = jari(h / HT) + lebih; return new T.Vector3(Math.cos(a) * r, h + 0.06, Math.sin(a) * r); };
      const pitaGeo = new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 110 }, (_, i) => titikPita(i / 109))), 330, 0.036, 6), pita = new T.Mesh(pitaGeo, new T.MeshBasicMaterial({ color: '#ffd06a', toneMapped: false })); tajuk.add(pita);
      const nLampu = 74, lampuPita = lampu(Array.from({ length: nLampu }, (_, i) => titikPita((i + 0.5) / nLampu, 0.12).toArray()), 0.06, tajuk, '#c98a35');
      const kepala = k.halo('#ffd98a', 1.1, tajuk, [0, 0, 0], 0), lari = [0, 1].map(() => k.halo('#ffe2a0', 0.75, tajuk, [0, 0, 0], 0));

      // bola hias
      const rnd = k.rng(12), bola = [], colB = ['#d7304a', '#f0be55', '#fbe6c4', '#b01f3a', '#f0be55', '#7fc0a4'];
      for (let i = 0; i < 64; i++) { const u = (i + 0.4) / 64, h = Math.pow(u, 1.25) * HT * 0.93, a = i * 2.39996 + rnd() * 0.3; bola.push({ h, a, r: lerp(0.155, 0.075, u) * (0.85 + rnd() * 0.3), at: 4.55 + u * 0.85 }); }
      const bolaM = new T.InstancedMesh(new T.SphereGeometry(1, 11, 7), new T.MeshStandardMaterial({ roughness: 0.3, metalness: 0.15 }), 64), M4 = new T.Matrix4(), Q0 = new T.Quaternion(), V = new T.Vector3(), Sk = new T.Vector3(); bola.forEach((b, i) => bolaM.setColorAt(i, new T.Color(colB[i % 6]))); bolaM.castShadow = true; bolaM.frustumCulled = false; tajuk.add(bolaM);

      // bintang puncak
      const bintangG = k.group(pohon), nyalaMat = new T.MeshStandardMaterial({ color: '#ffc94d', emissive: '#ffab2e', emissiveIntensity: 0.6, roughness: 0.35 }); k.star(0.5, nyalaMat, bintangG); const b2 = k.star(0.3, k.mat('#fff0bc', { emissive: '#ffd777', emissiveIntensity: 0.7 }), bintangG); b2.scale.z = 1.9;
      const sinar1 = k.halo('#ffcf7a', 3.4, bintangG, [0, 0, -0.15], 0), sinar2 = k.halo('#ffe9b8', 1.6, bintangG, [0, 0, 0.3], 0);

      /* ---------- kado dan pemecah kacang ---------- */
      const lepas = [], muncul = (x, y, z, at, s, ry, buat) => { const g = k.group(k.scene, [x, y, z]); g.rotation.y = ry; const q = k.group(g); q.scale.setScalar(s); buat(q); lebur(g); lepas.push({ g, at }); return g; };
      const kado = (w, h, a, b) => g => { k.box(w, h, w, a, g, [0, h / 2, 0]); k.box(w * 1.06, h * 0.2, w * 1.06, a, g, [0, h * 0.9, 0]); k.box(w * 0.18, h * 1.01, w * 1.08, b, g, [0, h * 0.505, 0]); k.box(w * 1.08, h * 1.01, w * 0.18, b, g, [0, h * 0.505, 0]); for (const s of [-1, 1]) { const p = k.mesh(new T.TorusGeometry(0.14, 0.042, 8, 18), b, g, [s * 0.15, h * 1.02 + 0.1, 0]); p.rotation.z = s * 0.55; p.scale.set(1.2, 0.75, 1); } k.ball(0.06, b, g, [0, h * 1.02 + 0.06, 0], 10); };
      const tentara = jas => g => {
        const hitam = '#2a1a22', kulit = '#f3c9a0', em = k.gold(); k.cyl(0.5, 0.55, 0.14, '#5c2b1d', g, [0, 0.07, 0], 24);
        for (const s of [-1, 1]) { k.cyl(0.15, 0.17, 0.42, hitam, g, [s * 0.19, 0.35, 0], 14); k.box(0.26, 0.12, 0.4, hitam, g, [s * 0.19, 0.2, 0.08]); k.cyl(0.14, 0.14, 0.42, KREM, g, [s * 0.19, 0.76, 0], 14);
          const bahu = k.ball(0.17, em, g, [s * 0.48, 1.62, 0], 14); bahu.scale.y = 0.6; k.cyl(0.115, 0.12, 0.62, jas, g, [s * 0.52, 1.3, 0.02], 12); k.cyl(0.13, 0.13, 0.08, em, g, [s * 0.52, 1.03, 0.02], 12); k.ball(0.115, kulit, g, [s * 0.52, 0.93, 0.03], 12); }
        k.cyl(0.38, 0.42, 0.78, jas, g, [0, 1.3, 0], 22); k.cyl(0.425, 0.425, 0.11, hitam, g, [0, 1.06, 0], 22); k.box(0.17, 0.15, 0.05, em, g, [0, 1.06, 0.41]); for (let i = 0; i < 3; i++) { k.box(0.42 - i * 0.02, 0.03, 0.03, em, g, [0, 1.25 + i * 0.13, 0.4]); k.ball(0.035, em, g, [0, 1.25 + i * 0.13, 0.42], 8); }
        k.cyl(0.3, 0.3, 0.56, kulit, g, [0, 1.98, 0], 22); for (const s of [-1, 1]) { k.ball(0.045, '#2a1a22', g, [s * 0.115, 2.09, 0.28], 10); k.box(0.12, 0.03, 0.03, '#ffffff', g, [s * 0.115, 2.18, 0.29]); const ku = k.cone(0.06, 0.24, '#ffffff', g, [s * 0.12, 1.965, 0.31], 8); ku.rotation.z = s * 1.75; k.ball(0.06, '#e8826f', g, [s * 0.2, 1.99, 0.23], 8); }
        k.ball(0.055, '#e8a37c', g, [0, 2.03, 0.31], 10); k.box(0.2, 0.05, 0.04, '#ffffff', g, [0, 1.89, 0.29]); k.box(0.24, 0.1, 0.06, '#c4505a', g, [0, 1.82, 0.27]); k.cut([[-0.23, 1.8], [0.23, 1.8], [0.15, 1.56], [0, 1.48], [-0.15, 1.56]], 0.1, '#ffffff', g, [0, 0, 0.3], 0.02); k.cyl(0.315, 0.315, 0.38, '#ffffff', g, [0, 2.0, -0.05], 22).scale.z = 0.9;
        k.cyl(0.35, 0.31, 0.52, jas, g, [0, 2.5, 0], 22); k.cyl(0.33, 0.33, 0.07, em, g, [0, 2.27, 0], 22); k.cyl(0.37, 0.37, 0.06, em, g, [0, 2.76, 0], 22); k.star(0.13, em, g, [0, 2.52, 0.35]); k.ball(0.09, em, g, [0, 2.86, 0], 12); const pr = k.box(0.36, 0.035, 0.2, hitam, g, [0, 2.25, 0.32]); pr.rotation.x = 0.25;
      };
      let prajurit;
      if (tegak) {
        prajurit = [muncul(-1.88, ALAS, 0.55, 5.0, 0.62, 0.22, tentara('#c42a42')), muncul(1.88, ALAS, 0.55, 5.15, 0.62, -0.22, tentara('#1f7a58'))];
        muncul(-1.15, ALAS, 1.02, 5.2, 0.62, 0.3, kado(0.8, 0.6, KREM, '#c5354c')); muncul(1.15, ALAS, 1.0, 5.3, 0.62, -0.25, kado(0.85, 0.7, '#c5354c', k.gold())); muncul(-3.9, 0, 0.6, 5.0, 1.2, 0.3, kado(1, 0.8, '#1f7a58', KREM)); muncul(3.9, 0, 0.4, 5.1, 1.2, -0.4, kado(1, 0.9, KREM, '#c5354c'));
      } else {
        prajurit = [muncul(-4.85, 0, 0.75, 5.0, 0.92, 0.3, tentara('#c42a42')), muncul(-0.72, 0, 1.15, 5.15, 0.92, -0.1, tentara('#1f7a58'))];
        muncul(-4.05, 0, 1.65, 4.9, 1, 0.3, kado(0.85, 0.65, KREM, '#c5354c')); muncul(-3.1, 0, 2.05, 5.05, 1, -0.2, kado(0.7, 0.5, '#d98f3b', KREM)); muncul(-2.1, 0, 1.95, 5.2, 1, 0.25, kado(0.9, 0.72, '#c5354c', k.gold())); muncul(-1.45, 0, 2.35, 5.3, 0.8, -0.3, kado(0.65, 0.5, KREM, '#1f7a58'));
        muncul(1.9, 0, 0.75, 5.35, 0.9, 0.2, kado(0.8, 0.62, '#1f7a58', KREM)); muncul(2.95, 0, 0.85, 5.45, 0.9, -0.25, kado(0.95, 0.7, '#d98f3b', '#8c2039')); muncul(3.95, 0, 0.7, 5.55, 0.9, 0.35, kado(0.7, 0.6, KREM, '#c5354c'));
      }

      /* ---------- gulungan ucapan ---------- */
      const gul = k.group(k.scene, [GX, GY, GZ]), rangka = k.group(gul), ujung = (g, x, y, z) => { k.ball(0.15, k.gold(), g, [x, y, z], 14); k.cyl(0.13, 0.13, 0.07, k.gold(), g, [x - Math.sign(x) * 0.13, y, z], 14).rotation.z = PI / 2; };
      const bt = k.cyl(0.095, 0.095, GW + 0.44, '#7e4028', rangka, [0, 0.1, 0], 16); bt.rotation.z = PI / 2; for (const s of [-1, 1]) ujung(rangka, s * (GW / 2 + 0.3), 0.1, 0);
      if (!tegak) for (const s of [-1, 1]) { const x = s * (GW / 2 + 0.12); k.cyl(0.08, 0.1, GY + 0.35, '#7e4028', rangka, [x, -GY / 2 + 0.17, -0.2], 14); k.box(0.3, 0.12, 1.3, '#5e2c1e', rangka, [x, -GY + 0.06, -0.2]); k.ball(0.13, k.gold(), rangka, [x, 0.42, -0.2], 14); k.cyl(0.05, 0.05, 0.25, k.gold(), rangka, [x, 0.1, -0.1], 8).rotation.x = PI / 2; }
      else for (const s of [-1, 1]) k.box(0.12, 0.2, 0.26, k.gold(), rangka, [s * 1.7, 0.1, -0.13]);
      const pal = k.group(rangka, [0, 0.14, 0.1]); for (let i = 0; i < 26; i++) { const u = (i / 25) * 2 - 1, c = k.cone(0.07, 0.5, i % 3 ? '#1f7150' : '#2f8a62', pal, [u * GW * 0.42, 0.02 - (1 - u * u) * 0.1 + (i % 2) * 0.05, (i % 3) * 0.04], 5); c.rotation.z = (i % 2 ? 1.25 : 1.9) * (u > 0 ? 1 : -1); } for (const s of [-1, 1]) { const p = k.mesh(new T.TorusGeometry(0.17, 0.055, 8, 18), '#c5354c', pal, [s * 0.19, 0.03, 0.14]); p.rotation.z = s * 0.45; p.scale.set(1.25, 0.75, 1); } k.ball(0.085, k.gold(), pal, [0, 0, 0.19], 12); for (const u of [-0.72, -0.4, 0.4, 0.72]) k.ball(0.075, '#d7304a', pal, [u * GW * 0.42, 0, 0.15], 10);
      lebur(rangka);
      const pesan = k.message(GW, GH, { bg: '#fdf0d3', ink: '#4a1a24', accent: '#96213a', pad: 0.135, radius: 0.0, decor: (c, w, h) => {
        const q = c.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(190,130,60,.22)'); q.addColorStop(0.09, 'rgba(190,130,60,0)'); q.addColorStop(0.91, 'rgba(190,130,60,0)'); q.addColorStop(1, 'rgba(190,130,60,.22)'); c.fillStyle = q; c.fillRect(0, 0, w, h);
        c.strokeStyle = '#8c2039'; c.lineWidth = 12; c.strokeRect(24, 24, w - 48, h - 48); c.strokeStyle = '#cf9a3e'; c.lineWidth = 4; c.strokeRect(42, 42, w - 84, h - 84);
        for (const [x, y, a] of [[42, 42, 0], [w - 42, 42, PI / 2], [w - 42, h - 42, PI], [42, h - 42, -PI / 2]]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = '#fdf0d3'; c.fillRect(-26, -26, 62, 62); c.fillStyle = '#1f7150'; for (const b of [0.08, 0.78, 1.48]) { c.save(); c.rotate(b); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(34, -22, 72, 0); c.quadraticCurveTo(34, 22, 0, 0); c.fill(); c.restore(); } c.fillStyle = '#c5354c'; for (const [m, n] of [[0, 0], [20, 3], [3, 20]]) { c.beginPath(); c.arc(m, n, 10, 0, 7); c.fill(); } c.restore(); }
      } }, gul, [0, 0, 0.1]);
      const kainBelakang = k.mesh(new T.PlaneGeometry(GW, 1), k.mat('#e3c792', { side: T.DoubleSide }), gul, [0, 0, 0.085]);
      const rol = k.group(gul), rolKertas = k.mesh(new T.CylinderGeometry(1, 1, GW, 24), '#f0d9a8', rol); rolKertas.rotation.z = PI / 2; const as = k.group(rol); const b0 = k.cyl(0.075, 0.075, GW + 0.4, '#7e4028', as, [0, 0, 0], 14); b0.rotation.z = PI / 2; for (const s of [-1, 1]) ujung(as, s * (GW / 2 + 0.28), 0, 0); lebur(as);
      const pp = pesan.geometry.attributes.position, pu = pesan.geometry.attributes.uv;
      const buka = p => { const h = Math.max(0.001, GH * p); pp.setY(0, 0); pp.setY(1, 0); pp.setY(2, -h); pp.setY(3, -h); pu.setY(2, 1 - p); pu.setY(3, 1 - p); pp.needsUpdate = pu.needsUpdate = true; kainBelakang.scale.y = h; kainBelakang.position.y = -h / 2; const r = lerp(0.3, 0.1, p); rolKertas.scale.set(r, 1, r); rol.position.set(0, -h - r * 0.55, 0.1); };

      /* ---------- sampul akordeon ---------- */
      const NP = 8, WP = 5 / NP, CZ = tegak ? 2.4 : 2.4, CY = tegak ? 4.15 : 3.85, lipatan = k.group(k.scene), panel = Array.from({ length: NP }, (_, i) => { const g = k.cover(WP + 0.004, 7, lipatan, [0, 0, 0], [i / NP, 0, (i + 1) / NP, 1], '#e9cf9c'); return { g, m: g.children[0].material }; });

      const hangat = k.bulb('#ffbf70', 0, 9, k.scene, [TX + 0.6, ALAS + 2.0 * TS, 3.0]), hangat2 = k.bulb('#ffb765', 0, 14, k.scene, [0, 8.5, -6.5]);
      const debu = k.snow(70, [13, 9, 7], [0, 4.4, 0.5], { speed: 0.12, dot: 0.055, color: '#ffdc9a', seed: 3 });
      const PB = 0.82, puncakY = PB + HT + 0.88;
      let terakhir = -1;

      const lihat = [0, CY, CZ], awal = [{ t: 0, look: lihat, dir: [0, 0.02, 1], fit: [5.5, 7.6] }, { t: 0.9, look: lihat, dir: [0, 0.02, 1], fit: [5.5, 7.6] }];
      return {
        duration: 7, sway: 0.06,
        shots: tegak
          ? [...awal, { t: 2.3, look: [0, ALAS + 0.6, 0], dir: [0.3, 0.62, 1], fit: [5.0, 6] }, { t: 4.2, look: [0, ALAS + 1.9, 0], dir: [-0.35, 0.2, 1], fit: [4.6, 6] }, { t: 6.6, look: [0, 4.25, 0], dir: [0, 0.06, 1], fit: [6, 9.4] }]
          : [...awal, { t: 2.3, look: [TX * 0.8, 1.2, 0], dir: [0.25, 0.75, 1], fit: [6.4, 5.6] }, { t: 4.2, look: [TX * 0.8, 2.9, 0], dir: [-0.3, 0.2, 1], fit: [7, 6.9] }, { t: 6.6, look: [0.1, 3.55, 0], dir: [0, 0.08, 1], fit: [12.6, 8] }],
        update(t) {
          // 1. akordeon: menyempit, bergeser, lalu berdiri sebagai sekat
          const lp = seg(t, 0.7, 1.65, E.io), gs = seg(t, 1.25, 2.35, E.io), mundur = seg(t, 1.7, 2.7, E.io), th = lp * 1.2 - 0.3 * seg(t, 2.2, 3.1, E.io) + Math.sin(t * 0.8) * 0.02 * seg(t, 3, 4), w = WP * Math.cos(th);
          panel.forEach(({ g, m }, i) => { const s = i % 2 ? 1 : -1; g.position.set((i - (NP - 1) / 2) * w, 0, 0); g.rotation.y = s * th; m.color.setScalar(1 - Math.sin(th) * (s > 0 ? 0.08 : 0.42)); });
          lipatan.position.set(lerp(0, tegak ? -7.2 : -9.2, gs), lerp(CY, 3.52, mundur), lerp(CZ, -3, mundur)); lipatan.rotation.y = 0.45 * mundur;
          // 2. cakram berpilin naik
          const pt = naikDi(t, 0), pa = naikDi(t, 1), kunci = clamp(t, 2.0, 4.4); if (kunci !== terakhir) { pilin(kunci); terakhir = kunci; }
          const dasarY = lerp(0.35, PB, pt), goyang = Math.sin(t * 0.55) * 0.05 * seg(t, 6, 8); tajuk.position.y = dasarY; tajuk.rotation.y = goyang; batang.scale.y = Math.max(0.01, dasarY - 0.2); batang.position.y = 0.3 + (dasarY - 0.2) / 2 - 0.05;
          const pi = Math.min(pt, pa); inti.scale.set(Math.max(0.01, pi), Math.max(0.01, pi), Math.max(0.01, pi)); inti.position.y = 0.12 + (HT / 2) * pi; inti.visible = pi > 0.02; pucuk.visible = pa > 0.6; pucuk.scale.setScalar(Math.max(0.01, seg(t, 3.3, 3.9, E.back)));
          // 3. pita cahaya
          const pc = seg(t, 3.75, 5.2, E.sine), jml = pitaGeo.index.count; pita.visible = pc > 0; pitaGeo.setDrawRange(0, Math.floor((330 * pc)) * 36); pita.material.color.set('#ffd06a').multiplyScalar(0.92 + 0.08 * Math.sin(t * 2.4)); if (jml) kepala.position.copy(titikPita(pc)); kepala.material.opacity = 0.6 * Math.sin(PI * clamp(pc * 1.02)) ** 0.4 * (pc < 1 ? 1 : 0);
          lampuPita(i => { const u = (i + 0.5) / nLampu; return 0.45 + 0.55 * Math.sin(t * 3.2 - i * 0.7) + (pc < 1 && pc - u < 0.08 ? 0.6 : 0); }, Math.floor(nLampu * pc)); const ada = seg(t, 3.7, 3.9); lari.forEach((h, i) => { const u = (t * 0.16 + i * 0.5) % 1; h.position.copy(titikPita(u)); h.material.opacity = 0.5 * Math.sin(PI * u) * seg(t, 6, 7) * ada; });
          // 4. bola hias
          bola.forEach((b, i) => { const s = Math.max(0.0001, seg(t, b.at, b.at + 0.55, E.back)), r = jari(b.h / HT) + 0.05, a = b.a; V.set(Math.cos(a) * r, b.h - 0.02 - (1 - s) * -0.25, Math.sin(a) * r); Sk.setScalar(b.r * s); bolaM.setMatrixAt(i, M4.compose(V, Q0, Sk)); }); bolaM.instanceMatrix.needsUpdate = true; bolaM.visible = t > 4.5;
          // 5. bintang mendarat
          const bt2 = seg(t, 5.1, 5.95, E.bounce); bintangG.visible = t > 5.1; bintangG.position.y = puncakY + (1 - bt2) * 4; bintangG.rotation.y = (1 - bt2) * 7 + Math.sin(t * 0.9) * 0.35; const kilat = Math.exp(-Math.max(0, t - 5.5) * 1.6) * seg(t, 5.35, 5.5); sinar1.material.opacity = bt2 * 0.42 + kilat * 0.4 + 0.05 * Math.sin(t * 2.2) * bt2; sinar1.scale.setScalar(3.4 + kilat * 3.5); sinar2.material.opacity = 0.3 * bt2; nyalaMat.emissiveIntensity = 0.55 + kilat * 0.8 + 0.12 * Math.sin(t * 2.2);
          // 6. kado, prajurit, gulungan
          for (const { g, at } of lepas) { const s = seg(t, at, at + 0.85, E.spring); g.visible = s > 0; g.scale.set(Math.max(0.001, 2 - s) * (s > 0.5 ? 1 : s * 2) || 0.001, Math.max(0.001, s), Math.max(0.001, 2 - s) * (s > 0.5 ? 1 : s * 2) || 0.001); }
          prajurit.forEach((g, i) => { g.rotation.z = Math.sin(t * 3 + i * PI) * 0.045 * seg(t, 6, 7); });
          const mg = seg(t, 4.3, 5.0, E.back); gul.visible = t > 4.3; rangka.scale.setScalar(1); if (tegak) gul.scale.setScalar(Math.max(0.001, mg)); else gul.position.y = GY - (1 - seg(t, 4.3, 5.1, E.back)) * 7; buka(seg(t, 5.0, 6.3, E.io) * (1 - 0.004 * (1 + Math.sin(t * 1.3))));
          rol.rotation.x = 0; hangat.intensity = 5 * pc; hangat2.intensity = 7; lampuUntai(i => 0.5 + 0.5 * Math.sin(t * 2.2 + i * 2.1)); debu.material.opacity = 0.75 * seg(t, 3, 5);
        }
      };
    }
  });
})();
