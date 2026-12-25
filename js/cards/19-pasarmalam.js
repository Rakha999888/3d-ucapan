/* Pasar Malam Natal: sampul adalah satu sisi kotak yang jaring-jaringnya rebah menjadi alun-alun, lalu kios dan bianglala berdiri seperti origami. */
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

  const plum = '#4a2348', teal = '#1f6f72', amber = '#e79a3c', krem = '#f6e6c8', bata = '#b8322f';

  const rakit = k => {
    const A = alat(k), { T, kain, cat, rapat, sebar, lembut, cemara } = A, r = k.rng(19), gold = k.mat('#dba443', { metalness: 1, roughness: 0.28 }), salju = k.mat('#e9e6f6', { roughness: 0.85 }), PI = Math.PI;
    k.light({ key: '#ffd2a6', power: 1.9, from: [-7, 11, 10], sky: '#a08ad8', ground: '#7a4058', fill: 0.95, size: 13, env: 0.42, map: 2048 });
    k.scene.background = new T.Color('#4d2850'); k.scene.fog = new T.Fog('#8a4a62', 24, 62);
    /* balok kecil dengan tepi ditakik: hemat segitiga */
    const rb = (w, h, d, q, m, parent, pos) => { q = Math.min(q, w / 3, h / 3, d / 3); const x = w / 2 - q, y = h / 2 - q, g = new T.ExtrudeGeometry(new T.Shape([[-x, -y], [x, -y], [x, y], [-x, y]].map(p => new T.Vector2(...p))), { depth: d - 2 * q, bevelEnabled: true, bevelSize: q, bevelThickness: q, bevelSegments: 1 }); g.translate(0, 0, -(d - 2 * q) / 2); return k.mesh(g, m, parent, pos); };
    /* langit senja dan siluet kota */
    A.kubah(4096, 2048, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h * 0.53); g.addColorStop(0, '#120d2c'); g.addColorStop(0.45, '#2c1c4e'); g.addColorStop(0.72, '#6d2f63'); g.addColorStop(0.88, '#c25a55'); g.addColorStop(1, '#f2a457'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(255,236,210,${0.25 + r() * 0.7})`; c.beginPath(); c.arc(r() * w, r() * h * 0.38, 0.8 + r() * 1.8, 0, 7); c.fill(); }
      for (let i = 0; i < 60; i++) { const y = h * (0.36 + r() * 0.12), x = r() * w; c.save(); c.translate(x, y); c.scale(4.5, 0.55); lembut(c, 0, 0, 40 + r() * 50, i % 2 ? '#f0896a' : '#8a3f78', 0.42); c.restore(); }
      for (const [y, warna, skala, lampu] of [[0.5, '#7d3d63', 0.8, 0.35], [0.52, '#4d2850', 1.15, 0.8]]) { let x = 0; while (x < w) { const b = (36 + r() * 50) * skala, t = (36 + r() * 60) * skala, Y = h * y; c.fillStyle = warna; c.fillRect(x, Y - t, b, h); c.beginPath(); if (r() < 0.12) { c.moveTo(x + b * 0.2, Y - t); c.lineTo(x + b * 0.5, Y - t - 120 * skala); c.lineTo(x + b * 0.8, Y - t); } else { c.moveTo(x - 4, Y - t); c.lineTo(x + b / 2, Y - t - b * 0.6); c.lineTo(x + b + 4, Y - t); } c.fill(); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (r() < 0.42) { c.fillStyle = `rgba(255,186,96,${lampu * (0.5 + r() * 0.5)})`; c.fillRect(x + b * (0.18 + i * 0.27), Y - t + 10 + j * 19, 5, 8); } x += b; } }
      c.fillStyle = '#8a4a62'; c.fillRect(0, h * 0.525, w, h);
    });
    A.pantul((c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5a4a8c'); g.addColorStop(0.45, '#b0606a'); g.addColorStop(0.5, '#ffb468'); g.addColorStop(0.56, '#6a3a50'); g.addColorStop(1, '#4a2a3c'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#fff1dc'; c.beginPath(); c.roundRect(w * 0.6, h * 0.12, w * 0.12, h * 0.26, 14); c.fill(); for (let i = 0; i < 70; i++) lembut(c, r() * w, h * (0.35 + r() * 0.2), 7 + r() * 12, '#ffdc9a', 1); });

    /* ---- tanah bersalju di luar kotak ---- */
    const tnh = new T.CircleGeometry(46, 60); k.mesh(tnh, new T.MeshStandardMaterial({ roughness: 1, map: k.canvasTex(1024, 1024, (c, w) => { c.fillStyle = '#a48db8'; c.fillRect(0, 0, w, w); for (let i = 0; i < 420; i++) lembut(c, r() * w, r() * w, 12 + r() * 46, ['#d9cbe6', '#8a72a6', '#c9a0b4'][i % 3], 0.4); }) }), k.scene, [0, -0.09, 0]).rotation.x = -PI / 2;
    // batu bulat berselimut salju tipis
    const gambarBatu = kasar => (c, w, h) => { const q = k.rng(77); c.fillStyle = kasar ? '#555' : '#c9bfdc'; c.fillRect(0, 0, w, h); const n = 15, u = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = q(), X = (x + (y % 2) * 0.5) * u, W = u * (0.84 + a * 0.08), H = u * (0.82 + q() * 0.1); for (const dx of [0, -w]) { c.fillStyle = kasar ? `rgb(${170 + a * 80},${170 + a * 80},${170 + a * 80})` : ['#7d6a94', '#8c769f', '#716088', '#9a83a8', '#86708f'][Math.floor(a * 5)]; c.beginPath(); c.roundRect(X + dx + (u - W) / 2, y * u + (u - H) / 2, W, H, u * 0.27); c.fill(); if (!kasar) { c.fillStyle = `rgba(240,234,252,${q() < 0.3 ? 0.55 : 0.12})`; c.beginPath(); c.ellipse(X + dx + u * 0.42, y * u + u * 0.32, W * 0.34, H * 0.2, 0, 0, 7); c.fill(); } } } };
    const batuT = k.canvasTex(1024, 1024, gambarBatu(false)), batuB = k.canvasTex(1024, 1024, gambarBatu(true)); batuB.colorSpace = T.NoColorSpace; for (const x of [batuT, batuB]) x.wrapS = x.wrapT = T.RepeatWrapping;
    const batu = new T.MeshStandardMaterial({ map: batuT, bumpMap: batuB, bumpScale: 1.4, roughness: 0.62 });
    const kertas = new T.MeshStandardMaterial({ roughness: 0.75, map: k.canvasTex(500, 700, (c, w, h) => { c.fillStyle = plum; c.fillRect(0, 0, w, h); for (let y = 0; y < 8; y++) for (let x = 0; x < 6; x++) { c.fillStyle = (x + y) % 2 ? '#e7a94a' : '#2f8a88'; c.beginPath(); k.starPts(26, 11, 5).forEach(([a, b], i) => (i ? c.lineTo(44 + x * 82 + a, 46 + y * 87 - b) : c.moveTo(44 + x * 82 + a, 46 + y * 87 - b))); c.fill(); } c.strokeStyle = '#e7a94a'; c.lineWidth = 8; c.strokeRect(12, 12, w - 24, h - 24); }) });

    /* ---- jaring-jaring kotak: 6 sisi berengsel ---- */
    const kotak = k.group(), sisi = (parent, w, h, sampul) => { // panel berdiri dari engsel di y=0, muka luar ke +z, muka dalam (batu) ke -z
      const g = k.group(parent); if (sampul) k.cover(w, h, g, [0, h / 2, 0.02], [0, 0, 1, 1], plum); else k.mesh(new T.PlaneGeometry(w, h), kertas, g, [0, h / 2, 0.032]);
      const tebal = k.box(w, h, 0.06, '#6d4a70', g, [0, h / 2, 0]); tebal.castShadow = true; const q = new T.PlaneGeometry(w - 0.06, h - 0.06), uv = q.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 5, uv.getY(i) * h / 5); const d = k.mesh(q, batu, g, [0, h / 2, -0.034]); d.rotation.y = PI; d.castShadow = false; return g;
    };
    const alas = k.mesh(new T.PlaneGeometry(5, 5), batu, kotak, [0, 0.002, 0]); alas.rotation.x = -PI / 2; alas.castShadow = false; k.box(5, 0.06, 5, '#6d4a70', kotak, [0, -0.034, 0]);
    const engsel = (x, z, ry) => { const p = k.group(kotak, [x, 0, z]); p.rotation.y = ry; return p; };
    const depan = sisi(engsel(0, 2.5, 0), 5, 7, true), kanan = sisi(engsel(2.5, 0, PI / 2), 5, 7), kiri = sisi(engsel(-2.5, 0, -PI / 2), 5, 7), blkg = sisi(engsel(0, -2.5, PI), 5, 7), tutup = sisi(k.group(blkg, [0, 7, 0]), 5, 5);
    const lipat = t => { const { seg, E } = k, j = (a, b) => (PI / 2) * seg(t, a, b, p => { const q = E.in(Math.min(1, p / 0.82)); return p < 0.82 ? 0.35 * p / 0.82 * (1 - q) + q * 1 : 1 - 0.035 * Math.sin(((p - 0.82) / 0.18) * PI); }); depan.rotation.x = j(1.55, 2.75); kanan.rotation.x = j(1.7, 2.85); kiri.rotation.x = j(1.8, 2.95); blkg.rotation.x = j(1.95, 3.15); tutup.rotation.x = -(PI / 2) * (1 - seg(t, 1.0, 2.3, E.io)); };

    const muncul = [], berdiri = (x, z, at, ry = 0, y = 0.02) => { const g = k.group(k.scene, [x, y, z]); g.rotation.y = ry; const q = k.group(g); muncul.push([q, at]); return q; };
    const kaca = new T.MeshStandardMaterial({ color: '#ffd68a', emissive: '#ff9a35', emissiveIntensity: 1.3, roughness: 0.5 });
    const kayu = ['#8a5534', '#9b6340', '#7c4a2e'];

    /* ---- kios ---- */
    const kios = (x, z, ry, at, [warnaA, warnaB, meja], isi) => {
      const g = berdiri(x, z, at, ry), b = k.group(g), W = 2.5, D = 1.2;
      for (let i = 0; i < 9; i++) rb(W / 9 - 0.012, 0.8, 0.07, 0.02, i % 2 ? meja : kayu[i % 3], b, [-W / 2 + (i + 0.5) * (W / 9), 0.42, D / 2]); for (const s of [-1, 1]) rb(0.07, 0.8, D, 0.02, kayu[0], b, [s * W / 2, 0.42, 0]);
      rb(W + 0.2, 0.09, 0.55, 0.03, '#b27a4c', b, [0, 0.86, D / 2 - 0.12]); for (let i = 0; i < 11; i++) rb(W / 11 - 0.01, 2.2, 0.06, 0.015, kayu[(i * 2) % 3], b, [-W / 2 + (i + 0.5) * (W / 11), 1.1, -D / 2]); rb(W - 0.1, 0.05, 0.3, 0.02, '#b27a4c', b, [0, 1.45, -D / 2 + 0.18]);
      for (const s of [-1, 1]) { rb(0.1, 2.12, 0.1, 0.03, '#6f412a', b, [s * W / 2, 1.06, D / 2]); rb(0.1, 2.5, 0.1, 0.03, '#6f412a', b, [s * W / 2, 1.25, -D / 2]); }
      rb(W + 0.1, 0.09, 0.09, 0.03, '#6f412a', b, [0, 2.1, D / 2]);
      // tenda bergaris: melengkung, tepi bergigi bulat, punggung bersalju
      const tenda = k.group(g, [0, 2.62, -D / 2 - 0.05]); tenda.userData.hidup = true; const n = 10, lw = (W + 0.5) / n, L = 1.55, kurva = u => [-0.56 * u - 0.1 * Math.sin(u * PI), u * L];
      for (let i = 0; i < n; i++) { const bh = kain(i % 2 ? warnaA : warnaB), X = -(W + 0.5) / 2 + (i + 0.5) * lw, pl = new T.PlaneGeometry(lw, 1, 2, 5), p = pl.attributes.position; for (let j = 0; j < p.count; j++) { const u = 0.5 - p.getY(j), [y, z] = kurva(u); p.setXYZ(j, p.getX(j), y + 0.025 * Math.cos((p.getX(j) / lw) * PI) , z); } pl.computeVertexNormals(); k.mesh(pl, bh, tenda, [X, 0, 0]); const bw = pl.clone(), ix = bw.index.array; for (let j = 0; j < ix.length; j += 3) [ix[j], ix[j + 1]] = [ix[j + 1], ix[j]]; bw.computeVertexNormals(); k.mesh(bw, bh, tenda, [X, -0.03, 0]);
        const s = new T.Shape(); s.moveTo(-lw / 2, 0.03); s.lineTo(lw / 2, 0.03); s.lineTo(lw / 2, -0.14); s.absarc(0, -0.14, lw / 2, 0, -PI, true); k.mesh(new T.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false, curveSegments: 4 }), bh, tenda, [X, kurva(1)[0], kurva(1)[1] - 0.01]); }
      const sj = new T.SphereGeometry(1, 24, 8), sp = sj.attributes.position; for (let j = 0; j < sp.count; j++) { const x0 = sp.getX(j), z0 = sp.getZ(j); sp.setXYZ(j, x0 * (W / 2 + 0.24), sp.getY(j) * 0.1 - 0.13 * Math.max(0, z0) , z0 * (0.3 + 0.1 * Math.sin(x0 * 7)) + 0.16); } sj.computeVertexNormals(); k.mesh(sj, salju, tenda, [0, 0.04, 0]);
      isi(b, D, W); rapat(b); rapat(tenda); return { g, b, tenda, at };
    };
    /* kue jahe manusia dan hati */
    const jahe = (p, x, y, z, s, rz = 0) => { const g = k.group(p, [x, y, z]); g.scale.setScalar(s); g.rotation.z = rz; const c = '#b86f34', disk = (R, X, Y, col, d = 0.09, zz = 0, m = 8) => { const o = k.cyl(R, R, d, col, g, [X, Y, zz], m); o.rotation.x = PI / 2; return o; }; disk(0.2, 0, 0.36, c); const bd = rb(0.28, 0.4, 0.09, 0.04, c, g, [0, 0.05, 0]); bd.castShadow = true; for (const q of [-1, 1]) { const l = rb(0.34, 0.15, 0.09, 0.04, c, g, [q * 0.22, 0.13, 0]); l.rotation.z = q * 0.3; const m = rb(0.16, 0.32, 0.09, 0.04, c, g, [q * 0.12, -0.24, 0]); m.rotation.z = q * 0.22; disk(0.024, q * 0.07, 0.4, '#fff6e6', 0.02, 0.05, 8); k.box(0.12, 0.03, 0.02, '#fff6e6', g, [q * 0.32, 0.17, 0.05]).rotation.z = q * 0.3 + PI / 2; k.box(0.13, 0.03, 0.02, '#fff6e6', g, [q * 0.15, -0.33, 0.05]).rotation.z = q * 0.22; } for (const y0 of [0.14, 0]) disk(0.03, 0, y0, bata, 0.03, 0.05, 8); const sn = k.mesh(new T.TorusGeometry(0.08, 0.014, 3, 6, 2.4), '#fff6e6', g, [0, 0.35, 0.05]); sn.rotation.z = PI + 0.37; return g; };
    const hatiB = new T.Shape(); hatiB.moveTo(0, -0.2); hatiB.bezierCurveTo(-0.32, 0.02, -0.2, 0.26, 0, 0.12); hatiB.bezierCurveTo(0.2, 0.26, 0.32, 0.02, 0, -0.2);
    const isiJahe = (b, D) => {
      for (let i = 0; i < 5; i++) { const X = -0.96 + i * 0.48; k.cyl(0.008, 0.008, 0.3, krem, b, [X, 1.95, D / 2 + 0.02], 4); if (i % 2) k.cut(hatiB, 0.06, '#c57a3a', b, [X, 1.64, D / 2 + 0.02], 0.015).scale.setScalar(0.95); else jahe(b, X, 1.6, D / 2 + 0.02, 0.5, (i - 2) * 0.04); if (i % 2) k.mesh(new T.TorusGeometry(0.07, 0.014, 4, 12), '#fff6e6', b, [X, 1.67, D / 2 + 0.07]); }
      for (let i = 0; i < 4; i++) { const g = k.group(b, [-0.86 + i * 0.57, 0.93, D / 2 - 0.1]); g.rotation.x = -0.75; rb(0.5, 0.36, 0.05, 0.02, i % 2 ? teal : '#d9b98a', g); for (let j = 0; j < 3; j++) if (i % 2) jahe(g, -0.15 + j * 0.15, 0.01, 0.05, 0.32); else k.cyl(0.07, 0.07, 0.05, ['#b86f34', '#f3dcc0', '#8a4a2a'][j], g, [-0.15 + j * 0.15, 0, 0.05], 14).rotation.x = PI / 2; }
      rumahKue(b, 0.55, 1.47, -D / 2 + 0.2, 0.42); rumahKue(b, -0.5, 1.47, -D / 2 + 0.2, 0.34);
    };
    const rumahKue = (p, x, y, z, s) => { const g = k.group(p, [x, y, z]); g.scale.setScalar(s); k.box(0.8, 0.6, 0.6, '#b86f34', g, [0, 0.3, 0]); k.cut([[-0.4, 0], [0.4, 0], [0, 0.42]], 0.6, '#b86f34', g, [0, 0.6, 0]); for (const q of [-1, 1]) k.box(0.68, 0.07, 0.74, '#fff4e4', g, [q * 0.24, 0.84, 0]).rotation.z = -q * 0.81; k.box(0.18, 0.32, 0.03, bata, g, [0, 0.16, 0.31]); };
    const isiBola = (b, D) => {
      const w = [bata, '#dba443', teal, '#e9dcc4', '#7a3f78', '#dba443', bata];
      for (let i = 0; i < 7; i++) { const X = -1.05 + i * 0.35, l = 0.2 + (i % 2) * 0.16; k.cyl(0.007, 0.007, l, krem, b, [X, 2.05 - l / 2, D / 2 + 0.03], 5); k.ball(0.125, k.mat(w[i], { metalness: 0.55, roughness: 0.25 }), b, [X, 1.95 - l, D / 2 + 0.03], 13); k.cyl(0.035, 0.035, 0.045, gold, b, [X, 2.08 - l, D / 2 + 0.03], 8); }
      for (let i = 0; i < 3; i++) { const g = k.group(b, [-0.78 + i * 0.78, 0.93, D / 2 - 0.12]); g.rotation.x = 0.35; rb(0.66, 0.1, 0.44, 0.02, kayu[i], g); for (let j = 0; j < 8; j++) k.ball(0.075, k.mat(w[(i * 2 + j) % 6], { metalness: 0.55, roughness: 0.25 }), g, [-0.23 + (j % 4) * 0.155, 0.1, -0.09 + Math.floor(j / 4) * 0.18], 8); }
      for (const [x, h] of [[-0.75, 0.55], [0.1, 0.7], [0.8, 0.5]]) cemara(b, [x, 1.47, -D / 2 + 0.2], h, 0.2, { tingkat: 2, ruas: 9, salju: 0.6 });
    };
    const isiPermen = (b, D) => {
      for (let i = 0; i < 5; i++) { const X = -0.92 + i * 0.46; k.cyl(0.115, 0.115, 0.26, cat(['#e25a4a', '#f0b84a', '#4fa39a', '#f0e2cc', '#c4638c'][i]), b, [X, 1.04, D / 2 - 0.2], 14); k.cyl(0.12, 0.12, 0.05, gold, b, [X, 1.19, D / 2 - 0.2], 14); const y = 1.5; k.cyl(0.012, 0.012, 0.34, krem, b, [X + 0.2, 1.05, D / 2 + 0.03], 6); const c = k.cyl(0.115, 0.115, 0.035, cat(['#e25a4a', '#4fa39a', '#f0b84a', '#c4638c', '#e25a4a'][i]), b, [X + 0.2, 1.28, D / 2 + 0.03], 18); c.rotation.x = PI / 2; const t1 = k.mesh(new T.TorusGeometry(0.06, 0.013, 3, 10), '#fff6e6', b, [X + 0.2, 1.28, D / 2 + 0.05]); t1.castShadow = false; if (i < 4) { const g = k.group(b, [X + 0.22, 1.72, D / 2 + 0.03]); for (let j = 0; j < 7; j++) { const a = j < 4 ? [0, -0.18 + j * 0.09] : [0.07 - 0.07 * Math.cos((j - 3) * 1.0), 0.13 + 0.07 * Math.sin((j - 3) * 1.0)]; k.ball(0.036, j % 2 ? '#fff6ee' : bata, g, [a[0], a[1], 0], 6); } k.cyl(0.006, 0.006, 0.2, krem, g, [0.07, 0.3, 0], 5); } }
      for (let i = 0; i < 4; i++) rb(0.34, 0.3, 0.2, 0.03, [teal, bata, amber, plum][i], b, [-0.8 + i * 0.52, 1.62, -D / 2 + 0.2]);
    };
    const bara = new T.MeshStandardMaterial({ color: '#ff7a2e', emissive: '#ff4a10', emissiveIntensity: 1.5, roughness: 0.8 });
    const isiKastanye = (b, D) => {
      k.cyl(0.4, 0.34, 0.12, '#2f2a33', b, [-0.45, 0.98, D / 2 - 0.15], 24); k.cyl(0.36, 0.36, 0.03, bara, b, [-0.45, 1.035, D / 2 - 0.15], 24); for (let i = 0; i < 22; i++) { const a = i * 2.4, q = 0.07 * Math.sqrt(i); const m = k.ball(0.055, i % 3 ? '#7a3d20' : '#91502a', b, [-0.45 + Math.cos(a) * q, 1.075, D / 2 - 0.15 + Math.sin(a) * q], 7); m.scale.set(1, 0.8, 1.1); }
      for (let i = 0; i < 5; i++) { const g = k.group(b, [0.22 + i * 0.22, 1.05, D / 2 - 0.1 + (i % 2) * 0.08]); const c = k.cone(0.1, 0.28, i % 2 ? krem : bata, g, null, 14); c.rotation.x = PI; for (let j = 0; j < 4; j++) k.ball(0.045, '#7a3d20', g, [Math.cos(j * 1.6) * 0.045, 0.15 + (j === 3 ? 0.03 : 0), Math.sin(j * 1.6) * 0.045], 6); }
      for (let i = 0; i < 6; i++) k.cyl(0.02 + 0.1, 0.13, 0.24, ['#a8743f', '#8a5534'][i % 2], b, [-0.95 + i * 0.38, 1.6, -D / 2 + 0.2], 12);
    };
    const daftarKios = [kios(-2.05, -1.35, 0.32, 2.3, [bata, krem, '#a86a40'], isiJahe), kios(2.05, -1.35, -0.32, 2.5, [teal, krem, '#a86a40'], isiBola), kios(-5.35, 0.55, 0.62, 2.7, [amber, plum, '#7c4a2e'], isiKastanye), kios(5.35, 0.55, -0.62, 2.85, ['#c9576a', krem, teal], isiPermen)];

    /* ---- warga ---- */
    const warga = (parent, jaket, syal, topi, { tinggi: s = 1, rambut = '#7a4a32', kulit = '#eebf98', tangan = 0, kotakM } = {}) => {
      const g = k.group(parent), b = k.group(g); b.scale.setScalar(s); const J = kain(jaket), S = kain(syal), H = kain(topi);
      for (const q of [-1, 1]) { k.cyl(0.05, 0.05, 0.2, '#3a2f48', b, [q * 0.08, 0.13, 0], 8); const m = k.ball(0.07, '#4a2c22', b, [q * 0.08, 0.05, 0.03], 7); m.scale.set(0.9, 0.7, 1.35); }
      k.lathe([[0.001, 0.2], [0.21, 0.2], [0.225, 0.24], [0.19, 0.42], [0.135, 0.62], [0.09, 0.69], [0.001, 0.7]], J, b, null, 13); for (const y of [0.34, 0.46]) k.ball(0.018, gold, b, [0, y, 0.215 - (y - 0.34) * 0.35], 6);
      k.ball(0.155, kulit, b, [0, 0.83, 0], 13); k.mesh(new T.SphereGeometry(0.166, 10, 5, 0, 6.3, 0, 1.75), rambut, b, [0, 0.835, -0.022]).rotation.x = -0.35; k.mesh(new T.SphereGeometry(0.174, 14, 6, 0, 6.3, 0, 1.45), H, b, [0, 0.87, -0.016]).rotation.x = -0.3; const br = k.mesh(new T.TorusGeometry(0.17, 0.032, 4, 13), S, b, [0, 0.895, -0.012]); br.rotation.x = PI / 2 - 0.3; k.ball(0.055, S, b, [0, 1.06, -0.06], 8);
      for (const q of [-1, 1]) { k.ball(0.017, '#2a1c22', b, [q * 0.055, 0.835, 0.147], 5); const p = k.ball(0.03, '#e58f7a', b, [q * 0.09, 0.79, 0.122], 6); p.scale.z = 0.4; } k.ball(0.022, '#e0a27e', b, [0, 0.805, 0.156], 6);
      k.mesh(new T.TorusGeometry(0.115, 0.05, 5, 12), S, b, [0, 0.695, 0.005]).rotation.x = PI / 2; const e = rb(0.09, 0.28, 0.035, 0.015, S, b, [0.075, 0.55, 0.17]); e.rotation.x = -0.22;
      for (const q of [-1, 1]) { const u = tangan ? [[q * 0.13, 0.6, 0], [q * 0.22, 0.48, 0.08], [q * 0.12, 0.45, 0.24]] : [[q * 0.13, 0.6, 0], [q * 0.23, 0.45, 0.02], [q * 0.25, 0.31, 0.07]]; k.tube(u, 0.052, J, b, 3); k.ball(0.055, S, b, u[2], 6); }
      if (kotakM) { rb(0.24, 0.2, 0.18, 0.02, kotakM, b, [0, 0.47, 0.3]); k.box(0.05, 0.205, 0.185, krem, b, [0, 0.47, 0.3]); } rapat(b); return g;
    };
    const orang = k.group(); const W = [];
    [[-1.0, 0.35, 1.7, bata, krem, teal, { tangan: 1, kotakM: teal }], [-0.5, 0.05, -1.5, teal, amber, plum, { tinggi: 0.72, rambut: '#7a4a2a' }], [0.95, 0.3, -2.7, '#d59a3e', bata, bata, { rambut: '#5c3626', kulit: '#c98f68' }], [1.5, 0.7, 0.45, '#6d3f78', '#5fa39a', krem, { tangan: 1 }], [0.15, 1.25, 0.2, '#2f5f8a', '#e0a53c', bata, { tinggi: 0.74, tangan: 1, kotakM: amber }], [-4.3, 1.9, -2.4, '#c9576a', krem, krem, { rambut: '#5c3626' }], [4.25, 1.95, 2.5, teal, bata, amber, { tangan: 1, kotakM: bata }], [3.6, 2.6, 2.0, '#d59a3e', plum, teal, { tinggi: 0.72 }], [-3.55, 2.7, -2.0, '#4f6f9a', bata, bata, { tinggi: 0.76, kulit: '#c98f68' }]].forEach(([x, z, ry, a, b, c, o], i) => { const g = warga(orang, a, b, c, o); g.position.set(x, 0.02, z); g.rotation.y = ry; W.push([g, x, z, ry, i, 3.3 + i * 0.1]); });
    // penjual di balik meja
    daftarKios.forEach(({ g }, i) => { const p = warga(g, [plum, '#f0dcb8', bata, teal][i], [amber, bata, krem, krem][i], [bata, teal, plum, bata][i], { tinggi: 1.32, tangan: 1, rambut: ['#8a8078', '#7a4a32', '#8a8078', '#5c3626'][i] }); p.position.set([0.5, -0.35, 0.55, -0.4][i], 0.14, -0.05); W.push([p, p.position.x, -0.05, 0, i + 20, -1]); });

    /* ---- bianglala ---- */
    const PB = k.poster ? [3.0, 4.5, -5.6] : k.portrait ? [1.1, 7.1, -6.4] : [6.4, 4.75, -5.2], RB = k.poster ? 3.0 : k.portrait ? 3.35 : 3.3, bng = berdiri(PB[0], PB[2], 2.95), kaki = k.group(bng), poros = k.group(bng, [0, PB[1], 0]), roda = k.group(poros);
    for (const z of [-0.62, 0.62]) { for (const s of [-1, 1]) { const L = Math.hypot(PB[1], 2.1), m = rb(0.2, L, 0.16, 0.05, teal, kaki, [s * 1.05, PB[1] / 2, z]); m.rotation.z = s * Math.atan2(2.1, PB[1]); } rb(2.3, 0.14, 0.14, 0.04, amber, kaki, [0, PB[1] * 0.42, z]); } rb(4.9, 0.22, 2.0, 0.06, '#7c4a2e', kaki, [0, 0.11, 0]); rapat(kaki);
    const nG = 10, titikB = [[], []];
    for (const z of [-0.45, 0.45]) { k.mesh(new T.TorusGeometry(RB, 0.055, 4, 52), cat(krem), roda, [0, 0, z]); k.mesh(new T.TorusGeometry(RB * 0.62, 0.035, 3, 36), cat(amber), roda, [0, 0, z]); for (let i = 0; i < nG; i++) { const a = (i / nG) * 2 * PI, m = k.box(0.05, RB, 0.05, cat(i % 2 ? bata : krem), roda, [Math.cos(a) * RB / 2, Math.sin(a) * RB / 2, z]); m.rotation.z = a - PI / 2; const a2 = a + PI / nG, l = k.box(0.03, RB * 0.4, 0.03, cat(krem), roda, [Math.cos(a2) * RB * 0.8, Math.sin(a2) * RB * 0.8, z]); l.rotation.z = a2 - PI / 2 + 0.5; }
      const c = k.cyl(0.42, 0.42, 0.1, cat(bata), roda, [0, 0, z], 32); c.rotation.x = PI / 2; if (z > 0) { k.star(0.34, gold, roda, [0, 0, z + 0.08]); for (let i = 0; i < 48; i++) { const a = (i / 48) * 2 * PI; titikB[i % 2].push({ p: [Math.cos(a) * RB, Math.sin(a) * RB, z + 0.07], s: 0.06 }); } for (let i = 0; i < nG; i++) for (let j = 1; j < 5; j++) { const a = (i / nG) * 2 * PI; titikB[j % 2].push({ p: [Math.cos(a) * RB * j * 0.2, Math.sin(a) * RB * j * 0.2, z + 0.05], s: 0.045 }); } } }
    k.cyl(0.13, 0.13, 1.5, gold, roda, null, 20).rotation.x = PI / 2; rapat(roda);
    const nyala = [0, 1, 2].map(i => new T.MeshStandardMaterial({ color: ['#ffe0a0', '#ffc46a', '#ffd9c0'][i], emissive: ['#ffb040', '#ff8f2a', '#ff9f60'][i], emissiveIntensity: 1.5, roughness: 0.5 })); titikB.forEach((l, i) => sebar(new T.SphereGeometry(1, 5, 3), nyala[i], l, roda, false));
    const gondola = Array.from({ length: nG }, (_, i) => { const g = k.group(poros), wa = cat([bata, teal, amber, '#7a4a8a', krem][i % 5]); k.lathe([[0.001, -0.95], [0.26, -0.93], [0.36, -0.78], [0.38, -0.52], [0.34, -0.5], [0.001, -0.6]], wa, g, null, 11); k.cone(0.46, 0.26, wa, g, [0, 0.02, 0], 11); k.ball(0.05, gold, g, [0, 0.17, 0], 6); k.mesh(new T.TorusGeometry(0.385, 0.026, 3, 11), gold, g, [0, -0.52, 0]).rotation.x = PI / 2; for (let j = 0; j < 4; j++) k.cyl(0.014, 0.014, 0.5, krem, g, [Math.cos(j * PI / 2 + 0.78) * 0.32, -0.32, Math.sin(j * PI / 2 + 0.78) * 0.32], 4); k.cyl(0.02, 0.02, 1.0, krem, g, [0, 0.02, 0], 6).rotation.x = PI / 2; if (i % 2 === 0) { k.ball(0.1, '#eebf98', g, [0, -0.36, 0], 10); k.mesh(new T.SphereGeometry(0.11, 10, 5, 0, 6.3, 0, 1.4), kain([teal, bata][(i / 2) % 2]), g, [0, -0.34, 0]); } return rapat(g); });

    /* ---- pohon tinggi ---- */
    const PP = k.poster ? [-3.7, -5.0, 6.5] : k.portrait ? [-2.55, -5.4, 9.8] : [-6.1, -4.6, 7.2], phn = berdiri(PP[0], PP[1], k.portrait ? 2.75 : 2.4), HT = PP[2], RT = HT * 0.27; cemara(phn, [0, 0, 0], HT, RT, { tingkat: 7, ruas: k.poster ? 26 : 18, hijau: ['#1f6a5a', '#1a574e'], salju: 0.42, putih: '#e9e6f6' });
    const hs = [[], [], [], []]; for (let i = 0; i < 100; i++) { const p = i / 100, a = i * 2.39996, q = RT * 0.96 * (1 - p) ** 0.88 + 0.1; hs[i % 4].push({ p: [Math.cos(a) * q, HT * (0.14 + p * 0.77), Math.sin(a) * q], s: (i % 4 > 1 ? 0.1 : 0.065) * (1 - p * 0.35) }); } rapat(phn); sebar(new T.SphereGeometry(1, 5, 3), nyala[0], hs[0], phn, false); sebar(new T.SphereGeometry(1, 5, 3), nyala[1], hs[1], phn, false); sebar(new T.SphereGeometry(1, 8, 5), cat(bata), hs[2], phn); sebar(new T.SphereGeometry(1, 8, 5), gold, hs[3], phn);
    const bint = k.star(0.42, k.glow('#e9a02c', 0.55), phn, [0, HT + 0.25, 0]); const bh = k.halo('#ffc25a', 3, phn, [0, HT + 0.25, 0], 0.45);

    /* ---- rumah kota di pojok jaring-jaring ---- */
    const rumah = (x, z, w, t, d, warna, atap, ry, at) => { const g = berdiri(x, z, at, ry, -0.08); k.box(w, t, d, warna, g, [0, t / 2, 0]); k.cut([[-w / 2, 0], [w / 2, 0], [0, w * 0.62]], d, warna, g, [0, t, 0]); const L = Math.hypot(w / 2, w * 0.62) + 0.25, a = Math.atan2(w * 0.62, w / 2); for (const s of [-1, 1]) { const m = rb(L, 0.1, d + 0.4, 0.04, atap, g, [s * (w / 4 + 0.06), t + w * 0.3, 0]); m.rotation.z = -s * a; const n = rb(L * 0.96, 0.17, d + 0.46, 0.08, salju, g, [s * (w / 4 + 0.13), t + w * 0.3 + 0.12, 0]); n.rotation.z = -s * a; }
      for (const y of [0.02, 0.5, 0.98]) k.box(w + 0.05, 0.09, 0.06, '#5a3226', g, [0, t * y, d / 2]); for (const X of [-0.5, 0, 0.5]) k.box(0.09, t, 0.06, '#5a3226', g, [X * w, t / 2, d / 2]); for (const y of [0.27, 0.75]) for (const X of [-0.25, 0.25]) { k.box(w * 0.24, t * 0.24, 0.05, kaca, g, [X * w, t * y, d / 2 + 0.02]); k.box(0.04, t * 0.24, 0.05, krem, g, [X * w, t * y, d / 2 + 0.04]); k.box(w * 0.24, 0.04, 0.05, krem, g, [X * w, t * y, d / 2 + 0.04]); rb(w * 0.3, 0.07, 0.16, 0.03, salju, g, [X * w, t * (y - 0.125) - 0.02, d / 2 + 0.06]); } k.box(0.34, 0.9, 0.34, '#8a4a3c', g, [w * 0.28, t + w * 0.5, 0]); rb(0.42, 0.14, 0.42, 0.06, salju, g, [w * 0.28, t + w * 0.5 + 0.48, 0]); rapat(g); };
    [[-4.6, -8.2, 2.3, 3.4, 2, '#c98a5a', '#5a2a3c', 0.18], [-7.4, -7.3, 2.5, 2.9, 2, '#5f8f92', '#4a2348', 0.35], [-10.2, -5.2, 2.6, 3.6, 2, '#d8b98a', '#7a2f38', 0.7], [4.6, -8.8, 2.4, 3.2, 2, '#b8646a', '#4a2348', -0.15], [7.6, -8.4, 2.5, 3.7, 2, '#d8b98a', '#5a2a3c', -0.3], [10.6, -5.6, 2.6, 3.0, 2, '#6f8f82', '#7a2f38', -0.7], [-1.6, -10.4, 2.4, 3.3, 2, '#8a6a9a', '#5a2a3c', 0.05], [1.5, -10.6, 2.3, 3.8, 2, '#d59a5a', '#4a2348', 0]].forEach((a, i) => rumah(...a, 2.75 + (i % 3) * 0.12 + (i > 5 ? 0.35 : 0)));
    const gunduk = [], pinggirT = k.group(); for (let i = 0; i < 30; i++) { const a = (i / 30) * 2 * PI + r() * 0.2, q = 13.5 + r() * 15; gunduk.push({ p: [Math.cos(a) * q, -0.25, Math.sin(a) * q - 3], s: [1.6 + r() * 2.6, 0.45 + r() * 0.6, 1.3 + r() * 1.8], r: [0, r() * 3, 0] }); } for (const [x, z] of [[-3.6, 3.7], [3.7, 3.6], [-8, 4.4], [8.2, 5], [-3.3, -3.4], [3.4, -3.5], [-5, 6.5], [5.2, 6.8]]) gunduk.push({ p: [x, -0.15, z], s: [1.1, 0.32, 0.9] });
    sebar(new T.SphereGeometry(1, 10, 4, 0, 2 * PI, 0, PI * 0.55), new T.MeshStandardMaterial({ color: '#cfc0e0', roughness: 0.95 }), gunduk, pinggirT); for (let i = 0; i < 12; i++) { const a = PI * (0.98 + (i / 11) * 1.04), q = 17 + (i % 3) * 3.2, h = 3 + (i % 4) * 0.8; cemara(pinggirT, [Math.cos(a) * q, -0.1, Math.sin(a) * q], h, h * 0.33, { tingkat: 3, ruas: 7, hijau: ['#3a5f72', '#33546a'], putih: '#d5c8e4' }); } rapat(pinggirT);
    const semak = k.group(); for (const [x, z, h] of [[-9.2, 0.2, 2.6], [9.3, 0.4, 2.8], [-8.6, 3.8, 2.0], [8.7, 4.1, 2.1], [-4.2, 4.3, 1.5], [4.3, 4.5, 1.4]]) cemara(semak, [x, -0.1, z], h, h * 0.32, { tingkat: 4, ruas: 9, hijau: ['#2a6a66', '#235a5a'], putih: '#e9e6f6' }); rapat(semak);

    /* ---- untaian lampu ---- */
    const cahayaT = k.canvasTex(64, 64, (c, w) => lembut(c, 32, 32, 32, '#ffffff', 1)), sinar = (daftar, besar, warna, parent, op = 0.5) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(daftar.flat(), 3)); const p = new T.Points(g, new T.PointsMaterial({ map: cahayaT, color: warna, size: besar, transparent: true, opacity: op, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false, fog: false })); parent.add(p); p.frustumCulled = false; return p; };
    const kabel = k.group(), lampuK = [[], [], []], sinarK = [], untai = (a, b, turun, n) => { const pts = Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [k.lerp(a[0], b[0], u), k.lerp(a[1], b[1], u) - turun * 4 * u * (1 - u), k.lerp(a[2], b[2], u)]; }); k.tube(pts, 0.014, '#2a1a30', kabel, 10).castShadow = false; for (let i = 1; i < n; i++) { const u = i / n, p = [k.lerp(a[0], b[0], u), k.lerp(a[1], b[1], u) - turun * 4 * u * (1 - u) - 0.09, k.lerp(a[2], b[2], u)]; lampuK[(sinarK.length) % 3].push({ p, s: [0.065, 0.085, 0.065] }); sinarK.push(p); } };
    const selesaiKabel = () => { rapat(kabel); lampuK.forEach((l, i) => sebar(new T.SphereGeometry(1, 6, 4), nyala[i], l, kabel, false)); sinar(sinarK, 0.75, '#ff9d3c', kabel, 0.42); };
    for (const { g } of daftarKios) { const l = [], s = []; for (let i = 0; i < 9; i++) { const p = [-1.3 + i * 0.325, 1.84 - (i % 2) * 0.03, 1.12]; l.push({ p, s: 0.05 }); s.push(p); } sebar(new T.SphereGeometry(1, 5, 3), nyala[0], l, g, false); sinar(s, 0.5, '#ff9d3c', g, 0.4); }
    sinar(titikB.flat().map(q => q.p), 0.42, '#ff9a48', roda, 0.4);
    const uap = Array.from({ length: 5 }, () => k.halo('#e8c8d8', 0.6, daftarKios[2].g, [0, 0, 0], 0));
    const lampuTitik = [k.bulb('#ff9d4a', 5, 7, k.scene, [0, 2.0, 0.2]), k.bulb('#ff9a48', 4, 6, k.scene, [-4.6, 1.9, 1.7]), k.bulb('#ff9a58', 4, 6, k.scene, [4.6, 1.9, 1.7])];

    const hidup = t => {
      roda.rotation.z = -t * 0.22; gondola.forEach((g, i) => { const a = (i / nG) * 2 * PI - t * 0.22; g.position.set(Math.cos(a) * RB, Math.sin(a) * RB, 0); g.rotation.z = 0.06 * Math.sin(t * 1.3 + i); });
      nyala.forEach((m, i) => (m.emissiveIntensity = 1.5 + 0.7 * Math.sin(t * 2.6 + i * 2.1))); kaca.emissiveIntensity = 1.2 + 0.08 * Math.sin(t * 2); bara.emissiveIntensity = 1.4 + 0.5 * Math.sin(t * 3.7) * Math.sin(t * 2.3); bint.rotation.y = 0.5 * Math.sin(t * 0.8); bh.material.opacity = 0.42 + 0.08 * Math.sin(t * 2);
      W.forEach(([g, x, z, ry, i]) => { g.rotation.y = ry + 0.22 * Math.sin(t * 0.7 + i * 2.2); g.rotation.z = 0.025 * Math.sin(t * 1.6 + i); g.children[0].position.y = 0.035 * Math.abs(Math.sin(t * 2.2 + i * 1.3)); });
      uap.forEach((s, i) => { const p = (((t * 0.35 + i / 5) % 1) + 1) % 1; s.position.set(-0.45 + 0.1 * Math.sin(p * 5 + i), 1.15 + p * 0.85, 0.5 + p * 0.1); s.scale.setScalar(0.25 + p * 0.6); s.material.opacity = 0.3 * Math.sin(p * PI); });
    };
    /* bangunan dan kios bangkit seperti lipatan kertas */
    const bangkit = t => {
      const { seg, E } = k; for (const [g, at] of muncul) { const p = seg(t, at, at + 1.0, E.spring), q = seg(t, at + 0.15, at + 0.75, E.io); g.visible = t > at; g.rotation.x = -(PI / 2) * (1 - p); g.scale.set(0.55 + 0.45 * q, 1, Math.max(0.02, q)); }
      daftarKios.forEach(({ tenda, at }) => { tenda.rotation.x = -1.95 * (1 - seg(t, at + 0.75, at + 1.7, E.spring)); }); W.forEach(([g, , , , , at]) => { if (at > 0) { g.scale.setScalar(Math.max(0.001, seg(t, at, at + 0.6, E.back))); g.visible = t > at; } }); semak.scale.setScalar(Math.max(0.001, seg(t, 2.3, 3.2, E.back)));
    };
    return { A, kotak, lipat, bangkit, hidup, untai, selesaiKabel, kabel, nyala, sinar, gold, salju, lampuTitik, kayu };
  };

  Kartu.register({
    id: 'pasarmalam', name: 'Pasar Malam Natal', opening: 'Kotak terbuka rata, pasar berdiri dari lipatannya', tune: 'joy', bg: '#2c1838', img: 'img/pasarmalam.jpg',
    defaults: { to: 'Untuk geng kosan', message: 'Yuk, jajan kue jahe, naik bianglala, lalu pulang dengan perut kenyang. Selamat Natal, kalian semua!', from: 'Dari Nando yang traktir' },
    cover(c, w) {
      c.textAlign = 'center'; c.shadowColor = 'rgba(28,10,40,.9)'; c.shadowBlur = 14; c.shadowOffsetY = 3; c.fillStyle = '#ffe9c2'; c.font = '700 64px "Grandstander", sans-serif'; c.fillText('Natal Meriah', w / 2, 94); c.shadowBlur = 8; c.fillStyle = '#ffc061'; c.font = '500 25px "Grandstander", sans-serif'; c.fillText('di pasar malam', w / 2, 131);
    },
    poster(k) {
      k.poster = true; const d = rakit(k); d.lipat(9); d.bangkit(9); d.hidup(1.4); d.untai([-7, 4.4, 2], [0.2, 4.3, -2.2], 0.7, 16); d.untai([0.2, 4.3, -2.2], [6, 4.6, 1], 0.6, 14); d.selesaiKabel(); k.snow(160, [10, 9, 8], [-1, 4, 2], { dot: 0.07 });
      return { shots: [{ t: 0, look: [-0.55, 3.75, -1], dir: [0.1, 0.05, 1], fit: [6.5, 9.1] }], update() { } };
    },
    build(k) {
      const PI = Math.PI, { seg, E, portrait } = k, d = rakit(k), { T, cat, rapat, kain } = d.A, MW = portrait ? 5.0 : 4.55, MH = portrait ? 3.6 : 3.45, by = portrait ? 3.0 : 2.75, Z = 2.75, atasP = by + MH + 0.15, XP = MW / 2 + 0.32;
      /* ---- gapura pasar ---- */
      const gapura = k.group(k.scene, [0, 0, Z]), tiang = k.group(gapura);
      for (const s of [-1, 1]) { k.rbox(0.34, atasP, 0.34, 0.06, '#7a452c', tiang, [s * XP, atasP / 2, 0]); k.rbox(0.62, 0.5, 0.62, 0.08, teal, tiang, [s * XP, 0.27, 0]); k.rbox(0.68, 0.12, 0.68, 0.05, d.salju, tiang, [s * XP, 0.56, 0]); for (let i = 0; i < 9; i++) { const q = k.mesh(new T.TorusGeometry(0.25, 0.045, 5, 10), kain(i % 2 ? '#2a7a5e' : '#1f6350'), tiang, [s * XP, 0.85 + i * (atasP - 1.1) / 8.6, 0]); q.rotation.set(PI / 2 + 0.35 * s, 0, 0); } k.ball(0.27, cat(bata), tiang, [s * XP, atasP + 0.26, 0], 18); k.cyl(0.1, 0.12, 0.08, d.gold, tiang, [s * XP, atasP + 0.03, 0], 16); }
      const lengkung = new T.Shape(), hw = MW / 2 + 0.2; lengkung.moveTo(-hw, 0); lengkung.lineTo(hw, 0); lengkung.lineTo(hw, 0.12); lengkung.quadraticCurveTo(0, 1.25, -hw, 0.12); k.cut(lengkung, 0.22, plum, tiang, [0, atasP - 0.02, 0], 0.04);
      const pinggir = u => [k.lerp(-hw, hw, u), atasP + 0.1 + 0.565 * 4 * u * (1 - u), 0]; const pt = Array.from({ length: 17 }, (_, i) => pinggir(i / 16)); k.tube(pt.map(p => [p[0], p[1] + 0.05, 0]), 0.13, d.salju, tiang, 24).scale.set(1, 1, 1); k.tube(pt.map(p => [p[0], p[1] - 0.07, 0.15]), 0.035, d.gold, tiang, 24);
      k.star(0.32, d.gold, tiang, [0, atasP + 0.33, 0.17]); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const l = k.mesh(new T.SphereGeometry(0.2, 9, 5), cat('#2a7a5e'), tiang, [s * (0.55 + i * 0.3), atasP + 0.24 - i * 0.05, 0.16]); l.scale.set(1, 0.42, 0.3); l.rotation.z = s * (i % 2 ? 0.5 : -0.3); k.ball(0.06, cat(bata), tiang, [s * (0.5 + i * 0.32), atasP + 0.12, 0.2], 9); } rapat(tiang);
      const papan = k.group(gapura, [0, atasP - 0.05, 0.02]), isiP = k.group(papan, [0, -MH / 2 - 0.05, 0]); k.rbox(MW + 0.28, MH + 0.24, 0.16, 0.06, '#8a5030', isiP); k.rbox(MW + 0.1, MH + 0.08, 0.2, 0.05, d.gold, isiP); rapat(isiP);
      k.message(MW, MH, { px: 1500, bg: '#fdf0d5', radius: 0.025, ink: '#3a1d36', accent: '#a5272f', pad: 0.11, decor(c, w, h) { c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); const n = 18; for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? '#1f6f72' : '#f1cf97'; c.beginPath(); c.arc((i + 0.5) * w / n, 0, w / n / 2, 0, PI); c.fill(); c.fillStyle = i % 2 ? '#b8322f' : '#f1cf97'; c.beginPath(); c.arc((i + 0.5) * w / n, h, w / n / 2, PI, 0); c.fill(); } c.restore(); c.strokeStyle = '#d49a3f'; c.lineWidth = 5; c.strokeRect(26, w / n * 0.72, w - 52, h - w / n * 1.44); } }, isiP, [0, 0, 0.108]).material.fog = false;
      // lampu berjalan di bingkai papan
      const tl = [[], [], []], sm = [], keliling = 2 * (MW + MH), nL = 48; for (let i = 0; i < nL; i++) { let q = (i / nL) * keliling, x, y; if (q < MW) [x, y] = [-MW / 2 + q, MH / 2]; else if ((q -= MW) < MH) [x, y] = [MW / 2, MH / 2 - q]; else if ((q -= MH) < MW) [x, y] = [MW / 2 - q, -MH / 2]; else [x, y] = [-MW / 2, -MH / 2 + q - MW]; const p = [x * (1 + 0.16 / MW), y * (1 + 0.14 / MH), 0.11]; tl[i % 3].push({ p, s: 0.06 }); sm.push(p); } tl.forEach((l, i) => d.A.sebar(new T.SphereGeometry(1, 6, 4), d.nyala[i], l, isiP, false)); d.sinar(sm, 0.4, '#ff9d3c', isiP, 0.32);
      for (const s of [-1, 1]) { d.untai([s * XP, atasP, Z], [s * 8.6, atasP - 0.6, -1.5], 0.95, 15); d.untai([s * XP, atasP, Z], [s * 2.0, 5.0, -8], 0.9, 16); d.untai([s * XP, 2.55, Z], [s * 3.4, 2.75, -1.6], 0.25, 9); } d.selesaiKabel(); for (const s of [-1, 1]) k.cyl(0.05, 0.07, atasP - 0.5, '#5a3226', d.kabel, [s * 8.6, (atasP - 0.6) / 2, -1.5], 8);
      const salju = k.snow(360, [20, 13, 16], [0, 5.5, 1], { dot: 0.085 }), awal = { look: [0, 3.5, 2.55], dir: [0, 0, 1], fit: [5.3, 7.4] };
      return {
        duration: 8, sway: 0.06,
        shots: [{ t: 0, ...awal }, { t: 0.75, ...awal }, { t: 2.3, look: [0, 2.6, 0.5], dir: [0.62, 0.5, 1], fit: [12.5, 13] }, { t: 3.9, look: [0, 1.9, -0.6], dir: [0.42, 0.36, 1], fit: [12, 8.4] }, { t: 5.5, look: [-0.3, 1.25, -1], dir: [-0.16, 0.13, 1], fit: [4.6, 3.7], ease: E.sine }, { t: 5.8, look: [-0.2, 1.3, -1], dir: [-0.12, 0.13, 1], fit: [4.6, 3.8], ease: E.lin },
          portrait ? { t: 8, look: [0, 4.5, 2.6], dir: [0, 0.1, 1], fit: [6.6, 10.4] } : { t: 8, look: [0, 3.5, 2.6], dir: [0, 0.1, 1], fit: [11.2, 7.75] }],
        update(t) {
          d.lipat(t); d.bangkit(t); d.hidup(t); d.kotak.position.y = 0; d.kotak.rotation.z = 0.012 * Math.sin(t * 22) * seg(t, 0.75, 1.0) * (1 - seg(t, 1.0, 1.4));
          tiang.visible = t > 4.6; tiang.scale.y = Math.max(0.01, seg(t, 4.6, 5.6, E.back)); papan.visible = t > 5.4; papan.rotation.x = 1.62 * (1 - seg(t, 6.0, 7.5, E.spring)) + 0.008 * Math.sin(t * 1.2); papan.scale.x = Math.max(0.01, seg(t, 5.4, 6.0, E.out));
          const l = seg(t, 5.6, 7.2, E.sine); d.kabel.visible = l > 0; d.kabel.children.forEach(m => { if (m.isInstancedMesh) m.count = Math.floor((m.userData.n = m.userData.n || m.count) * l); else if (m.isPoints) m.material.opacity = 0.42 * l; });
          d.lampuTitik.forEach((b, i) => (b.intensity = (i ? 4 : 5) * seg(t, 2.9, 4.2))); salju.material.opacity = 0.9 * seg(t, 1.5, 3);
        }
      };
    }
  });
})();
