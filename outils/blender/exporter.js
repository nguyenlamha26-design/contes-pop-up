// Contes pop-up — prépare les dessins pour Blender.
//   node outils/blender/exporter.js <dossier-de-travail>
// Lit tous les contes en argile, liste chaque dessin différent et l'aplatit en morceaux
// (contours, boudins, couleurs) dans <dossier>/dessins.json, que argile.py modèle en 3D.
const fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '../..');
global.window = { CONTES: [] };
const charger = (f) => (0, eval)(fs.readFileSync(path.join(racine, f), 'utf8'));
charger('art.js'); global.ART = window.ART; charger('art-papier.js');
for (const f of fs.readdirSync(path.join(racine, 'contes'))) charger('contes/' + f);
const { D, cle, ciel, sol, FONDS } = { ...window.ART, ...window.ART.outils };

// ------------------------------------------------------------------ transformations
const ID = [1, 0, 0, 1, 0, 0];
const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
const app = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const nombres = (s) => (s.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi) || []).map(Number);
function transf(s) {
  let m = ID;
  for (const [, f, a] of (s || '').matchAll(/(\w+)\(([^)]*)\)/g)) {
    const n = nombres(a);
    if (f === 'translate') m = mul(m, [1, 0, 0, 1, n[0], n[1] || 0]);
    if (f === 'scale') m = mul(m, [n[0], 0, 0, n[1] ?? n[0], 0, 0]);
    if (f === 'rotate') { const r = n[0] * Math.PI / 180, c = Math.cos(r), i = Math.sin(r); m = mul(mul(mul(m, [1, 0, 0, 1, n[1] || 0, n[2] || 0]), [c, i, -i, c, 0, 0]), [1, 0, 0, 1, -(n[1] || 0), -(n[2] || 0)]); }
  }
  return m;
}

// ------------------------------------------------------------------ tracés → lignes brisées
function chemin(d) {
  const J = d.match(/[a-z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi) || [];
  const subs = []; let i = 0, c = '', x = 0, y = 0, sx = 0, sy = 0, cur = null, courbe = false, pcx, pcy;
  const n = () => +J[i++];
  while (i < J.length) {
    if (/^[a-z]$/i.test(J[i])) c = J[i++];
    const r = c === c.toLowerCase(), C = c.toUpperCase(), ox = r ? x : 0, oy = r ? y : 0;
    if (C === 'Z') { if (cur) cur.ferme = true; x = sx; y = sy; cur = null; continue; }
    if (C === 'M') { x = ox + n(); y = oy + n(); sx = x; sy = y; cur = { p: [[x, y]] }; subs.push(cur); c = r ? 'l' : 'L'; continue; }
    if (!cur) { cur = { p: [[x, y]] }; subs.push(cur); }
    const P = cur.p, x0 = x, y0 = y;
    if (C === 'L') { x = ox + n(); y = oy + n(); P.push([x, y]); }
    else if (C === 'H') { x = ox + n(); P.push([x, y]); }
    else if (C === 'V') { y = oy + n(); P.push([x, y]); }
    else if (C === 'Q' || C === 'T') {
      let a, b; if (C === 'Q') { a = ox + n(); b = oy + n(); } else { a = pcx == null ? x : 2 * x - pcx; b = pcy == null ? y : 2 * y - pcy; }
      x = ox + n(); y = oy + n(); courbe = true;
      for (let k = 1; k <= 14; k++) { const t = k / 14, u = 1 - t; P.push([u * u * x0 + 2 * u * t * a + t * t * x, u * u * y0 + 2 * u * t * b + t * t * y]); }
      pcx = a; pcy = b; continue;
    } else if (C === 'C') {
      const a = ox + n(), b = oy + n(), e = ox + n(), f = oy + n(); x = ox + n(); y = oy + n(); courbe = true;
      for (let k = 1; k <= 18; k++) { const t = k / 18, u = 1 - t; P.push([u ** 3 * x0 + 3 * u * u * t * a + 3 * u * t * t * e + t ** 3 * x, u ** 3 * y0 + 3 * u * u * t * b + 3 * u * t * t * f + t ** 3 * y]); }
    } else if (C === 'A') {
      let R = n(); n(); n(); const g = n(), s = n(); x = ox + n(); y = oy + n(); courbe = true;
      const dx = x - x0, dy = y - y0, L = Math.hypot(dx, dy); R = Math.max(R, L / 2);
      const h = Math.sqrt(Math.max(0, R * R - L * L / 4)) * (g === s ? -1 : 1), cx = (x + x0) / 2 - h * dy / L * -1 * -1, cy = (y + y0) / 2 + h * dx / L;
      let a0 = Math.atan2(y0 - cy, x0 - cx), a1 = Math.atan2(y - cy, x - cx);
      if (s && a1 < a0) a1 += 2 * Math.PI; if (!s && a1 > a0) a1 -= 2 * Math.PI;
      for (let k = 1; k <= 28; k++) { const a = a0 + (a1 - a0) * k / 28; P.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    } else throw new Error('commande ' + c + ' dans ' + d);
    pcx = pcy = null;
  }
  return { subs, courbe };
}
const ellipse = (cx, cy, rx, ry) => ({ subs: [{ ferme: true, p: Array.from({ length: 48 }, (_, i) => [cx + rx * Math.cos(i * Math.PI / 24), cy + ry * Math.sin(i * Math.PI / 24)]) }], courbe: true });
function rect(x, y, w, h, r) {
  r = Math.min(r || Math.min(1.6, w / 4, h / 4), w / 2, h / 2); const p = [];
  for (const [cx, cy, a] of [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]])
    for (let k = 0; k <= 7; k++) { const t = (a + k * 90 / 7) * Math.PI / 180; p.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); }
  return { subs: [{ ferme: true, p }], courbe: r > Math.min(w, h) * .35 };
}
// tirets : découpe une ligne brisée en petits boudins
function tirets(subs, dash) {
  const out = [];
  for (const s of subs) {
    let on = true, reste = dash[0], k = 0, cur = [s.p[0]];
    for (let i = 1; i < s.p.length; i++) {
      let [x0, y0] = s.p[i - 1]; const [x1, y1] = s.p[i]; let L = Math.hypot(x1 - x0, y1 - y0);
      while (L > reste) {
        const t = reste / L; x0 += (x1 - x0) * t; y0 += (y1 - y0) * t; L -= reste;
        if (on) { cur.push([x0, y0]); out.push({ p: cur }); }
        on = !on; k++; reste = dash[k % dash.length]; cur = [[x0, y0]];
      }
      reste -= L; if (on) cur.push([x1, y1]);
    }
    if (on && cur.length > 1) out.push({ p: cur });
  }
  return out;
}

