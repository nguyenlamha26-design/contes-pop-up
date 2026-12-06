// Le Chat botté — Puss in Boots — Chú mèo đi hia (d'après Charles Perrault)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'chat-botte',
    groupe: 'monde',
    emoji: '🐈',
    couleur: '#d9822b',
    titre: T('Le Chat botté', 'Puss in Boots', 'Chú mèo đi hia'),
    resume: T(
      'Un meunier ne laisse qu’un chat à son plus jeune fils. Mais ce chat-là a des bottes… et beaucoup d’idées !',
      'A miller leaves only a cat to his youngest son. But this cat has boots… and plenty of ideas!',
      'Người con út chỉ được thừa hưởng một con mèo. Nhưng chú mèo này đi hia… và rất lắm mưu hay!',
    ),
    source: T('D’après Charles Perrault.', 'Adapted from Charles Perrault.', 'Phỏng theo Charles Perrault.'),
    morale: T(
      'L’intelligence et l’amitié valent plus qu’un gros héritage. Le chat, fidèle et astucieux, change la vie de son maître.',
      'Cleverness and friendship are worth more than a big inheritance. The loyal, clever cat changes his master’s life.',
      'Trí thông minh và tình bạn quý hơn của cải. Chú mèo trung thành, khôn ngoan đã đổi đời cho chủ.',
    ),
    persos: {
      chat: { t: 'chat' },
      fils: { t: 'perso', habit: '#9b7a52', bas: '#5b4630', coiffure: 'court', cheveux: '#c98a3a' },
      marquis: { t: 'perso', habit: '#5b3fa0', bas: '#2c2450', coiffure: 'court', cheveux: '#c98a3a', cape: '#c0392b', ceinture: '#f1c40f' },
      roi: { t: 'perso', habit: '#c0392b', bas: '#7a1f18', coiffure: 'court', cheveux: '#e6e6e6', barbe: '#e6e6e6', chapeau: 'couronne', cape: '#5b3fa0' },
      princesse: { t: 'perso', robe: true, habit: '#ff8fb1', robe2: '#ffd1e0', coiffure: 'long', cheveux: '#e6b83a', chapeau: 'tiare' },
      ogre: { t: 'perso', habit: '#5f7d3a', bas: '#3a4a22', peau: '#a9c47a', coiffure: 'touffe', cheveux: '#2a1d18', barbe: '#2a1d18', ceinture: '#6b4226' },
    },
    scenes: [
      {
        id: 'l-heritage',
        lieu: T('Le moulin', 'The mill', 'Cối xay gió'),
        titre: T('L’héritage', 'The inheritance', 'Gia tài'),
        texte: T(
          '« Donne-moi un sac et une paire de bottes, maître, et tu verras ! » dit le chat.',
          '“Give me a bag and a pair of boots, master, and you’ll see!” says the cat.',
          'Mèo nói: “Chủ ơi, cho tôi một cái bao và một đôi hia, rồi chủ sẽ thấy!”',
        ),
        recit: T(
          'Un vieux meunier laissa à ses trois fils tout ce qu’il possédait : à l’aîné le moulin, au deuxième l’âne, et au plus jeune… seulement le chat. « Que vais-je faire d’un chat ? » soupira le jeune homme. Mais le chat lui répondit : « Ne t’inquiète pas, maître. Donne-moi un sac et une paire de bottes, et tu verras que tu n’es pas si mal loti. » Étonné, le garçon lui offrit ses dernières pièces pour acheter de belles bottes.',
          'An old miller left his three sons all he had: the mill to the eldest, the donkey to the second, and to the youngest… only the cat. “What will I do with a cat?” sighed the young man. But the cat answered: “Don’t worry, master. Give me a bag and a pair of boots, and you’ll see you are not so badly off.” Astonished, the boy spent his last coins on a fine pair of boots.',
          'Bác thợ xay già để lại gia tài cho ba con trai: con cả được cối xay, con thứ được con lừa, còn con út… chỉ được con mèo. Chàng trai thở dài: “Mình biết làm gì với con mèo đây?” Nhưng mèo đáp: “Chủ đừng lo. Cho tôi một cái bao và một đôi hia, chủ sẽ thấy mình không thiệt đâu.” Ngạc nhiên, chàng trai dùng mấy đồng cuối cùng mua cho mèo một đôi hia thật đẹp.',
        ),
        pistes: T(
          ['Qu’a reçu chacun des trois fils ?', 'Que demande le chat ?'],
          ['What did each of the three sons receive?', 'What does the cat ask for?'],
          ['Mỗi người con được thừa hưởng gì?', 'Chú mèo xin những gì?'],
        ),
        action: {
          label: T('Enfiler les bottes', 'Put on the boots', 'Xỏ hia vào'),
          aide: T('Le chat est prêt pour l’aventure !', 'The cat is ready for adventure!', 'Mèo đã sẵn sàng phiêu lưu!'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 190, y: 352, s: 0.78, mur: '#e8d6b8' },
          { p: 'fils', x: 340, y: 404, s: 0.84, bouche: 'triste' },
          { p: 'chat', x: 470, y: 406, s: 1, fx: 'saute', id: 'chat' },
          { t: 'sac', x: 540, y: 410, s: 0.7 },
          { t: 'etincelles', x: 470, y: 340, s: 1.1, fx: 'apparait' },
          { t: 'arbre', x: 650, y: 384, s: 0.82 },
        ],
      },
      {
        id: 'cadeau-du-roi',
        lieu: T('Le palais du roi', 'The king’s palace', 'Cung điện nhà vua'),
        titre: T('Un cadeau pour le roi', 'A gift for the king', 'Quà dâng vua'),
        texte: T(
          '« Voici un lapin, Majesté, de la part de mon maître, le marquis de Carabas ! »',
          '“Here is a rabbit, Your Majesty, from my master, the Marquis of Carabas!”',
          '“Tâu bệ hạ, đây là quà của chủ tôi, ngài hầu tước Carabas!”',
        ),
        recit: T(
          'Le chat attrapa un lapin dans son sac et alla tout droit au palais. Il fit une grande révérence et dit : « Majesté, voici un lapin de garenne que mon maître, le marquis de Carabas, m’a chargé de vous offrir. » Le marquis de Carabas, c’était le nom inventé par le chat pour son maître ! Pendant des semaines, il apporta au roi des perdrix et des lapins. Le roi se demandait qui était ce marquis si généreux.',
          'The cat caught a rabbit in his bag and went straight to the palace. He bowed deeply and said: “Your Majesty, here is a rabbit that my master, the Marquis of Carabas, asked me to give you.” The Marquis of Carabas was the name the cat had made up for his master! For weeks, he brought the king partridges and rabbits. The king wondered who this generous marquis could be.',
          'Mèo bắt được một con thỏ trong bao, rồi đi thẳng đến cung điện. Mèo cúi chào thật sâu: “Tâu bệ hạ, chủ tôi là ngài hầu tước Carabas sai tôi dâng con thỏ này lên bệ hạ.” Hầu tước Carabas là cái tên mèo tự nghĩ ra cho chủ mình đấy! Suốt nhiều tuần liền, mèo mang chim đa đa và thỏ đến dâng vua. Nhà vua tò mò không biết vị hầu tước hào phóng ấy là ai.',
        ),
        pistes: T(
          ['Qui est le marquis de Carabas ?', 'Pourquoi le chat offre-t-il des cadeaux au roi ?'],
          ['Who is the Marquis of Carabas?', 'Why does the cat give the king presents?'],
          ['Hầu tước Carabas thật ra là ai?', 'Vì sao mèo mang quà dâng vua?'],
        ),
        action: {
          label: T('Faire la révérence', 'Take a bow', 'Cúi chào nhà vua'),
          aide: T('Le roi est ravi !', 'The king is delighted!', 'Nhà vua rất hài lòng!'),
        },
        decor: { ciel: 'palais', fond: ['salle-bal'], sol: 'marbre' },
        elements: [
          { t: 'trone', x: 260, y: 400, s: 0.9 },
          { p: 'roi', x: 260, y: 404, s: 0.84, bras: 'haut', fx: 'saute', d: 0.8 },
          { p: 'princesse', x: 160, y: 404, s: 0.78 },
          { p: 'chat', x: 450, y: 408, s: 1.05, fx: 'saute', id: 'chat' },
          { t: 'sac', x: 380, y: 410, s: 0.7, fx: 'apparait', d: 0.4 },
          { t: 'bulle', x: 470, y: 250, txt: T('De la part du marquis !', 'From the Marquis!', 'Quà của hầu tước!'), fx: 'apparait', d: 0.3 },
          { t: 'chandelier', x: 620, y: 380, s: 1 },
        ],
      },
      {
        id: 'la-riviere',
        lieu: T('Au bord de la rivière', 'By the river', 'Bên bờ sông'),
        titre: T('Au secours, le marquis se noie !', 'Help, the Marquis is drowning!', 'Cứu với, hầu tước đuối nước!'),
        texte: T(
          'Le chat crie à l’aide. Le roi s’arrête et offre de beaux habits au « marquis ».',
          'The cat cries for help. The king stops and gives the “Marquis” fine clothes.',
          'Mèo kêu cứu. Nhà vua dừng xe, tặng “hầu tước” bộ quần áo thật đẹp.',
        ),
        recit: T(
          'Un jour, le chat apprit que le roi allait se promener au bord de la rivière avec sa fille, la plus belle princesse du monde. « Maître, va te baigner là où je te dirai », dit le chat. Quand le carrosse passa, le chat cria : « Au secours ! Le marquis de Carabas se noie ! On lui a volé ses habits ! » Le roi fit sortir le jeune homme de l’eau et lui donna un magnifique costume. Ainsi habillé, il avait l’air d’un vrai prince, et la princesse le trouva charmant.',
          'One day, the cat learned that the king would drive along the river with his daughter, the most beautiful princess in the world. “Master, go and bathe where I tell you,” said the cat. When the carriage passed, the cat cried: “Help! The Marquis of Carabas is drowning! Someone stole his clothes!” The king had the young man pulled out of the water and gave him a magnificent suit. Dressed like that, he looked like a real prince, and the princess found him charming.',
          'Một hôm, mèo biết tin nhà vua sẽ đi dạo dọc bờ sông cùng công chúa xinh đẹp nhất trần đời. Mèo bảo: “Chủ hãy xuống tắm ở chỗ tôi chỉ.” Khi xe ngựa đi qua, mèo kêu to: “Cứu với! Hầu tước Carabas đuối nước! Có kẻ lấy mất quần áo của ngài!” Nhà vua sai lính kéo chàng trai lên, tặng chàng bộ áo quần lộng lẫy. Mặc vào, chàng trông như một hoàng tử thật, công chúa thấy chàng thật dễ mến.',
        ),
        pistes: T(
          ['Que crie le chat ?', 'Pourquoi le jeune homme ressemble-t-il à un prince ?'],
          ['What does the cat shout?', 'Why does the young man look like a prince?'],
          ['Mèo kêu lên điều gì?', 'Vì sao chàng trai trông như hoàng tử?'],
        ),
        action: {
          label: T('Arrêter le carrosse', 'Stop the carriage', 'Chặn xe ngựa'),
          aide: T('Le carrosse arrive !', 'Here comes the carriage!', 'Xe ngựa tới rồi!'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'riviere' },
        elements: [
          { t: 'carrosse', x: 560, y: 380, s: 0.85, fx: 'arrive-d', id: 'carrosse' },
          { t: 'cheval', x: 440, y: 384, s: 0.6, fx: 'arrive-d' },
          { p: 'chat', x: 300, y: 390, s: 1, bras: 'haut', fx: 'saute' },
          { p: 'marquis', x: 180, y: 384, s: 0.74, fx: 'apparait', d: 1.2 },
          { t: 'bulle', x: 300, y: 230, txt: T('Au secours !', 'Help!', 'Cứu với!') },
          { t: 'herbe', x: 680, y: 420, s: 0.6, z: 'avant' },
        ],
      },
      {
        id: 'l-ogre',
        lieu: T('Le château de l’ogre', 'The ogre’s castle', 'Lâu đài của yêu tinh'),
        titre: T('L’ogre et la souris', 'The ogre and the mouse', 'Yêu tinh và con chuột'),
        texte: T(
          '« Changez-vous donc en souris ! » L’ogre se transforme… et le chat le croque !',
          '“Turn yourself into a mouse!” The ogre changes… and the cat gobbles him up!',
          '“Ngài biến thành con chuột xem nào!” Yêu tinh biến… và mèo vồ ngay!',
        ),
        recit: T(
          'Le chat courut jusqu’au plus beau château du pays, qui appartenait à un ogre terrible. « On dit que vous pouvez vous changer en lion, est-ce vrai ? » demanda le chat. L’ogre rugit et devint un lion énorme ! Le chat eut très peur, mais il continua : « Je parie que vous ne pouvez pas vous changer en une toute petite souris. » Vexé, l’ogre se transforma en souris… et le chat bondit et l’avala d’un coup !',
          'The cat ran to the finest castle in the land, which belonged to a terrible ogre. “They say you can turn into a lion, is it true?” asked the cat. The ogre roared and became an enormous lion! The cat was very scared, but he went on: “I bet you can’t turn into a tiny little mouse.” Offended, the ogre turned into a mouse… and the cat pounced and swallowed him in one gulp!',
          'Mèo chạy đến tòa lâu đài đẹp nhất xứ, của một tên yêu tinh hung dữ. Mèo hỏi: “Nghe nói ngài biến được thành sư tử, có thật không?” Yêu tinh gầm lên và biến thành một con sư tử khổng lồ! Mèo sợ lắm, nhưng vẫn nói tiếp: “Tôi cá là ngài không biến nổi thành một con chuột bé tí đâu.” Tự ái, yêu tinh biến thành chuột… mèo liền vồ lấy và nuốt chửng!',
        ),
        pistes: T(
          ['Comment le chat piège-t-il l’ogre ?', 'Le chat a-t-il eu peur ? Qu’a-t-il fait quand même ?'],
          ['How does the cat trap the ogre?', 'Was the cat scared? What did he do anyway?'],
          ['Mèo đã gài bẫy yêu tinh thế nào?', 'Mèo có sợ không? Dù sợ, mèo vẫn làm gì?'],
        ),
        action: {
          label: T('Abracadabra !', 'Abracadabra!', 'Biến!'),
          aide: T('L’ogre devient tout petit…', 'The ogre becomes tiny…', 'Yêu tinh bé tí xíu…'),
        },
        decor: { ciel: 'orage', fond: [{ t: 'interieur', c: '#a99c8c' }], sol: 'pierre' },
        elements: [
          { t: 'cheminee', x: 620, y: 410, s: 0.9 },
          { p: 'ogre', x: 330, y: 404, s: 1.25, fx: 'disparait', d: 0.4 },
          { t: 'moineau', x: 330, y: 404, s: 1.3, c: '#9a9aa2', fx: 'apparait', d: 1 },
          { p: 'chat', x: 470, y: 408, s: 1.05, fx: 'saute', d: 1.4, id: 'chat' },
          { t: 'etincelles', x: 330, y: 330, s: 1.6, fx: 'apparait', d: 0.6, c: '#d6b0ff' },
          { t: 'chandelier', x: 160, y: 380, s: 1 },
        ],
      },
      {
        id: 'le-mariage',
        lieu: T('Le château du marquis', 'The Marquis’s castle', 'Lâu đài của hầu tước'),
        titre: T('Bienvenue chez le marquis !', 'Welcome to the Marquis’s home!', 'Chào mừng đến lâu đài hầu tước!'),
        texte: T(
          'Le jeune homme épouse la princesse. Et le chat devient un grand seigneur !',
          'The young man marries the princess. And the cat becomes a great lord!',
          'Chàng trai cưới công chúa. Còn chú mèo trở thành một vị quan lớn!',
        ),
        recit: T(
          'Au même moment, le carrosse du roi arriva devant le château. Le chat ouvrit grand la porte : « Bienvenue, Majesté, au château de monseigneur le marquis de Carabas ! » Le roi fut émerveillé. Quelques jours plus tard, le fils du meunier épousa la princesse. On fit une fête magnifique. Quant au chat, il devint un grand seigneur et ne courut plus après les souris… sauf pour s’amuser !',
          'At that very moment, the king’s carriage arrived at the castle. The cat flung the door open: “Welcome, Your Majesty, to the castle of my lord the Marquis of Carabas!” The king was amazed. A few days later, the miller’s son married the princess. There was a magnificent celebration. As for the cat, he became a great lord and never chased mice again… except for fun!',
          'Đúng lúc ấy, xe ngựa của nhà vua đến trước lâu đài. Mèo mở toang cửa: “Kính chào bệ hạ đến lâu đài của ngài hầu tước Carabas!” Nhà vua trầm trồ thán phục. Ít hôm sau, con trai bác thợ xay cưới công chúa. Tiệc cưới linh đình. Còn chú mèo trở thành một vị quan lớn, chẳng bao giờ phải đuổi chuột nữa… trừ khi để chơi cho vui!',
        ),
        pistes: T(
          ['Que devient le fils du meunier ?', 'Que penses-tu des ruses du chat ?'],
          ['What becomes of the miller’s son?', 'What do you think of the cat’s tricks?'],
          ['Con trai bác thợ xay trở thành ai?', 'Em nghĩ gì về những mưu mẹo của chú mèo?'],
        ),
        action: {
          label: T('Sonner les cloches', 'Ring the bells', 'Rung chuông mừng cưới'),
          aide: T('Vive les mariés !', 'Hooray for the newlyweds!', 'Chúc mừng cô dâu chú rể!'),
        },
        decor: { ciel: 'soir', fond: ['collines'], sol: 'jardin' },
        elements: [
          { t: 'chateau', x: 400, y: 340, s: 0.9, lumiere: true },
          { p: 'marquis', x: 340, y: 404, s: 0.84 },
          { p: 'princesse', x: 420, y: 406, s: 0.82 },
          { p: 'roi', x: 220, y: 404, s: 0.84, bras: 'haut' },
          { p: 'chat', x: 560, y: 408, s: 1.05, bras: 'haut', fx: 'saute', id: 'chat' },
          { t: 'coeur', x: 380, y: 270, s: 1.2, fx: 'eleve' },
          { t: 'etincelles', x: 380, y: 300, s: 2, fx: 'apparait', d: 0.4 },
          { t: 'rosier', x: 660, y: 410, s: 0.7, z: 'avant' },
        ],
      },
    ],
  });
})();
