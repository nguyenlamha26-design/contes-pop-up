// La Petite Poucette — Thumbelina — Cô bé tí hon (Andersen, 1835) — style papier découpé
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'poucette',
    groupe: 'monde',
    style: 'papier',
    emoji: '🌷',
    couleur: '#c2506e',
    titre: T('La Petite Poucette', 'Thumbelina', 'Cô bé tí hon'),
    resume: T(
      'Née dans une tulipe, Poucette n’est pas plus grande qu’un pouce. Enlevée par un crapaud, recueillie par une souris, elle sauve une hirondelle.',
      'Born in a tulip, Thumbelina is no bigger than a thumb. Carried off by a toad, taken in by a mouse, she saves a swallow.',
      'Sinh ra trong một bông tulip, cô bé chỉ bé bằng ngón tay cái. Bị cóc bắt đi, được chuột cưu mang, cô cứu sống một chú chim én.',
    ),
    source: T('D’après « La Petite Poucette » de Hans Christian Andersen (1835).', 'Adapted from “Thumbelina” by Hans Christian Andersen (1835).', 'Phỏng theo “Cô bé tí hon” của Hans Christian Andersen (1835).'),
    morale: T(
      'Un petit geste de bonté n’est jamais perdu. Et chacun a le droit de choisir sa vie, même le plus petit.',
      'A small act of kindness is never wasted. And everyone has the right to choose their own life, even the smallest.',
      'Một việc tốt dù nhỏ cũng không bao giờ uổng phí. Và ai cũng có quyền chọn cuộc sống của mình, dù bé nhỏ đến đâu.',
    ),
    persos: {
      poucette: { t: 'perso', robe: true, habit: '#f2a0b8', robe2: '#fff0f4', coiffure: 'long', cheveux: '#e2b13c', chapeau: 'fleur' },
      femme: { t: 'perso', robe: true, habit: '#4f7fa8', robe2: '#dfe9f2', coiffure: 'chignon', cheveux: '#6b4226' },
      prince: { t: 'perso', habit: '#7fc48a', bas: '#4f8a5a', coiffure: 'court', cheveux: '#e2b13c', chapeau: 'couronne', ailes: true },
      souris: { t: 'rat', c: '#b08a6a', tablier: true },
      hirondelle: { t: 'hirondelle' },
    },
    scenes: [
      {
        id: 'la-tulipe',
        lieu: T('Le pot de fleurs', 'The flowerpot', 'Chậu hoa'),
        titre: T('Née dans une fleur', 'Born in a flower', 'Sinh ra từ bông hoa'),
        texte: T(
          'Une femme plante un grain d’orge magique. Une tulipe s’ouvre… et au milieu, une toute petite fille !',
          'A woman plants a magic barleycorn. A tulip opens… and in the middle, a tiny little girl!',
          'Một người phụ nữ gieo hạt lúa mạch thần. Bông tulip nở ra… giữa hoa là một cô bé tí xíu!',
        ),
        recit: T(
          'Il était une fois une femme qui rêvait d’avoir un tout petit enfant. Une bonne fée lui donna un grain d’orge magique. La femme le planta, et aussitôt poussa une grande tulipe aux pétales fermés. « Quelle belle fleur ! » dit-elle, et elle l’embrassa. Pop ! la fleur s’ouvrit. Au milieu était assise une petite fille, fine et jolie, pas plus haute qu’un pouce. On l’appela Poucette. Une coquille de noix lui servait de lit, et une feuille de rose de couverture.',
          'Once upon a time there was a woman who dreamed of having a tiny little child. A good fairy gave her a magic barleycorn. The woman planted it, and at once up grew a tall tulip with its petals closed. “What a beautiful flower!” she said, and she kissed it. Pop! the flower opened. In the middle sat a little girl, dainty and pretty, no taller than a thumb. They called her Thumbelina. A walnut shell was her bed, and a rose petal her blanket.',
          'Ngày xưa, có một người phụ nữ ước ao có một đứa con bé xíu. Bà tiên tốt bụng cho bà một hạt lúa mạch thần. Bà gieo xuống, lập tức mọc lên một bông tulip lớn, cánh còn khép chặt. “Bông hoa đẹp quá!” bà nói rồi hôn lên hoa. Bụp! hoa nở bung. Giữa hoa là một cô bé xinh xắn, chỉ cao bằng ngón tay cái. Người ta gọi cô là cô bé tí hon. Giường cô là vỏ quả óc chó, chăn là cánh hoa hồng.',
        ),
        pistes: T(
          ['D’où vient Poucette ?', 'Quels objets trouverais-tu pour faire sa maison ?'],
          ['Where does Thumbelina come from?', 'Which objects would you use to make her a house?'],
          ['Cô bé tí hon từ đâu mà ra?', 'Em sẽ dùng những đồ vật gì để làm nhà cho cô?'],
        ),
        action: {
          label: T('Embrasser la fleur', 'Kiss the flower', 'Hôn bông hoa'),
          aide: T('Pop ! La tulipe s’ouvre.', 'Pop! The tulip opens.', 'Bụp! Hoa tulip nở ra.'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'jardin' },
        elements: [
          { p: 'femme', x: 220, y: 404, s: 1, bras: 'tendu' },
          { t: 'tulipe', x: 430, y: 408, s: 1.6, fx: 'disparait', d: 0.2 },
          { p: 'poucette', x: 430, y: 288, s: 0.56, bras: 'haut', fx: 'apparait', d: 0.9, id: 'poucette' },
          { t: 'tulipe', ouverte: true, x: 430, y: 408, s: 1.6, fx: 'apparait', d: 0.6 },
          { t: 'tulipe', x: 560, y: 402, s: 0.8, c: '#f2c230' },
          { t: 'tulipe', x: 610, y: 406, s: 0.9, c: '#b28bd6' },
          { t: 'etincelles', x: 430, y: 270, s: 1.2, fx: 'apparait', d: 0.7 },
        ],
      },
      {
        id: 'le-nenuphar',
        lieu: T('L’étang', 'The pond', 'Đầm nước'),
        titre: T('Prisonnière du nénuphar', 'Prisoner on the lily pad', 'Bị giam trên lá súng'),
        texte: T(
          'Un crapaud enlève Poucette pour la marier à son fils. Les poissons coupent la tige du nénuphar !',
          'A toad carries off Thumbelina to marry her to her son. The fish nibble through the lily stem!',
          'Mụ cóc bắt cô bé về làm vợ cho con trai. Đàn cá cắn đứt cuống lá súng để cứu cô!',
        ),
        recit: T(
          'Une nuit, une vieille femelle crapaud entra par la fenêtre. « Voilà une jolie femme pour mon fils ! » coassa-t-elle. Elle emporta la coquille de noix avec Poucette endormie et la posa sur une feuille de nénuphar au milieu de l’étang. À son réveil, Poucette pleura : de l’eau partout, et aucun chemin pour rentrer ! Les petits poissons entendirent ses pleurs. Ils la trouvèrent si gentille qu’ils rongèrent la tige de la feuille. Et la feuille partit au fil de l’eau, emportant Poucette très loin des crapauds.',
          'One night, an old mother toad came in through the window. “There’s a pretty wife for my son!” she croaked. She took the walnut shell with Thumbelina asleep inside and set it on a lily pad in the middle of the pond. When she woke, Thumbelina wept: water everywhere, and no way home! The little fish heard her crying. They thought her so sweet that they nibbled through the stem of the leaf. And the leaf floated down the stream, carrying Thumbelina far away from the toads.',
          'Một đêm, mụ cóc già chui vào qua cửa sổ. “Vợ đẹp cho con trai ta đây!” mụ kêu ồm ộp. Mụ mang vỏ quả óc chó có cô bé đang ngủ, đặt lên lá súng giữa đầm. Tỉnh dậy, cô bé òa khóc: xung quanh toàn nước, chẳng có lối về! Đàn cá nhỏ nghe tiếng khóc. Thấy cô dễ thương quá, chúng cắn đứt cuống lá. Chiếc lá trôi theo dòng nước, đưa cô bé đi thật xa lũ cóc.',
        ),
        pistes: T(
          ['Que veut la vieille femelle crapaud ?', 'Comment les poissons aident-ils Poucette ?'],
          ['What does the old mother toad want?', 'How do the fish help Thumbelina?'],
          ['Mụ cóc già muốn gì?', 'Đàn cá đã giúp cô bé như thế nào?'],
        ),
        action: {
          label: T('Libérer la feuille', 'Free the lily pad', 'Thả lá trôi đi'),
          aide: T('Merci, petits poissons !', 'Thank you, little fish!', 'Cảm ơn đàn cá nhỏ!'),
        },
        decor: { ciel: 'aube', fond: ['foret'], sol: 'mer', cadre: 'feuilles' },
        elements: [
          { t: 'nenuphar', x: 180, y: 370, s: 0.9 },
          { t: 'crapaud', x: 180, y: 364, s: 0.95, fx: 'saute' },
          { t: 'nenuphar', x: 390, y: 394, s: 1.2, fleur: false, fx: 'marche-d', d: 0.4 },
          { p: 'poucette', x: 390, y: 386, s: 0.72, bouche: 'triste', fx: 'marche-d', d: 0.4, id: 'poucette' },
          { t: 'poisson', x: 320, y: 414, s: 0.75, f: 1, fx: 'saute' },
          { t: 'poisson', x: 470, y: 416, s: 0.7, c: '#e2574f', fx: 'saute', d: 0.2 },
          { t: 'nenuphar', x: 640, y: 372, s: 0.7 },
        ],
      },
      {
        id: 'la-souris',
        lieu: T('La maison sous le champ', 'The house beneath the field', 'Ngôi nhà dưới cánh đồng'),
        titre: T('Chez la souris des champs', 'At the field mouse’s house', 'Nhà bác chuột đồng'),
        texte: T(
          'L’hiver, une souris accueille Poucette. Son voisin, une taupe très riche, veut l’épouser.',
          'In winter, a mouse takes Thumbelina in. Her neighbour, a very rich mole, wants to marry her.',
          'Mùa đông, bác chuột đồng cho cô bé ở nhờ. Ông chuột chũi giàu có láng giềng muốn cưới cô.',
        ),
        recit: T(
          'Poucette passa l’été dans les bois, mais l’hiver vint. Elle avait froid et faim. Elle frappa chez une souris des champs. « Pauvre petite, entre donc ! » dit la souris. Poucette fit le ménage et raconta des histoires. Le voisin, une taupe en manteau de velours, était riche et savant, mais il détestait le soleil et les fleurs. Il tomba amoureux de la voix de Poucette et voulut l’épouser. « Il a une belle maison ! » disait la souris. Mais Poucette pensait : « Vivre toujours sous la terre, sans jamais voir le ciel ? »',
          'Thumbelina spent the summer in the woods, but winter came. She was cold and hungry. She knocked at a field mouse’s door. “Poor little thing, come in!” said the mouse. Thumbelina kept house and told stories. The neighbour, a mole in a velvet coat, was rich and learned, but he hated the sun and the flowers. He fell in love with Thumbelina’s voice and wanted to marry her. “He has a fine house!” said the mouse. But Thumbelina thought: “To live underground for ever, and never see the sky?”',
          'Cô bé sống cả mùa hè trong rừng, nhưng mùa đông đã đến. Cô vừa rét vừa đói. Cô gõ cửa nhà bác chuột đồng. “Tội nghiệp cháu bé, vào đây!” bác chuột nói. Cô dọn nhà và kể chuyện cho bác nghe. Ông láng giềng là chuột chũi mặc áo nhung, giàu có và uyên bác, nhưng ghét mặt trời và hoa lá. Ông mê giọng hát của cô bé và muốn cưới cô. “Nhà ông ấy đẹp lắm!” bác chuột nói. Nhưng cô bé nghĩ: “Sống mãi dưới lòng đất, không bao giờ được thấy bầu trời ư?”',
        ),
        pistes: T(
          ['Pourquoi Poucette ne veut-elle pas de la taupe ?', 'Et toi, que choisirais-tu : la richesse ou le soleil ?'],
          ['Why doesn’t Thumbelina want the mole?', 'What would you choose: riches or sunshine?'],
          ['Vì sao cô bé không muốn lấy chuột chũi?', 'Còn em, em chọn giàu sang hay ánh mặt trời?'],
        ),
        action: {
          label: T('Accueillir la taupe', 'Welcome the mole', 'Đón ông chuột chũi'),
          aide: T('« Je déteste le soleil ! »', '“I hate the sun!”', '“Tôi ghét mặt trời!”'),
        },
        decor: { ciel: 'palais', fond: [{ t: 'interieur', c: '#c9a27a' }], sol: 'plancher' },
        elements: [
          { t: 'cheminee', x: 180, y: 392, s: 0.85 },
          { p: 'souris', x: 300, y: 406, s: 1.3 },
          { p: 'poucette', x: 410, y: 406, s: 0.8, tient: 'balai', id: 'poucette' },
          { t: 'taupe', x: 560, y: 404, s: 1.15, fx: 'arrive-d' },
          { t: 'bulle', x: 560, y: 256, txt: T('Je déteste le soleil !', 'I hate the sun!', 'Tôi ghét mặt trời!'), fx: 'apparait', d: 2 },
        ],
      },
      {
        id: 'l-hirondelle',
        lieu: T('Le long tunnel', 'The long tunnel', 'Đường hầm dài'),
        titre: T('L’hirondelle endormie', 'The sleeping swallow', 'Chú én ngủ đông'),
        texte: T(
          'Dans le tunnel gît une hirondelle gelée. Poucette la réchauffe et la soigne en secret.',
          'In the tunnel lies a frozen swallow. Thumbelina warms her and nurses her in secret.',
          'Trong đường hầm có một chú én cóng lạnh. Cô bé ủ ấm và bí mật chăm sóc chú.',
        ),
        recit: T(
          'Dans le tunnel qui menait chez la taupe, une hirondelle était étendue, immobile. « Un bon à rien qui ne sait que chanter ! » dit la taupe. Mais la nuit, Poucette revint avec une couverture de foin et posa sa tête contre le cœur de l’oiseau. Boum, boum… il battait ! L’hirondelle était seulement engourdie par le froid. Tout l’hiver, Poucette lui apporta de l’eau et des graines. Au printemps, l’hirondelle dit : « Viens avec moi ! » Mais Poucette n’osa pas quitter la souris. « Adieu, petite fille ! » Et l’hirondelle s’envola vers le soleil.',
          'In the tunnel that led to the mole’s house, a swallow lay motionless. “A good-for-nothing who can only sing!” said the mole. But at night, Thumbelina came back with a blanket of hay and laid her head against the bird’s heart. Thump, thump… it was beating! The swallow was only numb with cold. All winter long, Thumbelina brought her water and seeds. In spring, the swallow said: “Come with me!” But Thumbelina did not dare to leave the mouse. “Farewell, little girl!” And the swallow flew off towards the sun.',
          'Trong đường hầm dẫn tới nhà chuột chũi, một chú én nằm bất động. “Đồ vô tích sự, chỉ biết hót!” chuột chũi nói. Nhưng đêm đến, cô bé trở lại với tấm chăn bằng cỏ khô và áp đầu vào ngực chim. Thình thịch, thình thịch… tim chú còn đập! Chú én chỉ bị cóng vì lạnh. Suốt mùa đông, cô mang nước và hạt đến cho chú. Mùa xuân, chú én bảo: “Đi với tôi nhé!” Nhưng cô bé không nỡ rời bác chuột. “Tạm biệt cô bé!” Rồi chú én bay về phía mặt trời.',
        ),
        pistes: T(
          ['Comment Poucette sait-elle que l’hirondelle est vivante ?', 'Pourquoi la soigne-t-elle en secret ?'],
          ['How does Thumbelina know the swallow is alive?', 'Why does she nurse her in secret?'],
          ['Nhờ đâu cô bé biết chú én còn sống?', 'Vì sao cô phải chăm sóc chú én trong bí mật?'],
        ),
        action: {
          label: T('Réchauffer l’oiseau', 'Warm the bird', 'Ủ ấm cho chim'),
          aide: T('Boum, boum… son cœur bat !', 'Thump, thump… her heart is beating!', 'Thình thịch… tim chim đập rồi!'),
        },
        decor: { ciel: 'caverne', fond: [{ t: 'caverne', c: '#4a3a34' }], sol: 'caverne', cadre: 'aucun' },
        elements: [
          { t: 'paille', x: 440, y: 408, s: 1.35 },
          { p: 'hirondelle', x: 440, y: 372, s: 1.5, anim: 'respire', fx: 'saute', d: 0.6, id: 'hirondelle' },
          { p: 'poucette', x: 290, y: 406, s: 0.84, bras: 'tendu' },
          { t: 'coeur', x: 420, y: 296, s: 1.1, c: '#e2475f', fx: 'apparait', d: 0.4 },
          { t: 'lanterne', x: 210, y: 300, s: 1.2, c: '#f2b33d' },
          { t: 'bol', x: 230, y: 408, s: 1.1 },
        ],
      },
      {
        id: 'le-pays-des-fleurs',
        lieu: T('Le pays des fleurs', 'The land of flowers', 'Xứ sở hoa'),
        titre: T('Le prince des fleurs', 'The prince of the flowers', 'Hoàng tử các loài hoa'),
        texte: T(
          'Le jour du mariage, l’hirondelle emporte Poucette au pays chaud, où vit le prince des fleurs.',
          'On the wedding day, the swallow carries Thumbelina off to the warm lands, where the prince of the flowers lives.',
          'Đúng ngày cưới, chú én chở cô bé đến xứ ấm áp, nơi hoàng tử các loài hoa đang sống.',
        ),
        recit: T(
          'Le jour du mariage avec la taupe arriva. Poucette sortit dire adieu au soleil. « Cui, cui ! » L’hirondelle était revenue ! « Monte sur mon dos, je pars vers les pays chauds ! » Cette fois, Poucette n’hésita pas. Elles volèrent au-dessus des forêts, des mers et des montagnes de neige. Là-bas, dans une grande fleur blanche, se tenait un petit prince, pas plus grand qu’elle, avec une couronne d’or. C’était le génie des fleurs. Il lui demanda si elle voulait être la reine des fleurs, et cette fois, Poucette dit oui de tout son cœur. On lui offrit une paire d’ailes pour voler de fleur en fleur.',
          'The day of her wedding to the mole arrived. Thumbelina went outside to say goodbye to the sun. “Tweet, tweet!” The swallow had come back! “Climb on my back, I am flying to the warm lands!” This time Thumbelina did not hesitate. They flew over forests, seas and snowy mountains. There, in a great white flower, stood a little prince, no bigger than she was, with a golden crown. He was the spirit of the flowers. He asked if she would be queen of the flowers, and this time Thumbelina said yes with all her heart. She was given a pair of wings to fly from flower to flower.',
          'Ngày cưới với chuột chũi đã đến. Cô bé ra ngoài chào từ biệt mặt trời. “Chíp, chíp!” Chú én đã trở lại! “Lên lưng tôi đi, tôi bay về xứ ấm áp đây!” Lần này cô bé không ngần ngại. Họ bay qua rừng, qua biển, qua những ngọn núi tuyết. Ở đó, trong một bông hoa trắng lớn, có một chàng hoàng tử nhỏ xíu, chỉ cao bằng cô, đội vương miện vàng. Chàng là thần của các loài hoa. Chàng hỏi cô có muốn làm nữ hoàng các loài hoa không, và lần này cô bé gật đầu bằng cả trái tim. Cô được tặng một đôi cánh để bay từ hoa này sang hoa khác.',
        ),
        pistes: T(
          ['Pourquoi l’hirondelle revient-elle ?', 'Quelle différence y a-t-il entre la taupe et le prince ?'],
          ['Why does the swallow come back?', 'What is the difference between the mole and the prince?'],
          ['Vì sao chú én quay trở lại?', 'Chuột chũi và hoàng tử khác nhau thế nào?'],
        ),
        action: {
          label: T('Atterrir parmi les fleurs', 'Land among the flowers', 'Hạ cánh giữa muôn hoa'),
          aide: T('Bienvenue, reine des fleurs !', 'Welcome, queen of the flowers!', 'Chào mừng nữ hoàng hoa!'),
        },
        decor: { ciel: 'jour', fond: ['mer', { t: 'collines', c: '#9ccf7a' }], sol: 'jardin' },
        elements: [
          { p: 'hirondelle', x: 250, y: 240, s: 1.3, f: 1, fx: 'arrive-g', anim: 'plane' },
          { t: 'marguerite', x: 480, y: 408, s: 1.5, n: 14 },
          { t: 'tulipe', x: 180, y: 404, s: 1, c: '#f2a03c' },
          { t: 'tulipe', x: 600, y: 406, s: 1.1, c: '#b28bd6', ouverte: true },
          { p: 'prince', x: 420, y: 406, s: 0.84, bras: 'tendu' },
          { p: 'poucette', x: 330, y: 406, s: 0.8, ailes: true, bras: 'haut', fx: 'apparait', d: 1.6, id: 'poucette' },
          { t: 'coeur', x: 375, y: 280, s: 1, c: '#e2475f', fx: 'apparait', d: 2.2 },
          { t: 'fleurs', x: 260, y: 414 },
        ],
      },
    ],
  });
})();
