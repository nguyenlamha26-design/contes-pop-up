// Sự tích trầu cau — La légende du bétel et de l'arec (légende vietnamienne)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'trau-cau',
    groupe: 'viet',
    emoji: '🌿',
    couleur: '#5b7a2f',
    titre: T('La légende du bétel et de l’arec', 'The Legend of Betel and Areca', 'Sự tích trầu cau'),
    resume: T(
      'Deux frères inséparables, un malentendu, une pierre, un arbre et une liane… qui deviennent le symbole de l’amour fidèle.',
      'Two inseparable brothers, a misunderstanding, a stone, a tree and a vine… that become the symbol of faithful love.',
      'Hai anh em như hình với bóng, một sự hiểu lầm, hòn đá, cây cau và dây trầu… trở thành biểu tượng của nghĩa tình son sắt.',
    ),
    source: T('D’après la légende vietnamienne « Sự tích trầu cau ».', 'Adapted from the Vietnamese legend “Sự tích trầu cau”.', 'Phỏng theo truyền thuyết Việt Nam.'),
    morale: T(
      'Un malentendu peut séparer ceux qui s’aiment : il vaut mieux se parler que de partir en silence. Au Vietnam, on offre encore le bétel et la noix d’arec aux mariages : « Miếng trầu là đầu câu chuyện », la chique de bétel ouvre la conversation.',
      'A misunderstanding can separate people who love each other: it is better to talk than to leave in silence. In Vietnam, betel and areca nut are still offered at weddings: “Miếng trầu là đầu câu chuyện” — a betel quid opens the conversation.',
      'Một phút hiểu lầm có thể chia lìa những người thương nhau: hãy nói với nhau thay vì lặng lẽ ra đi. Đến nay, trầu cau vẫn có mặt trong lễ cưới của người Việt. Miếng trầu là đầu câu chuyện.',
    ),
    persos: {
      tan: { t: 'perso', habit: '#2f6f8a', bas: '#1f4a5a', coiffure: 'chignon', cheveux: '#1a1414', chapeau: 'khan', khan: '#1f4a5a' },
      lang: { t: 'perso', habit: '#2f7a8a', bas: '#1f4a5a', coiffure: 'chignon', cheveux: '#1a1414', chapeau: 'khan', khan: '#1f5a6a' },
      vo: { t: 'perso', robe: true, habit: '#b8509a', robe2: '#e8a8d0', coiffure: 'chignon', cheveux: '#1a1414', chapeau: 'khan', khan: '#7a2a5a' },
      thay: { t: 'perso', robe: true, habit: '#4a3a2a', robe2: '#2b2218', coiffure: 'chignon', cheveux: '#e2e2e2', barbe: '#f2f2f2', chapeau: 'khan', khan: '#2b2218' },
      vua: { t: 'perso', robe: true, habit: '#e8b93b', robe2: '#c9a227', coiffure: 'court', cheveux: '#1a1414', chapeau: 'mu-vua' },
      dan: { t: 'perso', habit: '#8a6a4a', bas: '#5b4630', coiffure: 'court', chapeau: 'nonla' },
    },
    scenes: [
      {
        id: 'hai-anh-em',
        lieu: T('L’école du maître Lưu', 'Master Lưu’s school', 'Nhà thầy đồ họ Lưu'),
        titre: T('Deux frères identiques', 'Two identical brothers', 'Hai anh em giống nhau như đúc'),
        texte: T(
          'Tân et Lang se ressemblent tant qu’on ne sait pas qui est l’aîné. La fille du maître choisit Tân.',
          'Tân and Lang look so alike that no one can tell which is the elder. The teacher’s daughter chooses Tân.',
          'Tân và Lang giống nhau như hai giọt nước. Con gái thầy đồ chọn người anh là Tân làm chồng.',
        ),
        recit: T(
          'Autrefois, au temps des rois Hùng, vivaient deux frères, Tân et Lang, qui se ressemblaient comme deux gouttes d’eau. Orphelins, ils étudiaient chez le maître Lưu et ne se quittaient jamais. Le maître avait une fille, qui voulut épouser l’aîné. Pour savoir qui était l’aîné, elle posa devant eux un seul bol de bouillie et une seule paire de baguettes. Lang offrit aussitôt le bol à son frère : elle sut alors que Tân était l’aîné, et ils se marièrent.',
          'Long ago, in the time of the Hùng kings, there lived two brothers, Tân and Lang, who were as alike as two drops of water. Orphans, they studied with Master Lưu and were never apart. The master had a daughter who wished to marry the elder. To find out which one was the elder, she set before them a single bowl of porridge and a single pair of chopsticks. Lang at once offered the bowl to his brother: then she knew that Tân was the elder, and they were married.',
          'Ngày xưa, đời vua Hùng, có hai anh em Tân và Lang giống nhau như đúc. Cha mẹ mất sớm, hai anh em theo học thầy đồ họ Lưu, lúc nào cũng quấn quýt bên nhau. Thầy có một cô con gái muốn chọn người anh làm chồng. Để biết ai là anh, cô đặt trước mặt hai người một bát cháo và một đôi đũa. Lang liền nhường bát cháo cho anh: cô biết ngay Tân là anh, và hai người nên vợ nên chồng.',
        ),
        pistes: T(
          ['Quelle astuce la jeune fille utilise-t-elle pour reconnaître l’aîné ?', 'Que montre le geste de Lang ?'],
          ['What trick does the young woman use to recognise the elder brother?', 'What does Lang’s gesture show?'],
          ['Cô gái dùng cách gì để biết ai là anh?', 'Việc Lang nhường bát cháo cho thấy điều gì?'],
        ),
        action: {
          label: T('Offrir le bol', 'Offer the bowl', 'Nhường bát cháo'),
          aide: T('Touche Lang.', 'Touch Lang.', 'Chạm vào Lang.'),
        },
        decor: { ciel: 'jour', fond: ['bambous'], sol: 'sable' },
        elements: [
          { t: 'maisonviet', x: 400, y: 350, s: 0.8 },
          { p: 'thay', x: 600, y: 404, s: 0.95, f: 1 },
          { p: 'tan', x: 300, y: 408, s: 1 },
          { p: 'lang', x: 380, y: 408, s: 1, f: 1, bras: 'tendu', fx: 'saute' },
          { t: 'tache', x: 340, y: 360, s: 0.4, c: '#f5f0e6', fx: 'brille' },
          { p: 'vo', x: 490, y: 406, s: 0.95, f: 1 },
          { t: 'coeur', x: 400, y: 290, s: 0.8, fx: 'apparait', d: 1 },
        ],
      },
      {
        id: 'hieu-lam',
        lieu: T('La maison, un soir', 'The house, one evening', 'Ngôi nhà, một buổi tối'),
        titre: T('Le malentendu', 'The misunderstanding', 'Sự hiểu lầm'),
        texte: T(
          'Dans la pénombre, la femme de Tân prend Lang pour son mari. Lang, blessé, part sans rien dire.',
          'In the half-light, Tân’s wife mistakes Lang for her husband. Hurt, Lang leaves without a word.',
          'Trong bóng tối, vợ Tân tưởng Lang là chồng mình. Lang buồn bã bỏ đi, không nói một lời.',
        ),
        recit: T(
          'Après le mariage, Tân, occupé par sa nouvelle vie, passait moins de temps avec son frère, et Lang se sentait un peu seul. Un soir, les deux frères rentrèrent des champs ; Tân était resté en arrière. Dans la pénombre, sa femme prit Lang pour son mari et courut l’accueillir. Tân arriva à ce moment-là, se méprit et devint froid avec son frère. Lang, le cœur brisé, quitta la maison sans rien dire et marcha droit devant lui.',
          'After the wedding, Tân, busy with his new life, spent less time with his brother, and Lang felt rather lonely. One evening the two brothers came back from the fields; Tân had fallen behind. In the half-light, his wife mistook Lang for her husband and ran to greet him. Tân arrived at that very moment, misunderstood, and grew cold towards his brother. Heartbroken, Lang left the house without a word and walked straight ahead.',
          'Từ khi lấy vợ, Tân không còn quấn quýt bên em như trước, Lang thấy buồn và lẻ loi. Một hôm, hai anh em đi làm đồng về, Tân về sau. Trong nhá nhem tối, vợ Tân tưởng Lang là chồng mình nên chạy ra đón. Đúng lúc ấy Tân về tới, hiểu lầm và từ đó lạnh nhạt với em. Lang đau lòng, lặng lẽ bỏ nhà ra đi, cứ thế đi mãi.',
        ),
        pistes: T(
          ['Pourquoi la femme de Tân se trompe-t-elle ?', 'Qu’aurait-il fallu faire pour éviter ce malentendu ?'],
          ['Why does Tân’s wife make a mistake?', 'What could have been done to avoid this misunderstanding?'],
          ['Vì sao vợ Tân nhầm lẫn?', 'Lẽ ra mọi người nên làm gì để tránh hiểu lầm?'],
        ),
        action: {
          label: T('Lang s’en va', 'Lang walks away', 'Lang lặng lẽ ra đi'),
          aide: T('Touche Lang.', 'Touch Lang.', 'Chạm vào Lang.'),
        },
        decor: { ciel: 'soir', fond: ['bambous', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'maisonviet', x: 260, y: 352, s: 0.75 },
          { p: 'vo', x: 320, y: 406, s: 0.95, bras: 'tendu' },
          { p: 'lang', x: 420, y: 408, s: 1, bouche: 'triste', fx: 'marche-d', d: 0.6 },
          { p: 'tan', x: 160, y: 404, s: 1, bouche: 'triste' },
          { t: 'lanterne', x: 360, y: 340, s: 0.8, c: '#f2b33d' },
        ],
      },
      {
        id: 'hoa-da',
        lieu: T('Au bord d’un torrent, dans la forêt', 'By a torrent in the forest', 'Bên dòng suối giữa rừng'),
        titre: T('La pierre blanche', 'The white stone', 'Hóa đá'),
        texte: T(
          'Lang marche jusqu’à un torrent. Épuisé, il s’assoit, pleure et se change en pierre blanche.',
          'Lang walks until he reaches a torrent. Exhausted, he sits down, weeps and turns into a white stone.',
          'Lang đi đến một dòng suối. Kiệt sức, chàng ngồi khóc mãi rồi hóa thành một tảng đá trắng.',
        ),
        recit: T(
          'Lang marcha longtemps, à travers les champs et les forêts, jusqu’à un torrent large et profond qui lui barrait la route. Il n’y avait ni barque ni pont. Épuisé et triste, il s’assit sur la rive et pleura jusqu’à ce qu’il n’ait plus de larmes. Il resta là, immobile, jour et nuit, et finit par se changer en une pierre blanche au bord de l’eau.',
          'Lang walked for a long time, through fields and forests, until a wide, deep torrent blocked his way. There was neither boat nor bridge. Exhausted and sad, he sat on the bank and wept until he had no tears left. He stayed there, motionless, day and night, and in the end he turned into a white stone by the water’s edge.',
          'Lang đi mãi, qua bao cánh đồng, cánh rừng, đến một con suối rộng và sâu chắn ngang đường. Không có đò, cũng chẳng có cầu. Mệt lả và buồn bã, Lang ngồi bên bờ suối khóc mãi cho đến khi không còn nước mắt. Chàng ngồi đó ngày đêm không nhúc nhích, rồi hóa thành một tảng đá trắng bên bờ nước.',
        ),
        pistes: T(
          ['Pourquoi Lang ne peut-il pas aller plus loin ?', 'Que devient-il ?'],
          ['Why can’t Lang go any further?', 'What does he become?'],
          ['Vì sao Lang không đi tiếp được?', 'Lang đã hóa thành gì?'],
        ),
        action: {
          label: T('Lang se change en pierre', 'Lang turns into stone', 'Lang hóa đá'),
          aide: T('Touche Lang, au bord de l’eau.', 'Touch Lang, by the water.', 'Chạm vào Lang bên bờ suối.'),
        },
        decor: { ciel: 'soir', fond: ['foret'], sol: 'riviere' },
        elements: [
          { t: 'arbre', k: 'sapin', x: 150, y: 376, s: 0.9, c: '#3f6b45' },
          { t: 'arbre', x: 640, y: 372, s: 0.8, c: '#4f8a4a' },
          { p: 'lang', x: 380, y: 388, s: 1, bouche: 'triste', yeuxFermes: true, fx: 'disparait', d: 0.8 },
          { t: 'rocher', x: 380, y: 390, s: 1, c: '#e8e6df', l: 34, h: 50, fx: 'apparait', d: 1 },
          { t: 'pluie', x: 380, y: 300, s: 0.4, c: '#bfe3ff', fx: 'apparait' },
          { t: 'herbe', x: 520, y: 400, s: 0.7, z: 'avant' },
        ],
      },
      {
        id: 'cay-cau',
        lieu: T('Au même endroit, des jours plus tard', 'The same spot, days later', 'Cũng nơi ấy, nhiều ngày sau'),
        titre: T('L’arbre et la liane', 'The tree and the vine', 'Cây cau và dây trầu'),
        texte: T(
          'Tân part chercher son frère et devient un aréquier près de la pierre. Sa femme devient une liane de bétel.',
          'Tân goes looking for his brother and becomes an areca palm beside the stone. His wife becomes a betel vine.',
          'Tân đi tìm em, hóa thành cây cau bên tảng đá. Người vợ đi tìm chồng, hóa thành dây trầu quấn quanh thân cau.',
        ),
        recit: T(
          'Ne voyant pas revenir son frère, Tân regretta sa colère et partit à sa recherche. Il arriva au bord du même torrent, s’assit près de la pierre blanche et pleura à son tour, jusqu’à devenir un arbre au tronc droit et élancé : un aréquier. Sa femme, inquiète, partit chercher son mari. Arrivée près de l’arbre, elle s’appuya contre son tronc et pleura tant qu’elle se changea en une liane de bétel aux feuilles en forme de cœur, enlacée autour de l’aréquier.',
          'When his brother did not return, Tân regretted his anger and set out to find him. He reached the same torrent, sat beside the white stone and wept in turn, until he became a tree with a straight, slender trunk: an areca palm. His wife, worried, set out to look for her husband. Reaching the tree, she leaned against its trunk and wept so much that she turned into a betel vine with heart-shaped leaves, wrapped around the areca palm.',
          'Không thấy em về, Tân hối hận và đi tìm em. Chàng đến đúng bờ suối ấy, ngồi bên tảng đá trắng mà khóc, rồi hóa thành một cái cây thân thẳng, cao vút: đó là cây cau. Người vợ không thấy chồng về cũng lên đường đi tìm. Đến bên gốc cau, nàng tựa vào thân cây khóc mãi, rồi hóa thành một dây leo lá hình trái tim quấn quanh thân cau: đó là dây trầu.',
        ),
        pistes: T(
          ['Pourquoi Tân part-il à la recherche de son frère ?', 'Quelle est la forme des feuilles de bétel ?'],
          ['Why does Tân go looking for his brother?', 'What shape are the betel leaves?'],
          ['Vì sao Tân đi tìm em?', 'Lá trầu có hình gì?'],
        ),
        action: {
          label: T('Faire pousser l’arbre et la liane', 'Grow the tree and the vine', 'Cây cau mọc, dây trầu leo'),
          aide: T('Touche la pierre blanche.', 'Touch the white stone.', 'Chạm vào tảng đá trắng.'),
        },
        decor: { ciel: 'aube', fond: ['foret'], sol: 'riviere' },
        elements: [
          { t: 'rocher', x: 330, y: 396, s: 1, c: '#e8e6df', l: 34, h: 50, fx: 'brille' },
          { t: 'arbre', k: 'cau', x: 430, y: 398, s: 1, fx: 'eleve', d: 0.3 },
          { t: 'vigne', x: 430, y: 398, s: 1, h: 230, fx: 'apparait', d: 2.4 },
          { p: 'tan', x: 520, y: 404, s: 0.95, f: 1, fx: 'disparait', d: 0.2 },
          { p: 'vo', x: 590, y: 404, s: 0.9, f: 1, fx: 'disparait', d: 1.2 },
          { t: 'etincelles', x: 430, y: 260, s: 1.6, fx: 'apparait', d: 1 },
        ],
      },
      {
        id: 'vua-hung',
        lieu: T('Le bord du torrent, avec le cortège du roi', 'The torrent bank, with the king’s procession', 'Bên bờ suối, đoàn tùy tùng nhà vua'),
        titre: T('La chique rouge', 'The red quid', 'Miếng trầu đỏ thắm'),
        texte: T(
          'Le roi Hùng mâche une feuille de bétel, une noix d’arec et un peu de chaux de la pierre : tout devient rouge vif !',
          'King Hùng chews a betel leaf, an areca nut and a little lime from the stone: it all turns bright red!',
          'Vua Hùng nhai lá trầu, quả cau với vôi nung từ đá: miệng đỏ thắm như son!',
        ),
        recit: T(
          'Un jour, le roi Hùng passa par là et découvrit l’arbre, la liane et la pierre. Les villageois lui racontèrent l’histoire des deux frères et de l’épouse fidèle. Ému, le roi goûta une feuille de bétel avec un morceau de noix d’arec : c’était parfumé. On fit cuire la pierre blanche pour en faire de la chaux, et le roi mâcha les trois ensemble : sa bouche devint d’un rouge vif, comme un amour qui ne s’éteint pas. Depuis, au Vietnam, on offre le bétel et l’arec dans les mariages, en signe d’union et de fidélité.',
          'One day King Hùng passed that way and discovered the tree, the vine and the stone. The villagers told him the story of the two brothers and the faithful wife. Moved, the king tasted a betel leaf with a piece of areca nut: it was fragrant. They burned the white stone to make lime, and the king chewed all three together: his mouth turned a bright red, like a love that never fades. Ever since, in Vietnam, betel and areca are offered at weddings, as a sign of union and faithfulness.',
          'Một hôm, vua Hùng đi qua nơi ấy, thấy cây cau, dây trầu và tảng đá. Dân làng kể cho vua nghe chuyện hai anh em và người vợ chung thủy. Cảm động, vua nếm thử lá trầu với miếng cau, thấy thơm cay. Người ta đem tảng đá nung thành vôi, vua nhai cả ba thứ với nhau: bã trầu đỏ thắm như son, như tình nghĩa không bao giờ phai. Từ đó, người Việt có tục ăn trầu, và trong lễ cưới bao giờ cũng có trầu cau, tượng trưng cho tình nghĩa vợ chồng, anh em gắn bó.',
        ),
        pistes: T(
          ['Quels sont les trois ingrédients de la chique de bétel ?', 'Que signifie le bétel lors d’un mariage ?'],
          ['What are the three ingredients of a betel quid?', 'What does betel mean at a wedding?'],
          ['Miếng trầu gồm những gì?', 'Trầu cau trong lễ cưới mang ý nghĩa gì?'],
        ),
        action: {
          label: T('Mâcher le bétel', 'Chew the betel', 'Nhai trầu'),
          aide: T('Regarde la couleur changer…', 'Watch the colour change…', 'Xem màu đổi kìa…'),
        },
        decor: { ciel: 'jour', fond: ['foret', 'collines'], sol: 'riviere' },
        elements: [
          { t: 'rocher', x: 250, y: 394, s: 0.9, c: '#e8e6df', l: 34, h: 50 },
          { t: 'arbre', k: 'cau', x: 340, y: 396, s: 0.95, vigne: true },
          { p: 'vua', x: 460, y: 406, s: 1, f: 1, bras: 'tendu' },
          { t: 'plateau', x: 420, y: 370, s: 0.9, fx: 'brille' },
          { t: 'tache', x: 440, y: 324, s: 0.5, c: '#c0182a', fx: 'apparait', d: 0.8 },
          { p: 'dan', x: 570, y: 406, s: 0.9, f: 1 },
          { p: 'dan', x: 630, y: 408, s: 0.85, f: 1, habit: '#4a6a8a' },
          { t: 'coeur', x: 400, y: 280, s: 1, c: '#c0182a', fx: 'apparait', d: 1.2 },
        ],
      },
    ],
  });
})();
