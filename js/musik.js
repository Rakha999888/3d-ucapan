/* Kotak musik: lagu Natal domain publik dimainkan langsung dengan Web Audio. Format nada: "NadaOktaf:ketuk" */
(function () {
  const A = 'B4:1 B4:1 B4:2 B4:1 B4:1 B4:2 B4:1 D5:1 G4:1.5 A4:.5 B4:4 C5:1 C5:1 C5:1.5 C5:.5 C5:1 B4:1 B4:1 B4:.5 B4:.5 ';
  const S = 'G4:1.5 A4:.5 G4:1 E4:3 ', TAN = 'G4:1 C5:.75 C5:.25 C5:1 D5:1 E5:.75 E5:.25 E5:1.5 E5:.5 D5:.5 E5:.5 F5:1 B4:1 D5:1 C5:1 ', DECK = 'G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2 ';
  const TUNES = {
    jingle: [0.31, A + 'B4:1 A4:1 A4:1 B4:1 A4:2 D5:2 ' + A + 'D5:1 D5:1 C5:1 A4:1 G4:4'],
    silent: [0.46, S + S + 'D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 ' + S + 'A4:2 A4:1 C5:1.5 B4:.5 A4:1 ' + S + 'D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6'],
    wish: [0.4, 'G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1 G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:2 G4:1 C5:1 C5:1 C5:1 B4:2 B4:1 C5:1 B4:1 A4:1 G4:2 D5:1 E5:1 D5:1 C5:1 G5:1 G4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:3'],
    deck: [0.36, DECK + DECK + 'D5:1.5 E5:.5 F5:1 D5:1 E5:1.5 F5:.5 G5:1 D5:1 E5:.5 F#5:.5 G5:1 A5:.5 B5:.5 C6:1 B5:1 A5:1 G5:2 G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 E5:1 D5:1 C5:2'],
    tannen: [0.56, TAN + TAN + 'R:.5 G5:.5 G5:.5 E5:.5 A5:1.5 G5:.5 G5:.5 F5:.5 F5:1.5 F5:.5 F5:.5 D5:.5 G5:1.5 F5:.5 F5:.5 E5:.5 E5:1 ' + TAN],
    joy: [0.52, 'C6:1 B5:.75 A5:.25 G5:1.5 F5:.5 E5:1 D5:1 C5:1.5 G5:.5 A5:1.5 A5:.5 B5:1.5 B5:.5 C6:1.5 C6:.5 C6:.5 B5:.5 A5:.5 G5:.5 G5:.75 F5:.25 E5:.5 C6:.5 C6:.5 B5:.5 A5:.5 G5:.5 G5:.75 F5:.25 E5:.5 E5:.5 E5:.5 E5:.5 E5:.5 E5:.25 F5:.25 G5:1.5 F5:.25 E5:.25 D5:.5 D5:.5 D5:.5 D5:.25 E5:.25 F5:1.5 E5:.25 D5:.25 C5:.5 C6:1 A5:.5 G5:.75 F5:.25 E5:.5 F5:.5 E5:1 D5:1 C5:2']
  };
  const N = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
  let ac, out, timer, song = null, i = 0, at = 0;
  const hz = n => { const m = /^([A-G]#?)(\d)$/.exec(n); return 440 * 2 ** ((N[m[1]] - 9) / 12 + (+m[2] - 4)); };
  function ping(f, t, len, vol) {
    [[1, 1], [2, 0.35], [4.02, 0.14]].forEach(([k, v]) => { const o = ac.createOscillator(), g = ac.createGain(), d = Math.max(0.7, len * 2.2) / Math.sqrt(k); o.frequency.value = f * k; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol * v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + 0.05); });
  }
  function fill() {
    while (song && at < ac.currentTime + 0.6) {
      const [n, b] = song.notes[i], len = b * song.beat;
      if (n !== 'R') { ping(hz(n) * 2, at, len, 0.1); if (b >= 1) ping(hz(n) / 2, at, len, 0.05); }
      at += len; if (++i >= song.notes.length) { i = 0; at += 2.2; }
    }
  }
  window.Musik = {
    play(id) {
      try {
        if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = 0.7; const d = ac.createDelay(1), fb = ac.createGain(), lp = ac.createBiquadFilter(); d.delayTime.value = 0.23; fb.gain.value = 0.32; lp.type = 'lowpass'; lp.frequency.value = 2600; out.connect(ac.destination); out.connect(d); d.connect(lp).connect(fb).connect(d); lp.connect(ac.destination); }
        ac.resume(); clearInterval(timer); const [beat, s] = TUNES[id] || TUNES.jingle;
        song = { beat, notes: s.trim().split(/\s+/).map(x => { const p = x.split(':'); return [p[0], +p[1]]; }) }; i = 0; at = ac.currentTime + 0.5; fill(); timer = setInterval(fill, 200);
      } catch (e) { /* tanpa suara pun kartu tetap jalan */ }
    },
    stop() { song = null; clearInterval(timer); if (ac) ac.suspend(); }
  };
})();
