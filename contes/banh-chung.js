// Bánh chưng bánh giầy — Le gâteau carré et le gâteau rond — The Square Cake and the Round Cake
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'banh-chung',
    groupe: 'viet',
    emoji: '🟩',
    couleur: '#4f8a3a',
    titre: T('Le gâteau carré et le gâteau rond', 'The Square Cake and the Round Cake', 'Bánh chưng bánh giầy'),
    resume: T(
      'Le roi choisira son successeur parmi ses fils grâce au meilleur plat. Le plus pauvre n’a que du riz… et une idée venue d’un rêve.',
      'The king will choose his heir by the best dish his sons bring. The poorest has only rice… and an idea from a dream.',
      'Vua chọn người nối ngôi qua món lễ dâng tổ tiên. Lang Liêu nghèo chỉ có gạo… và một giấc mơ.',
    ),
    source: T('D’après la légende vietnamienne « Bánh chưng bánh giầy ».', 'Adapted from the Vietnamese legend “Bánh chưng bánh giầy”.', 'Phỏng theo truyền thuyết Việt Nam.'),
    morale: T(
      'Les choses les plus simples, faites avec le cœur, valent plus que les trésors rares. Le riz, fruit du travail, nourrit tout un peuple.',
      'The simplest things, made with love, are worth more than rare treasures. Rice, the fruit of work, feeds a whole people.',
      'Những thứ giản dị làm bằng cả tấm lòng quý hơn của ngon vật lạ. Hạt gạo là nguồn sống của cả dân tộc.',
    ),
    persos: {
      vua: { t: 'perso', habit: '#e7b928', bas: '#a37c12', coiffure: 'chignon', chapeau: 'mu-vua', barbe: '#e6e6e6', cheveux: '#e6e6e6', ceinture: '#c0392b' },
      langLieu: { t: 'perso', habit: '#9b7a52', bas: '#5b4630', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#5b4630' },
      anh1: { t: 'perso', habit: '#5b3fa0', bas: '#2c2450', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#c9a227', ceinture: '#c9a227' },
      anh2: { t: 'perso', habit: '#c0392b', bas: '#7a1f18', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#1d1a14', ceinture: '#c9a227' },
      than: { t: 'perso', habit: '#f6f0e6', bas: '#d9d0c0', coiffure: 'chignon', cheveux: '#ffffff', barbe: '#ffffff', tient: 'canne', robe: true, robe2: '#e8e0d0' },
    },
    scenes: [
      {
        id: 'loi-vua',
        lieu: T('La cour du roi Hùng', 'King Hùng’s court', 'Triều đình vua Hùng'),
        titre: T('Le défi du roi', 'The king’s challenge', 'Lời vua truyền'),
        texte: T(
          '« Celui qui m’apportera le plat le plus digne de nos ancêtres sera roi après moi. »',
          '“Whoever brings me the dish most worthy of our ancestors will be king after me.”',
          '“Ai làm vừa ý ta, dâng lễ Tiên vương hợp ý, ta sẽ truyền ngôi cho.”',
        ),
        recit: T(
          'Le sixième roi Hùng devenait vieux. Il avait vingt fils et ne savait pas lequel choisir pour lui succéder. Il les réunit et déclara : « Au Nouvel An, chacun m’apportera un plat pour honorer nos ancêtres. Celui dont l’offrande me plaira le plus deviendra roi. » Aussitôt, les princes partirent chercher les mets les plus rares : poissons des mers lointaines, oiseaux des forêts, fruits précieux…',
          'The sixth Hùng King was growing old. He had twenty sons and did not know which one to choose to succeed him. He gathered them and announced: “At the New Year, each of you will bring me a dish to honour our ancestors. The one whose offering pleases me most will become king.” At once, the princes set off to find the rarest delicacies: fish from distant seas, birds from the forests, precious fruits…',
          'Vua Hùng thứ sáu đã già, muốn truyền ngôi nhưng có tới hai mươi người con, chưa biết chọn ai. Vua gọi các con lại và phán: “Nhân lễ Tiên vương, ai làm vừa ý ta, ta sẽ truyền ngôi cho, có Tiên vương chứng giám.” Các lang đua nhau đi tìm của ngon vật lạ: cá biển xa, chim rừng sâu, trái cây quý…',
        ),
        pistes: T(
          ['Que demande le roi à ses fils ?', 'Que cherchent les princes ?'],
          ['What does the king ask of his sons?', 'What do the princes look for?'],
          ['Vua yêu cầu các con làm gì?', 'Các lang đi tìm những gì?'],
        ),
        action: {
          label: T('Annoncer le défi', 'Announce the challenge', 'Truyền lệnh'),
          aide: T('Les princes partent chercher des trésors.', 'The princes rush off to find treasures.', 'Các lang tỏa đi tìm của ngon.'),
        },
        decor: { ciel: 'palais', fond: [{ t: 'interieur', c: '#f0d9a8' }], sol: 'plancher' },
        elements: [
          { t: 'trone', x: 400, y: 400, s: 0.9, c: '#c9a227' },
          { p: 'vua', x: 400, y: 404, s: 0.86, bras: 'haut' },
          { p: 'anh1', x: 240, y: 406, s: 0.8, fx: 'marche-g', d: 0.5 },
          { p: 'anh2', x: 160, y: 408, s: 0.78, fx: 'marche-g', d: 0.7 },
          { p: 'langLieu', x: 580, y: 406, s: 0.8, bouche: 'triste' },
          { t: 'lanterne', x: 680, y: 300, s: 1 },
          { t: 'lanterne', x: 120, y: 300, s: 1 },
        ],
      },
      {
        id: 'lang-lieu',
        lieu: T('La rizière de Lang Liêu', 'Lang Liêu’s rice field', 'Ruộng lúa của Lang Liêu'),
        titre: T('Le prince pauvre', 'The poor prince', 'Lang Liêu nghèo'),
        texte: T(
          'Lang Liêu, le dix-huitième fils, ne cultive que du riz. Il n’a rien de rare à offrir.',
          'Lang Liêu, the eighteenth son, only grows rice. He has nothing rare to offer.',
          'Lang Liêu, người con thứ mười tám, chỉ biết trồng lúa. Chàng chẳng có của ngon vật lạ.',
        ),
        recit: T(
          'Le dix-huitième prince, Lang Liêu, avait perdu sa mère très tôt. Il vivait simplement à la campagne et cultivait la terre. Dans sa maison, il n’y avait que du riz, des haricots et quelques cochons. Pendant que ses frères rapportaient des merveilles, Lang Liêu restait assis au bord de sa rizière, triste et inquiet : « Que pourrais-je bien offrir à nos ancêtres ? »',
          'The eighteenth prince, Lang Liêu, had lost his mother very young. He lived simply in the countryside and worked the land. In his house there was only rice, beans and a few pigs. While his brothers brought back wonders, Lang Liêu sat by his rice field, sad and worried: “What could I possibly offer our ancestors?”',
          'Người con thứ mười tám là Lang Liêu, mẹ mất sớm. Chàng sống giản dị ở nông thôn, chỉ chăm việc đồng áng. Trong nhà chỉ có lúa gạo, đậu xanh và mấy con lợn. Trong khi các anh tìm được bao của quý, Lang Liêu ngồi bên bờ ruộng, buồn rầu lo lắng: “Mình biết lấy gì dâng lên Tiên vương đây?”',
        ),
        pistes: T(
          ['Qu’y a-t-il dans la maison de Lang Liêu ?', 'Pourquoi est-il inquiet ?'],
          ['What is in Lang Liêu’s house?', 'Why is he worried?'],
          ['Nhà Lang Liêu có những gì?', 'Vì sao chàng lo lắng?'],
        ),
        action: {
          label: T('Récolter le riz', 'Harvest the rice', 'Gặt lúa'),
          aide: T('Le riz pousse, doré et généreux.', 'The rice grows, golden and plentiful.', 'Lúa chín vàng, trĩu hạt.'),
        },
        decor: { ciel: 'soir', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'maisonviet', x: 180, y: 352, s: 0.72 },
          { t: 'lua', x: 400, y: 412, s: 1.1, fx: 'grandit', id: 'lua' },
          { t: 'lua', x: 560, y: 416, s: 1, fx: 'grandit', d: 0.3 },
          { p: 'langLieu', x: 320, y: 404, s: 0.84, bouche: 'triste' },
          { t: 'panier', x: 360, y: 412, s: 0.8 },
          { t: 'arbre', k: 'bambou', x: 680, y: 390, s: 0.9 },
        ],
      },
      {
        id: 'giac-mo',
        lieu: T('La maison de Lang Liêu, la nuit', 'Lang Liêu’s house at night', 'Nhà Lang Liêu ban đêm'),
        titre: T('Le rêve', 'The dream', 'Giấc mộng'),
        texte: T(
          'Un génie apparaît en rêve : « Rien n’est plus précieux que le riz. Fais-en des gâteaux ! »',
          'A spirit appears in a dream: “Nothing is more precious than rice. Make cakes with it!”',
          'Một vị thần hiện về trong mộng: “Không gì quý bằng hạt gạo. Hãy lấy gạo làm bánh!”',
        ),
        recit: T(
          'Une nuit, un vieillard à la barbe blanche apparut en rêve à Lang Liêu. « Mon enfant, rien au monde n’est plus précieux que le riz, qui nourrit les hommes chaque jour. Prends du riz gluant et fais-en deux gâteaux : un carré, comme la Terre, et un rond, comme le Ciel. » Lang Liêu se réveilla, le cœur plein de joie. Il savait enfin quoi offrir !',
          'One night, an old man with a white beard appeared to Lang Liêu in a dream. “My child, nothing in the world is more precious than rice, which feeds people every day. Take sticky rice and make two cakes: a square one, like the Earth, and a round one, like the Sky.” Lang Liêu woke up, his heart full of joy. At last he knew what to offer!',
          'Một đêm, Lang Liêu nằm mộng thấy một ông cụ râu tóc bạc phơ hiện về: “Con ơi, trong trời đất không gì quý bằng hạt gạo, nuôi sống con người hằng ngày. Hãy lấy gạo nếp làm bánh: một chiếc vuông tượng trưng cho Đất, một chiếc tròn tượng trưng cho Trời.” Lang Liêu tỉnh dậy, mừng rỡ vô cùng. Cuối cùng chàng đã biết phải dâng lễ gì!',
        ),
        pistes: T(
          ['Que conseille le génie ?', 'Que représentent le carré et le rond ?'],
          ['What does the spirit advise?', 'What do the square and the round shapes represent?'],
          ['Vị thần đã mách điều gì?', 'Bánh vuông và bánh tròn tượng trưng cho gì?'],
        ),
        action: {
          label: T('Faire apparaître le génie', 'Make the spirit appear', 'Thần hiện về'),
          aide: T('Écoute son conseil…', 'Listen to his advice…', 'Lắng nghe lời thần dặn…'),
        },
        decor: { ciel: 'nuit', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'maisonviet', x: 220, y: 352, s: 0.78, mur: '#d9c08a' },
          { p: 'langLieu', x: 380, y: 404, s: 0.8, yeuxFermes: true },
          { t: 'halo', x: 540, y: 360, r: 90, fx: 'apparait' },
          { p: 'than', x: 540, y: 400, s: 0.86, bras: 'tendu', fx: 'apparait', d: 0.3, id: 'than' },
          { t: 'banh', x: 470, y: 300, s: 0.9, fx: 'apparait', d: 1 },
          { t: 'banh', k: 'giay', x: 610, y: 300, s: 0.9, fx: 'apparait', d: 1.2 },
          { t: 'nuage', x: 540, y: 430, s: 1.2, o: 0.5, z: 'avant' },
        ],
      },
      {
        id: 'lam-banh',
        lieu: T('La cuisine', 'The kitchen', 'Gian bếp'),
        titre: T('On prépare les gâteaux', 'Making the cakes', 'Gói bánh'),
        texte: T(
          'Riz gluant, haricots, porc et feuilles vertes : Lang Liêu emballe des gâteaux carrés et pile des gâteaux ronds.',
          'Sticky rice, beans, pork and green leaves: Lang Liêu wraps square cakes and pounds round ones.',
          'Gạo nếp, đậu xanh, thịt lợn, lá dong: Lang Liêu gói bánh vuông và giã bánh tròn.',
        ),
        recit: T(
          'Lang Liêu choisit le riz gluant le plus blanc et le plus rond. Il le lava, puis l’enveloppa dans des feuilles vertes, avec des haricots et de la viande au milieu. Il les attacha bien carrés avec des liens de bambou et les fit cuire toute une nuit. Puis il pila du riz cuit pour façonner des gâteaux tout ronds et tout blancs. Sa femme l’aida, et toute la maison sentait bon.',
          'Lang Liêu chose the whitest, roundest sticky rice. He washed it, then wrapped it in green leaves, with beans and meat in the middle. He tied them nice and square with bamboo strings and cooked them all night long. Then he pounded cooked rice to shape round, white cakes. His wife helped him, and the whole house smelled wonderful.',
          'Lang Liêu chọn thứ gạo nếp trắng tinh, tròn mẩy. Chàng vo gạo, lấy lá dong xanh gói lại, giữa có đậu xanh và thịt lợn. Chàng buộc lạt tre cho thật vuông vắn rồi luộc suốt một đêm. Sau đó, chàng đồ xôi, giã nhuyễn, nặn thành những chiếc bánh tròn trắng muốt. Vợ chàng cùng phụ giúp, cả gian nhà thơm lừng.',
        ),
        pistes: T(
          ['Quels ingrédients utilise Lang Liêu ?', 'Combien de temps cuit le gâteau carré ?'],
          ['What ingredients does Lang Liêu use?', 'How long does the square cake cook?'],
          ['Lang Liêu dùng những nguyên liệu gì?', 'Bánh chưng được luộc trong bao lâu?'],
        ),
        action: {
          label: T('Emballer les gâteaux', 'Wrap the cakes', 'Gói bánh'),
          aide: T('Un, deux, trois gâteaux !', 'One, two, three cakes!', 'Một, hai, ba chiếc bánh!'),
        },
        decor: { ciel: 'aube', fond: [{ t: 'interieur', c: '#e0c79a' }], sol: 'plancher' },
        elements: [
          { t: 'feu', x: 160, y: 412, s: 1.4 },
          { t: 'marmite', x: 160, y: 394, s: 1 },
          { p: 'langLieu', x: 330, y: 404, s: 0.84, bras: 'tendu' },
          { t: 'banh', x: 430, y: 410, s: 1, fx: 'apparait', id: 'banh' },
          { t: 'banh', x: 500, y: 414, s: 1, fx: 'apparait', d: 0.4 },
          { t: 'banh', k: 'giay', x: 580, y: 410, s: 1, fx: 'apparait', d: 0.8 },
          { t: 'banh', k: 'giay', x: 640, y: 414, s: 1, fx: 'apparait', d: 1.1 },
        ],
      },
      {
        id: 'truyen-ngoi',
        lieu: T('Le temple des ancêtres', 'The ancestors’ temple', 'Lễ Tiên vương'),
        titre: T('Le choix du roi', 'The king’s choice', 'Vua chọn người nối ngôi'),
        texte: T(
          'Le roi goûte les gâteaux de Lang Liêu et sourit : « Voilà l’offrande la plus précieuse. »',
          'The king tastes Lang Liêu’s cakes and smiles: “Here is the most precious offering.”',
          'Vua nếm bánh của Lang Liêu và mỉm cười: “Đây là lễ vật quý nhất.”',
        ),
        recit: T(
          'Le jour du Nouvel An, les princes déposèrent devant l’autel des plats splendides. Le roi passa devant eux sans s’arrêter longtemps. Puis il vit les gâteaux simples de Lang Liêu et demanda ce qu’ils signifiaient. Lang Liêu raconta son rêve. Le roi goûta, réfléchit, puis déclara : « Ces gâteaux sont faits de riz, notre nourriture de chaque jour. Le carré est la Terre, le rond est le Ciel. Lang Liêu sera roi ! » Depuis, au Têt, chaque famille vietnamienne prépare le bánh chưng et le bánh giầy.',
          'On New Year’s Day, the princes placed splendid dishes before the altar. The king walked past them without stopping long. Then he saw Lang Liêu’s simple cakes and asked what they meant. Lang Liêu told him about his dream. The king tasted, thought, then declared: “These cakes are made of rice, our daily food. The square is the Earth, the round is the Sky. Lang Liêu shall be king!” Since then, at Tết, every Vietnamese family makes bánh chưng and bánh giầy.',
          'Đến ngày lễ, các lang bày lên mâm cỗ bao nhiêu sơn hào hải vị. Vua đi qua, chỉ liếc nhìn. Đến mâm của Lang Liêu, vua dừng lại, hỏi ý nghĩa. Lang Liêu kể lại giấc mộng. Vua nếm thử, ngẫm nghĩ rồi phán: “Bánh làm bằng gạo, thứ nuôi sống con người. Bánh vuông là Đất, bánh tròn là Trời. Ta truyền ngôi cho Lang Liêu!” Từ đó, mỗi dịp Tết, nhà nhà người Việt lại gói bánh chưng, làm bánh giầy.',
        ),
        pistes: T(
          ['Pourquoi le roi choisit-il Lang Liêu ?', 'Quand prépare-t-on le bánh chưng ?'],
          ['Why does the king choose Lang Liêu?', 'When do people make bánh chưng?'],
          ['Vì sao vua chọn Lang Liêu?', 'Người ta gói bánh chưng vào dịp nào?'],
        ),
        action: {
          label: T('Couronner Lang Liêu', 'Crown Lang Liêu', 'Truyền ngôi'),
          aide: T('Vive le nouveau roi !', 'Long live the new king!', 'Muôn năm vua mới!'),
        },
        decor: { ciel: 'palais', fond: ['montagnes'], sol: 'pierre' },
        elements: [
          { t: 'dinh', x: 400, y: 350, s: 0.95 },
          { p: 'vua', x: 260, y: 404, s: 0.86, bras: 'tendu' },
          { p: 'langLieu', x: 400, y: 406, s: 0.84, chapeau: 'mu-vua', fx: 'saute', id: 'langLieu' },
          { t: 'banh', x: 490, y: 414, s: 0.9 },
          { t: 'banh', k: 'giay', x: 550, y: 414, s: 0.9 },
          { p: 'anh1', x: 640, y: 408, s: 0.76 },
          { t: 'etincelles', x: 400, y: 300, s: 1.6, fx: 'apparait', d: 0.3 },
          { t: 'lanterne', x: 140, y: 300, s: 1 },
        ],
      },
    ],
  });
})();
