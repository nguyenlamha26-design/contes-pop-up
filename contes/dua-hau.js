// Sự tích dưa hấu — La légende de la pastèque — The Legend of the Watermelon (Mai An Tiêm)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'dua-hau',
    groupe: 'viet',
    emoji: '🍉',
    couleur: '#3f8c3a',
    titre: T('La légende de la pastèque', 'The Legend of the Watermelon', 'Sự tích dưa hấu'),
    resume: T(
      'Exilé sur une île déserte, Mai An Tiêm plante des graines apportées par les oiseaux… et fait naître un fruit inconnu.',
      'Exiled to a desert island, Mai An Tiêm plants seeds brought by birds… and grows a fruit no one has ever seen.',
      'Bị đày ra đảo hoang, Mai An Tiêm gieo những hạt giống chim mang tới… và trồng nên một thứ quả lạ.',
    ),
    source: T('D’après la légende vietnamienne de Mai An Tiêm.', 'Adapted from the Vietnamese legend of Mai An Tiêm.', 'Phỏng theo truyền thuyết Mai An Tiêm.'),
    morale: T(
      'Ce que l’on obtient par son propre travail a la plus grande valeur. Avec courage et confiance, on peut transformer une île déserte en jardin.',
      'What we earn by our own work is worth the most. With courage and confidence, a desert island can become a garden.',
      'Của cải do chính tay mình làm ra mới đáng quý nhất. Có ý chí và niềm tin, đảo hoang cũng thành vườn trái.',
    ),
    persos: {
      anTiem: { t: 'perso', habit: '#2f6f8a', bas: '#1f3a4a', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#1d1a14' },
      vo: { t: 'perso', robe: true, habit: '#b03a5a', robe2: '#e2b13c', coiffure: 'chignon', cheveux: '#1d1a14' },
      con: { t: 'perso', habit: '#e6b83a', bas: '#8a5a33', coiffure: 'touffe', cheveux: '#1d1a14' },
      vua: { t: 'perso', habit: '#e7b928', bas: '#a37c12', coiffure: 'chignon', chapeau: 'mu-vua', barbe: '#e6e6e6', cheveux: '#e6e6e6', ceinture: '#c0392b' },
      chim: { t: 'oiseau', c: '#f4f4f0', c2: '#3a3a44' },
    },
    scenes: [
      {
        id: 'loi-noi',
        lieu: T('Le palais du roi Hùng', 'King Hùng’s palace', 'Cung điện vua Hùng'),
        titre: T('Une parole qui fâche le roi', 'Words that anger the king', 'Câu nói làm vua giận'),
        texte: T(
          '« Tout ce que j’ai, je le dois à mon travail », dit An Tiêm. Le roi se met en colère.',
          '“Everything I have, I owe to my own work,” says An Tiêm. The king grows angry.',
          '“Của biếu là của lo, của cho là của nợ”, An Tiêm nói. Vua nổi giận.',
        ),
        recit: T(
          'Au temps des rois Hùng vivait un jeune homme honnête et travailleur, Mai An Tiêm. Le roi l’aimait beaucoup et lui offrait souvent des cadeaux. Un jour de fête, les invités félicitaient An Tiêm pour sa richesse. Il répondit simplement : « Les cadeaux sont des dettes. Ce qui compte vraiment, c’est ce que l’on gagne par son propre travail. » Le roi crut qu’An Tiêm était ingrat. Furieux, il l’exila avec sa femme et son fils sur une île déserte, au milieu de la mer.',
          'In the time of the Hùng Kings lived an honest, hard-working young man, Mai An Tiêm. The king liked him very much and often gave him presents. One festival day, the guests praised An Tiêm for his wealth. He simply answered: “Gifts are debts. What truly counts is what we earn by our own work.” The king thought An Tiêm was ungrateful. Furious, he exiled him with his wife and son to a desert island in the middle of the sea.',
          'Thời vua Hùng, có một chàng trai thật thà, chăm chỉ tên là Mai An Tiêm. Vua rất quý chàng, thường ban cho nhiều của cải. Một hôm, trong buổi tiệc, mọi người khen An Tiêm giàu có. Chàng chỉ nói: “Của biếu là của lo, của cho là của nợ. Của mình làm ra mới là của mình.” Vua cho rằng An Tiêm vô ơn. Giận lắm, vua đày chàng cùng vợ con ra một hòn đảo hoang giữa biển khơi.',
        ),
        pistes: T(
          ['Qu’a voulu dire An Tiêm ?', 'Pourquoi le roi est-il fâché ?'],
          ['What did An Tiêm mean?', 'Why is the king angry?'],
          ['An Tiêm muốn nói điều gì?', 'Vì sao vua tức giận?'],
        ),
        action: {
          label: T('Le roi se fâche', 'The king gets angry', 'Vua nổi giận'),
          aide: T('Vers l’île déserte !', 'Off to the desert island!', 'Đày ra đảo hoang!'),
        },
        decor: { ciel: 'palais', fond: [{ t: 'interieur', c: '#f0d9a8' }], sol: 'plancher' },
        elements: [
          { t: 'trone', x: 240, y: 400, s: 0.9, c: '#c9a227' },
          { p: 'vua', x: 240, y: 404, s: 0.86, bras: 'tendu', fx: 'tremble', bouche: 'triste' },
          { p: 'anTiem', x: 440, y: 406, s: 0.84 },
          { p: 'vo', x: 520, y: 408, s: 0.78 },
          { p: 'con', x: 580, y: 410, s: 0.58 },
          { t: 'bulle', x: 440, y: 250, txt: T('Mon travail, ma richesse.', 'My work is my wealth.', 'Của mình làm ra mới quý.') },
          { t: 'lanterne', x: 650, y: 300, s: 1 },
        ],
      },
      {
        id: 'dao-hoang',
        lieu: T('L’île déserte', 'The desert island', 'Đảo hoang'),
        titre: T('Seuls sur l’île', 'Alone on the island', 'Một mình nơi đảo vắng'),
        texte: T(
          'Sur l’île, rien que du sable et des rochers. « Ne pleure pas, dit An Tiêm, nous allons travailler. »',
          'On the island, nothing but sand and rocks. “Don’t cry,” says An Tiêm, “we will work.”',
          'Đảo chỉ toàn cát và đá. An Tiêm bảo vợ: “Đừng khóc, mình sẽ cùng nhau làm lụng.”',
        ),
        recit: T(
          'La barque déposa la petite famille sur une île de sable et de rochers, puis repartit. Il n’y avait ni maison, ni champ, ni eau douce. La femme d’An Tiêm se mit à pleurer. Mais An Tiêm la consola : « Le Ciel nous a donné deux mains pour travailler. Nous allons nous en sortir. » Ils construisirent une cabane, pêchèrent des poissons et creusèrent la terre pour trouver de l’eau.',
          'The boat left the little family on an island of sand and rocks, then sailed away. There was no house, no field and no fresh water. An Tiêm’s wife began to cry. But An Tiêm comforted her: “Heaven gave us two hands to work with. We will manage.” They built a hut, caught fish and dug the ground to find water.',
          'Con thuyền bỏ gia đình nhỏ lại trên một hòn đảo đầy cát đá rồi quay về. Không nhà cửa, không ruộng vườn, không nước ngọt. Vợ An Tiêm òa khóc. An Tiêm an ủi: “Trời cho mình hai bàn tay để làm lụng. Mình sẽ sống được.” Hai vợ chồng dựng lều, bắt cá, đào đất tìm nước ngọt.',
        ),
        pistes: T(
          ['Que trouvent-ils sur l’île ?', 'Comment An Tiêm encourage-t-il sa femme ?'],
          ['What do they find on the island?', 'How does An Tiêm encourage his wife?'],
          ['Trên đảo có những gì?', 'An Tiêm động viên vợ thế nào?'],
        ),
        action: {
          label: T('Construire une cabane', 'Build a hut', 'Dựng lều'),
          aide: T('Un abri pour la famille.', 'A shelter for the family.', 'Chỗ trú cho cả nhà.'),
        },
        decor: { ciel: 'jour', fond: ['mer'], sol: 'sable' },
        elements: [
          { t: 'thuyen', x: 640, y: 300, s: 0.5, voile: true, fx: 'vole-d' },
          { t: 'chaumiere', x: 220, y: 360, s: 0.68, mur: '#c9a26a', toit: '#9a8a5a', fx: 'grandit', id: 'lieu' },
          { t: 'arbre', k: 'palmier', x: 100, y: 384, s: 0.8 },
          { p: 'anTiem', x: 360, y: 404, s: 0.82, bras: 'haut' },
          { p: 'vo', x: 440, y: 406, s: 0.78, bouche: 'triste' },
          { p: 'con', x: 500, y: 408, s: 0.58 },
          { t: 'rocher', x: 600, y: 410, s: 0.8, c: '#a89a8a' },
        ],
      },
      {
        id: 'hat-giong',
        lieu: T('La plage', 'The beach', 'Bãi cát'),
        titre: T('Les graines des oiseaux', 'The birds’ seeds', 'Hạt giống của chim'),
        texte: T(
          'Des oiseaux laissent tomber des graines noires. An Tiêm les plante : « Ce que les oiseaux mangent, l’homme peut le manger. »',
          'Birds drop little black seeds. An Tiêm plants them: “What birds can eat, people can eat.”',
          'Đàn chim thả xuống những hạt đen. An Tiêm đem gieo: “Chim ăn được thì người cũng ăn được.”',
        ),
        recit: T(
          'Un jour, une volée d’oiseaux blancs passa au-dessus de l’île. Ils laissèrent tomber sur le sable de petites graines noires et brillantes. An Tiêm les ramassa et pensa : « Si les oiseaux mangent ce fruit, il doit être bon pour les hommes aussi. » Il prépara la terre, planta les graines et les arrosa chaque jour avec soin. Bientôt, de longues tiges vertes se mirent à ramper sur le sable.',
          'One day, a flock of white birds flew over the island. They dropped small, shiny black seeds onto the sand. An Tiêm gathered them and thought: “If birds eat this fruit, it must be good for people too.” He prepared the soil, planted the seeds and watered them carefully every day. Soon, long green vines began to creep across the sand.',
          'Một hôm, có đàn chim trắng bay ngang qua đảo, thả xuống bãi cát những hạt nhỏ đen bóng. An Tiêm nhặt lên và nghĩ: “Chim ăn được thì người cũng ăn được.” Chàng xới đất, gieo hạt, ngày ngày cẩn thận tưới nước. Ít lâu sau, những dây leo xanh mướt bò lan khắp bãi cát.',
        ),
        pistes: T(
          ['D’où viennent les graines ?', 'Comment An Tiêm sait-il qu’on peut les manger ?'],
          ['Where do the seeds come from?', 'How does An Tiêm know they can be eaten?'],
          ['Hạt giống từ đâu mà có?', 'Vì sao An Tiêm đoán là ăn được?'],
        ),
        action: {
          label: T('Planter les graines', 'Plant the seeds', 'Gieo hạt'),
          aide: T('Les tiges poussent sur le sable.', 'The vines grow on the sand.', 'Dây dưa bò lan trên cát.'),
        },
        decor: { ciel: 'jour', fond: ['mer'], sol: 'sable' },
        elements: [
          { p: 'chim', x: 300, y: 210, s: 0.55, fx: 'arrive-g' },
          { p: 'chim', x: 470, y: 180, s: 0.45, fx: 'arrive-g', d: 0.3 },
          { t: 'cailloux', x: 400, y: 412, s: 0.8, n: 5, c: '#2a1d18' },
          { t: 'herbe', x: 380, y: 414, s: 0.8, fx: 'grandit', d: 0.8 },
          { t: 'herbe', x: 480, y: 410, s: 0.7, fx: 'grandit', d: 1 },
          { p: 'anTiem', x: 260, y: 404, s: 0.84, bras: 'tendu' },
          { p: 'con', x: 580, y: 408, s: 0.58, bras: 'haut' },
          { t: 'arbre', k: 'palmier', x: 680, y: 384, s: 0.8 },
        ],
      },
      {
        id: 'qua-la',
        lieu: T('Le jardin de l’île', 'The island garden', 'Vườn dưa trên đảo'),
        titre: T('Un fruit rouge et sucré', 'A sweet red fruit', 'Quả lạ ruột đỏ'),
        texte: T(
          'De gros fruits verts poussent partout. Dedans, la chair est rouge, juteuse et sucrée !',
          'Big green fruits grow everywhere. Inside, the flesh is red, juicy and sweet!',
          'Quả xanh to mọc khắp nơi. Bổ ra, ruột đỏ, mọng nước, ngọt lịm!',
        ),
        recit: T(
          'Quelques mois plus tard, l’île était couverte de gros fruits ronds à la peau verte et rayée. An Tiêm en ouvrit un : la chair était rouge vif, piquée de graines noires, juteuse et sucrée comme le miel ! Toute la famille goûta en riant. Ils l’appelèrent « dưa hấu », la pastèque. Ils plantèrent encore et encore, et bientôt l’île déserte devint un grand jardin vert.',
          'A few months later, the island was covered with big round fruits with striped green skin. An Tiêm opened one: the flesh was bright red, dotted with black seeds, juicy and sweet as honey! The whole family tasted it, laughing. They called it “dưa hấu”, the watermelon. They planted again and again, and soon the desert island became a big green garden.',
          'Vài tháng sau, khắp đảo đầy những quả tròn to, vỏ xanh có sọc. An Tiêm bổ một quả: ruột đỏ tươi, điểm hạt đen nhánh, mọng nước và ngọt như mật! Cả nhà vừa ăn vừa cười. Họ gọi đó là dưa hấu. Rồi họ trồng thêm, trồng mãi, chẳng bao lâu đảo hoang đã thành một khu vườn xanh tươi.',
        ),
        pistes: T(
          ['À quoi ressemble l’intérieur du fruit ?', 'Qu’est devenue l’île ?'],
          ['What does the inside of the fruit look like?', 'What has the island become?'],
          ['Ruột quả dưa trông thế nào?', 'Hòn đảo đã thay đổi ra sao?'],
        ),
        action: {
          label: T('Ouvrir une pastèque', 'Cut open a watermelon', 'Bổ dưa'),
          aide: T('Toute rouge et sucrée !', 'All red and sweet!', 'Đỏ tươi và ngọt lịm!'),
        },
        decor: { ciel: 'jour', fond: ['mer'], sol: 'sable' },
        elements: [
          { t: 'chaumiere', x: 170, y: 360, s: 0.66, mur: '#c9a26a', toit: '#9a8a5a' },
          { t: 'pasteque', x: 300, y: 414, s: 1.2 },
          { t: 'pasteque', x: 560, y: 410, s: 1.3 },
          { t: 'pasteque', x: 640, y: 418, s: 1.1 },
          { t: 'pasteque', x: 420, y: 404, s: 1.3, ouverte: true, fx: 'grandit', id: 'dua' },
          { p: 'anTiem', x: 360, y: 404, s: 0.82, bras: 'haut' },
          { p: 'vo', x: 490, y: 406, s: 0.78 },
          { p: 'con', x: 530, y: 410, s: 0.58, fx: 'saute', d: 0.6 },
          { t: 'etincelles', x: 420, y: 370, s: 1, fx: 'apparait', d: 0.4 },
        ],
      },
      {
        id: 'tro-ve',
        lieu: T('La mer', 'The sea', 'Biển khơi'),
        titre: T('Le retour', 'The return', 'Trở về đất liền'),
        texte: T(
          'An Tiêm grave son nom sur des pastèques et les lance à la mer. Le roi les découvre et le rappelle.',
          'An Tiêm carves his name on watermelons and throws them into the sea. The king finds them and calls him back.',
          'An Tiêm khắc tên lên quả dưa rồi thả xuống biển. Vua biết chuyện, cho đón chàng về.',
        ),
        recit: T(
          'An Tiêm grava son nom sur des pastèques et les confia aux vagues. Des marins les trouvèrent, les goûtèrent et vinrent à l’île pour en échanger contre du riz et des outils. La nouvelle arriva jusqu’au palais. Le roi comprit qu’An Tiêm avait raison : ce qu’on gagne par son travail est la vraie richesse. Il envoya un bateau pour ramener la famille, et An Tiêm apporta les graines de pastèque pour les offrir à tout le pays. Depuis, au Têt, on offre des pastèques rouges, symboles de bonheur.',
          'An Tiêm carved his name on watermelons and gave them to the waves. Sailors found them, tasted them and came to the island to trade rice and tools for more. The news reached the palace. The king understood that An Tiêm had been right: what we earn by our work is true wealth. He sent a ship to bring the family home, and An Tiêm brought the watermelon seeds to share with the whole country. Since then, at Tết, people give red watermelons as a symbol of happiness.',
          'An Tiêm khắc tên mình lên quả dưa rồi thả xuống biển. Thuyền buôn vớt được, ăn thấy ngon, liền tìm ra đảo đổi gạo, đổi dụng cụ lấy dưa. Tin đồn đến tai nhà vua. Vua hiểu rằng An Tiêm nói đúng: của mình làm ra mới là của quý. Vua sai thuyền ra đón cả nhà về, An Tiêm mang theo hạt giống dưa hấu để trồng khắp nơi. Từ đó, mỗi dịp Tết, người ta bày dưa hấu ruột đỏ để cầu may mắn.',
        ),
        pistes: T(
          ['Comment le roi entend-il parler de la pastèque ?', 'Pourquoi offre-t-on des pastèques au Têt ?'],
          ['How does the king hear about the watermelon?', 'Why are watermelons given at Tết?'],
          ['Vua biết chuyện quả dưa nhờ đâu?', 'Vì sao ngày Tết người ta bày dưa hấu?'],
        ),
        action: {
          label: T('Lancer les pastèques', 'Toss the watermelons', 'Thả dưa xuống biển'),
          aide: T('Les vagues les emportent…', 'The waves carry them away…', 'Sóng cuốn dưa đi xa…'),
        },
        decor: { ciel: 'soir', fond: ['mer'], sol: 'mer' },
        elements: [
          { t: 'ile', x: 180, y: 380, s: 0.8 },
          { p: 'anTiem', x: 170, y: 352, s: 0.62, bras: 'tendu' },
          { t: 'pasteque', x: 290, y: 400, s: 0.9, nom: true, fx: 'vole-d', id: 'dua' },
          { t: 'pasteque', x: 340, y: 410, s: 0.8, nom: true, fx: 'vole-d', d: 0.3 },
          { t: 'thuyen', x: 580, y: 384, s: 0.9, voile: true, fx: 'arrive-d', d: 1 },
          { t: 'vague', x: 460, y: 432, s: 0.6, z: 'avant' },
          { t: 'vague', x: 700, y: 430, s: 0.5, f: 1, z: 'avant' },
        ],
      },
    ],
  });
})();
