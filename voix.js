// =====================================================================
//  Contes pop-up — la voix qui lit (synthèse vocale du navigateur)
//  et les petits sons (page qui tourne, magie), créés sans fichier audio.
// =====================================================================
window.VOIX = (() => {
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  const LOCALES = { fr: ['fr-ca', 'fr-fr', 'fr'], en: ['en-us', 'en-gb', 'en'], vi: ['vi-vn', 'vi'] };
  const abonnes = new Set();
  let voix = [];
  let jeton = 0;
  let enPause = false;

  function charger() {
    voix = synth ? synth.getVoices() : [];
    abonnes.forEach((f) => f());
  }
  if (synth) {
    charger();
    synth.addEventListener?.('voiceschanged', charger);
  }

  // La meilleure voix pour une langue : voix « Natural / Online » d'abord, puis Google, puis la locale préférée.
  function choisir(L) {
    const loc = LOCALES[L] || [L];
    const cands = voix.filter((v) => v.lang && v.lang.replace('_', '-').toLowerCase().startsWith(L));
    if (!cands.length) return null;
    const score = (v) => {
      const n = v.name.toLowerCase();
      const l = v.lang.replace('_', '-').toLowerCase();
      let s = 0;
      if (/natural|neural|online|premium|enhanced/.test(n)) s += 6;
      if (/google/.test(n)) s += 3;
      const i = loc.indexOf(l);
      s += i === -1 ? 0 : 3 - i;
      if (v.localService === false) s += 1;
      return s;
    };
    return cands.sort((a, b) => score(b) - score(a))[0];
  }

  // Découpe un texte en phrases (lues une par une : plus fiable et permet de surligner).
  function phrases(t) {
    return (t.match(/[^.!?…]+[.!?…]+[»"”’)]*\s*|[^.!?…]+$/g) || [t]).map((s) => s.trim()).filter(Boolean);
  }

  function lire(liste, L, { vitesse = 1, surPhrase, fin } = {}) {
    arreter();
    if (!synth) return false;
    const j = ++jeton;
    const v = choisir(L);
    let i = 0;
    enPause = false;
    const suivante = () => {
      if (j !== jeton) return;
      if (i >= liste.length) { fin && fin(); return; }
      surPhrase && surPhrase(i);
      const u = new SpeechSynthesisUtterance(liste[i]);
      u.lang = v ? v.lang : LOCALES[L][0];
      if (v) u.voice = v;
      u.rate = 0.92 * vitesse;
      u.pitch = 1.05;
      u.onend = () => { if (j === jeton) { i++; suivante(); } };
      u.onerror = (e) => { if (j !== jeton || e.error === 'interrupted' || e.error === 'canceled') return; i++; suivante(); };
      synth.speak(u);
    };
    // Petit délai : certains navigateurs ignorent une phrase lancée juste après cancel().
    setTimeout(suivante, 80);
    return true;
  }
  function arreter() {
    jeton++;
    enPause = false;
    if (synth) synth.cancel();
  }
  function pause() { if (synth) { synth.pause(); enPause = true; } }
  function reprendre() { if (synth) { synth.resume(); enPause = false; } }

  return {
    disponible: !!synth,
    choisir, phrases, lire, arreter, pause, reprendre,
    get enPause() { return enPause; },
    surChangement: (f) => abonnes.add(f),
  };
})();

window.SONS = (() => {
  let ctx = null;
  let actif = localStorage.getItem('contes-sons') !== 'non';
  const ac = () => (ctx ||= new (window.AudioContext || window.webkitAudioContext)());

  function page() {
    if (!actif) return;
    const c = ac();
    const n = c.sampleRate * 0.45;
    const buf = c.createBuffer(1, n, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / n) * Math.PI) ** 2;
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(900, c.currentTime);
    f.frequency.linearRampToValueAtTime(2600, c.currentTime + 0.4);
    const g = c.createGain();
    g.gain.value = 0.18;
    src.connect(f).connect(g).connect(c.destination);
    src.start();
  }
  function magie() {
    if (!actif) return;
    const c = ac();
    [784, 988, 1175, 1568].forEach((fr, i) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'triangle';
      o.frequency.value = fr;
      const t = c.currentTime + i * 0.08;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
      o.connect(g).connect(c.destination);
      o.start(t);
      o.stop(t + 0.65);
    });
  }
  return {
    page, magie,
    get actif() { return actif; },
    basculer() { actif = !actif; localStorage.setItem('contes-sons', actif ? 'oui' : 'non'); return actif; },
  };
})();
