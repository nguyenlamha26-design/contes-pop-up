// Le Petit Chaperon rouge — Little Red Riding Hood — Cô bé quàng khăn đỏ (d'après Perrault et les frères Grimm)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'chaperon-rouge',
    groupe: 'monde',
    emoji: '🧺',
    couleur: '#c0392b',
    titre: T('Le Petit Chaperon rouge', 'Little Red Riding Hood', 'Cô bé quàng khăn đỏ'),
    resume: T(
      'Une petite fille traverse la forêt pour porter une galette à sa grand-mère… mais un loup rusé l’a devancée.',
      'A little girl crosses the forest to bring a cake to her grandmother… but a cunning wolf gets there first.',
      'Cô bé mang bánh qua rừng đến thăm bà… nhưng con sói gian ác đã đến trước.',
    ),
    source: T('D’après Charles Perrault et les frères Grimm.', 'Adapted from Charles Perrault and the Brothers Grimm.', 'Phỏng theo Charles Perrault và anh em nhà Grimm.'),
    morale: T(
      'On ne parle pas aux inconnus et on ne quitte pas le chemin. Écouter les conseils des grands, c’est se protéger.',
      'Don’t talk to strangers and don’t leave the path. Listening to grown-ups’ advice keeps you safe.',
      'Không nói chuyện với người lạ, không rời khỏi đường đi. Nghe lời người lớn là tự bảo vệ mình.',
    ),
    persos: {
      chaperon: { t: 'perso', robe: true, habit: '#c0392b', robe2: '#f3e6c8', coiffure: 'tresse', cheveux: '#8a5a33', chapeau: 'capuche', capuche: '#c0392b' },
      maman: { t: 'perso', robe: true, habit: '#5a7bb0', robe2: '#f3efe4', coiffure: 'chignon', cheveux: '#8a5a33' },
      mere: { t: 'perso', robe: true, habit: '#8e6fb0', robe2: '#f3efe4', coiffure: 'chignon', cheveux: '#e6e6e6', chapeau: 'bonnet', bonnet: '#f6f0e6' },
      chasseur: { t: 'perso', habit: '#3f7d3a', bas: '#6b4226', coiffure: 'court', cheveux: '#5a3a22', barbe: '#5a3a22', chapeau: 'khan', khan: '#6b4226', tient: 'baton' },
      loup: { t: 'loup' },
    },
    scenes: [
      {
        id: 'la-galette',
        lieu: T('Devant la maison', 'In front of the house', 'Trước cửa nhà'),
        titre: T('La galette', 'The cake', 'Chiếc bánh'),
        texte: T(
          'Maman donne au Petit Chaperon rouge un panier pour sa grand-mère malade.',
          'Mother gives Little Red Riding Hood a basket for her sick grandmother.',
          'Mẹ đưa cho cô bé quàng khăn đỏ một giỏ bánh mang sang cho bà đang ốm.',
        ),
        recit: T(
          'Il était une fois une petite fille que tout le monde aimait. Sa grand-mère lui avait cousu un joli capuchon rouge, et on l’appela le Petit Chaperon rouge. Un matin, sa maman lui dit : « Ta grand-mère est malade. Porte-lui cette galette et ce petit pot de beurre. Reste bien sur le chemin et ne parle à personne ! » La petite fille promit et partit en chantant.',
          'Once upon a time, there was a little girl everyone loved. Her grandmother had sewn her a pretty red hood, so everyone called her Little Red Riding Hood. One morning, her mother said: “Your grandmother is ill. Take her this cake and this little pot of butter. Stay on the path and don’t talk to anyone!” The little girl promised and set off singing.',
          'Ngày xưa, có một cô bé ai cũng yêu quý. Bà ngoại may cho cô chiếc mũ trùm màu đỏ rất xinh, nên mọi người gọi cô là cô bé quàng khăn đỏ. Một buổi sáng, mẹ bảo: “Bà đang ốm. Con mang chiếc bánh và hũ bơ này sang cho bà nhé. Nhớ đi đúng đường và đừng nói chuyện với ai!” Cô bé hứa rồi vừa đi vừa hát.',
        ),
        pistes: T(
          ['Que contient le panier ?', 'Quels conseils maman donne-t-elle ?'],
          ['What is in the basket?', 'What advice does mother give?'],
          ['Trong giỏ có gì?', 'Mẹ dặn cô bé điều gì?'],
        ),
        action: {
          label: T('Remplir le panier', 'Fill the basket', 'Xếp bánh vào giỏ'),
          aide: T('Regarde la galette apparaître.', 'Watch the cake appear.', 'Xem chiếc bánh hiện ra nhé.'),
        },
        decor: { ciel: 'jour', fond: ['collines', 'foret'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 220, y: 350, s: 0.72 },
          { p: 'maman', x: 340, y: 400, s: 0.82, bras: 'tendu' },
          { p: 'chaperon', x: 440, y: 404, s: 0.72 },
          { t: 'panier', x: 400, y: 380, s: 0.9, fx: 'apparait' },
          { t: 'coeur', x: 390, y: 290, s: 0.9, fx: 'eleve', d: 0.6 },
          { t: 'arbre', x: 620, y: 380, s: 0.8 },
          { t: 'fleurs', x: 540, y: 412, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'le-loup',
        lieu: T('Dans la forêt', 'In the forest', 'Trong rừng'),
        titre: T('La rencontre', 'The meeting', 'Gặp sói'),
        texte: T(
          'Dans le bois, un loup s’approche : « Où vas-tu, petite ? »',
          'In the woods, a wolf comes closer: “Where are you going, little one?”',
          'Trong rừng, một con sói lại gần: “Cháu đi đâu đấy?”',
        ),
        recit: T(
          'Dans la forêt, le Petit Chaperon rouge rencontra un loup. Il avait très faim, mais des bûcherons travaillaient tout près et il n’osa pas la manger. « Où vas-tu donc ? » demanda-t-il d’une voix douce. La petite fille, qui ne savait pas qu’il est dangereux de parler à un loup, répondit : « Chez ma grand-mère, dans la maison au bout du bois. » « Regarde ces jolies fleurs, cueilles-en un bouquet ! » dit le loup. Et pendant qu’elle cueillait les fleurs, il courut tout droit chez la grand-mère.',
          'In the forest, Little Red Riding Hood met a wolf. He was very hungry, but woodcutters were working nearby, so he did not dare eat her. “Where are you going?” he asked in a gentle voice. The little girl, who did not know it is dangerous to talk to a wolf, answered: “To my grandmother’s, in the house at the end of the woods.” “Look at these pretty flowers, pick a bunch!” said the wolf. And while she picked flowers, he ran straight to the grandmother’s house.',
          'Trong rừng, cô bé gặp một con sói. Sói đói lắm, nhưng gần đó có mấy bác tiều phu nên nó không dám ăn thịt cô. Sói hỏi bằng giọng ngọt ngào: “Cháu đi đâu đấy?” Cô bé không biết nói chuyện với sói là nguy hiểm, liền đáp: “Cháu sang nhà bà, ở cuối khu rừng ạ.” Sói bảo: “Nhìn những bông hoa đẹp kia kìa, hái một bó tặng bà đi!” Trong lúc cô bé mải hái hoa, sói chạy thẳng đến nhà bà.',
        ),
        pistes: T(
          ['Pourquoi le loup ne mange-t-il pas la fillette tout de suite ?', 'Quelle erreur fait le Petit Chaperon rouge ?'],
          ['Why doesn’t the wolf eat the girl straight away?', 'What mistake does Little Red Riding Hood make?'],
          ['Vì sao sói không ăn thịt cô bé ngay?', 'Cô bé đã mắc sai lầm gì?'],
        ),
        action: {
          label: T('Le loup file !', 'The wolf runs off!', 'Sói chạy mất!'),
          aide: T('Où court-il si vite ?', 'Where is he running so fast?', 'Sói chạy đi đâu vội thế?'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'sapin', x: 130, y: 390, s: 1.2 },
          { t: 'arbre', k: 'sapin', x: 680, y: 380, s: 1.1 },
          { p: 'chaperon', x: 300, y: 404, s: 0.74, tient: 'panier' },
          { p: 'loup', x: 480, y: 400, s: 0.8, f: 1, fx: 'marche-d', id: 'loup' },
          { t: 'bulle', x: 500, y: 270, txt: T('Où vas-tu, petite ?', 'Where are you going?', 'Cháu đi đâu đấy?') },
          { t: 'fleurs', x: 240, y: 414, s: 0.9, z: 'avant' },
          { t: 'fleurs', x: 380, y: 418, s: 0.8, v: 2, z: 'avant' },
        ],
      },
      {
        id: 'toc-toc',
        lieu: T('La maison de la grand-mère', 'Grandmother’s house', 'Nhà bà ngoại'),
        titre: T('Toc, toc !', 'Knock, knock!', 'Cốc, cốc!'),
        texte: T(
          '« Tire la chevillette, la bobinette cherra. » Le loup entre chez la grand-mère.',
          '“Pull the bobbin and the latch will go up.” The wolf goes into grandmother’s house.',
          '“Cháu cứ kéo cái then, cửa sẽ mở.” Sói vào được nhà bà.',
        ),
        recit: T(
          'Le loup frappa à la porte : toc, toc ! « Qui est là ? » demanda la grand-mère depuis son lit. « C’est votre petite-fille », dit le loup en déguisant sa voix. « Tire la chevillette, la bobinette cherra », répondit la grand-mère. Le loup entra. Mais la grand-mère, maligne, sauta du lit et courut se cacher dans la grande armoire. Le loup mit son bonnet, se glissa dans le lit et attendit.',
          'The wolf knocked at the door: knock, knock! “Who is there?” asked grandmother from her bed. “It’s your granddaughter,” said the wolf, disguising his voice. “Pull the bobbin and the latch will go up,” answered grandmother. The wolf went in. But the clever grandmother jumped out of bed and ran to hide in the big wardrobe. The wolf put on her nightcap, slipped into the bed and waited.',
          'Sói gõ cửa: cốc, cốc! Bà hỏi vọng ra: “Ai đấy?” Sói giả giọng: “Cháu của bà đây ạ.” Bà bảo: “Cháu cứ kéo cái then, cửa sẽ mở.” Sói bước vào. Nhưng bà rất nhanh trí, nhảy khỏi giường và chạy trốn vào trong tủ lớn. Sói đội mũ ngủ của bà, chui vào giường và nằm chờ.',
        ),
        pistes: T(
          ['Comment le loup trompe-t-il la grand-mère ?', 'Où la grand-mère se cache-t-elle ?'],
          ['How does the wolf trick grandmother?', 'Where does grandmother hide?'],
          ['Sói lừa bà bằng cách nào?', 'Bà trốn ở đâu?'],
        ),
        action: {
          label: T('Frapper à la porte', 'Knock on the door', 'Gõ cửa'),
          aide: T('Toc, toc ! Qui est là ?', 'Knock, knock! Who’s there?', 'Cốc, cốc! Ai đấy?'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'cabane', x: 330, y: 360, s: 0.95 },
          { p: 'loup', x: 470, y: 404, s: 0.75, fx: 'saute' },
          { t: 'bulle', x: 250, y: 220, txt: T('Qui est là ?', 'Who is there?', 'Ai đấy?'), fx: 'apparait', d: 0.6 },
          { p: 'mere', x: 150, y: 404, s: 0.72, fx: 'arrive-g', d: 1, bouche: 'o' },
          { t: 'arbre', k: 'sapin', x: 640, y: 384, s: 1.1 },
          { t: 'fleurs', x: 560, y: 414, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'grandes-dents',
        lieu: T('Dans la chambre', 'In the bedroom', 'Trong phòng ngủ'),
        titre: T('Comme vous avez de grandes dents !', 'What big teeth you have!', 'Răng bà to thế!'),
        texte: T(
          '« Grand-mère, comme vous avez de grands yeux ! — C’est pour mieux te voir, mon enfant ! »',
          '“Grandmother, what big eyes you have! — All the better to see you with, my dear!”',
          '“Bà ơi, sao mắt bà to thế? — Để bà nhìn cháu cho rõ!”',
        ),
        recit: T(
          'Le Petit Chaperon rouge arriva avec son bouquet. Elle trouva que sa grand-mère avait une drôle d’allure. « Grand-mère, comme vous avez de grandes oreilles ! — C’est pour mieux t’entendre, mon enfant. — Grand-mère, comme vous avez de grands yeux ! — C’est pour mieux te voir, mon enfant. — Grand-mère, comme vous avez de grandes dents ! — C’est pour mieux te manger ! » Et le loup bondit hors du lit !',
          'Little Red Riding Hood arrived with her bouquet. She thought her grandmother looked very strange. “Grandmother, what big ears you have! — All the better to hear you with, my dear. — Grandmother, what big eyes you have! — All the better to see you with, my dear. — Grandmother, what big teeth you have! — All the better to eat you with!” And the wolf leapt out of bed!',
          'Cô bé ôm bó hoa bước vào. Cô thấy bà trông thật lạ. “Bà ơi, sao tai bà to thế? — Để bà nghe cháu cho rõ. — Bà ơi, sao mắt bà to thế? — Để bà nhìn cháu cho rõ. — Bà ơi, sao răng bà to thế? — Để bà ăn thịt cháu!” Và con sói nhảy phắt ra khỏi giường!',
        ),
        pistes: T(
          ['Quelles questions pose la fillette ?', 'Qu’est-ce qui aurait dû l’inquiéter ?'],
          ['What questions does the girl ask?', 'What should have worried her?'],
          ['Cô bé đã hỏi những gì?', 'Điều gì lẽ ra phải khiến cô bé lo lắng?'],
        ),
        action: {
          label: T('Le loup bondit !', 'The wolf leaps!', 'Sói nhảy ra!'),
          aide: T('Attention à ses grandes dents…', 'Watch out for those big teeth…', 'Cẩn thận hàm răng to kia…'),
        },
        decor: { ciel: 'jour', fond: [{ t: 'interieur', c: '#ead9c2' }], sol: 'plancher' },
        elements: [
          { t: 'fenetre', x: 600, y: 330, s: 0.9, c: '#bfe6ff' },
          { t: 'table', x: 620, y: 410, s: 0.8 },
          { p: 'loup', x: 300, y: 404, s: 0.9, f: 1, bonnet: true, dents: true, fx: 'saute', id: 'loup' },
          { p: 'chaperon', x: 470, y: 406, s: 0.76, bouche: 'o', tient: 'rose' },
          { t: 'bulle', x: 420, y: 230, txt: T('Quelles grandes dents !', 'What big teeth!', 'Răng bà to thế!') },
        ],
      },
      {
        id: 'le-chasseur',
        lieu: T('Devant la maison', 'Outside the house', 'Trước cửa nhà bà'),
        titre: T('Le chasseur', 'The hunter', 'Bác thợ săn'),
        texte: T(
          'Un chasseur entend les cris et chasse le loup. La grand-mère sort de l’armoire !',
          'A hunter hears the cries and chases the wolf away. Grandmother comes out of the wardrobe!',
          'Bác thợ săn nghe tiếng kêu, chạy đến đuổi sói đi. Bà ngoại từ trong tủ bước ra!',
        ),
        recit: T(
          'Le Petit Chaperon rouge cria si fort qu’un chasseur qui passait par là accourut. Il entra en brandissant son bâton, et le loup, effrayé, s’enfuit dans la forêt si vite qu’on ne le revit jamais. La grand-mère sortit de l’armoire, saine et sauve. Tous les trois mangèrent la galette et le beurre. Et le Petit Chaperon rouge promit : « Je ne quitterai plus jamais le chemin, et je ne parlerai plus aux inconnus ! »',
          'Little Red Riding Hood screamed so loudly that a hunter passing by came running. He rushed in waving his stick, and the frightened wolf fled into the forest so fast that he was never seen again. Grandmother came out of the wardrobe, safe and sound. All three of them ate the cake and the butter. And Little Red Riding Hood promised: “I will never leave the path again, and I won’t talk to strangers!”',
          'Cô bé hét to đến nỗi bác thợ săn đi ngang qua vội chạy tới. Bác giơ gậy xông vào, con sói sợ hãi chạy biến vào rừng, từ đó không ai thấy nó nữa. Bà ngoại từ trong tủ bước ra, bình an vô sự. Cả ba cùng ăn bánh và bơ. Cô bé hứa: “Cháu sẽ không bao giờ rời khỏi đường đi, và không nói chuyện với người lạ nữa!”',
        ),
        pistes: T(
          ['Qui sauve la fillette et sa grand-mère ?', 'Que promet le Petit Chaperon rouge ?'],
          ['Who saves the girl and her grandmother?', 'What does Little Red Riding Hood promise?'],
          ['Ai đã cứu cô bé và bà?', 'Cô bé đã hứa điều gì?'],
        ),
        action: {
          label: T('Chasser le loup', 'Chase the wolf away', 'Đuổi sói đi'),
          aide: T('Il s’enfuit dans la forêt !', 'He runs off into the forest!', 'Sói chạy vào rừng mất rồi!'),
        },
        decor: { ciel: 'soir', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'cabane', x: 200, y: 360, s: 0.85, lumiere: true },
          { p: 'loup', x: 600, y: 404, s: 0.7, f: 1, fx: 'marche-d', id: 'loup' },
          { p: 'chasseur', x: 470, y: 404, s: 0.82, bras: 'haut' },
          { p: 'mere', x: 300, y: 406, s: 0.74 },
          { p: 'chaperon', x: 370, y: 408, s: 0.7, bras: 'haut' },
          { t: 'coeur', x: 335, y: 280, s: 1, fx: 'eleve', d: 0.8 },
          { t: 'fleurs', x: 680, y: 414, s: 0.8, z: 'avant' },
        ],
      },
    ],
  });
})();
