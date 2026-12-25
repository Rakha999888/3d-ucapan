/* Danau Es: sampul terbagi menjadi bilah prisma segitiga yang berputar dan bergeser, membuka danau beku di pagi yang merah muda. */
(function () {
  'use strict';
  /* alat bantu kartu ini: bahan, penggabung mesh diam, sebaran, kubah latar */
  const alat = k => {
    const T = k.THREE, O = new T.Object3D(), up = new T.Vector3(0, 1, 0), samaBahan = new Map();
    const kain = c => k.phys(c, { roughness: 0.9, sheen: 0.5, sheenRoughness: 0.45, sheenColor: '#ffe9d0' });
    const cat = c => k.phys(c, { roughness: 0.4, clearcoat: 0.8, clearcoatRoughness: 0.22 });
    /* gabungkan mesh diam: yang bahannya sejenis disatukan, warnanya pindah ke titik sudut */
    const rapat = g => {
      g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), isi = new Map(), lama = [];
      (function jalan(o) {
        for (const c of o.children) {
          if (c.userData.hidup) continue;
          if (c.isMesh && !c.isInstancedMesh) { const m = c.material, polos = m.isMeshStandardMaterial && !m.map && !m.transparent && m.emissiveIntensity * (m.emissive.r + m.emissive.g + m.emissive.b) === 0; const kunci = (polos ? [m.type, m.roughness, m.metalness, m.clearcoat, m.sheen, m.side, m.bumpMap && m.bumpMap.uuid].join() : m.uuid) + c.castShadow; if (!isi.has(kunci)) isi.set(kunci, { polos, kunci, l: [] }); isi.get(kunci).l.push(c); lama.push(c); }
          jalan(c);
        }
      })(g);
      for (const { polos, kunci, l } of isi.values()) {
        const P = [], N = [], U = [], C = [], M = new T.Matrix4();
        for (const m of l) {
          const q = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(); M.multiplyMatrices(inv, m.matrixWorld); q.applyMatrix4(M); const balik = M.determinant() < 0, n = q.attributes.position.count, col = m.material.color;
          for (let i = 0; i < n; i++) { const j = balik ? i - (i % 3) + (2 - (i % 3)) : i, a = q.attributes; P.push(a.position.getX(j), a.position.getY(j), a.position.getZ(j)); N.push(a.normal.getX(j), a.normal.getY(j), a.normal.getZ(j)); U.push(a.uv.getX(j), a.uv.getY(j)); if (polos) C.push(col.r, col.g, col.b); }
          q.dispose();
        }
        const geo = new T.BufferGeometry(); [['position', P, 3], ['normal', N, 3], ['uv', U, 2]].forEach(([a, b, c]) => geo.setAttribute(a, new T.Float32BufferAttribute(b, c)));
        let bahan = l[0].material;
        if (polos) { geo.setAttribute('color', new T.Float32BufferAttribute(C, 3)); if (!samaBahan.has(kunci)) { const b = bahan.clone(); b.vertexColors = true; b.color.set('#fff'); samaBahan.set(kunci, b); } bahan = samaBahan.get(kunci); }
        const m = new T.Mesh(geo, bahan); m.castShadow = l[0].castShadow; m.receiveShadow = true; g.add(m);
      }
      lama.forEach(m => { while (m.children.length) m.parent.attach(m.children[0]); m.parent.remove(m); m.geometry.dispose(); }); return g;
    };
    /* sebar(geo, bahan, [{p:[x,y,z], arah:Vector3, r:[x,y,z], s:angka|[x,y,z], c:'#warna'}]) */
    const sebar = (geo, bahan, daftar, parent, bayang = true) => {
      const m = new T.InstancedMesh(geo, typeof bahan === 'string' ? k.mat(bahan) : bahan, daftar.length), w = new T.Color();
      daftar.forEach((d, i) => { O.position.set(...d.p); if (d.arah) O.quaternion.setFromUnitVectors(up, d.arah); else O.rotation.set(...(d.r || [0, 0, 0])); if (Array.isArray(d.s)) O.scale.set(...d.s); else O.scale.setScalar(d.s ?? 1); O.updateMatrix(); m.setMatrixAt(i, O.matrix); if (d.c) m.setColorAt(i, w.set(d.c)); });
      m.castShadow = m.receiveShadow = bayang; parent.add(m); return m;
    };
    const kubah = (w, h, gambar, jari = 45) => { const m = new T.Mesh(new T.SphereGeometry(jari, 32, 16), new T.MeshBasicMaterial({ map: k.canvasTex(w, h, gambar), side: T.BackSide, toneMapped: false, fog: false, depthWrite: false })); m.renderOrder = -10; k.scene.add(m); return m; };
    /* lingkungan pantul yang dilukis sendiri supaya kilaunya kaya */
    const pantul = gambar => { const x = k.canvasTex(1024, 512, gambar); x.mapping = T.EquirectangularReflectionMapping; const m = new T.Mesh(new T.PlaneGeometry(0.01, 0.01), new T.MeshBasicMaterial({ map: x })); m.visible = false; k.scene.add(m); k.scene.environment = x; return x; };
    const lembut = (c, x, y, r, warna, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r), s = new T.Color(warna).getStyle().slice(4, -1); g.addColorStop(0, `rgba(${s},${a})`); g.addColorStop(0.5, `rgba(${s},${a * 0.4})`); g.addColorStop(1, `rgba(${s},0)`); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
    /* pohon cemara bertumpuk dengan salju tebal di tiap tingkat */
    const cemara = (parent, pos, t, r, { tingkat = 6, ruas = 26, hijau = ['#2c6b56', '#24584a'], salju = 0.72, putih = '#f5f8ff' } = {}) => {
      const g = k.group(parent, pos), rok = (jari, tinggi, batas, naik, n, geser) => {
        const P = [], I = [], cincin = ruas < 16 ? 4 : 6; for (let j = 0; j <= cincin; j++) { const s = Math.min(1, (j / (cincin - 1)) || 0) * batas, bawah = j === cincin; for (let i = 0; i <= ruas; i++) { const a = (i / ruas) * Math.PI * 2, u = 0.5 + 0.5 * Math.cos(a * n + geser), g2 = 1 - 0.2 * s * s * (1 - u), rr = jari * s * g2 * (bawah ? 0.72 : 1); P.push(Math.cos(a) * rr, tinggi * (1 - s ** 0.8) - 0.16 * jari * s ** 4 * u + naik * (1 - 0.7 * (s / batas) ** 3) + (bawah ? (naik ? -0.03 * jari : 0.12 * tinggi) : 0), Math.sin(a) * rr); } }
        for (let j = 0; j < cincin; j++) for (let i = 0; i < ruas; i++) { const a = j * (ruas + 1) + i, b = a + ruas + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
        const q = new T.BufferGeometry(); q.setAttribute('position', new T.Float32BufferAttribute(P, 3)); q.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((P.length / 3) * 2), 2)); q.setIndex(I); q.computeVertexNormals(); return q;
      };
      k.cyl(r * 0.11, r * 0.15, t * 0.2, '#6b4632', g, [0, t * 0.08, 0], 10);
      for (let i = 0; i < tingkat; i++) { const p = i / tingkat, jari = r * (1 - p) ** 0.85 + 0.06 * r, tg = (t / tingkat) * 1.55, y = t * 0.13 + p * t * 0.87 - tg * 0.12, n = Math.max(5, 9 - i); k.mesh(rok(jari, tg, 1, 0, n, i * 1.7), kain(hijau[i % hijau.length]), g, [0, y, 0]); if (salju) k.mesh(rok(jari * 1.02, tg * 1.0, salju, 0.05 * r + 0.012, n, i * 1.7), k.mat(putih, { roughness: 0.75 }), g, [0, y + 0.004, 0]); }
      return g;
    };
    return { T, kain, cat, rapat, sebar, kubah, pantul, lembut, cemara };
  };

  const PI = Math.PI, LX = 7.2, LZ = 3.7, tepi = a => 1 + 0.06 * Math.sin(3 * a + 1) + 0.04 * Math.sin(5 * a + 2);

  const rakit = k => {
    const A = alat(k), { T, kain, cat, rapat, sebar, lembut, cemara } = A, r = k.rng(20), potret = k.portrait && !k.poster, logam = k.mat('#c9d3de', { metalness: 1, roughness: 0.25 }), gold = k.mat('#dba443', { metalness: 1, roughness: 0.28 }), salju = k.mat('#fff4ee', { roughness: 0.85 });
    k.light({ key: '#ffc48a', power: 3.7, from: [-9, 6.2, 3.2], sky: '#e6cdf0', ground: '#7f97cc', fill: 0.62, size: 11, env: 0.3, map: 2048 });
    k.scene.background = new T.Color('#f0b9b4'); k.scene.fog = new T.Fog('#eeb4bd', 17, 60);
    /* langit pagi; separuh bawah adalah pantulannya */
    A.kubah(2048, 2048, (c, w, h) => {
      const m = h / 2, g = c.createLinearGradient(0, 0, 0, m); g.addColorStop(0, '#5a84bd'); g.addColorStop(0.45, '#9aa6d6'); g.addColorStop(0.66, '#e59dbb'); g.addColorStop(0.84, '#ffae93'); g.addColorStop(1, '#ffd48a'); c.fillStyle = g; c.fillRect(0, 0, w, m);
      const sx = w * 0.79, sy = m - 118; lembut(c, sx, sy, 420, '#ffd992', 0.6); lembut(c, sx, sy, 130, '#fff0c4', 0.8); c.fillStyle = '#fffaeb'; c.beginPath(); c.ellipse(sx, sy, 13, 26, 0, 0, 7); c.fill();
      for (let i = 0; i < 70; i++) { c.save(); c.translate(r() * w, m * (0.45 + r() * 0.42)); c.scale(4.5, 0.6); lembut(c, 0, 0, 24 + r() * 44, i % 2 ? '#ffd9c4' : '#d98fae', 0.5); c.restore(); }
      for (const [d, t, gelap, terang, n] of [[60, 130, '#b98ab8', '#f8c6c4', 11], [26, 84, '#8f78b0', '#eeb3c2', 17]]) { const u = w / n; for (let i = -1; i <= n; i++) { const X = (i + 0.5) * u + Math.sin(i * 5.1) * u * 0.2, H = t * (0.65 + 0.35 * Math.sin(i * 2.3 + n)), B = u * 0.95, Y = m - d + 60; c.fillStyle = gelap; c.beginPath(); c.moveTo(X - B, Y); c.lineTo(X, Y - H - 40); c.lineTo(X + B, Y); c.fill(); c.fillStyle = terang; c.beginPath(); c.moveTo(X - B, Y); c.lineTo(X, Y - H - 40); c.lineTo(X + B * 0.06, Y - H * 0.55); c.lineTo(X - B * 0.1, Y - H * 0.4); c.lineTo(X + B * 0.02, Y - H * 0.2); c.lineTo(X - B * 0.25, Y); c.fill(); } }
      c.fillStyle = '#6f6a9f'; for (let i = 0; i < 260; i++) { const x = r() * w, t = 14 + r() * 26; c.beginPath(); c.moveTo(x - t * 0.32, m); c.lineTo(x, m - t); c.lineTo(x + t * 0.32, m); c.fill(); } const kb = c.createLinearGradient(0, m - 60, 0, m); kb.addColorStop(0, 'rgba(255,214,190,0)'); kb.addColorStop(1, 'rgba(255,214,190,.85)'); c.fillStyle = kb; c.fillRect(0, m - 60, w, 60);
      c.save(); c.translate(0, h); c.scale(1, -1); c.drawImage(c.canvas, 0, 0, w, m, 0, 0, w, m); c.restore();
    });
    A.pantul((c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8fb0dc'); g.addColorStop(0.4, '#eebcc8'); g.addColorStop(0.5, '#ffdca8'); g.addColorStop(0.55, '#e6cfdc'); g.addColorStop(1, '#a9b8d8'); c.fillStyle = g; c.fillRect(0, 0, w, h); lembut(c, w * 0.93, h * 0.36, 130, '#ffffff', 1); lembut(c, w * 0.6, h * 0.25, 90, '#ffffff', 1); });

    /* bahan rajut: warna + tonjolan tusukan V */
    const tusuk = k.canvasTex(256, 256, (c, w) => { c.fillStyle = '#333'; c.fillRect(0, 0, w, w); c.lineCap = 'round'; for (let y = -1; y < 9; y++) for (let x = 0; x < 8; x++) { const X = x * 32 + 16, Y = y * 32; for (const s of [-1, 1]) { const g = c.createLinearGradient(X, 0, X + s * 16, 0); g.addColorStop(0, '#999'); g.addColorStop(0.5, '#fff'); g.addColorStop(1, '#777'); c.strokeStyle = g; c.lineWidth = 11; c.beginPath(); c.moveTo(X + s * 11, Y + 4); c.lineTo(X + s * 3, Y + 30); c.stroke(); } } }); tusuk.colorSpace = T.NoColorSpace; tusuk.wrapS = tusuk.wrapT = T.RepeatWrapping; tusuk.repeat.set(5, 3);
    const rajutan = new Map(), rajut = c => { if (!rajutan.has(c)) rajutan.set(c, new T.MeshPhysicalMaterial({ color: c, roughness: 0.92, sheen: 0.6, sheenRoughness: 0.4, sheenColor: '#ffe6dc', bumpMap: tusuk, bumpScale: 3 })); return rajutan.get(c); };
    const rb = (w, h, d, q, m, parent, pos) => { q = Math.min(q, w / 3, h / 3, d / 3); const x = w / 2 - q, y = h / 2 - q, g = new T.ExtrudeGeometry(new T.Shape([[-x, -y], [x, -y], [x, y], [-x, y]].map(p => new T.Vector2(...p))), { depth: d - 2 * q, bevelEnabled: true, bevelSize: q, bevelThickness: q, bevelSegments: 1 }); g.translate(0, 0, -(d - 2 * q) / 2); return k.mesh(g, m, parent, pos); };

    /* ---- tepian salju mengelilingi es ---- */
    const nyata = k.group(), cermin = k.group(); cermin.scale.y = -1; const kembar = [];
    const tinggi = (x, z) => { const a = Math.atan2(z / LZ, x / LX), d = Math.hypot(x / LX, z / LZ) / tepi(a) - 1, q = k.clamp(d * 5), s = q * q * (3 - 2 * q); return 0.24 * s + 0.12 * s * Math.sin(x * 0.9 + 1) * Math.cos(z * 0.8) + 0.9 * k.clamp((-z - 5) / 8) * s + 0.55 * k.clamp((Math.abs(x) - 8) / 6) * s; };
    { const P = [], I = [], U = [], nA = 110, d = [0, 0.02, 0.05, 0.1, 0.16, 0.24, 0.36, 0.55, 0.85, 1.4, 2.4, 6]; d.forEach((q, j) => { for (let i = 0; i <= nA; i++) { const a = (i / nA) * 2 * PI, e = tepi(a) * (1 + q), x = Math.cos(a) * LX * e, z = Math.sin(a) * LZ * e * (1 + q * 0.15); P.push(x, j ? tinggi(x, z) + 0.012 : -0.05, z); U.push(x / 6, z / 6); if (j < d.length - 1 && i < nA) { const m = j * (nA + 1) + i; I.push(m, m + 1, m + nA + 1, m + nA + 1, m + 1, m + nA + 2); } } });
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); const kilap = k.canvasTex(512, 512, (c, w) => { c.fillStyle = '#f9e6e6'; c.fillRect(0, 0, w, w); for (let i = 0; i < 90; i++) lembut(c, 60 + r() * 390, 60 + r() * 390, 20 + r() * 40, i % 2 ? '#ffffff' : '#dccbe0', 0.5); for (let i = 0; i < 900; i++) { c.fillStyle = 'rgba(255,255,255,.9)'; c.fillRect(r() * w, r() * w, 1.5, 1.5); } }); kilap.wrapS = kilap.wrapT = T.RepeatWrapping; k.mesh(g, new T.MeshStandardMaterial({ map: kilap, roughness: 0.9 }), nyata).castShadow = false; }

    /* ---- es seperti cermin ---- */
    const jalur = (s, ax = 1) => [ax * 3.35 * Math.sin(s), -0.7 + 1.1 * Math.sin(2 * s)], AX = potret ? 0.6 : 1;
    const esT = k.canvasTex(2048, 1310, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#e8b8cc'); g.addColorStop(0.4, '#a9c0ea'); g.addColorStop(1, '#6fa9dc'); c.fillStyle = g; c.fillRect(0, 0, w, h); const u = w / (LX * 2.24); c.translate(w / 2, h / 2); c.lineCap = 'round';
      for (let i = 0; i < 24; i++) { c.strokeStyle = `rgba(255,255,255,${0.15 + r() * 0.25})`; c.lineWidth = 1 + r() * 2; let x = (r() - 0.5) * w, y = (r() - 0.5) * h, a = r() * 7; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 7; j++) { a += (r() - 0.5) * 0.9; x += Math.cos(a) * 40; y += Math.sin(a) * 26; c.lineTo(x, y); } c.stroke(); } // retak halus
      for (let j = 0; j < 9; j++) { c.strokeStyle = `rgba(255,255,255,${j < 4 ? 0.85 : 0.4})`; c.lineWidth = j < 4 ? 3.2 : 1.6; const o = (j % 4 - 1.5) * 0.17 + (j > 3 ? (r() - 0.5) * 0.8 : 0); c.beginPath(); for (let i = 0; i <= 200; i++) { const s = (i / 200) * 2 * PI, [x, z] = jalur(s, AX), [x2, z2] = jalur(s + 0.01, AX), l = Math.hypot(x2 - x, z2 - z), X = (x + (-(z2 - z) / l) * o) * u, Y = (z + ((x2 - x) / l) * o) * u; i ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke(); }
      for (let i = 0; i < 26; i++) { c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 1.4; c.beginPath(); c.arc((r() - 0.5) * w * 0.8, (r() - 0.5) * h * 0.8, 40 + r() * 170, r() * 6, r() * 2 + 6); c.stroke(); }
    });
    { const g = new T.CircleGeometry(1, 90), p = g.attributes.position, uv = g.attributes.uv; for (let i = 1; i < p.count; i++) { const a = Math.atan2(-p.getY(i), p.getX(i)), e = tepi(a) * 1.03; p.setXYZ(i, Math.cos(a) * LX * e, -Math.sin(a) * LZ * e, 0); } for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (LX * 2.24) + 0.5, p.getY(i) / (LX * 2.24) * (2048 / 1310) + 0.5); g.computeVertexNormals();
      const m = k.mesh(g, new T.MeshPhysicalMaterial({ map: esT, transparent: true, opacity: 0.7, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 }), k.scene, [0, 0.004, 0]); m.rotation.x = -PI / 2; m.castShadow = false; }

    /* ---- pepohonan bersalju ---- */
    const TX = potret ? 3.35 : 3.7, hutan = k.group(nyata), H2 = { hijau: ['#1f6660', '#19564f'], putih: '#fff3ee' };
    for (const s of [-1, 1]) cemara(hutan, [s * (k.poster ? 3.5 : TX), 0.1, -4.7], k.poster ? 5.2 : potret ? 8.4 : 7.4, k.poster ? 1.45 : 1.6, { tingkat: k.poster ? 7 : 6, ruas: k.poster ? 22 : 15, salju: 0.56, ...H2 });
    const jauh = k.group(), hj = { hijau: ['#2f726f', '#286562'], putih: '#fbe6ea' }; // yang jauh tidak perlu dicerminkan
    for (const [x, z, h, dekat] of (k.poster ? [[-6.1, -5.6, 3.4, 1], [6.2, -5.9, 3.8, 1], [1.9, -7.2, 2.5, 1], [2.9, -8.4, 3.1, 1], [-3.0, -8.4, 2.9, 1], [4.4, -9.4, 3.6], [-4.8, -9.6, 3.5]] : [[-6.3, -4.9, 4.9, 1], [6.4, -5.1, 5.2, 1], [-1.5, -8.0, 3.6, 1], [1.4, -8.6, 4.2, 1], [0, -6.6, 2.4, 1], [-8.8, -3.4, 4.2], [8.9, -3.8, 4.6], [-9.8, -0.4, 3.8], [9.9, -0.8, 4.0], [-5.0, -9.6, 6], [5.2, -10.2, 6.4], [-10.6, 3, 3.4], [10.8, 3.2, 3.5], [-7.6, -8.8, 5.6], [8.4, -8.8, 5.8], [-2.9, -11.5, 6], [2.8, -12, 6.6]])) cemara(dekat ? hutan : jauh, [x, tinggi(x, z) - 0.1, z], h, h * 0.27, { tingkat: 4, ruas: 10, salju: 0.58, ...hj }); rapat(jauh);
    // pondok kayu di seberang
    { const g = k.group(hutan, k.poster ? [-0.9, 0.3, -6.6] : [-8.6, 0.45, -6.4]); g.rotation.y = k.poster ? 0.25 : 0.5; if (k.poster) g.scale.setScalar(0.72); const nyl = k.glow('#ffc164', 0.9); for (let i = 0; i < 6; i++) rb(2.4, 0.24, 1.8, 0.05, i % 2 ? '#8f5c40' : '#9d6849', g, [0, 0.14 + i * 0.24, 0]); k.cut([[-1.2, 0], [1.2, 0], [0, 1.0]], 1.7, '#9d6849', g, [0, 1.5, 0]); for (const s of [-1, 1]) { const m = rb(1.85, 0.24, 2.3, 0.1, salju, g, [s * 0.72, 2.08, 0]); m.rotation.z = -s * 0.69; } rb(0.4, 0.9, 0.4, 0.03, '#a5604f', g, [0.6, 2.5, -0.3]); rb(0.52, 0.16, 0.52, 0.06, salju, g, [0.6, 3.0, -0.3]); for (const x of [-0.7, 0.7]) { k.box(0.5, 0.5, 0.05, nyl, g, [x, 0.85, 0.92]); k.box(0.05, 0.5, 0.06, '#f7e6d4', g, [x, 0.85, 0.93]); k.box(0.5, 0.05, 0.06, '#f7e6d4', g, [x, 0.85, 0.93]); } rb(0.5, 0.95, 0.08, 0.02, '#b23a4c', g, [0, 0.5, 0.92]); }

    /* ---- dermaga kayu dan lentera ---- */
    const ujung = k.poster ? -3.15 : potret ? -2.15 : -3.5, DZ = k.poster ? -1.4 : -2.5, api = new T.MeshStandardMaterial({ color: '#ffd58a', emissive: '#ff9c36', emissiveIntensity: 1.5 }), derm = k.group(hutan), nyalaH = [];
    for (let i = 0; i < 11; i++) { const x = ujung - i * 0.36; rb(0.33, 0.09, 1.35, 0.025, ['#a9785a', '#9c6b4e', '#b58465'][i % 3], derm, [x, 0.52 + 0.01 * (i % 2), DZ]); if (i % 3 !== 1) { const s = k.mesh(new T.SphereGeometry(1, 9, 5), salju, derm, [x, 0.57, DZ - 0.42 + (i % 4) * 0.06]); s.scale.set(0.3, 0.08, 0.3); } }
    const lentera = (x, y, z, parent) => { const g = k.group(parent, [x, y, z]); k.cyl(0.13, 0.15, 0.04, '#3a3448', g, null, 8); k.cyl(0.095, 0.095, 0.22, api, g, [0, 0.13, 0], 8); for (let i = 0; i < 4; i++) k.box(0.02, 0.24, 0.02, '#3a3448', g, [Math.cos(i * PI / 2) * 0.11, 0.13, Math.sin(i * PI / 2) * 0.11]); k.cone(0.17, 0.12, '#3a3448', g, [0, 0.31, 0], 8); k.mesh(new T.TorusGeometry(0.05, 0.012, 4, 10), '#3a3448', g, [0, 0.4, 0]); g.updateWorldMatrix(true, false); nyalaH.push([k.halo('#ffa648', 1.0, k.scene, new T.Vector3(0, 0.13, 0.1).applyMatrix4(g.matrixWorld).toArray(), 0.5), nyalaH.length]); };
    for (const i of [0, 4, 8]) for (const s of [-1, 1]) { const x = ujung + 0.02 - i * 0.36, t = s < 0 ? 1.35 : 0.8; k.cyl(0.075, 0.085, t + 0.1, '#7f543d', derm, [x, t / 2, DZ + s * 0.66], 10); const c = k.ball(0.11, salju, derm, [x, t + 0.06, DZ + s * 0.66], 10); c.scale.y = 0.7; if (s < 0 && i < 8) { k.box(0.34, 0.04, 0.04, '#7f543d', derm, [x + 0.16, t - 0.08, DZ - 0.66]); lentera(x + 0.3, t - 0.52, DZ - 0.66, derm); } } lentera(ujung + 0.02, 0.58, DZ + 0.25, derm);
    /* ---- kereta luncur berisi kado ---- */
    { const X = k.poster ? 5.2 : potret ? 2.25 : 4.1, g = k.group(hutan, [X, 0.03, -2.45]); g.rotation.y = -0.45; g.scale.setScalar(0.95); const mrh = cat('#b8324a'); for (const s of [-1, 1]) { k.tube([[-0.85, 0.05, s * 0.3], [0.5, 0.05, s * 0.3], [0.85, 0.12, s * 0.3], [0.98, 0.34, s * 0.3], [0.85, 0.46, s * 0.3]], 0.03, gold, g, 14); for (const x of [-0.55, 0.35]) k.cyl(0.025, 0.025, 0.24, gold, g, [x, 0.17, s * 0.3], 6); } rb(1.45, 0.07, 0.72, 0.03, mrh, g, [-0.08, 0.31, 0]); rb(0.08, 0.5, 0.72, 0.03, mrh, g, [-0.78, 0.54, 0]); for (const s of [-1, 1]) rb(1.2, 0.24, 0.05, 0.02, mrh, g, [-0.18, 0.46, s * 0.36]);
      for (const [x, z, w, h, col, pt, y] of [[-0.45, 0, 0.5, 0.46, '#2f7f84', '#ffe9cf', 0.35], [0.12, 0.05, 0.46, 0.34, '#f0c06a', '#b8324a', 0.35], [-0.12, -0.02, 0.34, 0.28, '#f7e2dc', '#b8324a', 0.75]]) { rb(w, h, w * 0.95, 0.03, cat(col), g, [x, y + h / 2, z]); k.box(0.07, h + 0.01, w * 0.96, pt, g, [x, y + h / 2, z]); k.box(w + 0.01, h + 0.01, 0.07, pt, g, [x, y + h / 2, z]); for (const s of [-1, 1]) k.mesh(new T.TorusGeometry(0.07, 0.022, 5, 12), pt, g, [x + s * 0.07, y + h + 0.05, z]); } }
    // alang-alang di tepi depan dan ranting beri
    const alang = [], pucuk = []; for (let i = 0; i < 54; i++) { const kel = i % 6, cx = [-5.6, -4.6, 5.4, 4.5, -8.2, 8.3][kel], cz = [2.7, 3.5, 2.8, 3.55, 1.1, 1.3][kel], x = cx + (r() - 0.5) * 0.9, z = cz + (r() - 0.5) * 0.5, h = 0.7 + r() * 0.75, m = [(r() - 0.5) * 0.3, 0, (r() - 0.5) * 0.35]; alang.push({ p: [x, 0.1 + h / 2, z], s: [1, h, 1], r: m, c: ['#c99a6a', '#b58558', '#dcb488'][i % 3] }); if (i % 3 === 0) pucuk.push({ p: [x - m[2] * h * 0.5, 0.1 + h, z + m[0] * h * 0.5], r: m, c: '#8a5638' }); }
    sebar(new T.CylinderGeometry(0.008, 0.016, 1, 4, 1, true), '#ffffff', alang, jauh); sebar(new T.CapsuleGeometry(0.04, 0.16, 2, 6), '#ffffff', pucuk, jauh); rapat(hutan);

    /* ---- peseluncur ---- */
    const sepatu = (parent, x, warna) => { const g = k.group(parent, [x, 0.46, 0]); k.cyl(0.075, 0.07, 0.24, warna, g, [0, -0.12, 0], 9); { const m = k.ball(0.085, cat('#fff3ea'), g, [0, -0.3, 0.04], 10); m.scale.set(0.9, 0.85, 1.6); k.cyl(0.075, 0.08, 0.1, cat('#fff3ea'), g, [0, -0.27, 0], 10); } k.mesh(new T.TorusGeometry(0.08, 0.03, 5, 12), rajut('#f6dfd2'), g, [0, -0.22, 0]).rotation.x = PI / 2; k.box(0.018, 0.045, 0.34, logam, g, [0, -0.425, 0.04]); for (const z of [-0.06, 0.12]) k.box(0.03, 0.04, 0.03, logam, g, [0, -0.385, z]); return rapat(g); };
    const kupluk = (b, y, q, warna, pom, miring = 0) => { const g = k.group(b, [0, y, -0.02]); g.rotation.set(-0.2, 0, miring); k.mesh(new T.SphereGeometry(q, 18, 6, 0, 2 * PI, 0, PI * 0.46), rajut(warna), g); k.mesh(new T.TorusGeometry(q * 0.97, q * 0.17, 6, 18), rajut(pom), g, [0, 0.02, 0]).rotation.x = PI / 2; k.ball(q * 0.3, kain(pom), g, [0, q * 1.08, 0], 11); };
    const syal = (b, y, q, warna, ekor) => { k.mesh(new T.TorusGeometry(q, 0.065, 6, 16), rajut(warna), b, [0, y, 0]).rotation.x = PI / 2 + 0.08; const e = rb(0.13, 0.4, 0.05, 0.02, rajut(warna), b, [ekor * 0.12, y - 0.2, -q - 0.08]); e.rotation.x = 0.45; const f = rb(0.12, 0.3, 0.05, 0.02, rajut(warna), b, [ekor * 0.1, y - 0.15, q + 0.03]); f.rotation.x = -0.25; };
    const mata = (b, y, z, x, q = 0.032) => { for (const s of [-1, 1]) { k.ball(q, cat('#241a24'), b, [s * x, y, z], 7); k.ball(q * 0.35, '#ffffff', b, [s * x - 0.008, y + q * 0.45, z + q * 0.8], 5); } };
    const pipi = (b, y, z, x) => { for (const s of [-1, 1]) { const m = k.ball(0.045, '#f08f8a', b, [s * x, y, z], 7); m.scale.z = 0.4; } };
    /* satu hewan; gandeng = sisi tangan yang memegang pasangan (+1 / -1) */
    const hewan = (parent, jenis, w1, w2, gandeng) => {
      const g = k.group(parent), miring = k.group(g), b = k.group(miring); const P = { penguin: ['#2e3f63', '#fff6ee'], rubah: ['#dd7a3a', '#fff3e6'], beruang: ['#a26a47', '#ecc9a4'], kelinci: ['#f3e2dc', '#ffffff'] }[jenis], bulu = kain(P[0]), terang = kain(P[1]);
      const kk = [-1, 1].map(s => sepatu(miring, s * 0.13, jenis === 'penguin' ? '#ee9a3a' : bulu));
      const badan = jenis === 'penguin' ? bulu : rajut(w1); k.lathe([[0.001, 0.36], [0.2, 0.37], [0.3, 0.46], [0.325, 0.6], [0.285, 0.8], [0.2, 0.96], [0.001, 1.0]], badan, b, null, 20);
      if (jenis === 'penguin') { const p = k.ball(0.29, terang, b, [0, 0.62, 0.115], k.poster ? 28 : 18); p.scale.set(0.86, 0.92, 0.88); const e = k.cone(0.11, 0.22, bulu, b, [0, 0.42, -0.3], 8); e.rotation.x = -2.0; } else { for (const y of [0.41, 0.56]) k.mesh(new T.TorusGeometry(y > 0.5 ? 0.318 : 0.262, 0.035, 5, 18), rajut(w2), b, [0, y, 0]).rotation.x = PI / 2; }
      const HY = 1.17, kp = k.ball(0.29, bulu, b, [0, HY, 0], k.poster ? 24 : 16); kp.scale.set(1.04, 0.95, 0.98);
      if (jenis === 'penguin') { for (const s of [-1, 1]) { const m = k.ball(0.16, terang, b, [s * 0.1, HY - 0.03, 0.165], 14); m.scale.set(0.95, 1.1, 0.8); } const p = k.cone(0.07, 0.17, cat('#f2932e'), b, [0, HY - 0.05, 0.36], 12); p.rotation.x = PI / 2; p.scale.set(1.2, 1, 0.7); mata(b, HY + 0.05, 0.285, 0.105); pipi(b, HY - 0.07, 0.275, 0.17); }
      if (jenis === 'rubah') { const m = k.ball(0.19, terang, b, [0, HY - 0.09, 0.15], 16); m.scale.set(1.15, 0.72, 0.9); const n = k.cone(0.1, 0.2, terang, b, [0, HY - 0.07, 0.34], 12); n.rotation.x = PI / 2; k.ball(0.04, cat('#2a1c22'), b, [0, HY - 0.055, 0.44], 9); mata(b, HY + 0.045, 0.265, 0.115); pipi(b, HY - 0.07, 0.27, 0.19); for (const s of [-1, 1]) { const t = k.cone(0.1, 0.24, bulu, b, [s * 0.185, HY + 0.29, -0.02], 10); t.rotation.z = -s * 0.32; const d = k.cone(0.055, 0.15, '#5a2f2a', b, [s * 0.185, HY + 0.28, 0.04], 8); d.rotation.z = -s * 0.32; }
        const ek = k.lathe([[0.001, 0], [0.07, 0.06], [0.15, 0.24], [0.155, 0.4], [0.1, 0.55]], bulu, b, [0, 0.5, -0.25], 14); ek.rotation.x = -1.15; const uj = k.lathe([[0.1, 0.55], [0.055, 0.66], [0.001, 0.74]], terang, b, [0, 0.5, -0.25], 14); uj.rotation.x = -1.15; }
      if (jenis === 'beruang') { const m = k.ball(0.14, terang, b, [0, HY - 0.07, 0.23], 14); m.scale.set(1.1, 0.8, 0.85); k.ball(0.045, cat('#2a1c22'), b, [0, HY - 0.02, 0.35], 9); mata(b, HY + 0.06, 0.262, 0.115); pipi(b, HY - 0.06, 0.255, 0.19); for (const s of [-1, 1]) { k.ball(0.1, bulu, b, [s * 0.23, HY + 0.2, -0.02], 12); k.ball(0.06, terang, b, [s * 0.235, HY + 0.2, 0.05], 9); } }
      if (jenis === 'kelinci') { const m = k.ball(0.1, terang, b, [0, HY - 0.08, 0.25], 12); m.scale.set(1.2, 0.8, 0.7); k.ball(0.03, '#e0787e', b, [0, HY - 0.04, 0.32], 8); mata(b, HY + 0.045, 0.268, 0.11); pipi(b, HY - 0.07, 0.262, 0.18); for (const s of [-1, 1]) { const t = k.ball(0.085, bulu, b, [s * 0.12, HY + 0.44, -0.05], 12); t.scale.set(0.85, 2.7, 0.55); t.rotation.set(-0.18, 0, -s * 0.16); const d = k.ball(0.055, '#f2a9a9', b, [s * 0.12, HY + 0.44, -0.01], 8); d.scale.set(0.75, 2.8, 0.4); d.rotation.set(-0.18, 0, -s * 0.16); k.ball(0.095, rajut(w2), b, [s * 0.3, HY + 0.02, 0], 10); } k.mesh(new T.TorusGeometry(0.3, 0.022, 5, 18, PI), cat(w2), b, [0, HY + 0.02, 0]); k.ball(0.1, terang, b, [0, 0.52, -0.33], 10); }
      else kupluk(b, HY + 0.1, jenis === 'penguin' ? 0.285 : 0.235, w1, w2, jenis === 'penguin' ? 0.08 : 0);
      syal(b, 0.96, 0.2, jenis === 'penguin' ? w1 : w2, -gandeng);
      for (const s of [-1, 1]) { const pegang = s === gandeng, q = jenis === 'penguin'; k.tube(pegang ? [[s * 0.2, 0.86, 0], [s * 0.34, 0.74, 0.03], [s * 0.45, 0.68, 0.07]] : [[s * 0.2, 0.86, 0], [s * 0.36, 0.8, -0.03], [s * 0.53, 0.86, -0.08]], q ? 0.07 : 0.075, badan, b, 4); k.ball(0.085, q ? bulu : rajut(w2), b, pegang ? [s * 0.45, 0.68, 0.07] : [s * 0.55, 0.87, -0.085], 10); }
      rapat(b); return { g, miring, kk };
    };
    const pasangan = [['penguin', '#c22f4c', '#fff0dc', 'penguin', '#2f8a8c', '#ffe2a8', 0.9], ['rubah', '#2f7f84', '#ffe6cf', 'kelinci', '#d9a03c', '#c9576a', 0.92], ['beruang', '#b8324a', '#ffe6cf', 'kelinci', '#5d6fae', '#ffd98a', 1.0]].map(([j1, a1, a2, j2, b1, b2, sk], i) => { const g = k.group(nyata); g.scale.setScalar(sk); const p = hewan(g, j1, a1, a2, 1), q = hewan(g, j2, b1, b2, -1); p.g.position.x = -0.45; q.g.position.x = 0.45; if (j1 === 'beruang') p.g.scale.setScalar(1.12); return { g, d: [p, q], i }; });

    /* salin semua yang nyata ke dunia cermin di bawah es */
    const salin = nyata.clone(true); cermin.add(salin); { const a = [], b = []; nyata.traverse(o => a.push(o)); salin.traverse(o => { b.push(o); if (o.isMesh) o.castShadow = o.receiveShadow = false; }); a.forEach((o, i) => { if (!o.isMesh && i) kembar.push([o, b[i]]); }); }

    const hidup = (t, masuk = 1) => {
      pasangan.forEach(({ g, d, i }) => {
        const s = t * 0.42 + (i * 2 * PI) / 3 + 0.5, [x, z] = jalur(s, AX), [x2, z2] = jalur(s + 0.02, AX), [x0, z0] = jalur(s - 0.3, AX), [x3, z3] = jalur(s + 0.3, AX); const h1 = Math.atan2(x2 - x, z2 - z), ha = Math.atan2(x - x0, z - z0), hb = Math.atan2(x3 - x, z3 - z), belok = Math.atan2(Math.sin(hb - ha), Math.cos(hb - ha));
        g.position.set(x, 0.006, z); g.rotation.y = h1; d.forEach(({ miring, kk }, j) => { const f = t * 2.3 + i * 1.3 + j * 0.25; miring.rotation.z = -0.16 * belok + 0.045 * Math.sin(f); miring.rotation.x = 0.07; miring.position.y = 0.012 * Math.abs(Math.sin(f)); kk.forEach((l, n) => { const q = Math.sin(f + (n ? PI : 0)); l.rotation.x = 0.42 * Math.max(0, q) - 0.06; l.rotation.z = (n ? 1 : -1) * 0.16 * Math.max(0, q); }); });
      });
      nyalaH.forEach(([h, i]) => (h.material.opacity = 0.45 + 0.08 * Math.sin(t * 4 + i * 2))); api.emissiveIntensity = 1.4 + 0.2 * Math.sin(t * 4.3);
      kembar.forEach(([a, b]) => { b.position.copy(a.position); b.quaternion.copy(a.quaternion); b.scale.copy(a.scale); });
    };
    return { A, rb, rajut, kain, gold, salju, tusuk, nyata, cermin, hidup, pasangan, TX, potret };
  };

  /* pola rajut Nordik untuk muka kedua prisma */
  const gambarRajut = (c, w, h) => {
    c.fillStyle = '#a92a45'; c.fillRect(0, 0, w, h); const u = 10, baris = (y, pola, warna) => pola.forEach((b, j) => { for (let x = 0; x < w / u; x++) if (b[x % b.length] === '#') { c.fillStyle = warna; c.fillRect(x * u, y + j * u, u, u); } });
    const pohon = ['.....#......', '....###.....', '...#####....', '....###.....', '...#####....', '..#######...', '.....#......', '.....#......'], bintang = ['..#.....#...', '..##...##...', '...##.##....', '.#########..', '...##.##....', '..##...##...', '..#.....#...'], gigi = ['#...', '##.#', '####'], titik = ['#...#...', '........', '..#...#.'];
    [[20, gigi, '#ffe9d6'], [70, bintang, '#ffe9d6'], [160, titik, '#f3bf63'], [200, gigi, '#2f7f84'], [250, pohon, '#ffe9d6'], [350, titik, '#f3bf63'], [390, bintang, '#ffe9d6'], [480, gigi, '#2f7f84'], [530, pohon, '#ffe9d6'], [630, titik, '#f3bf63'], [665, gigi, '#ffe9d6']].forEach(a => baris(...a));
    c.strokeStyle = 'rgba(60,8,24,.35)'; c.lineWidth = 1.6; for (let y = 0; y < h; y += u) for (let x = 0; x < w; x += u) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + u / 2, y + u * 0.8); c.lineTo(x + u, y); c.stroke(); }
  };
  /* bunga es di kaca jendela, muka ketiga */
  const gambarBeku = k => (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#f0a9b8'); g.addColorStop(0.5, '#9fa8dc'); g.addColorStop(1, '#4f8cc6'); c.fillStyle = g; c.fillRect(0, 0, w, h); const r = k.rng(4); c.lineCap = 'round';
    const paku = (x, y, a, l, n) => { c.strokeStyle = `rgba(255,255,255,${0.35 + n * 0.17})`; c.lineWidth = 0.8 + n * 1.1; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke(); if (n > 0) for (let i = 1; i < 7; i++) for (const s of [-1, 1]) paku(x + Math.cos(a) * l * i / 7, y + Math.sin(a) * l * i / 7, a + s * 0.95, l * 0.36 * (1 - i / 9), n - 1); };
    for (let i = 0; i < 44; i++) { const X = r() * w, Y = r() * h, L = 40 + r() * 60; for (let a = 0; a < 6; a++) paku(X, Y, a * PI / 3 + i, L, 1); } for (let i = 0; i < 30; i++) { const e = i % 4, p = r(); paku(e === 0 ? 0 : e === 1 ? w : p * w, e > 1 ? (e === 2 ? 0 : h) : p * h, [0, PI, PI / 2, -PI / 2][e] + (r() - 0.5), 150 + r() * 130, 2); }
  };

  Kartu.register({
    id: 'danau', name: 'Danau Es', opening: 'Sampul berputar jadi bilah, danau pagi terbuka', tune: 'tannen', bg: '#5b3a5c', img: 'img/danau.jpg',
    defaults: { to: 'Untuk Kinar', message: 'Hidup kadang licin, tapi bersamamu aku selalu berani meluncur lagi. Selamat Natal, sayang.', from: 'Dari Galih' },
    cover(c, w) {
      c.textAlign = 'center'; c.shadowColor = 'rgba(255,236,222,.95)'; c.shadowBlur = 18; c.fillStyle = '#7a1f42'; c.font = '66px "Yeseva One", Georgia, serif'; c.fillText('Kasih Natal', w / 2, 100); c.fillText('Kasih Natal', w / 2, 100); c.font = '600 32px Caveat, cursive'; c.fillStyle = '#8e3350'; c.fillText('meluncur berdua di danau beku', w / 2, 140);
    },
    poster(k) {
      k.poster = true; const d = rakit(k); d.hidup(0); const [a, b, c] = d.pasangan; a.g.position.set(-0.05, 0.006, 1.9); a.g.rotation.y = 0.32; a.g.scale.setScalar(1.18); b.g.position.set(1.75, 0.006, -1.2); b.g.rotation.y = -0.55; c.g.position.set(-1.9, 0.006, -1.9); c.g.rotation.y = 0.6;
      const salin = d.cermin.children[0].children, asli = d.nyata.children; for (const p of [a, b, c]) { const s = salin[asli.indexOf(p.g)]; s.position.copy(p.g.position); s.quaternion.copy(p.g.quaternion); s.scale.copy(p.g.scale); }
      k.snow(120, [9, 8, 8], [0, 3, 2], { dot: 0.06 });
      return { shots: [{ t: 0, look: [0.05, 1.93, 1.2], dir: [0.03, 0.1, 1], fit: [4.3, 6.0] }], update() { } };
    },
    build(k) {
      const { seg, E, lerp } = k, d = rakit(k), { T, cat, rapat, sebar } = d.A, potret = d.potret, ZP = 6.4, YP = 3.8;
      /* ---- lima prisma segitiga ---- */
      const muka = [k.coverTex, k.canvasTex(500, 700, gambarRajut), k.canvasTex(750, 1050, gambarBeku(k))].map(map => new T.MeshBasicMaterial({ map, toneMapped: false, fog: false })), tutup = k.mat('#8f5c40', { roughness: 0.8 }), IN = 0.2887, layar = k.group(k.scene, [0, YP, ZP]);
      const prisma = Array.from({ length: 5 }, (_, i) => { const g = k.group(layar), b = k.mesh(new T.CylinderGeometry(0.572, 0.572, 6.99, 3), tutup, g); b.rotation.y = PI / 3; for (let j = 0; j < 3; j++) { const q = new T.PlaneGeometry(1, 7), uv = q.attributes.uv; for (let n = 0; n < 4; n++) uv.setX(n, (i + uv.getX(n)) / 5); const s = k.group(g); s.rotation.y = (j * 2 * PI) / 3; const m = new T.Mesh(q, muka[j]); m.position.z = IN + 0.001; s.add(m); } return g; });
      /* ---- spanduk rajut di antara dua cemara ---- */
      const MW = potret ? 5.05 : 4.6, MH = potret ? 3.75 : 3.6, atas = potret ? 7.0 : 6.25, BZ = -2.6, sp = k.group(k.scene, [0, atas, BZ]), rangka = k.group(sp), bM = c => { const m = d.rajut(c).clone(); m.bumpMap = d.tusuk.clone(); m.bumpMap.repeat.set(16, 12); m.bumpMap.needsUpdate = true; return m; };
      const kayu = k.cyl(0.085, 0.085, MW + 0.9, '#8f5c40', rangka, [0, 0.12, 0], 14); kayu.rotation.z = PI / 2; for (const s of [-1, 1]) { k.ball(0.15, d.gold, rangka, [s * (MW / 2 + 0.5), 0.12, 0], 16); k.tube([[s * (MW / 2 + 0.3), 0.16, 0], [s * (d.TX * 0.93), 0.5, -1.0], [s * d.TX, 0.45, -2.1]], 0.035, '#e9d0a8', rangka, 12); k.mesh(new T.TorusGeometry(0.11, 0.035, 6, 12), '#e9d0a8', rangka, [s * (MW / 2 + 0.3), 0.12, 0]).rotation.y = PI / 2; }
      for (let i = 0; i < 9; i++) k.mesh(new T.TorusGeometry(0.115, 0.03, 5, 14), d.rajut(i % 2 ? '#2f7f84' : '#c22f4c'), rangka, [-MW / 2 + 0.2 + (i * (MW - 0.4)) / 8, 0.09, 0]).rotation.y = PI / 2; const sl = []; for (let i = 0; i < 14; i++) sl.push({ p: [-MW / 2 - 0.2 + (i * (MW + 0.4)) / 13, 0.21, 0], s: [0.24, 0.07 + 0.03 * (i % 3), 0.11] }); rapat(rangka); sebar(new T.SphereGeometry(1, 9, 6), d.salju, sl, rangka);
      const kainB = k.mesh(new T.BoxGeometry(MW + 0.3, 1, 0.09).translate(0, -0.5, 0), bM('#b32a47'), sp), HB = MH + 0.3;
      const pesan = k.message(MW, MH, { px: 1500, bg: '#fff3e2', radius: 0.015, ink: '#3c2233', accent: '#ad2745', pad: 0.135, decor(c, w, h) {
        c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); c.strokeStyle = 'rgba(190,140,120,.16)'; c.lineWidth = 2; for (let y = 0; y < h; y += 17) for (let x = 0; x < w; x += 17) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 8.5, y + 13); c.lineTo(x + 17, y); c.stroke(); }
        const u = 13, pola = ['..#..', '.###.', '#####', '.###.', '..#..']; for (const y0 of [18, h - 18 - 5 * u]) for (let x = 0; x < w / u; x++) pola.forEach((p, j) => { if (p[(x + 1) % 5] === '#') { c.fillStyle = Math.floor((x + 1) / 5) % 2 ? '#2f7f84' : '#c22f4c'; c.fillRect(x * u, y0 + j * u, u - 1, u - 1); } }); c.fillStyle = '#e3a94a'; for (const y of [18 + 5.6 * u, h - 18 - 6.4 * u]) c.fillRect(0, y, w, 8); c.restore();
      } }, sp, [0, 0, 0.055]); pesan.material.fog = false;
      const gulung = k.cyl(1, 1, MW + 0.34, bM('#b32a47'), sp, null, 24); gulung.rotation.z = PI / 2; const pompom = k.group(sp), pp = []; for (let i = 0; i < 12; i++) pp.push({ p: [-MW / 2 + (i * MW) / 11, -0.16, 0], s: 0.13, c: ['#2f7f84', '#ffe6cf', '#e3a94a'][i % 3] }); sebar(new T.SphereGeometry(1, 11, 8), d.kain('#ffffff'), pp, pompom);
      const salju = k.snow(300, [18, 11, 14], [0, 4, 1], { dot: 0.08 }), awal = { look: [0, YP, ZP], dir: [0, 0, 1], fit: [5.3, 7.4] };
      return {
        duration: 7.8, sway: 0.06,
        shots: [{ t: 0, ...awal }, { t: 0.8, ...awal }, { t: 2.2, look: [0, YP - 0.1, ZP - 1], dir: [-0.3, 0.06, 1], fit: [6.4, 8] }, { t: 3.6, look: [0, 1.7, 1], dir: [0.18, 0.1, 1], fit: [5.6, 5.2] }, { t: 5.2, look: [0, 1.0, -1], dir: [-0.12, 0.14, 1], fit: [potret ? 3.6 : 5.4, 3.4], ease: E.sine }, { t: 5.5, look: [0, 1.05, -1.1], dir: [-0.1, 0.14, 1], fit: [potret ? 3.7 : 5.4, 3.5], ease: E.lin },
          potret ? { t: 7.8, look: [0, 3.35, BZ], dir: [0, 0.1, 1], fit: [6.55, 10.3] } : { t: 7.8, look: [0, 2.8, BZ], dir: [0, 0.085, 1], fit: [11.6, 8.15] }],
        update(t) {
          prisma.forEach((g, i) => {
            const c = i - 2, w = Math.abs(c) * 0.09, a = seg(t, 0.8 + i * 0.13, 1.5 + i * 0.13, E.io), b = seg(t, 2.1 + w, 2.9 + w, E.io), buka = seg(t, 2.25 + (2 - Math.abs(c)) * 0.12, 4.0, E.io), sela = 0.17 * seg(t, 0.8, 1.05, E.sine) * (1 - buka), arah = c === 0 ? 1 : Math.sign(c);
            g.rotation.y = -((2 * PI) / 3) * (a + b) - arah * 1.4 * buka; g.position.set(c * (1 + sela) + arah * (6.2 + Math.abs(c) * 0.9) * buka, -8.6 * seg(t, 3.3, 4.5, E.in), -IN + [-0.9, 0.9, -1.7, 1.2, -0.5][i] * seg(t, 2.0, 2.9, E.io)); g.visible = t < 4.5;
          });
          const p = seg(t, 5.3, 6.9, E.io), L = Math.max(0.001, p * HB); sp.visible = t > 4.4; sp.scale.setScalar(Math.max(0.001, seg(t, 4.4, 5.2, E.back))); kainB.scale.y = L; const q = k.clamp((L - 0.12) / MH, 0.001, 1); pesan.scale.y = q; pesan.position.y = -0.12 - (q * MH) / 2; pesan.material.map.repeat.y = q; pesan.material.map.offset.y = 1 - q;
          const rg = 0.075 + 0.26 * Math.sqrt(1 - p); gulung.position.set(0, -L - rg * 0.6, 0.02 + rg * 0.3); gulung.scale.set(rg, 1, rg); gulung.rotation.x = -p * 9; pompom.position.set(0, -L - 0.1, 0.02); pompom.scale.setScalar(Math.max(0.001, seg(t, 6.6, 7.2, E.back))); sp.rotation.x = 0.012 * Math.sin(t * 0.9);
          d.hidup(t); salju.material.opacity = 0.85 * seg(t, 1.5, 3);
        }
      };
    }
  });
})();
