// Cóc kiện trời — Le crapaud qui fit un procès au Ciel — The Toad Who Sued Heaven (conte populaire vietnamien)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'coc-kien-troi',
    groupe: 'viet',
    emoji: '🐸',
    couleur: '#7a8a3a',
    titre: T('Le crapaud qui fit un procès au Ciel', 'The Toad Who Sued Heaven', 'Cóc kiện trời'),
    resume: T(
      'La pluie ne tombe plus depuis des mois. Un petit crapaud décide de monter au ciel pour demander des comptes à l’Empereur de Jade !',
      'No rain has fallen for months. A little toad decides to climb up to heaven and demand an explanation from the Jade Emperor!',
      'Trời hạn hán đã lâu. Chú Cóc nhỏ bé quyết lên thiên đình kiện Ngọc Hoàng!',
    ),
    source: T('D’après le conte populaire vietnamien « Cóc kiện trời ».', 'Adapted from the Vietnamese folk tale “Cóc kiện trời”.', 'Phỏng theo truyện cổ tích Việt Nam.'),
    morale: T(
      'Même le plus petit peut se faire entendre s’il a du courage, de bonnes idées et des amis unis autour de lui. Depuis, quand le crapaud chante, la pluie arrive.',
      'Even the smallest can be heard if they have courage, good ideas and friends who stand together. Since then, when the toad sings, the rain comes.',
      'Dù nhỏ bé, nếu có lòng dũng cảm, mưu trí và biết đoàn kết thì cũng làm nên việc lớn. “Con cóc là cậu ông trời, hễ ai đánh nó thì trời đánh cho.”',
    ),
    persos: {
      coc: { t: 'crapaud' },
      ong: { t: 'ong' },
      cao: { t: 'loup', c: '#d9732b' },
      gau: { t: 'ours', c: '#3a2a22' },
      cop: { t: 'tigre' },
      ga: { t: 'coq' },
      ngocHoang: { t: 'perso', habit: '#f2c230', bas: '#c9a227', coiffure: 'chignon', chapeau: 'mu-vua', barbe: '#ffffff', cheveux: '#ffffff', ceinture: '#c0392b', cape: '#c0392b' },
      thanSet: { t: 'perso', habit: '#5b3fa0', bas: '#2c2450', coiffure: 'touffe', cheveux: '#e8452c', barbe: '#e8452c', tient: 'baton', cape: '#3b2a4a' },
      dan: { t: 'perso', habit: '#9b7a52', bas: '#5b4630', coiffure: 'court', chapeau: 'nonla' },
    },
    scenes: [
      {
        id: 'han-han',
        lieu: T('La terre desséchée', 'The parched land', 'Mặt đất khô cằn'),
        titre: T('La grande sécheresse', 'The great drought', 'Hạn hán'),
        texte: T(
          'Pas une goutte de pluie depuis des mois. Les rizières craquent, les animaux ont soif.',
          'Not a drop of rain for months. The rice fields crack, the animals are thirsty.',
          'Đã mấy tháng trời không một giọt mưa. Ruộng nứt nẻ, muông thú khát khô cổ.',
        ),
        recit: T(
          'Il y a très longtemps, la pluie cessa de tomber. Un mois passa, puis deux, puis trois. Les rivières s’asséchèrent, les rizières se fendirent, les arbres perdirent leurs feuilles. Les hommes et les animaux mouraient de soif. Au bord d’une mare desséchée vivait un petit crapaud. « L’Empereur de Jade nous a oubliés, dit-il. Je vais monter au ciel pour lui demander de faire pleuvoir ! » Tous les animaux se moquèrent de lui : « Toi, si petit ? »',
          'Long, long ago, the rain stopped falling. One month went by, then two, then three. Rivers dried up, rice fields cracked, trees lost their leaves. People and animals were dying of thirst. By a dried-up pond lived a little toad. “The Jade Emperor has forgotten us,” he said. “I am going up to heaven to ask him to make it rain!” All the animals laughed at him: “You, so small?”',
          'Ngày xửa ngày xưa, trời làm hạn hán. Một tháng, hai tháng, rồi ba tháng không có một giọt mưa. Sông suối cạn khô, ruộng đồng nứt nẻ, cây cỏ héo úa. Người và vật chết khát rất nhiều. Bên một cái ao khô, có chú Cóc nhỏ. Cóc bảo: “Ngọc Hoàng quên chúng ta rồi. Tôi sẽ lên trời kiện, bắt trời phải làm mưa!” Muông thú cười chê: “Nhỏ bé như anh mà đòi kiện trời ư?”',
        ),
        pistes: T(
          ['Que se passe-t-il quand il ne pleut plus ?', 'Pourquoi les animaux se moquent-ils du crapaud ?'],
          ['What happens when it stops raining?', 'Why do the animals laugh at the toad?'],
          ['Khi trời hạn hán, mọi vật ra sao?', 'Vì sao muông thú cười chê Cóc?'],
        ),
        action: {
          label: T('Le crapaud se décide', 'The toad makes up his mind', 'Cóc quyết tâm'),
          aide: T('En route vers le ciel !', 'Off to heaven!', 'Lên đường kiện trời!'),
        },
        decor: { ciel: 'soir', fond: ['desert'], sol: 'sable' },
        elements: [
          { t: 'arbre', x: 170, y: 384, s: 0.8, c: '#a89a5a' },
          { t: 'tache', x: 400, y: 412, s: 2.4, c: '#a8875a' },
          { p: 'coc', x: 400, y: 408, s: 1.2, bras: 'haut', fx: 'saute', id: 'coc' },
          { p: 'dan', x: 580, y: 404, s: 0.8, bouche: 'triste' },
          { t: 'bulle', x: 400, y: 300, txt: T('J’irai au ciel !', 'I’ll go to heaven!', 'Tôi sẽ kiện trời!'), fx: 'apparait', d: 0.4 },
          { t: 'herbe', x: 660, y: 418, s: 0.7, c: '#a89a5a', z: 'avant' },
        ],
      },
      {
        id: 'ket-ban',
        lieu: T('Le chemin du ciel', 'The road to heaven', 'Đường lên thiên đình'),
        titre: T('Les compagnons', 'The companions', 'Kết bạn dọc đường'),
        texte: T(
          'En chemin, le crapaud est rejoint par l’abeille, le renard, l’ours, le tigre et le coq.',
          'On the way, the toad is joined by the bee, the fox, the bear, the tiger and the rooster.',
          'Dọc đường, Cóc gặp Ong, Cáo, Gấu, Cọp và Gà. Tất cả cùng đi kiện trời.',
        ),
        recit: T(
          'Le crapaud se mit en route. En chemin, il rencontra une abeille assoiffée : « Je viens avec toi ! » Puis un renard, un ours, un tigre et un coq se joignirent à eux, car tous souffraient de la sécheresse. Arrivés aux portes du palais céleste, le crapaud organisa ses amis : « Coq, tu te perches sur le portail. Abeille, cache-toi derrière la porte. Renard, ours et tigre, restez près de l’entrée. Quand je vous appellerai, vous saurez quoi faire. »',
          'The toad set off. On the way he met a thirsty bee: “I’m coming with you!” Then a fox, a bear, a tiger and a rooster joined them, for all of them were suffering from the drought. When they reached the gates of the heavenly palace, the toad gave his friends their places: “Rooster, perch on the gate. Bee, hide behind the door. Fox, bear and tiger, stay near the entrance. When I call you, you’ll know what to do.”',
          'Cóc lên đường. Đi được một quãng, gặp Ong đang khát nước, Ong xin đi cùng. Rồi Cáo, Gấu, Cọp và Gà cũng nhập bọn, vì ai cũng khổ sở vì hạn hán. Đến cửa nhà trời, Cóc phân công: “Anh Gà đậu trên cột cổng. Chị Ong nấp sau cánh cửa. Anh Cáo, anh Gấu, anh Cọp nấp hai bên. Khi tôi gọi, các anh chị biết phải làm gì.”',
        ),
        pistes: T(
          ['Quels animaux accompagnent le crapaud ?', 'Pourquoi est-ce plus fort d’être ensemble ?'],
          ['Which animals go with the toad?', 'Why is it stronger to be together?'],
          ['Những con vật nào đi cùng Cóc?', 'Vì sao đi cùng nhau lại mạnh hơn?'],
        ),
        action: {
          label: T('Rassembler les amis', 'Gather the friends', 'Tập hợp bạn bè'),
          aide: T('Tous ensemble !', 'All together!', 'Cùng nhau lên đường!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'nuages'], sol: 'sable' },
        elements: [
          { p: 'coc', x: 160, y: 410, s: 1, fx: 'saute' },
          { p: 'ong', x: 230, y: 340, s: 1.6, fx: 'arrive-d', anim: 'plane' },
          { p: 'cao', x: 300, y: 408, s: 0.7, fx: 'arrive-d', d: 0.2 },
          { p: 'gau', x: 420, y: 406, s: 0.8, fx: 'arrive-d', d: 0.4 },
          { p: 'cop', x: 540, y: 408, s: 0.72, fx: 'arrive-d', d: 0.6 },
          { p: 'ga', x: 650, y: 410, s: 1.3, fx: 'arrive-d', d: 0.8 },
        ],
      },
      {
        id: 'danh-trong',
        lieu: T('Les portes du ciel', 'The gates of heaven', 'Cổng thiên đình'),
        titre: T('Boum ! Le tambour céleste', 'Boom! The heavenly drum', 'Đánh trống kiện trời'),
        texte: T(
          'Le crapaud frappe le grand tambour du ciel : boum, boum, boum ! L’Empereur de Jade est furieux.',
          'The toad beats the great drum of heaven: boom, boom, boom! The Jade Emperor is furious.',
          'Cóc nghiến răng đánh ba hồi trống: tùng, tùng, tùng! Ngọc Hoàng nổi giận.',
        ),
        recit: T(
          'Devant le palais se trouvait un énorme tambour. Le crapaud sauta dessus et frappa trois grands coups : boum, boum, boum ! Tout le palais céleste trembla. L’Empereur de Jade, dérangé dans sa sieste, se mit en colère : « Qui ose faire tant de bruit ? » Ses serviteurs ouvrirent la porte et virent… un petit crapaud tout ridé. « Chassez-le ! » ordonna l’Empereur. Il envoya d’abord des poules, mais le renard les fit fuir. Puis il envoya un chien, mais l’ours s’en occupa.',
          'In front of the palace stood an enormous drum. The toad jumped on it and struck three great blows: boom, boom, boom! The whole heavenly palace shook. The Jade Emperor, disturbed during his nap, grew angry: “Who dares make such a noise?” His servants opened the door and saw… a wrinkled little toad. “Chase him away!” ordered the Emperor. First he sent some hens, but the fox scared them off. Then he sent a dog, but the bear took care of it.',
          'Trước cửa nhà trời có một cái trống to. Cóc nhảy lên, nghiến răng đánh ba hồi trống: tùng, tùng, tùng! Cả thiên đình rung chuyển. Ngọc Hoàng đang ngủ trưa, bực mình quát: “Đứa nào dám làm ầm ĩ thế?” Lính mở cửa ra, chỉ thấy một chú Cóc da sần sùi. Ngọc Hoàng ra lệnh: “Đuổi nó đi!” Trời sai Gà ra mổ Cóc, nhưng Cáo nhảy ra vồ Gà. Trời sai Chó ra bắt Cáo, Gấu liền xông ra quật Chó.',
        ),
        pistes: T(
          ['Comment le crapaud attire-t-il l’attention ?', 'Comment ses amis le protègent-ils ?'],
          ['How does the toad get attention?', 'How do his friends protect him?'],
          ['Cóc làm cách nào để trời phải chú ý?', 'Các bạn đã bảo vệ Cóc ra sao?'],
        ),
        action: {
          label: T('Frapper le tambour', 'Beat the drum', 'Đánh trống'),
          aide: T('Boum ! Boum ! Boum !', 'Boom! Boom! Boom!', 'Tùng! Tùng! Tùng!'),
        },
        decor: { ciel: 'palais', fond: ['nuages'], sol: 'marbre' },
        elements: [
          { t: 'dinh', x: 520, y: 360, s: 0.9, toit: '#f2c230', mur: '#c0392b' },
          { t: 'trong', x: 260, y: 412, s: 1.4, fx: 'tremble', id: 'trong' },
          { p: 'coc', x: 260, y: 334, s: 0.9, bras: 'haut', fx: 'saute' },
          { t: 'etincelles', x: 260, y: 300, s: 1.6, fx: 'apparait', d: 0.2 },
          { p: 'gau', x: 400, y: 406, s: 0.78 },
          { p: 'cao', x: 660, y: 410, s: 0.66, f: 1 },
          { t: 'bulle', x: 520, y: 220, txt: T('Qui fait ce bruit ?', 'Who’s making that noise?', 'Ai làm ầm ĩ thế?'), fx: 'apparait', d: 0.8 },
        ],
      },
      {
        id: 'than-set',
        lieu: T('Le palais céleste', 'The heavenly palace', 'Thiên đình'),
        titre: T('Le dieu du Tonnerre', 'The Thunder God', 'Thần Sét'),
        texte: T(
          'L’Empereur envoie le dieu du Tonnerre. Le coq, l’abeille et le tigre l’arrêtent !',
          'The Emperor sends the Thunder God. The rooster, the bee and the tiger stop him!',
          'Ngọc Hoàng sai Thần Sét ra trị Cóc. Gà, Ong và Cọp cùng xông ra!',
        ),
        recit: T(
          'Furieux, l’Empereur de Jade envoya le terrible dieu du Tonnerre, avec sa hache étincelante. Mais au moment où il sortit, le coq lui sauta à la tête et lui piqua les yeux, l’abeille lui piqua le nez, et le tigre bondit en rugissant. Le dieu du Tonnerre, aveuglé, trébucha et tomba de tout son long. « Pitié ! Laissez-moi ! » cria-t-il. Le crapaud dit alors calmement : « Nous ne voulons pas nous battre. Nous voulons seulement parler à l’Empereur. »',
          'Furious, the Jade Emperor sent the terrible Thunder God, with his sparkling axe. But just as he came out, the rooster jumped on his head and pecked his eyes, the bee stung his nose, and the tiger leapt out roaring. The Thunder God, blinded, stumbled and fell flat on his face. “Mercy! Let me go!” he cried. Then the toad said calmly: “We don’t want to fight. We only want to speak to the Emperor.”',
          'Ngọc Hoàng tức giận, sai Thần Sét cầm lưỡi tầm sét ra trị tội Cóc. Thần Sét vừa bước ra, Gà bay lên mổ vào mắt, Ong đốt vào mặt, Cọp nhảy xổ ra gầm vang. Thần Sét hoa mắt, vấp ngã sóng soài. “Tha cho ta!” Thần Sét kêu lên. Cóc bình tĩnh nói: “Chúng tôi không muốn đánh nhau. Chúng tôi chỉ muốn gặp Ngọc Hoàng.”',
        ),
        pistes: T(
          ['Comment chaque animal aide-t-il ?', 'Pourquoi le crapaud dit-il qu’il ne veut pas se battre ?'],
          ['How does each animal help?', 'Why does the toad say he doesn’t want to fight?'],
          ['Mỗi con vật đã giúp Cóc thế nào?', 'Vì sao Cóc nói không muốn đánh nhau?'],
        ),
        action: {
          label: T('À l’attaque, les amis !', 'Go, friends!', 'Các bạn ơi, xông lên!'),
          aide: T('Le dieu du Tonnerre tombe !', 'The Thunder God falls!', 'Thần Sét ngã nhào!'),
        },
        decor: { ciel: 'orage', fond: ['nuages'], sol: 'marbre' },
        elements: [
          { p: 'thanSet', x: 400, y: 404, s: 0.95, bras: 'haut', fx: 'couche', d: 1, id: 'thanSet' },
          { t: 'eclair', x: 470, y: 300, s: 0.5, fx: 'disparait', d: 0.8 },
          { p: 'ga', x: 380, y: 300, s: 1.2, fx: 'arrive-g' },
          { p: 'ong', x: 450, y: 300, s: 1.8, fx: 'arrive-d', d: 0.2, anim: 'plane' },
          { p: 'cop', x: 590, y: 408, s: 0.78, fx: 'saute', d: 0.4 },
          { p: 'coc', x: 200, y: 412, s: 1, bras: 'haut' },
        ],
      },
      {
        id: 'mua-xuong',
        lieu: T('Le village sous la pluie', 'The village in the rain', 'Làng quê đón mưa'),
        titre: T('La pluie revient', 'The rain returns', 'Mưa về'),
        texte: T(
          '« Quand tu voudras la pluie, chante, et je l’enverrai ! » promet l’Empereur. Il pleut enfin !',
          '“Whenever you want rain, sing, and I will send it!” promises the Emperor. At last it rains!',
          '“Từ nay hễ cậu Cóc nghiến răng là ta cho mưa ngay!” Ngọc Hoàng hứa. Mưa đổ xuống!',
        ),
        recit: T(
          'L’Empereur de Jade, impressionné par le courage du petit crapaud, le fit entrer. Le crapaud expliqua que la terre mourait de soif. L’Empereur comprit qu’il avait oublié son travail. Il appela le dieu de la Pluie, qui ouvrit aussitôt les nuages. Puis il dit au crapaud : « Désormais, quand la terre aura soif, tu n’auras qu’à chanter, et j’enverrai la pluie. » Quand le crapaud redescendit, la pluie tombait à verse. Les hommes dansaient, les rizières reverdissaient. Et aujourd’hui encore, quand les crapauds chantent, la pluie n’est jamais loin.',
          'The Jade Emperor, impressed by the little toad’s courage, invited him in. The toad explained that the earth was dying of thirst. The Emperor realized he had forgotten his duty. He called the God of Rain, who opened the clouds at once. Then he said to the toad: “From now on, whenever the earth is thirsty, just sing, and I will send rain.” When the toad came back down, the rain was pouring. People were dancing, and the rice fields turned green again. And even today, when toads sing, rain is never far away.',
          'Ngọc Hoàng nể phục chú Cóc gan dạ, cho mời vào. Cóc tâu rằng hạ giới hạn hán, muôn loài chết khát. Ngọc Hoàng nhận ra mình đã lơ là, liền sai Thần Mưa làm mưa ngay. Ngài còn dặn: “Từ nay, hễ thấy cậu Cóc nghiến răng là ta cho mưa xuống.” Cóc về đến hạ giới thì mưa đã ào ào. Người người reo hò, ruộng đồng xanh tươi trở lại. Từ đó, dân gian có câu: “Con cóc là cậu ông trời, hễ ai đánh nó thì trời đánh cho.”',
        ),
        pistes: T(
          ['Que promet l’Empereur de Jade ?', 'Que se passe-t-il au village ?'],
          ['What does the Jade Emperor promise?', 'What happens in the village?'],
          ['Ngọc Hoàng đã hứa điều gì với Cóc?', 'Làng quê thay đổi ra sao khi có mưa?'],
        ),
        action: {
          label: T('Faire pleuvoir', 'Make it rain', 'Mưa xuống'),
          aide: T('Enfin la pluie !', 'Rain at last!', 'Mưa rồi! Mưa rồi!'),
        },
        decor: { ciel: 'orage', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'pluie', x: 400, y: 300, s: 1.6, fx: 'apparait' },
          { p: 'ngocHoang', x: 160, y: 250, s: 0.6, bras: 'tendu' },
          { t: 'nuage', x: 160, y: 270, s: 1.2, o: 0.9, z: 'avant' },
          { p: 'coc', x: 360, y: 410, s: 1.1, bras: 'haut', fx: 'saute' },
          { p: 'dan', x: 480, y: 404, s: 0.8, bras: 'haut', fx: 'saute', d: 0.3 },
          { p: 'dan', x: 580, y: 406, s: 0.76, habit: '#5b8fd6', bras: 'haut', fx: 'saute', d: 0.5 },
          { t: 'lua', x: 660, y: 416, s: 1, fx: 'grandit', d: 0.6 },
          { t: 'lua', x: 260, y: 418, s: 0.9, fx: 'grandit', d: 0.8 },
        ],
      },
    ],
  });
})();
