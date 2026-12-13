// Cây tre trăm đốt — Le bambou aux cent nœuds — The Hundred-Knot Bamboo (conte populaire vietnamien)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'tre-tram-dot',
    groupe: 'viet',
    emoji: '🎋',
    couleur: '#6ea34a',
    titre: T('Le bambou aux cent nœuds', 'The Hundred-Knot Bamboo', 'Cây tre trăm đốt'),
    resume: T(
      'Un riche avare promet sa fille à son valet… s’il rapporte un bambou de cent nœuds. Heureusement, deux mots magiques vont l’aider.',
      'A greedy rich man promises his daughter to his farmhand… if he brings back a bamboo with a hundred knots. Luckily, two magic words will help.',
      'Phú ông hứa gả con gái cho anh Khoai… nếu anh tìm được cây tre trăm đốt. May sao, có hai câu thần chú giúp anh.',
    ),
    source: T('D’après le conte populaire vietnamien « Cây tre trăm đốt ».', 'Adapted from the Vietnamese folk tale “Cây tre trăm đốt”.', 'Phỏng theo truyện cổ tích Việt Nam.'),
    morale: T(
      'Ceux qui travaillent dur et honnêtement finissent par être récompensés. Et on ne trahit pas ses promesses : les tricheurs se font prendre à leur propre piège.',
      'Those who work hard and honestly are rewarded in the end. And promises must be kept: cheaters get caught in their own trap.',
      'Người chăm chỉ, thật thà sẽ được đền đáp. Kẻ tham lam, lật lọng sẽ bị trừng trị.',
    ),
    persos: {
      khoai: { t: 'perso', habit: '#6b5a3a', bas: '#4a3426', coiffure: 'court', cheveux: '#1d1a14', chapeau: 'nonla' },
      phuOng: { t: 'perso', habit: '#8e3b5a', bas: '#4a1f2a', coiffure: 'chauve', barbe: '#1d1a14', ceinture: '#c9a227' },
      con: { t: 'perso', robe: true, habit: '#f6c6d8', robe2: '#fff0f6', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'fleur' },
      but: { t: 'perso', robe: true, habit: '#f6f0e6', robe2: '#e8e0d0', coiffure: 'chignon', cheveux: '#ffffff', barbe: '#ffffff', tient: 'canne' },
      trau: { t: 'boeuf', c: '#5a5a62', cornes: 'longues' },
      khach: { t: 'perso', habit: '#c0392b', bas: '#7a1f18', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#1d1a14' },
    },
    scenes: [
      {
        id: 'loi-hua',
        lieu: T('Les rizières du riche', 'The rich man’s rice fields', 'Ruộng nhà phú ông'),
        titre: T('Une promesse', 'A promise', 'Lời hứa của phú ông'),
        texte: T(
          '« Travaille bien pendant trois ans, et je te donnerai ma fille ! » promet le riche.',
          '“Work hard for three years, and I will give you my daughter!” the rich man promises.',
          '“Chịu khó làm lụng ba năm, ta sẽ gả con gái cho!” phú ông hứa.',
        ),
        recit: T(
          'Il était une fois un jeune homme pauvre et honnête, nommé Khoai, qui travaillait chez un riche propriétaire. Pour qu’il travaille encore plus dur sans le payer, le riche lui dit : « Si tu travailles bien pendant trois ans, je te donnerai ma fille en mariage. » Khoai le crut. Pendant trois ans, il laboura les champs, planta le riz et garda les buffles du matin au soir, et la maison du riche devint de plus en plus prospère.',
          'Once upon a time there was a poor, honest young man named Khoai who worked for a rich landowner. To make him work even harder without paying him, the rich man said: “If you work well for three years, I will give you my daughter in marriage.” Khoai believed him. For three years he ploughed the fields, planted rice and tended the buffaloes from morning till night, and the rich man’s house grew richer and richer.',
          'Ngày xưa, có anh trai cày tên Khoai, hiền lành, chăm chỉ, đi ở cho một nhà phú ông. Muốn anh làm lụng thật nhiều mà không phải trả công, phú ông bảo: “Mày chịu khó làm cho ta ba năm, ta sẽ gả con gái cho.” Anh Khoai tin thật. Suốt ba năm, anh cày bừa, cấy lúa, chăn trâu từ sáng đến tối, nhà phú ông ngày càng giàu có.',
        ),
        pistes: T(
          ['Que promet le riche à Khoai ?', 'Pourquoi fait-il cette promesse ?'],
          ['What does the rich man promise Khoai?', 'Why does he make this promise?'],
          ['Phú ông hứa gì với anh Khoai?', 'Vì sao phú ông lại hứa như vậy?'],
        ),
        action: {
          label: T('Travailler dur', 'Work hard', 'Chăm chỉ làm lụng'),
          aide: T('Le riz pousse, doré et généreux.', 'The rice grows, golden and plentiful.', 'Lúa chín vàng đồng.'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'maisonviet', x: 170, y: 352, s: 0.7, toit: '#7a3b22' },
          { p: 'trau', x: 380, y: 404, s: 0.85 },
          { p: 'khoai', x: 490, y: 404, s: 0.82, tient: 'baton', bras: 'haut' },
          { p: 'phuOng', x: 280, y: 404, s: 0.82, bras: 'tendu' },
          { t: 'lua', x: 610, y: 416, s: 1.1, fx: 'grandit' },
          { t: 'lua', x: 680, y: 412, s: 0.9, fx: 'grandit', d: 0.3 },
        ],
      },
      {
        id: 'vao-rung',
        lieu: T('La forêt de bambous', 'The bamboo forest', 'Rừng tre'),
        titre: T('Un bambou de cent nœuds', 'A bamboo with a hundred knots', 'Đi tìm tre trăm đốt'),
        texte: T(
          'Le riche envoie Khoai chercher un bambou de cent nœuds. Il n’en trouve aucun et se met à pleurer.',
          'The rich man sends Khoai to find a bamboo with a hundred knots. He can’t find one and starts to cry.',
          'Phú ông sai anh Khoai vào rừng tìm cây tre trăm đốt. Tìm mãi không thấy, anh ngồi khóc.',
        ),
        recit: T(
          'Les trois ans passèrent. Mais le riche avait déjà promis sa fille au fils d’un autre riche du village ! Pour se débarrasser de Khoai, il lui dit : « Va dans la forêt et rapporte-moi un bambou de cent nœuds pour faire les cadeaux de mariage. » Khoai partit aussitôt. Il chercha partout, compta les nœuds de chaque bambou, mais le plus long n’en avait que trente ou quarante. Découragé, il s’assit au pied d’un bambou et pleura.',
          'The three years went by. But the rich man had already promised his daughter to the son of another rich man in the village! To get rid of Khoai, he said: “Go into the forest and bring me a bamboo with a hundred knots to make the wedding gifts.” Khoai set off at once. He searched everywhere, counted the knots on every bamboo, but the longest had only thirty or forty. Discouraged, he sat down at the foot of a bamboo and cried.',
          'Ba năm trôi qua. Nhưng phú ông đã ngầm gả con gái cho con một nhà giàu trong làng! Muốn lừa anh Khoai, lão bảo: “Mày vào rừng tìm cho ta một cây tre trăm đốt về làm đồ sính lễ.” Anh Khoai lập tức lên đường. Anh tìm khắp rừng, đếm đốt từng cây tre, nhưng cây dài nhất cũng chỉ ba bốn chục đốt. Thất vọng, anh ngồi xuống gốc tre mà khóc.',
        ),
        pistes: T(
          ['Pourquoi le riche demande-t-il un bambou de cent nœuds ?', 'Combien de nœuds a le plus long bambou ?'],
          ['Why does the rich man ask for a hundred-knot bamboo?', 'How many knots does the longest bamboo have?'],
          ['Vì sao phú ông đòi cây tre trăm đốt?', 'Cây tre dài nhất có bao nhiêu đốt?'],
        ),
        action: {
          label: T('Compter les nœuds', 'Count the knots', 'Đếm đốt tre'),
          aide: T('Trente… quarante… pas cent !', 'Thirty… forty… not a hundred!', 'Ba mươi… bốn mươi… không đủ trăm!'),
        },
        decor: { ciel: 'jour', fond: ['bambous'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'bambou', x: 160, y: 390, s: 1.1 },
          { t: 'arbre', k: 'bambou', x: 640, y: 390, s: 1.1 },
          { t: 'tre', x: 300, y: 414, n: 14, l: 16 },
          { t: 'tre', x: 520, y: 414, n: 12, l: 18 },
          { p: 'khoai', x: 420, y: 406, s: 0.82, bouche: 'triste', fx: 'tremble', d: 0.8 },
          { t: 'bulle', x: 420, y: 250, txt: T('Il en manque !', 'Not enough!', 'Không đủ!'), fx: 'apparait', d: 0.6 },
        ],
      },
      {
        id: 'but-hien',
        lieu: T('La forêt de bambous', 'The bamboo forest', 'Rừng tre'),
        titre: T('Les mots magiques', 'The magic words', 'Khắc nhập, khắc xuất'),
        texte: T(
          'Bụt apparaît : « Dis “Khắc nhập !” et les nœuds se colleront ensemble. »',
          'Bụt appears: “Say ‘Khắc nhập!’ and the knots will join together.”',
          'Bụt hiện lên: “Con hãy đọc: Khắc nhập, khắc nhập! thì các đốt tre sẽ liền lại.”',
        ),
        recit: T(
          'Soudain, un vieil homme à la barbe blanche apparut : c’était Bụt, le génie bienveillant. « Pourquoi pleures-tu, mon enfant ? » Khoai lui raconta tout. Bụt sourit : « Coupe cent nœuds de bambou et pose-les par terre. Puis dis : “Khắc nhập, khắc nhập !”, et ils se colleront ensemble. Pour les séparer, dis : “Khắc xuất, khắc xuất !” » Khoai coupa cent nœuds, prononça les mots magiques… et les cent morceaux s’assemblèrent en un bambou immense !',
          'Suddenly, an old man with a white beard appeared: it was Bụt, the kind spirit. “Why are you crying, my child?” Khoai told him everything. Bụt smiled: “Cut a hundred bamboo sections and lay them on the ground. Then say ‘Khắc nhập, khắc nhập!’ and they will stick together. To separate them, say ‘Khắc xuất, khắc xuất!’” Khoai cut a hundred sections, spoke the magic words… and the hundred pieces joined into one enormous bamboo!',
          'Bỗng Bụt hiện lên, râu tóc bạc phơ, hỏi: “Vì sao con khóc?” Anh Khoai kể lại mọi chuyện. Bụt mỉm cười: “Con hãy chặt đủ một trăm đốt tre, xếp lại rồi đọc: Khắc nhập, khắc nhập! thì các đốt sẽ liền lại. Muốn tách ra, con đọc: Khắc xuất, khắc xuất!” Anh Khoai chặt đủ trăm đốt, đọc thần chú… lập tức trăm đốt tre dính liền thành một cây tre dài thật dài!',
        ),
        pistes: T(
          ['Quels sont les deux mots magiques ?', 'À quoi sert chacun d’eux ?'],
          ['What are the two magic words?', 'What does each one do?'],
          ['Hai câu thần chú là gì?', 'Mỗi câu có tác dụng gì?'],
        ),
        action: {
          label: T('« Khắc nhập ! »', '“Khắc nhập!”', '“Khắc nhập!”'),
          aide: T('Les nœuds se collent !', 'The sections join together!', 'Các đốt tre dính liền!'),
        },
        decor: { ciel: 'jour', fond: ['bambous'], sol: 'herbe' },
        elements: [
          { p: 'but', x: 200, y: 404, s: 0.86, bras: 'tendu' },
          { t: 'halo', x: 200, y: 340, r: 70 },
          { t: 'tre', x: 300, y: 412, n: 1, l: 18, r: 90, feuilles: false, fx: 'disparait', d: 0.6 },
          { t: 'tre', x: 340, y: 416, n: 1, l: 18, r: 80, feuilles: false, fx: 'disparait', d: 0.6 },
          { t: 'tre', x: 380, y: 410, n: 1, l: 18, r: 100, feuilles: false, fx: 'disparait', d: 0.6 },
          { t: 'tre', x: 560, y: 414, n: 18, l: 15, fx: 'grandit', d: 0.8, id: 'tre' },
          { p: 'khoai', x: 460, y: 406, s: 0.82, bras: 'haut', bouche: 'o' },
          { t: 'etincelles', x: 500, y: 300, s: 1.6, fx: 'apparait', d: 0.6 },
        ],
      },
      {
        id: 'khac-nhap',
        lieu: T('La cour du riche', 'The rich man’s courtyard', 'Sân nhà phú ông'),
        titre: T('Collé au bambou !', 'Stuck to the bamboo!', 'Dính vào cây tre!'),
        texte: T(
          'Le riche touche le bambou. « Khắc nhập ! » Le voilà collé dessus, avec son invité !',
          'The rich man touches the bamboo. “Khắc nhập!” There he is, stuck to it, with his guest!',
          'Phú ông chạm vào cây tre. “Khắc nhập!” Thế là lão dính chặt vào, cả ông thông gia nữa!',
        ),
        recit: T(
          'Khoai ne pouvait pas porter un si long bambou à travers la forêt. Il dit « Khắc xuất ! », et les cent nœuds se détachèrent. Il les rapporta en fagot. Au village, la fête de mariage avait déjà commencé : la fille du riche allait épouser un autre ! Khoai comprit qu’on l’avait trompé. Il posa les morceaux, dit « Khắc nhập ! », et le bambou se reforma. Le riche s’approcha, curieux, et toucha le bambou. « Khắc nhập ! » dit Khoai. Et hop, le riche resta collé au bambou ! Son invité voulut le tirer… et resta collé lui aussi !',
          'Khoai could not carry such a long bamboo through the forest. He said “Khắc xuất!”, and the hundred sections came apart. He carried them home in a bundle. In the village, the wedding party had already begun: the rich man’s daughter was about to marry someone else! Khoai understood he had been tricked. He laid out the pieces, said “Khắc nhập!”, and the bamboo joined up again. The rich man came closer, curious, and touched the bamboo. “Khắc nhập!” said Khoai. And whoops, the rich man was stuck to the bamboo! His guest tried to pull him off… and got stuck too!',
          'Cây tre dài quá, không vác về được, anh Khoai đọc: “Khắc xuất, khắc xuất!” Các đốt tre rời ra, anh bó lại gánh về. Về đến làng, nhà phú ông đang mở tiệc cưới con gái cho người khác! Anh Khoai biết mình bị lừa. Anh xếp các đốt tre, đọc “Khắc nhập!”, cây tre lại liền như cũ. Phú ông tò mò lại gần sờ thử. Anh Khoai đọc: “Khắc nhập, khắc nhập!” Thế là phú ông dính chặt vào cây tre! Ông thông gia chạy lại kéo… cũng dính luôn!',
        ),
        pistes: T(
          ['Comment Khoai découvre-t-il qu’on l’a trompé ?', 'Que se passe-t-il quand on touche le bambou ?'],
          ['How does Khoai find out he was tricked?', 'What happens when someone touches the bamboo?'],
          ['Anh Khoai phát hiện mình bị lừa thế nào?', 'Chuyện gì xảy ra khi phú ông chạm vào cây tre?'],
        ),
        action: {
          label: T('« Khắc nhập ! »', '“Khắc nhập!”', '“Khắc nhập!”'),
          aide: T('Collés ! Impossible de lâcher !', 'Stuck! They can’t let go!', 'Dính chặt rồi! Không gỡ ra được!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes'], sol: 'pierre' },
        elements: [
          { t: 'maisonviet', x: 180, y: 352, s: 0.7, toit: '#c0392b' },
          { t: 'tre', x: 420, y: 418, n: 20, l: 14, r: 76 },
          { p: 'phuOng', x: 380, y: 404, s: 0.82, bras: 'tendu', bouche: 'o', fx: 'tremble', id: 'phuOng' },
          { p: 'khach', x: 470, y: 404, s: 0.8, bras: 'tendu', bouche: 'o', fx: 'tremble', d: 0.4 },
          { p: 'khoai', x: 620, y: 406, s: 0.82, bras: 'haut' },
          { t: 'bulle', x: 620, y: 260, txt: T('Khắc nhập !', 'Khắc nhập!', 'Khắc nhập!') },
          { t: 'lanterne', x: 120, y: 290, s: 1 },
        ],
      },
      {
        id: 'dam-cuoi',
        lieu: T('La fête au village', 'The village celebration', 'Đám cưới trong làng'),
        titre: T('Promesse tenue', 'A promise kept', 'Giữ đúng lời hứa'),
        texte: T(
          'Le riche supplie : « Pardon ! Je te donne ma fille ! » « Khắc xuất ! » Khoai épouse la jeune fille.',
          'The rich man begs: “Forgive me! I’ll give you my daughter!” “Khắc xuất!” Khoai marries the girl.',
          'Phú ông van xin: “Tha cho ta! Ta gả con gái cho anh!” “Khắc xuất!” Anh Khoai cưới cô gái.',
        ),
        recit: T(
          'Le riche et son invité gigotaient, tiraient, tournaient, mais impossible de se décoller ! Tout le village riait aux éclats. « Pardon, Khoai ! supplia le riche. Délivre-moi, et je te donnerai ma fille, comme promis ! » Khoai dit alors : « Khắc xuất, khắc xuất ! » Le bambou se défit, et les deux hommes tombèrent sur les fesses. Le riche tint enfin sa promesse. Khoai épousa la jeune fille, qui l’aimait depuis longtemps, et ils vécurent heureux en travaillant ensemble.',
          'The rich man and his guest wriggled, pulled and twisted, but they could not get free! The whole village roared with laughter. “Forgive me, Khoai!” begged the rich man. “Free me, and I’ll give you my daughter, as I promised!” Then Khoai said: “Khắc xuất, khắc xuất!” The bamboo came apart, and the two men fell on their bottoms. The rich man kept his promise at last. Khoai married the girl, who had loved him for a long time, and they lived happily, working side by side.',
          'Phú ông và ông thông gia giãy giụa, kéo mãi mà không gỡ ra được! Cả làng được một trận cười no bụng. Phú ông van lạy: “Anh Khoai ơi, tha cho ta! Ta xin gả con gái cho anh như đã hứa!” Anh Khoai liền đọc: “Khắc xuất, khắc xuất!” Cây tre rời ra, hai lão ngã lăn quay. Phú ông đành giữ lời hứa. Anh Khoai cưới cô con gái phú ông, cô vốn đã thương anh từ lâu. Hai vợ chồng sống hạnh phúc, cùng nhau làm ăn chăm chỉ.',
        ),
        pistes: T(
          ['Comment Khoai libère-t-il le riche ?', 'Pourquoi le riche tient-il enfin sa promesse ?'],
          ['How does Khoai free the rich man?', 'Why does the rich man finally keep his promise?'],
          ['Anh Khoai giải thoát phú ông thế nào?', 'Vì sao cuối cùng phú ông giữ lời hứa?'],
        ),
        action: {
          label: T('« Khắc xuất ! »', '“Khắc xuất!”', '“Khắc xuất!”'),
          aide: T('Libres ! Et vive les mariés !', 'Free! And hooray for the newlyweds!', 'Gỡ ra rồi! Chúc mừng đám cưới!'),
        },
        decor: { ciel: 'soir', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'maisonviet', x: 400, y: 352, s: 0.9, toit: '#c0392b' },
          { p: 'khoai', x: 360, y: 404, s: 0.84, chapeau: 'khan', khan: '#c0392b' },
          { p: 'con', x: 440, y: 406, s: 0.8 },
          { p: 'phuOng', x: 200, y: 404, s: 0.8, fx: 'couche', bouche: 'o' },
          { t: 'tre', x: 600, y: 414, n: 1, l: 18, r: 90, feuilles: false },
          { t: 'tre', x: 640, y: 410, n: 1, l: 18, r: 70, feuilles: false },
          { t: 'tre', x: 680, y: 416, n: 1, l: 18, r: 100, feuilles: false },
          { t: 'coeur', x: 400, y: 270, s: 1.2, fx: 'eleve', d: 0.6 },
          { t: 'lanterne', x: 260, y: 290, s: 1 },
          { t: 'lanterne', x: 540, y: 290, s: 1, c: '#f2c230' },
        ],
      },
    ],
  });
})();