// ------------------------------------------------------------------ lecture du SVG
const ANIMES = /^(aile|feu flamme|flamme|souffle|aiguille|sc|houle|balance|gemme|nuages-ciel|cloche)$/;   // rendus à part, car ils bougent
const LUMIERE = /^(eclat|visage|goutte|etoile|bulle-air)$/;                                               // restent dessinés (lumière, bulles, pluie)
function aplatir(svg, fond) {
  const couches = []; const pile = [{ m: ID, op: 1, a: {} }]; let zone = null;
  const couche = (cl, style) => { couches.push({ classe: cl || '', style: style || '', formes: [] }); return couches[couches.length - 1]; };
  let cur = null, brut = null;
  const img = () => { if (zone) return zone; if (!cur) cur = couche(); return cur; };
  const lumiere = (balise, haut) => { couches.push({ svg: `<g transform="matrix(${haut.m.map((v) => +v.toFixed(4)).join(' ')})">${balise}</g>` }); if (!zone) cur = null; };
  for (const mt of svg.matchAll(/<(\/?)(\w+)((?:"[^"]*"|[^>"])*?)(\/?)>/g)) {
    const [tout, fin, nom, att, seul] = mt;
    if (fin) {
      if (nom !== 'g') continue;
      const f = pile.pop();
      if (brut && --brut.n === 0) { lumiere(svg.slice(brut.d, mt.index + tout.length), pile[pile.length - 1]); brut = null; }
      if (f.zone) { zone = null; cur = null; }
      continue;
    }
    const a = Object.fromEntries([...att.matchAll(/([\w-]+)="([^"]*)"/g)].map((q) => [q[1], q[2]]));
    const h = pile[pile.length - 1];
    if (nom === 'g') {
      if (brut) { brut.n++; pile.push(h); continue; }
      const e = { m: mul(h.m, transf(a.transform)), op: h.op * +(a.opacity ?? 1), a: { ...h.a, ...a } };
      if (LUMIERE.test(a.class || '')) brut = { d: mt.index, n: 1 };
      else if (!zone && ANIMES.test(a.class || '')) { zone = couche(a.class, a.style); cur = null; e.zone = true; }
      pile.push(e); continue;
    }
    if (brut || nom === 'text') continue;
    const op = h.op * +(a.opacity ?? 1), fill = a.fill ?? h.a.fill;
    // les ombres au sol et les lueurs restent dans la page
    if (/^#1d1a14$/i.test(a.fill || '') && a.opacity) { if (+a.opacity > .02) lumiere(tout.replace(/fill="#1d1a14"/, 'fill="url(#ombre-sol)"').replace(/opacity="[^"]*"/, 'opacity=".55"'), h); continue; }
    if (LUMIERE.test(a.class || '') || (op <= .3 && fill && fill !== 'none')) { lumiere(tout, h); continue; }
    const n = (k) => +(a[k] || 0);
    const g = nom === 'path' ? chemin(a.d) : nom === 'circle' ? ellipse(n('cx'), n('cy'), n('r'), n('r')) : nom === 'ellipse' ? ellipse(n('cx'), n('cy'), n('rx'), n('ry')) : nom === 'rect' ? rect(n('x'), n('y'), n('width'), n('height'), n('rx')) : null;
    if (!g) throw new Error('balise ' + nom);
    const m = mul(h.m, transf(a.transform)), k = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));
    const pts = (subs) => subs.map((s) => ({ f: s.ferme ? 1 : 0, p: s.p.map((q) => app(m, q).map((v) => +v.toFixed(3))) }));
    let coul = fill && fill !== 'none' ? fill.replace(/^url\(#pate-(\w+)\)$/, '#$1') : null;
    let brillant = 0; if (coul === 'url(#verre)') { coul = '#a9d0ec'; brillant = 1; }
    if (coul && /^#\w{3}$/.test(coul)) coul = '#' + [...coul.slice(1)].map((q) => q + q).join('');
    const seule = ANIMES.test(a.class || '') && !zone;
    const ou = seule ? couche(a.class, a.style) : img(); if (seule) cur = null;
    if (coul) ou.formes.push({ k: 'f', c: coul, op: fond ? 1 : op, s: pts(g.subs.filter((s) => s.p.length > 2)), plat: g.courbe ? 0 : 1, br: brillant });
    const trait = a.stroke && a.stroke !== 'none' ? a.stroke : null, w = +(a['stroke-width'] ?? 1);
    if (!trait) continue;
    if (a['stroke-opacity']) continue;                         // contour doux du dessin : l'ombre 3D le remplace
    if (coul && w <= 2.5 && !(nom === 'path' && !/z/i.test(a.d))) continue;
    if (!coul && op <= .6 && op >= .5 && (a.transform === 'translate(-1,-1.5)' || w === 3.5 || w === 3 || w === 2)) continue; // reflet peint : la lumière le fait
    let subs = g.subs; if (a['stroke-dasharray']) subs = tirets(subs, nombres(a['stroke-dasharray']));
    ou.formes.push({ k: 't', c: /^#\w{3}$/.test(trait) ? '#' + [...trait.slice(1)].map((q) => q + q).join('') : trait.replace(/^url\(#pate-(\w+)\)$/, '#$1'), op: fond ? 1 : op, w: Math.max(w * k, .9), s: pts(subs) });
  }
  return couches.filter((c) => c.svg || c.formes.some((f) => f.s.length));
}

// ------------------------------------------------------------------ tous les dessins différents
const SANS = new Set(['bulle', 'halo', 'pluie', 'etincelles']);   // texte et lumière
const liste = new Map();
const ajoute = (type, svg, fond) => { const id = cle(svg); if (svg && !liste.has(id)) liste.set(id, { id, type, fond: fond ? 1 : 0, couches: aplatir(svg, fond) }); };
for (const c of window.CONTES) {
  if (c.style === 'papier') continue;
  for (const s of [...c.scenes, ...(c.couverture ? [c.couverture] : [])]) {
    const d = s.decor || {};
    ajoute('ciel', ciel(d.ciel || 'jour'), 1); ajoute('sol', sol(d.sol || 'herbe'), 1);
    for (const f of d.fond || []) ajoute('fond', (typeof f === 'string' ? FONDS[f]?.() : FONDS[f.t]?.(f.c)) || '', 1);
    for (const e of s.elements || []) { const p = e.p ? { ...(c.persos[e.p] || {}), ...e } : e; if (D[p.t] && !SANS.has(p.t)) ajoute(p.t, D[p.t](p, 'fr')); }
  }
}
const dossier = process.argv[2]; fs.mkdirSync(dossier, { recursive: true });
fs.writeFileSync(path.join(dossier, 'dessins.json'), JSON.stringify([...liste.values()]));
console.log(liste.size, 'dessins,', [...liste.values()].reduce((n, d) => n + d.couches.filter((c) => c.formes).length, 0), 'images');
