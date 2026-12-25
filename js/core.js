/* Kartu Natal 3D: mesin bersama untuk semua kartu.
   Setiap kartu mendaftar lewat Kartu.register({...}) dan membangun adegannya dengan "kit" (k). */
(function () {
  'use strict';
  const T = window.THREE;
  const Kartu = (window.Kartu = { cards: [], register(def) { def.src = document.currentScript && document.currentScript.src; this.cards.push(def); }, byId(id) { return this.cards.find(c => c.id === id); } });

  /* ---------- easing & waktu ---------- */
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const E = {
    lin: p => p,
    in: p => p * p * p,
    out: p => 1 - (1 - p) ** 3,
    io: p => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2),
    sine: p => 0.5 - Math.cos(Math.PI * p) / 2,
    back: p => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2,
    bounce: p => {
      const n = 7.5625, d = 2.75;
      if (p < 1 / d) return n * p * p;
      if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
      if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
      return n * (p -= 2.625 / d) * p + 0.984375;
    },
    spring: p => (p <= 0 ? 0 : p >= 1 ? 1 : 1 - Math.exp(-6 * p) * Math.cos(11 * p) * (1 - p))
  };
  /* seg(t, mulai, selesai, ease): 0 sebelum mulai, 1 sesudah selesai */
  const seg = (t, a, b, ease = E.io) => ease(clamp((t - a) / (b - a)));
  /* angka acak yang selalu sama untuk seed yang sama */
  const rng = (s = 1) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let x = Math.imul(s ^ (s >>> 15), 1 | s); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

  /* ---------- huruf ---------- */
  const FONTS = {
    klasik: { label: 'Klasik', css: '"Yeseva One", Georgia, serif', head: 1, body: '"Lora", Georgia, serif' },
    tangan: { label: 'Tulisan tangan', css: '"Caveat", "Segoe Print", cursive', head: 1.18, body: '"Caveat", "Segoe Print", cursive', scale: 1.22 },
    ceria: { label: 'Ceria', css: '"Grandstander", "Comic Sans MS", sans-serif', head: 1, body: '"Grandstander", "Comic Sans MS", sans-serif' },
    anggun: { label: 'Anggun', css: '"Great Vibes", "Snell Roundhand", cursive', head: 1.3, body: '"Lora", Georgia, serif' }
  };
  Kartu.FONTS = FONTS;
  Kartu.loadFonts = () => {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const want = ['400 40px "Yeseva One"', '500 40px Lora', 'italic 500 40px Lora', '600 40px Caveat', '500 40px Grandstander', '700 40px Grandstander', '400 40px "Great Vibes"'];
    return Promise.race([Promise.allSettled(want.map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 3500))]);
  };

  function wrap(ctx, text, max) {
    const out = [];
    for (const para of String(text).split('\n')) {
      let line = '';
      for (let word of para.split(/\s+/)) {
        while (ctx.measureText(word).width > max && word.length > 1) {      // kata sangat panjang dipotong
          let n = word.length; while (n > 1 && ctx.measureText(word.slice(0, n)).width > max) n--;
          if (line) { out.push(line); line = ''; }
          out.push(word.slice(0, n)); word = word.slice(n);
        }
        const next = line ? line + ' ' + word : word;
        if (ctx.measureText(next).width > max && line) { out.push(line); line = word; } else line = next;
      }
      out.push(line);
    }
    return out;
  }

  /* Tulis "Untuk", isi, dan "Dari" ke kotak (x,y,w,h), ukuran huruf menyesuaikan otomatis */
  function writeMessage(ctx, text, box, ink, accent) {
    const f = FONTS[text.font] || FONTS.klasik, { x, y, w, h } = box, bs = f.scale || 1;
    const to = (text.to || '').trim(), msg = (text.message || '').trim(), from = (text.from || '').trim();
    let size = h * 0.15, head, lines, sign, lh, total;
    for (; size > 8; size *= 0.95) {
      const hs = size * 1.28 * f.head;
      ctx.font = `${hs}px ${f.css}`; head = to ? wrap(ctx, to, w) : [];
      ctx.font = `500 ${size * bs}px ${f.body}`; lines = msg ? wrap(ctx, msg, w) : [];
      ctx.font = `${size * 0.98 * f.head}px ${f.css}`; sign = from ? wrap(ctx, from, w) : [];
      lh = size * bs * 1.32;
      total = head.length * hs * 1.12 + (head.length ? size * 0.45 : 0) + lines.length * lh + (sign.length ? size * 0.55 : 0) + sign.length * size * 1.2 * f.head;
      if (total <= h && head.length <= 2 && sign.length <= 2) break;
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const cx = x + w / 2, hs = size * 1.28 * f.head; let yy = y + (h - total) / 2;
    ctx.fillStyle = accent; ctx.font = `${hs}px ${f.css}`;
    for (const l of head) { ctx.fillText(l, cx, yy + hs * 0.56); yy += hs * 1.12; }
    if (head.length) yy += size * 0.45;
    ctx.fillStyle = ink; ctx.font = `500 ${size * bs}px ${f.body}`;
    for (const l of lines) { ctx.fillText(l, cx, yy + lh / 2); yy += lh; }
    if (sign.length) yy += size * 0.55;
    ctx.fillStyle = accent; ctx.font = `${size * 0.98 * f.head}px ${f.css}`;
    for (const l of sign) { ctx.fillText(l, cx, yy + size * 0.6 * f.head); yy += size * 1.2 * f.head; }
  }
  Kartu.writeMessage = writeMessage;

  /* ---------- sampul 2D (dipakai galeri dan tekstur 3D) ---------- */
  const coverCache = {};
  Kartu.coverCanvas = def => {
    if (coverCache[def.id]) return coverCache[def.id];
    const c = document.createElement('canvas'); c.width = def.img ? 1000 : 750; c.height = c.width * 1.4;
    const ctx = c.getContext('2d');
    if (def.photo) ctx.drawImage(def.photo, 0, 0, c.width, c.height);      // sampul 3D yang sudah dirender (img/<id>.jpg)
    else { ctx.scale(c.width / 500, c.width / 500); if (def.img) { ctx.fillStyle = def.bg; ctx.fillRect(0, 0, 500, 700); } def.cover(ctx, 500, 700); }
    return (coverCache[def.id] = c);
  };

  /* muat gambar sampul bila kartu memakainya */
  Kartu.loadCover = def => !def.img || def.photo ? Promise.resolve() : new Promise(ok => { const i = new Image(); i.onload = () => { def.photo = i; delete coverCache[def.id]; ok(); }; i.onerror = ok; i.src = def.img; });

  /* ---------- kit: alat bantu untuk satu adegan ---------- */
  function makeKit(stage, def, text) {
    const scene = stage.scene, k = { THREE: T, scene, text, portrait: stage.aspect < 0.95, aspect: stage.aspect, clamp, lerp, E, seg, rng };
    k.panels = []; const mats = new Map(); const redraws = []; let snowT = [];
    k.redraw = () => redraws.forEach(f => f());
    k.tick = t => snowT.forEach(f => f(t));

    /* material bertekstur kertas/kayu lembut; opts = opsi MeshStandardMaterial */
    k.mat = (color, opts = {}) => {
      const key = color + JSON.stringify(opts);
      if (!mats.has(key)) mats.set(key, new T.MeshStandardMaterial(Object.assign({ color, roughness: 0.82, metalness: 0 }, opts)));
      return mats.get(key);
    };
    k.gold = () => k.mat('#e2b04a', { metalness: 0.85, roughness: 0.28, envMapIntensity: 1.3 });
    k.glow = (color, power = 1.6) => k.mat(color, { emissive: color, emissiveIntensity: power, roughness: 0.5 });

    k.mesh = (geo, material, parent = scene, pos, shadow = true) => {
      const m = new T.Mesh(geo, typeof material === 'string' ? k.mat(material) : material);
      if (pos) m.position.set(...pos); m.castShadow = m.receiveShadow = shadow; parent && parent.add(m); return m;
    };
    k.group = (parent = scene, pos) => { const g = new T.Group(); if (pos) g.position.set(...pos); parent.add(g); return g; };
    k.box = (w, h, d, m, parent, pos) => k.mesh(new T.BoxGeometry(w, h, d), m, parent, pos);
    k.cyl = (rt, rb, h, m, parent, pos, n = 24) => k.mesh(new T.CylinderGeometry(rt, rb, h, n), m, parent, pos);
    k.cone = (r, h, m, parent, pos, n = 24) => k.mesh(new T.ConeGeometry(r, h, n), m, parent, pos);
    k.ball = (r, m, parent, pos, n = 20) => k.mesh(new T.SphereGeometry(r, n, Math.ceil(n * 0.7)), m, parent, pos);
    /* bangun datar dari titik [[x,y],...] ditebalkan sedalam d; berpusat di z=0 */
    k.cut = (pts, d, m, parent, pos, bevel = 0) => {
      const s = pts instanceof T.Shape ? pts : new T.Shape(pts.map(p => new T.Vector2(p[0], p[1])));
      const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 14 });
      g.translate(0, 0, -d / 2); return k.mesh(g, m, parent, pos);
    };
    /* balok bersudut bulat (r = jari-jari sudut), memberi kilau halus di tepinya */
    k.rbox = (w, h, d, r, m, parent, pos) => {
      r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001); const x = w / 2 - r, y = h / 2 - r, s = new T.Shape();
      s.absarc(x, y, 0.0001, 0, Math.PI / 2); s.absarc(-x, y, 0.0001, Math.PI / 2, Math.PI); s.absarc(-x, -y, 0.0001, Math.PI, Math.PI * 1.5); s.absarc(x, -y, 0.0001, Math.PI * 1.5, Math.PI * 2);
      const g = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelSize: r, bevelThickness: r, bevelSegments: 4, curveSegments: 2 }); g.translate(0, 0, -(d - 2 * r) / 2); return k.mesh(g, m, parent, pos);
    };
    /* benda putar (gelas, lonceng, bola hias): pts = [[jari-jari, y], ...] dari bawah ke atas */
    k.lathe = (pts, m, parent, pos, n = 48) => k.mesh(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), n), m, parent, pos);
    /* material fisik: {clearcoat} untuk cat/porselen, {sheen, sheenColor} untuk kain/bulu */
    const phys = new Map();
    k.phys = (color, opts = {}) => { const key = color + JSON.stringify(opts); if (!phys.has(key)) phys.set(key, new T.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.45 }, opts))); return phys.get(key); };
    k.tube = (pts, r, m, parent, n = 60) => k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n, r, 8), m, parent);
    k.starPts = (R, r = R * 0.45, n = 5) => Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; });
    k.star = (R, m, parent, pos) => k.cut(k.starPts(R), R * 0.22, m || k.gold(), parent, pos, R * 0.05);

    /* tekstur dari canvas; draw(ctx,w,h) */
    k.canvasTex = (w, h, draw) => {
      const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
      const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 8; return x;
    };
    /* bidang datar bergambar, menghadap +z; opts: {side, transparent, lit} */
    k.plane = (w, h, tex, parent = scene, pos, opts = {}) => {
      const M = opts.lit ? T.MeshStandardMaterial : T.MeshBasicMaterial;
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new M({ map: tex, transparent: !!opts.transparent, side: opts.side ?? T.FrontSide, depthWrite: !opts.transparent, ...(opts.lit ? { roughness: 0.9 } : { toneMapped: false }) }));
      if (pos) m.position.set(...pos); m.receiveShadow = !!opts.lit; parent.add(m); return m;
    };

    /* tekstur sampul kartu (sama dengan gambar di galeri), rasio 5:7 */
    k.coverTex = new T.CanvasTexture(Kartu.coverCanvas(def)); k.coverTex.colorSpace = T.SRGBColorSpace; k.coverTex.anisotropy = 8;
    /* potongan sampul. part = [u0,v0,u1,v1] (0..1, v dari bawah). Depan = sampul, belakang = kertas */
    k.cover = (w, h, parent = scene, pos, part = [0, 0, 1, 1], back = '#fbf4e6') => {
      const g = new T.Group(); if (pos) g.position.set(...pos); parent.add(g);
      const geo = new T.PlaneGeometry(w, h), uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, lerp(part[0], part[2], uv.getX(i)), lerp(part[1], part[3], uv.getY(i)));
      const f = new T.Mesh(geo, new T.MeshBasicMaterial({ map: k.coverTex, toneMapped: false })); f.position.z = 0.012; g.add(f);
      const b = k.mesh(new T.BoxGeometry(w, h, 0.02), back, g); b.castShadow = true; return g;
    };

    /* panel ucapan: bidang w×h berisi teks pengguna, selalu terang dan terbaca, teks diperbarui langsung.
       opts: {bg, ink, accent, decor(ctx,W,H), pad (0..0.4), radius (0..0.5), px} ; bg null = transparan */
    k.message = (w, h, opts = {}, parent = scene, pos) => {
      const px = opts.px || 1100, W = w >= h ? px : Math.round((px * w) / h), H = w >= h ? Math.round((px * h) / w) : px;
      const c = document.createElement('canvas'); c.width = W; c.height = H; const ctx = c.getContext('2d');
      const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
      const draw = () => {
        ctx.clearRect(0, 0, W, H); ctx.save();
        if (opts.bg) { ctx.fillStyle = opts.bg; ctx.beginPath(); ctx.roundRect(0, 0, W, H, (opts.radius || 0) * Math.min(W, H)); ctx.fill(); }
        if (opts.decor) { ctx.save(); opts.decor(ctx, W, H); ctx.restore(); }
        const p = (opts.pad ?? 0.12) * Math.min(W, H);
        writeMessage(ctx, k.text, { x: p, y: p, w: W - 2 * p, h: H - 2 * p }, opts.ink || '#3b1f1a', opts.accent || '#a81e2d');
        ctx.restore(); tex.needsUpdate = true;
      };
      draw(); redraws.push(draw);
      const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, side: opts.side ?? T.FrontSide }));
      if (pos) m.position.set(...pos); parent.add(m); m.renderOrder = 5; k.panels.push(m); return m;
    };

    /* cahaya: satu matahari/bulan dengan bayangan + pengisi langit/tanah */
    k.light = ({ key = '#fff1d6', power = 2.4, from = [4, 8, 6], sky = '#dfe9ff', ground = '#6b4a3a', fill = 0.9, size = 7, env = 0.35, map = 1024 } = {}) => {
      const d = new T.DirectionalLight(key, power); d.position.set(...from); d.castShadow = true;
      d.shadow.mapSize.set(map, map); d.shadow.bias = -0.0006; d.shadow.normalBias = 0.03; d.shadow.radius = 4;
      Object.assign(d.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: 40 });
      const h = new T.HemisphereLight(sky, ground, fill); scene.add(d, d.target, h);
      scene.environment = stage.env; k.envPower = env; return { key: d, hemi: h };
    };
    k.bulb = (color, power, dist, parent = scene, pos = [0, 0, 0]) => { const p = new T.PointLight(color, power, dist, 1.8); p.position.set(...pos); parent.add(p); return p; };

    /* langit gradasi: colors = [atas, tengah, bawah] */
    k.sky = (...colors) => {
      const x = k.canvasTex(16, 512, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v)); c.fillStyle = g; c.fillRect(0, 0, w, h); });
      scene.background = x; return x;
    };
    /* kilau lembut (sprite aditif) */
    let glowTex;
    k.halo = (color, size, parent = scene, pos = [0, 0, 0], opacity = 0.8) => {
      glowTex = glowTex || k.canvasTex(128, 128, (c, w) => { const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, w); });
      const s = new T.Sprite(new T.SpriteMaterial({ map: glowTex, color, transparent: true, opacity, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false }));
      s.scale.setScalar(size); s.position.set(...pos); parent.add(s); return s;
    };
    /* salju turun otomatis: n butir di kotak [w,h,d] berpusat di pos. Kembalikan Points (atur .material.opacity) */
    k.snow = (n = 350, size = [12, 9, 8], pos = [0, 3, 0], { speed = 0.7, dot = 0.09, color = '#ffffff', seed = 7, parent = scene } = {}) => {
      k.halo('#fff', 0.001).visible = false;
      const r = rng(seed), g = new T.BufferGeometry(), a = new Float32Array(n * 3), b = [];
      for (let i = 0; i < n; i++) b.push([r() - 0.5, r(), r() - 0.5, 0.6 + r() * 0.8, r() * 6.28]);
      g.setAttribute('position', new T.BufferAttribute(a, 3));
      const p = new T.Points(g, new T.PointsMaterial({ map: glowTex, color, size: dot * 1.8, transparent: true, opacity: 0.95, depthWrite: false, toneMapped: false }));
      p.position.set(...pos); p.frustumCulled = false; parent.add(p);
      const f = t => { for (let i = 0; i < n; i++) { const q = b[i]; let y = (q[1] - (t * speed * q[3]) / size[1]) % 1; if (y < 0) y += 1; a[i * 3] = q[0] * size[0] + Math.sin(t * 0.7 + q[4]) * 0.25; a[i * 3 + 1] = (y - 0.5) * size[1]; a[i * 3 + 2] = q[2] * size[2] + Math.cos(t * 0.5 + q[4]) * 0.2; } g.attributes.position.needsUpdate = true; };
      f(0); snowT.push(f); return p;
    };
    return k;
  }

  /* ---------- panggung: renderer, kamera, waktu ---------- */
  Kartu.Stage = class {
    constructor(canvas) {
      this.canvas = canvas;
      const r = (this.r = new T.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' }));
      r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.12;
      this.camera = new T.PerspectiveCamera(32, 1, 0.1, 200); this.aspect = 1; this.t = 0; this.speed = 1; this.yaw = this.pitch = this.yawT = this.pitchT = 0; this.zoom = this.zoomT = 1; this.focus = this.focusT = 0; this.quality = 1;
      const es = new T.Scene(), sph = new T.Mesh(new T.SphereGeometry(5, 16, 12), new T.MeshBasicMaterial({ color: '#50586a', side: T.BackSide })); es.add(sph);
      [['#fff4dd', 3, 3, 2, 2.2], ['#ffd9a0', -3, 2, 3, 1.4], ['#bcd4ff', 0, 4, -2, 2]].forEach(([c, x, y, z, s]) => { const m = new T.Mesh(new T.SphereGeometry(s * 0.5, 12, 8), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(5) })); m.position.set(x, y, z); es.add(m); });
      const pm = new T.PMREMGenerator(r); this.env = pm.fromScene(es, 0.04).texture; pm.dispose();
    }
    size(w, h) { this.w = w; this.h = h; this.aspect = w / h; this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * this.quality); this.r.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); }
    clear() {
      if (!this.scene) return;
      this.scene.traverse(o => { o.geometry && o.geometry.dispose(); [].concat(o.material || []).forEach(m => { ['map', 'alphaMap', 'emissiveMap', 'bumpMap', 'roughnessMap'].forEach(n => m[n] && m[n].dispose()); m.dispose(); }); o.shadow && o.shadow.map && o.shadow.map.dispose(); });
      if (this.scene.background && this.scene.background.dispose) this.scene.background.dispose();
      this.scene = this.inst = this.kit = null;
    }
    load(def, text, t = 0, builder = 'build') {
      this.clear(); this.def = def; this.scene = new T.Scene(); this.kit = makeKit(this, def, text); this.inst = def[builder](this.kit); this.duration = this.inst.duration || 0; this.portrait = this.kit.portrait;
      if (this.kit.envPower != null) { const done = new Set(); this.scene.traverse(o => [].concat(o.material || []).forEach(m => { if (m.isMeshStandardMaterial && !done.has(m)) { done.add(m); m.envMapIntensity = (m.envMapIntensity ?? 1) * this.kit.envPower * (m.metalness > 0.4 || m.isMeshPhysicalMaterial ? 2.4 : 1); } })); }
      this.t = t; this.yaw = this.yawT = this.pitch = this.pitchT = 0; this.zoom = this.zoomT = 1;
    }
    setText(text) { if (this.kit) { this.kit.text = text; this.kit.redraw(); } }
    /* shots: [{t, look:[x,y,z], dir:[x,y,z], fit:[lebar,tinggi], ease}]. Jarak kamera dihitung agar "fit" selalu masuk layar */
    aim(t) {
      const S = this.inst.shots; let i = 0; while (i < S.length - 1 && t >= S[i + 1].t) i++;
      const a = S[i], b = S[i + 1] || a, p = a === b ? 0 : (b.ease || E.io)(clamp((t - a.t) / (b.t - a.t)));
      const tan = Math.tan((this.camera.fov * Math.PI) / 360), dist = s => Math.max(s.fit[1] / 2 / tan, s.fit[0] / 2 / tan / this.aspect);
      const mix = n => new T.Vector3(...a[n]).lerp(new T.Vector3(...b[n]), p), look = mix('look'), dir = new T.Vector3(...a.dir).normalize().lerp(new T.Vector3(...b.dir).normalize(), p).normalize();
      const s = new T.Spherical().setFromVector3(dir); s.theta += this.yaw + (this.inst.sway ?? 0.05) * Math.sin(t * 0.45) * seg(t, this.duration - 1, this.duration + 2); s.phi = clamp(s.phi + this.pitch, 0.15, 1.62); s.radius = lerp(dist(a), dist(b), p) * this.zoom;
      this.camera.position.setFromSpherical(s).add(look);
      // mode menulis di HP: kamera mendekat lurus ke panel ucapan
      const m = this.kit.panels[0];
      if (this.focus > 0.002 && m) {
        m.updateWorldMatrix(true, false); m.geometry.boundingBox || m.geometry.computeBoundingBox(); const q = m.geometry.parameters, sc = m.getWorldScale(new T.Vector3()), c = m.localToWorld(m.geometry.boundingBox.getCenter(new T.Vector3())), n = m.getWorldDirection(new T.Vector3());
        const d = Math.max((q.height * sc.y * 1.12) / 2 / tan, (q.width * sc.x * 1.1) / 2 / tan / this.aspect), f = E.sine(clamp(this.focus));
        this.camera.position.lerp(c.clone().addScaledVector(n, d), f); look.lerp(c, f);
      }
      this.camera.lookAt(look);
    }
    render(t = this.t, dt = 0.016) {
      if (!this.inst) return;
      const q = 1 - Math.exp(-dt * 9); this.yaw += (this.yawT - this.yaw) * q; this.pitch += (this.pitchT - this.pitch) * q; this.zoom += (this.zoomT - this.zoom) * q; this.focus += (this.focusT - this.focus) * q;
      this.kit.tick(t); this.inst.update(t); this.aim(t); this.r.render(this.scene, this.camera);
    }
    step(dt) { this.t += dt * this.speed; this.render(this.t, dt); }
    drag(dx, dy) { this.yawT = clamp(this.yawT - dx * 0.006, -0.9, 0.9); this.pitchT = clamp(this.pitchT - dy * 0.004, -0.45, 0.4); }
    pinch(f) { this.zoomT = clamp(this.zoomT * f, 0.55, 1.3); }
  };
})();
