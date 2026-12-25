/* Galeri, editor teks, pemutar, dan penyimpanan kartu */
(function () {
  'use strict';
  const $ = id => document.getElementById(id), layar = $('layar'), kanvas = $('kanvas');
  const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches, 
    SITUS = 'https://rakha999888.github.io/3d-ucapan/',      // alamat publik situs, dipakai untuk tautan kartu
    HITUNG = 'https://abacus.jasoncameron.dev', RUANG = 'rakha999888-3d-ucapan/pengguna';
  const lokal = !/^http/.test(location.protocol) || /claude|localhost|127\.0\.0\.1/i.test(location.hostname), alamat = lokal ? SITUS : location.href.split(/[?#]/)[0];
  const UCAPAN = [
    'Selamat Natal! Semoga damai dan sukacita Natal tinggal di hatimu, hari ini dan sepanjang tahun yang baru.',
    'Jarak boleh jauh, tapi doaku selalu dekat. Selamat Natal, semoga kita segera berkumpul lagi.',
    'Terima kasih sudah menjadi bagian indah dari tahun ini. Selamat Natal dan sampai jumpa di cerita berikutnya!',
    'Semoga lilin kecil malam ini mengingatkan bahwa selalu ada terang, bahkan di hari yang paling gelap. Selamat Natal.',
    'Selamat Natal! Makan yang banyak, tidur yang cukup, dan jangan lupa bahagia bersama orang-orang tersayang.',
    'Kiranya kasih yang lahir di malam Natal menyertai langkahmu dan keluargamu. Tuhan memberkati.',
    'Selamat Natal dan Tahun Baru! Semoga semua rencana baikmu menemukan jalannya.'
  ];
  let stage, def, teks, ubahan = null, jalan = false, lalu = 0, suara = true, lihat = null, nUcapan = 0, sibuk = false;
  try { ubahan = JSON.parse(localStorage.getItem('kartu-natal-teks')); } catch (e) {}

  /* ---------- kartu kiriman: seluruh teks tersimpan di dalam tautan ---------- */
  const kode = o => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const urai = s => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0))));
  const rapikan = d => ({ to: String(d.to || '').slice(0, 50), message: String(d.message || '').slice(0, 240), from: String(d.from || '').slice(0, 50), font: Kartu.FONTS[d.font] ? d.font : 'klasik' });
  if (/^#kartu=/.test(location.hash)) try { lihat = urai(location.hash.slice(7)); } catch (e) {}
  if (lihat && !Kartu.byId(lihat.id)) lihat = null;

  /* ---------- galeri ---------- */
  function untaian() {
    const svg = $('untaian'), W = svg.clientWidth || 800, n = Math.max(2, Math.round(W / 330)), r = (i => () => (i = (i * 16807) % 2147483647) / 2147483647)(9), warna = ['#f0c25e', '#ff6b5a', '#fff1cf', '#7fd0c0'];
    const y = x => { const p = (x / W) * n % 1; return 8 + 46 * 4 * p * (1 - p); }; let a = '', b = '', l = '';
    for (let x = -6; x < W + 6; x += 2.6) { const q = y(Math.max(0, x)), s = r() * 6.28, d = 9 + r() * 9, t = `<path d="M${x.toFixed(1)} ${q.toFixed(1)}l${(Math.cos(s) * d).toFixed(1)} ${(Math.sin(s) * d).toFixed(1)}"/>`; r() < 0.5 ? (a += t) : (b += t); }
    for (let x = 16, i = 0; x < W; x += 34, i++) l += `<circle cx="${x}" cy="${(y(x) + 11).toFixed(1)}" r="11" fill="${warna[i % 4]}" opacity=".22"/><circle cx="${x}" cy="${(y(x) + 11).toFixed(1)}" r="5" fill="${warna[i % 4]}"/>`;
    svg.innerHTML = `<g stroke-width="2.6" stroke-linecap="round"><g stroke="#123d31">${a}</g><g stroke="#2f7a5f">${b}</g></g>${l}`;
  }
  function galeri() {
    const isi = l => l.map((c, i) => `<li><button class="kartu" id="k-${c.id}" style="--r:${[-1.6, 1.1, -0.7, 1.8, -1.2][i % 5]}deg;--c:${c.bg}"><canvas width="600" height="840"></canvas><b>${c.name}</b><span>${c.opening}</span></button></li>`).join('');
    const baru = Kartu.cards.filter(c => c.img), lama = Kartu.cards.filter(c => !c.img), urut = [...baru, ...lama];
    $('daftar').innerHTML = isi(baru); $('daftar2').innerHTML = isi(lama);
    Kartu.cards.forEach(c => ($('k-' + c.id).onclick = () => buka(c)));
    untaian(); addEventListener('resize', untaian);
    const lukis = c => { const x = $('k-' + c.id).querySelector('canvas').getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(Kartu.coverCanvas(c), 0, 0, 600, 840); };
    Kartu.loadFonts().then(async () => { rute(); for (const c of urut) { await Kartu.loadCover(c); lukis(c); await new Promise(r => setTimeout(r)); } });
    pengguna();
  }
  /* jumlah pengguna: tiap browser dihitung satu kali; bila layanan hitung mati, angkanya disembunyikan */
  async function pengguna() {
    let pernah = false; try { pernah = localStorage.getItem('kartu-natal-dihitung'); } catch (e) {}
    try {
      const r = await fetch(`${HITUNG}/${pernah || lokal ? 'get' : 'hit'}/${RUANG}`), n = (await r.json()).value; if (!r.ok || !(n > 0)) return;
      if (!lokal) try { localStorage.setItem('kartu-natal-dihitung', '1'); } catch (e) {}
      $('jumlah').textContent = `Sudah dipakai ${Number(n).toLocaleString('id-ID')} pengguna`; $('jumlah').hidden = false;
    } catch (e) {}
  }

  /* ---------- pemutar ---------- */
  function ukur() {
    if (layar.hidden) return;
    const vv = window.visualViewport, H = vv ? vv.height : innerHeight, W = innerWidth;
    layar.style.setProperty('--vh', H + 'px'); layar.classList.toggle('samping', W >= 900 || (W > H * 1.05 && W >= 640));
    const p = $('panggung'), edit = layar.classList.contains('edit') && !layar.classList.contains('samping'); if (!stage || !p.clientWidth) return;
    stage.size(p.clientWidth, p.clientHeight); stage.focusT = edit ? 1 : 0;
    if (def && stage.inst && !edit && stage.portrait !== stage.aspect < 0.95) stage.load(def, teks, Math.max(stage.t, 0));
    if (stage.inst) stage.render(stage.t, 0);
  }
  let lambat = 0;
  function bingkai(now) {
    if (!jalan) return; requestAnimationFrame(bingkai);
    const asli = (now - lalu) / 1000; lalu = now; if (document.hidden) return;
    lambat = asli > 0.034 && asli < 0.5 ? lambat + 1 : Math.max(0, lambat - 0.5);      // perangkat lambat: turunkan ketajaman
    if (lambat > 24 && stage.quality > 0.7) { stage.quality *= 0.78; lambat = 0; stage.size(stage.w, stage.h); }
    stage.step(Math.min(asli, 0.1));
  }
  const mulai = () => { if (!jalan) { jalan = true; lalu = performance.now(); requestAnimationFrame(bingkai); } };
  const musik = () => (suara && !layar.hidden && !layar.classList.contains('tunggu') ? Musik.play(def.tune) : Musik.stop());
  const bacakan = () => ($('bacakan').textContent = [teks.to, teks.message, teks.from].filter(Boolean).join('. '));

  function siapkan(c) {
    def = c; teks = lihat ? rapikan(lihat) : ubahan ? rapikan(ubahan) : { ...c.defaults, font: 'klasik' };
    layar.style.setProperty('--bg', c.bg); layar.hidden = false; layar.classList.remove('edit', 'siap'); kanvas.setAttribute('aria-label', 'Kartu ' + c.name);
    $('nama').textContent = c.name; $('kabar').textContent = ''; isiForm();
    if (!stage) stage = new Kartu.Stage(kanvas);
    stage.clear(); stage.focus = 0; ukur(); stage.load(c, teks, 0); stage.render(0, 0);
  }
  async function buka(c) {
    if (sibuk || !layar.hidden) return; sibuk = true;
    try { Musik.play(c.tune); if (!suara) Musik.stop(); } catch (e) {}
    await Kartu.loadCover(c);
    const src = $('k-' + c.id).querySelector('canvas'), r = src.getBoundingClientRect(), f = document.createElement('canvas'); f.width = 750; f.height = 1050; f.className = 'terbang'; f.getContext('2d').drawImage(Kartu.coverCanvas(c), 0, 0, 750, 1050);
    Object.assign(f.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' }); document.body.append(f);
    layar.style.setProperty('--bg', c.bg); layar.hidden = false; layar.classList.remove('siap', 'edit'); ukur();
    const p = $('panggung').getBoundingClientRect(), h = Math.min(p.height * 0.92, (p.width * 0.91 * 7) / 5), s = h / r.height;
    requestAnimationFrame(() => requestAnimationFrame(() => (f.style.transform = `translate(${p.left + (p.width - r.width * s) / 2 - r.left}px,${p.top + (p.height - h) / 2 - r.top}px) scale(${s})`)));
    setTimeout(() => {
      try { siapkan(c); layar.classList.add('siap'); if (tenang) stage.t = stage.duration + 1; mulai(); bacakan(); $('kembali').focus({ preventScroll: true }); if (!lihat && location.hash !== '#' + c.id) history.replaceState(null, '', '#' + c.id); }
      catch (e) { console.error(e); tutup(); $('galeri').querySelector('header p').textContent = 'Kartu tidak bisa dibuka karena browser ini tidak mendukung 3D (WebGL). Coba browser lain.'; }
      f.style.transition = 'opacity .25s'; f.style.opacity = 0; setTimeout(() => f.remove(), 260); sibuk = false;
    }, tenang ? 30 : 640);
  }
  function tutup() { jalan = false; Musik.stop(); if (stage) stage.clear(); layar.hidden = true; const t = def && $('k-' + def.id); if (t) t.focus({ preventScroll: true }); try { history.replaceState(null, '', '#'); } catch (e) {} }
  function rute() { const c = Kartu.byId(location.hash.slice(1)); if (c && layar.hidden) buka(c); else if (!c && !layar.hidden && !lihat) tutup(); }

  /* ---------- editor ---------- */
  const isian = ['to', 'message', 'from'];
  function isiForm() { isian.forEach(n => ($('f-' + n).value = teks[n])); const r = $('h-' + teks.font); if (r) r.checked = true; hitung(); }
  const hitung = () => { $('hitung').textContent = `${teks.message.length}/240`; $('hasil').hidden = true; $('kabar').textContent = ''; wa(); };
  let tundaBaca;
  function ganti(baru) {
    teks = { ...teks, ...baru }; ubahan = teks; stage.setText(teks); hitung(); try { localStorage.setItem('kartu-natal-teks', JSON.stringify(teks)); } catch (e) {}
    if (stage.t < stage.duration) stage.t = stage.duration;      // langsung ke adegan akhir supaya tulisan terlihat
    clearTimeout(tundaBaca); tundaBaca = setTimeout(bacakan, 1500);
  }
  $('huruf').innerHTML = Object.entries(Kartu.FONTS).map(([id, f]) => `<label><input type="radio" name="huruf" id="h-${id}" value="${id}"><span style='font-family:${f.css}'>${f.label}</span></label>`).join('');
  $('huruf').onchange = e => ganti({ font: e.target.value });
  isian.forEach(n => ($('f-' + n).oninput = e => ganti({ [n]: e.target.value })));
  $('contoh').onclick = () => { ganti({ message: UCAPAN[nUcapan++ % UCAPAN.length] }); isiForm(); };
  $('editor').onsubmit = e => e.preventDefault();
  $('tulis').onclick = () => { layar.classList.add('edit'); if (stage.t < stage.duration) stage.t = stage.duration; ukur(); };
  $('tutup').onclick = () => { layar.classList.remove('edit'); document.activeElement.blur(); ukur(); };
  $('kembali').onclick = tutup;
  $('ulang').onclick = () => { stage.t = 0; stage.yawT = stage.pitchT = 0; stage.zoomT = 1; musik(); };
  $('suara').onclick = () => { suara = !suara; $('suara').textContent = suara ? 'Musik nyala' : 'Musik mati'; $('suara').setAttribute('aria-pressed', suara); musik(); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && !layar.hidden && !lihat) layar.classList.contains('edit') ? $('tutup').click() : tutup(); });
  document.addEventListener('visibilitychange', () => { if (!layar.hidden) document.hidden ? Musik.stop() : musik(); });

  /* ---------- putar sudut pandang ---------- */
  const jari = new Map(); let jarak = 0;
  kanvas.onpointerdown = e => { jari.set(e.pointerId, [e.clientX, e.clientY]); try { kanvas.setPointerCapture(e.pointerId); } catch (x) {} jarak = 0; };
  kanvas.onpointermove = e => { const p = jari.get(e.pointerId); if (!p || !stage) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; jari.set(e.pointerId, [e.clientX, e.clientY]); if (jari.size === 1) stage.drag(dx, dy); else { const [a, b] = [...jari.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (jarak) stage.pinch(jarak / d); jarak = d; } };
  kanvas.onpointerup = kanvas.onpointercancel = e => jari.delete(e.pointerId);
  kanvas.addEventListener('wheel', e => { e.preventDefault(); stage.pinch(Math.exp(e.deltaY * 0.001)); }, { passive: false });

  /* ---------- tautan publik ---------- */
  const kabar = t => ($('kabar').textContent = t), tautan = () => alamat + '#kartu=' + kode({ id: def.id, ...teks });
  async function salin(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { return false; } }
  $('tautan').onclick = async () => {
    const u = tautan(), k = $('hasil'); k.value = u; k.hidden = false;
    if (await salin(u)) kabar('Tautan tersalin. Siapa pun yang punya tautan ini bisa membuka kartunya.'); else { k.focus(); k.select(); kabar('Salin tautan di atas secara manual.'); }
  };
  const wa = () => ($('wa').href = 'https://wa.me/?text=' + encodeURIComponent('Ada kartu Natal untukmu. Buka di sini: ' + tautan()));

  /* ---------- sawer ---------- */
  const sawer = $('sawer'); $('buka-sawer').onclick = () => sawer.showModal(); $('tutup-sawer').onclick = () => sawer.close();
  sawer.onclick = e => { if (e.target === sawer) sawer.close(); };
  $('salin-gopay').onclick = async () => { $('kabar-gopay').textContent = (await salin('087884059614')) ? 'Nomor tersalin. Terima kasih!' : 'Tekan lama nomornya untuk menyalin.'; };

  /* ---------- FAQ ---------- */
  document.querySelectorAll('.tanya button').forEach(b => (b.onclick = () => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true')));

  /* ---------- mulai ---------- */
  addEventListener('resize', ukur); if (window.visualViewport) visualViewport.addEventListener('resize', ukur);
  if (lihat) {
    layar.classList.add('lihat'); $('sendiri').hidden = false; $('sendiri').href = alamat; $('galeri').hidden = true; document.body.style.background = Kartu.byId(lihat.id).bg;
    Promise.all([Kartu.loadFonts(), Kartu.loadCover(Kartu.byId(lihat.id))]).then(() => { siapkan(Kartu.byId(lihat.id)); layar.classList.add('siap', 'tunggu'); $('buka').hidden = false; $('buka').focus(); });
    $('buka').onclick = () => { $('buka').hidden = true; layar.classList.remove('tunggu'); if (tenang) stage.t = stage.duration + 1; mulai(); musik(); bacakan(); };
    addEventListener('hashchange', () => location.reload());
  } else { galeri(); addEventListener('hashchange', rute); }
})();
