/* Iglo Aurora: sampul retak seperti es dan runtuh, balok es menyusun diri menjadi iglo hangat di bawah aurora. */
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
  /* ---------- langit kutub: bintang, aurora berlapis, gunung es, laut gelap yang memantul ---------- */
  const kutub = (k, A, { auroraY = 3.5, lantaiY = -0.45 } = {}) => {
    const T = k.THREE, r = k.rng(21), PI = Math.PI;
    k.scene.fog = new T.Fog('#12345a', 20, 62);
    A.kubah(k.canvasTex(4096, 2048, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#050b24'); g.addColorStop(0.3, '#0a1c44'); g.addColorStop(0.44, '#12416a'); g.addColorStop(0.5, '#2a7a8c'); g.addColorStop(0.505, '#0d2c4c'); g.addColorStop(1, '#061226'); c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 1500; i++) { const y = h * (0.1 + r() * 0.36); c.fillStyle = `rgba(230,244,255,${0.25 + r() * 0.75})`; c.beginPath(); c.arc(r() * w, y, r() < 0.05 ? 2.3 : 0.7 + r() * 0.8, 0, 7); c.fill(); }
    }), 58);
    const jam = { value: 0 };
    const tirai = (R, y, H, geser, warna, kuat, induk) => {
      const g = new T.PlaneGeometry(1, 1, 160, 1), m = new T.ShaderMaterial({
        transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
        uniforms: { t: jam, R: { value: R }, y0: { value: y }, H: { value: H }, o: { value: geser }, k: { value: kuat }, a: { value: new T.Color(warna[0]) }, b: { value: new T.Color(warna[1]) }, c: { value: new T.Color(warna[2]) } },
        vertexShader: `uniform float t,R,y0,H,o; varying vec2 u; void main(){ u=uv; float s=(uv.x-.5)*4.2; float q=R+sin(s*5.+t*.22+o)*1.7+sin(s*11.-t*.17+o*2.)*.7; float hh=H*(.75+.35*sin(s*3.1+o*1.7+t*.12)); vec3 p=vec3(sin(s)*q, y0+sin(s*3.7+o+t*.2)*1.1+uv.y*hh, -cos(s)*q); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
        fragmentShader: `uniform float t,o,k; uniform vec3 a,b,c; varying vec2 u;
          float n1(float x){ float i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(fract(sin(i*127.1)*43758.5),fract(sin((i+1.)*127.1)*43758.5),f); }
          void main(){ float x=u.x*70.+o*9.; float sinar=.35+.65*n1(x*2.6+t*.35)*n1(x*.7-t*.2)*1.7+.22*n1(x*9.+t*.8); float v=u.y; float bawah=smoothstep(0.,.09,v); float jatuh=exp(-v*3.1)*(1.-smoothstep(.75,1.,v));
          float tepi=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x); float kabut=.45+.55*n1(u.x*8.+t*.09+o); vec3 w=mix(mix(a,b,smoothstep(.05,.38,v)),c,smoothstep(.3,.85,v)); float g=sinar*bawah*jatuh*tepi*kabut*k; gl_FragColor=vec4(1.-exp(-w*g*1.5),1.); }`
      });
      const q = new T.Mesh(g, m); q.frustumCulled = false; q.renderOrder = -5; induk.add(q); return q;
    };
    const langit = k.group(), hijau = ['#a4ffa8', '#2fdcae', '#3f5cd8'], ungu = ['#5fd9c8', '#5a7cf0', '#c95ce0'];
    const pasang = induk => { [0, 0.09, 0.18].forEach((d, i) => { tirai(30 + i * 0.7, auroraY + 1.5, 13, d, hijau, 0.5 - i * 0.13, induk); tirai(37 + i * 0.7, auroraY + 5, 15, 2.4 + d, ungu, 0.4 - i * 0.1, induk); }); };
    pasang(langit); const cermin = k.group(k.scene, [0, lantaiY * 2, 0]); cermin.scale.y = -1; tirai(30, auroraY - 1, 13, 0, hijau, 0.6, cermin); tirai(37, auroraY + 2, 15, 2.4, ungu, 0.45, cermin);
    // laut
    const riak = A.kanvas(256, 256, (c, w) => { c.fillStyle = '#888'; c.fillRect(0, 0, w, w); for (let i = 0; i < 120; i++) { c.strokeStyle = `rgba(${r() > 0.5 ? 255 : 0},${r() > 0.5 ? 255 : 0},255,.1)`; c.lineWidth = 1 + r() * 3; const x = r() * w, y = r() * w, L = 10 + r() * 50; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + L / 2, y + 5, x + L, y); c.stroke(); } }, 26, 40, false);
    const laut = k.mesh(new T.CircleGeometry(58, 64), new T.MeshPhysicalMaterial({ color: '#0a2a48', transparent: true, opacity: 0.6, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08, bumpMap: riak, bumpScale: 1.2, fog: false }), k.scene, [0, lantaiY, 0], false); laut.rotation.x = -PI / 2; laut.receiveShadow = false;
    // gunung es di kejauhan beserta bayangannya di air
    const es = k.mat('#a9d3ec', { roughness: 0.55, flatShading: true }), gn = induk => { const q = k.rng(4); for (let i = 0; i < 17; i++) { const a = -1.9 + i * 0.235 + q() * 0.1, R = 24 + q() * 10, s = 1.4 + q() * 2.2, g = new T.IcosahedronGeometry(1, 1), p = g.attributes.position, h = k.rng(i + 50), geser = new Map(); for (let j = 0; j < p.count; j++) { const kn = [p.getX(j), p.getY(j), p.getZ(j)].map(v => v.toFixed(2)).join(); if (!geser.has(kn)) geser.set(kn, 0.72 + h() * 0.6); const f = geser.get(kn); p.setXYZ(j, p.getX(j) * f, p.getY(j) * f, p.getZ(j) * f); } g.computeVertexNormals(); const m = k.mesh(g, es, induk, [Math.sin(a) * R, 0.1, -Math.cos(a) * R], false); m.scale.set(s * 1.5, s * (0.9 + q() * 0.8), s); m.rotation.y = q() * 6; } };
    const gunung = k.group(k.scene, [0, lantaiY, 0]); gn(gunung); A.lebur(gunung); const g2 = gunung.children[0].clone(); g2.scale.y = -1; g2.position.y = lantaiY - 0.02; k.scene.add(g2);
    // bongkah es terapung
    const apung = A.gerak(k.scene), floe = [], putih = A.kain('#e9f5ff', '#bfe2ff'), biru = A.glasir('#6fb6dd'); for (const [x, z, R, i] of [[-7.5, 5.2, 1.5, 1], [7.8, 4.4, 1.7, 2], [-10.5, -3, 2, 3], [11, -5, 2.2, 4], [0.5, 10, 1.1, 5], [4.5, 8.4, 0.9, 6], [-4.4, 8.6, 1.0, 7], [-13, 3, 1.6, 8]]) { const h = k.rng(i * 7), pts = Array.from({ length: 9 }, (_, j) => { const a = j / 9 * 2 * PI, q = R * (0.8 + h() * 0.35); return new T.Vector2(Math.cos(a) * q, Math.sin(a) * q); }), g = A.gerak(apung, [x, lantaiY, z]); for (const [m, d, y, b] of [[biru, 0.2, -0.05, 0], [putih, 0.06, 0.14, 0.06]]) { const e = k.mesh(new T.ExtrudeGeometry(new T.Shape(new T.SplineCurve([...pts, pts[0]]).getPoints(30)), { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 3 }), m, g, [0, y, 0]); e.rotation.x = -PI / 2; } floe.push({ g, x, z, i }); }
    return t => { jam.value = t; floe.forEach(f => { f.g.position.y = lantaiY + Math.sin(t * 0.9 + f.i) * 0.05; f.g.rotation.set(Math.sin(t * 0.7 + f.i * 2) * 0.03, f.i + t * 0.02, Math.cos(t * 0.8 + f.i) * 0.03); }); };
  };

  const salju = (k, A, warna = '#c3dbf5') => { const r = k.rng(2), T = k.THREE, b = A.kanvas(256, 256, (c, w) => { c.fillStyle = '#777'; c.fillRect(0, 0, w, w); for (let i = 0; i < 2600; i++) { const v = Math.floor(r() * 255); c.fillStyle = `rgba(${v},${v},${v},.35)`; c.fillRect(r() * w, r() * w, 1 + r() * 2, 1 + r() * 2); } }, 14, 14, false); return new T.MeshPhysicalMaterial({ color: warna, roughness: 0.85, bumpMap: b, bumpScale: 0.8, sheen: 0.7, sheenRoughness: 0.4, sheenColor: new T.Color('#bfe6ff') }); };

  /* hamparan es dengan bukit landai di (bx,bz) */
  const pulau = (k, A, R, bukit) => {
    const T = k.THREE, r = k.rng(6), halus = x => { x = k.clamp(x); return x * x * (3 - 2 * x); }, gel = Array.from({ length: 6 }, () => r() * 6.28);
    const tinggi = (x, z) => { let y = 0.05 * Math.sin(x * 1.1 + gel[0]) * Math.cos(z * 0.9) + 0.03 * Math.sin(x * 2.3 + z * 1.7); for (const [bx, bz, h, r0, r1] of bukit) { const d = Math.hypot(x - bx, z - bz); y = Math.max(y, 0) + h * (1 - halus((d - r0) / (r1 - r0))) ; } return y; };
    const g = new T.RingGeometry(0.0001, 1, 72, 34), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x0 = p.getX(i), y0 = p.getY(i), q = Math.hypot(x0, y0), a = Math.atan2(y0, x0), f = 1 + 0.07 * Math.sin(a * 5 + gel[1]) + 0.05 * Math.sin(a * 9 + gel[2]), x = x0 * R * f, z = -y0 * R * f, tepi = halus((q - 0.94) / 0.06); p.setXYZ(i, x, tinggi(x, z) * (1 - tepi) - tepi * 0.75, z); } g.computeVertexNormals();
    k.mesh(g, salju(k, A)).castShadow = false; return tinggi;
  };

  /* ---------- iglo: balok es menyusun diri dalam spiral ---------- */
  const buatIglo = (k, A, induk) => {
    const T = k.THREE, PI = Math.PI, r = k.rng(31), G = k.group(induk), R = 2.2, bl = [];
    let az = 0.45, el = 0.09; while (el < 1.36) { const lb = Math.max(0.42, 0.74 - el * 0.16), da = lb / (R * Math.cos(el)), m = az + da / 2, q = Math.atan2(Math.sin(m), Math.cos(m)); if (!(Math.abs(q) < 0.36 && el < 0.4)) bl.push([Math.sin(m) * Math.cos(el) * R, Math.sin(el) * R, Math.cos(m) * Math.cos(el) * R, m, el, lb * 0.965]); az += da; el += (0.2 * da) / (2 * PI); }
    const lor = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) { const a = (i + 0.5) / 7 * PI; lor.push([Math.cos(a) * 0.84, Math.sin(a) * 0.86 + 0.02, R + 0.1 + j * 0.42, a, 0, 0]); }
    const sg = new T.Shape([[-0.42, -0.1525], [-0.42, 0.1525], [-0.41, 0.1625], [0.41, 0.1625], [0.42, 0.1525], [0.42, -0.1525], [0.41, -0.1625], [-0.41, -0.1625]].reverse().map(p => new T.Vector2(p[0] * 1.05, p[1]))), alasG = new T.ExtrudeGeometry(sg, { depth: 0.23, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.055, bevelSegments: 3 }).translate(0, 0, -0.115), bahan = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.18, emissive: '#ff8a34', emissiveIntensity: 0 });
    const n = bl.length + lor.length, M = new T.InstancedMesh(alasG, bahan, n), warna = new T.Color(); M.castShadow = M.receiveShadow = true; M.frustumCulled = false; G.add(M);
    const w = ['#8fc6ee', '#abd6f5', '#7db6e4', '#c0e2f8']; const data = [...bl, ...lor].map((b, i) => {
      const o = new T.Object3D(), lorong = i >= bl.length; o.position.set(b[0], b[1], b[2]);
      if (lorong) { o.rotation.set(0, 0, b[3] - PI / 2); o.scale.set(0.4, 0.62, 1.2); } else { o.rotation.set(-b[4], b[3], 0, 'YXZ'); o.scale.set(b[5], 1.02, 1); }
      M.setColorAt(i, warna.set(w[Math.floor(r() * 4)]));
      const a = r() * 6.28; return { p: o.position.clone(), q: o.quaternion.clone(), s: o.scale.clone(), dari: new T.Vector3(Math.cos(a) * (5 + r() * 5), 4 + r() * 6, Math.sin(a) * (4 + r() * 4)), qa: new T.Quaternion().setFromEuler(new T.Euler(r() * 6, r() * 6, r() * 6)) };
    });
    // puncak, sela-sela yang menyala, dan ruang dalam
    const tutup = k.mesh(new T.SphereGeometry(0.62, 28, 10, 0, 2 * PI, 0, 1.1), A.glasir('#c4e4f8'), G, [0, 1.8, 0]); tutup.scale.y = 0.85; tutup.userData.tetap = true;
    const sela = new T.Mesh(new T.SphereGeometry(2.14, 40, 16, 0, 2 * PI, 0, PI / 2), new T.MeshBasicMaterial({ color: '#ffb45a', toneMapped: false })); G.add(sela);
    const lubang = new T.Mesh(new T.CircleGeometry(0.8, 32, 0, PI), new T.MeshBasicMaterial({ toneMapped: false, map: k.canvasTex(256, 256, (c, W) => { const g = c.createRadialGradient(128, 120, 8, 128, 120, 130); g.addColorStop(0, '#fff0b8'); g.addColorStop(0.35, '#ffc45e'); g.addColorStop(0.8, '#e9782a'); g.addColorStop(1, '#a8431a'); c.fillStyle = g; c.fillRect(0, 0, W, W); c.fillStyle = '#7d2f1c'; c.beginPath(); c.ellipse(128, 132, 90, 12, 0, 0, 7); c.fill(); c.fillStyle = '#c23a2c'; c.beginPath(); c.moveTo(128, 34); c.lineTo(160, 122); c.lineTo(96, 122); c.fill(); c.fillStyle = '#2d7a56'; c.beginPath(); c.moveTo(128, 30); c.lineTo(166, 122); c.lineTo(90, 122); c.fill(); c.fillStyle = '#ffe38a'; for (const [x, y] of [[128, 32], [118, 78], [138, 92], [112, 108], [146, 112], [130, 58]]) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } }) })); lubang.position.set(0, 0.02, R + 0.16); G.add(lubang);
    const lampu = k.bulb('#ffa24a', 0, 9, G, [0, 0.75, R + 1.5]), pijar = k.halo('#ff9a40', 6.5, G, [0, 0.7, R + 0.9], 0);
    const Q = new T.Object3D(), gelap = new T.Color('#1d4468'), terang = new T.Color('#ffb45a');
    return { G, update(t, t0, lama) {
      data.forEach((d, i) => { const a = t0 + (i / n) * lama, p = k.seg(t, a, a + 0.75, k.E.out); Q.position.lerpVectors(d.dari, d.p, p); Q.position.y += Math.sin(p * PI) * 0.9; Q.quaternion.slerpQuaternions(d.qa, d.q, k.seg(t, a, a + 0.62, k.E.sine)); Q.scale.copy(d.s).multiplyScalar(t < a ? 0.0001 : Math.min(1, 0.3 + p) * (1 + 0.06 * Math.sin(k.clamp((t - a - 0.7) / 0.25) * PI))); Q.updateMatrix(); M.setMatrixAt(i, Q.matrix); }); M.instanceMatrix.needsUpdate = true;
      const ak = t0 + lama + 0.75, s = k.seg(t, ak - 0.35, ak, k.E.back), nyala = k.seg(t, ak - 0.1, ak + 0.7, k.E.sine), kedip = 1 + 0.07 * Math.sin(t * 7) * Math.sin(t * 3.1);
      tutup.scale.set(s || 0.001, 0.85 * s || 0.001, s || 0.001); sela.visible = t > ak - 0.4; sela.scale.setScalar(k.seg(t, ak - 0.4, ak - 0.1, k.E.sine) || 0.001); sela.material.color.lerpColors(gelap, terang, nyala); lubang.visible = t > ak - 0.3; lubang.material.color.setScalar(0.25 + 0.75 * nyala * kedip); bahan.emissiveIntensity = 0.09 * nyala * kedip; lampu.intensity = 8 * nyala * kedip; pijar.material.opacity = 0.42 * nyala * kedip;
    } };
  };

  /* bulu halus: guratan pendek sebagai bump */
  const bump = (k, A) => { const T = k.THREE, r = k.rng(3), x = A.kanvas(512, 512, (c, w) => { c.fillStyle = '#777'; c.fillRect(0, 0, w, w); for (let i = 0; i < 5200; i++) { const v = r() > 0.5 ? 255 : 0, a = r() * w, b = r() * w; c.strokeStyle = `rgba(${v},${v},${v},.3)`; c.lineWidth = 1 + r() * 1.6; c.beginPath(); c.moveTo(a, b); c.lineTo(a + (r() - 0.5) * 9, b + 9 + r() * 14); c.stroke(); } }, 2, 1.4, false); return w => new T.MeshPhysicalMaterial({ color: w, roughness: 0.95, bumpMap: x, bumpScale: 1.6, sheen: 0.7, sheenRoughness: 0.45, sheenColor: new T.Color('#ffffff') }); };

  /* ---------- beruang kutub ---------- */
  const beruang = (k, A, induk, { syal = '#d2303a', garis = '#fff1d8', s = 1, muda = false } = {}) => {
    const T = k.THREE, PI = Math.PI, g = A.gerak(induk); g.scale.setScalar(s); const B = k.group(g), bb = bump(k, A), bulu = bb('#f3efe6'), bulu2 = bb('#e9dfcf'), hitam = A.glasir('#1b1a22'), tapak = A.kain('#6e6470');
    const bola = (r, m, p, sk, rot, ind = B, n = 22) => { const b = k.ball(r, m, ind, p, n); sk && b.scale.set(...sk); rot && b.rotation.set(...rot); return b; };
    bola(1, bulu, [0, 0.95, 0], [1.02, 1.12, 0.92]); bola(0.78, bulu, [0, 1.65, 0.02], [1, 0.9, 0.9]); bola(0.62, bulu2, [0, 0.95, 0.42], [1, 1.2, 0.75]);
    for (const d of [-1, 1]) {
      bola(0.42, bulu, [d * 0.78, 0.4, 0.62], [0.95, 0.85, 1.35], [0, d * 0.35, 0]); bola(0.33, bulu, [d * 0.95, 0.42, 1.08], [1, 1.1, 0.6], [0, d * 0.35, 0]); bola(0.17, tapak, [d * 1.0, 0.36, 1.24], [1.15, 0.9, 0.45], [0, d * 0.35, 0]); for (const j of [-1, 0, 1]) bola(0.065, tapak, [d * 1.02 + j * 0.15, 0.6 - Math.abs(j) * 0.04, 1.23 - j * d * 0.05], [1, 1, 0.5], null, B, 8);
      bola(0.32, bulu, [d * 0.82, 1.35, 0.36], [0.85, 1.75, 0.95], [-0.55, 0, d * 0.28]); bola(0.27, bulu, [d * 0.72, 0.88, 0.8], [1, 0.95, 1.05]);
    }
    const kp = A.gerak(g, [0, 2.2, 0.12]), K = k.group(kp); bola(0.72, bulu, [0, 0.42, 0.05], [1.08, 0.93, 0.98], null, K, 32); for (const d of [-1, 1]) { bola(0.23, bulu, [d * 0.55, 0.98, -0.02], [1, 1, 0.65], null, K, 16); bola(0.14, A.kain('#d9a9a0'), [d * 0.55, 0.98, 0.11], [1, 1, 0.45], null, K, 12); bola(0.11, k.mat('#f0a6a0'), [d * 0.52, 0.27, 0.56], [1.1, 0.75, 0.4], [0, d * 0.65, 0], K, 12); }
    bola(0.36, bulu, [0, 0.24, 0.7], [1.08, 0.78, 0.85], null, K, 24); bola(0.13, hitam, [0, 0.41, 0.99], [1.35, 0.85, 0.75], null, K, 16); k.tube([[0, 0.34, 1.0], [0, 0.22, 1.01]], 0.017, hitam, K, 4); k.tube([[-0.17, 0.2, 0.95], [-0.08, 0.14, 0.99], [0, 0.22, 1.01], [0.08, 0.14, 0.99], [0.17, 0.2, 0.95]], 0.018, hitam, K, 14);
    const mata = [-1, 1].map(d => { const e = A.gerak(kp, [d * 0.27, 0.56, 0.68]); bola(0.085, hitam, [0, 0, 0], [1, 1.12, 0.8], null, e, 14); k.mesh(new T.SphereGeometry(0.026, 8, 6), k.glow('#ffffff', 0.8), e, [0.025, 0.035, 0.065], false); return e; });
    // syal rajut bergaris
    const rj = A.kanvas(64, 64, A.rajut, 22, 2, false), kr = (w, rx = 22) => new T.MeshPhysicalMaterial({ color: w, roughness: 0.95, bumpMap: rj, bumpScale: 4, sheen: 0.5, sheenColor: new T.Color('#ffd8c0') }), s1 = kr(syal), s2 = kr(garis);
    const lt = k.mesh(new T.TorusGeometry(0.62, 0.17, 12, 40), s1, g, [0, 2.12, 0.1]); lt.rotation.x = PI / 2 + 0.08; lt.scale.set(1.08, 1, 1.1); const uj = A.gerak(g, [0.36, 2.02, 0.74]); uj.rotation.z = 0.12; for (let i = 0; i < 5; i++) k.rbox(0.32, 0.17, 0.11, 0.04, i % 2 ? s2 : s1, uj, [0, -0.12 - i * 0.165, 0.02 + i * 0.012]);
    if (muda) { const t = k.group(kp, [0.05, 1.06, 0]); t.rotation.z = -0.12; k.lathe([[0.42, -0.05], [0.42, 0.06], [0.37, 0.2], [0.24, 0.38], [0.001, 0.46]], s1, t, null, 28); const l = k.mesh(new T.TorusGeometry(0.42, 0.09, 10, 32), s2, t); l.rotation.x = PI / 2; k.ball(0.15, A.kain('#fff6ea'), t, [0, 0.52, 0], 14); }
    return { g, hidup(t, f = 0) { const n = Math.sin(t * 1.6 + f); B.scale.set(1 + n * 0.008, 1 + n * 0.014, 1 + n * 0.012); kp.rotation.set(Math.sin(t * 0.7 + f) * 0.05, Math.sin(t * 0.45 + f * 1.3) * 0.22, Math.sin(t * 0.6 + f) * 0.07); uj.rotation.x = -0.1 + Math.sin(t * 1.9 + f) * 0.09; const kd = Math.abs((t * 0.31 + f) % 1 - 0.5) < 0.02 ? 0.12 : 1; mata.forEach(e => (e.scale.y = kd)); } };
  };

  /* ---------- penguin ---------- */
  const penguin = (k, A, induk, warna = '#e9a13a') => {
    const g = A.gerak(induk), b = A.glasir('#202c48', { roughness: 0.5, clearcoat: 0.5 }), p = A.kain('#f7f3ea'), o = A.glasir('#f08a2c'); const bola = (r, m, q, s, rot, ind = g, n = 18) => { const x = k.ball(r, m, ind, q, n); s && x.scale.set(...s); rot && x.rotation.set(...rot); return x; };
    bola(0.4, b, [0, 0.5, 0], [0.95, 1.2, 0.88]); bola(0.35, p, [0, 0.46, 0.1], [0.88, 1.12, 0.8]); bola(0.3, b, [0, 1.02, 0.02], [1.02, 0.95, 0.98]); for (const d of [-1, 1]) { bola(0.17, p, [d * 0.1, 1.0, 0.17], [0.9, 1.1, 0.75], null, g, 14); bola(0.042, A.glasir('#10131c'), [d * 0.11, 1.05, 0.292], [1, 1.2, 0.7], null, g, 10); bola(0.14, o, [d * 0.16, 0.05, 0.14], [1, 0.4, 1.4], null, g, 10); }
    const c = k.cone(0.07, 0.18, o, g, [0, 0.96, 0.38], 12); c.rotation.x = Math.PI / 2; const s = k.mesh(new k.THREE.TorusGeometry(0.27, 0.075, 10, 26), A.kain(warna), g, [0, 0.8, 0.03]); s.rotation.x = Math.PI / 2; k.rbox(0.13, 0.3, 0.06, 0.025, A.kain(warna), g, [0.14, 0.66, 0.35]).rotation.z = 0.15;
    const sayap = [-1, 1].map(d => { const q = A.gerak(g, [d * 0.34, 0.74, 0]); bola(0.2, b, [d * 0.06, -0.2, 0], [0.4, 1.25, 0.85], null, q, 14); return { q, d }; });
    return { g, kepak(a) { sayap.forEach(({ q, d }) => (q.rotation.z = d * a)); } };
  };

  Kartu.register({
    id: 'iglo', name: 'Iglo Aurora', opening: 'Sampul retak seperti es, iglo tersusun sendiri', tune: 'silent', bg: '#0a1c3c', img: 'img/iglo.jpg',
    defaults: { to: 'Untuk Ayah dan Ibu', message: 'Sejauh apa pun jaraknya, doa kita bertemu di langit yang sama. Selamat Natal, peluk hangat dari sini.', from: 'Dari anakmu di rantau' },

    cover(c, w) {
      c.textAlign = 'center'; c.fillStyle = '#f2fbff'; c.shadowColor = 'rgba(2,10,34,.85)'; c.shadowBlur = 16; c.shadowOffsetY = 3;
      c.font = '92px "Great Vibes", cursive'; c.fillText('Damai Natal', w / 2, 116);
      c.shadowBlur = 8; c.font = '500 21px Lora, serif'; c.fillText('di bawah langit aurora', w / 2, 158);
    },

    poster(k) {
      const A = alat(k), hidup = kutub(k, A, { auroraY: 1.5 }); pulau(k, A, 9, [[-1.3, -3.2, 0.5, 3, 5]]);
      k.light({ key: '#cfe2ff', power: 1.7, from: [-6, 9, 6], sky: '#8fe6d6', ground: '#2a4a86', fill: 0.85, size: 7, env: 0.5, map: 2048 });
      const ig = buatIglo(k, A, k.scene); ig.G.position.set(1.15, 0.5, -3.0); ig.G.rotation.y = -0.15;
      const ibu = beruang(k, A, k.scene, { s: 1 }); ibu.g.position.set(-0.75, 0, 0.6); ibu.g.rotation.y = 0.22; const anak = beruang(k, A, k.scene, { s: 0.6, syal: '#1f9a8a', garis: '#ffd98a', muda: true }); anak.g.position.set(1.02, 0, 1.45); anak.g.rotation.y = -0.2;
      const pg = penguin(k, A, k.scene); pg.g.position.set(2.15, 0.05, 0.4); pg.g.rotation.y = -0.5; pg.g.scale.setScalar(0.85); pg.kepak(0.6);
      A.lebur(k.scene); hidup(2.2); ig.update(20, 0, 1); ibu.hidup(0.9); anak.hidup(2.4, 1); k.snow(150, [11, 9, 7], [0, 4, 0], { dot: 0.05, speed: 0.4 });
      return { shots: [{ t: 0, look: [0.25, 2.55, 0], dir: [0.03, 0.05, 1], fit: [5.1, 7.1] }], update() {} };
    },

    build(k) {
      const T = k.THREE, { seg, E, lerp, clamp } = k, PI = Math.PI, A = alat(k), tegak = k.portrait;
      const IX = tegak ? 1.35 : -1.9, IZ = tegak ? -4.6 : -2.2, HB = tegak ? 4.85 : 0.45, hidup = kutub(k, A, { auroraY: tegak ? 4.5 : 1.8 });
      const tinggi = pulau(k, A, 9.2, tegak ? [[0, -4.8, HB, 3.9, 6.2]] : [[IX, IZ, HB, 2.8, 4.6]]);
      k.light({ key: '#cfe2ff', power: 1.7, from: [-6, 13, 9], sky: '#8fe6d6', ground: '#2a4a86', fill: 0.85, size: 10, env: 0.5, map: 2048 });
      const ig = buatIglo(k, A, k.scene); ig.G.position.set(IX, HB - 0.02, IZ); ig.G.rotation.y = tegak ? -0.3 : 0.12;

      const ibu = beruang(k, A, k.scene, { s: tegak ? 0.86 : 0.98 }), anak = beruang(k, A, k.scene, { s: tegak ? 0.52 : 0.58, syal: '#1f9a8a', garis: '#ffd98a', muda: true });
      const taruh = (o, x, z, ry) => { o.g.position.set(x, tinggi(x, z) - 0.04, z); o.g.rotation.y = ry; };
      if (tegak) { taruh(ibu, -2.05, -3.3, 0.3); taruh(anak, -0.72, -2.45, 0.05); } else { taruh(ibu, -4.75, 0.9, 0.35); taruh(anak, -3.5, 1.9, 0.15); }

      // penguin: satu menyapa, tiga meluncur di atas perut mengitari es
      const sapa = penguin(k, A, k.scene, '#d2303a'), SP = tegak ? [1.95, 2.8] : [-0.75, 2.2]; sapa.g.position.set(SP[0], tinggi(...SP), SP[1]); sapa.g.rotation.y = tegak ? -0.25 : 0.1; sapa.g.scale.setScalar(tegak ? 0.62 : 0.95);
      const luncur = [0, 1, 2].map(i => ({ p: penguin(k, A, k.scene, ['#e9a13a', '#1f9a8a', '#d2303a'][i]), f: [0, 0.075, 0.55][i] }));
      const jalur = f => { const a = f * 2 * PI, cx = 0, cz = tegak ? 1.5 : 0.6; return [cx + Math.sin(a) * (tegak ? 4.6 : 7.0), cz + Math.cos(a) * (tegak ? 2.1 : 4.1)]; };

      /* ---------- papan ucapan dari bongkah es ---------- */
      const PW = tegak ? 4.85 : 4.75, PH = 3.75, SX = tegak ? 0 : 3.05, SZ = tegak ? 1.0 : 0.4, PY = tegak ? 2.55 : 2.95, papan = A.gerak(k.scene, [SX, 0, SZ]); if (!tegak) papan.rotation.y = -0.06;
      const kaca = new T.MeshPhysicalMaterial({ color: '#7fc0e6', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08, emissive: '#1d6fa0', emissiveIntensity: 0.18 }); k.rbox(PW + 0.62, PH + 0.62, 0.5, 0.13, kaca, papan, [0, PY, -0.27]);
      const sm = salju(k, A, '#eaf4ff'), r = k.rng(14); const gumpal = (y, n, s0, z) => { for (let i = 0; i < n; i++) { const f = i / (n - 1) - 0.5, q = k.ball(1, sm, papan, [f * (PW + 0.55), y + r() * 0.05, -0.27 + z], 16); q.scale.set((PW / n) * (0.85 + r() * 0.35), s0 * (0.8 + r() * 0.5), 0.36 + r() * 0.08); } };
      gumpal(PY + PH / 2 + 0.33, 9, 0.17, 0); gumpal(PY - PH / 2 - 0.62, 9, 0.38, 0.05); for (const s of [-1, 1]) { const q = k.ball(0.75, sm, papan, [s * (PW / 2 + 0.15), 0.25, 0.05], 20); q.scale.set(1.1, 0.75, 0.9); }
      for (let i = 0; i < 9; i++) { const c = k.cone(0.05 + r() * 0.035, 0.18 + r() * 0.24, A.glasir('#c4e8fb'), papan, [(i / 8 - 0.5) * (PW + 0.3), 0, 0.02], 10); c.position.y = PY + PH / 2 + 0.2 - c.geometry.parameters.height / 2; c.rotation.x = PI; }
      k.message(PW, PH, { px: 1500, bg: '#f3faff', ink: '#17325c', accent: '#b4213a', radius: 0.04, pad: 0.12, decor: (c, w, h) => {
        c.strokeStyle = '#8fc3e4'; c.lineWidth = 5; c.beginPath(); c.roundRect(40, 40, w - 80, h - 80, 34); c.stroke(); c.lineCap = 'round';
        for (const [x, y, s] of [[96, 96, 1], [w - 96, 96, 1], [96, h - 96, 1], [w - 96, h - 96, 1]]) { c.fillStyle = '#f3faff'; c.beginPath(); c.arc(x, y, 62 * s, 0, 7); c.fill(); c.strokeStyle = '#5fa9d6'; c.lineWidth = 6; for (let i = 0; i < 6; i++) { c.save(); c.translate(x, y); c.rotate(i * PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -46); c.moveTo(0, -27); c.lineTo(-12, -39); c.moveTo(0, -27); c.lineTo(12, -39); c.stroke(); c.restore(); } }
      } }, papan, [0, PY, 0.05]);
      // untaian lampu di tepi papan
      const jl = [], X = PW / 2 + 0.17, Y = PH / 2 + 0.17; for (let i = 0; i < 13; i++) jl.push([(i / 12 - 0.5) * 2 * X, PY - Y]); for (const s of [-1, 1]) for (let i = 1; i < 9; i++) jl.push([s * X, PY - Y + (i / 9) * 2 * Y]);
      const lampuG = new T.InstancedMesh(new T.SphereGeometry(0.085, 12, 9), new T.MeshBasicMaterial({ toneMapped: false }), jl.length), W = ['#ffd27a', '#ff7a6a', '#7af0c4', '#ffb0e0'].map(x => new T.Color(x)), Q = new T.Object3D(), cw = new T.Color(); jl.forEach(([x, y], i) => { Q.position.set(x, y, 0.06); Q.scale.set(1, 1.2, 1); Q.updateMatrix(); lampuG.setMatrixAt(i, Q.matrix); lampuG.setColorAt(i, W[i % 4]); }); papan.add(lampuG);
      k.halo('#7fd8ff', 9, papan, [0, PY, -0.8], 0.25);
      A.lebur(k.scene);

      /* ---------- sampul yang retak: bidang dibagi menjadi pecahan cembung ---------- */
      const CW = 5, CH = 7, CX = tegak ? 0 : -1, CY = 3.7, CZ = 6.6, pusat = [0.55, -0.7], q0 = k.rng(77), titik = [];
      for (let ring = 0, no = 0; ring < 5; ring++) { const m = [1, 5, 8, 11, 12][ring], R = [0, 0.75, 1.65, 2.75, 4.1][ring]; for (let i = 0; i < m; i++, no++) { const a = (i + q0() * 0.7) / m * 2 * PI + ring, d = R * (0.85 + q0() * 0.3); titik.push([clamp(pusat[0] + Math.cos(a) * d, -2.4, 2.4), clamp(pusat[1] + Math.sin(a) * d, -3.4, 3.4)]); } }
      const depan = new T.MeshBasicMaterial({ map: k.coverTex, toneMapped: false }), sisi = new T.MeshPhysicalMaterial({ color: '#8fcdf0', roughness: 0.15, clearcoat: 1, emissive: '#2f86b8', emissiveIntensity: 0.35, side: T.DoubleSide }), KG = k.group(k.scene, [CX, CY, CZ]);
      const pecah = titik.map(([x, y], i) => {
        let P = [[-CW / 2, -CH / 2], [CW / 2, -CH / 2], [CW / 2, CH / 2], [-CW / 2, CH / 2]];
        titik.forEach(([u, v], j) => { if (i === j || !P.length) return; const nx = u - x, ny = v - y, c = (nx * (u + x) + ny * (v + y)) / 2, f = p => p[0] * nx + p[1] * ny - c, o = []; P.forEach((p, n) => { const b = P[(n + 1) % P.length], fa = f(p), fb = f(b); if (fa <= 0) o.push(p); if (fa * fb < 0) { const s = fa / (fa - fb); o.push([p[0] + (b[0] - p[0]) * s, p[1] + (b[1] - p[1]) * s]); } }); P = o; });
        if (P.length < 3) return null; const cx = P.reduce((a, p) => a + p[0], 0) / P.length, cy = P.reduce((a, p) => a + p[1], 0) / P.length, d = 0.17, pf = [], uf = [], ps = [];
        P.forEach((p, n) => { const b = P[(n + 1) % P.length], A1 = [p[0] - cx, p[1] - cy], B1 = [b[0] - cx, b[1] - cy]; pf.push(0, 0, 0, ...A1, 0, ...B1, 0); for (const s of [[cx, cy], p, b]) uf.push(s[0] / CW + 0.5, s[1] / CH + 0.5); const k1 = 0.94; ps.push(...A1, 0, A1[0] * k1, A1[1] * k1, -d, ...B1, 0, ...B1, 0, A1[0] * k1, A1[1] * k1, -d, B1[0] * k1, B1[1] * k1, -d, 0, 0, -d, B1[0] * k1, B1[1] * k1, -d, A1[0] * k1, A1[1] * k1, -d); });
        const g = k.group(KG, [cx, cy, 0]), geo = (v, u) => { const e = new T.BufferGeometry(); e.setAttribute('position', new T.Float32BufferAttribute(v, 3)); if (u) e.setAttribute('uv', new T.Float32BufferAttribute(u, 2)); e.computeVertexNormals(); return e; };
        k.mesh(geo(pf, uf), depan, g, null, false); k.mesh(geo(ps), sisi, g).receiveShadow = false; const jr = Math.hypot(cx - pusat[0], cy - pusat[1]);
        return { g, cx, cy, jr, v: [(cx - pusat[0]) * (0.7 + q0() * 0.6), (cy - pusat[1]) * 0.45 + 0.6 + q0() * 1.3, 1.0 + q0() * 2.6 - jr * 0.25], w: [q0() * 5 - 2.5, q0() * 5 - 2.5, q0() * 3 - 1.5], s: q0() };
      }).filter(Boolean);

      const utuh = k.cover(CW, CH, k.scene, [CX, CY, CZ - 0.012], [0, 0, 1, 1], '#a9d9f2');
      const akhir = tegak ? { look: [0, 4.3, 0], dir: [0.02, 0.1, 1], fit: [6.0, 10.35] } : { look: [0.12, 3.0, 0], dir: [0, 0.13, 1], fit: [12.8, 7.7] }, I = [IX, HB + 1.1, IZ];
      k.snow(260, [18, 13, 14], [0, 5.5, 0], { dot: 0.07, speed: 0.5 });
      return {
        duration: 7.2,
        shots: [{ t: 0, look: [CX, CY, CZ], dir: [0, 0, 1], fit: [5.4, 7.6] }, { t: 1.1, look: [CX, CY, CZ], dir: [0, 0, 1], fit: [5.3, 7.45] }, { t: 2.6, look: [I[0], I[1] + 0.5, I[2]], dir: [0.42, 0.25, 1], fit: [6.2, 6.4], ease: E.sine }, { t: 4.7, look: [I[0], I[1] + 0.1, I[2]], dir: [-0.12, 0.3, 1], fit: [5.8, 5.6], ease: E.sine }, { t: 6.8, ...akhir }],
        update(t) {
          hidup(t); ig.update(t, 1.5, 2.4); ibu.hidup(t); anak.hidup(t * 1.2, 1.4);
          sapa.kepak(0.9 + Math.sin(t * 6) * 0.45 * clamp(Math.sin(t * 0.8) * 3)); sapa.g.position.y = tinggi(...SP) + Math.abs(Math.sin(t * 3)) * 0.12 * clamp(Math.sin(t * 0.8) * 3); sapa.g.rotation.z = Math.sin(t * 3) * 0.05;
          luncur.forEach(({ p, f }, i) => { const u = f + t * 0.045, [x, z] = jalur(u), [x2, z2] = jalur(u + 0.004), y = tinggi(x, z), y2 = tinggi(x2, z2); p.g.position.set(x, y + 0.3, z); p.g.rotation.set(PI / 2 - Math.atan2(y2 - y, Math.hypot(x2 - x, z2 - z)) - 0.06, Math.atan2(x2 - x, z2 - z), Math.sin(t * 2.2 + i) * 0.12, 'YXZ'); p.g.scale.setScalar(tegak ? 0.72 : 0.82); p.kepak(0.7 + Math.sin(t * 5 + i) * 0.25); });
          const n = seg(t, 5.0, 6.1, E.back); papan.visible = t > 4.95; papan.position.y = lerp(-6.2, 0, n); papan.rotation.z = Math.sin(clamp((t - 5) / 1.5) * PI * 5) * 0.012 * (1 - n * 0.9);
          jl.forEach((_, i) => { cw.copy(W[i % 4]).multiplyScalar(0.82 + 0.28 * Math.sin(t * 2.4 + i * 1.7)); lampuG.setColorAt(i, cw); }); lampuG.instanceColor.needsUpdate = true;
          utuh.visible = t < 0.62; KG.visible = t >= 0.62 && t < 4; if (KG.visible) pecah.forEach(p => {
            const r1 = seg(t, 0.62 + p.jr * 0.075, 0.8 + p.jr * 0.075, E.out), mulai = 1.18 + p.jr * 0.1 + p.s * 0.12, e = Math.max(0, t - mulai), y = p.cy + p.v[1] * e - 4.9 * e * e;
            p.g.position.set(p.cx * (1 + r1 * 0.012) + p.v[0] * e, y, r1 * (p.s - 0.4) * 0.16 + p.v[2] * e); p.g.rotation.set(r1 * (p.s - 0.5) * 0.11 + p.w[0] * e, r1 * (((p.s * 7) % 1) - 0.5) * 0.13 + p.w[1] * e, p.w[2] * e); p.g.scale.setScalar(1 - r1 * 0.012); p.g.visible = y > -5.5;
          });
        }
      };
    }
  });
})();
