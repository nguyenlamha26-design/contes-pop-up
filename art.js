// =====================================================================
//  Contes pop-up — les dessins.
//  Chaque élément d'une scène est dessiné ici en SVG, les pieds (ou la base)
//  posés en (0, 0). La scène fait 800 × 460 ; le sol commence vers y = 330.
//  Pour ajouter un nouvel objet : écrire une fonction D.monObjet = (p) => '<svg…>'.
// =====================================================================
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Assombrit (k > 0) ou éclaircit (k < 0) une couleur #rrggbb.
  function dk(hex, k = 0.28) {
    const n = parseInt(hex.slice(1), 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(k >= 0 ? v * (1 - k) : v + (255 - v) * -k)));
    return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => f(v).toString(16).padStart(2, '0')).join('');
  }
  // Contours doux, comme le bord d'un morceau de pâte (pas de trait noir de dessin).
  const ST = (c) => `stroke="${dk(c, 0.45)}" stroke-opacity=".4" stroke-width="1.5" stroke-linejoin="round"`;
  let uid = 0;

  // Deuxième style : le papier découpé (contes avec style: 'papier'). Quand PAPIER est vrai, les mêmes dessins
  // sont rendus en aplats, avec un bord de coupe clair et une ombre sous chaque morceau (voir art-papier.js).
  let PAPIER = false;

  // Pâte à modeler : chaque couleur devient un dégradé radial (reflet en haut à gauche, ombre en bas à droite),
  // ce qui donne à chaque morceau le volume d'une boule d'argile. Les dégradés sont écrits dans les <defs>.
  const PATES = new Map();
  function pate(c) {
    if (typeof c !== 'string' || !/^#[0-9a-f]{6}$/i.test(c) || PAPIER) return c;
    const id = 'pate-' + c.slice(1).toLowerCase();
    if (!PATES.has(id))
      PATES.set(id, `<radialGradient id="${id}" cx=".36" cy=".3" r=".78"><stop offset="0" stop-color="${dk(c, -0.42)}"/><stop offset=".22" stop-color="${dk(c, -0.14)}"/><stop offset=".62" stop-color="${c}"/><stop offset="1" stop-color="${dk(c, 0.32)}"/></radialGradient>`);
    return `url(#${id})`;
  }

  const D = {};

  // ------------------------------------------------------------------ personnages en pâte à modeler
  // Style « đất nặn » : grosse tête ronde, corps en poire, membres boudinés, grands yeux brillants.
  // Chaque morceau est rempli par pate(couleur) : un dégradé qui lui donne du volume, comme une boule d'argile.
  D.perso = (p) => {
    const peau = p.peau || '#f2c9a3';
    const hab = p.habit || '#4a7bd0';
    const ch = p.cheveux || '#3b2a20';
    const bas = p.bas || dk(hab, 0.35);
    const B = (c) => `fill="${pate(c)}" stroke="${dk(c, 0.45)}" stroke-opacity=".35" stroke-width="1.2" stroke-linejoin="round"`;
    // La tête est dessinée dans un repère « tête » (centre 0,-88, rayon 14) puis grossie : elle devient ronde et mignonne.
    const TETE = `translate(0,-84) scale(${PAPIER ? 1.28 : 1.4}) translate(0,88)`;
    let s = '';
    if (!p.queue) s += `<ellipse cx="0" cy="1" rx="22" ry="4.5" fill="#1d1a14" opacity=".2"/>`;
    // derrière le corps : ailes de fée, cape, cheveux longs
    if (p.ailes) s += `<g class="ailes" opacity=".8"><ellipse cx="-22" cy="-66" rx="17" ry="28" fill="${pate('#e6f6ff')}" transform="rotate(-25 -22 -66)"/><ellipse cx="22" cy="-66" rx="17" ry="28" fill="${pate('#e6f6ff')}" transform="rotate(25 22 -66)"/></g>`;
    if (p.cape) s += `<path d="M-14,-64 Q-30,-30 -26,-4 Q0,2 26,-4 Q30,-30 14,-64Z" ${B(p.cape)}/>`;
    if ((p.coiffure === 'long' || p.coiffure === 'sirene') && !p.bete)
      s += `<g transform="${TETE}"><path d="M-16,-92 Q-21,-62 -14,${p.coiffure === 'sirene' ? -40 : -54} Q0,${p.coiffure === 'sirene' ? -36 : -50} 14,${p.coiffure === 'sirene' ? -40 : -54} Q21,-62 16,-92Z" ${B(ch)}/></g>`;
    // jambes, robe ou queue de sirène
    if (p.queue) {
      s += `<path d="M-15,-38 Q-22,-16 -7,-8 Q-3,-4 -20,6 Q-3,5 0,-2 Q3,5 20,6 Q3,-4 7,-8 Q22,-16 15,-38Z" ${B(p.queue)}/>`;
      s += `<path d="M-9,-30 q4,3 8,0 M2,-26 q4,3 8,0 M-6,-18 q4,3 8,0" stroke="${dk(p.queue, -0.45)}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    } else if (p.robe) {
      s += `<path d="M-13,-58 Q-29,-14 -27,-3 Q0,5 27,-3 Q29,-14 13,-58Z" ${B(hab)}/>`;
      if (p.robe2) s += `<path d="M-23,-22 Q0,-15 23,-22 Q26,-10 26,-4 Q0,3 -26,-4 Q-26,-10 -23,-22Z" ${B(p.robe2)}/>`;
      const c = p.chaussures || dk(hab, 0.5);
      s += `<ellipse cx="-9" cy="-1" rx="7.5" ry="4" ${B(c)}/><ellipse cx="9" cy="-1" rx="7.5" ry="4" ${B(c)}/>`;
    } else {
      s += `<rect x="-12" y="-32" width="10" height="30" rx="5" ${B(bas)}/><rect x="2" y="-32" width="10" height="30" rx="5" ${B(bas)}/>`;
      const c = p.chaussures || '#4a3426';
      s += `<ellipse cx="-8" cy="-2" rx="8.5" ry="4.8" ${B(c)}/><ellipse cx="8" cy="-2" rx="8.5" ry="4.8" ${B(c)}/>`;
    }
    if (PAPIER && p.robe && !p.queue) s += [-17, -6, 6, 17].map((x) => `<path d="M${x},-13 l3.2,-4.5 3.2,4.5 -3.2,4.5z" transform="translate(-3.2,0)" fill="${dk(p.robe2 || hab, -0.55)}" data-plat="1"/>`).join('');
    // buste en forme de poire
    if (!p.robe || p.queue) s += `<path d="M-14,-64 Q0,-70 14,-64 Q21,-44 16,-28 Q0,-22 -16,-28 Q-21,-44 -14,-64Z" ${B(hab)}/>`;
    else s += `<path d="M-13,-64 Q0,-70 13,-64 Q17,-50 14,-40 Q0,-36 -14,-40 Q-17,-50 -13,-64Z" ${B(hab)}/>`;
    if (PAPIER) s += `<path d="M-6,-66 L0,-54 L6,-66 Q0,-69 -6,-66Z" fill="${dk(hab, -0.6)}" data-plat="1"/>`;
    if (p.ceinture) s += `<path d="M-17,-36 Q0,-31 17,-36 L17,-31 Q0,-26 -17,-31Z" fill="${pate(p.ceinture)}"/>`;
    // bras boudinés : un boudin foncé et un reflet plus clair par-dessus
    const bh = p.bras === 'haut';
    const mg = bh ? [-27, -88] : [-22, -36];
    const md = bh ? [27, -88] : p.bras === 'tendu' ? [33, -56] : [22, -36];
    const m = p.manches || hab;
    for (const [sx, [hx, hy]] of [[-12, mg], [12, md]]) {
      s += `<path d="M${sx},-60 L${hx},${hy}" stroke="${dk(m, 0.18)}" stroke-width="10" stroke-linecap="round"/>`;
      if (!PAPIER) s += `<path d="M${sx - 1.5},-61 L${hx - 1.5},${hy - 1}" stroke="${dk(m, -0.28)}" stroke-width="3.5" stroke-linecap="round" opacity=".55"/>`;
      s += `<circle cx="${hx}" cy="${hy}" r="5.2" ${B(peau)}/>`;
    }
    // objet tenu dans la main droite
    if (p.tient) {
      const o = { baguette: `<path d="M0,0 L10,-22" stroke="#e9d9ff" stroke-width="3" stroke-linecap="round"/><path d="M10,-31 l2.4,6.4 6.6,1 -5.2,4.2 1.4,6.4 -5.2,-3.4 -5.2,3.4 1.4,-6.4 -5.2,-4.2 6.6,-1z" fill="${pate('#ffe26b')}"/>`,
        pomme: `<circle cx="4" cy="-3" r="8" fill="${pate('#d6283a')}"/><path d="M4,-11 l1,-4" stroke="#5b3b1a" stroke-width="2.4" stroke-linecap="round"/>`,
        rose: `<path d="M0,0 L6,-20" stroke="#3f7d3a" stroke-width="2.4"/><circle cx="6" cy="-24" r="6" fill="${pate('#d8344f')}"/>`,
        lampe: `<path d="M-6,0 Q4,-11 14,-2 L19,-7 L17,0Z" fill="${pate('#e8b93b')}"/>`,
        balai: `<path d="M-4,-40 L6,6" stroke="#8a5a2b" stroke-width="4" stroke-linecap="round"/><path d="M2,0 L-6,16 Q6,19 18,16 L10,0Z" fill="${pate('#d9b25a')}"/>`,
        panier: `<path d="M-9,-2 L9,-2 L7,11 Q0,13 -7,11Z" fill="${pate('#c99a4a')}"/><path d="M-6,-2 Q0,-10 6,-2" stroke="#8a6427" stroke-width="2" fill="none"/>`,
        baton: `<path d="M0,40 L4,-40" stroke="#5a5f66" stroke-width="6" stroke-linecap="round"/><path d="M-1,40 L3,-40" stroke="#9aa0a8" stroke-width="2" stroke-linecap="round" opacity=".6"/>`,
        epee: `<path d="M0,0 L0,-34" stroke="#cfd6de" stroke-width="3.5" stroke-linecap="round"/><path d="M-6,-2 L6,-2" stroke="#b08a2c" stroke-width="3.5" stroke-linecap="round"/>`,
        flute: `<path d="M4,5 L-27,-15" stroke="#8a5a2b" stroke-width="4.5" stroke-linecap="round"/><path d="M-3,0 L-20,-11" stroke="#f4e3b5" stroke-width="1.6" stroke-dasharray="1.5 3.5"/>`,
        canne: `<path d="M0,0 L2,44" stroke="#7a5230" stroke-width="4" stroke-linecap="round"/>`,
      }[p.tient] || '';
      s += `<g transform="translate(${md[0]},${md[1]})">${o}</g>`;
    }
    // la tête (repère d'origine, agrandi par TETE)
    let t = '';
    if (p.bete) t += `<circle cx="0" cy="-88" r="21" ${B(p.bete)}/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${Math.cos(i * 0.785) * 19}" cy="${-88 + Math.sin(i * 0.785) * 19}" r="5" fill="${pate(dk(p.bete, 0.08))}"/>`).join('')}<path d="M-13,-103 q-8,-13 -2,-21 M13,-103 q8,-13 2,-21" stroke="#e7dcc4" stroke-width="5" stroke-linecap="round" fill="none"/>`;
    const visage = p.bete ? dk(p.bete, -0.3) : peau;
    t += `<circle cx="-14" cy="-87" r="3.4" ${B(visage)}/><circle cx="14" cy="-87" r="3.4" ${B(visage)}/>`;
    t += `<circle cx="0" cy="-88" r="14" ${B(visage)}/>`;
    if (p.yeuxFermes) t += `<path d="M-8,-88 q3,2.4 6,0 M2,-88 q3,2.4 6,0" stroke="#2b1d16" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    else if (PAPIER) t += [-5, 5].map((x) => `<ellipse cx="${x}" cy="-88.6" rx="1.9" ry="2.5" fill="#22160f" data-plat="1"/><circle cx="${x + 0.7}" cy="-89.6" r=".7" fill="#fff"/>`).join('');
    else
      t += [-5, 5].map((x) => `<ellipse cx="${x}" cy="-89" rx="3.3" ry="3.9" fill="#fffdf8"/><circle cx="${x + 0.3}" cy="-88.6" r="2.2" fill="#22160f"/><circle cx="${x + 1}" cy="-89.6" r=".8" fill="#fff"/>`).join('');
    t += `<path d="M-8,-94.5 q2.5,-1.6 5,0 M3,-94.5 q2.5,-1.6 5,0" stroke="${p.bete ? '#3a2416' : dk(ch, 0.1)}" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".8"/>`;
    t += `<ellipse cx="0" cy="-84.5" rx="2" ry="1.6" fill="${pate(dk(visage, 0.1))}"/>`;
    t += `<circle cx="-8.5" cy="-82.5" r="2.6" fill="#f28a8a" opacity=".45"/><circle cx="8.5" cy="-82.5" r="2.6" fill="#f28a8a" opacity=".45"/>`;
    t += p.bouche === 'o' ? `<ellipse cx="0" cy="-79.6" rx="1.9" ry="2.3" fill="#7a2f2f"/>` : p.bouche === 'triste' ? `<path d="M-3.5,-79 q3.5,-2.6 7,0" stroke="#7a2f2f" stroke-width="1.4" fill="none" stroke-linecap="round"/>` : `<path d="M-3.5,-81 q3.5,3 7,0" stroke="#7a2f2f" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
    if (p.barbe) t += `<path d="M-12,-84 Q-13,-64 0,-60 Q13,-64 12,-84 Q6,-79 0,-80 Q-6,-79 -12,-84Z" ${B(p.barbe)}/><path d="M-4,-80 q4,2 8,0" stroke="#7a2f2f" stroke-width="1.2" fill="none"/>`;
    if (p.coiffure && p.coiffure !== 'chauve' && !p.bete) {
      t += `<path d="M-15,-87 Q-16,-106 0,-104.5 Q16,-106 15,-87 Q11,-97 3,-96 Q-2,-99 -7,-96 Q-12,-96 -15,-87Z" ${B(ch)}/>`;
      t += `<path d="M-9,-100 q4,-3 8,-1 M2,-101 q4,-1 7,2" stroke="${dk(ch, -0.35)}" stroke-width="1" fill="none" opacity=".6"/>`;
      if (p.coiffure === 'chignon') t += `<circle cx="0" cy="-106" r="7" ${B(ch)}/>`;
      if (p.coiffure === 'tresse') t += `<path d="M12,-92 Q20,-70 14,-50" stroke="${dk(ch, 0.1)}" stroke-width="6.5" stroke-linecap="round" fill="none"/>`;
      if (p.coiffure === 'touffe') t += `<path d="M-4,-103 q4,-11 8,0" fill="${pate(ch)}"/>`;
    }
    const h = p.chapeau;
    if (h === 'couronne') t += `<path d="M-11,-100 L-11,-112 L-5,-105 L0,-115 L5,-105 L11,-112 L11,-100Z" fill="${pate(p.couronne || '#f4c542')}"/><circle cx="0" cy="-104" r="1.6" fill="${p.couronne ? '#5b8fd6' : '#d6283a'}"/>`;
    if (h === 'tiare') t += `<path d="M-10,-101 Q0,-112 10,-101" stroke="#f4c542" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="0" cy="-108" r="2.6" fill="${pate('#7fd3ff')}"/>`;
    if (h === 'feutre') t += `<path d="M-22,-97 Q0,-88 24,-99 Q12,-103 10,-114 Q0,-121 -10,-112 Q-12,-102 -22,-97Z" ${B(p.feutre || '#c0392b')}/><path d="M8,-106 Q20,-126 32,-122 Q24,-110 8,-103Z" fill="${pate('#f6c445')}"/>`;
    if (h === 'nonla') t += `<path d="M-30,-96 L0,-120 L30,-96 Q0,-89 -30,-96Z" ${B('#f0dca0')}/><path d="M-20,-99 L0,-115 M0,-115 L20,-99" stroke="#c9ad6a" stroke-width=".8" opacity=".7"/>`;
    if (h === 'khan') t += `<path d="M-15,-98 Q0,-109 15,-98 L15,-93 Q0,-101 -15,-93Z" fill="${pate(p.khan || '#c0392b')}"/>`;
    if (h === 'mu-vua') t += `<path d="M-14,-98 L-12,-114 Q0,-120 12,-114 L14,-98Z" ${B('#e7b928')}/><path d="M-21,-108 L-12,-108 M12,-108 L21,-108" stroke="#a37c12" stroke-width="3" stroke-linecap="round"/>`;
    if (h === 'turban') t += `<path d="M-15,-96 Q-17,-115 0,-115 Q17,-115 15,-96 Q0,-102 -15,-96Z" ${B(p.turban || '#f3efe4')}/><circle cx="0" cy="-108" r="3" fill="${pate('#d64545')}"/>`;
    if (h === 'capuche') t += `<path d="M-18,-82 Q-21,-111 0,-111 Q21,-111 18,-82 L14,-70 Q14,-100 0,-100 Q-14,-100 -14,-70Z" ${B(p.capuche || '#4a3b5c')}/>`;
    if (h === 'bonnet') t += `<path d="M-15,-96 Q0,-107 15,-96 Q10,-112 4,-128 Q-8,-110 -15,-96Z" ${B(p.bonnet || '#c0392b')}/><circle cx="4" cy="-128" r="3" fill="${pate('#f6f0e6')}"/>`;
    if (h === 'casque') t += `<path d="M-16,-92 Q-16,-113 0,-113 Q16,-113 16,-92Z" ${B('#6b7078')}/><path d="M0,-113 L0,-124" stroke="#d64545" stroke-width="4.5" stroke-linecap="round"/>`;
    if (h === 'voile') t += `<path d="M-16,-98 Q0,-112 16,-98 L22,-60 Q0,-66 -22,-60Z" fill="#ffffff" opacity=".5"/>`;
    if (h === 'fleur') t += `<circle cx="10" cy="-100" r="4.4" fill="${pate('#ff8fb1')}"/><circle cx="10" cy="-100" r="1.7" fill="#ffe26b"/>`;
    s += `<g transform="${TETE}">${t}</g>`;
    return s;
  };

  // Un œil rond et brillant, comme une perle collée dans la pâte.
  const oeil = (x, y, r = 3) => PAPIER ? `<circle cx="${x}" cy="${y}" r="${r * 0.95}" fill="#1d140e" data-plat="1"/><circle cx="${x - r * 0.3}" cy="${y - r * 0.3}" r="${r * 0.3}" fill="#fff"/>` : `<circle cx="${x}" cy="${y}" r="${r * 1.25}" fill="#fffdf8"/><circle cx="${x - r * 0.15}" cy="${y + r * 0.1}" r="${r * 0.8}" fill="#1d140e"/><circle cx="${x - r * 0.45}" cy="${y - r * 0.35}" r="${r * 0.3}" fill="#fff"/>`;
  const P = (c) => `fill="${pate(c)}" stroke="${dk(c, 0.45)}" stroke-opacity=".35" stroke-width="1.2" stroke-linejoin="round"`;
  // Boudin de pâte (membre, crinière, trompe) : trait foncé + reflet clair.
  const boudin = (d, c, w) => PAPIER ? `<path d="${d}" stroke="${dk(c, 0.1)}" stroke-width="${w}" stroke-linecap="round" fill="none"/>` : `<path d="${d}" stroke="${dk(c, 0.15)}" stroke-width="${w}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${dk(c, -0.3)}" stroke-width="${w * 0.32}" stroke-linecap="round" fill="none" opacity=".5" transform="translate(-1,-1.5)"/>`;

  // Génie (fumée bleue)
  D.genie = (p) => {
    const c = p.c || '#5aa7ff';
    return `${boudin('M0,0 Q-30,-10 -10,-30 Q20,-45 -6,-62 Q-24,-74 0,-82', c, 16)}
      <path d="M-26,-120 Q0,-134 26,-120 Q28,-96 22,-80 Q0,-72 -22,-80 Q-28,-96 -26,-120Z" ${P(c)}/>
      ${boudin('M-24,-112 Q-44,-100 -20,-92 M24,-112 Q44,-100 20,-92', c, 11)}
      <circle cx="0" cy="-144" r="20" ${P(c)}/>
      ${oeil(-7, -147, 3.4)}${oeil(7, -147, 3.4)}
      <path d="M-6,-136 q6,5 12,0" stroke="#13233d" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M-4,-163 q4,-11 8,0" fill="${pate('#13233d')}"/><path d="M-10,-131 Q0,-124 10,-131 L0,-117Z" fill="${pate('#1f3a66')}"/>`;
  };
  D.halo = (p) => `<circle cx="0" cy="${p.y == null ? -60 : 0}" r="${p.r || 70}" fill="url(#halo)"/>`;

  // ------------------------------------------------------------------ animaux en pâte à modeler
  D.oiseau = (p) => {
    const c = p.c || '#e05a2b', c2 = p.c2 || '#f6c445';
    return `<ellipse cx="2" cy="26" rx="34" ry="5" fill="#1d1a14" opacity=".0"/>
      <path d="M30,0 Q70,-8 98,14 Q66,9 34,9Z" ${P(c2)}/>
      <path d="M38,3 Q80,10 98,36 Q64,22 36,12Z" ${P(c)}/>
      <ellipse cx="0" cy="0" rx="42" ry="24" ${P(c)}/>
      <g class="aile"><path d="M-6,-8 Q-12,-70 40,-84 Q24,-40 30,-8Z" ${P(c2)}/></g>
      <circle cx="-40" cy="-20" r="18" ${P(c)}/>
      <path d="M-56,-24 Q-70,-18 -74,-14 Q-66,-10 -56,-12Z" ${P('#f6c445')}/>
      ${oeil(-45, -25, 3.6)}<circle cx="-36" cy="-14" r="3" fill="#ff8a8a" opacity=".5"/>
      ${boudin('M-36,-36 q4,-12 12,-14 M-40,-36 q0,-12 4,-16', c2, 4)}`;
  };
  D.moineau = (p) => {
    const c = p.c || '#a0683a';
    return `<ellipse cx="0" cy="0" rx="11" ry="8" ${P(c)}/><circle cx="-8" cy="-6" r="6" ${P(c)}/><path d="M-14,-6 l-5,2 5,1.5z" fill="${pate('#f2b33d')}"/>${oeil(-9.5, -7, 1.4)}<g class="aile"><path d="M-2,-4 Q4,-17 13,-10 Q8,-4 2,0Z" ${P(dk(c, 0.15))}/></g><path d="M9,0 l8,-3 -2,5z" fill="${pate(dk(c, 0.15))}"/>`;
  };
  D.poisson = (p) => {
    const c = p.c || '#f2a33a';
    return `<path d="M17,0 Q26,-12 33,-11 Q29,0 33,11 Q26,12 17,0Z" ${P(dk(c, 0.1))}/><ellipse cx="0" cy="0" rx="21" ry="13" ${P(c)}/>${oeil(-10, -3, 2.8)}<path d="M-2,-12 q6,-7 13,0" fill="${pate(dk(c, 0.12))}"/><path d="M-3,5 q3,-5 0,-10" stroke="${dk(c)}" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="-14" cy="4" r="2" fill="#ff8a8a" opacity=".45"/>`;
  };
  D.cheval = (p) => {
    const c = p.c || '#8a5a33', cr = p.criniere || '#3b2416';
    const feu = p.feu ? `<g class="feu flamme"><path d="M-80,-84 Q-112,-92 -130,-74 Q-108,-78 -116,-60 Q-98,-74 -84,-70Z" fill="${pate('#ff8a1f')}"/><path d="M-82,-81 Q-100,-85 -110,-76 Q-96,-76 -100,-68 Q-90,-74 -84,-73Z" fill="${pate('#ffd34a')}"/></g>` : '';
    const crin = p.feu ? '#ff8a1f' : cr;
    const jambe = (x, k) => `<rect x="${x}" y="-42" width="12" height="40" rx="6" ${P(dk(c, k))}/><ellipse cx="${x + 6}" cy="-2" rx="7.5" ry="4" ${P('#3a2a22')}/>`;
    return `${feu}<ellipse cx="4" cy="1" rx="56" ry="6" fill="#1d1a14" opacity=".18"/>
      ${boudin('M46,-58 Q70,-60 64,-22', crin, 10)}
      ${jambe(-37, 0.15)}${jambe(19, 0.15)}${jambe(-19, 0)}${jambe(35, 0)}
      <ellipse cx="4" cy="-54" rx="50" ry="25" ${P(c)}/>
      <path d="M-32,-64 Q-50,-84 -58,-98 L-42,-106 Q-28,-90 -18,-72Z" ${P(c)}/>
      <ellipse cx="-64" cy="-92" rx="22" ry="13" transform="rotate(-20 -64 -92)" ${P(c)}/>
      <ellipse cx="-80" cy="-84" rx="5" ry="3" transform="rotate(-20 -80 -84)" fill="${dk(c, 0.35)}"/>
      <path d="M-50,-106 q2,-13 8,-1z" ${P(c)}/>${oeil(-60, -99, 3)}
      ${boudin('M-44,-106 Q-30,-98 -22,-72', crin, 8)}
      ${p.selle ? `<path d="M-12,-76 Q4,-83 20,-76 L18,-62 Q4,-58 -10,-62Z" ${P(p.selle)}/>` : ''}`;
  };
  D.elephant = (p) => {
    const c = p.c || '#9aa3ad';
    let def = '';
    for (let i = 0; i < 9; i++) def += `<path d="M${-60 + i * 2},${-46 + i * 1.5} q-10,6 -14,${-2 + i}" stroke="#fffbe9" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    const patte = (x, k) => `<rect x="${x}" y="-40" width="18" height="40" rx="8" ${P(dk(c, k))}/>`;
    return `<ellipse cx="0" cy="1" rx="54" ry="6" fill="#1d1a14" opacity=".18"/>${patte(-32, 0.1)}${patte(20, 0.1)}
      <ellipse cx="0" cy="-54" rx="48" ry="34" ${P(c)}/>
      ${patte(-24, 0)}${patte(28, 0)}
      ${boudin('M-62,-58 Q-76,-30 -64,-10', c, 13)}
      <circle cx="-46" cy="-68" r="24" ${P(c)}/><ellipse cx="-28" cy="-68" rx="15" ry="21" ${P(dk(c, 0.1))}/>
      ${def}${oeil(-54, -74, 3)}<circle cx="-46" cy="-60" r="3.5" fill="#ff8a8a" opacity=".4"/>
      ${p.tapis ? `<path d="M-10,-88 L30,-88 L34,-60 L-14,-60Z" ${P('#c0392b')}/><path d="M-10,-88 L30,-88" stroke="#f1c40f" stroke-width="3"/>` : ''}`;
  };
  D.coq = () => `${boudin('M12,-28 Q40,-42 32,-6', '#1d4a8a', 6)}<path d="M10,-30 Q34,-52 30,-14 Q24,-30 14,-22Z" ${P('#2d6b3a')}/>
      <path d="M-6,-10 L-6,0 M4,-10 L4,0" stroke="#e3a82c" stroke-width="3.5" stroke-linecap="round"/>
      <ellipse cx="0" cy="-22" rx="17" ry="13" ${P('#c0612b')}/>
      <circle cx="-12" cy="-37" r="9" ${P('#c0612b')}/><path d="M-17,-45 q2,-8 4,-2 q2,-8 4,-1 q3,-7 4,2z" ${P('#d62f2f')}/><path d="M-21,-37 l-7,2 7,2.4z" fill="${pate('#e3a82c')}"/>${oeil(-14, -39, 1.8)}`;
  // Loup (ou tigre avec rayures), à quatre pattes, tête à gauche.
  D.loup = (p) => {
    const c = p.c || '#7d8794', v = dk(c, -0.4);
    const patte = (x, k) => `<rect x="${x}" y="-34" width="11" height="34" rx="5.5" ${P(dk(c, k))}/>`;
    const ray = p.rayures ? [-18, -2, 14, 30].map((x) => `<path d="M${x},-62 q-4,10 0,18" stroke="#3a2416" stroke-width="3.5" fill="none" stroke-linecap="round"/>`).join('') : '';
    return `<ellipse cx="4" cy="1" rx="46" ry="5" fill="#1d1a14" opacity=".18"/>
      ${boudin('M38,-46 Q64,-54 70,-26', c, 12)}
      ${patte(-30, 0.15)}${patte(18, 0.15)}${patte(-16, 0)}${patte(30, 0)}
      <ellipse cx="2" cy="-46" rx="40" ry="20" ${P(c)}/>${ray}
      <ellipse cx="-6" cy="-36" rx="22" ry="8" fill="${pate(v)}"/>
      <path d="M-44,-80 L-50,-100 L-32,-84Z" ${P(c)}/><path d="M-28,-82 L-24,-102 L-14,-80Z" ${P(c)}/>
      <path d="M-43,-84 L-46,-94 L-37,-86Z" fill="${pate('#e9a3a3')}"/>
      <circle cx="-36" cy="-66" r="19" ${P(c)}/>
      <path d="M-48,-64 Q-72,-62 -76,-52 Q-64,-44 -44,-50Z" ${P(c)}/>
      <ellipse cx="-58" cy="-54" rx="10" ry="5" fill="${pate(v)}"/>
      <ellipse cx="-75" cy="-55" rx="4" ry="3.2" fill="#2a1d18"/>
      ${oeil(-44, -70, 3)}${oeil(-31, -71, 3)}
      ${p.dents ? '<path d="M-68,-48 l2.5,4 2.5,-4 2.5,4 2.5,-4" stroke="#fff" stroke-width="1.6" fill="none"/>' : ''}
      ${p.souffle ? `<g class="souffle">${[0, 1, 2].map((i) => `<path d="M-84,${-60 + i * 8} q-20,-6 -40,0 q-12,4 -24,-2" stroke="#e6f3ff" stroke-width="${4 - i}" fill="none" stroke-linecap="round" opacity=".9"/>`).join('')}</g>` : ''}
      ${p.bonnet ? `<path d="M-54,-78 Q-36,-100 -16,-80 Q-36,-86 -54,-78Z" fill="${pate('#f6f0e6')}"/><path d="M-54,-78 Q-36,-86 -16,-80" stroke="#e9a3a3" stroke-width="2" fill="none"/>` : ''}`;
  };
  D.tigre = (p) => D.loup({ ...p, c: p.c || '#e8902e', rayures: true });
  // Petit cochon debout, en salopette.
  D.cochon = (p) => {
    const c = p.c || '#f4a7b0', h = p.habit || '#5b8fd6';
    return `<ellipse cx="0" cy="1" rx="24" ry="4" fill="#1d1a14" opacity=".18"/>
      <rect x="-14" y="-24" width="10" height="24" rx="5" ${P(dk(c, 0.1))}/><rect x="4" y="-24" width="10" height="24" rx="5" ${P(dk(c, 0.1))}/>
      <ellipse cx="0" cy="-42" rx="22" ry="24" ${P(c)}/><path d="M-18,-40 Q0,-32 18,-40 L20,-26 Q0,-16 -20,-26Z" ${P(h)}/>
      ${boudin(p.bras === 'haut' ? 'M-18,-52 L-28,-74 M18,-52 L28,-74' : 'M-18,-52 Q-28,-42 -26,-32 M18,-52 Q28,-42 26,-32', c, 8)}
      <circle cx="0" cy="-80" r="22" ${P(c)}/>
      <path d="M-18,-94 L-24,-110 L-8,-100Z M18,-94 L24,-110 L8,-100Z" ${P(c)}/>
      <ellipse cx="0" cy="-73" rx="9" ry="7" ${P(dk(c, 0.1))}/>
      <ellipse cx="-3" cy="-73" rx="1.6" ry="2.4" fill="${dk(c, 0.5)}"/><ellipse cx="3" cy="-73" rx="1.6" ry="2.4" fill="${dk(c, 0.5)}"/>
      ${oeil(-8, -86, 2.8)}${oeil(8, -86, 2.8)}
      <circle cx="-14" cy="-76" r="3" fill="#ff8a8a" opacity=".5"/><circle cx="14" cy="-76" r="3" fill="#ff8a8a" opacity=".5"/>
      ${p.chapeau ? `<path d="M-14,-98 Q0,-108 14,-98 Z" fill="${pate(p.chapeau)}"/>` : ''}`;
  };
  // Chat debout, bottes et chapeau à plume.
  D.chat = (p) => {
    const c = p.c || '#e58f3a';
    return `<ellipse cx="0" cy="1" rx="22" ry="4" fill="#1d1a14" opacity=".18"/>
      ${boudin('M14,-30 Q38,-36 32,-66', c, 7)}
      <ellipse cx="0" cy="-38" rx="16" ry="20" ${P(c)}/><ellipse cx="0" cy="-34" rx="9" ry="13" fill="${pate('#fbe6c8')}"/>
      <rect x="-15" y="-22" width="12" height="22" rx="4" ${P('#6b3f22')}/><rect x="3" y="-22" width="12" height="22" rx="4" ${P('#6b3f22')}/>
      <path d="M-17,-22 L-1,-22 L-2,-15 L-16,-15Z M1,-22 L17,-22 L16,-15 L2,-15Z" fill="${pate('#8a5530')}"/>
      ${p.sac ? `<path d="M-30,-40 Q-36,-20 -24,-14 Q-14,-20 -18,-40Z" fill="${pate('#c9a26a')}"/>` : ''}
      ${boudin('M-13,-50 Q-24,-42 -22,-30', c, 7)}${boudin(p.bras === 'haut' ? 'M13,-50 Q24,-58 26,-72' : 'M13,-50 Q24,-44 22,-32', c, 7)}
      <path d="M-17,-80 L-16,-100 L-4,-88Z M17,-80 L16,-100 L4,-88Z" ${P(c)}/>
      <circle cx="0" cy="-72" r="19" ${P(c)}/><ellipse cx="0" cy="-64" rx="9" ry="6" fill="${pate('#fbe6c8')}"/>
      ${oeil(-7, -75, 3.4)}${oeil(7, -75, 3.4)}
      <path d="M-2,-67 l2,2.4 2,-2.4z" fill="${pate('#e46a7a')}"/>
      <path d="M-6,-64 L-22,-67 M-6,-62 L-22,-60 M6,-64 L22,-67 M6,-62 L22,-60" stroke="#5a3a22" stroke-width="1" opacity=".7"/>
      ${p.chapeau === false ? '' : `<path d="M-26,-88 Q0,-82 26,-88 Q18,-94 12,-94 L10,-106 Q0,-110 -10,-106 L-12,-94 Q-18,-94 -26,-88Z" ${P('#3b2a4a')}/>${boudin('M8,-102 Q24,-116 32,-106', '#e0453a', 5)}`}`;
  };
  // Tortue d'or du lac, tête à gauche ; p.epee : elle tient l'épée dans la gueule.
  D.tortue = (p) => {
    const c = p.c || '#c9a227', ca = p.c2 || '#7a9a4a';
    return `${boudin('M-26,-6 l-8,8 M22,-6 l8,8', ca, 10)}
      ${boudin('M-34,-18 L-44,-22', ca, 13)}<circle cx="-50" cy="-24" r="13" ${P(ca)}/>
      ${oeil(-54, -28, 2.8)}<path d="M-62,-20 q4,2 8,0" stroke="#2a3a1a" stroke-width="1.4" fill="none"/>
      <path d="M-42,-4 Q-42,-54 0,-56 Q42,-54 42,-4Z" ${P(c)}/>
      <path d="M-20,-10 L-12,-38 L12,-38 L20,-10Z M-12,-38 L-28,-36 M12,-38 L28,-36 M0,-38 L0,-54 M-20,-10 L-38,-14 M20,-10 L38,-14" stroke="${dk(c, 0.35)}" stroke-width="2" fill="none" opacity=".7"/>
      <path d="M-46,-4 Q0,4 46,-4" stroke="${dk(c, 0.2)}" stroke-width="4" fill="none"/>
      ${p.epee ? `<g transform="translate(-64,-22) rotate(-80)">${D.guom({})}</g>` : ''}`;
  };
  D.guom = () => `<path d="M0,-14 L0,-74" stroke="#e3ebf2" stroke-width="6" stroke-linecap="round"/><path d="M0,-18 L0,-70" stroke="#ffffff" stroke-width="1.6" opacity=".8"/><path d="M-11,-12 L11,-12" stroke="#c9a227" stroke-width="5" stroke-linecap="round"/><path d="M0,-10 L0,4" stroke="#7a3b22" stroke-width="5.5" stroke-linecap="round"/>`;
  // Dragon (rồng) qui ondule, tête à gauche.
  D.rong = (p) => {
    const c = p.c || '#3fa36b', c2 = p.c2 || '#f2c230';
    const corps = 'M-40,-40 Q-10,-82 20,-50 Q50,-18 80,-50 Q100,-72 122,-50';
    return `${boudin('M4,-62 l-8,22 M70,-40 l-2,22', c, 7)}
      ${boudin(corps, c, 22)}<g transform="translate(0,7)">${boudin(corps, c2, 6)}</g>
      ${[[-4, -74], [22, -64], [52, -38], [78, -62], [100, -66]].map(([x, y]) => `<path d="M${x - 6},${y + 2} l6,-12 6,12z" fill="${pate('#e0453a')}"/>`).join('')}
      <path d="M120,-50 l18,-12 -4,14 12,6 -18,2z" fill="${pate(c2)}"/>
      ${boudin('M-46,-56 Q-40,-74 -30,-80 M-54,-58 Q-52,-78 -44,-86', c2, 4)}
      <ellipse cx="-50" cy="-46" rx="22" ry="15" ${P(c)}/><ellipse cx="-72" cy="-42" rx="13" ry="10" ${P(c)}/>
      ${boudin('M-36,-54 Q-26,-68 -12,-64', '#e0453a', 6)}
      <path d="M-82,-40 Q-98,-30 -100,-14 M-80,-36 Q-92,-22 -90,-8" stroke="${c2}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      ${oeil(-56, -52, 3.6)}<path d="M-84,-38 q5,4 12,2" stroke="#1d3a2a" stroke-width="1.6" fill="none"/>`;
  };
  // Canard (ou cygne avec p.cygne), tête à gauche.
  D.canard = (p) => {
    const c = p.c || '#f2d04a', b = p.bec || '#f08a24';
    const tx = p.cygne ? -26 : -20, ty = p.cygne ? -80 : -38;
    return `<ellipse cx="2" cy="1" rx="26" ry="4" fill="#1d1a14" opacity=".15"/>
      <path d="M24,-22 l12,-10 -2,14z" ${P(c)}/>
      <ellipse cx="4" cy="-16" rx="26" ry="16" ${P(c)}/>
      <g class="aile"><path d="M-2,-22 Q14,-34 26,-18 Q12,-12 -2,-14Z" ${P(dk(c, 0.12))}/></g>
      ${p.cygne ? boudin('M-14,-24 Q-30,-50 -24,-74', c, 12) : ''}<circle cx="${tx}" cy="${ty}" r="${p.cygne ? 10 : 12}" ${P(c)}/>
      <path d="M${tx - 8},${ty + 1} l-12,2 q4,5 12,3z" fill="${pate(b)}"/>${oeil(tx - 3, ty - 3, 2.4)}`;
  };
  // Ours debout (p.habit : gilet, p.noeud : nœud sur la tête).
  D.ours = (p) => {
    const c = p.c || '#8a5a33', v = dk(c, -0.35);
    return `<ellipse cx="0" cy="1" rx="26" ry="4" fill="#1d1a14" opacity=".18"/>
      <rect x="-16" y="-26" width="13" height="26" rx="6" ${P(dk(c, 0.1))}/><rect x="3" y="-26" width="13" height="26" rx="6" ${P(dk(c, 0.1))}/>
      <ellipse cx="0" cy="-46" rx="25" ry="27" ${P(c)}/><ellipse cx="0" cy="-42" rx="14" ry="17" fill="${pate(v)}"/>
      ${p.habit ? `<path d="M-23,-58 Q0,-50 23,-58 L22,-40 Q0,-32 -22,-40Z" ${P(p.habit)}/>` : ''}
      ${boudin(p.bras === 'haut' ? 'M-20,-58 L-30,-82 M20,-58 L30,-82' : 'M-20,-58 Q-32,-46 -28,-34 M20,-58 Q32,-46 28,-34', c, 10)}
      <circle cx="-17" cy="-100" r="8" ${P(c)}/><circle cx="17" cy="-100" r="8" ${P(c)}/>
      <circle cx="-17" cy="-100" r="4" fill="${pate(v)}"/><circle cx="17" cy="-100" r="4" fill="${pate(v)}"/>
      <circle cx="0" cy="-84" r="22" ${P(c)}/><ellipse cx="0" cy="-76" rx="10" ry="8" fill="${pate(v)}"/>
      <ellipse cx="0" cy="-80" rx="4" ry="3" fill="#2a1d18"/>${oeil(-8, -89, 2.8)}${oeil(8, -89, 2.8)}
      ${p.noeud ? `<path d="M-6,-108 l-9,-5 0,10z M6,-108 l9,-5 0,10z" fill="${pate(p.noeud)}"/><circle cx="0" cy="-108" r="3.2" fill="${pate(p.noeud)}"/>` : ''}`;
  };
  D.crapaud = (p) => {
    const c = p.c || '#7a8a3a';
    return `<ellipse cx="0" cy="1" rx="26" ry="4" fill="#1d1a14" opacity=".18"/>
      ${boudin('M-18,-6 Q-30,-2 -30,2 M18,-6 Q30,-2 30,2', c, 8)}
      <ellipse cx="0" cy="-18" rx="26" ry="18" ${P(c)}/>
      ${[[-14, -24], [8, -28], [16, -16], [-4, -30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${pate(dk(c, 0.2))}"/>`).join('')}
      <ellipse cx="0" cy="-9" rx="16" ry="7" fill="${pate(dk(c, -0.35))}"/>
      ${p.bras === 'haut' ? boudin('M-22,-24 L-32,-44 M22,-24 L32,-44', c, 6) : ''}
      <circle cx="-11" cy="-34" r="8" ${P(c)}/><circle cx="11" cy="-34" r="8" ${P(c)}/>
      ${oeil(-11, -35, 3.2)}${oeil(11, -35, 3.2)}
      <path d="M-12,-20 Q0,-12 12,-20" stroke="${dk(c, 0.5)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  };
  D.ong = () => `<g class="aile"><ellipse cx="-2" cy="-14" rx="6" ry="9" fill="#e6f6ff" opacity=".8"/><ellipse cx="5" cy="-14" rx="6" ry="9" fill="#e6f6ff" opacity=".8"/></g><ellipse cx="0" cy="-4" rx="11" ry="7.5" ${P('#f2c230')}/><path d="M-2,-11 L-2,3 M4,-10 L4,2" stroke="#2a1d18" stroke-width="2.6"/><circle cx="-10" cy="-6" r="5" ${P('#2a1d18')}/>${oeil(-12, -7, 1.4)}`;
  // Serpent géant (trăn tinh), enroulé, tête dressée à gauche.
  D.serpent = (p) => {
    const c = p.c || '#5a7a3a';
    return `<ellipse cx="0" cy="1" rx="60" ry="6" fill="#1d1a14" opacity=".18"/>
      ${boudin('M60,-8 Q30,4 0,-8 Q-30,-20 -10,-34 Q20,-46 -6,-70 Q-24,-86 -40,-90', c, 20)}
      ${[[40, -4], [10, -6], [-18, -16], [0, -38], [-10, -60]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3" fill="${pate(dk(c, 0.25))}"/>`).join('')}
      <ellipse cx="-48" cy="-92" rx="20" ry="13" ${P(c)}/>${oeil(-54, -98, 3.4)}${oeil(-41, -99, 3)}
      <path d="M-66,-88 l-10,2 6,1 -6,3 10,-2" stroke="#d6283a" stroke-width="2" fill="none"/>`;
  };
  D.poule = (p) => {
    const c = p.c || '#f0e6d0';
    return `<path d="M12,-26 Q30,-40 26,-14Z" ${P(dk(c, 0.08))}/><path d="M-6,-4 L-6,2 M4,-4 L4,2" stroke="#e3a82c" stroke-width="3"/><ellipse cx="0" cy="-18" rx="18" ry="14" ${P(c)}/><circle cx="-14" cy="-34" r="9" ${P(c)}/><path d="M-18,-43 q2,-6 4,-1 q2,-6 4,0z" fill="${pate('#d62f2f')}"/><path d="M-23,-34 l-7,2 7,2.4z" fill="${pate('#e3a82c')}"/>${oeil(-16, -36, 1.8)}${p.oeuf ? `<ellipse cx="24" cy="-7" rx="7" ry="9" fill="${pate('#f4c542')}"/>` : ''}`;
  };
  D.boeuf = (p) => {
    const c = p.c || '#5a5a62';
    const patte = (x, k) => `<rect x="${x}" y="-34" width="12" height="34" rx="6" ${P(dk(c, k))}/>`;
    return `<ellipse cx="4" cy="1" rx="50" ry="6" fill="#1d1a14" opacity=".18"/>${boudin('M44,-50 Q56,-36 52,-18', c, 5)}${patte(-30, 0.15)}${patte(20, 0.15)}${patte(-16, 0)}${patte(32, 0)}
      <ellipse cx="4" cy="-48" rx="44" ry="22" ${P(c)}/>${p.taches ? `<ellipse cx="14" cy="-54" rx="12" ry="8" fill="${pate('#f6f0e6')}"/><ellipse cx="-14" cy="-40" rx="8" ry="6" fill="${pate('#f6f0e6')}"/>` : ''}
      ${boudin(p.cornes === 'longues' ? 'M-50,-66 Q-76,-74 -72,-90 M-36,-66 Q-12,-76 -16,-92' : 'M-50,-66 Q-58,-72 -56,-80 M-36,-66 Q-28,-72 -30,-80', '#e8dcc0', 5)}
      <ellipse cx="-44" cy="-56" rx="17" ry="15" ${P(c)}/><ellipse cx="-52" cy="-47" rx="11" ry="8" fill="${pate(dk(c, -0.3))}"/>${oeil(-49, -60, 2.8)}${oeil(-37, -61, 2.6)}`;
  };
  // Sọ Dừa : le garçon-noix-de-coco.
  D.sodua = (p) => `<ellipse cx="0" cy="1" rx="20" ry="4" fill="#1d1a14" opacity=".18"/>${boudin('M-8,-10 L-10,0 M8,-10 L10,0', '#8a5a33', 6)}<ellipse cx="0" cy="-28" rx="24" ry="26" ${P('#7a4e2c')}/><path d="M-16,-46 q4,-6 10,-4 M4,-50 q6,-2 12,4" stroke="#5a3a22" stroke-width="2" fill="none"/>${oeil(-8, -30, 3.2)}${oeil(8, -30, 3.2)}<path d="M-5,-20 q5,4 10,0" stroke="#2a1d18" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="-14" cy="-22" r="3" fill="#ff8a8a" opacity=".45"/><circle cx="14" cy="-22" r="3" fill="#ff8a8a" opacity=".45"/>${p.flute ? '<path d="M14,-18 L42,-32" stroke="#c9a26a" stroke-width="4" stroke-linecap="round"/>' : ''}`;
  D.bete = (p) => D.perso({ ...p, bete: p.c || '#7a4a2a', habit: p.habit || '#3d2f6b', cape: '#6b1f2a', coiffure: 'chauve' });

  // ------------------------------------------------------------------ arbres et plantes
  D.arbre = (p) => {
    const k = p.k || 'rond';
    const f = p.c || '#4f9a45';
    if (k === 'sapin')
      return `<rect x="-6" y="-24" width="12" height="24" fill="#6b4226"/><path d="M0,-130 L-38,-60 L-22,-60 L-46,-22 L46,-22 L22,-60 L38,-60Z" fill="${p.c || '#2f6b45'}" ${ST(p.c || '#2f6b45')}/>`;
    if (k === 'cau') {
      const vigne = p.vigne ? D.vigne({}) : '';
      return `<path d="M-5,0 Q-2,-90 0,-190 L6,-190 Q4,-90 7,0Z" fill="#b5a07a" stroke="#857352" stroke-width="2"/>
        ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M3,-190 Q${-70 + i * 23},${-236 + Math.abs(3 - i) * 10} ${-74 + i * 25},${-180 + Math.abs(3 - i) * 6}" stroke="#4f9a45" stroke-width="5" fill="none"/>`).join('')}
        <g class="fruits">${[-8, 0, 8, -4, 4].map((x, i) => `<circle cx="${x}" cy="${-176 + (i > 2 ? 8 : 0)}" r="4.5" fill="#e3b53a"/>`).join('')}</g>${vigne}`;
    }
    if (k === 'da') {
      const f2 = p.c || '#3f7d3a';
      return `<path d="M-18,0 Q-12,-60 -10,-110 L10,-110 Q12,-60 18,0Z" fill="#7a4e2c" ${ST('#7a4e2c')}/>${[-50, -30, 30, 50, -66, 66].map((x, i) => `<path d="M${x},-120 Q${x + (i % 2 ? 4 : -4)},-60 ${x},${-10 - (i % 3) * 14}" stroke="#8a5e3a" stroke-width="2.5" fill="none"/>`).join('')}<g class="feuillage"><ellipse cx="0" cy="-140" rx="96" ry="52" fill="${f2}" ${ST(f2)}/><ellipse cx="-50" cy="-126" rx="44" ry="30" fill="${dk(f2, 0.08)}"/><ellipse cx="50" cy="-128" rx="46" ry="30" fill="${dk(f2, 0.08)}"/><ellipse cx="-10" cy="-168" rx="50" ry="26" fill="${dk(f2, -0.12)}"/></g>`;
    }
    if (k === 'palmier')
      return `<path d="M-5,0 Q8,-60 0,-130 L8,-130 Q16,-60 7,0Z" fill="#a77b4a"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M4,-130 Q${-60 + i * 30},${-168 + Math.abs(2 - i) * 12} ${-64 + i * 32},${-112 + Math.abs(2 - i) * 8}" stroke="#3f9a52" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}`;
    if (k === 'bambou')
      return [-24, -10, 4, 18, 30].map((x, i) => `<path d="M${x},0 L${x + (i - 2) * 6},${-150 - i * 8}" stroke="#7bb24a" stroke-width="7"/><path d="M${x + (i - 2) * 6},${-150 - i * 8} q${i % 2 ? 22 : -22},4 ${i % 2 ? 30 : -30},18" stroke="#5f9a3a" stroke-width="4" fill="none"/>`).join('') +
        [-40, -80, -120].map((y) => `<path d="M-30,${y} L40,${y - 4}" stroke="#4d7e2f" stroke-width="1.5" opacity=".6"/>`).join('');
    if (k === 'rosier')
      return `<ellipse cx="0" cy="-26" rx="40" ry="28" fill="#3e7d3c" ${ST('#3e7d3c')}/>${[[-20, -34], [8, -44], [22, -22], [-6, -18], [-28, -16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${p.fleur || '#d8344f'}"/><circle cx="${x}" cy="${y}" r="3" fill="${dk(p.fleur || '#d8344f')}"/>`).join('')}`;
    // arbre rond (générique), khế (carambolier), thị (plaqueminier), pommier
    const fruitC = { khe: '#f2c230', thi: '#f2a531', pommier: '#d6283a', vusua: '#8e5aa8' }[k];
    const n = k === 'thi' ? 0 : fruitC ? 11 : 0;
    let fruits = '';
    for (let i = 0; i < n; i++) {
      const a = i * 2.4, r = 30 + (i % 3) * 18;
      const x = Math.cos(a) * r, y = -128 + Math.sin(a) * r * 0.55;
      fruits += k === 'khe' ? `<path d="M${x},${y - 7} l2,5 6,0 -5,3 2,6 -5,-4 -5,4 2,-6 -5,-3 6,0z" fill="${fruitC}" stroke="#b08a14" stroke-width="1"/>` : `<circle cx="${x}" cy="${y}" r="5" fill="${fruitC}"/>`;
    }
    if (k === 'thi') fruits = `<g class="qua-thi"><circle cx="34" cy="-92" r="11" fill="#f5a623" stroke="#c27a10" stroke-width="2"/><path d="M30,-104 l4,4 4,-4 -4,-2z" fill="#3f7d3a"/></g>`;
    return `<path d="M-12,0 Q-8,-50 -6,-90 L6,-90 Q8,-50 12,0Z" fill="#7a4e2c" stroke="#53331b" stroke-width="2"/>
      <path d="M-4,-80 L-30,-104 M4,-84 L28,-108" stroke="#7a4e2c" stroke-width="6" stroke-linecap="round"/>
      <g class="feuillage"><ellipse cx="0" cy="-128" rx="${p.l || 72}" ry="48" fill="${f}" ${ST(f)}/>
      <ellipse cx="-36" cy="-112" rx="36" ry="28" fill="${dk(f, 0.08)}"/><ellipse cx="34" cy="-114" rx="38" ry="28" fill="${dk(f, 0.08)}"/>
      <ellipse cx="-10" cy="-150" rx="34" ry="22" fill="${dk(f, -0.15)}"/></g><g class="fruits">${fruits}</g>`;
  };
  // Liane de bétel (trầu) qui s'enroule autour d'un tronc, du sol jusqu'à la hauteur h.
  D.vigne = (p) => {
    const h = p.h || 160, k = h / 160;
    const tige = `M0,0 Q-14,${-20 * k} 2,${-40 * k} Q16,${-60 * k} -2,${-80 * k} Q-16,${-100 * k} 2,${-120 * k} Q14,${-140 * k} 0,${-h}`;
    const feuilles = [-30, -70, -110, -150].map((y, i) => `<path d="M${i % 2 ? 6 : -6},${y * k} q${i % 2 ? 14 : -14},-6 ${i % 2 ? 18 : -18},6 q${i % 2 ? -8 : 8},8 ${i % 2 ? -18 : 18},-6z" fill="#5fb34f"/>`).join('');
    return `<g class="vigne"><path d="${tige}" stroke="#3f8c3a" stroke-width="5" fill="none"/>${feuilles}</g>`;
  };
  D.rosier = (p) => D.arbre({ ...p, k: 'rosier' });
  D.buisson = (p) => `<ellipse cx="0" cy="-14" rx="${p.l || 34}" ry="18" fill="${p.c || '#4b8f3f'}" ${ST(p.c || '#4b8f3f')}/><ellipse cx="-12" cy="-22" rx="16" ry="12" fill="${dk(p.c || '#4b8f3f', -0.12)}"/>`;
  D.fleurs = (p) => [-30, -12, 8, 26].map((x, i) => `<path d="M${x},0 l0,-14" stroke="#3f7d3a" stroke-width="2"/><circle cx="${x}" cy="-16" r="5" fill="${['#ff8fb1', '#ffe26b', '#ffffff', '#b28bff'][(i + (p.v || 0)) % 4]}"/>`).join('');
  D.herbe = () => [-40, -20, 0, 20, 40].map((x) => `<path d="M${x},0 q-4,-14 -8,-18 M${x},0 q2,-16 2,-22 M${x},0 q6,-12 10,-16" stroke="#3f7d3a" stroke-width="2.5" fill="none"/>`).join('');
  D.algue = (p) => `<path d="M0,0 Q-14,-30 0,-60 Q14,-90 0,-${p.h || 120}" stroke="${p.c || '#2f9a6a'}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  D.lua = () => [-50, -25, 0, 25, 50].map((x) => `<path d="M${x},0 l0,-26 M${x - 6},-20 l6,-10 6,10" stroke="#7bb24a" stroke-width="2.5" fill="none"/><path d="M${x - 4},-28 q4,-8 8,0" fill="#e6c34a"/>`).join('');

  // ------------------------------------------------------------------ bâtiments
  D.chaumiere = (p) => {
    const m = p.mur || '#d9b48a', t = p.toit || '#c79a3e';
    return `<rect x="-58" y="-62" width="116" height="62" fill="${m}" ${ST(m)}/>
      <rect x="-14" y="-40" width="26" height="40" rx="2" fill="#6b4226"/><rect x="24" y="-46" width="20" height="18" fill="#3a2a22" stroke="#6b4226" stroke-width="3"/>
      ${p.lumiere ? '<rect x="26" y="-44" width="16" height="14" fill="#ffd56b"/>' : ''}
      <path d="M-76,-58 L0,-118 L76,-58 Q0,-50 -76,-58Z" fill="${t}" ${ST(t)}/>
      <path d="M-50,-74 L-30,-62 M-20,-96 L0,-82 M14,-90 L36,-74 M44,-70 L60,-62" stroke="${dk(t)}" stroke-width="2"/>`;
  };
  D.cabane = (p) => `<rect x="-54" y="-58" width="108" height="58" fill="#a8743f" ${ST('#a8743f')}/>${[-46, -34, -22, -10].map((y) => `<path d="M-54,${y} L54,${y}" stroke="#7a522a" stroke-width="2"/>`).join('')}
      <path d="M-14,0 L-14,-28 Q0,-42 14,-28 L14,0Z" fill="#5b3a1e"/>${[-40, 28].map((x) => `<rect x="${x}" y="-46" width="14" height="14" fill="${p.lumiere ? '#ffd56b' : '#3a2a22'}" stroke="#5b3a1e" stroke-width="2"/>`).join('')}
      <path d="M-70,-54 L0,-108 L70,-54Z" fill="#7c4d8a" ${ST('#7c4d8a')}/><rect x="30" y="-104" width="14" height="30" fill="#8b8b8b"/>`;
  D.maisonviet = (p) => {
    const m = p.mur || '#e9cf98', t = p.toit || '#a8432a';
    return `<rect x="-90" y="-66" width="180" height="66" fill="${m}" ${ST(m)}/>
      ${[-70, -26, 18, 62].map((x) => `<rect x="${x}" y="-66" width="8" height="66" fill="#7a3b22"/>`).join('')}
      <rect x="-14" y="-48" width="28" height="48" fill="#6b3a1f"/>
      <path d="M-120,-60 Q-110,-66 -100,-66 L-70,-110 L70,-110 L100,-66 Q110,-66 120,-60 Q110,-74 100,-70 Q0,-62 -100,-70 Q-110,-74 -120,-60Z" fill="${t}" ${ST(t)}/>
      <path d="M-80,-110 L80,-110 L76,-116 L-76,-116Z" fill="${dk(t)}"/>${[-60, -40, -20, 0, 20, 40, 60].map((x) => `<path d="M${x},-110 L${x * 1.3},-70" stroke="${dk(t)}" stroke-width="1.5"/>`).join('')}`;
  };
  D.dinh = (p) => {
    const t = p.toit || '#c9a227', m = p.mur || '#b8322a';
    const toit = (y, w) => `<path d="M${-w - 20},${y + 4} Q${-w - 10},${y} ${-w},${y} L${-w + 26},${y - 36} L${w - 26},${y - 36} L${w},${y} Q${w + 10},${y} ${w + 20},${y + 4} Q${w + 6},${y - 8} ${w - 6},${y - 4} L${-w + 6},${y - 4} Q${-w - 6},${y - 8} ${-w - 20},${y + 4}Z" fill="${t}" ${ST(t)}/>`;
    return `<rect x="-100" y="-70" width="200" height="70" fill="#f1e2c0" ${ST('#f1e2c0')}/>
      ${[-90, -54, -18, 18, 54, 82].map((x) => `<rect x="${x}" y="-70" width="10" height="70" fill="${m}"/>`).join('')}
      <rect x="-20" y="-50" width="40" height="50" fill="#7a2a1a"/>
      ${toit(-66, 112)}<rect x="-66" y="-112" width="132" height="12" fill="${m}"/>${toit(-100, 78)}
      <circle cx="0" cy="-140" r="7" fill="#e34a2a"/><path d="M-12,-138 Q0,-150 12,-138" stroke="#2f7a46" stroke-width="3" fill="none"/>`;
  };
  D.chateau = (p) => {
    const m = p.mur || '#e8e2f2', t = p.toit || '#5b6fd6';
    const tour = (x, h) => `<rect x="${x - 18}" y="${-h}" width="36" height="${h}" fill="${m}" ${ST(m)}/><path d="M${x - 24},${-h} L${x},${-h - 50} L${x + 24},${-h}Z" fill="${t}" ${ST(t)}/><path d="M${x},${-h - 50} l0,-16 l12,5 -12,5" stroke="#555" fill="#e14b4b"/><rect x="${x - 6}" y="${-h + 20}" width="12" height="18" rx="6" fill="${p.lumiere ? '#ffd56b' : '#5a4f7a'}"/>`;
    return `${tour(-80, 130)}${tour(80, 130)}${tour(0, 170)}
      <rect x="-64" y="-100" width="128" height="100" fill="${m}" ${ST(m)}/>
      ${[-60, -40, -20, 0, 20, 40].map((x) => `<rect x="${x}" y="-110" width="12" height="12" fill="${m}" ${ST(m)}/>`).join('')}
      <path d="M-22,0 L-22,-40 Q0,-64 22,-40 L22,0Z" fill="#6b4a8a"/>
      ${[-44, 44].map((x) => `<rect x="${x - 8}" y="-80" width="16" height="22" rx="8" fill="${p.lumiere ? '#ffd56b' : '#5a4f7a'}"/>`).join('')}`;
  };
  D.palais = (p) => {
    const m = p.mur || '#f6efe2', t = p.toit || '#3fb5a6';
    const dome = (x, y, r) => `<path d="M${x - r},${y} Q${x - r},${y - r * 1.4} ${x},${y - r * 1.9} Q${x + r},${y - r * 1.4} ${x + r},${y}Z" fill="${t}" ${ST(t)}/><path d="M${x},${y - r * 1.9} l0,-12" stroke="#d9a520" stroke-width="3"/><circle cx="${x}" cy="${y - r * 1.9 - 14}" r="3" fill="#d9a520"/>`;
    return `<rect x="-120" y="-150" width="18" height="150" fill="${m}" ${ST(m)}/>${dome(-111, -150, 14)}
      <rect x="102" y="-150" width="18" height="150" fill="${m}" ${ST(m)}/>${dome(111, -150, 14)}
      <rect x="-96" y="-86" width="192" height="86" fill="${m}" ${ST(m)}/>${dome(0, -86, 54)}${dome(-66, -86, 22)}${dome(66, -86, 22)}
      <path d="M-22,0 L-22,-40 Q0,-70 22,-40 L22,0Z" fill="#2f6f8a"/>${[-70, -46, 46, 70].map((x) => `<path d="M${x - 7},-30 L${x - 7},-48 Q${x},-60 ${x + 7},-48 L${x + 7},-30Z" fill="#2f6f8a"/>`).join('')}`;
  };

  // ------------------------------------------------------------------ objets
  D.citrouille = () => `<ellipse cx="0" cy="-26" rx="40" ry="26" fill="#f08a24" stroke="#b25a10" stroke-width="2"/><ellipse cx="0" cy="-26" rx="22" ry="26" fill="none" stroke="#b25a10" stroke-width="2"/><ellipse cx="0" cy="-26" rx="6" ry="26" fill="none" stroke="#b25a10" stroke-width="2"/><path d="M0,-52 q2,-12 10,-14" stroke="#3f7d3a" stroke-width="5" fill="none"/>`;
  D.carrosse = () => `<circle cx="-46" cy="-22" r="22" fill="none" stroke="#c99a2e" stroke-width="5"/><circle cx="46" cy="-22" r="22" fill="none" stroke="#c99a2e" stroke-width="5"/>
      <path d="M-46,-22 l0,-22 M-46,-22 l22,0 M46,-22 l0,-22 M46,-22 l-22,0" stroke="#c99a2e" stroke-width="3"/>
      <ellipse cx="0" cy="-90" rx="62" ry="52" fill="#fff4d6" stroke="#d9a520" stroke-width="4"/>
      <path d="M-30,-90 Q0,-130 30,-90 L30,-60 L-30,-60Z" fill="#a9dcff" stroke="#d9a520" stroke-width="3"/>
      <path d="M0,-142 l0,-14 M-8,-152 l16,0" stroke="#d9a520" stroke-width="4"/><path d="M-62,-48 Q0,-30 62,-48" stroke="#d9a520" stroke-width="5" fill="none"/>`;
  D.horloge = (p) => `<rect x="-34" y="-150" width="68" height="150" fill="#7a5a8a" stroke="#4d3760" stroke-width="2"/>
      <path d="M-44,-150 L0,-196 L44,-150Z" fill="#4d3760"/><circle cx="0" cy="-116" r="28" fill="#fff8e6" stroke="#d9a520" stroke-width="4"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<circle cx="${Math.sin(i * 0.5236) * 22}" cy="${-116 - Math.cos(i * 0.5236) * 22}" r="1.6" fill="#4d3760"/>`).join('')}
      <g class="aiguille"><path d="M0,-116 L0,-136" stroke="#222" stroke-width="3" stroke-linecap="round"/></g><path d="M0,-116 L${p.heure === 'minuit' ? 0 : 12},${p.heure === 'minuit' ? -132 : -112}" stroke="#222" stroke-width="4" stroke-linecap="round"/>
      <g class="cloche"><path d="M-10,-196 Q0,-216 10,-196Z" fill="#d9a520"/></g>`;
  D.escalier = (p) => {
    const c = p.c || '#efe6f7';
    return [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${-120 + i * 24}" y="${-14 - i * 14}" width="${240 - i * 48}" height="14" fill="${dk(c, i * 0.03)}" ${ST(c)}/>`).join('');
  };
  D.pantoufle = (p) => `<path d="M-22,0 Q-24,-12 -14,-14 L4,-12 Q14,-24 20,-26 L24,-20 Q18,-10 22,0Z" fill="${p.c || '#d5f1ff'}" opacity=".9" stroke="${p.c2 || '#7fc4e6'}" stroke-width="2"/><path d="M-14,-10 L8,-10" stroke="#ffffff" stroke-width="2" opacity=".9"/><path d="M14,-22 l2,-6 M18,-24 l5,-3" stroke="#fff" stroke-width="1.5"/>`;
  D.pomme = (p) => `<circle cx="0" cy="-${(p.r || 12)}" r="${p.r || 12}" fill="${p.c || '#d6283a'}" stroke="${dk(p.c || '#d6283a', 0.35)}" stroke-width="2"/><path d="M0,-${(p.r || 12) * 2} l2,-8" stroke="#5b3b1a" stroke-width="3"/><path d="M2,-${(p.r || 12) * 2 + 4} q8,-6 12,0 q-6,4 -12,0z" fill="#3f8c3a"/><circle cx="-4" cy="-${(p.r || 12) * 1.4}" r="3" fill="#fff" opacity=".55"/>`;
  D.miroir = () => `<ellipse cx="0" cy="-80" rx="44" ry="62" fill="#d9a520" stroke="#9c7412" stroke-width="3"/><ellipse cx="0" cy="-80" rx="34" ry="52" fill="url(#verre)"/>
      <g class="visage" opacity=".0"><circle cx="-10" cy="-88" r="3" fill="#fff"/><circle cx="10" cy="-88" r="3" fill="#fff"/><path d="M-10,-66 q10,6 20,0" stroke="#fff" stroke-width="2" fill="none"/></g>
      <path d="M-18,-112 Q-8,-120 4,-116" stroke="#fff" stroke-width="3" opacity=".7" fill="none"/><path d="M-6,-18 L6,-18 L10,0 L-10,0Z" fill="#9c7412"/>`;
  D.cloche = () => `<path d="M-30,0 L-30,-60 Q-30,-96 0,-96 Q30,-96 30,-60 L30,0Z" fill="#dff3ff" opacity=".45" stroke="#bfe6ff" stroke-width="2"/><path d="M-36,0 L36,0" stroke="#9c7412" stroke-width="6"/><path d="M0,-4 L0,-40" stroke="#3f7d3a" stroke-width="3"/><circle cx="0" cy="-46" r="9" fill="#d8344f"/><circle cx="0" cy="-46" r="4" fill="#9e1f36"/><path d="M-6,-8 q-6,-4 -4,-10 M6,-14 q6,-2 10,2" stroke="#d8344f" stroke-width="3" fill="none"/>`;
  D.lampe = () => `<path d="M-30,-6 Q-10,-30 20,-14 L44,-30 L40,-18 Q34,-6 24,-6Z" fill="#e8b93b" stroke="#a37819" stroke-width="2"/><path d="M-30,-10 Q-46,-14 -42,-24" stroke="#a37819" stroke-width="4" fill="none"/><ellipse cx="-4" cy="-24" rx="10" ry="5" fill="#f4d266"/><path d="M-14,0 L10,0 L6,-6 L-10,-6Z" fill="#a37819"/>`;
  D.tapis = (p) => `<path d="M-70,0 Q-30,-14 0,-4 Q30,6 70,-6 L66,-24 Q30,-12 0,-22 Q-30,-32 -74,-18Z" fill="${p.c || '#8e2b5a'}" stroke="#e8b93b" stroke-width="3"/><path d="M-40,-14 Q0,-8 40,-12" stroke="#e8b93b" stroke-width="2" stroke-dasharray="4 4" fill="none"/>`;
  D.or = (p) => {
    let s = '';
    const n = p.n || 9;
    for (let i = 0; i < n; i++) {
      const x = ((i * 37) % 70) - 35, y = -Math.floor(i / 4) * 10 - ((i * 13) % 6);
      s += i % 3 ? `<ellipse cx="${x}" cy="${y}" rx="9" ry="5" fill="#f4c542" stroke="#b8891b" stroke-width="1.5"/>` : `<path d="M${x - 9},${y} L${x - 5},${y - 10} L${x + 6},${y - 10} L${x + 10},${y}Z" fill="#f2b632" stroke="#b8891b" stroke-width="1.5"/>`;
    }
    return s + `<g class="eclat"><path d="M18,-34 l2,-8 2,8 8,2 -8,2 -2,8 -2,-8 -8,-2z" fill="#fff6c4"/><path d="M-24,-26 l1.5,-6 1.5,6 6,1.5 -6,1.5 -1.5,6 -1.5,-6 -6,-1.5z" fill="#fff6c4"/></g>`;
  };
  D.coffre = () => `<rect x="-30" y="-34" width="60" height="34" fill="#8a5a2b" stroke="#5b3a1e" stroke-width="2"/><path d="M-30,-34 Q0,-56 30,-34Z" fill="#a06a35" stroke="#5b3a1e" stroke-width="2"/><rect x="-5" y="-30" width="10" height="12" fill="#e8b93b"/><g transform="translate(0,-40) scale(.72)">${D.or({ n: 5 })}</g>`;
  D.sac = (p) => {
    const w = p.l || 22;
    return `<path d="M${-w},0 Q${-w - 6},${-w * 1.4} ${-w / 3},${-w * 1.7} L${w / 3},${-w * 1.7} Q${w + 6},${-w * 1.4} ${w},0Z" fill="${p.c || '#c9a26a'}" stroke="#8a6a3a" stroke-width="2"/><path d="M${-w / 3},${-w * 1.7} l-4,-8 M${w / 3},${-w * 1.7} l4,-8" stroke="#8a6a3a" stroke-width="3"/>`;
  };
  D.rocher = (p) => `<path d="M-${p.l || 40},0 Q-${(p.l || 40) + 6},-30 -10,-${p.h || 44} Q20,-${(p.h || 44) + 8} ${p.l || 40},-14 L${(p.l || 40) + 4},0Z" fill="${p.c || '#8d8f96'}" ${ST(p.c || '#8d8f96')}/><path d="M-12,-30 q10,-6 18,0" stroke="#b5b8bf" stroke-width="3" fill="none"/>`;
  D.panier = () => `<path d="M-22,-24 L22,-24 L16,0 L-16,0Z" fill="#c99a4a" stroke="#8a6427" stroke-width="2"/><path d="M-20,-16 L20,-16 M-18,-8 L18,-8" stroke="#8a6427" stroke-width="1.5"/><path d="M-14,-24 Q0,-46 14,-24" stroke="#8a6427" stroke-width="3" fill="none"/>`;
  D.thuyen = (p) => `<path d="M-70,-10 Q0,10 70,-10 L60,-24 L-60,-24Z" fill="${p.c || '#8a5a2b'}" stroke="#5b3a1e" stroke-width="2"/>${p.voile ? '<path d="M0,-24 L0,-110 L50,-34Z" fill="#f3e6c8" stroke="#b5a07a" stroke-width="2"/>' : ''}`;
  D.ile = (p) => `<path d="M-120,0 Q-90,-40 -30,-46 Q40,-54 90,-30 Q120,-16 130,0Z" fill="${p.c || '#d8c27a'}" stroke="#a89150" stroke-width="2"/>`;
  D.bulle = (p, L) => {
    const t = esc((p.txt && (p.txt[L] || p.txt.fr)) || '');
    const w = Math.max(70, Math.min(220, t.length * 7.2));
    return `<path d="M${-w / 2},-60 Q${-w / 2},-80 ${-w / 2 + 14},-80 L${w / 2 - 14},-80 Q${w / 2},-80 ${w / 2},-60 L${w / 2},-36 Q${w / 2},-20 ${w / 2 - 14},-20 L10,-20 L-6,0 L-4,-20 L${-w / 2 + 14},-20 Q${-w / 2},-20 ${-w / 2},-36Z" fill="#fffdf4" stroke="#3a2a22" stroke-width="2"/>
      <text x="0" y="-45" text-anchor="middle" font-size="13" font-family="inherit" fill="#3a2a22">${t}</text>`;
  };
  D.pasteque = (p) => p.ouverte
    ? `<path d="M-22,0 A22,22 0 0 1 22,0Z" fill="#3f8c3a"/><path d="M-18,-1 A18,18 0 0 1 18,-1Z" fill="#f04a46"/>${[-9, 0, 9, -4, 4].map((x, i) => `<ellipse cx="${x}" cy="${-5 - (i > 2 ? 6 : 0)}" rx="1.3" ry="2" fill="#2a1d18"/>`).join('')}`
    : `<ellipse cx="0" cy="-13" rx="21" ry="13" fill="#3f8c3a" ${ST('#3f8c3a')}/>${[-12, -4, 4, 12].map((x) => `<path d="M${x},-25 Q${x * 1.25},-13 ${x},-1" stroke="#2a6b2a" stroke-width="2.5" fill="none"/>`).join('')}${p.nom ? '<path d="M-8,-14 l4,-4 4,4 4,-4" stroke="#bfe3a0" stroke-width="1.6" fill="none"/>' : ''}`;
  D.banh = (p) => p.k === 'giay'
    ? `<ellipse cx="0" cy="-1" rx="25" ry="5" fill="#8fcf6a"/><path d="M-20,-2 Q-20,-24 0,-24 Q20,-24 20,-2Z" fill="#f7f3ea" ${ST('#f7f3ea')}/>`
    : `<path d="M-22,-30 L-10,-37 L32,-37 L22,-30Z" fill="#5fae4a"/><path d="M22,0 L32,-7 L32,-37 L22,-30Z" fill="#2f6b2a"/><rect x="-22" y="-30" width="44" height="30" rx="2" fill="#3f8c3a" ${ST('#3f8c3a')}/><path d="M-8,-30 L-8,0 M8,-30 L8,0 M-22,-15 L22,-15 M-8,-30 L4,-37 M8,-30 L20,-37" stroke="#e8d9a8" stroke-width="2.5"/>`;
  D.tour = (p) => {
    const m = p.mur || '#c9b8a0', t = p.toit || '#8e3b5a';
    return `<rect x="-30" y="-230" width="60" height="230" fill="${m}" ${ST(m)}/>
      ${[-200, -160, -120, -80, -40].map((y, i) => `<path d="M-30,${y} L30,${y} M${i % 2 ? -8 : 8},${y} L${i % 2 ? -8 : 8},${y + 40}" stroke="${dk(m, 0.15)}" stroke-width="2"/>`).join('')}
      <rect x="-40" y="-252" width="80" height="24" fill="${dk(m, 0.05)}" ${ST(m)}/>
      <path d="M-48,-252 L0,-312 L48,-252Z" fill="${t}" ${ST(t)}/>
      <rect x="-12" y="-238" width="24" height="28" rx="12" fill="${p.lumiere ? '#ffd56b' : '#3a2a22'}"/>`;
  };
  // Longue tresse dorée qui descend depuis la fenêtre (y = haut de la tresse).
  D.tresse = (p) => `<path d="M0,0 Q16,${(p.h || 200) * 0.3} -4,${(p.h || 200) * 0.6} Q-16,${(p.h || 200) * 0.8} 4,${p.h || 200}" stroke="#e6b83a" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M0,0 Q16,${(p.h || 200) * 0.3} -4,${(p.h || 200) * 0.6} Q-16,${(p.h || 200) * 0.8} 4,${p.h || 200}" stroke="#f8e08a" stroke-width="3" stroke-dasharray="6 8" fill="none"/>`;
  D.maisonbonbon = () => `<rect x="-62" y="-70" width="124" height="70" fill="#b5713a" ${ST('#b5713a')}/>
      <path d="M-80,-64 L0,-132 L80,-64Z" fill="#7a3f1e" ${ST('#7a3f1e')}/>
      <path d="M-80,-64 Q-70,-54 -60,-64 Q-50,-54 -40,-64 Q-30,-54 -20,-64 Q-10,-54 0,-64 Q10,-54 20,-64 Q30,-54 40,-64 Q50,-54 60,-64 Q70,-54 80,-64 L80,-68 L-80,-68Z" fill="#f6f0e6"/>
      <path d="M-60,-82 L60,-82 M-40,-100 L40,-100" stroke="#f6f0e6" stroke-width="4" stroke-dasharray="8 6"/>
      ${[[-40, -90, '#e8423f'], [0, -114, '#4fb3e8'], [30, -92, '#f2c230'], [-14, -76, '#6fcf6a'], [52, -74, '#ff8fb1'], [-58, -72, '#b28bff']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`).join('')}
      <path d="M-16,0 L-16,-34 Q0,-48 16,-34 L16,0Z" fill="#6b3418"/>
      ${[-46, 30].map((x) => `<rect x="${x}" y="-54" width="16" height="16" fill="#ffe7a8" stroke="#f6f0e6" stroke-width="3"/>`).join('')}
      ${[-84, -72, 72, 84].map((x) => `<path d="M${x},0 L${x},-30 q0,-8 6,-8" stroke="#f6f0e6" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x},-6 l0,-4 M${x},-18 l0,-4" stroke="#e8423f" stroke-width="5"/>`).join('')}`;
  D.cailloux = (p) => [...Array(p.n || 5)].map((_, i) => `<ellipse cx="${i * 22 - (p.n || 5) * 11}" cy="${-3 - (i % 2) * 4}" rx="6" ry="4" fill="${p.c || '#f4f4f0'}" ${ST(p.c || '#d8d8d0')}/>`).join('');
  D.oeufs = () => { let s = ''; for (let i = 0; i < 14; i++) { const x = ((i * 29) % 84) - 42, y = -Math.floor(i / 5) * 11 - ((i * 7) % 4); s += `<ellipse cx="${x}" cy="${y - 8}" rx="6.5" ry="8.5" fill="${i % 3 ? '#fbf3e0' : '#f3e3c2'}" ${ST('#f3e3c2')}/>`; } return s; };
  D.lune = (p) => `<circle cx="0" cy="0" r="${p.r || 60}" fill="#fff4c2"/><circle cx="${-(p.r || 60) * 0.3}" cy="${-(p.r || 60) * 0.2}" r="${(p.r || 60) * 0.16}" fill="#efe0a0"/><circle cx="${(p.r || 60) * 0.35}" cy="${(p.r || 60) * 0.3}" r="${(p.r || 60) * 0.12}" fill="#efe0a0"/><circle cx="0" cy="0" r="${(p.r || 60) * 1.35}" fill="#fff4c2" opacity=".2"/>`;
  D.filet = () => `<path d="M-40,-60 Q0,-70 40,-60 L30,0 Q0,8 -30,0Z" fill="none" stroke="#d9c79a" stroke-width="2"/>${[-30, -15, 0, 15, 30].map((x) => `<path d="M${x},-64 L${x * 0.75},2" stroke="#d9c79a" stroke-width="1.2"/>`).join('')}${[-48, -32, -16].map((y) => `<path d="M-38,${y} Q0,${y - 6} 38,${y}" stroke="#d9c79a" stroke-width="1.2" fill="none"/>`).join('')}`;
  D.marmite = () => `<path d="M-30,-40 L30,-40 Q34,0 0,0 Q-34,0 -30,-40Z" fill="#3a3a44" ${ST('#3a3a44')}/><path d="M-36,-42 L36,-42" stroke="#55555f" stroke-width="6" stroke-linecap="round"/><g class="flamme"><path d="M-14,-46 q-4,-10 2,-18 M0,-48 q-4,-12 2,-20 M14,-46 q-4,-10 2,-18" stroke="#ffffff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/></g>`;
  D.cage = () => `<rect x="-34" y="-80" width="68" height="80" rx="6" fill="none" stroke="#6b4226" stroke-width="4"/>${[-22, -8, 8, 22].map((x) => `<path d="M${x},-80 L${x},0" stroke="#6b4226" stroke-width="3"/>`).join('')}`;
  D.lit = (p) => {
    const n = p.n || 1, c = p.c || '#b5523a';
    let m = '';
    for (let i = 0; i < n; i++) m += `<rect x="-62" y="${-36 - i * 9}" width="124" height="10" rx="5" fill="${['#ff8fb1', '#7fd3ff', '#ffe26b', '#9effa1', '#d6b0ff', '#f6f0e6'][i % 6]}" ${ST('#c9b8a0')}/>`;
    return `<rect x="-74" y="${-70 - n * 9}" width="12" height="${70 + n * 9}" rx="5" fill="${c}" ${ST(c)}/><rect x="-66" y="-28" width="132" height="16" rx="4" fill="${c}" ${ST(c)}/><path d="M-60,-12 L-60,0 M60,-12 L60,0" stroke="${dk(c, 0.3)}" stroke-width="6"/>
      ${p.pois ? '<circle cx="0" cy="-30" r="4" fill="#5fae4a"/>' : ''}${m}<ellipse cx="-44" cy="${-42 - (n - 1) * 9}" rx="14" ry="6" fill="#ffffff"/>`;
  };
  D.rouet = () => `<path d="M-30,0 L-20,-40 M30,0 L20,-40 M-34,0 L34,0" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-60" r="32" fill="none" stroke="#a06a35" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0,-60 L${(Math.cos(i * 1.047) * 30).toFixed(1)},${(-60 + Math.sin(i * 1.047) * 30).toFixed(1)}" stroke="#a06a35" stroke-width="2.5"/>`).join('')}<circle cx="0" cy="-60" r="5" fill="#8a5a2b"/><path d="M34,-40 L60,-70" stroke="#d9c79a" stroke-width="3"/><path d="M56,-66 l9,-9" stroke="#8a8f96" stroke-width="2.5"/>`;
  D.bol = (p) => `<path d="M-16,-12 Q-16,0 0,0 Q16,0 16,-12Z" fill="${p.c || '#5b8fd6'}" ${ST(p.c || '#5b8fd6')}/><ellipse cx="0" cy="-12" rx="16" ry="4" fill="#f2e6c8"/>${p.vide ? '' : '<path d="M-4,-18 q-3,-6 1,-10 M4,-18 q-3,-6 1,-10" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>'}`;
  D.chaise = (p) => {
    const c = p.c || '#a06a35';
    return p.casse
      ? `<path d="M-22,0 L-8,-8 M10,0 L22,-12 M-12,-14 L-28,-40" stroke="${dk(c, 0.2)}" stroke-width="4" stroke-linecap="round"/><rect x="-18" y="-18" width="36" height="7" rx="2" fill="${c}" transform="rotate(-14)" ${ST(c)}/>`
      : `<path d="M-14,0 L-14,-58 M14,0 L14,-58" stroke="${dk(c, 0.2)}" stroke-width="4" stroke-linecap="round"/><rect x="-18" y="-28" width="36" height="7" rx="2" fill="${c}" ${ST(c)}/><rect x="-16" y="-62" width="32" height="16" rx="5" fill="${c}" ${ST(c)}/>`;
  };
  D.haricot = (p) => {
    const h = p.h || 300;
    let d = 'M0,0';
    for (let i = 1; i <= 6; i++) d += ` Q${i % 2 ? 24 : -24},${-h * (i - 0.5) / 6} 0,${-h * i / 6}`;
    const f = [...Array(9)].map((_, i) => { const y = -h * (i + 0.6) / 10, s = i % 2 ? 1 : -1; return `<path d="M${s * 4},${y} q${s * 20},-12 ${s * 30},2 q${-s * 14},10 ${-s * 30},-2z" fill="#5fb34f"/>`; }).join('');
    return `<path d="${d}" stroke="#3f8c3a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#7bc96a" stroke-width="3" fill="none" opacity=".6"/>${f}`;
  };
  D.harpe = () => `<path d="M-14,0 L-14,-62 Q14,-70 22,-40 Q16,-14 -14,0Z" fill="none" stroke="#f4c542" stroke-width="5" stroke-linejoin="round"/>${[-6, 2, 10].map((x) => `<path d="M${x},${-4 - (x + 14) * 0.3} L${x},${-62 + (x + 14) * 0.6}" stroke="#fff3c4" stroke-width="1.4"/>`).join('')}`;
  D.dan = () => `<path d="M10,-30 L46,-70" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/><ellipse cx="0" cy="-20" rx="20" ry="20" fill="#c98a3a" ${ST('#c98a3a')}/><circle cx="0" cy="-20" r="5" fill="#5a3a22"/><path d="M-6,-10 L44,-70 M2,-6 L48,-66" stroke="#fff3c4" stroke-width="1"/>`;
  D.notes = (p) => [[0, 0], [26, -24], [-20, -40]].map(([x, y], i) => `<g class="sc" style="--i:${i}"><ellipse cx="${x}" cy="${y}" rx="6" ry="4.5" fill="${p.c || '#ffe26b'}" transform="rotate(-20 ${x} ${y})"/><path d="M${x + 5},${y - 1} L${x + 5},${y - 22}" stroke="${p.c || '#ffe26b'}" stroke-width="2.4"/></g>`).join('');
  D.trong = () => `<path d="M-24,-6 L-28,0 M24,-6 L28,0" stroke="#7a3b22" stroke-width="4"/><rect x="-30" y="-56" width="60" height="50" rx="8" fill="#c0392b" ${ST('#c0392b')}/><ellipse cx="0" cy="-56" rx="30" ry="8" fill="#e8d6a8"/>${[-18, -6, 6, 18].map((x) => `<circle cx="${x}" cy="-30" r="2" fill="#f4c542"/>`).join('')}`;
  // Tige de bambou à n nœuds (cây tre trăm đốt).
  D.tre = (p) => {
    const n = p.n || 10, h = p.l || 16;
    let s = `<rect x="-5" y="${-n * h}" width="10" height="${n * h}" rx="4" fill="#8fbf4a" ${ST('#8fbf4a')}/>`;
    for (let i = 1; i < n; i++) s += `<path d="M-6,${-i * h} L6,${-i * h}" stroke="#5f8a2a" stroke-width="2.5"/>`;
    return s + (p.feuilles === false ? '' : `<path d="M0,${-n * h} q14,-10 24,-4 M0,${-n * h + 6} q-14,-8 -22,0" stroke="#5f9a3a" stroke-width="3" fill="none"/>`);
  };
  D.coeur = (p) => `<path d="M0,0 C-20,-14 -18,-34 0,-26 C18,-34 20,-14 0,0Z" fill="${p.c || '#ff5c8a'}"/>`;
  D.etincelles = (p) => [[-30, -20], [24, -40], [0, -64], [-40, -60], [40, -10], [10, -10]].map(([x, y], i) => `<path class="sc" style="--i:${i}" d="M${x},${y - 8} l2,6 6,2 -6,2 -2,6 -2,-6 -6,-2 6,-2z" fill="${p.c || '#fff3a6'}"/>`).join('');
  D.nuage = (p) => `<g fill="${p.c || '#ffffff'}" opacity="${p.o || 0.95}"><ellipse cx="0" cy="-16" rx="40" ry="16"/><ellipse cx="-22" cy="-22" rx="20" ry="16"/><ellipse cx="14" cy="-30" rx="24" ry="20"/></g>`;
  D.pluie = (p) => {
    let s = '';
    for (let i = 0; i < 26; i++) s += `<path class="goutte" style="--i:${i % 9}" d="M${(i * 31) % 300 - 150},${-((i * 47) % 140)} l-6,16" stroke="${p.c || '#bfe3ff'}" stroke-width="2" stroke-linecap="round"/>`;
    return s;
  };
  D.eclair = () => `<path d="M0,-200 L-22,-110 L-4,-110 L-26,0 L26,-130 L6,-130 L24,-200Z" fill="#fff38a" stroke="#f2c230" stroke-width="2"/>`;
  D.eau = (p) => `<path d="M-${p.l || 400},0 L-${p.l || 400},-${p.h || 60} ${Array.from({ length: 16 }, (_, i) => `Q${-(p.l || 400) + i * (p.l || 400) / 8 + (p.l || 400) / 16},-${(p.h || 60) + 12} ${-(p.l || 400) + (i + 1) * (p.l || 400) / 8},-${p.h || 60}`).join(' ')} L${p.l || 400},0Z" fill="${p.c || '#3d8fd6'}" opacity="${p.o || 0.85}"/>`;
  D.vague = (p) => `<path d="M-60,0 Q-60,-70 0,-80 Q40,-84 50,-56 Q30,-66 20,-52 Q40,-40 60,0Z" fill="${p.c || '#3d8fd6'}" stroke="#235f99" stroke-width="2"/><path d="M0,-80 Q30,-82 40,-60" stroke="#e8f6ff" stroke-width="4" fill="none"/>`;
  D.montagne = (p) => `<path d="M-${p.l || 90},0 L-20,-${p.h || 150} Q0,-${(p.h || 150) + 12} 18,-${(p.h || 150) - 8} L${p.l || 90},0Z" fill="${p.c || '#5f8f5a'}" ${ST(p.c || '#5f8f5a')}/><path d="M-20,-${p.h || 150} Q-10,-${(p.h || 150) - 30} -30,-${(p.h || 150) - 60}" stroke="${dk(p.c || '#5f8f5a', -0.2)}" stroke-width="5" fill="none"/>`;
  D.digue = () => `<path d="M-160,0 Q-150,-40 -120,-44 L120,-44 Q150,-40 160,0Z" fill="#a67c4e" stroke="#74532f" stroke-width="2"/>${[-110, -70, -30, 10, 50, 90].map((x) => `<path d="M${x},-44 l0,-34 M${x + 12},-44 l2,-40" stroke="#7bb24a" stroke-width="4"/>`).join('')}`;
  D.chandelier = () => `<path d="M0,0 L0,-50 M-26,-38 Q0,-20 26,-38 M-26,-38 L-26,-50 M26,-38 L26,-50" stroke="#d9a520" stroke-width="4" fill="none"/>${[-26, 0, 26].map((x) => `<rect x="${x - 3}" y="-62" width="6" height="12" fill="#fff8e0"/><g class="flamme"><path d="M${x},-74 q-5,6 0,10 q5,-4 0,-10z" fill="#ffb52e"/></g>`).join('')}`;
  D.trone = (p) => `<rect x="-30" y="-110" width="60" height="110" rx="10" fill="${p.c || '#c0392b'}" stroke="#d9a520" stroke-width="4"/><rect x="-36" y="-50" width="72" height="16" fill="#d9a520"/>`;
  D.cheminee = () => `<rect x="-60" y="-110" width="120" height="110" fill="#b9a99a" stroke="#7d6e60" stroke-width="2"/><rect x="-40" y="-70" width="80" height="70" fill="#3a2a22"/><rect x="-70" y="-120" width="140" height="14" fill="#8a7a6c"/>
      <g class="flamme"><path d="M-20,0 Q-26,-30 -8,-44 Q-10,-24 0,-30 Q4,-50 16,-56 Q12,-30 24,-20 Q26,-8 20,0Z" fill="#ff8a1f"/><path d="M-10,0 Q-12,-16 0,-24 Q2,-12 10,-14 Q14,-6 10,0Z" fill="#ffd34a"/></g>`;
  D.fenetre = (p) => `<rect x="-40" y="-120" width="80" height="100" rx="40" fill="${p.c || '#1c2b52'}" stroke="#7d6e60" stroke-width="6"/><path d="M0,-120 L0,-20 M-40,-70 L40,-70" stroke="#7d6e60" stroke-width="4"/>${p.lune ? '<circle cx="14" cy="-92" r="10" fill="#fff4c2"/>' : ''}`;
  D.table = () => `<rect x="-60" y="-50" width="120" height="10" fill="#8a5a2b"/><path d="M-50,-40 L-50,0 M50,-40 L50,0" stroke="#6b4226" stroke-width="7"/>${[-36, -12, 12, 36].map((x) => `<ellipse cx="${x}" cy="-52" rx="8" ry="3" fill="#f5f0e6"/>`).join('')}`;
  D.feu = () => `<path d="M-24,0 L24,0" stroke="#6b4226" stroke-width="7" stroke-linecap="round"/><g class="flamme"><path d="M-16,0 Q-22,-26 -6,-38 Q-6,-20 2,-26 Q6,-44 16,-48 Q12,-24 20,-14 Q20,-4 16,0Z" fill="#ff8a1f"/><path d="M-8,0 Q-10,-14 0,-20 Q2,-10 8,-12 Q10,-4 8,0Z" fill="#ffd34a"/></g>`;
  D.plateau = () => `<ellipse cx="0" cy="-6" rx="46" ry="12" fill="#b8322a" stroke="#7a1f18" stroke-width="2"/>${[-24, -8, 8, 24].map((x, i) => `<path d="M${x},-14 q-8,-10 0,-18 q8,8 0,18z" fill="${i % 2 ? '#4f9a45' : '#3f8c3a'}"/>`).join('')}<circle cx="-16" cy="-12" r="5" fill="#d9b25a"/><circle cx="14" cy="-12" r="5" fill="#d9b25a"/><ellipse cx="0" cy="-10" rx="7" ry="4" fill="#f5f5f0"/>`;
  D.tache = (p) => `<ellipse cx="0" cy="-6" rx="${p.l || 30}" ry="8" fill="${p.c || '#c0182a'}" opacity=".85"/>`;
  D.lanterne = (p) => `<path d="M0,-60 L0,-40" stroke="#5b3a1e" stroke-width="2"/><ellipse cx="0" cy="-24" rx="16" ry="18" fill="${p.c || '#e8452c'}"/><path d="M-8,-40 L8,-40 M-8,-6 L8,-6" stroke="#e8b93b" stroke-width="4"/>`;
  D.metier = () => `<rect x="-40" y="-70" width="80" height="70" fill="none" stroke="#8a5a2b" stroke-width="5"/><path d="M-36,-60 L36,-60" stroke="#8a5a2b" stroke-width="3"/>${[-30, -20, -10, 0, 10, 20, 30].map((x) => `<path d="M${x},-60 L${x},-14" stroke="#f2e6c8" stroke-width="1.5"/>`).join('')}<rect x="-30" y="-40" width="60" height="16" fill="#d65a8a" opacity=".8"/>`;
  D.couronne = () => `<path d="M-20,0 L-20,-20 L-10,-10 L0,-26 L10,-10 L20,-20 L20,0Z" fill="#f4c542" stroke="#b8891b" stroke-width="2"/>`;

  // ------------------------------------------------------------------ décors (fond)
  const FONDS = {
    montagnes: (c) => `<path d="M0,340 L40,250 Q60,200 80,250 L110,180 Q130,140 150,190 L170,240 L210,160 Q230,120 250,170 L290,340Z" fill="${c || '#6f9a6a'}" opacity=".9"/>
      <path d="M520,340 L560,220 Q580,170 600,220 L630,170 Q650,130 670,180 L700,250 L730,190 Q750,150 770,200 L800,280 L800,340Z" fill="${c || '#6f9a6a'}" opacity=".9"/>
      <path d="M180,340 L230,260 Q250,230 270,262 L300,300 L340,250 Q356,226 372,256 L400,340Z" fill="${dk(c || '#6f9a6a', -0.2)}" opacity=".85"/>`,
    collines: (c) => `<path d="M0,340 Q120,230 260,300 Q380,220 520,296 Q660,230 800,300 L800,340Z" fill="${c || '#8cc27a'}"/><path d="M0,340 Q200,290 400,320 Q600,280 800,330 L800,340Z" fill="${dk(c || '#8cc27a', 0.1)}"/>`,
    foret: (c) => Array.from({ length: 14 }, (_, i) => `<path d="M${i * 60 - 10},336 L${i * 60 + 20},${236 - (i % 3) * 22} L${i * 60 + 50},336Z" fill="${dk(c || '#2f6b45', (i % 2) * 0.12)}"/>`).join(''),
    'ville-euro': (c) => `<g fill="${c || '#a99cc9'}" opacity=".75">${[[30, 90], [90, 130], [150, 80], [590, 120], [650, 90], [720, 150]].map(([x, h]) => `<rect x="${x}" y="${330 - h}" width="54" height="${h}"/><path d="M${x - 4},${330 - h} L${x + 27},${300 - h} L${x + 58},${330 - h}Z"/>`).join('')}</g>`,
    'ville-orient': (c) => `<g fill="${c || '#e4b98a'}" opacity=".8">${[[20, 80], [100, 110], [180, 70], [580, 100], [660, 70], [730, 120]].map(([x, h]) => `<rect x="${x}" y="${330 - h}" width="60" height="${h}"/><path d="M${x},${330 - h} Q${x + 30},${290 - h} ${x + 60},${330 - h}Z"/>`).join('')}</g>`,
    desert: (c) => `<path d="M0,340 Q150,280 320,320 Q500,270 800,316 L800,340Z" fill="${c || '#e6c07a'}"/>`,
    mer: (c) => `<rect x="0" y="282" width="800" height="58" fill="${c || '#4ea0d9'}"/><path d="M0,290 Q50,282 100,290 T200,290 T300,290 T400,290 T500,290 T600,290 T700,290 T800,290" stroke="#d6efff" stroke-width="3" fill="none" class="houle"/>`,
    rizieres: (c) => `<path d="M0,340 L0,300 Q200,286 400,300 Q600,286 800,300 L800,340Z" fill="${c || '#a7cf6a'}"/>${[306, 318, 330].map((y) => `<path d="M0,${y} Q200,${y - 10} 400,${y} Q600,${y - 10} 800,${y}" stroke="#7aa34a" stroke-width="2" fill="none"/>`).join('')}`,
    bambous: () => Array.from({ length: 22 }, (_, i) => `<path d="M${i * 38},336 L${i * 38 + ((i % 3) - 1) * 6},${200 - (i % 4) * 18}" stroke="${i % 2 ? '#6ea34a' : '#5b8f3c'}" stroke-width="5"/>`).join(''),
    interieur: (c) => `<rect x="40" y="40" width="720" height="300" rx="20" fill="${c || '#e9dcc7'}"/><path d="M40,300 L760,300" stroke="${dk(c || '#e9dcc7', 0.15)}" stroke-width="6"/>${[100, 700].map((x) => `<rect x="${x - 14}" y="40" width="28" height="260" fill="${dk(c || '#e9dcc7', 0.08)}"/>`).join('')}`,
    'salle-bal': (c) => `<rect x="30" y="30" width="740" height="310" rx="24" fill="${c || '#f0e4ff'}"/>${[90, 230, 570, 710].map((x) => `<rect x="${x - 16}" y="60" width="32" height="270" fill="#ffffff" stroke="#d6c4f0" stroke-width="2"/><rect x="${x - 22}" y="56" width="44" height="12" fill="#e0cdfa"/>`).join('')}<path d="M260,330 L260,120 Q400,40 540,120 L540,330" fill="#ffd9ec" opacity=".5"/>`,
    caverne: (c) => `<path d="M20,340 Q0,60 400,40 Q800,60 780,340Z" fill="${c || '#3b2f4a'}"/>${[[150, 150, '#6ef0ff'], [640, 130, '#ff7ad1'], [560, 220, '#ffe26b'], [230, 240, '#9effa1']].map(([x, y, g]) => `<path d="M${x},${y} l8,-16 8,16 -8,10z" fill="${g}" class="gemme"/>`).join('')}`,
    'fond-marin': (c) => `<rect x="20" y="20" width="760" height="320" rx="30" fill="${c || '#2f7fb8'}" opacity=".85"/>${[120, 300, 520, 680].map((x, i) => `<path d="M${x},20 L${x - 60},340 L${x - 20},340Z" fill="#ffffff" opacity=".07"/>`).join('')}${[[80, 300], [180, 320], [620, 310], [720, 290]].map(([x, y]) => `<path d="M${x},340 Q${x - 14},${y - 30} ${x},${y - 60} Q${x + 14},${y - 90} ${x},${y - 120}" stroke="#2f9a6a" stroke-width="8" fill="none" class="balance"/>`).join('')}${[100, 260, 450, 600, 730].map((x, i) => `<circle class="bulle-air" style="--i:${i}" cx="${x}" cy="320" r="${4 + (i % 3) * 2}" fill="none" stroke="#d6efff" stroke-width="2"/>`).join('')}`,
    nuages: () => `<g fill="#fff" opacity=".5"><ellipse cx="160" cy="230" rx="120" ry="30"/><ellipse cx="620" cy="250" rx="140" ry="34"/><ellipse cx="400" cy="300" rx="200" ry="40"/></g>`,
  };

  const SOLS = {
    herbe: ['#7cbf5e', '#5c9e44'],
    jardin: ['#8fcf6a', '#6aa84a'],
    sable: ['#e9cf8e', '#c9ab66'],
    pierre: ['#b7aea4', '#8d847a'],
    plancher: ['#b07a4a', '#8a5a33'],
    marbre: ['#f3ecfa', '#d6c9e6'],
    mer: ['#3d8fd6', '#2a6fb0'],
    fond: ['#e3c98f', '#bfa36a'],
    caverne: ['#5a4a3a', '#3e3228'],
    neige: ['#f4f8ff', '#cfdcec'],
    riviere: ['#7cbf5e', '#5c9e44'],
  };

  // Ambiance (couleurs autour du livre) selon le moment de la journée.
  const CIELS = {
    jour: { haut: '#bfe6ff', bas: '#eaf7ff', astre: 'soleil' },
    aube: { haut: '#ffd1b3', bas: '#fff1dc', astre: 'soleil-bas' },
    soir: { haut: '#f29b8a', bas: '#ffd6a0', astre: 'soleil-bas' },
    nuit: { haut: '#1d2550', bas: '#3b3f78', astre: 'lune' },
    orage: { haut: '#4b5466', bas: '#7e8799', astre: null },
    mer: { haut: '#1f5f8f', bas: '#3d8fd6', astre: null },
    caverne: { haut: '#241c30', bas: '#3b2f4a', astre: null },
    palais: { haut: '#e9d8ff', bas: '#fff3fb', astre: null },
  };

  function ciel(type) {
    const c = CIELS[type] || CIELS.jour;
    let s = '';
    if (c.astre === 'soleil') s += `<g class="astre"><circle cx="680" cy="170" r="30" fill="#ffd95a"/><circle cx="680" cy="170" r="44" fill="#ffd95a" opacity=".25"/></g>`;
    if (c.astre === 'soleil-bas') s += `<g class="astre"><circle cx="660" cy="230" r="36" fill="#ffb54a"/><circle cx="660" cy="230" r="52" fill="#ffb54a" opacity=".25"/></g>`;
    if (c.astre === 'lune') {
      s += `<g class="astre"><path d="M660,144 A26,26 0 1 0 685,177 A22,22 0 0 1 660,144Z" fill="#fff4c2"/></g>`;
      for (let i = 0; i < 26; i++) s += `<circle class="etoile" style="--i:${i % 7}" cx="${(i * 97) % 780 + 10}" cy="${(i * 53) % 170 + 120}" r="${1 + (i % 3) * 0.6}" fill="#fff"/>`;
    }
    if (type === 'jour' || type === 'aube' || type === 'soir')
      s += `<g class="nuages-ciel"><g transform="translate(150,190)">${D.nuage({})}</g><g transform="translate(430,160) scale(.8)">${D.nuage({})}</g></g>`;
    if (type === 'orage') s += `<g class="nuages-ciel"><g transform="translate(170,190) scale(1.6)">${D.nuage({ c: '#5d6678' })}</g><g transform="translate(560,180) scale(1.8)">${D.nuage({ c: '#555e70' })}</g></g>`;
    return s;
  }

  function sol(type) {
    const [a, b] = SOLS[type] || SOLS.herbe;
    // Le terrain découpé, posé sur le livre ouvert.
    let s = `<path d="M70,346 Q80,324 150,320 L650,320 Q720,324 730,346 L736,414 Q400,432 64,414Z" fill="${a}" stroke="${b}" stroke-width="3"/>
      <path d="M64,414 Q400,432 736,414 L736,426 Q400,444 64,426Z" fill="${b}"/>`;
    if (type === 'riviere') s += `<path d="M90,406 Q260,372 420,390 Q600,408 720,352 L730,366 Q600,424 420,406 Q260,390 96,420Z" fill="#5aaee6" opacity=".9"/>`;
    if (type === 'herbe' || type === 'jardin') s += [130, 260, 540, 660].map((x) => `<g transform="translate(${x},${340 + (x % 3) * 22}) scale(.5)">${D.herbe()}</g>`).join('');
    return s;
  }

  // Les personnages et les animaux reçoivent le grain de la pâte à modeler.
  const PATE_GRAIN = new Set(['canard', 'ours', 'crapaud', 'ong', 'serpent', 'poule', 'boeuf', 'sodua', 'loup', 'tigre', 'cochon', 'chat', 'tortue', 'rong', 'perso', 'bete', 'genie', 'oiseau', 'moineau', 'poisson', 'cheval', 'elephant', 'coq']);

  // Images d'argile rendues dans Blender (argile.js, produit par outils/blender) : chaque dessin est retrouvé par
  // l'empreinte de son SVG. Un dessin qui n'a pas encore d'image garde simplement sa version vectorielle.
  function cle(s) {
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (b >>> 0).toString(36) + (a >>> 0).toString(36);
  }
  function modele(svg) {
    const M = window.ARGILE, id = M && svg ? cle(svg) : '', m = id && M[id];
    if (!m) return null;
    return m.map((c, i) => {
      if (typeof c === 'string') return c;
      const [x, y, w, h, cl, st] = c;
      const im = `<image href="argile/${id}-${i}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      return cl ? `<g class="${cl}"${st ? ` style="${st}"` : ''}>${im}</g>` : im;
    }).join('');
  }

  // Ombre douce sous un objet d'argile posé au sol (les personnages ont déjà la leur ; rien sous ce qui vole ou nage).
  const SANS_OMBRE = new Set(['nuage', 'lune', 'eclair', 'coeur', 'poisson', 'algue', 'montagne', 'eau', 'vague', 'oiseau', 'moineau', 'notes', 'tapis', 'fenetre', 'tache', 'lanterne', 'tresse', 'ile', 'ong', 'cloche', 'digue', 'genie', 'vigne', 'thuyen', 'rong', 'guom']);
  function ombre(p, brut) {
    if (SANS_OMBRE.has(p.t) || p.r || brut.includes('#1d1a14')) return '';
    const im = (window.ARGILE[cle(brut)] || []).filter((c) => typeof c !== 'string');
    const g = Math.min(...im.map((c) => c[0])), d = Math.max(...im.map((c) => c[0] + c[2])), b = Math.max(...im.map((c) => c[1] + c[3]));
    if (!im.length || b < -3 || b > 14) return '';
    const l = d - g;
    return `<ellipse cx="${(g + d) / 2}" cy="${b - 2}" rx="${l * 0.54}" ry="${Math.min(9, 2.5 + l * 0.045)}" fill="url(#ombre-sol)" opacity=".6"/>`;
  }

  // Dessine un élément : { t: 'perso', x, y, s, f (miroir), z, fx, anim, d (délai), id, ...paramètres }
  function element(e, L, persos) {
    const p = e.p ? { ...(persos[e.p] || {}), ...e } : e;
    const fn = D[p.t];
    if (!fn) return '';
    const tr = `translate(${p.x || 0},${p.y ?? 330}) scale(${(p.f ? -1 : 1) * (p.s || 1)},${p.s || 1})${p.r && p.t !== 'halo' && p.t !== 'lune' && p.t !== 'pomme' ? ` rotate(${p.r})` : ''}`;
    const fx = p.fx ? ` fx-${p.fx}` : '';
    const anim = p.anim || (p.t === 'perso' || p.t === 'bete' ? 'respire' : p.t === 'oiseau' || p.t === 'moineau' ? 'plane' : p.t === 'poisson' ? 'nage' : '');
    const d = `--d:${p.d || 0}s;--i:${(uid++ % 7)}`;
    const cl = p.id ? ` data-id="${esc(p.id)}"` : '';
    // Tout devient pâte à modeler, sauf les bulles de texte (qui doivent rester lisibles).
    const brut = fn(p, L);
    const argileuse = PAPIER || p.t === 'bulle' || p.t === 'halo' ? null : modele(brut);
    const dessin = argileuse ? ombre(p, brut) + argileuse : p.t === 'bulle' || p.t === 'halo' ? brut : PAPIER ? `<g filter="url(#papier)">${window.PAPIER.decoupe(brut)}</g>` : `<g filter="url(#grain)">${PATE_GRAIN.has(p.t) ? brut : argile(brut)}</g>`;
    // En papier découpé, l'effet est appliqué avant l'échelle et le miroir : un animal retourné avance dans le bon sens.
    if (PAPIER) return `<g transform="translate(${p.x || 0},${p.y ?? 330})"${cl} class="el${p.fx ? ' cliquable' : ''}"><g class="fx${fx}" style="${d}"><g transform="${tr.replace(/^translate\([^)]*\) /, '')}"><g class="idle ${anim}">${dessin}</g></g></g></g>`;
    return `<g transform="${tr}"${cl} class="el${p.fx ? ' cliquable' : ''}"><g class="fx${fx}" style="${d}"><g class="idle ${anim}">${dessin}</g></g></g>`;
  }

  const DEFS = `<defs>
    <filter id="papier" x="-14%" y="-14%" width="128%" height="134%" color-interpolation-filters="sRGB">
      <feComponentTransfer in="SourceAlpha" result="net"><feFuncA type="linear" slope="5" intercept="-4"/></feComponentTransfer>
      <feMorphology in="net" operator="dilate" radius="1" result="large"/>
      <feFlood flood-color="#fffaf0"/><feComposite in2="large" operator="in" result="bord"/>
      <feOffset in="large" dx="2.5" dy="4.5"/><feGaussianBlur stdDeviation="2.2" result="flou"/>
      <feFlood flood-color="#1a1430" flood-opacity=".34"/><feComposite in2="flou" operator="in" result="ombre"/>
      <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="5" result="bruit"/>
      <feColorMatrix in="bruit" type="matrix" values="0 0 0 0 .25  0 0 0 0 .2  0 0 0 0 .2  0 0 0 -.5 .27"/><feComposite in2="net" operator="in" result="fibres"/>
      <feMerge><feMergeNode in="ombre"/><feMergeNode in="bord"/><feMergeNode in="SourceGraphic"/><feMergeNode in="fibres"/></feMerge>
    </filter>
    <radialGradient id="ombre-sol"><stop offset="0" stop-color="#1d1a14" stop-opacity=".75"/><stop offset=".55" stop-color="#1d1a14" stop-opacity=".45"/><stop offset="1" stop-color="#1d1a14" stop-opacity="0"/></radialGradient>
    <radialGradient id="halo"><stop offset="0" stop-color="#fff7c2" stop-opacity=".9"/><stop offset="1" stop-color="#fff7c2" stop-opacity="0"/></radialGradient>
    <filter id="grain" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="2" seed="4" result="bosses"/>
      <feDisplacementMap in="SourceGraphic" in2="bosses" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="pate"/>
      <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="1" seed="9" result="bruit"/>
      <feColorMatrix in="bruit" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -.32 .18" result="taches"/>
      <feComposite in="taches" in2="pate" operator="in" result="empreintes"/>
      <feMerge><feMergeNode in="pate"/><feMergeNode in="empreintes"/></feMerge>
    </filter>
    <linearGradient id="verre" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e9f6ff"/><stop offset=".5" stop-color="#9fc8e8"/><stop offset="1" stop-color="#5d7fa8"/></linearGradient>
  </defs>`;

  // Rend une scène en calques (pour la profondeur du livre pop-up).
  // Remplace chaque aplat de couleur par son dégradé « pâte à modeler ».
  function argile(svg, style) {
    if (style === 'papier') return window.PAPIER.decoupe(svg);
    return svg.replace(/fill="(#[0-9a-fA-F]{6})"/g, (m, c) => `fill="${pate(c)}"`);
  }

  function scene(sc, L, persos, style) {
    if (style === 'papier') {
      PAPIER = true;
      try { return window.PAPIER.scene(sc, (e) => element(e, L, persos)); } finally { PAPIER = false; }
    }
    const de = sc.decor || {};
    const z = { ciel: '', fond: '', sol: '', milieu: '', avant: '' };
    const c = ciel(de.ciel || 'jour');
    z.ciel = modele(c) || argile(c);
    // Le fond reçoit le volume de la pâte mais pas le grain : ses bulles et algues bougent sans cesse,
    // et un filtre sur tout le calque ralentirait l'animation.
    z.fond = (de.fond || []).map((f) => (typeof f === 'string' ? FONDS[f]?.() : FONDS[f.t]?.(f.c)) || '').map((f) => modele(f) || argile(f)).join('');
    const s = sol(de.sol || 'herbe');
    z.sol = modele(s) || `<g filter="url(#grain)">${argile(s)}</g>`;
    for (const e of sc.elements || []) z[e.z || 'milieu'] += element(e, L, persos);
    return z;
  }
  function svg(contenu, cls = '') {
    return `<svg class="${cls}" viewBox="30 110 740 352" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${DEFS}<defs>${[...PATES.values()].join('')}</defs>${contenu}</svg>`;
  }

  window.ART = { scene, svg, CIELS, SOLS, FONDS, D, dk, argile, outils: { P, ST, oeil, boudin, ciel, sol, cle } };
})();
