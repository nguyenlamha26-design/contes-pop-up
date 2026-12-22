// =====================================================================
//  Contes pop-up — le style « papier découpé » (tranh cắt giấy).
//  Un conte avec style: 'papier' est rendu ici : ciel, collines et sol en feuilles
//  superposées, chaque morceau avec son bord de coupe clair et son ombre.
//  Le fichier contient aussi les dessins ajoutés pour ces contes (renne, paon, danseuse…).
// =====================================================================
(function () {
  const { D, dk, CIELS, SOLS, FONDS } = ART;
  const { P, ST, oeil, boudin } = ART.outils;
  const OMBRE = '#1a1430';

  function mix(a, b, k) {
    const n = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [x, y] = [n(a), n(b)];
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join('');
  }

  // ------------------------------------------------------------------ découpe des dessins
  // Chaque forme pleine reçoit un bord de coupe clair et, dessous, sa propre ombre décalée.
  function decoupe(svg) {
    return svg.replace(/<(path|ellipse|circle|rect)\b[^>]*\/>/g, (m, t) => {
      if (/fill="#1d1a14" opacity/.test(m)) return ''; // ombre au sol du style pâte
      if (m.includes('data-plat')) return m;
      const o = m.match(/ opacity="([\d.]+)"/);
      if (o && +o[1] < 0.7) return m;
      const larg = +(m.match(/stroke-width="([\d.]+)"/) || [0, 1])[1];
      const f = m.match(/fill="(#[0-9a-fA-F]{3,6})"/);
      if (!f) {
        if (larg < 5) return m;
        return `<g transform="translate(1.3,2.2)" opacity=".2">${m.replace(/stroke="[^"]*"/, `stroke="${OMBRE}"`)}</g>${m}`;
      }
      const r = +(m.match(/ rx?="([\d.]+)"/) || [0, 99])[1];
      if (t !== 'path' && t !== 'rect' && r < 3.6) return m;
      const nu = m.replace(/ stroke(-[a-z]+)?="[^"]*"/g, '');
      const c = f[1].length === 7 ? f[1] : '#ffffff';
      const ombre = nu.replace(f[0], `fill="${OMBRE}"`);
      const forme = larg >= 5 ? m : nu.replace(/\/>$/, ` stroke="${dk(c, -0.6)}" stroke-width=".8" stroke-opacity=".75" stroke-linejoin="round"/>`);
      return `<g transform="translate(1.3,2.2)" opacity=".2">${ombre}</g>${forme}`;
    });
  }

  // Une feuille de papier du décor : deux ombres floues simulées au-dessus du bord, puis la feuille.
  const feuille = (d, c, extra = '') =>
    `<g ${extra}><path d="${d}" fill="${OMBRE}" opacity=".09" transform="translate(2,-7)"/><path d="${d}" fill="${OMBRE}" opacity=".13" transform="translate(1,-3.5)"/><path d="${d}" fill="${c}" stroke="${dk(c, -0.45)}" stroke-width="1.4" stroke-opacity=".8" stroke-linejoin="round"/></g>`;
  // Un petit morceau collé : ombre sous lui.
  const colle = (d, c) => `<path d="${d}" fill="${OMBRE}" opacity=".2" transform="translate(2,4)"/><path d="${d}" fill="${c}" stroke="${dk(c, -0.6)}" stroke-width="1"/>`;

  // ------------------------------------------------------------------ ciel : des cadres de papier emboîtés
  function trou(cx, cy, rx, ry, k, ph) {
    let d = '';
    for (let i = 0; i <= 72; i++) {
      const a = (i / 72) * Math.PI * 2, w = 1 + 0.055 * Math.sin(a * k + ph) + 0.03 * Math.sin(a * (k + 4) + ph * 2);
      d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rx * w).toFixed(1)},${(cy + Math.sin(a) * ry * w).toFixed(1)} `;
    }
    return d + 'Z';
  }
  const etoile = (x, y, r) => `M${x},${y - r} L${x + r * 0.28},${y - r * 0.28} L${x + r},${y} L${x + r * 0.28},${y + r * 0.28} L${x},${y + r} L${x - r * 0.28},${y + r * 0.28} L${x - r},${y} L${x - r * 0.28},${y - r * 0.28}Z`;
  const NUAGE = 'M-58,0 Q-70,-20 -48,-26 Q-44,-48 -20,-42 Q-4,-60 18,-44 Q42,-50 44,-28 Q68,-24 58,0Z';
  const nuage = (x, y, s, c) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,-46 L-14,-300 M22,-46 L22,-300" stroke="#ffffff" stroke-opacity=".5" stroke-width="1"/>${colle(NUAGE, c)}<path d="M-34,-6 Q-38,-18 -22,-20 Q-14,-34 2,-24 Q20,-28 22,-14 Q32,-10 28,-6Z" fill="${dk(c, 0.07)}"/></g>`;

  function ciel(type) {
    const c = CIELS[type] || CIELS.jour;
    let s = `<rect x="-60" y="20" width="920" height="460" fill="${c.bas}"/>`;
    const astre = () => {
      if (c.astre === 'lune') {
        let e = `<g class="astre">${colle('M664,136 A34,34 0 1 0 690,190 A27,27 0 1 1 664,136Z', '#fff0b8')}</g>`;
        for (let i = 0; i < 17; i++) e += `<path class="etoile" style="--i:${i % 7}" d="${etoile((i * 131) % 640 + 80, (i * 59) % 130 + 125, 3 + (i % 3) * 2)}" fill="#fff3c4"/>`;
        return e;
      }
      if (!c.astre) return '';
      const [x, y, k] = c.astre === 'soleil' ? [650, 178, '#ffd45a'] : [610, 236, '#ff9f4a'];
      let d = '';
      for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, r = i % 2 ? 36 : 52; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)} `; }
      const rond = `M${x - 29},${y} a29,29 0 1 0 58,0 a29,29 0 1 0 -58,0Z`;
      return `<g class="astre">${colle(d + 'Z', dk(k, -0.35))}${colle(rond, k)}</g>`;
    };
    [[318, 172, 7, 0.4, 0.3], [366, 206, 6, 1.7, 0.62], [412, 240, 8, 3.1, 1]].forEach(([rx, ry, k, ph, m]) => {
      const d = `M-60,20 H860 V480 H-60Z ${trou(400, 312, rx, ry, k, ph)}`;
      const col = mix(c.bas, c.haut, m);
      s += `<path d="${d}" fill-rule="evenodd" fill="${OMBRE}" opacity=".08" transform="translate(2,9)"/><path d="${d}" fill-rule="evenodd" fill="${OMBRE}" opacity=".13" transform="translate(1,4)"/><path d="${d}" fill-rule="evenodd" fill="${col}" stroke="${dk(col, -0.4)}" stroke-width="1.4" stroke-opacity=".7"/>`;
    });
    s += astre();
    if (['jour', 'aube', 'soir'].includes(type)) s += `<g class="nuages-ciel">${nuage(170, 196, 0.95, '#fffdf8')}${nuage(420, 172, 0.68, '#fffdf8')}</g>`;
    if (type === 'orage') s += `<g class="nuages-ciel">${nuage(170, 200, 1.4, '#66708a')}${nuage(540, 186, 1.6, '#58617a')}</g>`;
    if (type === 'nuit') s += `<g class="nuages-ciel">${nuage(190, 226, 0.8, '#5a62a0')}</g>`;
    return s;
  }

  // ------------------------------------------------------------------ décors du fond : feuilles superposées
  const jagged = (base, haut, pas, ph) => {
    let d = 'M-60,345 ';
    for (let x = -60, i = 0; x <= 860; x += pas, i++) d += `L${x},${(base - (i % 2 ? haut * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + ph))) : haut * 0.12 * (i % 3))).toFixed(0)} `;
    return d + 'L860,345Z';
  };
  const onde = (base, amp, long, ph) => {
    let d = 'M-60,345 ';
    for (let x = -60; x <= 860; x += 20) d += `L${x},${(base - amp * Math.sin(x / long + ph) - amp * 0.4 * Math.sin(x / (long * 0.43) + ph * 2)).toFixed(1)} `;
    return d + 'L860,345Z';
  };
  const ecailles = (y, r, dec) => {
    let d = `M-80,345 L-80,${y} `;
    for (let x = -80 + dec; x < 880; x += r * 2) d += `Q${x + r},${y - r * 1.25} ${x + r * 2},${y} `;
    return d + 'L880,345Z';
  };
  const boule = (x, y, s, c) => `<path d="M${x},${y} v${-26 * s}" stroke="${dk(c, 0.45)}" stroke-width="${3 * s}"/>${colle(`M${x - 13 * s},${y - 34 * s} a${13 * s},${17 * s} 0 1 0 ${26 * s},0 a${13 * s},${17 * s} 0 1 0 ${-26 * s},0Z`, c)}`;
  const FP = {
    montagnes: (c = '#5f8f7a', k) => feuille(jagged(306, 128, 62, 0.6), mix(c, k.bas, 0.55)) + feuille(jagged(326, 96, 48, 2.2), mix(c, k.bas, 0.25)),
    neige: (c = '#8fb4dc', k) => feuille(jagged(306, 136, 58, 1.1), mix(c, k.bas, 0.35)) + feuille(jagged(322, 100, 44, 2.9), mix(c, '#ffffff', 0.35)) + feuille(onde(324, 9, 90, 1), '#f4f8ff'),
    collines: (c = '#7fb86a', k) => feuille(onde(282, 24, 120, 0.4), mix(c, k.bas, 0.45)) + feuille(onde(304, 17, 92, 2.4), mix(c, k.bas, 0.15)) + [[90, 308, 1], [122, 314, 0.7], [560, 306, 0.8], [704, 304, 1.05]].map(([x, y, s]) => boule(x, y, s, dk(c, 0.22))).join('') + feuille(onde(324, 9, 70, 4.1), dk(c, 0.1)),
    foret: (c = '#2f6b55', k) => [[262, 0.4, 88, 0], [292, 0.16, 74, 30], [318, 0, 58, 12]].map(([y, m, h, dec]) => {
      let d = 'M-60,345 ';
      for (let x = -60 - dec, i = 0; x < 880; x += 38, i++) { const t = y - h * (0.5 + 0.5 * Math.abs(Math.sin(i * 2.3 + dec))); d += `L${x},${y} L${x + 11},${(y + t) / 2 + 6} L${x + 7},${(y + t) / 2 + 6} L${x + 19},${t.toFixed(0)} L${x + 31},${(y + t) / 2 + 6} L${x + 27},${(y + t) / 2 + 6} L${x + 38},${y} `; }
      return feuille(d + 'L900,345Z', mix(c, k.bas, m));
    }).join(''),
    mer: (c = '#3f8fc4', k) => [[288, 17, 0, 0.4], [304, 20, 14, 0.18], [324, 23, 5, 0]].map(([y, r, dec, m], i) => feuille(ecailles(y, r, dec), mix(c, k.bas, m), i % 2 ? 'class="houle"' : '')).join(''),
    rizieres: (c = '#a4c95e') => [[290, 7, 150, 0.2, -0.3], [301, 6, 120, 2, -0.12], [313, 6, 104, 3.6, 0.04], [326, 5, 88, 5, 0.18]].map(([y, a, l, ph, m]) => feuille(onde(y, a, l, ph), dk(c, m))).join(''),
    desert: (c = '#e6c07a', k) => feuille(onde(296, 20, 130, 1), mix(c, k.bas, 0.35)) + feuille(onde(320, 12, 100, 3), c),
    'ville-euro': (c = '#8f7fb0', k) => {
      const rang = (dec, y, m, l) => { let d = 'M-60,345 ', f = ''; for (let x = -60 + dec, i = 0; x < 860; x += l + 6, i++) { const h = y - 56 - 46 * Math.abs(Math.sin(i * 1.9 + dec)); d += i % 3 ? `L${x},${h} L${x + l / 2},${h - 30} L${x + l},${h} ` : `L${x},${h} l0,-10 l8,0 l0,10 l8,0 l0,-10 l8,0 l0,10 l8,0 l0,-10 l8,0 l0,10 L${x + l},${h} `; f += [0, 1].map((j) => `<path d="M${x + 12 + j * 18},${h + 30} v-12 q5,-7 10,0 v12z" fill="#ffe7a3"/>`).join(''); } return feuille(d + 'L880,345Z', mix(c, k.bas, m)) + f; };
      return rang(20, 316, 0.45, 50) + rang(0, 356, 0.1, 56);
    },
    bambous: (c = '#6ea34a', k) => [[0, 0.45, 9], [21, 0.05, 11]].map(([dec, m, w]) => Array.from({ length: 21 }, (_, i) => {
      const x = i * 42 - 30 + dec, t = 40 + (i % 4) * 14, col = mix(i % 2 ? c : dk(c, 0.14), k.bas, m);
      return colle(`M${x},340 L${x + (i % 3) - 1},${t} L${x + w},${t} L${x + w},340Z`, col) + [0, 1, 2, 3].map((j) => `<path d="M${x - 1},${300 - j * 58 - (i % 3) * 12} h${w + 2}" stroke="${dk(col, -0.5)}" stroke-width="2"/>`).join('') + (i % 2 ? colle(`M${x + w},${190 + (i % 3) * 20} q16,-10 32,4 q-18,6 -32,-4Z`, dk(col, 0.1)) : '');
    }).join('')).join(''),
    interieur: (c = '#e9dcc7') => {
      let s = `<rect x="20" y="20" width="760" height="325" fill="${c}"/>`;
      for (let y = 128, j = 0; y < 280; y += 34, j++) for (let x = 150 + (j % 2) * 22; x < 670; x += 44) s += `<path d="${etoile(x, y, 6)}" fill="${dk(c, 0.09)}"/>`;
      s += feuille('M20,296 H780 V345 H20Z', dk(c, 0.16));
      const r = dk(c, 0.42);
      return s + `<g><path d="M20,20 H150 Q132,190 62,240 Q92,290 84,345 H20Z" fill="${OMBRE}" opacity=".14" transform="translate(7,4)"/>${colle('M20,20 H150 Q132,190 62,240 Q92,290 84,345 H20Z', r)}<path d="M780,20 H650 Q668,190 738,240 Q708,290 716,345 H780Z" fill="${OMBRE}" opacity=".14" transform="translate(-5,4)"/>${colle('M780,20 H650 Q668,190 738,240 Q708,290 716,345 H780Z', r)}${colle('M54,234 l30,-6 4,12 -32,8z', '#e2b13c')}${colle('M746,234 l-30,-6 -4,12 32,8z', '#e2b13c')}</g>`;
    },
    'fond-marin': (c = '#2f7fb8') => `<rect x="-60" y="20" width="920" height="325" fill="${dk(c, -0.25)}"/>${feuille(onde(210, 26, 110, 0.5), dk(c, -0.05))}${feuille(onde(262, 22, 90, 2.5), dk(c, 0.14))}${[80, 130, 660, 716].map((x, i) => colle(`M${x},340 Q${x - 26},280 ${x},${240 - i * 8} Q${x + 24},${190 - i * 8} ${x + 4},${150 + i * 10} Q${x + 44},200 ${x + 16},250 Q${x - 4},290 ${x + 16},340Z`, i % 2 ? '#2f9a7a' : '#d9695a')).join('')}${[180, 320, 470, 610].map((x, i) => `<circle class="bulle-air" style="--i:${i}" cx="${x}" cy="320" r="${5 + (i % 3) * 2}" fill="#dff3ff" fill-opacity=".5" stroke="#fff" stroke-width="1.5"/>`).join('')}`,
    nuages: () => feuille(ecailles(276, 44, 10), '#dfeaf8') + feuille(ecailles(302, 36, -18), '#eef4fc') + feuille(ecailles(328, 30, 6), '#ffffff'),
  };

  function sol(type) {
    const [a, b] = SOLS[type] || SOLS.herbe;
    const eau = type === 'mer';
    let s = feuille('M56,352 Q80,318 150,318 L650,318 Q722,318 744,352 L748,430 Q400,450 52,430Z', dk(b, 0.12));
    s += feuille('M64,350 Q86,326 156,326 L644,326 Q716,326 736,350 L740,420 Q400,440 60,420Z', b);
    s += feuille('M74,352 Q94,334 162,334 L638,334 Q708,334 726,352 L730,410 Q400,429 70,410Z', a);
    if (eau) for (const [y, x0, x1] of [[366, 90, 700], [392, 82, 710]]) {
      let d = `M${x0},${y + 12} `;
      for (let x = x0; x < x1; x += 30) d += `Q${x + 15},${y - 9} ${x + 30},${y + 4} `;
      s += feuille(d + `L${x1},${y + 14} Q400,${y + 24} ${x0},${y + 12}Z`, dk(a, -0.14), 'class="houle"');
    }
    if (type === 'riviere') s += colle('M88,402 Q260,368 420,386 Q600,404 716,352 L724,372 Q600,424 420,408 Q260,392 96,416Z', '#5aaee6') + `<path d="M150,394 q14,-6 28,0 M340,388 q14,-6 28,0 M560,392 q14,-8 28,-3" stroke="#e6f6ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    if (['herbe', 'jardin', 'riviere'].includes(type)) for (const [x, y] of [[130, 352], [240, 402], [330, 350], [520, 408], [610, 350], [690, 392]]) s += `<path d="M${x - 9},${y} L${x - 7},${y - 11} L${x - 3},${y - 3} L${x},${y - 15} L${x + 3},${y - 3} L${x + 8},${y - 10} L${x + 9},${y}Z" fill="${dk(b, 0.12)}"/>`;
    if (['marbre', 'plancher', 'pierre'].includes(type)) for (let x = 120; x < 700; x += 58) s += `<path d="M${x},366 l16,-8 16,8 -16,8z" fill="${dk(a, 0.1)}"/><path d="M${x - 28},394 l16,-8 16,8 -16,8z" fill="${dk(a, 0.1)}"/>`;
    if (type === 'neige') for (let i = 0; i < 12; i++) s += `<path d="${etoile(110 + i * 52, 356 + (i * 37) % 48, 5)}" fill="#d3e2f4"/>`;
    return s;
  }

  // ------------------------------------------------------------------ cadre de premier plan
  function brin(c) {
    let s = `<path d="M0,0 Q18,-52 66,-92" stroke="${dk(c, 0.2)}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    [[4, -16, -62], [10, -34, -18], [20, -46, -80], [28, -60, -28], [42, -72, -92], [52, -82, -36], [66, -92, -58]].forEach(([x, y, r], i) => {
      s += `<g transform="translate(${x},${y}) rotate(${r})">${colle('M0,0 Q18,-15 40,0 Q18,15 0,0Z', i % 2 ? c : dk(c, -0.14))}<path d="M5,0 H33" stroke="${dk(c, -0.55)}" stroke-width="1.3"/></g>`;
    });
    return s;
  }
  function cadre(type, k) {
    if (type === 'aucun') return '';
    let s = '';
    if (type === 'glace') {
      for (const [x, y, r] of [[62, 424, 30], [98, 446, 20], [736, 426, 28], [700, 448, 18]]) s += `<g transform="translate(${x},${y})">${D.flocon({ r, c: '#ffffff' })}</g>`;
    } else if (type === 'vagues') {
      s = colle('M20,470 V424 Q34,404 52,420 Q70,408 82,428 Q100,424 108,446 Q126,448 130,470Z', '#2f78b8') + colle('M780,470 V420 Q764,402 748,418 Q730,408 718,430 Q700,428 692,448 Q676,450 672,470Z', '#2f78b8');
    } else {
      const c = mix(k === 'nuit' ? '#28406b' : k === 'soir' ? '#8a4a3a' : '#2f7a5a', CIELS[k]?.haut || '#bfe6ff', 0.1);
      s = `<g transform="translate(34,462) scale(.92)">${brin(c)}</g><g transform="translate(64,468) rotate(28) scale(.62)">${brin(dk(c, 0.18))}</g><g transform="translate(766,462) scale(-.92,.92)">${brin(c)}</g><g transform="translate(736,468) scale(-1,1) rotate(28) scale(.62)">${brin(dk(c, 0.18))}</g>`;
    }
    return `<g class="cadre-papier">${s}</g>`;
  }

  function scene(sc, element) {
    const de = sc.decor || {};
    const type = de.ciel || 'jour';
    const k = CIELS[type] || CIELS.jour;
    const noms = (de.fond || []).map((f) => (typeof f === 'string' ? { t: f } : f));
    const z = {
      ciel: ciel(type),
      fond: noms.map((f) => (FP[f.t] ? FP[f.t](f.c, k) : decoupe(FONDS[f.t]?.(f.c) || ''))).join(''),
      sol: sol(de.sol || 'herbe'), milieu: '', avant: '',
    };
    for (const e of sc.elements || []) z[e.z || 'milieu'] += element(e);
    const dedans = noms.some((f) => ['interieur', 'salle-bal'].includes(f.t));
    z.avant += cadre(de.cadre || (dedans ? 'aucun' : de.sol === 'mer' ? 'vagues' : de.sol === 'neige' ? 'glace' : 'feuilles'), type);
    return z;
  }

  window.PAPIER = { decoupe, scene, FONDS: FP };

  // =====================================================================
  //  Dessins ajoutés pour les contes en papier découpé.
  // =====================================================================
  const F = (c) => `fill="${c}" ${ST(c)}`;

  // Quadrupède simple, tête à gauche : renne, âne, chien.
  const quatre = (c, o = {}) => {
    const h = o.h || 40, pt = (x, k) => `<path d="M${x},${-h - 4} L${x + 11},${-h - 4} L${x + 9},0 L${x + 2},0Z" ${P(dk(c, k))}/>${o.sabot ? `<path d="M${x + 1},-7 h9 v7 h-9z" ${P(o.sabot)}/>` : ''}`;
    return `${pt(-30, 0.16)}${pt(20, 0.16)}${pt(-18, 0)}${pt(31, 0)}<path d="M-36,${-h - 26} Q4,${-h - 36} 42,${-h - 26} Q52,${-h - 8} 40,${-h + 4} Q4,${-h + 10} -32,${-h + 4} Q-44,${-h - 10} -36,${-h - 26}Z" ${P(c)}/>`;
  };
  D.renne = (p) => {
    const c = p.c || '#a8714a', b = '#e9d6b0';
    return `${boudin('M42,-66 q10,2 9,12', c, 7)}${quatre(c, { h: 46, sabot: '#3a2a22' })}
      <path d="M-22,-62 L-40,-112 L-58,-104 L-40,-54Z" ${P(c)}/><path d="M-30,-58 Q-42,-74 -52,-92 L-58,-84 L-44,-50Z" fill="${b}"/>
      <path d="M-34,-118 Q-50,-130 -64,-116 L-86,-100 Q-88,-90 -76,-90 L-50,-96Z" ${P(c)}/><circle cx="-84" cy="-96" r="5" fill="#d6283a"/>
      <path d="M-36,-116 l16,-6 -10,14z" ${P(dk(c, 0.1))}/>${oeil(-58, -110, 3)}
      <path d="M-42,-124 Q-34,-150 -12,-160 M-32,-146 L-40,-164 M-24,-152 L-20,-172 M-52,-122 Q-56,-148 -76,-160 M-60,-146 L-52,-164 M-66,-152 L-78,-148" stroke="#8a6a44" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <path d="M-24,-74 Q4,-82 30,-74 L28,-52 Q4,-46 -22,-52Z" ${P('#c0392b')}/>`;
  };
  D.ane = (p) => {
    const c = p.c || '#8d929c';
    return `${boudin('M44,-62 Q58,-50 54,-30', c, 5)}<circle cx="54" cy="-26" r="5" fill="#4a4a55"/>${quatre(c, { h: 42, sabot: '#3a3a44' })}
      <path d="M-20,-60 L-38,-104 L-60,-92 L-40,-50Z" ${P(c)}/><path d="M-20,-62 L-40,-112 L-48,-106 L-30,-58Z" fill="#4a4a55"/>
      <path d="M-36,-112 Q-52,-120 -62,-106 L-84,-84 Q-86,-72 -72,-74 L-46,-88Z" ${P(c)}/><path d="M-72,-92 L-84,-84 Q-86,-72 -72,-74 L-64,-79Z" fill="#e8e4dc"/>
      <path d="M-40,-110 Q-44,-140 -34,-150 Q-24,-134 -30,-110Z" ${P(c)}/><path d="M-50,-112 Q-60,-138 -54,-150 Q-40,-136 -40,-112Z" ${P(dk(c, 0.1))}/>${oeil(-56, -100, 3)}`;
  };
  D.chien = (p) => {
    const c = p.c || '#c98a4a';
    return `${boudin('M40,-46 Q58,-58 52,-74', c, 7)}${quatre(c, { h: 26 })}
      <circle cx="-42" cy="-62" r="19" ${P(c)}/><path d="M-50,-64 Q-74,-62 -72,-50 Q-58,-44 -46,-50Z" ${P(dk(c, -0.35))}/><circle cx="-71" cy="-57" r="4" fill="#2a1c14"/>
      <path d="M-34,-78 Q-16,-76 -18,-46 Q-32,-48 -36,-66Z" ${P(dk(c, 0.3))}/>${oeil(-49, -68, 2.8)}<path d="M-34,-46 Q-28,-40 -20,-42" stroke="#d6283a" stroke-width="5" fill="none"/>`;
  };
  // Tigre à grosse tête ronde ; sans rayures: true, c'est le tigre doré d'avant.
  D.ho = (p) => {
    const c = p.c || '#f0a030', b = '#fff3dc', n = '#3a2416', ray = p.rayures;
    return `${boudin('M42,-58 Q74,-52 68,-88 Q66,-98 58,-94', c, 10)}${ray ? boudin('M67,-86 Q66,-98 58,-94', n, 10) : ''}${quatre(c, { h: 34 })}<path d="M-26,-32 Q4,-22 32,-32 Q4,-38 -26,-32Z" fill="${b}"/>
      ${ray ? [-8, 8, 24].map((x) => `<path d="M${x},-67 q-2,14 5,26 q5,-14 5,-26z" fill="${n}"/>`).join('') + [-27, 23].map((x) => `<path d="M${x},-20 l9,4 l-9,4z" fill="${n}"/>`).join('') : ''}
      <circle cx="-62" cy="-102" r="10" ${P(c)}/><circle cx="-62" cy="-102" r="5" fill="#f2b8a0"/><circle cx="-24" cy="-104" r="10" ${P(c)}/><circle cx="-24" cy="-104" r="5" fill="#f2b8a0"/>
      <path d="M-43,-112 Q-14,-112 -14,-80 L-20,-62 Q-42,-46 -64,-62 L-72,-80 Q-72,-112 -43,-112Z" ${P(c)}/><path d="M-60,-66 Q-66,-78 -46,-78 Q-26,-78 -32,-66 Q-46,-50 -60,-66Z" fill="${b}"/>
      ${ray ? `<path d="M-47,-111 h8 l-4,15z M-58,-108 l7,-2 l1,11z M-28,-108 l-7,-2 l-1,11z M-71,-84 l12,4 l-12,4z M-15,-84 l-12,4 l12,4z" fill="${n}"/>` : ''}
      ${oeil(-56, -86, 3.2)}${oeil(-34, -86, 3.2)}<path d="M-51,-77 h12 l-6,7z" fill="${n}"/><path d="M-45,-70 q-5,7 -10,2 M-45,-70 q5,7 10,2" stroke="${n}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  };
  // Porte lumineuse dans la roche.
  D.porteroche = () => `<path d="M-44,0 L-40,-62 Q-30,-96 0,-98 Q32,-94 40,-60 L46,0Z" ${P('#3f3560')}/><path d="M-32,0 V-56 Q-26,-84 0,-86 Q28,-82 32,-54 V0Z" fill="#ffe7a3"/><path d="M-20,0 V-48 Q-16,-68 0,-70 Q18,-66 20,-46 V0Z" fill="#fff6d6"/>`;
  // Chat à quatre pattes (D.chat, dans art.js, est le Chat botté).
  D.minet = (p) => {
    const c = p.c || '#7a6f8a';
    return `${boudin('M40,-40 Q66,-44 56,-84', c, 7)}${quatre(c, { h: 22 })}${[-10, 6, 22].map((x) => `<path d="M${x},-52 l4,16 l5,-16z" fill="${dk(c, 0.3)}"/>`).join('')}
      <path d="M-58,-70 L-58,-92 L-43,-79Z M-26,-70 L-24,-92 L-38,-79Z" ${P(c)}/><circle cx="-41" cy="-62" r="19" ${P(c)}/><ellipse cx="-45" cy="-54" rx="9" ry="6.5" fill="#fbf0e0"/><path d="M-48,-58 h6 l-3,4z" fill="#e46a7a"/>
      ${oeil(-50, -66, 2.8)}${oeil(-35, -66, 2.8)}<path d="M-54,-54 l-14,-3 M-54,-51 l-14,3 M-36,-54 l14,-3 M-36,-51 l14,3" stroke="#3a3040" stroke-width="1.2"/>`;
  };
  // Corbeau, pie ou corneille : perché, tête à gauche (vol: ailes ouvertes).
  D.corbeau = (p) => {
    const c = p.c || '#2b2b3a', v = p.ventre;
    const aile = p.vol
      ? `<g class="aile"><path d="M-4,-24 Q-6,-66 34,-78 L30,-64 L42,-62 L34,-50 L42,-44 Q24,-24 10,-20Z" ${P(dk(c, -0.14))}/></g>`
      : `<path d="M-8,-30 Q20,-38 38,-10 Q14,-8 -4,-16Z" ${P(dk(c, -0.14))}/><path d="M4,-22 L26,-14 M8,-27 L30,-16" stroke="${dk(c, -0.4)}" stroke-width="1.4"/>`;
    return `${p.vol ? '' : '<path d="M-4,-8 L-5,0 M6,-8 L6,0" stroke="#d99a2c" stroke-width="3" stroke-linecap="round"/>'}<path d="M22,-20 L56,-6 L50,2 L18,-10Z" ${P(dk(c, 0.15))}/>
      <path d="M-24,-26 Q-18,-42 4,-36 Q30,-28 28,-14 Q10,-2 -10,-6 Q-24,-12 -24,-26Z" ${P(c)}/>${v ? `<path d="M-22,-22 Q-8,-22 4,-8 Q-16,0 -22,-22Z" fill="${v}"/>` : ''}
      ${aile}<circle cx="-20" cy="-40" r="12" ${P(c)}/><path d="M-30,-44 L-50,-36 L-30,-34Z" ${P(p.bec || '#e0a030')}/>${oeil(-24, -43, 2.4)}`;
  };
  // Paon : ouvert (roue déployée) ou fermé ; terne: avant d'être peint.
  D.paon = (p) => {
    const c = p.terne ? '#9a948c' : p.c || '#1f6fb0', g = p.terne ? '#b3ada4' : '#1f9a7a';
    let q = '';
    const plume = (a, l, k) => `<g transform="rotate(${a} 6 -26)"><path d="M6,-26 Q${-10 - k},${-26 - l * 0.7} 6,${-26 - l} Q${22 + k},${-26 - l * 0.7} 6,-26Z" ${P(dk(g, k ? 0.16 : -0.08))}/>${p.terne ? '' : `<circle cx="6" cy="${-14 - l}" r="8.5" fill="#f2c230"/><circle cx="6" cy="${-14 - l}" r="5.4" fill="#1f6fb0"/><circle cx="6" cy="${-14 - l}" r="2.4" fill="#141c44"/>`}</g>`;
    if (p.ouvert) { for (let a = -88; a <= 88; a += 16) q += plume(a, 118, 4); for (let a = -72; a <= 72; a += 18) q += plume(a, 84, 0); }
    else q = [96, 104, 112].map((a) => plume(a, 96, 2)).join('');
    return `${q}<path d="M-2,-14 L-3,0 M10,-14 L11,0" stroke="#c98a2c" stroke-width="3.4" stroke-linecap="round"/>
      <path d="M-14,-84 Q-2,-92 0,-74 Q0,-54 16,-46 Q34,-30 20,-14 Q2,-4 -12,-16 Q-24,-34 -14,-56 Q-10,-68 -14,-84Z" ${P(c)}/>
      <circle cx="-10" cy="-84" r="11" ${P(c)}/><path d="M-20,-86 L-34,-80 L-19,-78Z" ${P('#e0a030')}/>${oeil(-13, -87, 2.4)}
      <path d="M-10,-95 L-18,-110 M-8,-95 L-8,-113 M-6,-95 L2,-110" stroke="${dk(c, 0.2)}" stroke-width="2"/>${[[-18, -112], [-8, -115], [3, -112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="${p.terne ? '#8a847c' : '#f2c230'}"/>`).join('')}`;
  };
  D.hirondelle = (p) => {
    const c = p.c || '#27407a';
    return `<path d="M26,-4 L64,-20 L46,-3 L66,10 L24,6Z" ${P(dk(c, 0.12))}/><path d="M-34,-4 Q-10,-20 28,-4 Q10,14 -20,10Z" ${P(c)}/><path d="M-30,2 Q-6,2 14,5 Q-6,14 -22,10Z" fill="#fff6e6"/>
      <g class="aile"><path d="M-10,-8 Q4,-58 52,-66 Q34,-30 14,-6Z" ${P(dk(c, -0.12))}/></g><circle cx="-32" cy="-6" r="11" ${P(c)}/><path d="M-40,-2 q6,8 14,4 l-4,-8z" fill="#d9573a"/><path d="M-42,-9 L-54,-5 L-42,-3Z" ${P('#e0a030')}/>${oeil(-35, -9, 2.2)}`;
  };
  // Rat ou souris, tête à gauche ; robe: petite souris des champs avec tablier.
  D.rat = (p) => {
    const c = p.c || '#8a8590';
    return `${boudin('M24,-8 Q48,-2 52,-24', '#e0a0a0', 3.4)}<path d="M-20,0 Q-26,-26 2,-30 Q30,-28 28,0Z" ${P(c)}/><path d="M-10,-22 Q-20,-34 -36,-24 L-50,-9 Q-40,-2 -18,-6Z" ${P(c)}/>
      <circle cx="-16" cy="-30" r="8.5" ${P(c)}/><circle cx="-16" cy="-30" r="5" fill="#f0b8b8"/><circle cx="-50" cy="-10" r="3.4" fill="#d9657a"/>${oeil(-32, -19, 2.4)}
      ${p.tablier ? `<path d="M-6,-24 Q12,-22 22,-2 L-14,-2Z" fill="#fff3dc"/><circle cx="4" cy="-9" r="3" fill="#d8344f"/>` : ''}`;
  };
  D.taupe = () => `<path d="M-24,0 Q-32,-56 0,-62 Q32,-56 24,0Z" ${P('#4a4350')}/><path d="M-20,-30 Q0,-20 20,-30 L24,0 L-24,0Z" ${P('#7a2f45')}/><path d="M0,-26 V-2" stroke="#f2c230" stroke-width="2.4" stroke-dasharray="2 6" stroke-linecap="round"/>
      <circle cx="0" cy="-60" r="21" ${P('#4a4350')}/><path d="M-7,-56 Q-22,-52 -28,-47 Q-16,-42 -4,-47Z" ${P('#6a6070')}/><circle cx="-28" cy="-48" r="4.4" fill="#e58a9a"/>
      <circle cx="-9" cy="-64" r="6.5" fill="#dfe9f2" stroke="#e2b13c" stroke-width="2"/><circle cx="8" cy="-64" r="6.5" fill="#dfe9f2" stroke="#e2b13c" stroke-width="2"/><path d="M-12,-64 h6 M5,-64 h6" stroke="#22160f" stroke-width="1.8"/>
      <path d="M-26,-24 q-12,4 -10,14 M26,-24 q12,4 10,14" stroke="#e8b0a0" stroke-width="8" stroke-linecap="round" fill="none"/>`;

  // Fleurs et glace
  D.flocon = (p) => {
    const r = p.r || 26, c = p.c || '#ffffff';
    const b = [0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a})"><path d="M0,0 V${-r} M0,${-r * 0.45} l${r * 0.28},${-r * 0.24} M0,${-r * 0.45} l${-r * 0.28},${-r * 0.24} M0,${-r * 0.72} l${r * 0.2},${-r * 0.18} M0,${-r * 0.72} l${-r * 0.2},${-r * 0.18}" stroke="${c}" stroke-width="${Math.max(2, r * 0.11)}" stroke-linecap="round"/></g>`).join('');
    return `<g opacity=".25" transform="translate(1.5,3)">${b.replace(/stroke="#[0-9a-f]+"/gi, `stroke="${OMBRE}"`)}</g>${b}`;
  };
  D.neige = () => Array.from({ length: 16 }, (_, i) => `<g class="goutte" style="--i:${i}"><g transform="translate(${(i * 97) % 620 - 310},${(i * 61) % 170 - 90})">${D.flocon({ r: 7 + (i % 3) * 3 })}</g></g>`).join('');
  D.traineau = (p) => `<path d="M-74,-6 Q-92,-8 -88,-26 M-78,-3 H64 Q80,-4 80,-18" stroke="#8fb4dc" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-50,-5 V-20 M44,-5 V-20" stroke="#8fb4dc" stroke-width="5"/>
      <path d="M-66,-20 Q-78,-58 -92,-62 Q-60,-70 -48,-46 L30,-46 Q40,-84 74,-78 Q66,-46 60,-20Z" ${P(p.c || '#eef4ff')}/><path d="M-40,-32 l8,-7 8,7 -8,7z M-8,-32 l8,-7 8,7 -8,7z M24,-32 l8,-7 8,7 -8,7z" fill="#8fb4dc"/>`;
  D.rose = (p) => `<path d="M0,0 Q-5,-26 0,-50" stroke="#3f7d4a" stroke-width="4" fill="none"/><path d="M0,-18 q18,-14 24,-2 q-10,10 -24,2z" ${F('#4f9a5a')}/><path d="M-1,-28 q-18,-12 -22,0 q10,8 22,0z" ${F('#4f9a5a')}/><circle cx="0" cy="-62" r="17" ${F(p.c || '#d8344f')}/><path d="M-14,-66 Q0,-50 14,-66 Q8,-48 0,-46 Q-8,-48 -14,-66Z" ${F(dk(p.c || '#d8344f', -0.2))}/><circle cx="0" cy="-66" r="6" fill="${dk(p.c || '#d8344f', 0.25)}"/>`;
  D.tulipe = (p) => {
    const c = p.c || '#e2574f', h = p.h || 70;
    const tete = p.ouverte
      ? `<path d="M0,0 Q-52,-6 -46,-40 Q-18,-30 0,0Z" ${F(dk(c, 0.12))}/><path d="M0,0 Q52,-6 46,-40 Q18,-30 0,0Z" ${F(dk(c, 0.12))}/><path d="M0,2 Q-32,-10 -24,-26 Q0,-16 24,-26 Q32,-10 0,2Z" ${F(c)}/>`
      : `<path d="M0,2 Q-26,-6 -22,-46 L-10,-32 L0,-52 L10,-32 L22,-46 Q26,-6 0,2Z" ${F(c)}/><path d="M0,0 Q-10,-20 0,-42 Q10,-20 0,0Z" ${F(dk(c, -0.2))}/>`;
    return `<path d="M0,0 V${-h}" stroke="#3f8a4a" stroke-width="6"/><path d="M0,0 Q-34,-18 -30,-${h * 0.7} Q-8,-36 0,0Z" ${F('#4f9a5a')}/><path d="M0,0 Q30,-14 32,-${h * 0.55} Q8,-30 0,0Z" ${F('#5fae62')}/><g transform="translate(0,${-h})">${tete}</g>`;
  };
  D.marguerite = (p) => {
    const n = p.n || 12, h = p.h || 74, r = p.rayon || 26;
    let q = '';
    for (let i = 0; i < n; i++) q += `<path d="M0,0 Q${-r * (n > 16 ? 0.13 : 0.26)},${-r * 0.7} 0,${-r} Q${r * (n > 16 ? 0.13 : 0.26)},${-r * 0.7} 0,0Z" transform="rotate(${((i * 360) / n).toFixed(1)})" ${F(i % 2 ? '#ffffff' : '#f3f1ea')}/>`;
    return `<path d="M0,0 Q-7,${-h / 2} 0,${-h}" stroke="#3f8a4a" stroke-width="5" fill="none"/><path d="M-3,-22 q20,-18 30,-6 q-12,14 -30,6z" ${F('#4f9a5a')}/><path d="M-3,-34 q-20,-14 -27,-2 q11,11 27,2z" ${F('#4f9a5a')}/><g transform="translate(0,${-h})">${q}<circle r="${r * 0.28}" ${F('#f2c230')}/></g>`;
  };
  D.nenuphar = (p) => `<path d="M-58,-4 Q-50,-18 0,-18 Q50,-18 58,-4 Q30,8 0,8 Q-30,8 -58,-4Z" ${F('#4fa86a')}/><path d="M0,-6 L52,-12 L56,-2Z" fill="${dk('#3d8fd6', -0.1)}"/>${p.fleur === false ? '' : `<g transform="translate(-34,-12)">${[-50, -25, 0, 25, 50].map((a) => `<path d="M0,0 Q-7,-14 0,-24 Q7,-14 0,0Z" transform="rotate(${a})" ${F('#ffc4d8')}/>`).join('')}</g>`}`;

  // Jouets du petit soldat de plomb
  D.soldat = (p) => `<path d="M-5,-34 H5 L6,-2 H-6Z" ${F('#2f4a8a')}/><path d="M-9,-3 H10 V1 H-9Z" ${F('#1d1a24')}/>${p.unijambe === false ? `<path d="M7,-34 H16 L16,-2 H7Z" ${F('#2f4a8a')}/><path d="M7,-3 H20 V1 H7Z" ${F('#1d1a24')}/>` : `<path d="M5,-36 H15 L13,-24 L6,-24Z" ${F('#2f4a8a')}/>`}
      <path d="M-15,-70 H15 L13,-32 H-13Z" ${F('#d23b3b')}/><path d="M-11,-68 L10,-36 M11,-68 L-10,-36" stroke="#fff6e6" stroke-width="4"/><path d="M-14,-36 H14" stroke="#1d1a24" stroke-width="4"/>
      <path d="M-15,-66 L-21,-40" stroke="#b02f2f" stroke-width="8" stroke-linecap="round"/><path d="M15,-66 L24,-48" stroke="#b02f2f" stroke-width="8" stroke-linecap="round"/><path d="M25,-22 L25,-104" stroke="#6b4226" stroke-width="4"/><path d="M25,-104 V-120" stroke="#cfd6de" stroke-width="3"/>
      <circle cx="0" cy="-82" r="13" ${F('#f2c9a3')}/><path d="M-14,-88 L-12,-120 Q0,-126 12,-120 L14,-88 Q0,-94 -14,-88Z" ${F('#1d1a24')}/><circle cx="0" cy="-106" r="4" fill="#f2c230"/><circle cx="-5" cy="-82" r="1.9" fill="#22160f"/><circle cx="5" cy="-82" r="1.9" fill="#22160f"/><path d="M-7,-76 q3.5,-3 7,0 q3.5,-3 7,0" stroke="#3b2a20" stroke-width="2" fill="none"/>`;
  D.danseuse = () => `<path d="M-2,-46 L-1,0" stroke="#f2c9a3" stroke-width="6" stroke-linecap="round"/><path d="M4,-46 L52,-62" stroke="#f2c9a3" stroke-width="6" stroke-linecap="round"/><path d="M-3,-3 l4,5 M50,-62 l9,-3" stroke="#e58aa6" stroke-width="6" stroke-linecap="round"/>
      <path d="M-34,-42 Q-16,-66 0,-64 Q16,-66 34,-42 L24,-46 L16,-38 L8,-46 L0,-38 L-8,-46 L-16,-38 L-24,-46Z" ${F('#ffffff')}/><path d="M-24,-50 Q0,-66 24,-50 L0,-56Z" ${F('#ffd3e2')}/>
      <path d="M-9,-84 H9 L7,-58 H-7Z" ${F('#f7a8c4')}/><path d="M-8,-82 L20,-62" stroke="#4a8fd6" stroke-width="4"/><path d="${etoile(5, -72, 7)}" fill="#f2c230"/>
      <path d="M-8,-82 Q-26,-104 -8,-126 M8,-82 Q26,-104 8,-126" stroke="#f2c9a3" stroke-width="5.5" fill="none" stroke-linecap="round"/><circle cx="0" cy="-100" r="12" ${F('#f2c9a3')}/><path d="M-13,-100 Q-12,-115 0,-114 Q12,-115 13,-100 Q0,-110 -13,-100Z" ${F('#6b4226')}/><circle cx="0" cy="-117" r="6" ${F('#6b4226')}/><circle cx="-4" cy="-99" r="1.7" fill="#22160f"/><circle cx="4" cy="-99" r="1.7" fill="#22160f"/><path d="M-3,-94 q3,2.6 6,0" stroke="#a03a4a" stroke-width="1.5" fill="none"/>`;
  D.bateaupapier = (p) => `<path d="M0,-74 L30,-22 H-30Z" ${F('#fffdf6')}/><path d="M0,-74 L30,-22 H0Z" ${F('#e8e4d8')}/><path d="M-70,-32 L-34,-20 H34 L70,-32 L44,0 H-44Z" ${F(p.c || '#fbf6ea')}/><path d="M-50,-14 H48 M-44,-7 H42" stroke="#b9b3a4" stroke-width="1.6" stroke-dasharray="9 4"/>`;
  D.diable = () => `<path d="M-26,-40 H26 V0 H-26Z" ${F('#c0392b')}/><path d="${etoile(0, -20, 15)}" fill="#f2c230"/><path d="M-26,-40 L-44,-58 L4,-62 L26,-40Z" ${F('#8e2a20')}/><path d="M0,-42 q-14,-6 0,-12 q14,-6 0,-12 q-14,-6 0,-12" stroke="#7a7a88" stroke-width="4" fill="none"/>
      <circle cx="0" cy="-94" r="19" ${F('#3a3a4a')}/><path d="M-14,-108 L-22,-128 L-4,-112Z M14,-108 L22,-128 L4,-112Z" ${F('#3a3a4a')}/><path d="M-12,-98 l9,3 -8,4z M12,-98 l-9,3 8,4z" fill="#ffe26b"/><path d="M-9,-84 q9,7 18,0 l-4,5 -5,-3 -5,3z" fill="#ff7a5a"/>`;
  D.chateaucarton = () => `<path d="M-70,0 V-90 h12 v-10 h12 v10 h12 v-10 h12 v10 h44 v-10 h12 v10 h12 v-10 h12 v10 h12 V0Z" ${F('#d7b8e8')}/><path d="M-30,-90 V-130 L0,-164 L30,-130 V-90Z" ${F('#c49adb')}/><path d="M-18,0 V-36 Q0,-60 18,-36 V0Z" ${F('#7a5a9a')}/>${[[-48, -58], [48, -58], [0, -112]].map(([x, y]) => `<path d="M${x - 7},${y + 12} v-16 q7,-10 14,0 v16z" fill="#ffe7a3"/>`).join('')}<path d="M0,-164 V-184 L22,-176 L0,-170" ${F('#e2574f')}/>`;
  D.palaisglace = () => `<path d="M-120,0 L-112,-96 L-92,-140 L-74,-96 L-70,-70 L-50,-84 L-40,-150 L0,-214 L40,-150 L50,-84 L70,-70 L74,-96 L92,-140 L112,-96 L120,0Z" ${F('#a9cdf0')}/><path d="M-84,0 L-78,-58 L-40,-82 L-22,-140 L0,-176 L22,-140 L40,-82 L78,-58 L84,0Z" ${F('#cfe4fa')}/><path d="M-26,0 V-52 L0,-86 L26,-52 V0Z" ${F('#4a78b8')}/><path d="${etoile(0, -124, 13)}" fill="#ffffff"/><path d="${etoile(-92, -88, 9)}" fill="#ffffff"/><path d="${etoile(92, -88, 9)}" fill="#ffffff"/>`;
  D.tessons = () => [[-40, -10, 20], [-14, -34, -30], [16, -14, 50], [40, -36, 10], [-34, -56, 70], [18, -62, -15]].map(([x, y, r], i) => `<path class="sc" style="--i:${i}" d="M0,-13 L9,4 L-6,10Z" transform="translate(${x},${y}) rotate(${r})" ${F('#bfe0f7')}/>`).join('');

  // Vietnam
  D.corde = (p) => [0, 1, 2, 3].map((i) => `<path d="M-${p.l || 26},${-22 - i * 13} Q0,${-12 - i * 13} ${p.l || 26},${-24 - i * 13}" stroke="#d9b25a" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
  D.paille = () => `<path d="M-58,0 Q-50,-34 -22,-40 Q0,-56 24,-38 Q52,-34 58,0Z" ${F('#e6bd55')}/>${[-40, -22, -4, 14, 34].map((x, i) => `<path d="M${x},-4 l${i % 2 ? 10 : -8},-26" stroke="#b98a2c" stroke-width="3" stroke-linecap="round"/>`).join('')}`;
  D.voielactee = (p) => {
    let s = `<path d="M-420,-14 Q-220,-74 0,-20 Q220,34 420,-26 L420,34 Q220,92 0,40 Q-220,-14 -420,46Z" ${F(p.c || '#8a92dc')}/><path d="M-420,4 Q-220,-50 0,-2 Q220,52 420,-8 L420,16 Q220,72 0,20 Q-220,-32 -420,28Z" ${F('#b9bff2')}/>`;
    for (let i = 0; i < 20; i++) { const x = -390 + i * 41; s += `<path class="etoile" style="--i:${i % 7}" d="${etoile(x, 8 + Math.sin(x / 135 + 0.25) * -26 * (x < 0 ? 1 : -1) + ((i * 13) % 22) - 11, 4 + (i % 3) * 2)}" fill="#fff7cf"/>`; }
    return s;
  };
  D.pontpies = () => {
    let s = '<path d="M-190,0 Q0,-96 190,0 L176,14 Q0,-72 -176,14Z" fill="#2b2b3a"/>';
    for (let i = 0; i < 11; i++) { const u = i / 5 - 1; s += `<g transform="translate(${(u * 178).toFixed(0)},${(-46 + 46 * u * u + 12).toFixed(0)}) scale(${i % 2 ? '-.72,.72' : '.72'})">${D.corbeau({ ventre: '#ffffff', vol: i % 3 === 0, c: '#2b2b4a' })}</g>`; }
    return s;
  };
  D.pots = () => [['#1f6fb0', -44], ['#f2c230', -14], ['#1f9a7a', 16], ['#d8344f', 46]].map(([c, x]) => `<path d="M${x - 13},-26 H${x + 13} L${x + 10},0 H${x - 10}Z" ${F('#e8dcc8')}/><ellipse cx="${x}" cy="-26" rx="13" ry="4.5" fill="${c}"/><path d="M${x - 6},-24 v9 q3,5 6,0 v-7z" fill="${c}"/>`).join('') + '<path d="M18,-28 L34,-62" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/>';
  D.pinceau = (p) => `<path d="M0,0 L20,-44" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M-6,14 Q-10,2 -2,-4 L5,-1 Q4,10 -6,14Z" ${F(p.c || '#1f6fb0')}/>`;
  D.thuyenrong = () => `<path d="M-128,-26 Q-150,-60 -132,-84 L-112,-76 Q-116,-52 -96,-34 L96,-34 Q118,-46 128,-78 L142,-70 Q138,-22 100,0 H-96 Q-118,-6 -128,-26Z" ${F('#c0392b')}/><path d="M-138,-82 Q-128,-104 -106,-92 L-90,-82 L-108,-72Z" ${F('#f2c230')}/>${oeil(-116, -86, 3)}<path d="M-92,-26 h180 M-84,-14 h160" stroke="#f2c230" stroke-width="4" stroke-dasharray="14 8"/>
      <path d="M-46,-34 V-78 M46,-34 V-78" stroke="#7a1f18" stroke-width="6"/><path d="M-70,-74 Q-46,-84 -40,-104 H40 Q46,-84 70,-74Z" ${F('#f2c230')}/>`;
  D.non = () => `<path d="M0,0 V-66" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M-40,-60 L0,-94 L40,-60 Q0,-50 -40,-60Z" ${F('#f0dca0')}/><path d="M-26,-64 L0,-88 L26,-64" stroke="#c9ad6a" stroke-width="1.6" fill="none"/>`;
})();
