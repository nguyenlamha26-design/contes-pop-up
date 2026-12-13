// Boucles d'or et les trois ours — Goldilocks and the Three Bears — Cô bé tóc vàng và ba chú gấu (conte populaire anglais)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'boucles-d-or',
    groupe: 'monde',
    emoji: '🐻',
    couleur: '#b5713a',
    titre: T('Boucles d’or et les trois ours', 'Goldilocks and the Three Bears', 'Cô bé tóc vàng và ba chú gấu'),
    resume: T(
      'Une fillette curieuse entre dans une maison vide. Trop chaud, trop dur, trop grand… mais à qui sont ces trois bols ?',
      'A curious girl walks into an empty house. Too hot, too hard, too big… but whose are these three bowls?',
      'Cô bé tò mò bước vào ngôi nhà vắng chủ. Quá nóng, quá cứng, quá to… nhưng ba cái bát này của ai?',
    ),
    source: T('D’après le conte populaire anglais (Robert Southey).', 'Adapted from the English folk tale (Robert Southey).', 'Phỏng theo truyện dân gian Anh (Robert Southey).'),
    morale: T(
      'On n’entre pas chez les autres sans être invité, et on demande avant de toucher. Mais on peut toujours réparer ses erreurs en s’excusant.',
      'Don’t go into other people’s homes uninvited, and ask before you touch. But you can always make things right by saying sorry.',
      'Không tự ý vào nhà người khác, muốn dùng gì thì phải hỏi. Nhưng biết xin lỗi thì luôn có thể sửa sai.',
    ),
    persos: {
      boucles: { t: 'perso', robe: true, habit: '#5a7bb0', robe2: '#f3efe4', coiffure: 'long', cheveux: '#f2c94c', chapeau: 'fleur' },
      papa: { t: 'ours', c: '#7a4e2c', habit: '#3f7d3a' },
      maman: { t: 'ours', c: '#a06a3a', noeud: '#ff8fb1' },
      bebe: { t: 'ours', c: '#c98a4a', habit: '#e8452c' },
    },
    scenes: [
      {
        id: 'la-promenade',
        lieu: T('La maison des ours', 'The bears’ house', 'Nhà của ba chú gấu'),
        titre: T('La soupe est trop chaude', 'The porridge is too hot', 'Cháo còn nóng quá'),
        texte: T(
          'Les trois ours vont se promener en attendant que leur soupe refroidisse.',
          'The three bears go for a walk while their porridge cools down.',
          'Ba chú gấu đi dạo trong lúc chờ cháo nguội.',
        ),
        recit: T(
          'Au fond des bois vivaient trois ours : Papa Ours, très grand, Maman Ours, de taille moyenne, et Bébé Ours, tout petit. Un matin, Maman Ours prépara une bonne soupe et la versa dans trois bols : un grand, un moyen et un tout petit. « Elle est trop chaude, dit Papa Ours. Allons nous promener en attendant qu’elle refroidisse. » Et les trois ours partirent dans la forêt, en laissant la porte ouverte.',
          'Deep in the woods lived three bears: Papa Bear, very big, Mama Bear, middle-sized, and Baby Bear, very small. One morning, Mama Bear made some good porridge and poured it into three bowls: a big one, a middle-sized one and a tiny one. “It’s too hot,” said Papa Bear. “Let’s go for a walk while it cools.” And the three bears went off into the forest, leaving the door open.',
          'Trong khu rừng sâu có ba chú gấu: Bố Gấu to lớn, Mẹ Gấu vừa vừa, và Gấu Con bé xíu. Một buổi sáng, Mẹ Gấu nấu nồi cháo thơm, múc ra ba cái bát: một bát to, một bát vừa và một bát nhỏ xíu. Bố Gấu bảo: “Cháo nóng quá. Mình đi dạo một vòng chờ cháo nguội đã.” Thế là ba chú gấu vào rừng, quên cả đóng cửa.',
        ),
        pistes: T(
          ['Comment sont les trois bols ?', 'Pourquoi les ours vont-ils se promener ?'],
          ['What are the three bowls like?', 'Why do the bears go for a walk?'],
          ['Ba cái bát khác nhau thế nào?', 'Vì sao ba chú gấu đi dạo?'],
        ),
        action: {
          label: T('Partir en promenade', 'Go for a walk', 'Đi dạo thôi'),
          aide: T('La porte est restée ouverte…', 'The door was left open…', 'Cửa vẫn mở…'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'cabane', x: 220, y: 360, s: 0.95 },
          { p: 'papa', x: 380, y: 404, s: 1.05, fx: 'marche-d' },
          { p: 'maman', x: 470, y: 406, s: 0.88, fx: 'marche-d', d: 0.2 },
          { p: 'bebe', x: 540, y: 408, s: 0.62, fx: 'marche-d', d: 0.4 },
          { t: 'arbre', k: 'sapin', x: 680, y: 390, s: 1.1 },
          { t: 'fleurs', x: 320, y: 416, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'les-bols',
        lieu: T('La cuisine des ours', 'The bears’ kitchen', 'Bếp nhà gấu'),
        titre: T('Les trois bols', 'The three bowls', 'Ba cái bát'),
        texte: T(
          'Boucles d’or goûte : trop chaud, trop froid… celui-ci est parfait ! Elle mange tout.',
          'Goldilocks tastes: too hot, too cold… this one is just right! She eats it all up.',
          'Cô bé tóc vàng nếm thử: nóng quá, nguội quá… bát này vừa ăn! Cô ăn sạch.',
        ),
        recit: T(
          'Une petite fille aux cheveux d’or, qu’on appelait Boucles d’or, se promenait dans la forêt. Elle vit la maison, la porte ouverte, et entra sans frapper. Sur la table, il y avait trois bols de soupe. Elle goûta dans le grand : « Trop chaud ! » Puis dans le moyen : « Trop froid ! » Puis dans le petit : « Hum, parfait ! » Et elle mangea toute la soupe de Bébé Ours, jusqu’à la dernière goutte.',
          'A little girl with golden hair, called Goldilocks, was walking in the forest. She saw the house with its open door and went in without knocking. On the table were three bowls of porridge. She tasted the big one: “Too hot!” Then the middle one: “Too cold!” Then the little one: “Mmm, just right!” And she ate all of Baby Bear’s porridge, down to the very last drop.',
          'Có một cô bé tóc vàng óng, mọi người gọi là Cô bé tóc vàng, đang dạo chơi trong rừng. Thấy ngôi nhà mở cửa, cô bước vào mà không gõ cửa. Trên bàn có ba bát cháo. Cô nếm bát to: “Nóng quá!” Rồi bát vừa: “Nguội quá!” Rồi bát nhỏ: “Ừm, vừa ăn!” Và cô ăn sạch bát cháo của Gấu Con, không chừa một giọt.',
        ),
        pistes: T(
          ['Quel bol Boucles d’or préfère-t-elle ?', 'Aurait-elle dû entrer ?'],
          ['Which bowl does Goldilocks like best?', 'Should she have gone in?'],
          ['Cô bé thích bát cháo nào nhất?', 'Cô bé có nên tự ý vào nhà không?'],
        ),
        action: {
          label: T('Goûter la soupe', 'Taste the porridge', 'Nếm cháo'),
          aide: T('Le petit bol est vide !', 'The little bowl is empty!', 'Bát nhỏ hết sạch rồi!'),
        },
        decor: { ciel: 'jour', fond: [{ t: 'interieur', c: '#e0c79a' }], sol: 'plancher' },
        elements: [
          { t: 'fenetre', x: 620, y: 320, s: 0.9, c: '#bfe6ff' },
          { t: 'table', x: 380, y: 410, s: 1.7 },
          { t: 'bol', x: 310, y: 322, s: 1.4, c: '#3f7d3a' },
          { t: 'bol', x: 380, y: 322, s: 1.1, c: '#ff8fb1' },
          { t: 'bol', x: 440, y: 322, s: 0.85, c: '#e8452c', vide: true, fx: 'saute', d: 0.6 },
          { p: 'boucles', x: 540, y: 406, s: 0.8, bras: 'tendu' },
          { t: 'coeur', x: 520, y: 280, s: 0.8, fx: 'eleve', d: 0.8 },
        ],
      },
      {
        id: 'les-chaises',
        lieu: T('Le salon des ours', 'The bears’ sitting room', 'Phòng khách nhà gấu'),
        titre: T('Les trois chaises', 'The three chairs', 'Ba chiếc ghế'),
        texte: T(
          'Trop dure, trop molle… la petite chaise est parfaite. Mais crac ! Elle se casse.',
          'Too hard, too soft… the little chair is just right. But crack! It breaks.',
          'Cứng quá, mềm quá… chiếc ghế nhỏ vừa vặn. Nhưng rắc! Ghế gãy mất.',
        ),
        recit: T(
          'Le ventre plein, Boucles d’or voulut s’asseoir. Elle essaya la grande chaise : « Trop dure ! » Puis la moyenne : « Trop molle ! » Puis la toute petite : « Parfaite ! » Mais elle était un peu trop lourde pour une chaise d’ourson. Crac ! La petite chaise se cassa en morceaux, et Boucles d’or tomba par terre. « Oh là là ! » dit-elle en se frottant les genoux.',
          'With a full tummy, Goldilocks wanted to sit down. She tried the big chair: “Too hard!” Then the middle one: “Too soft!” Then the tiny one: “Just right!” But she was a little too heavy for a bear cub’s chair. Crack! The little chair broke into pieces, and Goldilocks fell on the floor. “Oh dear!” she said, rubbing her knees.',
          'No bụng rồi, cô bé muốn ngồi nghỉ. Cô ngồi thử ghế to: “Cứng quá!” Rồi ghế vừa: “Mềm quá!” Rồi ghế nhỏ xíu: “Vừa vặn!” Nhưng cô hơi nặng so với chiếc ghế của gấu con. Rắc! Chiếc ghế gãy tan tành, cô bé ngã lăn ra sàn. “Ôi chao!” cô vừa nói vừa xoa đầu gối.',
        ),
        pistes: T(
          ['Pourquoi la petite chaise se casse-t-elle ?', 'Que ressentira Bébé Ours ?'],
          ['Why does the little chair break?', 'How will Baby Bear feel?'],
          ['Vì sao chiếc ghế nhỏ bị gãy?', 'Gấu Con sẽ cảm thấy thế nào?'],
        ),
        action: {
          label: T('S’asseoir', 'Sit down', 'Ngồi thử'),
          aide: T('Crac !', 'Crack!', 'Rắc!'),
        },
        decor: { ciel: 'jour', fond: [{ t: 'interieur', c: '#e0c79a' }], sol: 'plancher' },
        elements: [
          { t: 'cheminee', x: 620, y: 410, s: 0.85 },
          { t: 'chaise', x: 180, y: 412, s: 1.5, c: '#3f7d3a' },
          { t: 'chaise', x: 290, y: 412, s: 1.2, c: '#ff8fb1' },
          { t: 'chaise', x: 420, y: 414, s: 0.9, c: '#e8452c', casse: true, fx: 'apparait', d: 0.6 },
          { t: 'chaise', x: 420, y: 414, s: 0.9, c: '#e8452c', fx: 'disparait', d: 0.5 },
          { p: 'boucles', x: 470, y: 408, s: 0.78, bouche: 'o', fx: 'tremble', d: 0.4 },
        ],
      },
      {
        id: 'les-lits',
        lieu: T('La chambre des ours', 'The bears’ bedroom', 'Phòng ngủ nhà gấu'),
        titre: T('Les trois lits', 'The three beds', 'Ba chiếc giường'),
        texte: T(
          'Fatiguée, Boucles d’or s’endort dans le petit lit. Les ours rentrent : « Quelqu’un a mangé ma soupe ! »',
          'Tired, Goldilocks falls asleep in the little bed. The bears come home: “Somebody has eaten my porridge!”',
          'Mệt quá, cô bé ngủ thiếp trên chiếc giường nhỏ. Ba chú gấu về nhà: “Ai đã ăn cháo của con!”',
        ),
        recit: T(
          'Boucles d’or monta à l’étage. Le grand lit était trop haut, le moyen trop mou, mais le petit était parfait. Elle s’y glissa et s’endormit aussitôt. Pendant ce temps, les trois ours rentrèrent. « Quelqu’un a touché à ma soupe ! » gronda Papa Ours. « Quelqu’un a touché à ma soupe ! » dit Maman Ours. « Quelqu’un a mangé toute ma soupe ! » pleura Bébé Ours. Ils montèrent l’escalier… « Et quelqu’un dort dans mon lit ! » s’écria Bébé Ours.',
          'Goldilocks went upstairs. The big bed was too high, the middle one too soft, but the little one was just right. She snuggled in and fell asleep at once. Meanwhile the three bears came home. “Somebody has been eating my porridge!” growled Papa Bear. “Somebody has been eating my porridge!” said Mama Bear. “Somebody has eaten all my porridge!” cried Baby Bear. They went up the stairs… “And somebody is sleeping in my bed!” shouted Baby Bear.',
          'Cô bé lên gác. Giường to thì cao quá, giường vừa thì mềm quá, còn giường nhỏ thì vừa khít. Cô chui vào chăn và ngủ ngay. Trong lúc ấy, ba chú gấu về nhà. Bố Gấu gầm lên: “Ai đã động vào cháo của bố!” Mẹ Gấu nói: “Ai đã động vào cháo của mẹ!” Gấu Con khóc: “Ai đã ăn hết cháo của con rồi!” Cả nhà lên gác… Gấu Con kêu to: “Có người đang ngủ trên giường của con!”',
        ),
        pistes: T(
          ['Que remarquent les ours en rentrant ?', 'Peux-tu imiter les trois voix des ours ?'],
          ['What do the bears notice when they come home?', 'Can you do the three bears’ voices?'],
          ['Ba chú gấu phát hiện điều gì khi về nhà?', 'Em thử bắt chước giọng của ba chú gấu nhé?'],
        ),
        action: {
          label: T('Les ours rentrent', 'The bears come home', 'Ba chú gấu về nhà'),
          aide: T('Qui dort dans le petit lit ?', 'Who is sleeping in the little bed?', 'Ai ngủ trên giường nhỏ thế?'),
        },
        decor: { ciel: 'soir', fond: [{ t: 'interieur', c: '#d9c2a6' }], sol: 'plancher' },
        elements: [
          { t: 'lit', x: 250, y: 412, s: 0.95, c: '#c98a4a' },
          { p: 'boucles', x: 250, y: 378, s: 0.62, yeuxFermes: true, r: -80 },
          { p: 'papa', x: 450, y: 404, s: 1.05, fx: 'arrive-d' },
          { p: 'maman', x: 540, y: 406, s: 0.88, fx: 'arrive-d', d: 0.2 },
          { p: 'bebe', x: 380, y: 410, s: 0.62, bras: 'haut', fx: 'arrive-d', d: 0.4, id: 'bebe' },
          { t: 'bulle', x: 380, y: 260, txt: T('Dans mon lit !', 'In my bed!', 'Giường của con!'), fx: 'apparait', d: 2 },
        ],
      },
      {
        id: 'pardon',
        lieu: T('Devant la maison des ours', 'Outside the bears’ house', 'Trước nhà gấu'),
        titre: T('Pardon, les ours !', 'Sorry, bears!', 'Xin lỗi các bạn gấu!'),
        texte: T(
          'Boucles d’or se réveille, sursaute… puis s’excuse. Les ours lui pardonnent.',
          'Goldilocks wakes up with a start… then says sorry. The bears forgive her.',
          'Cô bé tỉnh dậy, giật mình… rồi xin lỗi. Ba chú gấu tha thứ cho cô.',
        ),
        recit: T(
          'Boucles d’or ouvrit les yeux et vit trois ours penchés sur elle. Elle sauta du lit, dévala l’escalier et courut dehors. Mais au bord de la forêt, elle s’arrêta. « Ce n’est pas bien, ce que j’ai fait », pensa-t-elle. Elle revint, toute rouge : « Pardon d’être entrée sans permission. J’ai mangé ta soupe et cassé ta chaise. » Bébé Ours sourit. Le lendemain, Boucles d’or revint avec son papa pour réparer la chaise, et elle apporta un gâteau à partager. Depuis, ils sont les meilleurs amis du monde.',
          'Goldilocks opened her eyes and saw three bears leaning over her. She jumped out of bed, ran down the stairs and dashed outside. But at the edge of the forest, she stopped. “What I did wasn’t right,” she thought. She came back, all red: “I’m sorry I came in without asking. I ate your porridge and broke your chair.” Baby Bear smiled. The next day, Goldilocks came back with her father to mend the chair, and she brought a cake to share. Since then, they have been the best friends in the world.',
          'Cô bé mở mắt, thấy ba chú gấu đang cúi nhìn mình. Cô nhảy khỏi giường, chạy xuống cầu thang và lao ra ngoài. Nhưng đến bìa rừng, cô dừng lại, nghĩ: “Mình làm thế là không đúng.” Cô quay lại, mặt đỏ bừng: “Xin lỗi các bạn vì mình đã vào nhà khi chưa được phép. Mình đã ăn cháo và làm gãy ghế của bạn.” Gấu Con mỉm cười. Hôm sau, cô bé cùng bố đến sửa ghế, còn mang theo một chiếc bánh để cùng ăn. Từ đó, họ trở thành đôi bạn thân nhất trên đời.',
        ),
        pistes: T(
          ['Pourquoi Boucles d’or revient-elle ?', 'Comment répare-t-elle son erreur ?'],
          ['Why does Goldilocks come back?', 'How does she make up for her mistake?'],
          ['Vì sao cô bé quay lại?', 'Cô bé sửa lỗi bằng cách nào?'],
        ),
        action: {
          label: T('Dire pardon', 'Say sorry', 'Nói lời xin lỗi'),
          aide: T('Amis pour toujours !', 'Friends forever!', 'Bạn thân mãi mãi!'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'cabane', x: 180, y: 360, s: 0.9 },
          { p: 'papa', x: 320, y: 404, s: 1.05 },
          { p: 'maman', x: 400, y: 406, s: 0.88 },
          { p: 'bebe', x: 480, y: 410, s: 0.62, bras: 'haut', fx: 'saute' },
          { p: 'boucles', x: 570, y: 408, s: 0.8, bras: 'tendu' },
          { t: 'coeur', x: 520, y: 290, s: 1, fx: 'eleve', d: 0.4 },
          { t: 'fleurs', x: 660, y: 416, s: 0.8, z: 'avant' },
        ],
      },
    ],
  });
})();
