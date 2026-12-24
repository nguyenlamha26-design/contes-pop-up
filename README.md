# Contes pop-up — Truyện sách nổi — Pop-up Tales

Quarante contes et légendes en livres pop-up animés, lus à voix haute en français, en anglais et en vietnamien.

- **Contes du monde** : Cendrillon, Blanche-Neige, La Belle et la Bête, La Petite Sirène, Aladin et la lampe merveilleuse,
  Le Petit Chaperon rouge, Les Trois Petits Cochons, Hansel et Gretel, Le Chat botté, Raiponce,
  La Belle au bois dormant, Le Vilain Petit Canard, Jack et le haricot magique, Boucles d'or, La Princesse au petit pois,
  La Reine des neiges ✂, Le Petit Soldat de plomb ✂, La Petite Poucette ✂, Les Musiciens de Brême ✂, Le Joueur de flûte de Hamelin ✂
  (d'après les textes d'origine de Perrault, des frères Grimm, de Mme Leprince de Beaumont, d'Andersen des Mille et une nuits et du conte populaire anglais,
  qui sont dans le domaine public ; illustrations originales, sans les personnages ni le style des films).
- **Légendes du Vietnam** : Cây khế, Tấm Cám, Sơn Tinh Thủy Tinh, Thánh Gióng, Sự tích trầu cau,
  Sự tích Hồ Gươm, Sự tích dưa hấu, Bánh chưng bánh giầy, Con Rồng cháu Tiên, Chú Cuội cung trăng,
  Sọ Dừa, Thạch Sanh, Sự tích cây vú sữa, Cây tre trăm đốt, Cóc kiện trời,
  Trí khôn của ta đây ✂, Sự tích hoa cúc trắng ✂, Ngưu Lang Chức Nữ ✂, Chử Đồng Tử và Tiên Dung ✂, Quạ và Công ✂.

Deux styles de dessin : la **pâte à modeler** (par défaut) et le **papier découpé** (contes marqués ✂, `style: 'papier'`).

Chaque conte a 5 scènes. Dans chaque scène : le livre se déplie, on peut le faire pivoter en le glissant,
un bouton (ou un clic sur le décor) déclenche une animation, et « Écouter le récit » lit l'histoire en surlignant chaque phrase.
« Lecture continue » tourne les pages toute seule jusqu'à la fin.

## Lancer en local

Site statique (HTML, CSS, JS), à servir par un serveur web :

```
npx serve contes-pop-up
```

Ou, dans l'app Claude, la configuration `contes-pop-up` de `.claude/launch.json` (port 8772).
Il s'ouvre aussi depuis l'Univers créatif (`node univers-creatif/serveur.js`).

## La voix

La voix est celle du navigateur (synthèse vocale, gratuite, sans fichier audio).
Les meilleures voix sont les voix « Natural » de **Microsoft Edge** (dont *HoaiMy* et *NamMinh* en vietnamien)
et celles des téléphones. Si une langue n'a pas de voix sur l'appareil, le site le dit et le texte reste lisible.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page et liste des contes chargés (l'ordre des `<script>` = l'ordre dans la bibliothèque) |
| `styles.css` | Couleurs, livre en 3D, animations (dépliage, page qui tourne, effets des scènes) |
| `app.js` | Bibliothèque, lecteur de scènes, textes de l'interface dans les 3 langues |
| `voix.js` | Lecture à voix haute et petits sons (page, magie) |
| `art.js` | Tous les dessins en SVG : personnages, animaux, maisons, décors |
| `art-papier.js` | Le style papier découpé (ciels, collines, sols en feuilles superposées, bords de coupe, ombres) et ses dessins |
| `contes/*.js` | **Un fichier par conte** : textes FR/EN/VI et composition des 5 scènes |

## Ajouter un conte

1. Copier un fichier de `contes/` (par ex. `cay-khe.js`) et changer `id`, les textes et les scènes.
2. Ajouter la ligne `<script src="contes/mon-conte.js"></script>` dans `index.html`.
3. Dans chaque scène, `elements` place les dessins : `t` (type de dessin dans `art.js`) ou `p` (personnage défini dans `persos`),
   `x`, `y` (le sol va de y = 320 au fond à y = 414 devant), `s` (taille), `f: 1` (retourné),
   `z: 'avant'` (au premier plan), `fx` (effet quand on touche : `apparait`, `disparait`, `grandit`, `eleve`, `saute`,
   `tourne`, `tremble`, `brille`, `vole-d`, `arrive-g`, `marche-d`, `monte`, `tombe`, `couche`, `releve`…) et `d` (délai en secondes).
4. Pour le style papier découpé, ajouter `style: 'papier'` au conte. `decor.cadre` choisit le premier plan : `feuilles`, `glace`, `vagues` ou `aucun`.

## Images d'argile (Blender)

Les 30 contes en argile affichent des images rendues dans Blender, tirées des dessins de `art.js` : mêmes personnages, vrai volume, vraies ombres. Chaque dessin est retrouvé par l'empreinte de son SVG (`argile.js` → `argile/<empreinte>-n.webp`). Un dessin nouveau ou modifié garde sa version vectorielle tant qu'il n'a pas été rendu. Les contes en papier découpé ne sont pas concernés.

Après avoir ajouté ou modifié un conte en argile (`T` = un dossier de travail, à garder : seuls les dessins manquants sont rendus) :

    node outils/blender/exporter.js T
    blender -b --factory-startup -P outils/blender/argile.py -- T argile        # 1/2 et 2/2 en plus pour partager en deux
    node outils/blender/index-images.js T
    node outils/blender/couvertures.js T
    blender -b --factory-startup -P outils/blender/png-webp.py -- T/png argile
    node outils/blender/index-images.js T
