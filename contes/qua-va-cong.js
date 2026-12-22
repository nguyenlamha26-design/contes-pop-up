// Quạ và Công — Le corbeau et le paon — The Crow and the Peacock — style papier découpé
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'qua-va-cong',
    groupe: 'viet',
    style: 'papier',
    emoji: '🦚',
    couleur: '#1f7a6a',
    titre: T('Le corbeau et le paon', 'The Crow and the Peacock', 'Quạ và Công'),
    resume: T(
      'Autrefois, le corbeau et le paon étaient tout ternes. Ils décidèrent de se peindre l’un l’autre… mais le corbeau était trop pressé.',
      'Long ago, the crow and the peacock were both quite dull. They decided to paint each other… but the crow was in too much of a hurry.',
      'Ngày xưa, Quạ và Công đều có bộ lông xấu xí. Đôi bạn rủ nhau vẽ lông cho nhau… nhưng Quạ lại quá vội vàng.',
    ),
    source: T('D’après le conte populaire vietnamien « Quạ và Công ».', 'Adapted from the Vietnamese folk tale “Quạ và Công”.', 'Phỏng theo truyện cổ tích Việt Nam “Quạ và Công”.'),
    morale: T(
      'Un beau travail demande du temps et du soin. À vouloir aller trop vite, on gâche tout.',
      'Good work takes time and care. Hurry too much, and you spoil it all.',
      'Muốn việc đẹp phải bỏ công, tỉ mỉ. Hấp tấp, tham lam thì hỏng việc.',
    ),
    persos: {
      quaXam: { t: 'corbeau', c: '#a39c94', bec: '#8a7a6a' },
      quaDen: { t: 'corbeau', c: '#23232f' },
      congXam: { t: 'paon', terne: true },
      cong: { t: 'paon' },
    },
    scenes: [
      {
        id: 'doi-ban',
        lieu: T('La clairière', 'The clearing', 'Khoảng rừng thưa'),
        titre: T('Deux amis tout gris', 'Two grey friends', 'Đôi bạn lông xám'),
        texte: T(
          'Le corbeau et le paon sont amis. Tous deux ont des plumes grises et rêvent d’être beaux.',
          'The crow and the peacock are friends. Both have grey feathers and dream of being beautiful.',
          'Quạ và Công là đôi bạn thân. Cả hai đều có bộ lông xám xịt và mơ được đẹp.',
        ),
        recit: T(
          'Il y a très longtemps, quand les oiseaux n’avaient pas encore leurs couleurs, le corbeau et le paon étaient les meilleurs amis du monde. Ils avaient tous deux des plumes grises et ternes. Un jour, au bord de l’étang, ils se regardèrent dans l’eau. « Comme nous sommes tristes ! soupira le paon. Regarde ces fleurs, regarde ces papillons ! » Le corbeau eut alors une idée. « Trouvons des couleurs et peignons-nous l’un l’autre ! » « Quelle merveilleuse idée ! » dit le paon.',
          'A very long time ago, when birds did not yet have their colours, the crow and the peacock were the best friends in the world. Both had dull grey feathers. One day, at the edge of the pond, they looked at themselves in the water. “How dreary we are!” sighed the peacock. “Look at these flowers, look at these butterflies!” Then the crow had an idea. “Let us find some paints and paint each other!” “What a wonderful idea!” said the peacock.',
          'Ngày xửa ngày xưa, khi các loài chim chưa có màu sắc như bây giờ, Quạ và Công là đôi bạn thân nhất trên đời. Cả hai đều có bộ lông xám xịt. Một hôm, bên bờ đầm, hai bạn soi mình xuống nước. “Trông bọn mình buồn quá! Công thở dài. Nhìn hoa kia, nhìn bướm kia xem!” Quạ chợt nảy ra ý hay. “Hay bọn mình kiếm màu rồi vẽ cho nhau đi!” “Tuyệt quá!” Công reo lên.',
        ),
        pistes: T(
          ['À quoi ressemblent les deux amis au début ?', 'Quelles couleurs choisirais-tu pour tes plumes ?'],
          ['What do the two friends look like at first?', 'What colours would you choose for your feathers?'],
          ['Lúc đầu, đôi bạn trông thế nào?', 'Nếu là chim, em chọn lông màu gì?'],
        ),
        action: {
          label: T('Avoir une idée', 'Have an idea', 'Nảy ra ý hay'),
          aide: T('« Peignons-nous l’un l’autre ! »', '“Let’s paint each other!”', '“Mình vẽ cho nhau đi!”'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'riviere' },
        elements: [
          { p: 'congXam', x: 280, y: 400, s: 1.05 },
          { p: 'quaXam', x: 450, y: 400, s: 1.45, fx: 'saute' },
          { t: 'bulle', x: 430, y: 250, txt: T('J’ai une idée !', 'I have an idea!', 'Mình có ý này!'), fx: 'apparait', d: 0.3 },
          { t: 'nenuphar', x: 570, y: 408, s: 0.7 },
          { t: 'tulipe', x: 640, y: 402, s: 0.7 },
          { t: 'tulipe', x: 180, y: 404, s: 0.65, c: '#f2c230' },
        ],
      },
      {
        id: 've-cong',
        lieu: T('L’atelier des couleurs', 'The paint workshop', 'Xưởng màu trong rừng'),
        titre: T('Le corbeau peint le paon', 'The crow paints the peacock', 'Quạ vẽ cho Công'),
        texte: T(
          'Patient et habile, le corbeau peint chaque plume : du bleu, du vert, et des yeux d’or sur la queue.',
          'Patient and skilful, the crow paints every feather: blue, green, and golden eyes on the tail.',
          'Quạ khéo tay và kiên nhẫn vẽ từng chiếc lông: xanh lam, xanh lục, và những mắt vàng trên đuôi.',
        ),
        recit: T(
          'Ils préparèrent des pots de bleu, de vert, de jaune et de rouge. « Commence par moi ! » dit le paon. Le corbeau était très habile. Il peignit d’abord la tête et le cou d’un bleu brillant. Puis il prit son pinceau le plus fin et dessina sur chaque plume de la queue un cercle, puis un autre, avec un peu d’or au milieu. « Ne bouge pas, ouvre bien ta queue, laisse-la sécher ! » Il y passa toute la matinée. Quand il eut fini, le paon fit la roue : c’était un éblouissement !',
          'They prepared pots of blue, green, yellow and red. “Start with me!” said the peacock. The crow was very skilful. First he painted the head and neck a shining blue. Then he took his finest brush and drew on each tail feather one circle, then another, with a touch of gold in the middle. “Don’t move, open your tail wide, let it dry!” It took him the whole morning. When he had finished, the peacock spread his tail: it was dazzling!',
          'Hai bạn pha các lọ màu xanh lam, xanh lục, vàng và đỏ. “Vẽ cho mình trước nhé!” Công nói. Quạ rất khéo tay. Đầu tiên, Quạ tô đầu và cổ Công màu xanh biếc. Rồi Quạ lấy chiếc bút nhỏ nhất, vẽ lên từng chiếc lông đuôi một vòng tròn, rồi một vòng nữa, chấm chút vàng ở giữa. “Đừng cử động, xòe đuôi ra phơi cho khô nhé!” Quạ vẽ suốt cả buổi sáng. Vẽ xong, Công xòe đuôi: đẹp lộng lẫy!',
        ),
        pistes: T(
          ['Comment le corbeau travaille-t-il ?', 'Combien de temps cela lui prend-il ?'],
          ['How does the crow work?', 'How long does it take him?'],
          ['Quạ làm việc như thế nào?', 'Quạ vẽ mất bao lâu?'],
        ),
        action: {
          label: T('Peindre le paon', 'Paint the peacock', 'Vẽ cho Công'),
          aide: T('Et maintenant… la roue !', 'And now… the great fan!', 'Và bây giờ… xòe đuôi!'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'jardin' },
        elements: [
          { p: 'congXam', x: 360, y: 404, s: 1.25, ouvert: true, fx: 'disparait', d: 0.3 },
          { p: 'cong', x: 360, y: 404, s: 1.25, ouvert: true, fx: 'apparait', d: 0.8, id: 'cong' },
          { p: 'quaXam', x: 570, y: 404, s: 1.25, fx: 'saute' },
          { t: 'pinceau', x: 510, y: 366, s: 0.9, r: -30, fx: 'tremble' },
          { t: 'pots', x: 640, y: 414, s: 0.75 },
          { t: 'etincelles', x: 360, y: 290, s: 2.2, fx: 'apparait', d: 1 },
        ],
      },
      {
        id: 'voi-vang',
        lieu: T('L’atelier des couleurs', 'The paint workshop', 'Xưởng màu trong rừng'),
        titre: T('« Vite, dépêche-toi ! »', '“Quick, hurry up!”', '“Nhanh lên, nhanh lên!”'),
        texte: T(
          'C’est le tour du corbeau. Mais des amis l’appellent à un festin ! « Vite, n’importe comment ! »',
          'It is the crow’s turn. But friends call him to a feast! “Quick, any old way will do!”',
          'Đến lượt Quạ. Nhưng bạn bè gọi Quạ đi ăn tiệc! “Nhanh lên, vẽ sao cũng được!”',
        ),
        recit: T(
          'Ce fut le tour du corbeau. Le paon commençait à mélanger ses couleurs quand une bande d’oiseaux passa en criant : « Au sud, il y a un grand festin ! Du riz, des fruits, tout ce qu’on veut ! » Le corbeau, très gourmand, se mit à sautiller. « Vite, dépêche-toi, je vais tout manquer ! » « Mais il faut du temps, dit le paon. Toi, tu as pris toute la matinée ! » « Tant pis pour les détails ! Verse toutes les couleurs sur moi, et voilà ! »',
          'Now it was the crow’s turn. The peacock was just mixing his colours when a flock of birds flew by, crying: “There’s a great feast in the south! Rice, fruit, everything you could want!” The crow, who was very greedy, began to hop about. “Quick, hurry up, I’ll miss everything!” “But it takes time,” said the peacock. “You took the whole morning!” “Never mind the details! Just pour all the colours over me, and be done with it!”',
          'Đến lượt Quạ. Công vừa bắt đầu pha màu thì một đàn chim bay ngang, kêu vang: “Phương Nam đang có tiệc lớn! Gạo, trái cây, thứ gì cũng có!” Quạ vốn tham ăn, nghe vậy thì nhấp nhổm không yên. “Nhanh lên, nhanh lên, không mình lỡ mất!” “Nhưng vẽ phải có thời gian chứ, Công nói. Bạn vẽ cho mình cả buổi sáng cơ mà!” “Thôi khỏi tỉ mỉ! Cứ đổ hết màu lên người mình là xong!”',
        ),
        pistes: T(
          ['Pourquoi le corbeau est-il si pressé ?', 'Que lui conseillerais-tu ?'],
          ['Why is the crow in such a hurry?', 'What advice would you give him?'],
          ['Vì sao Quạ vội vàng thế?', 'Em sẽ khuyên Quạ điều gì?'],
        ),
        action: {
          label: T('Les oiseaux passent', 'The birds fly by', 'Đàn chim bay qua'),
          aide: T('« Un festin ! Un festin ! »', '“A feast! A feast!”', '“Có tiệc! Có tiệc!”'),
        },
        decor: { ciel: 'aube', fond: ['montagnes', 'collines'], sol: 'jardin' },
        elements: [
          { t: 'hirondelle', x: 260, y: 230, s: 0.9, fx: 'arrive-d', anim: 'plane' },
          { t: 'hirondelle', x: 370, y: 200, s: 0.75, c: '#d9574a', fx: 'arrive-d', d: 0.2, anim: 'plane' },
          { t: 'hirondelle', x: 620, y: 200, s: 0.7, c: '#e2a13c', fx: 'arrive-d', d: 0.4, anim: 'plane' },
          { p: 'cong', x: 250, y: 404, s: 1.05, f: 1 },
          { p: 'quaXam', x: 460, y: 404, s: 1.4, fx: 'saute', d: 0.6 },
          { t: 'bulle', x: 520, y: 280, txt: T('Dépêche-toi !', 'Hurry up!', 'Nhanh lên!'), fx: 'apparait', d: 1 },
          { t: 'pots', x: 600, y: 412, s: 0.95 },
        ],
      },
      {
        id: 'den-thui',
        lieu: T('L’atelier des couleurs', 'The paint workshop', 'Xưởng màu trong rừng'),
        titre: T('Tout noir !', 'All black!', 'Đen thui!'),
        texte: T(
          'Le paon verse tous les pots d’un coup. Les couleurs se mélangent… et le corbeau devient tout noir.',
          'The peacock pours out all the pots at once. The colours mix together… and the crow turns pitch black.',
          'Công đổ hết các lọ màu một lượt. Các màu trộn vào nhau… và Quạ đen thui.',
        ),
        recit: T(
          'Le paon eut beau protester, le corbeau n’écoutait plus. Alors le paon prit les pots, le bleu, le vert, le jaune et le rouge, et les vida tous sur son ami. Floc ! Les couleurs coulèrent, se mélangèrent, et devinrent… noires ! Noir le bec, noires les ailes, noires les pattes. Le corbeau courut se regarder dans l’étang. « Croa ! Qui est cet oiseau tout noir ? » C’était lui. Il se lava, se frotta, mais la peinture était déjà sèche.',
          'The peacock protested, but the crow was no longer listening. So the peacock took the pots, blue, green, yellow and red, and emptied them all over his friend. Splash! The colours ran, mixed together, and turned… black! Black beak, black wings, black legs. The crow ran to look at himself in the pond. “Caw! Who is that black bird?” It was him. He washed and he scrubbed, but the paint was already dry.',
          'Công can mãi, Quạ chẳng chịu nghe. Công đành cầm các lọ màu, xanh lam, xanh lục, vàng, đỏ, đổ hết lên người bạn. Ào! Các màu chảy ra, trộn vào nhau, rồi thành… đen! Mỏ đen, cánh đen, chân cũng đen. Quạ chạy ra đầm soi mình. “Quạ! Con chim đen thui nào thế kia?” Chính là Quạ. Quạ rửa mãi, kỳ mãi, nhưng màu đã khô mất rồi.',
        ),
        pistes: T(
          ['Que se passe-t-il quand on mélange toutes les couleurs ?', 'À qui la faute, à ton avis ?'],
          ['What happens when you mix all the colours?', 'Whose fault is it, in your opinion?'],
          ['Khi trộn tất cả các màu, điều gì xảy ra?', 'Theo em, lỗi tại ai?'],
        ),
        action: {
          label: T('Verser les couleurs', 'Pour the paints', 'Đổ hết màu'),
          aide: T('Floc ! Oh… tout noir !', 'Splash! Oh… all black!', 'Ào! Ôi… đen thui!'),
        },
        decor: { ciel: 'soir', fond: ['collines'], sol: 'riviere' },
        elements: [
          { p: 'cong', x: 240, y: 402, s: 1.1, f: 1 },
          { p: 'quaXam', x: 460, y: 402, s: 1.6, fx: 'disparait', d: 0.7 },
          { p: 'quaDen', x: 460, y: 402, s: 1.6, fx: 'apparait', d: 1.2, id: 'quaDen' },
          { t: 'tache', x: 460, y: 412, s: 2, c: '#3a3a4a', fx: 'apparait', d: 1 },
          { t: 'pots', x: 450, y: 260, s: 1, fx: 'tombe', d: 0 },
          { t: 'bulle', x: 590, y: 290, txt: T('Croa ?!', 'Caw?!', 'Quạ?!'), fx: 'apparait', d: 1.8 },
        ],
      },
      {
        id: 'bai-hoc',
        lieu: T('La grande forêt', 'The great forest', 'Khu rừng lớn'),
        titre: T('Chacun ses plumes', 'To each their feathers', 'Mỗi loài một vẻ'),
        texte: T(
          'Depuis, le paon fait la roue et le corbeau se cache un peu. Mais il a appris la patience !',
          'Ever since, the peacock spreads his tail and the crow hides a little. But he has learned patience!',
          'Từ đó, Công xòe đuôi múa, còn Quạ hay lánh mình. Nhưng Quạ đã học được tính kiên nhẫn!',
        ),
        recit: T(
          'Le corbeau eut si honte qu’il n’alla pas au festin. Il s’envola tout seul dans les bois, et c’est pourquoi, aujourd’hui encore, on le voit souvent à l’écart, criant : « Croa, croa ! » Le paon, lui, ouvre sa queue avec précaution pour montrer le beau travail de son ami. Car il ne l’a pas oublié : « Mes couleurs, dit-il à tous, c’est un corbeau qui les a peintes, avec beaucoup de patience. » Et quand le corbeau l’entend, ses plumes noires brillent au soleil, de reflets bleus et verts.',
          'The crow was so ashamed that he did not go to the feast. He flew off alone into the woods, and that is why, even today, he is often seen on his own, crying: “Caw, caw!” As for the peacock, he opens his tail with care to show his friend’s fine work. For he has not forgotten: “My colours,” he tells everyone, “were painted by a crow, with a great deal of patience.” And when the crow hears him, his black feathers shine in the sun, with glints of blue and green.',
          'Quạ xấu hổ quá, chẳng dám đi ăn tiệc nữa. Quạ bay một mình vào rừng, vì thế đến tận bây giờ, ta vẫn thường thấy Quạ đậu lẻ loi, kêu: “Quạ, quạ!” Còn Công thì nâng niu xòe đuôi khoe công trình của bạn. Công không quên đâu: “Màu lông của tôi, Công nói với mọi người, là do bạn Quạ vẽ, vẽ rất kiên nhẫn đấy.” Và mỗi khi Quạ nghe thấy, bộ lông đen lại óng ánh sắc xanh dưới nắng.',
        ),
        pistes: T(
          ['Qu’a appris le corbeau ?', 'Pourquoi le paon parle-t-il de son ami à tout le monde ?'],
          ['What has the crow learned?', 'Why does the peacock tell everyone about his friend?'],
          ['Quạ đã học được điều gì?', 'Vì sao Công kể về bạn mình với mọi người?'],
        ),
        action: {
          label: T('Faire la roue', 'Spread the tail', 'Xòe đuôi múa'),
          aide: T('Merci, ami corbeau !', 'Thank you, friend crow!', 'Cảm ơn bạn Quạ!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'foret'], sol: 'jardin' },
        elements: [
          { p: 'cong', x: 330, y: 404, s: 1.05, fx: 'disparait', d: 0.1 },
          { p: 'cong', x: 330, y: 404, s: 1.4, ouvert: true, fx: 'apparait', d: 0.5, id: 'cong' },
          { t: 'arbre', x: 610, y: 396, s: 0.95 },
          { p: 'quaDen', x: 540, y: 406, s: 1.1, c: '#26304a', fx: 'brille', d: 1 },
          { t: 'coeur', x: 460, y: 290, s: 0.9, c: '#e2475f', fx: 'apparait', d: 1.4 },
          { t: 'fleurs', x: 180, y: 412, s: 1 },
        ],
      },
    ],
  });
})();
