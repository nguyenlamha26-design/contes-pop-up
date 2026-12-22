// Sự tích hoa cúc trắng — La marguerite aux mille pétales — The White Daisy — style papier découpé
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'cuc-trang',
    groupe: 'viet',
    style: 'papier',
    emoji: '🌼',
    couleur: '#5a8a6a',
    titre: T('La marguerite aux mille pétales', 'The Daisy of a Thousand Petals', 'Sự tích hoa cúc trắng'),
    resume: T(
      'Pour sauver sa mère malade, une petite fille doit trouver une fleur blanche : autant de pétales, autant de jours à vivre.',
      'To save her sick mother, a little girl must find a white flower: as many petals, so many days to live.',
      'Để cứu mẹ ốm nặng, cô bé phải tìm một bông hoa trắng: bao nhiêu cánh hoa, mẹ sống bấy nhiêu ngày.',
    ),
    source: T('D’après la légende vietnamienne « Sự tích hoa cúc trắng ».', 'Adapted from the Vietnamese legend “Sự tích hoa cúc trắng”.', 'Phỏng theo truyện cổ tích Việt Nam “Sự tích hoa cúc trắng”.'),
    morale: T(
      'L’amour d’un enfant pour ses parents peut faire des miracles, et une idée du cœur vaut tous les remèdes.',
      'A child’s love for their parents can work miracles, and an idea from the heart is worth any medicine.',
      'Lòng hiếu thảo có thể làm nên điều kỳ diệu, và một ý nghĩ từ trái tim quý hơn mọi thứ thuốc.',
    ),
    persos: {
      be: { t: 'perso', robe: true, habit: '#c0574a', robe2: '#ffe9d6', coiffure: 'tresse', cheveux: '#1d1a14' },
      me: { t: 'perso', robe: true, habit: '#8a7a9a', robe2: '#c9bfd6', coiffure: 'chignon', cheveux: '#2a2420' },
      cu: { t: 'perso', robe: true, habit: '#fffaf0', robe2: '#e8d9b0', coiffure: 'chignon', cheveux: '#ffffff', barbe: '#ffffff', tient: 'canne' },
    },
    scenes: [
      {
        id: 'me-om',
        lieu: T('La petite chaumière', 'The little cottage', 'Túp lều nhỏ'),
        titre: T('Maman est malade', 'Mother is ill', 'Mẹ ốm'),
        texte: T(
          'Une petite fille vit seule avec sa mère. Un jour, la mère tombe gravement malade.',
          'A little girl lives alone with her mother. One day, the mother falls gravely ill.',
          'Cô bé sống một mình với mẹ. Một hôm, mẹ ốm nặng.',
        ),
        recit: T(
          'Il était une fois une petite fille qui vivait avec sa mère dans une chaumière au bord d’un village. Elles étaient très pauvres, mais elles s’aimaient tendrement. Un jour, la mère tomba malade. La petite fille la veillait jour et nuit, lui préparait du riz clair et lui mouillait le front. Mais il n’y avait plus d’argent pour le médecin. Un matin, la mère murmura : « Mon enfant, va chercher quelqu’un qui puisse nous aider. » La petite fille partit en courant dans le vent froid.',
          'Once upon a time there was a little girl who lived with her mother in a cottage at the edge of a village. They were very poor, but they loved each other dearly. One day, the mother fell ill. The little girl watched over her day and night, made her thin rice soup and cooled her forehead. But there was no money left for the doctor. One morning, the mother whispered: “My child, go and find someone who can help us.” The little girl ran out into the cold wind.',
          'Ngày xưa, có một cô bé sống với mẹ trong túp lều ở cuối làng. Hai mẹ con rất nghèo nhưng thương yêu nhau hết mực. Một hôm, mẹ lâm bệnh. Cô bé ngày đêm chăm sóc, nấu cháo loãng, đắp khăn lên trán mẹ. Nhưng trong nhà không còn tiền mời thầy thuốc. Một buổi sáng, mẹ thều thào: “Con ơi, con đi tìm xem có ai giúp được mẹ con mình không.” Cô bé chạy vội đi trong gió lạnh.',
        ),
        pistes: T(
          ['Comment la petite fille soigne-t-elle sa mère ?', 'Que fais-tu quand quelqu’un que tu aimes est malade ?'],
          ['How does the little girl care for her mother?', 'What do you do when someone you love is ill?'],
          ['Cô bé chăm sóc mẹ thế nào?', 'Em làm gì khi người thân bị ốm?'],
        ),
        action: {
          label: T('Veiller sur maman', 'Watch over mother', 'Chăm sóc mẹ'),
          aide: T('Un bol de riz clair, tout chaud.', 'A bowl of warm rice soup.', 'Một bát cháo nóng hổi.'),
        },
        decor: { ciel: 'palais', fond: [{ t: 'interieur', c: '#d9c29a' }], sol: 'plancher' },
        elements: [
          { t: 'lit', x: 480, y: 402, s: 1.25, c: '#8a5a33' },
          { p: 'me', x: 540, y: 358, s: 0.84, r: -86, yeuxFermes: true },
          { p: 'be', x: 340, y: 406, s: 0.84, bras: 'tendu', bouche: 'triste' },
          { t: 'bol', x: 384, y: 372, s: 0.9, fx: 'saute' },
          { t: 'lanterne', x: 240, y: 240, s: 1.2, c: '#f2b33d' },
          { t: 'coeur', x: 420, y: 270, s: 0.8, c: '#e2475f', fx: 'apparait', d: 0.4 },
        ],
      },
      {
        id: 'cu-gia',
        lieu: T('Le chemin de la forêt', 'The forest path', 'Đường vào rừng'),
        titre: T('Le vieil homme', 'The old man', 'Cụ già tốt bụng'),
        texte: T(
          'Un vieil homme à la barbe blanche soigne la mère, puis envoie la petite fille chercher une fleur blanche.',
          'An old man with a white beard treats the mother, then sends the little girl to find a white flower.',
          'Một cụ già râu tóc bạc phơ khám bệnh cho mẹ, rồi bảo cô bé đi tìm một bông hoa trắng.',
        ),
        recit: T(
          'Sur le chemin, elle rencontra un vieil homme à la barbe blanche. « Où cours-tu ainsi, mon enfant ? » Elle lui raconta tout en pleurant. « Je suis médecin, dit-il. Conduis-moi chez toi. » Il prit le pouls de la mère et secoua la tête. « Le mal est grave. Va dans la forêt. Au pied du vieux banian, tu trouveras une fleur toute blanche. Rapporte-la-moi, elle servira de remède. » Il faisait froid et sa veste était mince, mais la petite fille partit aussitôt.',
          'On the way, she met an old man with a white beard. “Where are you running, my child?” She told him everything, weeping. “I am a doctor,” he said. “Take me to your home.” He felt the mother’s pulse and shook his head. “The illness is serious. Go into the forest. At the foot of the old banyan tree, you will find a pure white flower. Bring it to me, it will be her medicine.” It was cold and her jacket was thin, but the little girl left at once.',
          'Trên đường, cô gặp một cụ già râu tóc bạc phơ. “Cháu đi đâu mà vội thế?” Cô bé vừa khóc vừa kể hết. “Ta là thầy thuốc, cụ nói, cháu đưa ta về nhà.” Cụ bắt mạch cho mẹ rồi lắc đầu. “Bệnh nặng lắm. Cháu hãy vào rừng. Dưới gốc cây đa cổ thụ có một bông hoa trắng. Cháu hái về đây cho ta làm thuốc.” Trời rét, áo mỏng, nhưng cô bé đi ngay.',
        ),
        pistes: T(
          ['Qui est vraiment ce vieil homme, à ton avis ?', 'Où pousse la fleur ?'],
          ['Who do you think this old man really is?', 'Where does the flower grow?'],
          ['Theo em, cụ già ấy thật ra là ai?', 'Bông hoa mọc ở đâu?'],
        ),
        action: {
          label: T('Écouter le vieil homme', 'Listen to the old man', 'Nghe cụ già dặn'),
          aide: T('« Cherche sous le banian… »', '“Look beneath the banyan…”', '“Tìm dưới gốc đa…”'),
        },
        decor: { ciel: 'orage', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 190, y: 366, s: 0.86, lumiere: true },
          { p: 'be', x: 350, y: 406, s: 0.84, bouche: 'triste' },
          { p: 'cu', x: 470, y: 404, s: 1.05, fx: 'apparait' },
          { t: 'marguerite', x: 580, y: 330, s: 0.7, n: 14, fx: 'apparait', d: 0.6 },
          { t: 'arbre', x: 650, y: 386, s: 0.76, c: '#7a8a4a' },
        ],
      },
      {
        id: 'bong-hoa',
        lieu: T('Au pied du banian', 'At the foot of the banyan', 'Dưới gốc cây đa'),
        titre: T('Vingt pétales seulement', 'Only twenty petals', 'Chỉ có hai mươi cánh'),
        texte: T(
          '« Chaque pétale est un jour de vie pour ta mère. » La petite fille compte : vingt pétales, pas un de plus.',
          '“Each petal is one more day of life for your mother.” The little girl counts: twenty petals, not one more.',
          '“Mỗi cánh hoa là một ngày mẹ cháu được sống.” Cô bé đếm: chỉ có hai mươi cánh.',
        ),
        recit: T(
          'Elle marcha longtemps, les pieds glacés. Enfin, au pied du vieux banian, elle vit briller une fleur blanche. Elle s’agenouilla : « Ciel et Terre, laissez-moi prendre cette fleur pour ma mère. » Une voix lui répondit, la voix du vieil homme : « Prends-la, tu l’as bien méritée. Mais écoute : autant la fleur a de pétales, autant de jours ta mère vivra. » La petite fille compta sur ses doigts. Un, deux, trois… vingt. « Vingt jours ? Seulement vingt jours ! » Et ses larmes tombèrent sur la fleur.',
          'She walked for a long time, her feet frozen. At last, at the foot of the old banyan, she saw a white flower shining. She knelt down: “Heaven and Earth, let me take this flower for my mother.” A voice answered, the voice of the old man: “Take it, you have earned it well. But listen: as many petals as the flower has, so many days will your mother live.” The little girl counted on her fingers. One, two, three… twenty. “Twenty days? Only twenty days!” And her tears fell upon the flower.',
          'Cô bé đi mãi, hai bàn chân lạnh cóng. Cuối cùng, dưới gốc đa cổ thụ, cô thấy một bông hoa trắng tỏa sáng. Cô quỳ xuống: “Lạy Trời Đất, xin cho con hái bông hoa này về cứu mẹ.” Có tiếng đáp lại, chính là giọng cụ già: “Cháu hái đi, cháu rất xứng đáng. Nhưng hãy nhớ: hoa có bao nhiêu cánh, mẹ cháu sống được bấy nhiêu ngày.” Cô bé đếm từng cánh. Một, hai, ba… hai mươi. “Hai mươi ngày thôi ư? Chỉ hai mươi ngày thôi ư!” Và nước mắt cô rơi xuống bông hoa.',
        ),
        pistes: T(
          ['Que représente chaque pétale ?', 'Que ferais-tu à sa place ?'],
          ['What does each petal stand for?', 'What would you do in her place?'],
          ['Mỗi cánh hoa có ý nghĩa gì?', 'Nếu là cô bé, em sẽ làm gì?'],
        ),
        action: {
          label: T('Compter les pétales', 'Count the petals', 'Đếm cánh hoa'),
          aide: T('Un, deux, trois… vingt.', 'One, two, three… twenty.', 'Một, hai, ba… hai mươi.'),
        },
        decor: { ciel: 'nuit', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'da', x: 240, y: 398, s: 1.15, c: '#3a6a5a' },
          { t: 'halo', x: 430, y: 340, r: 100 },
          { t: 'marguerite', x: 430, y: 408, s: 1.5, n: 20, h: 60, fx: 'brille' },
          { p: 'be', x: 560, y: 406, s: 0.92, bouche: 'triste', bras: 'tendu' },
          { t: 'etincelles', x: 430, y: 310, s: 1.2, fx: 'apparait', c: '#fff3c4' },
        ],
      },
      {
        id: 'xe-canh-hoa',
        lieu: T('Sous les étoiles', 'Under the stars', 'Dưới trời sao'),
        titre: T('Mille petits pétales', 'A thousand tiny petals', 'Nghìn cánh hoa nhỏ'),
        texte: T(
          'Elle déchire doucement chaque pétale en fins rubans. Et la fleur se couvre de pétales innombrables !',
          'She gently tears each petal into fine ribbons. And the flower fills with countless petals!',
          'Cô nhẹ nhàng xé mỗi cánh hoa thành những sợi nhỏ. Và bông hoa bỗng có vô vàn cánh!',
        ),
        recit: T(
          'La petite fille réfléchit, assise dans le noir. Tout à coup, elle sécha ses larmes. Avec beaucoup de douceur, elle déchira un pétale en fins rubans, puis un autre, et encore un autre, sans en faire tomber un seul. Et voilà que chaque petit ruban devint un vrai pétale, long et blanc comme la soie. Il y en avait tant et tant qu’on ne pouvait plus les compter ! « Merci, Ciel et Terre ! » cria-t-elle, et elle courut vers la maison, la fleur serrée contre son cœur.',
          'The little girl sat in the dark and thought. Suddenly she dried her tears. Very gently, she tore one petal into fine ribbons, then another, and another, without letting a single one fall. And behold, each little ribbon became a real petal, long and white as silk. There were so many, so very many, that no one could count them! “Thank you, Heaven and Earth!” she cried, and she ran home with the flower held close to her heart.',
          'Cô bé ngồi trong bóng tối, suy nghĩ. Bỗng cô lau khô nước mắt. Thật nhẹ nhàng, cô xé một cánh hoa thành những sợi nhỏ, rồi một cánh nữa, một cánh nữa, không để rơi sợi nào. Lạ thay, mỗi sợi nhỏ biến thành một cánh hoa thật, dài và trắng mịn như tơ. Nhiều, nhiều lắm, không sao đếm xuể! “Con cảm ơn Trời Đất!” cô reo lên, rồi chạy về nhà, ôm bông hoa sát vào tim.',
        ),
        pistes: T(
          ['Quelle est l’idée de la petite fille ?', 'Pourquoi est-ce une idée du cœur ?'],
          ['What is the little girl’s idea?', 'Why is it an idea from the heart?'],
          ['Cô bé đã nghĩ ra điều gì?', 'Vì sao đó là một ý nghĩ từ trái tim?'],
        ),
        action: {
          label: T('Multiplier les pétales', 'Multiply the petals', 'Hóa nghìn cánh hoa'),
          aide: T('On ne peut plus les compter !', 'No one can count them now!', 'Không sao đếm xuể!'),
        },
        decor: { ciel: 'nuit', fond: ['montagnes', 'collines'], sol: 'herbe' },
        elements: [
          { p: 'be', x: 270, y: 406, s: 1, bras: 'tendu', fx: 'saute', d: 1.2 },
          { t: 'marguerite', x: 440, y: 410, s: 1.9, n: 12, h: 62, fx: 'disparait', d: 0.2 },
          { t: 'marguerite', x: 440, y: 410, s: 1.9, n: 44, h: 62, rayon: 34, fx: 'apparait', d: 0.7, id: 'hoa' },
          { t: 'etincelles', x: 440, y: 300, s: 2, fx: 'apparait', d: 0.8, c: '#fff3c4' },
          { t: 'fleurs', x: 620, y: 410, s: 1 },
        ],
      },
      {
        id: 'me-khoi',
        lieu: T('Le jardin de la chaumière', 'The cottage garden', 'Vườn trước nhà'),
        titre: T('Maman est guérie', 'Mother is well again', 'Mẹ khỏi bệnh'),
        texte: T(
          'La mère se lève, guérie ! Depuis, chaque automne, la marguerite blanche refleurit.',
          'The mother gets up, cured! Ever since, each autumn, the white daisy blooms again.',
          'Mẹ khỏi bệnh, đứng dậy! Từ đó, mỗi độ thu về, hoa cúc trắng lại nở.',
        ),
        recit: T(
          'Le vieil homme l’attendait devant la porte. « Ta mère est guérie ! dit-il en souriant. Voilà la récompense de ton amour. » Et il disparut dans un rayon de lumière. La mère sortit, les joues roses, et serra sa fille dans ses bras. Elles plantèrent la fleur dans leur jardin. Depuis ce temps, chaque automne, cette fleur aux innombrables pétales blancs refleurit dans tout le pays. On l’appelle « hoa cúc trắng », la marguerite blanche, et l’on dit qu’elle porte bonheur aux mamans.',
          'The old man was waiting for her at the door. “Your mother is cured!” he said, smiling. “This is the reward for your love.” And he vanished in a ray of light. The mother came out, her cheeks rosy, and hugged her daughter tight. They planted the flower in their garden. Ever since, each autumn, this flower with its countless white petals blooms all over the country. It is called “hoa cúc trắng”, the white daisy, and they say it brings good luck to mothers.',
          'Cụ già đã đứng đợi trước cửa. “Mẹ cháu khỏi bệnh rồi! cụ mỉm cười. Đó là phần thưởng cho lòng hiếu thảo của cháu.” Rồi cụ biến mất trong một luồng ánh sáng. Mẹ bước ra, đôi má hồng hào, ôm chặt con gái vào lòng. Hai mẹ con trồng bông hoa trong vườn. Từ đó, mỗi độ thu về, loài hoa có vô vàn cánh trắng ấy lại nở khắp nơi. Người ta gọi đó là hoa cúc trắng, loài hoa mang may mắn đến cho những người mẹ.',
        ),
        pistes: T(
          ['Que devient le vieil homme ?', 'Pourquoi la marguerite a-t-elle autant de pétales ?'],
          ['What becomes of the old man?', 'Why does the daisy have so many petals?'],
          ['Cụ già biến đi đâu?', 'Vì sao hoa cúc có nhiều cánh đến thế?'],
        ),
        action: {
          label: T('Faire fleurir le jardin', 'Make the garden bloom', 'Hoa cúc nở khắp vườn'),
          aide: T('Des marguerites partout !', 'Daisies everywhere!', 'Hoa cúc khắp nơi!'),
        },
        decor: { ciel: 'aube', fond: ['montagnes', 'rizieres'], sol: 'jardin' },
        elements: [
          { t: 'chaumiere', x: 200, y: 366, s: 0.9 },
          { p: 'me', x: 360, y: 404, s: 1, bras: 'tendu' },
          { p: 'be', x: 440, y: 406, s: 0.82, bras: 'haut', fx: 'saute' },
          { t: 'marguerite', x: 530, y: 406, s: 1, n: 36, fx: 'apparait' },
          { t: 'marguerite', x: 590, y: 410, s: 1.15, n: 40, fx: 'apparait', d: 0.2 },
          { t: 'marguerite', x: 654, y: 404, s: 0.95, n: 36, fx: 'apparait', d: 0.4 },
          { t: 'marguerite', x: 280, y: 412, s: 0.7, n: 32, fx: 'apparait', d: 0.6 },
          { t: 'coeur', x: 400, y: 268, s: 1, c: '#e2475f', fx: 'apparait', d: 0.8 },
        ],
      },
    ],
  });
})();
