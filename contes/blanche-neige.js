// Blanche-Neige — Snow White — Bạch Tuyết (d'après les frères Grimm, 1812)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'blanche-neige',
    groupe: 'monde',
    emoji: '🍎',
    couleur: '#b8324a',
    titre: T('Blanche-Neige', 'Snow White', 'Bạch Tuyết'),
    resume: T(
      'Un miroir qui dit toujours la vérité, une forêt profonde, sept petits mineurs et une pomme empoisonnée.',
      'A mirror that always tells the truth, a deep forest, seven little miners and a poisoned apple.',
      'Chiếc gương luôn nói thật, khu rừng sâu, bảy chú lùn thợ mỏ và quả táo tẩm độc.',
    ),
    source: T('D’après le conte des frères Grimm (1812).', 'Adapted from the tale by the Brothers Grimm (1812).', 'Phỏng theo truyện của anh em Grimm (1812).'),
    morale: T(
      'La jalousie rend la reine cruelle et malheureuse, alors que la gentillesse de Blanche-Neige lui attire des amis partout où elle va. Et il vaut mieux se méfier des cadeaux d’un inconnu !',
      'Jealousy makes the queen cruel and unhappy, while Snow White’s kindness wins her friends wherever she goes. And it’s wise to be careful with gifts from strangers!',
      'Lòng đố kị khiến hoàng hậu độc ác và bất hạnh, còn sự hiền hậu giúp Bạch Tuyết có bạn bè ở khắp nơi. Và hãy cẩn thận với quà của người lạ nhé!',
    ),
    persos: {
      bn: { t: 'perso', robe: true, habit: '#2f5fb0', robe2: '#f2d34a', manches: '#d6283a', coiffure: 'court', cheveux: '#1a1414', peau: '#fbe4d2', chapeau: 'fleur' },
      reine: { t: 'perso', robe: true, habit: '#4a1f6b', robe2: '#2b123f', cape: '#2b123f', coiffure: 'chignon', cheveux: '#1a1414', chapeau: 'couronne' },
      vieille: { t: 'perso', robe: true, habit: '#3d2f4a', robe2: '#2b2236', chapeau: 'capuche', capuche: '#2b2236', coiffure: 'chauve', peau: '#e5c7a8', tient: 'panier', bras: 'tendu' },
      chasseur: { t: 'perso', habit: '#5b7a3a', bas: '#4a3a24', coiffure: 'court', cheveux: '#6b4226', barbe: '#6b4226', chapeau: 'bonnet', bonnet: '#3f5a2a' },
      prince: { t: 'perso', habit: '#8a2f3f', bas: '#f2f2f2', cape: '#2f4fa0', chapeau: 'couronne', coiffure: 'court', cheveux: '#3b2a20' },
      nain: { t: 'perso', habit: '#c0612b', bas: '#5b3a1e', chapeau: 'bonnet', barbe: '#f2f2f2', coiffure: 'chauve', s: 0.55 },
    },
    scenes: [
      {
        id: 'le-miroir',
        lieu: T('La chambre de la reine', 'The queen’s chamber', 'Phòng của hoàng hậu'),
        titre: T('Le miroir magique', 'The magic mirror', 'Chiếc gương thần'),
        texte: T(
          'La reine demande chaque jour à son miroir qui est la plus belle. Un jour, il répond : Blanche-Neige.',
          'Every day the queen asks her mirror who is the fairest. One day it answers: Snow White.',
          'Ngày nào hoàng hậu cũng hỏi gương ai đẹp nhất. Một hôm, gương đáp: Bạch Tuyết.',
        ),
        recit: T(
          'Une reine avait une fille à la peau blanche comme la neige, aux joues rouges comme le sang et aux cheveux noirs comme l’ébène : on l’appela Blanche-Neige. La reine mourut, et le roi épousa une nouvelle femme, belle mais très orgueilleuse. Elle possédait un miroir magique et lui demandait chaque matin : « Miroir, mon beau miroir, qui est la plus belle du royaume ? » Un jour, le miroir répondit : « Blanche-Neige est mille fois plus belle que vous. » La reine devint verte de jalousie.',
          'A queen had a daughter with skin as white as snow, cheeks as red as blood and hair as black as ebony: she was named Snow White. The queen died, and the king married a new wife, beautiful but very proud. She owned a magic mirror and asked it every morning: “Mirror, mirror on the wall, who is the fairest of them all?” One day the mirror replied: “Snow White is a thousand times fairer than you.” The queen turned green with jealousy.',
          'Có một hoàng hậu sinh được cô con gái da trắng như tuyết, má đỏ như son, tóc đen như gỗ mun: người ta gọi cô là Bạch Tuyết. Hoàng hậu qua đời, nhà vua cưới vợ mới, xinh đẹp nhưng rất kiêu căng. Bà có một chiếc gương thần và sáng nào cũng hỏi: “Gương kia ngự ở trên tường, thế gian ai đẹp được dường như ta?” Một hôm, gương đáp: “Bạch Tuyết còn đẹp gấp nghìn lần bà.” Hoàng hậu tức giận, ghen tị đến tái mặt.',
        ),
        pistes: T(
          ['Que demande la reine à son miroir ?', 'Pourquoi devient-elle jalouse ?'],
          ['What does the queen ask her mirror?', 'Why does she become jealous?'],
          ['Hoàng hậu hỏi gương điều gì?', 'Vì sao hoàng hậu ghen tị?'],
        ),
        action: {
          label: T('Interroger le miroir', 'Ask the mirror', 'Hỏi gương thần'),
          aide: T('Touche le miroir pour qu’il parle.', 'Touch the mirror to make it speak.', 'Chạm vào gương để gương trả lời.'),
        },
        decor: { ciel: 'nuit', fond: ['interieur'], sol: 'pierre' },
        elements: [
          { t: 'fenetre', x: 190, y: 300, s: 0.85, lune: true },
          { t: 'miroir', x: 450, y: 404, s: 1.1, fx: 'brille' },
          { t: 'bulle', x: 520, y: 250, txt: T('Blanche-Neige est plus belle !', 'Snow White is fairer!', 'Bạch Tuyết đẹp hơn!'), fx: 'apparait', d: 0.8 },
          { p: 'reine', x: 330, y: 406, s: 1, fx: 'tremble', d: 1.6 },
          { t: 'chandelier', x: 620, y: 404, s: 0.8 },
        ],
      },
      {
        id: 'la-foret',
        lieu: T('La forêt profonde', 'The deep forest', 'Khu rừng sâu'),
        titre: T('Dans la forêt', 'Into the forest', 'Trốn vào rừng'),
        texte: T(
          'Le chasseur a pitié d’elle : « Cours, enfant, cache-toi dans la forêt ! »',
          'The huntsman takes pity on her: “Run, child, hide in the forest!”',
          'Người thợ săn thương tình: “Chạy đi cháu, hãy trốn vào rừng sâu!”',
        ),
        recit: T(
          'La reine appela un chasseur et lui ordonna d’emmener Blanche-Neige dans la forêt pour qu’elle ne revienne jamais. Mais le chasseur avait bon cœur. « Sauve-toi, pauvre enfant, lui dit-il, et ne reviens pas au château. » Blanche-Neige courut longtemps entre les arbres sombres, au milieu des cris des bêtes sauvages, qui pourtant ne lui firent aucun mal. Le soir, épuisée, elle aperçut une petite maison au fond des bois.',
          'The queen called a huntsman and ordered him to take Snow White into the forest so that she would never come back. But the huntsman had a kind heart. “Run away, poor child,” he told her, “and do not come back to the castle.” Snow White ran a long way among the dark trees, amid the cries of wild animals, which did her no harm. In the evening, exhausted, she saw a little house deep in the woods.',
          'Hoàng hậu gọi một người thợ săn, ra lệnh đưa Bạch Tuyết vào rừng để cô không bao giờ trở về. Nhưng người thợ săn có tấm lòng tốt. “Chạy đi, cô bé đáng thương, và đừng quay về lâu đài nữa”, bác nói. Bạch Tuyết chạy mãi giữa những hàng cây tối om, tiếng thú rừng kêu vang mà chẳng con nào làm hại cô. Chiều tối, kiệt sức, cô nhìn thấy một ngôi nhà nhỏ sâu trong rừng.',
        ),
        pistes: T(
          ['Pourquoi le chasseur laisse-t-il partir Blanche-Neige ?', 'Que trouve-t-elle au fond des bois ?'],
          ['Why does the huntsman let Snow White go?', 'What does she find deep in the woods?'],
          ['Vì sao người thợ săn tha cho Bạch Tuyết?', 'Sâu trong rừng, cô tìm thấy gì?'],
        ),
        action: {
          label: T('Courir dans la forêt', 'Run into the forest', 'Chạy vào rừng'),
          aide: T('Touche Blanche-Neige pour l’aider à fuir.', 'Touch Snow White to help her escape.', 'Chạm vào Bạch Tuyết để giúp cô chạy trốn.'),
        },
        decor: { ciel: 'soir', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'sapin', x: 130, y: 372, s: 1.1 },
          { t: 'arbre', k: 'sapin', x: 640, y: 368, s: 1.2 },
          { t: 'cabane', x: 600, y: 352, s: 0.55, lumiere: true },
          { p: 'chasseur', x: 220, y: 404, s: 1, bras: 'tendu' },
          { p: 'bn', x: 300, y: 408, s: 0.95, fx: 'marche-d' },
          { t: 'buisson', x: 460, y: 414, s: 1, z: 'avant' },
          { t: 'moineau', x: 400, y: 260, s: 1.2 },
        ],
      },
      {
        id: 'sept-nains',
        lieu: T('La maison des sept nains', 'The seven dwarfs’ cottage', 'Ngôi nhà của bảy chú lùn'),
        titre: T('Les sept nains', 'The seven dwarfs', 'Bảy chú lùn'),
        texte: T(
          'Sept petits mineurs rentrent du travail et trouvent Blanche-Neige endormie. Ils l’accueillent chez eux.',
          'Seven little miners come home from work and find Snow White asleep. They welcome her into their home.',
          'Bảy chú lùn thợ mỏ đi làm về, thấy Bạch Tuyết đang ngủ. Họ vui vẻ cho cô ở lại.',
        ),
        recit: T(
          'Dans la petite maison, tout était minuscule : sept petites assiettes, sept petites cuillères et sept petits lits. Blanche-Neige, fatiguée, s’endormit. Le soir, les sept nains qui creusaient la montagne pour trouver de l’or rentrèrent avec leurs lanternes. Ils furent émerveillés de la trouver là. « Si tu tiens notre maison, tu pourras rester avec nous », dirent-ils. Mais ils l’avertirent : « Méfie-toi de la reine, et n’ouvre à personne ! »',
          'In the little house everything was tiny: seven little plates, seven little spoons and seven little beds. Snow White, tired out, fell asleep. In the evening, the seven dwarfs who dug in the mountain for gold came home with their lanterns. They were amazed to find her there. “If you keep house for us, you may stay with us,” they said. But they warned her: “Beware of the queen, and open the door to no one!”',
          'Trong ngôi nhà nhỏ, mọi thứ đều bé xíu: bảy cái đĩa nhỏ, bảy cái thìa nhỏ và bảy chiếc giường nhỏ. Bạch Tuyết mệt quá, ngủ thiếp đi. Tối đến, bảy chú lùn đào vàng trong núi cầm đèn lồng trở về. Họ ngạc nhiên khi thấy cô. “Nếu cô giúp chúng tôi trông nhà, cô cứ ở lại đây”, họ nói. Nhưng họ dặn: “Hãy coi chừng hoàng hậu, đừng mở cửa cho ai cả!”',
        ),
        pistes: T(
          ['Combien de petits lits y a-t-il ?', 'Quel conseil les nains donnent-ils à Blanche-Neige ?'],
          ['How many little beds are there?', 'What advice do the dwarfs give Snow White?'],
          ['Trong nhà có bao nhiêu chiếc giường nhỏ?', 'Các chú lùn dặn Bạch Tuyết điều gì?'],
        ),
        action: {
          label: T('Faire rentrer les nains', 'Bring the dwarfs home', 'Gọi các chú lùn về'),
          aide: T('Compte-les : sont-ils bien sept ?', 'Count them: are there really seven?', 'Đếm thử xem: có đủ bảy chú không?'),
        },
        decor: { ciel: 'soir', fond: ['foret', 'collines'], sol: 'herbe' },
        elements: [
          { t: 'cabane', x: 420, y: 352, s: 0.9, lumiere: true },
          { p: 'bn', x: 430, y: 404, s: 0.95 },
          ...[0, 1, 2, 3, 4, 5, 6].map((k) => ({
            p: 'nain', x: 150 + k * 42 + (k > 3 ? 120 : 0), y: 404 + (k % 2) * 6, s: 0.52,
            habit: ['#c0612b', '#2f7a46', '#2f4fa0', '#8a2f8a', '#d6a12b', '#b8322a', '#2f8a8a'][k],
            bonnet: ['#8a2f2f', '#3f5a2a', '#1f3a7a', '#5a1f5a', '#a37819', '#7a1f18', '#1f5a5a'][k],
            fx: 'saute', d: k * 0.12,
          })),
          { t: 'lanterne', x: 180, y: 360, s: 0.8, c: '#f2b33d' },
        ],
      },
      {
        id: 'la-pomme',
        lieu: T('Devant la fenêtre de la maisonnette', 'At the cottage window', 'Bên cửa sổ ngôi nhà nhỏ'),
        titre: T('La pomme empoisonnée', 'The poisoned apple', 'Quả táo tẩm độc'),
        texte: T(
          'Déguisée en vieille marchande, la reine offre une belle pomme rouge. Blanche-Neige y croque…',
          'Disguised as an old peddler woman, the queen offers a lovely red apple. Snow White takes a bite…',
          'Hoàng hậu cải trang thành bà lão bán táo, mời một quả táo đỏ thật đẹp. Bạch Tuyết cắn thử…',
        ),
        recit: T(
          'Le miroir apprit à la reine que Blanche-Neige était vivante, chez les sept nains. Furieuse, la reine prépara une pomme à moitié empoisonnée : rouge et brillante d’un côté, blanche de l’autre. Déguisée en vieille paysanne, elle frappa à la fenêtre. « Je n’ai pas le droit d’ouvrir », dit Blanche-Neige. « Regarde, je mange la moitié blanche, et toi la rouge. » Blanche-Neige, rassurée, croqua dans la moitié rouge et tomba sans un souffle.',
          'The mirror told the queen that Snow White was alive, living with the seven dwarfs. Furious, the queen prepared an apple that was half poisoned: red and shiny on one side, white on the other. Disguised as an old peasant woman, she knocked at the window. “I’m not allowed to open the door,” said Snow White. “Look, I’ll eat the white half and you eat the red.” Reassured, Snow White bit into the red half and fell down without a breath.',
          'Gương thần cho hoàng hậu biết Bạch Tuyết vẫn còn sống ở nhà bảy chú lùn. Tức giận, mụ tẩm độc một nửa quả táo: nửa đỏ bóng đẹp đẽ, nửa trắng. Cải trang thành bà lão nhà quê, mụ gõ cửa sổ. “Cháu không được mở cửa đâu”, Bạch Tuyết nói. “Này, bà ăn nửa trắng, cháu ăn nửa đỏ nhé.” Yên tâm, Bạch Tuyết cắn một miếng nửa đỏ và ngã xuống bất tỉnh.',
        ),
        pistes: T(
          ['Comment la reine trompe-t-elle Blanche-Neige ?', 'Qu’aurais-tu fait à sa place ?'],
          ['How does the queen trick Snow White?', 'What would you have done in her place?'],
          ['Hoàng hậu đã lừa Bạch Tuyết bằng cách nào?', 'Nếu là Bạch Tuyết, em sẽ làm gì?'],
        ),
        action: {
          label: T('Croquer la pomme', 'Bite the apple', 'Cắn quả táo'),
          aide: T('Attention… c’est un piège !', 'Careful… it’s a trap!', 'Cẩn thận… đó là cái bẫy!'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'cabane', x: 520, y: 350, s: 0.9 },
          { p: 'vieille', x: 300, y: 406, s: 1 },
          { t: 'pomme', x: 360, y: 340, s: 1.2, fx: 'brille' },
          { p: 'bn', x: 420, y: 408, s: 0.95, f: 1, fx: 'couche', d: 1.4 },
          { t: 'buisson', x: 160, y: 412, s: 1.1, z: 'avant' },
          { t: 'moineau', x: 600, y: 220, s: 1.1, fx: 'vole-d', d: 1.4 },
        ],
      },
      {
        id: 'le-reveil',
        lieu: T('La clairière fleurie', 'The flowery clearing', 'Khoảng rừng đầy hoa'),
        titre: T('Le réveil', 'The awakening', 'Bạch Tuyết tỉnh lại'),
        texte: T(
          'Un prince passe par là. Quand ses serviteurs trébuchent, le morceau de pomme tombe : Blanche-Neige se réveille !',
          'A prince passes by. When his servants stumble, the piece of apple falls out: Snow White wakes up!',
          'Một hoàng tử đi ngang qua. Người hầu vấp ngã, miếng táo văng ra: Bạch Tuyết tỉnh lại!',
        ),
        recit: T(
          'Les nains pleurèrent longtemps. Ils placèrent Blanche-Neige dans un cercueil de verre, au sommet d’une colline, et veillèrent sur elle. Un jour, un prince passa et la trouva si belle qu’il demanda à l’emporter dans son château. Pendant le voyage, ses serviteurs trébuchèrent sur une racine. La secousse fit sortir le morceau de pomme de sa gorge, et Blanche-Neige ouvrit les yeux. « Où suis-je ? » demanda-t-elle. Le prince lui raconta tout, et ils célébrèrent leur mariage avec les sept nains.',
          'The dwarfs wept for a long time. They placed Snow White in a glass coffin on top of a hill and watched over her. One day a prince passed by and found her so beautiful that he asked to take her to his castle. On the way, his servants stumbled over a root. The jolt shook the piece of apple out of her throat, and Snow White opened her eyes. “Where am I?” she asked. The prince told her everything, and they celebrated their wedding with the seven dwarfs.',
          'Các chú lùn khóc thương mãi. Họ đặt Bạch Tuyết vào một cỗ quan tài bằng kính trên đỉnh đồi và thay nhau canh giữ. Một hôm, có hoàng tử đi qua, thấy cô đẹp quá liền xin đưa về lâu đài. Dọc đường, người hầu vấp phải rễ cây. Cú xóc làm miếng táo văng ra khỏi cổ họng, Bạch Tuyết mở mắt. “Tôi đang ở đâu thế này?” cô hỏi. Hoàng tử kể lại mọi chuyện, và họ tổ chức đám cưới cùng bảy chú lùn.',
        ),
        pistes: T(
          ['Qu’est-ce qui réveille Blanche-Neige ?', 'Qui invite-t-on au mariage ?'],
          ['What wakes Snow White up?', 'Who is invited to the wedding?'],
          ['Điều gì làm Bạch Tuyết tỉnh lại?', 'Ai được mời dự đám cưới?'],
        ),
        action: {
          label: T('Réveiller Blanche-Neige', 'Wake Snow White', 'Đánh thức Bạch Tuyết'),
          aide: T('Touche Blanche-Neige.', 'Touch Snow White.', 'Chạm vào Bạch Tuyết.'),
        },
        decor: { ciel: 'aube', fond: ['collines', 'foret'], sol: 'jardin' },
        elements: [
          { t: 'rosier', x: 140, y: 400, s: 0.9 },
          { p: 'bn', x: 380, y: 408, s: 1, fx: 'releve', d: 0.3 },
          { p: 'prince', x: 470, y: 406, s: 1, f: 1, bras: 'tendu' },
          ...[0, 1, 2].map((k) => ({ p: 'nain', x: 560 + k * 40, y: 408, s: 0.5, f: 1, habit: ['#2f7a46', '#d6a12b', '#2f4fa0'][k], fx: 'saute', d: 1.2 + k * 0.1 })),
          ...[0, 1, 2, 3].map((k) => ({ p: 'nain', x: 200 + k * 36, y: 410, s: 0.5, habit: ['#c0612b', '#8a2f8a', '#b8322a', '#2f8a8a'][k], fx: 'saute', d: 1.2 + k * 0.1 })),
          { t: 'coeur', x: 420, y: 290, s: 0.9, fx: 'apparait', d: 1.4 },
          { t: 'fleurs', x: 660, y: 412, s: 0.9, z: 'avant' },
        ],
      },
    ],
  });
})();
