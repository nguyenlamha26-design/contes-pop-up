// Les Trois Petits Cochons — The Three Little Pigs — Ba chú heo con (conte populaire anglais)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'trois-petits-cochons',
    groupe: 'monde',
    emoji: '🐷',
    couleur: '#d9707e',
    titre: T('Les Trois Petits Cochons', 'The Three Little Pigs', 'Ba chú heo con'),
    resume: T(
      'Paille, bois ou briques ? Trois frères construisent leur maison… et le loup souffle très fort.',
      'Straw, sticks or bricks? Three brothers build their houses… and the wolf blows very hard.',
      'Rơm, gỗ hay gạch? Ba anh em heo dựng nhà… và con sói thổi thật mạnh.',
    ),
    source: T('D’après le conte populaire anglais.', 'Adapted from the English folk tale.', 'Phỏng theo truyện dân gian Anh.'),
    morale: T(
      'Le travail bien fait, même s’il prend du temps, nous protège. Et les frères s’entraident quand le danger arrive.',
      'Work done well, even if it takes time, keeps us safe. And brothers help each other when danger comes.',
      'Làm việc cẩn thận, dù mất thời gian, sẽ giúp ta an toàn. Và anh em luôn giúp đỡ nhau khi gặp nguy.',
    ),
    persos: {
      paille: { t: 'cochon', habit: '#e6b83a', chapeau: '#e6c35a' },
      bois: { t: 'cochon', habit: '#5b8fd6' },
      brique: { t: 'cochon', habit: '#c0392b', chapeau: '#3f7d3a' },
      maman: { t: 'cochon', habit: '#8e6fb0', c: '#f0b3bb' },
      loup: { t: 'loup' },
    },
    scenes: [
      {
        id: 'le-depart',
        lieu: T('Sur la colline', 'On the hill', 'Trên đồi'),
        titre: T('Le départ', 'Leaving home', 'Lên đường'),
        texte: T(
          'Maman cochon dit à ses trois petits : « Allez construire chacun votre maison. Et méfiez-vous du loup ! »',
          'Mother pig tells her three little ones: “Go and each build your own house. And beware of the wolf!”',
          'Heo mẹ bảo ba con: “Các con hãy đi dựng nhà riêng. Nhớ cẩn thận con sói nhé!”',
        ),
        recit: T(
          'Il était une fois une maman cochon et ses trois petits cochons. Un jour, elle leur dit : « Vous êtes grands maintenant. Partez construire chacun votre maison. Mais faites-la solide, car le grand méchant loup rôde dans la forêt ! » Les trois frères embrassèrent leur maman et partirent sur le chemin en chantant.',
          'Once upon a time there was a mother pig and her three little pigs. One day she said: “You are big now. Go and each build your own house. But make it strong, because the big bad wolf prowls in the forest!” The three brothers kissed their mother and set off down the road singing.',
          'Ngày xưa, có một heo mẹ và ba chú heo con. Một hôm, heo mẹ bảo: “Các con lớn rồi. Hãy đi dựng mỗi đứa một ngôi nhà. Nhưng phải làm cho thật chắc, vì con sói hung ác đang rình rập trong rừng!” Ba anh em ôm hôn mẹ rồi vừa đi vừa hát.',
        ),
        pistes: T(
          ['Que conseille la maman ?', 'Si tu construisais une maison, quelle matière choisirais-tu ?'],
          ['What does mother advise?', 'If you built a house, what would you use?'],
          ['Heo mẹ dặn các con điều gì?', 'Nếu em dựng nhà, em sẽ dùng vật liệu gì?'],
        ),
        action: {
          label: T('En route !', 'Off we go!', 'Lên đường thôi!'),
          aide: T('Les trois frères sautent de joie.', 'The three brothers jump for joy.', 'Ba anh em nhảy cẫng lên vui sướng.'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 180, y: 352, s: 0.7, mur: '#f0d2b0' },
          { p: 'maman', x: 280, y: 402, s: 0.9 },
          { p: 'paille', x: 390, y: 404, s: 0.78, fx: 'saute' },
          { p: 'bois', x: 470, y: 406, s: 0.78, fx: 'saute', d: 0.15 },
          { p: 'brique', x: 550, y: 408, s: 0.78, fx: 'saute', d: 0.3 },
          { t: 'arbre', x: 660, y: 384, s: 0.8 },
          { t: 'fleurs', x: 330, y: 416, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'maison-de-paille',
        lieu: T('La maison de paille', 'The straw house', 'Ngôi nhà rơm'),
        titre: T('Je vais souffler !', 'I’ll huff and I’ll puff!', 'Ta sẽ thổi bay!'),
        texte: T(
          'Le premier construit vite une maison de paille. Le loup souffle… et elle s’envole !',
          'The first builds a straw house in no time. The wolf blows… and it flies away!',
          'Chú heo thứ nhất dựng vội ngôi nhà rơm. Sói thổi một cái… nhà bay mất!',
        ),
        recit: T(
          'Le premier petit cochon voulait vite aller jouer. Il ramassa de la paille et construisit sa maison en une matinée. Bientôt le loup arriva : « Petit cochon, laisse-moi entrer ! — Non, non, jamais ! — Alors je vais souffler, et ta maison va s’envoler ! » Le loup souffla de toutes ses forces, et la maison de paille s’envola. Le petit cochon courut se réfugier chez son frère.',
          'The first little pig wanted to go and play quickly. He gathered straw and built his house in a single morning. Soon the wolf arrived: “Little pig, let me come in! — No, no, never! — Then I’ll huff and I’ll puff and I’ll blow your house in!” The wolf blew with all his might, and the straw house flew away. The little pig ran to his brother’s house.',
          'Chú heo thứ nhất chỉ muốn nhanh nhanh đi chơi. Chú gom rơm dựng nhà trong một buổi sáng. Chẳng bao lâu, sói đến: “Heo con ơi, cho ta vào! — Không, không bao giờ! — Thế thì ta sẽ thổi, thổi bay nhà mày!” Sói thổi hết sức, ngôi nhà rơm bay tung. Chú heo vội chạy sang nhà anh trai.',
        ),
        pistes: T(
          ['Pourquoi le premier cochon se dépêche-t-il ?', 'Que dit le loup ?'],
          ['Why does the first pig hurry?', 'What does the wolf say?'],
          ['Vì sao chú heo thứ nhất làm vội?', 'Con sói đã nói gì?'],
        ),
        action: {
          label: T('Souffler très fort', 'Blow very hard', 'Thổi thật mạnh'),
          aide: T('Fffffff ! La paille s’envole.', 'Whoosh! The straw flies off.', 'Phù phù! Rơm bay tung.'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 260, y: 360, s: 0.8, mur: '#e6c35a', toit: '#e6c35a', fx: 'vole-g', id: 'maison' },
          { p: 'paille', x: 180, y: 408, s: 0.74, fx: 'marche-g', d: 0.8, bouche: 'o' },
          { p: 'loup', x: 520, y: 404, s: 0.9, souffle: true, fx: 'tremble' },
          { t: 'bulle', x: 560, y: 250, txt: T('Je vais souffler !', 'I’ll huff and puff!', 'Ta sẽ thổi bay!') },
          { t: 'herbe', x: 380, y: 412, s: 0.6, z: 'avant' },
        ],
      },
      {
        id: 'maison-de-bois',
        lieu: T('La maison de bois', 'The stick house', 'Ngôi nhà gỗ'),
        titre: T('Encore plus fort', 'Even harder', 'Thổi mạnh hơn nữa'),
        texte: T(
          'La maison de bois tremble, craque… et s’écroule à son tour !',
          'The stick house shakes, creaks… and falls down too!',
          'Ngôi nhà gỗ rung lên, kêu răng rắc… rồi cũng đổ sập!',
        ),
        recit: T(
          'Le deuxième petit cochon avait construit une maison de bois. Elle était un peu plus solide, mais il l’avait clouée très vite. Le loup arriva : « Petits cochons, laissez-moi entrer ! — Non, non, jamais ! » Le loup souffla, souffla encore, et la maison de bois tomba en morceaux. Les deux frères s’enfuirent à toutes jambes chez le troisième.',
          'The second little pig had built a house of sticks. It was a little stronger, but he had nailed it together very quickly. The wolf arrived: “Little pigs, let me come in! — No, no, never!” The wolf blew and blew again, and the stick house fell to pieces. The two brothers ran as fast as they could to the third one’s house.',
          'Chú heo thứ hai dựng nhà bằng gỗ. Nhà chắc hơn một chút, nhưng chú đóng đinh vội vàng quá. Sói lại đến: “Heo con ơi, cho ta vào! — Không, không bao giờ!” Sói thổi, thổi mãi, ngôi nhà gỗ đổ sập tan tành. Hai anh em co giò chạy sang nhà người em út.',
        ),
        pistes: T(
          ['La maison de bois était-elle assez solide ?', 'Où vont les deux frères ?'],
          ['Was the stick house strong enough?', 'Where do the two brothers go?'],
          ['Nhà gỗ có đủ chắc không?', 'Hai anh em chạy đi đâu?'],
        ),
        action: {
          label: T('Souffler encore', 'Blow again', 'Thổi tiếp'),
          aide: T('Crac ! La maison tombe.', 'Crash! The house falls down.', 'Rầm! Nhà đổ rồi.'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'cabane', x: 280, y: 362, s: 0.85, fx: 'couche', id: 'maison' },
          { p: 'paille', x: 140, y: 408, s: 0.7, fx: 'marche-g', d: 0.6 },
          { p: 'bois', x: 200, y: 410, s: 0.72, fx: 'marche-g', d: 0.8, bouche: 'o' },
          { p: 'loup', x: 540, y: 404, s: 0.9, souffle: true, fx: 'tremble' },
          { t: 'arbre', k: 'sapin', x: 680, y: 384, s: 1 },
        ],
      },
      {
        id: 'maison-de-briques',
        lieu: T('La maison de briques', 'The brick house', 'Ngôi nhà gạch'),
        titre: T('Une maison solide', 'A strong house', 'Ngôi nhà vững chắc'),
        texte: T(
          'Le loup souffle, souffle et souffle… mais la maison de briques ne bouge pas !',
          'The wolf huffs and puffs and puffs… but the brick house does not move!',
          'Sói thổi mãi, thổi mãi… nhưng ngôi nhà gạch vẫn đứng vững!',
        ),
        recit: T(
          'Le troisième petit cochon avait travaillé longtemps. Brique après brique, il avait bâti une maison solide avec une belle cheminée. Ses frères se moquaient de lui, mais maintenant ils étaient bien contents d’être à l’abri ! Le loup souffla jusqu’à devenir tout rouge et à perdre son souffle. La maison ne bougea pas d’un pouce.',
          'The third little pig had worked a long time. Brick after brick, he had built a strong house with a fine chimney. His brothers had laughed at him, but now they were very glad to be safe inside! The wolf blew until he went red in the face and ran out of breath. The house did not move an inch.',
          'Chú heo út đã làm việc rất lâu. Từng viên gạch một, chú xây nên ngôi nhà vững chãi với ống khói thật đẹp. Hai anh từng chê cười em, giờ thì mừng vì được trú an toàn! Sói thổi đến đỏ cả mặt, hết cả hơi. Ngôi nhà vẫn không nhúc nhích.',
        ),
        pistes: T(
          ['Pourquoi la maison de briques résiste-t-elle ?', 'Que pensent maintenant les deux grands frères ?'],
          ['Why does the brick house stand firm?', 'What do the two older brothers think now?'],
          ['Vì sao nhà gạch không đổ?', 'Giờ hai anh nghĩ gì về em út?'],
        ),
        action: {
          label: T('Souffler de toutes ses forces', 'Blow with all his might', 'Thổi hết sức'),
          aide: T('Le loup s’essouffle…', 'The wolf runs out of breath…', 'Sói hết hơi rồi…'),
        },
        decor: { ciel: 'soir', fond: ['collines'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 280, y: 360, s: 0.9, mur: '#b5523a', toit: '#7a3b22', lumiere: true },
          { p: 'brique', x: 170, y: 410, s: 0.7, bras: 'haut', fx: 'saute' },
          { p: 'paille', x: 110, y: 412, s: 0.62 },
          { p: 'bois', x: 390, y: 414, s: 0.62 },
          { p: 'loup', x: 560, y: 404, s: 0.9, souffle: true, fx: 'tremble', id: 'loup' },
          { t: 'bulle', x: 590, y: 250, txt: T('Pfff… impossible !', 'Phew… impossible!', 'Phù… không được!'), fx: 'apparait', d: 1.6 },
        ],
      },
      {
        id: 'la-marmite',
        lieu: T('Dans la maison de briques', 'Inside the brick house', 'Trong ngôi nhà gạch'),
        titre: T('Par la cheminée', 'Down the chimney', 'Chui qua ống khói'),
        texte: T(
          'Le loup descend par la cheminée… et tombe dans la marmite d’eau chaude ! Il s’enfuit pour toujours.',
          'The wolf climbs down the chimney… and lands in the pot of hot water! He runs away forever.',
          'Sói tụt xuống ống khói… và rơi tõm vào nồi nước nóng! Nó bỏ chạy mãi mãi.',
        ),
        recit: T(
          'Furieux, le loup grimpa sur le toit pour descendre par la cheminée. Mais le troisième petit cochon, malin, avait mis une grande marmite d’eau à chauffer sur le feu. Le loup glissa dans le conduit et plouf ! il tomba dans l’eau brûlante. Il bondit en hurlant, ressortit par la cheminée et s’enfuit si loin qu’il ne revint jamais. Les trois petits cochons dansèrent de joie et vécurent ensemble, bien à l’abri.',
          'Furious, the wolf climbed onto the roof to come down the chimney. But the clever third little pig had put a big pot of water to heat on the fire. The wolf slid down the chimney and splash! he fell into the scalding water. He leapt out howling, shot back up the chimney and ran so far away that he never came back. The three little pigs danced for joy and lived together, safe and sound.',
          'Tức giận, sói trèo lên mái nhà định chui xuống ống khói. Nhưng chú heo út thông minh đã đặt một nồi nước to trên bếp lửa. Sói tuột xuống ống khói và tõm! rơi vào nồi nước nóng bỏng. Nó nhảy dựng lên, kêu oai oái, vọt ra khỏi ống khói và chạy thật xa, không bao giờ quay lại. Ba chú heo nhảy múa vui mừng và sống cùng nhau thật bình yên.',
        ),
        pistes: T(
          ['Quelle idée a le troisième cochon ?', 'Que retiens-tu de cette histoire ?'],
          ['What idea does the third pig have?', 'What do you learn from this story?'],
          ['Chú heo út đã nghĩ ra cách gì?', 'Em học được điều gì từ câu chuyện?'],
        ),
        action: {
          label: T('Plouf dans la marmite !', 'Splash into the pot!', 'Tõm vào nồi!'),
          aide: T('Le loup s’envole par la cheminée !', 'The wolf shoots up the chimney!', 'Sói vọt ra ống khói!'),
        },
        decor: { ciel: 'jour', fond: [{ t: 'interieur', c: '#e8cdb0' }], sol: 'plancher' },
        elements: [
          { t: 'cheminee', x: 400, y: 410, s: 0.95 },
          { t: 'marmite', x: 400, y: 396, s: 0.9 },
          { p: 'loup', x: 400, y: 330, s: 0.6, fx: 'monte', id: 'loup', bouche: 'o' },
          { p: 'brique', x: 560, y: 410, s: 0.74, bras: 'haut', fx: 'saute', d: 0.6 },
          { p: 'bois', x: 640, y: 412, s: 0.72, bras: 'haut', fx: 'saute', d: 0.8 },
          { p: 'paille', x: 230, y: 412, s: 0.72, bras: 'haut', fx: 'saute', d: 0.7 },
        ],
      },
    ],
  });
})();
