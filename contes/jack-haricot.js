// Jack et le haricot magique — Jack and the Beanstalk — Jack và cây đậu thần (conte populaire anglais)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'jack-haricot',
    groupe: 'monde',
    emoji: '🫘',
    couleur: '#5a9a3a',
    titre: T('Jack et le haricot magique', 'Jack and the Beanstalk', 'Jack và cây đậu thần'),
    resume: T(
      'Jack échange sa vache contre cinq haricots. Pendant la nuit, une tige géante pousse jusqu’au château d’un ogre, dans les nuages.',
      'Jack trades his cow for five beans. During the night, a giant stalk grows up to an ogre’s castle in the clouds.',
      'Jack đổi con bò lấy năm hạt đậu. Qua một đêm, cây đậu khổng lồ mọc vút lên tận lâu đài của gã khổng lồ trên mây.',
    ),
    source: T('D’après le conte populaire anglais.', 'Adapted from the English folk tale.', 'Phỏng theo truyện dân gian Anh.'),
    morale: T(
      'Le courage et la vivacité d’esprit aident à sortir de la pauvreté. Et c’est en famille qu’on partage la chance.',
      'Courage and quick thinking help us out of hard times. And good fortune is best shared with family.',
      'Lòng dũng cảm và sự nhanh trí giúp ta vượt qua khó khăn. Và may mắn đẹp nhất khi được chia sẻ cùng gia đình.',
    ),
    persos: {
      jack: { t: 'perso', habit: '#c0612b', bas: '#4a5a8a', coiffure: 'touffe', cheveux: '#c98a3a' },
      maman: { t: 'perso', robe: true, habit: '#8a7a6a', robe2: '#e8dcc0', coiffure: 'chignon', cheveux: '#8a5a33', chapeau: 'bonnet', bonnet: '#f6f0e6' },
      vieux: { t: 'perso', habit: '#5b3fa0', bas: '#2c2450', coiffure: 'chauve', barbe: '#e6e6e6', tient: 'canne', chapeau: 'capuche', capuche: '#3b2a4a' },
      ogre: { t: 'perso', habit: '#8a5a33', bas: '#4a3426', peau: '#e0b58a', coiffure: 'touffe', cheveux: '#5a3a22', barbe: '#5a3a22', ceinture: '#2a1d18' },
      vache: { t: 'boeuf', c: '#f2e6d0', taches: true },
      poule: { t: 'poule', c: '#e8c27a', oeuf: true },
    },
    scenes: [
      {
        id: 'la-vache',
        lieu: T('Sur la route du marché', 'On the road to market', 'Trên đường ra chợ'),
        titre: T('Cinq haricots', 'Five beans', 'Năm hạt đậu'),
        texte: T(
          'Jack devait vendre la vache. Il revient avec… cinq haricots magiques !',
          'Jack was supposed to sell the cow. He comes back with… five magic beans!',
          'Jack phải đem bò đi bán. Cậu trở về với… năm hạt đậu thần!',
        ),
        recit: T(
          'Jack vivait avec sa maman, si pauvre qu’il ne leur restait qu’une vieille vache. « Va la vendre au marché », dit sa maman. En chemin, Jack rencontra un drôle de petit vieux. « Je t’échange ta vache contre cinq haricots magiques », proposa-t-il. Jack, émerveillé, accepta ! Mais à la maison, sa maman se mit en colère : « Des haricots ? Pour notre vache ? » Elle jeta les haricots par la fenêtre, et ils allèrent se coucher sans souper.',
          'Jack lived with his mother, so poor that they had only an old cow left. “Go and sell her at the market,” said his mother. On the way, Jack met a funny little old man. “I’ll trade you your cow for five magic beans,” he offered. Jack, amazed, agreed! But at home, his mother got angry: “Beans? For our cow?” She threw the beans out of the window, and they went to bed without supper.',
          'Jack sống cùng mẹ, nghèo đến mức chỉ còn một con bò già. Mẹ bảo: “Con dắt bò ra chợ bán đi.” Dọc đường, Jack gặp một ông lão kì lạ. Ông bảo: “Ta đổi con bò lấy năm hạt đậu thần nhé.” Jack thích quá liền đồng ý! Về nhà, mẹ giận lắm: “Mấy hạt đậu mà đổi cả con bò à?” Bà ném hạt đậu qua cửa sổ, hai mẹ con đi ngủ với cái bụng đói.',
        ),
        pistes: T(
          ['Contre quoi Jack échange-t-il la vache ?', 'Pourquoi la maman est-elle fâchée ?'],
          ['What does Jack trade the cow for?', 'Why is his mother angry?'],
          ['Jack đổi con bò lấy gì?', 'Vì sao mẹ Jack giận?'],
        ),
        action: {
          label: T('Faire l’échange', 'Make the trade', 'Đổi bò lấy đậu'),
          aide: T('Des haricots… magiques ?', 'Beans… magic ones?', 'Đậu… thần ư?'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'herbe' },
        elements: [
          { p: 'vache', x: 220, y: 404, s: 0.85 },
          { p: 'jack', x: 350, y: 404, s: 0.8, bras: 'tendu' },
          { p: 'vieux', x: 470, y: 406, s: 0.78, bras: 'tendu' },
          { t: 'cailloux', x: 410, y: 340, s: 0.9, n: 5, c: '#8e5aa8', fx: 'apparait', d: 0.4 },
          { t: 'etincelles', x: 410, y: 340, s: 1, fx: 'apparait', d: 0.6 },
          { t: 'arbre', x: 640, y: 384, s: 0.8 },
        ],
      },
      {
        id: 'la-tige',
        lieu: T('Le jardin de Jack', 'Jack’s garden', 'Vườn nhà Jack'),
        titre: T('La tige géante', 'The giant stalk', 'Cây đậu khổng lồ'),
        texte: T(
          'Au matin, une tige de haricot gigantesque monte jusqu’aux nuages !',
          'In the morning, a gigantic beanstalk reaches up to the clouds!',
          'Sáng hôm sau, một cây đậu khổng lồ mọc cao tận mây xanh!',
        ),
        recit: T(
          'Le lendemain matin, Jack ouvrit les volets et n’en crut pas ses yeux. Pendant la nuit, les haricots avaient poussé, poussé, poussé ! Une tige énorme, aussi épaisse qu’un tronc d’arbre, montait jusqu’au ciel et disparaissait dans les nuages. Sans hésiter, Jack se mit à grimper, de feuille en feuille, toujours plus haut, jusqu’à ce que sa maison ne soit plus qu’un petit point tout en bas.',
          'The next morning, Jack opened the shutters and could not believe his eyes. During the night, the beans had grown and grown and grown! A huge stalk, as thick as a tree trunk, rose up into the sky and disappeared into the clouds. Without hesitating, Jack began to climb, from leaf to leaf, higher and higher, until his house was just a tiny dot far below.',
          'Sáng hôm sau, Jack mở cửa sổ mà không tin nổi vào mắt mình. Qua một đêm, hạt đậu đã mọc lên, mọc mãi, mọc mãi! Một thân cây to như thân gỗ vươn lên trời, khuất trong mây. Không chần chừ, Jack bắt đầu leo, từ lá này sang lá khác, cao mãi, cao mãi, cho đến khi ngôi nhà chỉ còn là một chấm nhỏ xíu bên dưới.',
        ),
        pistes: T(
          ['Qu’est-il arrivé aux haricots ?', 'Aurais-tu grimpé, toi aussi ?'],
          ['What happened to the beans?', 'Would you have climbed too?'],
          ['Những hạt đậu đã ra sao?', 'Nếu là em, em có leo lên không?'],
        ),
        action: {
          label: T('Faire pousser le haricot', 'Grow the beanstalk', 'Đậu mọc lên'),
          aide: T('Jusqu’aux nuages !', 'Up to the clouds!', 'Lên tận mây xanh!'),
        },
        decor: { ciel: 'aube', fond: ['collines'], sol: 'jardin' },
        elements: [
          { t: 'chaumiere', x: 200, y: 352, s: 0.72 },
          { t: 'haricot', x: 450, y: 414, h: 300, fx: 'eleve', id: 'tige' },
          { p: 'jack', x: 456, y: 380, s: 0.6, bras: 'haut', fx: 'grimpe', d: 1 },
          { p: 'maman', x: 320, y: 406, s: 0.8, bouche: 'o' },
          { t: 'nuage', x: 470, y: 150, s: 1.5, z: 'avant' },
          { t: 'fleurs', x: 620, y: 416, s: 0.9, z: 'avant' },
        ],
      },
      {
        id: 'le-chateau',
        lieu: T('Le château dans les nuages', 'The castle in the clouds', 'Lâu đài trên mây'),
        titre: T('La poule aux œufs d’or', 'The hen that lays golden eggs', 'Con gà đẻ trứng vàng'),
        texte: T(
          'En haut, un ogre ronfle. À côté de lui, une poule pond des œufs en or !',
          'Up there, an ogre is snoring. Next to him, a hen lays golden eggs!',
          'Trên ấy, gã khổng lồ đang ngáy. Cạnh hắn là con gà đẻ trứng vàng!',
        ),
        recit: T(
          'Au sommet de la tige, Jack trouva un pays de nuages et un château immense. Il entra sur la pointe des pieds. Un ogre gigantesque rentra en criant : « Hum, hum, ça sent la chair fraîche ! » Jack se cacha dans le four. L’ogre mangea trois moutons, puis dit à sa poule : « Ponds ! » Et la poule pondit un œuf en or ! Bientôt, l’ogre s’endormit en ronflant si fort que les murs tremblaient.',
          'At the top of the stalk, Jack found a land of clouds and a huge castle. He tiptoed inside. A gigantic ogre came home shouting: “Fee-fi-fo-fum, I smell fresh meat!” Jack hid in the oven. The ogre ate three sheep, then told his hen: “Lay!” And the hen laid a golden egg! Soon the ogre fell asleep, snoring so loudly that the walls shook.',
          'Trên ngọn cây đậu, Jack thấy một xứ sở mây trắng và một tòa lâu đài khổng lồ. Cậu rón rén bước vào. Gã khổng lồ trở về, quát to: “Hừm hừm, có mùi người lạ!” Jack vội trốn vào lò nướng. Gã khổng lồ ăn liền ba con cừu, rồi bảo con gà: “Đẻ!” Thế là con gà đẻ ra một quả trứng vàng! Một lúc sau, gã khổng lồ ngủ say, ngáy to đến rung cả tường.',
        ),
        pistes: T(
          ['Où Jack se cache-t-il ?', 'Que fait la poule de l’ogre ?'],
          ['Where does Jack hide?', 'What does the ogre’s hen do?'],
          ['Jack trốn ở đâu?', 'Con gà của gã khổng lồ làm gì?'],
        ),
        action: {
          label: T('« Ponds ! »', '“Lay!”', '“Đẻ đi!”'),
          aide: T('Un œuf en or !', 'A golden egg!', 'Một quả trứng vàng!'),
        },
        decor: { ciel: 'jour', fond: ['nuages', { t: 'interieur', c: '#d9d0e6' }], sol: 'pierre' },
        elements: [
          { t: 'table', x: 380, y: 410, s: 1.4 },
          { p: 'ogre', x: 240, y: 404, s: 1.4, yeuxFermes: true },
          { p: 'poule', x: 420, y: 340, s: 1.4, fx: 'saute' },
          { t: 'or', x: 470, y: 344, s: 0.8, n: 3, fx: 'brille', d: 0.6 },
          { t: 'cheminee', x: 620, y: 410, s: 0.9 },
          { p: 'jack', x: 620, y: 404, s: 0.55, fx: 'apparait', d: 1 },
          { t: 'bulle', x: 260, y: 220, txt: T('Rrrr… Zzzz…', 'Snore… Zzz…', 'Khò… khò…') },
        ],
      },
      {
        id: 'la-harpe',
        lieu: T('La descente', 'The way down', 'Trèo xuống'),
        titre: T('La harpe qui chante', 'The singing harp', 'Cây đàn hạc biết hát'),
        texte: T(
          'Jack emporte la harpe d’or. « Maître ! Maître ! » crie la harpe. L’ogre se réveille !',
          'Jack takes the golden harp. “Master! Master!” cries the harp. The ogre wakes up!',
          'Jack mang theo cây đàn hạc vàng. Đàn kêu lên: “Chủ ơi! Chủ ơi!” Gã khổng lồ tỉnh giấc!',
        ),
        recit: T(
          'Jack revint plusieurs fois au château. La dernière fois, il voulut emporter une harpe d’or qui jouait toute seule de la musique merveilleuse. Mais la harpe cria : « Maître ! Maître ! » L’ogre se réveilla en sursaut et se lança à sa poursuite. Jack courut jusqu’à la tige et descendit à toute vitesse, la harpe sous le bras, pendant que l’ogre, énorme, commençait à descendre derrière lui. La tige tout entière se balançait !',
          'Jack went back to the castle several times. The last time, he wanted to take a golden harp that played wonderful music all by itself. But the harp cried out: “Master! Master!” The ogre woke with a start and rushed after him. Jack ran to the stalk and climbed down as fast as he could, the harp under his arm, while the enormous ogre began climbing down after him. The whole stalk was swaying!',
          'Jack còn lên lâu đài mấy lần nữa. Lần cuối, cậu muốn mang về cây đàn hạc vàng tự chơi được những bản nhạc tuyệt diệu. Nhưng cây đàn kêu lên: “Chủ ơi! Chủ ơi!” Gã khổng lồ giật mình tỉnh dậy, đuổi theo. Jack chạy đến cây đậu, tụt xuống thật nhanh, tay ôm cây đàn, trong khi gã khổng lồ to lớn cũng bắt đầu trèo xuống theo. Cả cây đậu lắc lư dữ dội!',
        ),
        pistes: T(
          ['Que fait la harpe ?', 'Comment Jack s’échappe-t-il ?'],
          ['What does the harp do?', 'How does Jack escape?'],
          ['Cây đàn hạc đã làm gì?', 'Jack thoát thân bằng cách nào?'],
        ),
        action: {
          label: T('Descendre vite !', 'Climb down fast!', 'Tụt xuống nhanh!'),
          aide: T('L’ogre arrive !', 'The ogre is coming!', 'Gã khổng lồ đuổi tới!'),
        },
        decor: { ciel: 'soir', fond: ['nuages'], sol: 'jardin' },
        elements: [
          { t: 'haricot', x: 420, y: 414, h: 300, fx: 'tremble' },
          { p: 'ogre', x: 430, y: 200, s: 0.8, bras: 'haut', bouche: 'o' },
          { p: 'jack', x: 426, y: 300, s: 0.6, bras: 'haut', fx: 'tombe', d: 0.2 },
          { t: 'harpe', x: 460, y: 290, s: 0.6, fx: 'tombe', d: 0.3 },
          { t: 'notes', x: 500, y: 260, s: 1, fx: 'apparait' },
          { t: 'chaumiere', x: 200, y: 352, s: 0.66 },
        ],
      },
      {
        id: 'la-hache',
        lieu: T('Le jardin de Jack', 'Jack’s garden', 'Vườn nhà Jack'),
        titre: T('Un coup de hache', 'One stroke of the axe', 'Nhát rìu quyết định'),
        texte: T(
          'Jack coupe la tige. L’ogre ne descendra plus jamais. Jack et sa maman sont enfin heureux !',
          'Jack cuts the stalk. The ogre will never come down again. Jack and his mother are happy at last!',
          'Jack chặt đứt cây đậu. Gã khổng lồ không bao giờ xuống được nữa. Hai mẹ con Jack sống hạnh phúc!',
        ),
        recit: T(
          'Arrivé en bas, Jack cria : « Maman, vite, la hache ! » Il frappa la tige de toutes ses forces : un coup, deux coups, trois coups… Crac ! La tige géante se brisa et s’écroula. L’ogre remonta en hurlant dans ses nuages et on ne le revit jamais. Avec les œufs d’or et la musique de la harpe, Jack et sa maman ne manquèrent plus de rien, et ils partagèrent leur chance avec les voisins du village.',
          'When he reached the bottom, Jack shouted: “Mother, quick, the axe!” He struck the stalk with all his strength: one blow, two blows, three blows… Crack! The giant stalk broke and crashed down. The ogre scrambled back up into his clouds, howling, and was never seen again. With the golden eggs and the harp’s music, Jack and his mother never lacked for anything, and they shared their good fortune with their neighbours in the village.',
          'Xuống tới đất, Jack gọi to: “Mẹ ơi, đưa rìu cho con, nhanh lên!” Cậu chặt cây đậu thật mạnh: một nhát, hai nhát, ba nhát… Rắc! Cây đậu khổng lồ gãy đổ. Gã khổng lồ hốt hoảng leo ngược lên mây và không bao giờ xuất hiện nữa. Nhờ trứng vàng và tiếng đàn hạc, hai mẹ con Jack không còn thiếu thốn gì, lại còn chia sẻ may mắn với hàng xóm trong làng.',
        ),
        pistes: T(
          ['Que fait Jack quand il arrive en bas ?', 'Avec qui Jack partage-t-il sa chance ?'],
          ['What does Jack do when he reaches the bottom?', 'Who does Jack share his luck with?'],
          ['Xuống đến nơi, Jack làm gì?', 'Jack chia sẻ may mắn với ai?'],
        ),
        action: {
          label: T('Couper la tige', 'Chop the stalk', 'Chặt cây đậu'),
          aide: T('Crac ! Elle s’écroule.', 'Crack! It comes down.', 'Rắc! Cây đổ rồi.'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'jardin' },
        elements: [
          { t: 'chaumiere', x: 180, y: 352, s: 0.72, lumiere: true },
          { t: 'haricot', x: 500, y: 414, h: 300, fx: 'couche', d: 0.4, id: 'tige' },
          { p: 'jack', x: 420, y: 404, s: 0.82, tient: 'baton', bras: 'haut', fx: 'saute' },
          { p: 'maman', x: 310, y: 406, s: 0.8, bras: 'haut' },
          { p: 'poule', x: 610, y: 410, s: 1.2 },
          { t: 'harpe', x: 670, y: 414, s: 0.8 },
          { t: 'notes', x: 690, y: 350, s: 1, fx: 'apparait', d: 1 },
        ],
      },
    ],
  });
})();
