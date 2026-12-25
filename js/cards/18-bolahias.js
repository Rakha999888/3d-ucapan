/* Dunia Dalam Bola Hias: sampul menggulung menjadi bola merah-emas, juring depannya merekah, dan dunia musim dingin kecil terlihat di dalamnya. */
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

  const R = 2, V0 = 0.4, YT = -0.61;                      // jari-jari bola, garis belah, tinggi tanah di dalam bola
  const emas = '#d9a13a';

  /* pola bola hias, dibentangkan rata (u keliling, v dari bawah ke atas) */
  const pola = (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#8d0b16'); g.addColorStop(0.45, '#c1121f'); g.addColorStop(1, '#75060f'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    const Y = v => (1 - v) * h, pita = (v, t, warna = '#e8b54d') => { c.fillStyle = warna; c.fillRect(0, Y(v) - t / 2, w, t); };
    for (let i = 0; i < 48; i++) { c.fillStyle = i % 2 ? 'rgba(80,0,8,.28)' : 'rgba(255,120,110,.10)'; c.fillRect((i * w) / 48, 0, w / 48, Y(0.76)); c.fillRect((i * w) / 48, Y(0.3), w / 48, h); }
    pita(0.76, 14); pita(0.735, 5); pita(0.3, 14); pita(0.325, 5); pita(0.455, 6); pita(0.665, 6);
    const n = 16; c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) * w) / n, y = Y(0.56), s = i % 2 ? 0.72 : 1; c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#f3cf78'; c.lineWidth = 6;
      for (let a = 0; a < 6; a++) { c.save(); c.rotate((a * Math.PI) / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -52); for (const [q, l] of [[22, 13], [36, 15]]) { c.moveTo(-l, -q - l); c.lineTo(0, -q); c.lineTo(l, -q - l); } c.stroke(); c.restore(); } c.restore();
      for (const v of [0.7, 0.365]) for (let j = 0; j < 4; j++) { c.fillStyle = '#f0c766'; c.beginPath(); const X = ((i + j / 4) * w) / n; c.arc(X, Y(v), j % 2 ? 5 : 9, 0, 7); c.fill(); }
    }
  };
  /* dinding dalam: malam musim dingin */
  const malam = L => (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h * 0.62); g.addColorStop(0, '#0b1a3f'); g.addColorStop(0.5, '#1d3a72'); g.addColorStop(0.8, '#5d6da6'); g.addColorStop(1, '#e2a08f'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    let s = 9; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(255,244,214,${0.4 + r() * 0.6})`; c.beginPath(); c.arc(r() * w, r() * h * 0.42, 0.8 + r() * 2, 0, 7); c.fill(); }
    L(c, w * 0.485, h * 0.32, 130, '#ffe9b8', 0.5); c.fillStyle = '#fff1cd'; c.beginPath(); c.ellipse(w * 0.485, h * 0.32, 40, 33, 0, 0, 7); c.fill(); c.fillStyle = '#e9d3a4'; for (const [x, y, q] of [[-10, -8, 8], [9, 6, 6], [-4, 13, 5]]) { c.beginPath(); c.arc(w * 0.485 + x, h * 0.32 + y, q, 0, 7); c.fill(); }
    for (const [y, a, col] of [[0.5, 34, '#8f9cc8'], [0.545, 26, '#6d80b4'], [0.585, 16, '#dfe8fa']]) { c.fillStyle = col; c.beginPath(); c.moveTo(0, h); for (let x = 0; x <= w; x += 8) c.lineTo(x, h * y + Math.sin(x * 0.0123 + y * 40) * a + Math.sin(x * 0.031 + y * 9) * a * 0.5); c.lineTo(w, h); c.fill(); }
    c.fillStyle = '#3b5588'; for (let i = 0; i < 90; i++) { const x = (i / 90) * w, t = 18 + r() * 34, y = h * 0.575; c.beginPath(); c.moveTo(x - t * 0.3, y); c.lineTo(x, y - t); c.lineTo(x + t * 0.3, y); c.fill(); }
  };

  const rakit = k => {
    const A = alat(k), { T, kain, cat, rapat, sebar, lembut } = A, r = k.rng(18), gold = k.mat(emas, { metalness: 1, roughness: 0.24 });
    k.light({ key: '#fff0d8', power: 2.6, from: [-5, 8, 9], sky: '#cfe2dc', ground: '#5a2a20', fill: 0.75, size: 7, env: 0.62, map: 2048 });
    k.scene.background = new T.Color('#0c211c'); k.scene.fog = new T.Fog('#12302a', 16, 46);
    A.pantul((c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5c7a70'); g.addColorStop(0.5, '#23463d'); g.addColorStop(1, '#26100c'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#ffffff'; c.beginPath(); c.roundRect(w * 0.6, h * 0.1, w * 0.13, h * 0.3, 12); c.fill(); c.fillStyle = '#ffd9a0'; c.fillRect(w * 0.93, h * 0.2, w * 0.03, h * 0.38); c.fillStyle = '#ffe9cf'; c.fillRect(w * 0.18, h * 0.12, w * 0.12, h * 0.2); for (let i = 0; i < 60; i++) lembut(c, r() * w, h * (0.35 + r() * 0.5), 8 + r() * 16, ['#ffb14a', '#ffe2a0', '#ff6a4a'][i % 3], 1); });
    A.kubah(2048, 1024, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0b2620'); g.addColorStop(0.5, '#1d4d3f'); g.addColorStop(1, '#0a1b17'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) lembut(c, r() * w, h * (0.2 + r() * 0.6), 60 + r() * 120, i % 2 ? '#2f7059' : '#0c2a23', 0.5);
      const cakram = (x, y, q, warna, a) => { const d = c.createRadialGradient(x, y, 0, x, y, q), v = new T.Color(warna).getStyle().slice(4, -1); d.addColorStop(0, `rgba(${v},${a * 0.6})`); d.addColorStop(0.72, `rgba(${v},${a})`); d.addColorStop(1, `rgba(${v},0)`); c.fillStyle = d; c.fillRect(x - q, y - q, 2 * q, 2 * q); };
      for (let i = 0; i < 520; i++) { const y = h * (0.5 + (r() - 0.5) * (0.2 + r() * 0.5)); cakram(r() * w, y, 5 + r() ** 2 * 15, ['#ffbe60', '#ffe0a0', '#ff7a54', '#ffcf80', '#8fd0a8'][i % 5], 0.1 + r() * 0.36); }
      const g2 = c.createLinearGradient(0, h * 0.52, 0, h * 0.7); g2.addColorStop(0, 'rgba(6,22,18,0)'); g2.addColorStop(1, 'rgba(6,22,18,.82)'); c.fillStyle = g2; c.fillRect(0, h * 0.52, w, h);
    });

    /* ---- dahan pinus ---- */
    const dahan = k.group(), jarum = [], kayu = [], saljuD = [], N = new T.Vector3();
    const ranting = (pts, tebal, rapatnya, pj) => {
      const cv = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), L = cv.getLength(), n = Math.floor(L * rapatnya); kayu.push([cv, tebal, L]);
      for (let i = 0; i < n; i++) { const u = (i + r()) / n, p = cv.getPoint(u), tg = cv.getTangent(u), a = r() * 6.283; N.set(Math.cos(a), Math.sin(a), Math.sin(a * 1.7)).cross(tg).normalize(); const arah = tg.clone().multiplyScalar(0.55 + r() * 0.4).add(N).normalize(), s = pj * (0.75 + r() * 0.5) * (1 - 0.35 * u * u); jarum.push({ p: p.addScaledVector(arah, 0.2 * s).toArray(), arah, s: [1, s, 1], c: ['#2f7a55', '#25644a', '#3f8f63', '#1d5440', '#5aa172'][Math.floor(r() * 5)] }); }
      const m = Math.floor(L * 4); for (let i = 0; i < m; i++) { const u = (i + 0.5) / m; if (r() < 0.25) continue; const p = cv.getPoint(u); saljuD.push({ p: [p.x + (r() - 0.5) * 0.1, p.y + 0.13 + tebal * 0.6, p.z + (r() - 0.5) * 0.12], s: [0.1 + r() * 0.12, 0.05 + r() * 0.04, 0.1 + r() * 0.1] }); }
      return cv;
    };
    const utama = ranting([[-8.5, 4.7, -1.6], [-5, 4.25, -0.9], [-1.6, 3.75, -0.25], [1.4, 3.7, 0], [4.4, 3.95, -0.2], [8.2, 3.5, -0.9]], 0.15, 86, 1.18);
    for (let i = 0; i < 17; i++) { const u = 0.05 + (i / 17) * 0.93, p = utama.getPoint(u), tg = utama.getTangent(u), s = i % 2 ? 1 : -1, l = 1.25 + r() * 0.75; ranting([p.toArray(), [p.x + tg.x * l * 0.5, p.y + 0.12 + r() * 0.12 + (i % 3 === 0 ? 0.35 : 0), p.z + s * l * 0.4], [p.x + tg.x * l * 1.05, p.y - 0.02 + (i % 3 === 0 ? 0.6 : -0.12), p.z + s * l * 0.8]], 0.045, 88, 0.98); }
    for (const [cv, tb] of kayu) k.mesh(new T.TubeGeometry(cv, tb > 0.1 ? 60 : 8, tb, tb > 0.1 ? 10 : 6), k.mat('#6a4530', { roughness: 0.95 }), dahan);
    rapat(dahan);
    const jg = new T.ConeGeometry(0.022, 0.44, 3, 1, true).toNonIndexed(), jp = new T.BufferGeometry(); // buang segitiga kosong di pucuk
    for (const [nm, q] of [['position', 3], ['normal', 3]]) { const a = [], b = jg.attributes[nm].array; for (let i = 0; i < 18; i += 3) { const p = jg.attributes.position, luas = new T.Vector3().fromBufferAttribute(p, i).distanceTo(new T.Vector3().fromBufferAttribute(p, i + 1)) * new T.Vector3().fromBufferAttribute(p, i + 1).distanceTo(new T.Vector3().fromBufferAttribute(p, i + 2)) * new T.Vector3().fromBufferAttribute(p, i).distanceTo(new T.Vector3().fromBufferAttribute(p, i + 2)); if (luas > 1e-9) a.push(...b.slice(i * q, (i + 3) * q)); } jp.setAttribute(nm, new T.Float32BufferAttribute(a, q)); }
    sebar(jp, k.mat('#ffffff', { roughness: 0.55, side: T.DoubleSide }), jarum, dahan);
    sebar(new T.SphereGeometry(1, 7, 4), k.mat('#f3f7ff', { roughness: 0.8 }), saljuD, dahan);
    // lampu kecil, buah merah, bola kecil
    const lampu = [0, 1, 2].map(i => new T.MeshStandardMaterial({ color: '#ffd890', emissive: '#ffab3d', emissiveIntensity: 1.4, roughness: 0.4 })), kilau = [], titik = [[], [], []];
    for (let i = 0; i < 27; i++) { const p = utama.getPoint(0.04 + (i / 27) * 0.93); p.y += -0.24 - 0.1 * Math.sin(i * 1.9); p.z += 0.42 + 0.22 * Math.sin(i * 2.7); titik[i % 3].push({ p: p.toArray(), s: [0.065, 0.09, 0.065] }); if (i % 2 === 0) kilau.push([k.halo('#ffa840', 0.8, dahan, p.toArray(), 0.4), i]); }
    titik.forEach((l, i) => sebar(new T.SphereGeometry(1, 8, 5), lampu[i], l, dahan, false));
    const hiasan = [[-5.6, -0.5, 0.42, '#d8a441', 0.9], [-3.35, 0.4, 0.34, '#f0e2c6', 0.6], [2.9, 0.45, 0.3, '#d8a441', 0.55], [8.0, 0.1, 0.46, '#2f7f78', 0.8], [-7.3, -0.6, 0.4, '#b3121f', 0.7]].map(([x, z, q, warna, tali], i) => {
      let u = 0; while (utama.getPoint(u).x < x) u += 0.005; const y = utama.getPoint(u).y, g = k.group(dahan, [x, y, z]); k.cyl(0.012, 0.012, tali, emas, g, [0, -tali / 2, 0], 6);
      k.ball(q, k.mat(warna, { metalness: 0.75, roughness: 0.22 }), g, [0, -tali - q, 0], 24); k.cyl(q * 0.24, q * 0.26, q * 0.24, gold, g, [0, -tali + 0.02, 0], 16); k.mesh(new T.TorusGeometry(q, q * 0.045, 5, 30), gold, g, [0, -tali - q, 0]).rotation.x = Math.PI / 2; return [rapat(g), i];
    });
    for (const [x, z, a] of [[-1.9, 0.75, 0.3], [1.55, 0.7, -0.4], [4.9, 0.7, 0.2]]) { const g = k.group(dahan, [x, 3.72 + Math.abs(x) * 0.03, z]); g.rotation.z = a; // runjung pinus
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const q = 0.21 * Math.sin(0.5 + i * 0.32), b = (j / 8) * 6.283 + i * 0.35, m = k.mesh(new T.SphereGeometry(0.075, 5, 4), i % 2 ? '#8a5a38' : '#a06c44', g, [Math.cos(b) * q, -0.1 - i * 0.07, Math.sin(b) * q]); m.scale.set(1, 0.45, 1); }
      for (let j = 0; j < 3; j++) k.ball(0.09, cat('#c3202a'), g, [0.24 + j * 0.13, 0.05 - (j % 2) * 0.13, 0.12], 14); rapat(g); }

    /* ---- bola: lembaran yang menggulung. Tampak depan = sampul, belakang = pola merah-emas ---- */
    const bandul = k.group(k.scene, [0, 3.5, 0]), bola = k.group(bandul, [0, -3.5, 0]), putar = k.group(bola);
    const kulitLuar = new T.MeshPhysicalMaterial({ map: k.canvasTex(2048, 1024, pola), metalness: 0.62, roughness: 0.24, clearcoat: 1, clearcoatRoughness: 0.08, side: T.BackSide });
    const kulitSampul = new T.MeshBasicMaterial({ map: k.coverTex, toneMapped: false, fog: false }), kulitMalam = new T.MeshBasicMaterial({ map: k.canvasTex(2048, 1024, malam(lembut)), toneMapped: false, fog: false });
    k.mesh(new T.PlaneGeometry(0.01, 0.01), [kulitSampul, kulitMalam], bola).visible = false; // supaya keduanya ikut dibersihkan
    const kulit = (u0, u1, v0, v1, nu, nv) => {
      const g = new T.BufferGeometry(), n = (nu + 1) * (nv + 1), P = new Float32Array(n * 3), M = new Float32Array(n * 3), U = [], I = [];
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { U.push(k.lerp(u0, u1, i / nu), k.lerp(v0, v1, j / nv)); if (i < nu && j < nv) { const a = j * (nu + 1) + i, b = a + nu + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } }
      g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(M, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I);
      const wadah = k.group(putar), luar = new T.Mesh(g, kulitLuar), dalam = new T.Mesh(g, kulitSampul); luar.castShadow = true; dalam.scale.setScalar(0.995); luar.frustumCulled = dalam.frustumCulled = false; wadah.add(luar, dalam); let kini = -1;
      return { wadah, dalam, um: (u0 + u1) / 2, lengkung(cx, cy) {
        if (kini === cx + cy * 9) return; kini = cx + cy * 9; const ax = Math.max(cx, 1e-3), ay = Math.max(cy, 1e-3), rx = k.lerp(5, 2 * Math.PI * R, cx * cx) / (2 * Math.PI * ax), ry = k.lerp(7, Math.PI * R, cy) / (Math.PI * ay);
        for (let i = 0; i < n; i++) { const th = (U[i * 2] - 0.5) * 2 * Math.PI * ax, f = (U[i * 2 + 1] - 0.5) * Math.PI * ay, sx = Math.sin(th) * Math.cos(f), sy = Math.sin(f), sz = Math.cos(th) * Math.cos(f); P[i * 3] = rx * sx; P[i * 3 + 1] = ry * sy; P[i * 3 + 2] = rx * (1 - sz) - R * cx; const l = Math.hypot(sx / rx, sy / ry, sz / rx); M[i * 3] = -sx / rx / l; M[i * 3 + 1] = -sy / ry / l; M[i * 3 + 2] = sz / rx / l; }
        g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
      } };
    };
    const mangkuk = kulit(0, 1, 0, V0, 80, 14), belakang = kulit(0.25, 0.75, V0, 1, 36, 24), kelopak = [0, 1, 6, 7].map(i => kulit(i / 8, (i + 1) / 8, V0, 1, 10, 24)), semua = [mangkuk, belakang, ...kelopak];
    // rangka emas: bibir mangkuk, lengkung bukaan, topi, cincin
    const rangka = k.group(putar), rr = Math.sqrt(R * R - YT * YT);
    k.mesh(new T.TorusGeometry(rr + 0.01, 0.055, 8, 72), gold, rangka, [0, YT, 0]).rotation.x = Math.PI / 2; for (let i = 0; i < 44; i++) k.ball(0.042, gold, rangka, [Math.cos(i / 7.003) * (rr + 0.05), YT - 0.1, Math.sin(i / 7.003) * (rr + 0.05)], 5);
    const sudut = Math.asin(YT / R), busur = []; for (let i = 0; i <= 40; i++) { const a = sudut + (i / 40) * (Math.PI - 2 * sudut); busur.push([Math.cos(a) * (R + 0.01), Math.sin(a) * (R + 0.01), 0]); } k.tube(busur, 0.05, gold, rangka, 56); rapat(rangka);
    const topi = k.group(putar), alur = new T.CylinderGeometry(0.34, 0.4, 0.34, 48, 1), ap = alur.attributes.position; for (let i = 0; i < ap.count; i++) { const f = 1 + 0.05 * Math.cos(Math.atan2(ap.getZ(i), ap.getX(i)) * 12); ap.setX(i, ap.getX(i) * f); ap.setZ(i, ap.getZ(i) * f); }
    k.mesh(alur, gold, topi, [0, 2.1, 0]); k.lathe([[0, 2.36], [0.2, 2.35], [0.33, 2.29], [0.35, 2.25]].reverse(), gold, topi); k.lathe([[0.36, 1.9], [0.45, 1.93], [0.43, 1.98], [0.36, 2.0]], gold, topi); k.mesh(new T.TorusGeometry(0.17, 0.035, 10, 32), gold, topi, [0, 2.52, 0]);
    k.tube([[0, 2.6, 0.03], [-0.1, 3.0, 0.03], [-0.07, 3.5, 0.16], [0, 3.88, 0.1], [0.07, 3.5, -0.1], [0.1, 3.0, 0.03], [0, 2.6, 0.03]], 0.028, cat('#e9d3a0'), topi, 40);
    rapat(topi);

    /* ---- dunia kecil di dalam ---- */
    const dunia = k.group(putar), saljuM = k.mat('#eef3fc', { roughness: 0.85 }), tinggi = (x, z) => { const d = Math.hypot((x - 0.18) / 1.12, (z - 0.62) / 0.78), q = k.clamp((d - 0.92) * 2.4); return 0.1 * q * q * (3 - 2 * q) + 0.17 * k.clamp((-z - 0.1) / 1.4) + 0.025 * Math.sin(x * 5 + z * 3) * q; };
    const tanah = new T.CircleGeometry(1.9, 72, 0), P = [], I = [], U = []; for (let j = 0; j <= 20; j++) for (let i = 0; i <= 72; i++) { const a = (i / 72) * 6.28319, q = (j / 20) * 1.88, x = Math.cos(a) * q, z = Math.sin(a) * q; P.push(x, YT + tinggi(x, z), z); U.push(0, 0); if (j < 20 && i < 72) { const m = j * 73 + i; I.push(m, m + 1, m + 73, m + 73, m + 1, m + 74); } }
    tanah.dispose(); const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); tg.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); tg.setIndex(I); tg.computeVertexNormals(); k.mesh(tg, saljuM, dunia).castShadow = false;
    const es = k.mesh(new T.CircleGeometry(1, 56), new T.MeshPhysicalMaterial({ roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, map: k.canvasTex(512, 512, (c, w) => { const g = c.createRadialGradient(256, 200, 20, 256, 256, 256); g.addColorStop(0, '#a8d8ea'); g.addColorStop(1, '#5fa3c6'); c.fillStyle = g; c.fillRect(0, 0, w, w); c.strokeStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 26; i++) { c.lineWidth = 1 + r() * 1.6; c.beginPath(); c.ellipse(256 + (r() - 0.5) * 200, 256 + (r() - 0.5) * 160, 50 + r() * 110, 26 + r() * 70, r() * 3, r() * 6, r() * 6 + 3); c.stroke(); } }) }), dunia, [0.18, YT + 0.008, 0.62], true); es.rotation.x = -Math.PI / 2; es.scale.set(1.04, 0.72, 1); es.castShadow = false;
    const rb = (w, h, d, q, m, parent, pos) => { q = Math.min(q, w / 3, h / 3, d / 3); const x = w / 2 - q, y = h / 2 - q, g = new T.ExtrudeGeometry(new T.Shape([[-x, -y], [x, -y], [x, y], [-x, y]].map(p => new T.Vector2(...p))), { depth: d - 2 * q, bevelEnabled: true, bevelSize: q, bevelThickness: q, bevelSegments: 2 }); g.translate(0, 0, -(d - 2 * q) / 2); return k.mesh(g, m, parent, pos); };
    // pondok
    const pondok = k.group(dunia, [-0.72, YT + 0.13, -0.62]); pondok.rotation.y = 0.42; const kaca = new T.MeshStandardMaterial({ color: '#ffd27a', emissive: '#ff9d2e', emissiveIntensity: 1.5 }); const log = ['#a9683e', '#9a5c36'];
    for (let i = 0; i < 6; i++) { for (const z of [-0.36, 0.36]) k.cyl(0.055, 0.055, 1.02, log[i % 2], pondok, [0, 0.05 + i * 0.1, z], 10).rotation.z = Math.PI / 2; for (const x of [-0.45, 0.45]) k.cyl(0.055, 0.055, 0.8, log[i % 2], pondok, [x, 0.05 + i * 0.1, 0], 10).rotation.x = Math.PI / 2; }
    k.box(0.86, 0.6, 0.68, '#8a5130', pondok, [0, 0.3, 0]); for (const z of [-0.36, 0.36]) k.cut([[-0.5, 0], [0.5, 0], [0, 0.44]], 0.07, '#a9683e', pondok, [0, 0.58, z]);
    for (const s of [-1, 1]) { const a = rb(0.74, 0.06, 1.0, 0.025, '#7c2a26', pondok, [s * 0.3, 0.78, 0]); a.rotation.z = -s * 0.72; const b = rb(0.75, 0.13, 1.04, 0.06, saljuM, pondok, [s * 0.31, 0.86, 0]); b.rotation.z = -s * 0.72; }
    k.box(0.16, 0.42, 0.16, '#a5503c', pondok, [0.26, 1.0, -0.16]); rb(0.22, 0.09, 0.22, 0.04, saljuM, pondok, [0.26, 1.22, -0.16]); rb(0.2, 0.36, 0.05, 0.02, cat('#1f6b5c'), pondok, [0, 0.2, 0.42]); k.mesh(new T.TorusGeometry(0.065, 0.02, 8, 18), '#3f8f63', pondok, [0, 0.29, 0.455]);
    for (const x of [-0.29, 0.29]) { k.box(0.19, 0.19, 0.03, kaca, pondok, [x, 0.33, 0.42]); k.box(0.24, 0.03, 0.05, '#f3e4c4', pondok, [x, 0.43, 0.43]); k.box(0.24, 0.03, 0.07, '#f3e4c4', pondok, [x, 0.22, 0.44]); k.box(0.018, 0.2, 0.045, '#f3e4c4', pondok, [x, 0.33, 0.43]); k.box(0.2, 0.018, 0.045, '#f3e4c4', pondok, [x, 0.33, 0.43]); } k.cyl(0.06, 0.06, 0.03, kaca, pondok, [0, 0.76, 0.4], 16).rotation.x = Math.PI / 2; rb(0.34, 0.06, 0.2, 0.02, saljuM, pondok, [0, 0.01, 0.52]); rapat(pondok);
    const asap = [0, 1, 2, 3].map(() => { const m = k.mesh(new T.SphereGeometry(0.09, 12, 9), new T.MeshStandardMaterial({ color: '#dfe6f4', transparent: true, opacity: 0.8, roughness: 1 }), pondok, null, false); return m; });
    // pohon Natal besar dan hutan kecil
    const pohon = k.group(dunia, [0.72, YT + 0.12, -0.6]); A.cemara(pohon, [0, 0, 0], 1.62, 0.56, { tingkat: 6, ruas: 24, salju: 0.45 }); const hias = [[], [], []];
    for (let i = 0; i < 42; i++) { const p = i / 42, a = i * 2.4, q = 0.54 * (1 - p) ** 0.9 + 0.045; hias[i % 3].push({ p: [Math.cos(a) * q, 0.24 + p * 1.22, Math.sin(a) * q], s: i % 3 ? 0.04 : 0.032 }); } rapat(pohon);
    sebar(new T.SphereGeometry(1, 9, 6), cat('#c8202c'), hias[1], pohon); sebar(new T.SphereGeometry(1, 9, 6), gold, hias[2], pohon); sebar(new T.SphereGeometry(1, 6, 4), kaca, hias[0], pohon, false);
    const bintang = k.star(0.14, k.glow('#ffcf5a', 1), pohon, [0, 1.68, 0]), bh = k.halo('#ffd27a', 0.9, pohon, [0, 1.68, 0], 0.45);
    const hutan = k.group(dunia); for (const [x, z, h, q] of [[0.12, -1.35, 1.0, 0.33], [-0.22, -1.5, 0.75, 0.27], [1.25, -0.95, 0.85, 0.3], [-1.45, -0.62, 0.8, 0.26], [1.52, -0.3, 0.55, 0.2], [-1.62, -0.02, 0.5, 0.18], [0.45, -1.55, 0.7, 0.24], [-1.15, -1.2, 1.0, 0.32]]) A.cemara(hutan, [x, YT + tinggi(x, z) - 0.03, z], h, q, { tingkat: 4, ruas: 14, hijau: ['#33756a', '#2a6259'] });
    // lampu jalan, boneka salju, pagar
    k.cyl(0.018, 0.026, 0.62, '#2a3344', hutan, [-0.98, YT + 0.38, 0.42], 10); k.cone(0.1, 0.08, '#2a3344', hutan, [-0.98, YT + 0.82, 0.42], 6); k.cyl(0.055, 0.04, 0.11, kaca, hutan, [-0.98, YT + 0.73, 0.42], 6); k.ball(0.15, saljuM, hutan, [1.35, YT + 0.2, 0.34], 20); k.ball(0.105, saljuM, hutan, [1.35, YT + 0.4, 0.34], 20); k.ball(0.075, saljuM, hutan, [1.35, YT + 0.55, 0.34], 18); const hd = k.cone(0.016, 0.09, '#f07a2b', hutan, [1.33, YT + 0.55, 0.44], 8); hd.rotation.x = Math.PI / 2; k.mesh(new T.TorusGeometry(0.08, 0.026, 8, 20), kain('#2f7f78'), hutan, [1.35, YT + 0.48, 0.34]).rotation.x = Math.PI / 2; k.cyl(0.06, 0.06, 0.09, '#2a2a34', hutan, [1.35, YT + 0.65, 0.34], 16); k.cyl(0.095, 0.095, 0.015, '#2a2a34', hutan, [1.35, YT + 0.61, 0.34], 16); for (const x of [-0.025, 0.025]) k.ball(0.011, '#22242c', hutan, [1.34 + x, YT + 0.575, 0.41], 6);
    for (let i = 0; i < 7; i++) { const a = 1.95 + i * 0.13, x = Math.cos(a) * 1.72, z = Math.sin(a) * 1.72; rb(0.035, 0.2, 0.035, 0.01, '#a9683e', hutan, [x, YT + 0.16, z]); k.ball(0.03, saljuM, hutan, [x, YT + 0.27, z], 8); } rapat(hutan); const jh = k.halo('#ffb14a', 0.8, dunia, [-0.98, YT + 0.73, 0.44], 0.45);
    // anak-anak bermain seluncur
    const orang = [['#c8202c', '#f3e4c4', '#2f7f78'], ['#e0a23a', '#2f7f78', '#c8202c'], ['#2f6fa8', '#c8202c', '#f3e4c4'], ['#7a3f78', '#e0a23a', '#e0a23a']].map(([jaket, topiW, syal], i) => {
      const g = k.group(dunia), b = k.group(g); b.scale.setScalar(0.62); for (const s of [-1, 1]) { k.cyl(0.03, 0.028, 0.16, '#34405e', b, [s * 0.045, 0.1, s * 0.03], 6); k.box(0.05, 0.035, 0.12, '#f7f2e6', b, [s * 0.045, 0.025, s * 0.03 + 0.015]); }
      k.lathe([[0.001, 0.14], [0.125, 0.15], [0.13, 0.19], [0.1, 0.3], [0.065, 0.39], [0.001, 0.41]], kain(jaket), b, null, 14); k.ball(0.088, '#f2c39c', b, [0, 0.47, 0], 14); k.mesh(new T.SphereGeometry(0.096, 14, 7, 0, 6.3, 0, 1.5), kain(topiW), b, [0, 0.485, -0.008]); k.mesh(new T.TorusGeometry(0.09, 0.022, 5, 16), kain(syal), b, [0, 0.49, -0.005]).rotation.x = Math.PI / 2; k.ball(0.035, '#ffffff', b, [0, 0.595, -0.01], 7); k.mesh(new T.TorusGeometry(0.068, 0.03, 5, 14), kain(syal), b, [0, 0.39, 0]).rotation.x = Math.PI / 2; const e = k.box(0.05, 0.03, 0.2, kain(syal), b, [0.03, 0.36, -0.14]); e.rotation.x = 0.2;
      for (const s of [-1, 1]) { k.tube([[s * 0.06, 0.35, 0], [s * 0.14, 0.3, 0.03], [s * 0.2, 0.32, 0.08]], 0.028, kain(jaket), b, 4); k.ball(0.033, kain(syal), b, [s * 0.205, 0.325, 0.085], 7); k.ball(0.01, '#2a2226', b, [s * 0.032, 0.48, 0.084], 5); } return [rapat(b) && g, i];
    });
    const hangat = k.bulb('#ffb060', 3.2, 3.4, dunia, [-0.2, 0.25, 0.75]);

    /* pose isi bola */
    const hidup = t => {
      const jalur = s => [0.18 + 0.78 * Math.sin(s), 0.62 + 0.4 * Math.sin(2 * s)];
      orang.forEach(([g, i]) => { const s = t * 0.75 + (i * Math.PI) / 2, [x, z] = jalur(s), [x2, z2] = jalur(s + 0.05); g.position.set(x, YT + 0.01, z); g.rotation.set(0, Math.atan2(x2 - x, z2 - z), 0); g.children[0].rotation.z = 0.16 * Math.sin(t * 3 + i * 2); });
      asap.forEach((m, i) => { const p = (((t * 0.28 + i / 4) % 1) + 1) % 1; m.position.set(0.26 + 0.12 * Math.sin(p * 4 + i), 1.28 + p * 0.62, -0.16 + p * 0.3); m.scale.setScalar(0.35 + p * 1.1); m.material.opacity = 0.75 * (1 - p) * k.clamp(p * 8); });
      bintang.rotation.y = t * 0.9; bh.material.opacity = 0.4 + 0.1 * Math.sin(t * 2.4); jh.material.opacity = 0.42 + 0.06 * Math.sin(t * 5); kaca.emissiveIntensity = 1.4 + 0.14 * Math.sin(t * 3.1);
      lampu.forEach((m, i) => (m.emissiveIntensity = 1.5 + 0.8 * Math.sin(t * 2.2 + i * 2.1))); kilau.forEach(([h, i]) => (h.material.opacity = 0.34 + 0.16 * Math.sin(t * 2.2 + (i % 3) * 2.1)));
      hiasan.forEach(([g, i]) => (g.rotation.z = 0.05 * Math.sin(t * 0.9 + i * 1.8))); hangat.intensity = 3 + 0.2 * Math.sin(t * 4);
    };
    /* buka 0..1: kelopak depan terdorong keluar lalu mekar ke samping */
    const buka = p => kelopak.forEach(({ wadah, um }, i) => {
      const s = um < 0.5 ? -1 : 1, luar = i === 1 || i === 2, q = k.clamp(p * 1.25 - (luar ? 0 : 0.25)), a = k.E.io(q), dorong = Math.sin(Math.min(1, q * 1.6) * Math.PI / 2) * (luar ? 0.12 : 0.3);
      const pusat = (um < 0.5 ? um : um - 1) * Math.PI * 2 + 0; // sudut dari depan
      wadah.rotation.set(0, 0, 0); wadah.position.set(0, 0, 0); const putarY = -s * a * (luar ? 0.98 : 1.32) * -1; wadah.rotation.y = putarY; const arah = (um - 0.5) * 2 * Math.PI, dx = Math.sin(arah), dz = -Math.cos(arah);
      wadah.children.forEach(m => { m.position.set(dx * dorong, 0, dz * dorong); }); wadah.userData.pusat = pusat;
    });
    return { A, gold, bandul, bola, putar, semua, kelopak, kulitMalam, kulitSampul, rangka, topi, dunia, dahan, hidup, buka };
  };

  Kartu.register({
    id: 'bolahias', name: 'Dunia Dalam Bola Hias', opening: 'Sampul menggulung jadi bola, lalu merekah', tune: 'silent', bg: '#0f2a23', img: 'img/bolahias.jpg',
    defaults: { to: 'Untuk Tante Ratih', message: 'Semoga damai kecil di dalam bola ini ikut tinggal di rumah Tante sepanjang tahun yang baru.', from: 'Peluk hangat, Dimas' },
    cover(c, w) {
      c.textAlign = 'center'; c.shadowColor = 'rgba(4,20,14,.85)'; c.shadowBlur = 16; c.shadowOffsetY = 3; c.fillStyle = '#fff0cd'; c.font = '78px "Great Vibes", cursive'; c.fillText('Damai Natal', w / 2, 634); c.shadowBlur = 8; c.fillStyle = '#f2c566'; c.font = '500 19px Lora, Georgia, serif'; c.fillText('di dalam hati yang hangat', w / 2, 668);
    },
    poster(k) {
      const d = rakit(k); d.semua.forEach(s => { s.lengkung(1, 1); s.dalam.material = d.kulitMalam; }); d.buka(0.62); d.hidup(1.2); d.putar.rotation.y = 0.12;
      k.snow(120, [9, 9, 5], [0, 0, 3], { dot: 0.06 });
      return { shots: [{ t: 0, look: [0, 0.35, 0], dir: [0.1, 0.16, 1], fit: [5.2, 7.7] }], update() { } };
    },
    build(k) {
      const { seg, E, portrait } = k, d = rakit(k), { T, cat, rapat, kain } = d.A, pita = kain('#c3202a');
      /* ---- label hadiah ---- */
      const LW = portrait ? 4.75 : 4.7, LH = portrait ? 3.5 : 3.7, atas = portrait ? [0, -2.24, 0.5] : [4.72, 3.75, 0.35], jarak = portrait ? 0.3 : 1.45;
      const label = k.group(k.scene, atas), papan = k.group(label, [0, -jarak - LH / 2 - 0.55, 0]), bentuk = (w, h, p) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [w / 2 - p, h / 2 + 0.62], [-w / 2 + p, h / 2 + 0.62], [-w / 2, h / 2]];
      k.cut(bentuk(LW + 0.24, LH + 0.2, 1.35), 0.06, d.gold, papan, [0, 0, -0.06], 0.03); k.cut(bentuk(LW + 0.1, LH + 0.08, 1.3), 0.06, k.mat('#f3e3c2', { roughness: 0.9 }), papan, [0, 0, 0], 0.02);
      k.mesh(new T.TorusGeometry(0.15, 0.045, 10, 30), d.gold, papan, [0, LH / 2 + 0.34, 0.06]); k.cyl(0.13, 0.13, 0.02, '#4a1a16', papan, [0, LH / 2 + 0.34, 0.045], 20).rotation.x = Math.PI / 2;
      for (const s of [-1, 1]) { k.tube([[0, LH / 2 + 0.34, 0.1], [s * 0.1, LH / 2 + 0.62, 0.14], [s * 0.07, LH / 2 + 0.55 + jarak, 0]], 0.035, pita, papan, 20); const daun = k.mesh(new T.SphereGeometry(0.24, 14, 8), cat('#2f7a55'), papan, [s * (LW / 2 - 0.42), LH / 2 + 0.12, 0.08]); daun.scale.set(1, 0.4, 0.25); daun.rotation.z = -s * 0.5; k.ball(0.075, cat('#c3202a'), papan, [s * (LW / 2 - 0.2), LH / 2 - 0.02, 0.13], 14); }
      rapat(papan);
      const pesan = k.message(LW, LH, { px: 1500, bg: '#fbf0d8', radius: 0.02, ink: '#3b1f1a', accent: '#a81e2d', pad: 0.1, decor(c, w, h) { c.strokeStyle = '#c9963a'; c.lineWidth = 5; c.strokeRect(34, 34, w - 68, h - 68); c.lineWidth = 2; c.strokeRect(48, 48, w - 96, h - 96); for (const [x, y] of [[41, 41], [w - 41, 41], [41, h - 41], [w - 41, h - 41]]) { c.fillStyle = '#a81e2d'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); } } }, papan, [0, 0, 0.075]); pesan.material.fog = false;
      // simpul pita di gantungan label
      const simpul = k.group(label, [0, -0.02, 0.14]); for (const s of [-1, 1]) { const l = k.mesh(new T.TorusGeometry(0.27, 0.085, 10, 30), pita, simpul, [s * 0.32, 0.05, 0]); l.scale.set(1.15, 0.72, 0.8); l.rotation.z = s * 0.35; const e = k.tube([[s * 0.05, -0.05, 0], [s * 0.3, -0.3, 0.08], [s * 0.42, -0.72, 0]], 0.06, pita, simpul, 12); e.scale.z = 0.5; } k.ball(0.14, pita, simpul, null, 16); rapat(simpul);
      const salju = k.snow(260, [15, 12, 9], [1, 0.5, 1], { dot: 0.075 });
      const awal = { look: [0, 0, 0], dir: [0, 0, 1], fit: [5.3, 7.4] };
      return {
        duration: 8, sway: 0.06,
        shots: [{ t: 0, ...awal }, { t: 0.8, ...awal }, { t: 2.6, look: [0, 0.5, 0], dir: [-0.35, 0.12, 1], fit: [6.6, 7.6] }, { t: 4.1, look: [0, -0.05, 0], dir: [0.22, 0.12, 1], fit: [4.4, 4.6] }, { t: 5.5, look: [0.05, -0.12, 0], dir: [-0.12, 0.13, 1], fit: [2.6, 2.1], ease: E.sine }, { t: 5.9, look: [0.1, -0.12, 0], dir: [0, 0.12, 1], fit: [2.6, 2.1], ease: E.lin },
          portrait ? { t: 8, look: [0, -1.72, 0.2], dir: [0.02, 0.03, 1], fit: [5.9, 10.3] } : { t: 8, look: [2.2, 0.55, 0.2], dir: [0.02, 0.04, 1], fit: [11, 7.35] }],
        update(t) {
          const cx = seg(t, 0.75, 2.2, E.io), cy = seg(t, 1.05, 2.3, E.io) * cx, tutup = t > 2.32; d.semua.forEach(s => { s.lengkung(cx, cy); s.dalam.material = tutup ? d.kulitMalam : d.kulitSampul; });
          d.putar.rotation.y = 0.35 * Math.sin(Math.PI * seg(t, 1.6, 3.1, E.sine)) + 0.05 * Math.sin(t * 0.7) * seg(t, 5.5, 8);
          const pasang = seg(t, 2.0, 2.6, E.bounce); d.topi.position.y = 4.5 * (1 - pasang); d.topi.visible = t > 1.4; d.rangka.visible = t > 2.05; d.rangka.scale.setScalar(1 + 0.5 * (1 - seg(t, 2.05, 2.5, E.out))); d.dunia.visible = tutup;
          d.buka(seg(t, 2.8, 4.4, E.sine) * 0.64); d.bandul.rotation.z = 0.05 * Math.sin(t * 1.1) * seg(t, 5.6, 8) + 0.07 * Math.sin((t - 2.3) * 5) * seg(t, 2.3, 2.5) * (1 - seg(t, 2.5, 4));
          const p = seg(t, 5.7, 7.4, E.spring); label.visible = t > 5.7; label.rotation.x = -1.7 * (1 - p); label.rotation.z = 0.012 * Math.sin(t * 0.9 + 1); label.scale.setScalar(0.4 + 0.6 * seg(t, 5.7, 6.5, E.out)); label.position.x = atas[0] + (portrait ? 0.05 * Math.sin(t * 1.1) * seg(t, 5.6, 8) * 2 : 0);
          d.hidup(t); salju.material.opacity = 0.9 * seg(t, 1.5, 3);
        }
      };
    }
  });
})();
