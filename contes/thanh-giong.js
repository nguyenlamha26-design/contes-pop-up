// Thánh Gióng (légende vietnamienne de l'époque des rois Hùng)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'thanh-giong',
    groupe: 'viet',
    emoji: '🐎',
    couleur: '#8a4a2a',
    titre: T('Le Saint Gióng', 'Saint Gióng', 'Thánh Gióng'),
    resume: T(
      'Un enfant qui ne parlait pas devient un géant sur un cheval de fer pour sauver son pays, puis s’envole vers le ciel.',
      'A child who never spoke becomes a giant on an iron horse to save his country, then flies up into the sky.',
      'Cậu bé lên ba chưa biết nói bỗng vươn vai thành tráng sĩ, cưỡi ngựa sắt đánh tan giặc rồi bay về trời.',
    ),
    source: T('D’après la légende vietnamienne de l’époque des rois Hùng.', 'Adapted from the Vietnamese legend of the Hùng kings’ era.', 'Phỏng theo truyền thuyết Việt Nam thời các vua Hùng.'),
    morale: T(
      'Gióng grandit grâce au riz et aux légumes que tout le village lui apporte : sa force, c’est celle de tout un peuple uni. Et une fois la paix revenue, il ne demande ni or ni récompense.',
      'Gióng grows thanks to the rice and vegetables the whole village brings him: his strength is the strength of a whole people united. And once peace returns, he asks for neither gold nor reward.',
      'Gióng lớn lên nhờ cơm gạo cả làng góp lại: sức mạnh của Gióng là sức mạnh của cả dân tộc đoàn kết. Đánh giặc xong, Gióng không màng danh lợi, lặng lẽ bay về trời.',
    ),
    persos: {
      be: { t: 'perso', habit: '#d9b48a', bas: '#9b7a52', coiffure: 'touffe', cheveux: '#1a1414', s: 0.6 },
      giong: { t: 'perso', habit: '#6b7078', bas: '#3d4147', cape: '#b8322a', coiffure: 'chignon', cheveux: '#1a1414', chapeau: 'casque', ceinture: '#c9a227', tient: 'baton' },
      me: { t: 'perso', robe: true, habit: '#7a5a3a', robe2: '#5b4630', coiffure: 'chignon', cheveux: '#3b2a20', chapeau: 'khan', khan: '#3d2a1a' },
      sugia: { t: 'perso', robe: true, habit: '#b8322a', robe2: '#e8b93b', coiffure: 'court', cheveux: '#1a1414', chapeau: 'mu-vua' },
      dan: { t: 'perso', habit: '#8a6a4a', bas: '#5b4630', coiffure: 'court', chapeau: 'nonla' },
      ngua: { t: 'cheval', c: '#5a5f66', feu: true, selle: '#b8322a' },
    },
    scenes: [
      {
        id: 'cau-be',
        lieu: T('Le village de Phù Đổng', 'The village of Phù Đổng', 'Làng Phù Đổng'),
        titre: T('L’enfant qui ne parlait pas', 'The boy who did not speak', 'Cậu bé không biết nói'),
        texte: T(
          'À trois ans, Gióng ne parle pas et ne marche pas. Mais quand le messager du roi passe, il dit ses premiers mots.',
          'At three, Gióng neither speaks nor walks. But when the king’s messenger passes by, he says his first words.',
          'Lên ba tuổi, Gióng vẫn không biết nói, biết cười. Nhưng khi sứ giả của vua đi qua, cậu bỗng cất tiếng nói.',
        ),
        recit: T(
          'Au temps du sixième roi Hùng, au village de Phù Đổng, vivait un vieux couple qui eut enfin un fils. Mais l’enfant, à trois ans, ne parlait pas, ne riait pas et restait couché là où on le posait. Un jour, l’armée des envahisseurs Ân menaça le pays, et le roi envoya des messagers chercher des héros. En entendant le messager, l’enfant dit soudain à sa mère : « Maman, fais entrer le messager. » Puis il lui déclara : « Dites au roi de me forger un cheval de fer, une armure de fer et un bâton de fer, et je chasserai l’ennemi. »',
          'In the time of the sixth Hùng king, in the village of Phù Đổng, lived an old couple who at last had a son. But at three years old the child did not speak or laugh, and stayed lying wherever he was put down. One day the army of the Ân invaders threatened the land, and the king sent messengers to look for heroes. Hearing the messenger, the child suddenly said to his mother: “Mother, invite the messenger in.” Then he told him: “Ask the king to forge me an iron horse, iron armour and an iron staff, and I will drive out the enemy.”',
          'Vào đời Hùng Vương thứ sáu, ở làng Phù Đổng có hai vợ chồng ông lão mãi mới sinh được một cậu con trai. Nhưng lạ thay, đứa trẻ lên ba vẫn không biết nói, biết cười, đặt đâu nằm đấy. Bấy giờ giặc Ân đến xâm phạm bờ cõi, nhà vua sai sứ giả đi khắp nơi tìm người tài giỏi cứu nước. Nghe tiếng sứ giả, đứa bé bỗng cất tiếng nói: “Mẹ ra mời sứ giả vào đây.” Rồi cậu bảo sứ giả: “Ông về tâu với vua sắm cho ta một con ngựa sắt, một cái roi sắt và một tấm áo giáp sắt, ta sẽ phá tan lũ giặc này.”',
        ),
        pistes: T(
          ['Quels sont les premiers mots de Gióng ?', 'Que demande-t-il au roi ?'],
          ['What are Gióng’s first words?', 'What does he ask the king for?'],
          ['Câu nói đầu tiên của Gióng là gì?', 'Gióng xin nhà vua những gì?'],
        ),
        action: {
          label: T('Faire parler l’enfant', 'Make the child speak', 'Gióng cất tiếng nói'),
          aide: T('Touche le petit Gióng.', 'Touch little Gióng.', 'Chạm vào bé Gióng.'),
        },
        decor: { ciel: 'jour', fond: ['bambous', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'maisonviet', x: 260, y: 352, s: 0.75 },
          { p: 'me', x: 330, y: 404, s: 0.95 },
          { p: 'be', x: 400, y: 410, s: 0.6, fx: 'saute', d: 0.3 },
          { t: 'bulle', x: 420, y: 330, txt: T('Maman, fais entrer le messager !', 'Mother, let the messenger in!', 'Mẹ ra mời sứ giả vào đây!'), fx: 'apparait', d: 0.3 },
          { p: 'sugia', x: 540, y: 406, s: 1, f: 1, bouche: 'o' },
          { t: 'cheval', x: 650, y: 404, s: 0.65, f: 1, c: '#a0683a', selle: '#b8322a' },
        ],
      },
      {
        id: 'lon-nhanh',
        lieu: T('La cour de la maison', 'The courtyard of the house', 'Sân nhà Gióng'),
        titre: T('Il grandit à vue d’œil', 'He grows before their eyes', 'Lớn nhanh như thổi'),
        texte: T(
          'Gióng mange tant que ses vêtements craquent. Tout le village apporte du riz pour le nourrir.',
          'Gióng eats so much that his clothes burst. The whole village brings rice to feed him.',
          'Gióng ăn bao nhiêu cũng không no, áo vừa mặc đã chật. Cả làng góp gạo nuôi Gióng.',
        ),
        recit: T(
          'Depuis ce jour, l’enfant grandit à vue d’œil. Il mangeait des marmites entières de riz, et ses vêtements devenaient trop petits aussitôt qu’on les cousait. Ses vieux parents ne pouvaient plus le nourrir. Alors tous les voisins du village apportèrent du riz, des légumes et des courges, heureux d’aider celui qui allait sauver le pays. Gióng devenait plus grand et plus fort chaque jour.',
          'From that day on, the child grew before their very eyes. He ate whole pots of rice, and his clothes became too small as soon as they were sewn. His old parents could no longer feed him. So all the neighbours in the village brought rice, vegetables and squash, happy to help the one who was going to save the country. Gióng grew taller and stronger every day.',
          'Từ hôm đó, chú bé lớn nhanh như thổi. Cơm ăn mấy cũng không no, áo vừa mặc xong đã căng đứt chỉ. Hai vợ chồng ông lão làm lụng không đủ nuôi con. Bà con làng xóm vui lòng góp gạo, rau, bầu bí nuôi chú bé, ai cũng mong chú giết giặc cứu nước. Gióng mỗi ngày một cao lớn, khỏe mạnh.',
        ),
        pistes: T(
          ['Pourquoi tout le village aide-t-il à nourrir Gióng ?', 'Que représente le riz du village, à ton avis ?'],
          ['Why does the whole village help feed Gióng?', 'What do you think the village rice stands for?'],
          ['Vì sao cả làng góp gạo nuôi Gióng?', 'Theo em, nồi cơm của cả làng tượng trưng cho điều gì?'],
        ),
        action: {
          label: T('Apporter le riz du village', 'Bring the village rice', 'Góp gạo nuôi Gióng'),
          aide: T('Regarde Gióng grandir !', 'Watch Gióng grow!', 'Xem Gióng lớn lên kìa!'),
        },
        decor: { ciel: 'jour', fond: ['bambous'], sol: 'sable' },
        elements: [
          { t: 'maisonviet', x: 600, y: 352, s: 0.7 },
          { p: 'giong', x: 400, y: 410, s: 0.7, chapeau: null, cape: null, tient: null, habit: '#d9b48a', bas: '#9b7a52', fx: 'grandit' },
          { t: 'feu', x: 300, y: 412, s: 1 },
          { t: 'panier', x: 300, y: 386, s: 1.2 },
          { p: 'dan', x: 180, y: 406, s: 0.85, tient: 'panier', fx: 'arrive-g', d: 0.2 },
          { p: 'me', x: 240, y: 404, s: 0.85, habit: '#4a6a8a', tient: 'panier', fx: 'arrive-g', d: 0.4 },
          { p: 'dan', x: 520, y: 406, s: 0.85, habit: '#7a3b22', f: 1, tient: 'panier', fx: 'arrive-d', d: 0.6 },
          { t: 'etincelles', x: 400, y: 310, s: 1.4, fx: 'apparait', d: 1 },
        ],
      },
      {
        id: 'ngua-sat',
        lieu: T('Devant la maison, au matin', 'Outside the house, in the morning', 'Trước sân, buổi sáng'),
        titre: T('Le cheval de fer', 'The iron horse', 'Ngựa sắt phun lửa'),
        texte: T(
          'Les forgerons du roi apportent le cheval, l’armure et le bâton de fer. Gióng s’étire et devient un géant.',
          'The king’s blacksmiths bring the horse, the armour and the iron staff. Gióng stretches and becomes a giant.',
          'Thợ rèn của vua mang ngựa sắt, áo giáp sắt, roi sắt đến. Gióng vươn vai thành tráng sĩ.',
        ),
        recit: T(
          'Quand l’ennemi atteignit le pied du mont Trâu, les forgerons du roi apportèrent ce que Gióng avait demandé. Gióng se leva, s’étira, et devint d’un coup un géant de plus de dix pieds. Il revêtit l’armure de fer, prit le bâton de fer et sauta sur le cheval. Aussitôt, le cheval de fer hennit et cracha des flammes. Gióng partit au galop vers le champ de bataille.',
          'When the enemy reached the foot of Mount Trâu, the king’s blacksmiths brought what Gióng had asked for. Gióng stood up, stretched, and suddenly became a giant more than ten feet tall. He put on the iron armour, took the iron staff and leapt onto the horse. At once the iron horse neighed and breathed out flames. Gióng galloped off towards the battlefield.',
          'Giặc đến chân núi Trâu, sứ giả đem ngựa sắt, roi sắt, áo giáp sắt đến. Chú bé vùng dậy, vươn vai một cái bỗng biến thành một tráng sĩ mình cao hơn trượng, oai phong lẫm liệt. Tráng sĩ mặc áo giáp, cầm roi, nhảy lên mình ngựa. Ngựa sắt hí vang, phun lửa. Tráng sĩ thúc ngựa phi thẳng đến nơi có giặc.',
        ),
        pistes: T(
          ['Que fait le cheval de fer quand Gióng monte dessus ?', 'Comment Gióng devient-il un géant ?'],
          ['What does the iron horse do when Gióng climbs on?', 'How does Gióng become a giant?'],
          ['Khi Gióng nhảy lên, ngựa sắt làm gì?', 'Gióng biến thành tráng sĩ như thế nào?'],
        ),
        action: {
          label: T('Réveiller le cheval de fer', 'Wake the iron horse', 'Ngựa sắt hí vang'),
          aide: T('Touche le cheval…', 'Touch the horse…', 'Chạm vào ngựa sắt…'),
        },
        decor: { ciel: 'aube', fond: ['montagnes'], sol: 'pierre' },
        elements: [
          { t: 'maisonviet', x: 170, y: 352, s: 0.6 },
          { p: 'ngua', x: 470, y: 408, s: 1.2, fx: 'tremble' },
          { p: 'giong', x: 330, y: 410, s: 1.35, fx: 'grandit', d: 0.2 },
          { p: 'me', x: 200, y: 404, s: 0.85, bras: 'haut' },
          { t: 'etincelles', x: 360, y: 300, s: 1.6, fx: 'apparait', d: 0.4, c: '#ffb52e' },
        ],
      },
      {
        id: 'nho-tre',
        lieu: T('Le champ de bataille', 'The battlefield', 'Chiến trường'),
        titre: T('Les bambous arrachés', 'The uprooted bamboo', 'Nhổ tre đánh giặc'),
        texte: T(
          'Le bâton de fer se brise. Gióng arrache alors des touffes de bambous pour chasser l’ennemi.',
          'The iron staff breaks. So Gióng pulls up clumps of bamboo to drive away the enemy.',
          'Roi sắt gãy, Gióng nhổ những cụm tre bên đường quật vào giặc.',
        ),
        recit: T(
          'Gióng fonça sur l’armée ennemie. Le cheval de fer crachait du feu, et le bâton de fer frappait sans relâche. Les ennemis tombaient comme des feuilles. Soudain, le bâton se brisa. Sans hésiter, Gióng arracha les touffes de bambous qui poussaient au bord du chemin et s’en servit pour combattre. Les envahisseurs, terrifiés, s’enfuirent en désordre.',
          'Gióng charged at the enemy army. The iron horse breathed fire, and the iron staff struck again and again. The enemies fell like leaves. Suddenly the staff broke. Without hesitating, Gióng pulled up the clumps of bamboo growing beside the road and used them to fight. The terrified invaders fled in disorder.',
          'Gióng xông thẳng vào quân giặc. Ngựa sắt phun lửa, roi sắt quật tới tấp, giặc chết như rạ. Bỗng roi sắt gãy. Không chút chần chừ, Gióng nhổ những cụm tre cạnh đường quật vào giặc. Giặc tan vỡ, chạy trốn tán loạn.',
        ),
        pistes: T(
          ['Que fait Gióng quand son bâton se brise ?', 'Que nous apprend ce geste ?'],
          ['What does Gióng do when his staff breaks?', 'What does this act teach us?'],
          ['Khi roi sắt gãy, Gióng đã làm gì?', 'Hành động ấy cho thấy điều gì?'],
        ),
        action: {
          label: T('Arracher les bambous', 'Pull up the bamboo', 'Nhổ bụi tre'),
          aide: T('Touche les bambous.', 'Touch the bamboo.', 'Chạm vào bụi tre.'),
        },
        decor: { ciel: 'soir', fond: ['montagnes'], sol: 'sable' },
        elements: [
          { t: 'arbre', k: 'bambou', x: 560, y: 400, s: 1, fx: 'vole-d', d: 0.4 },
          { t: 'arbre', k: 'bambou', x: 640, y: 396, s: 0.8, fx: 'vole-d', d: 0.7 },
          { p: 'ngua', x: 330, y: 408, s: 1.15 },
          { p: 'giong', x: 330, y: 340, s: 1.15, tient: 'baton', bras: 'haut', fx: 'saute' },
          { t: 'feu', x: 180, y: 410, s: 1 },
          { t: 'etincelles', x: 560, y: 300, s: 1.6, fx: 'apparait', d: 0.4, c: '#ffd34a' },
        ],
      },
      {
        id: 'bay-ve-troi',
        lieu: T('Le mont Sóc', 'Mount Sóc', 'Núi Sóc'),
        titre: T('L’envol vers le ciel', 'Flying up to the sky', 'Bay về trời'),
        texte: T(
          'La paix revenue, Gióng gravit le mont Sóc, ôte son armure et s’envole au ciel avec son cheval.',
          'With peace restored, Gióng climbs Mount Sóc, takes off his armour and flies up to the sky with his horse.',
          'Đánh tan giặc, Gióng phi ngựa lên đỉnh núi Sóc, cởi áo giáp sắt rồi cả người lẫn ngựa bay lên trời.',
        ),
        recit: T(
          'Quand le dernier ennemi eut quitté le pays, Gióng galopa jusqu’au sommet du mont Sóc. Là, il retira son armure de fer et la déposa sur la montagne. Puis, lentement, l’homme et son cheval s’élevèrent dans le ciel et disparurent dans les nuages. Le roi, reconnaissant, lui donna le titre de Phù Đổng Thiên Vương. On raconte que les bambous dorés et les étangs du village sont les traces laissées par le cheval de fer. Chaque printemps, on célèbre encore la fête de Gióng.',
          'When the last enemy had left the land, Gióng galloped to the top of Mount Sóc. There he took off his iron armour and laid it on the mountain. Then slowly man and horse rose into the sky and disappeared into the clouds. The grateful king gave him the title of Phù Đổng Thiên Vương. It is said that the golden bamboo and the village ponds are the marks left by the iron horse. Every spring, the festival of Gióng is still celebrated.',
          'Đánh giặc xong, Gióng phi ngựa lên đỉnh núi Sóc, một mình một ngựa. Đến nơi, tráng sĩ cởi áo giáp sắt để lại, rồi cả người lẫn ngựa từ từ bay lên trời. Nhớ công ơn, vua phong là Phù Đổng Thiên Vương và lập đền thờ ngay ở quê nhà. Người ta kể rằng những bụi tre đằng ngà, những ao hồ liên tiếp ở làng chính là dấu vết ngựa sắt để lại. Hằng năm, đến mùa xuân, làng mở hội Gióng.',
        ),
        pistes: T(
          ['Pourquoi Gióng ne reste-t-il pas pour recevoir des récompenses ?', 'Quelles traces Gióng a-t-il laissées ?'],
          ['Why doesn’t Gióng stay to receive rewards?', 'What traces did Gióng leave behind?'],
          ['Vì sao Gióng không ở lại nhận phần thưởng?', 'Gióng đã để lại những dấu tích gì?'],
        ),
        action: {
          label: T('S’envoler vers le ciel', 'Fly up to the sky', 'Bay về trời'),
          aide: T('Touche Gióng et son cheval.', 'Touch Gióng and his horse.', 'Chạm vào Gióng và ngựa sắt.'),
        },
        decor: { ciel: 'aube', fond: ['nuages', 'montagnes'], sol: 'herbe' },
        elements: [
          { t: 'montagne', x: 400, y: 410, s: 1, h: 120, l: 160 },
          { t: 'halo', x: 400, y: 290, s: 1.3, fx: 'apparait', d: 0.2 },
          { p: 'ngua', x: 400, y: 296, s: 0.9, fx: 'monte', d: 0.6 },
          { p: 'giong', x: 400, y: 240, s: 0.9, bras: 'haut', tient: null, fx: 'monte', d: 0.6 },
          { t: 'arbre', k: 'bambou', x: 170, y: 404, s: 0.8, c: '#e3c34a' },
          { t: 'arbre', k: 'bambou', x: 640, y: 404, s: 0.8 },
          { t: 'etincelles', x: 400, y: 200, s: 2, fx: 'apparait', d: 1 },
        ],
      },
    ],
  });
})();
