// =====================================================================
//  Contes pop-up — la bibliothèque et le lecteur de livres animés.
//  Les contes eux-mêmes sont dans contes/*.js (un fichier par conte).
// =====================================================================
(function () {
  const CONTES = window.CONTES;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const UI = {
    nom: { fr: 'Contes pop-up', en: 'Pop-up Tales', vi: 'Truyện sách nổi' },
    sons: { fr: 'Sons', en: 'Sounds', vi: 'Âm thanh' },
    heroTitre: { fr: 'Des livres qui s’ouvrent et se racontent', en: 'Books that open up and tell their story', vi: 'Những cuốn sách tự mở ra và kể chuyện' },
    heroTexte: {
      fr: 'Quarante contes et légendes en livres pop-up. Tourne les pages, touche le décor pour l’animer et écoute l’histoire lue à voix haute.',
      en: 'Forty tales and legends as pop-up books. Turn the pages, touch the scenery to bring it to life and listen to the story read aloud.',
      vi: 'Bốn mươi truyện cổ tích và truyền thuyết trong những cuốn sách nổi. Lật trang, chạm vào cảnh vật để chúng chuyển động và nghe kể chuyện thành lời.',
    },
    etapes: {
      fr: ['Choisis un livre', 'Touche le décor', 'Écoute le récit'],
      en: ['Pick a book', 'Touch the scenery', 'Listen to the story'],
      vi: ['Chọn một cuốn sách', 'Chạm vào cảnh vật', 'Nghe lời kể'],
    },
    tous: { fr: 'Tous les livres', en: 'All books', vi: 'Tất cả' },
    monde: { fr: 'Contes du monde', en: 'World tales', vi: 'Truyện cổ thế giới' },
    viet: { fr: 'Légendes du Vietnam', en: 'Legends of Vietnam', vi: 'Truyện cổ Việt Nam' },
    papier: { fr: 'Papier découpé', en: 'Paper cut', vi: 'Tranh cắt giấy' },
    scenes: { fr: 'scènes', en: 'scenes', vi: 'cảnh' },
    ouvrir: { fr: 'Ouvrir le livre', en: 'Open the book', vi: 'Mở sách' },
    biblio: { fr: 'Bibliothèque', en: 'Library', vi: 'Tủ sách' },
    scene: { fr: 'Scène', en: 'Scene', vi: 'Cảnh' },
    ecouter: { fr: 'Écouter le récit', en: 'Listen to the story', vi: 'Nghe lời kể' },
    pause: { fr: 'Pause', en: 'Pause', vi: 'Tạm dừng' },
    reprendre: { fr: 'Reprendre', en: 'Resume', vi: 'Nghe tiếp' },
    arreter: { fr: 'Arrêter', en: 'Stop', vi: 'Dừng' },
    auto: { fr: 'Lecture continue (tourne les pages toute seule)', en: 'Keep reading (turns the pages by itself)', vi: 'Đọc liền mạch (tự lật trang)' },
    vitesse: { fr: 'Vitesse', en: 'Speed', vi: 'Tốc độ' },
    lent: { fr: 'Lente', en: 'Slow', vi: 'Chậm' },
    normal: { fr: 'Normale', en: 'Normal', vi: 'Vừa' },
    rapide: { fr: 'Rapide', en: 'Fast', vi: 'Nhanh' },
    voirRecit: { fr: 'Voir le récit', en: 'Read the story', vi: 'Xem lời kể' },
    pistes: { fr: 'Pistes pour raconter', en: 'Retelling prompts', vi: 'Gợi ý kể lại' },
    prec: { fr: 'Scène précédente', en: 'Previous scene', vi: 'Cảnh trước' },
    suiv: { fr: 'Scène suivante', en: 'Next scene', vi: 'Cảnh tiếp' },
    glisser: { fr: 'Glisse le livre pour changer d’angle', en: 'Drag the book to change the angle', vi: 'Kéo sách để đổi góc nhìn' },
    tourner: { fr: 'Tourner la page', en: 'Turn the page', vi: 'Lật lại trang' },
    rejouer: { fr: 'Rejouer', en: 'Play again', vi: 'Xem lại' },
    fin: { fr: 'Fin', en: 'The End', vi: 'Hết' },
    morale: { fr: 'Ce que l’histoire nous apprend', en: 'What the story teaches us', vi: 'Bài học từ câu chuyện' },
    autres: { fr: 'D’autres livres à ouvrir', en: 'More books to open', vi: 'Những cuốn sách khác' },
    relire: { fr: 'Relire depuis le début', en: 'Read again from the start', vi: 'Đọc lại từ đầu' },
    voix: { fr: 'Voix', en: 'Voice', vi: 'Giọng đọc' },
    pasDeVoix: {
      fr: 'Aucune voix {l} n’est installée sur cet appareil. Sur ordinateur, ouvre le site dans Microsoft Edge (voix « Natural ») ou ajoute la voix dans les réglages de langue de l’appareil. Le texte reste lisible ci-dessous.',
      en: 'No {l} voice is installed on this device. On a computer, open the site in Microsoft Edge (“Natural” voices) or add the voice in the device’s language settings. The text is still shown below.',
      vi: 'Thiết bị này chưa có giọng đọc {l}. Trên máy tính, hãy mở trang bằng Microsoft Edge (giọng “Natural”) hoặc thêm giọng đọc trong phần cài đặt ngôn ngữ. Bạn vẫn có thể đọc chữ bên dưới.',
    },
    nomLangue: { fr: { fr: 'française', en: 'anglaise', vi: 'vietnamienne' }, en: { fr: 'French', en: 'English', vi: 'Vietnamese' }, vi: { fr: 'tiếng Pháp', en: 'tiếng Anh', vi: 'tiếng Việt' } },
    pasDeSynthese: { fr: 'Ce navigateur ne sait pas lire à voix haute.', en: 'This browser cannot read aloud.', vi: 'Trình duyệt này không hỗ trợ đọc thành lời.' },
    credit: {
      fr: 'Contes adaptés de Perrault, des frères Grimm, de Mme Leprince de Beaumont, d’Andersen, des Mille et une nuits, de légendes européennes et de la tradition orale vietnamienne. Illustrations originales.',
      en: 'Tales adapted from Perrault, the Brothers Grimm, Mme Leprince de Beaumont, Andersen, the Thousand and One Nights, European legends and Vietnamese oral tradition. Original illustrations.',
      vi: 'Phỏng theo truyện của Perrault, anh em Grimm, bà Leprince de Beaumont, Andersen, Nghìn lẻ một đêm, truyền thuyết châu Âu và truyện cổ dân gian Việt Nam. Tranh minh họa vẽ riêng.',
    },
    univers: { fr: 'Une création de Lam Ha · Univers créatif', en: 'A creation by Lam Ha · Creative universe', vi: 'Một sáng tác của Lam Ha · Vũ trụ sáng tạo' },
  };

  // ------------------------------------------------------------------ état
  const langueNav = (navigator.language || 'fr').slice(0, 2);
  let L = new URLSearchParams(location.search).get('lang') || localStorage.getItem('contes-langue') || (langueNav === 'vi' ? 'vi' : 'fr');
  let filtre = 'tous';
  let vitesse = +(localStorage.getItem('contes-vitesse') || 1);
  let lectureAuto = localStorage.getItem('contes-auto') === 'oui';
  let enLecture = false; // la voix lit en ce moment
  let reprendreApresTourne = false; // en lecture continue, relancer la voix sur la nouvelle scène
  let actionJouee = false;
  let vue = null; // { conte, i }

  const t = (o) => (o ? o[L] ?? o.fr : '');
  const ui = (k) => t(UI[k]);
  const trouver = (id) => CONTES.find((c) => c.id === id);

  // ------------------------------------------------------------------ en-tête et pied
  function majBarre() {
    document.documentElement.lang = L;
    document.querySelectorAll('[data-t]').forEach((n) => (n.textContent = ui(n.dataset.t)));
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === L));
    const bs = $('#btn-sons');
    bs.setAttribute('aria-pressed', SONS.actif);
    bs.querySelector('.ic').textContent = SONS.actif ? '🔔' : '🔕';
    $('#pied').innerHTML = `<p>${esc(ui('credit'))}</p><p><a href="https://nguyenlamha26-design.github.io/univers-creatif/">${esc(ui('univers'))}</a></p>`;
    document.title = vue ? `${t(vue.conte.titre)} · ${ui('nom')}` : ui('nom');
  }
  document.querySelectorAll('[data-lang]').forEach((b) =>
    b.addEventListener('click', () => {
      L = b.dataset.lang;
      localStorage.setItem('contes-langue', L);
      VOIX.arreter();
      enLecture = false;
      route();
    }),
  );
  $('#btn-sons').addEventListener('click', () => { SONS.basculer(); majBarre(); });

  // ------------------------------------------------------------------ couverture miniature
  function couverture(c) {
    if (window.COUVERTURES?.includes(c.id)) return `<img src="argile/couverture-${c.id}.webp" width="740" height="352" loading="lazy" alt="">`;
    const z = ART.scene(c.couverture || c.scenes[0], L, c.persos || {}, c.style);
    return ART.svg(z.ciel + z.fond + z.sol + z.milieu + z.avant, 'mini');
  }

  // ------------------------------------------------------------------ bibliothèque
  function accueil() {
    vue = null;
    VOIX.arreter();
    enLecture = false;
    const liste = CONTES.filter((c) => filtre === 'tous' || c.groupe === filtre || c.style === filtre);
    $('#app').innerHTML = `
      <section class="hero">
        <div class="hero-texte">
          <h1>${esc(ui('heroTitre'))}</h1>
          <p>${esc(ui('heroTexte'))}</p>
          <ol class="etapes">${UI.etapes[L].map((e, i) => `<li><span>${['📚', '✨', '🔊'][i]}</span>${esc(e)}</li>`).join('')}</ol>
        </div>
      </section>
      <div class="filtres" role="tablist">
        ${['tous', 'monde', 'viet', 'papier'].map((f) => `<button role="tab" data-filtre="${f}" aria-selected="${f === filtre}">${esc(ui(f))}</button>`).join('')}
      </div>
      <section class="etagere">
        ${liste.map((c) => `
          <a class="livre-carte" href="#${c.id}" style="--couv:${c.couleur}">
            <div class="couv">
              <div class="couv-image">${couverture(c)}</div>
              <div class="couv-titre"><span class="emoji">${c.emoji}</span><h2>${esc(t(c.titre))}</h2></div>
            </div>
            <div class="carte-texte">
              <p class="groupe">${esc(ui(c.groupe))} · ${c.scenes.length} ${esc(ui('scenes'))}${c.style === 'papier' ? ` · ✂ ${esc(ui('papier'))}` : ''}</p>
              <p>${esc(t(c.resume))}</p>
              <span class="ouvrir">${esc(ui('ouvrir'))} →</span>
            </div>
          </a>`).join('')}
      </section>`;
    document.querySelectorAll('[data-filtre]').forEach((b) => b.addEventListener('click', () => { filtre = b.dataset.filtre; accueil(); }));
    majBarre();
  }

  // ------------------------------------------------------------------ lecteur
  function lecteur(conte, i, sens) {
    const premier = !vue || vue.conte !== conte;
    vue = { conte, i };
    actionJouee = false;
    const sc = conte.scenes[i];
    const n = conte.scenes.length;
    const ciel = ART.CIELS[sc.decor?.ciel || 'jour'];
    const z = ART.scene(sc, L, conte.persos || {}, conte.style);
    const phr = VOIX.phrases(t(sc.recit));
    const derniere = i === n - 1;
    const autres = CONTES.filter((c) => c !== conte).sort((a, b) => (a.groupe === conte.groupe) - (b.groupe === conte.groupe)).slice(0, 3);

    $('#app').innerHTML = `
      <section class="lecture" style="--ciel-haut:${ciel.haut};--ciel-bas:${ciel.bas};--couv:${conte.couleur}">
        <div class="lecture-tete">
          <a class="retour" href="#">← ${esc(ui('biblio'))}</a>
          <h1><span>${conte.emoji}</span> ${esc(t(conte.titre))}</h1>
          <nav class="onglets" aria-label="${esc(ui('scene'))}">
            ${conte.scenes.map((s, k) => `<a href="#${conte.id}/${s.id}" ${k === i ? 'aria-current="page"' : ''}><b>${String(k + 1).padStart(2, '0')}</b> ${esc(t(s.titre))}</a>`).join('')}
          </nav>
        </div>
        <div class="lecture-corps">
          <aside class="panneau">
            <p class="compteur">${esc(ui('scene'))} ${i + 1} / ${n}</p>
            <h2>${esc(t(sc.titre))}</h2>
            <p class="texte">${esc(t(sc.texte))}</p>
            ${sc.action ? `<button class="bouton-action" id="btn-action"><span>✨</span> <span class="lib">${esc(t(sc.action.label))}</span></button>
            <p class="aide">${esc(t(sc.action.aide))}</p>` : ''}
            <div class="ecoute">
              <button class="bouton-ecoute" id="btn-ecouter"><span class="ic">▶</span> <span class="lib">${esc(ui('ecouter'))}</span></button>
              <button class="bouton-ecoute discret" id="btn-stop" hidden>■ ${esc(ui('arreter'))}</button>
              <label class="vitesse">${esc(ui('vitesse'))}
                <select id="vitesse">${[[0.8, 'lent'], [1, 'normal'], [1.2, 'rapide']].map(([v, k]) => `<option value="${v}" ${v === vitesse ? 'selected' : ''}>${esc(ui(k))}</option>`).join('')}</select>
              </label>
              <label class="auto"><input type="checkbox" id="auto" ${lectureAuto ? 'checked' : ''}/> ${esc(ui('auto'))}</label>
              <p class="voix-info" id="voix-info"></p>
            </div>
            <details class="recit" ${premier && i === 0 ? '' : 'open'}>
              <summary>${esc(ui('voirRecit'))}</summary>
              <p>${phr.map((p, k) => `<span data-k="${k}">${esc(p)}</span>`).join(' ')}</p>
            </details>
            <details class="pistes">
              <summary>${esc(ui('pistes'))}</summary>
              <ul>${(sc.pistes?.[L] || sc.pistes?.fr || []).map((q) => `<li>${esc(q)}</li>`).join('')}</ul>
            </details>
            <div class="nav-scenes">
              ${i > 0 ? `<a class="bouton-nav" href="#${conte.id}/${conte.scenes[i - 1].id}">← ${esc(ui('prec'))}</a>` : '<span></span>'}
              ${!derniere ? `<a class="bouton-nav plein" href="#${conte.id}/${conte.scenes[i + 1].id}">${esc(ui('suiv'))} →</a>` : ''}
            </div>
          </aside>
          <div class="theatre">
            <div class="scene-3d" id="scene3d">
              <div class="pivot" id="pivot">
                <div class="calque c-ciel">${ART.svg(z.ciel)}</div>
                <div class="calque c-fond">${ART.svg(z.fond)}</div>
                <div class="calque c-sol">${ART.svg(ART.argile(livre(), conte.style) + z.sol)}</div>
                <div class="calque c-milieu">${ART.svg(z.milieu)}</div>
                <div class="calque c-avant">${ART.svg(z.avant)}</div>
                <div class="feuille" id="feuille"></div>
              </div>
            </div>
            <div class="legende">
              <span class="lieu">${esc(t(sc.lieu))}</span>
              <span class="astuce">${esc(ui('glisser'))}</span>
              <button class="bouton-lien" id="btn-tourner">↻ ${esc(ui('tourner'))}</button>
            </div>
          </div>
        </div>
        ${derniere ? `
        <section class="fin">
          <h2>✦ ${esc(ui('fin'))} ✦</h2>
          <h3>${esc(ui('morale'))}</h3>
          <p>${esc(t(conte.morale))}</p>
          <p class="source">${esc(t(conte.source))}</p>
          <a class="bouton-nav" href="#${conte.id}/${conte.scenes[0].id}">↺ ${esc(ui('relire'))}</a>
          <h3>${esc(ui('autres'))}</h3>
          <div class="autres">${autres.map((c) => `<a href="#${c.id}" style="--couv:${c.couleur}"><span>${c.emoji}</span>${esc(t(c.titre))}</a>`).join('')}</div>
        </section>` : `<p class="source-bas">${esc(t(conte.source))}</p>`}
      </section>`;

    majBarre();
    brancherLecteur(conte, i, phr);
    tournerPage(sens, !premier);
    precharger(conte, conte.scenes[i + 1]);
    if (premier) window.scrollTo({ top: 0 });
    const onglet = document.querySelector('.onglets [aria-current]');
    if (onglet) onglet.parentElement.scrollLeft = onglet.offsetLeft - onglet.parentElement.clientWidth / 2 + onglet.clientWidth / 2;
    if (reprendreApresTourne) {
      reprendreApresTourne = false;
      setTimeout(() => demarrerLecture(phr), 900);
    }
  }

  // Le livre ouvert sur lequel se dresse la scène.
  function livre() {
    return `<g class="livre-ouvert">
      <path d="M10,452 Q200,436 400,452 Q600,436 790,452 L790,462 Q600,448 400,462 Q200,448 10,462Z" fill="#3f6b4a"/>
      <path d="M40,318 Q220,300 400,322 L400,452 Q210,432 14,450Z" fill="#fbf3df" stroke="#d9c9a0" stroke-width="2"/>
      <path d="M760,318 Q580,300 400,322 L400,452 Q590,432 786,450Z" fill="#f6ecd3" stroke="#d9c9a0" stroke-width="2"/>
      ${[0, 1, 2].map((k) => `<path d="M${30 - k * 6},${330 + k * 40} Q210,${314 + k * 40} 396,${334 + k * 40}" stroke="#e8dcbc" stroke-width="1.5" fill="none"/><path d="M${770 + k * 6},${330 + k * 40} Q590,${314 + k * 40} 404,${334 + k * 40}" stroke="#e8dcbc" stroke-width="1.5" fill="none"/>`).join('')}
      <path d="M400,322 L400,452" stroke="#c9b68a" stroke-width="3"/>
    </g>`;
  }

  // Charge d'avance les images de la scène suivante, pour qu'elle s'ouvre sans attendre.
  function precharger(conte, sc) {
    if (!sc) return;
    const z = ART.scene(sc, L, conte.persos || {}, conte.style);
    for (const [, src] of Object.values(z).join('').matchAll(/<image href="([^"]+)"/g)) new Image().src = src;
  }

  function tournerPage(sens, animerFeuille) {
    const pivot = $('#pivot');
    pivot.classList.remove('deplie');
    void pivot.offsetWidth;
    pivot.classList.add('deplie');
    if (animerFeuille) {
      const f = $('#feuille');
      f.className = 'feuille ' + (sens === -1 ? 'arriere' : 'avant');
      SONS.page();
    }
  }

  function jouerAction() {
    const pivot = $('#pivot');
    if (!pivot) return;
    pivot.classList.remove('go');
    void pivot.offsetWidth;
    pivot.classList.add('go');
    actionJouee = true;
    SONS.magie();
    const b = $('#btn-action .lib');
    if (b) b.textContent = ui('rejouer');
  }

  function majVoixInfo() {
    const n = $('#voix-info');
    if (!n) return;
    if (!VOIX.disponible) { n.textContent = ui('pasDeSynthese'); n.className = 'voix-info alerte'; return; }
    const v = VOIX.choisir(L);
    if (v) { n.textContent = `${ui('voix')} : ${v.name.replace(/^Microsoft |^Google /, '').replace(/ - .*$/, '')}`; n.className = 'voix-info'; }
    else { n.textContent = ui('pasDeVoix').replace('{l}', UI.nomLangue[L][L]); n.className = 'voix-info alerte'; }
  }
  VOIX.surChangement(majVoixInfo);

  function majBoutonEcoute() {
    const b = $('#btn-ecouter');
    if (!b) return;
    const [ic, lib] = !enLecture ? ['▶', ui('ecouter')] : VOIX.enPause ? ['▶', ui('reprendre')] : ['❚❚', ui('pause')];
    b.querySelector('.ic').textContent = ic;
    b.querySelector('.lib').textContent = lib;
    b.classList.toggle('actif', enLecture && !VOIX.enPause);
    $('#btn-stop').hidden = !enLecture;
  }

  function surligner(k) {
    document.querySelectorAll('.recit span').forEach((s) => s.classList.toggle('lu', +s.dataset.k === k));
  }

  function demarrerLecture(phr) {
    const det = $('.recit');
    if (det) det.open = true;
    enLecture = VOIX.lire(phr, L, {
      vitesse,
      surPhrase: (k) => {
        surligner(k);
        // L'animation se déclenche d'elle-même au milieu du récit.
        if (!actionJouee && k >= Math.floor(phr.length / 2)) jouerAction();
      },
      fin: () => {
        enLecture = false;
        surligner(-1);
        majBoutonEcoute();
        if (lectureAuto && vue && vue.i < vue.conte.scenes.length - 1) {
          reprendreApresTourne = true;
          setTimeout(() => { if (reprendreApresTourne) location.hash = `${vue.conte.id}/${vue.conte.scenes[vue.i + 1].id}`; }, 1200);
        }
      },
    });
    majBoutonEcoute();
  }

  function brancherLecteur(conte, i, phr) {
    const sc = conte.scenes[i];
    $('#btn-action')?.addEventListener('click', jouerAction);
    document.querySelectorAll('.pivot .cliquable').forEach((g) => g.addEventListener('click', jouerAction));
    $('#btn-tourner').addEventListener('click', () => tournerPage(1, true));
    $('#btn-ecouter').addEventListener('click', () => {
      if (!enLecture) demarrerLecture(phr);
      else if (VOIX.enPause) VOIX.reprendre();
      else VOIX.pause();
      majBoutonEcoute();
    });
    $('#btn-stop').addEventListener('click', () => { VOIX.arreter(); enLecture = false; reprendreApresTourne = false; surligner(-1); majBoutonEcoute(); });
    $('#vitesse').addEventListener('change', (e) => { vitesse = +e.target.value; localStorage.setItem('contes-vitesse', vitesse); if (enLecture) demarrerLecture(phr); });
    $('#auto').addEventListener('change', (e) => { lectureAuto = e.target.checked; localStorage.setItem('contes-auto', lectureAuto ? 'oui' : 'non'); });
    majVoixInfo();
    majBoutonEcoute();
    brancherGlisser();
  }

  // Glisser le livre pour le faire pivoter (comme un vrai livre pop-up).
  function brancherGlisser() {
    const zone = $('#scene3d');
    const pivot = $('#pivot');
    let x0 = 0, y0 = 0, ry = 0, rx = 0, actif = false, bouge = false;
    const appliquer = () => { pivot.style.setProperty('--ry', ry + 'deg'); pivot.style.setProperty('--rx', rx + 'deg'); };
    zone.addEventListener('pointerdown', (e) => { actif = true; bouge = false; x0 = e.clientX - ry / 0.18; y0 = e.clientY + rx / 0.12; zone.classList.add('glisse'); });
    window.addEventListener('pointermove', (e) => {
      if (!actif) return;
      const nry = Math.max(-32, Math.min(32, (e.clientX - x0) * 0.18));
      const nrx = Math.max(-10, Math.min(14, -(e.clientY - y0) * 0.12));
      if (Math.abs(nry - ry) + Math.abs(nrx - rx) > 0.5) bouge = true;
      ry = nry; rx = nrx;
      appliquer();
    });
    window.addEventListener('pointerup', () => { if (!actif) return; actif = false; zone.classList.remove('glisse'); });
    zone.addEventListener('dblclick', () => { ry = 0; rx = 0; appliquer(); });
    // Un clic qui a fait pivoter le livre ne déclenche pas l'animation.
    zone.addEventListener('click', (e) => { if (bouge) { e.stopPropagation(); bouge = false; } }, true);
  }

  // ------------------------------------------------------------------ navigation
  function route() {
    const [id, sid] = decodeURIComponent(location.hash.slice(1)).split('/');
    const conte = id && trouver(id);
    if (!conte) return accueil();
    let i = sid ? conte.scenes.findIndex((s) => s.id === sid) : 0;
    if (i < 0) i = 0;
    const sens = vue && vue.conte === conte ? Math.sign(i - vue.i) || 1 : 1;
    if (!reprendreApresTourne) { VOIX.arreter(); enLecture = false; }
    lecteur(conte, i, sens);
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', (e) => {
    if (!vue || /input|select|textarea/i.test(e.target.tagName)) return;
    const { conte, i } = vue;
    if (e.key === 'ArrowRight' && i < conte.scenes.length - 1) location.hash = `${conte.id}/${conte.scenes[i + 1].id}`;
    if (e.key === 'ArrowLeft' && i > 0) location.hash = `${conte.id}/${conte.scenes[i - 1].id}`;
  });

  route();
})();
