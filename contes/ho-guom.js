// Sự tích Hồ Gươm — La légende du lac de l'Épée restituée — The Legend of the Returned Sword Lake
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'ho-guom',
    groupe: 'viet',
    emoji: '🐢',
    couleur: '#3f8a7a',
    titre: T('Le lac de l’Épée restituée', 'The Lake of the Returned Sword', 'Sự tích Hồ Gươm'),
    resume: T(
      'Une lame trouvée dans un filet, une garde cachée dans un arbre… et une tortue d’or qui vient reprendre l’épée magique.',
      'A blade caught in a net, a hilt hidden in a tree… and a golden turtle that comes to take back the magic sword.',
      'Lưỡi gươm mắc lưới, chuôi gươm trên ngọn đa… và Rùa Vàng lên đòi lại gươm thần.',
    ),
    source: T('D’après la légende vietnamienne « Sự tích Hồ Gươm ».', 'Adapted from the Vietnamese legend “Sự tích Hồ Gươm”.', 'Phỏng theo truyền thuyết Việt Nam.'),
    morale: T(
      'Quand tout le peuple s’unit, il devient invincible. Et ce qui nous a été prêté pour faire le bien doit être rendu quand la paix revient.',
      'When the whole people unites, it becomes invincible. And what was lent to us to do good must be returned when peace comes back.',
      'Khi toàn dân đồng lòng thì không kẻ thù nào thắng nổi. Thanh gươm thần giúp đánh giặc, khi hòa bình trở lại thì phải trả về.',
    ),
    persos: {
      leLoi: { t: 'perso', habit: '#8a2a1f', bas: '#4a1f18', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#1d1a14', ceinture: '#c9a227', barbe: '#2a1d18' },
      leThan: { t: 'perso', habit: '#6b5a3a', bas: '#4a3426', coiffure: 'court', chapeau: 'nonla' },
      vua: { t: 'perso', habit: '#e7b928', bas: '#a37c12', coiffure: 'chignon', chapeau: 'mu-vua', barbe: '#2a1d18', ceinture: '#c0392b' },
      linh: { t: 'perso', habit: '#3f5a7a', bas: '#2a3a4a', coiffure: 'court', chapeau: 'nonla', tient: 'baton' },
      rua: { t: 'tortue' },
    },
    scenes: [
      {
        id: 'luoi-guom',
        lieu: T('Au bord du fleuve', 'By the river', 'Bến sông'),
        titre: T('La lame dans le filet', 'The blade in the net', 'Lưỡi gươm mắc lưới'),
        texte: T(
          'Le pêcheur Lê Thận jette trois fois son filet. Trois fois, il remonte la même lame qui brille.',
          'The fisherman Lê Thận casts his net three times. Three times he pulls up the same shining blade.',
          'Lê Thận ba lần thả lưới, ba lần kéo lên cùng một thanh sắt sáng lấp lánh.',
        ),
        recit: T(
          'Il y a très longtemps, une armée cruelle venue du Nord occupait le pays. Le peuple souffrait, et le Roi-Dragon décida de prêter son épée magique aux Vietnamiens. Une nuit, le pêcheur Lê Thận jeta son filet dans le fleuve et sentit quelque chose de lourd. C’était une barre de fer ! Il la rejeta à l’eau et lança son filet ailleurs. Mais trois fois de suite, la même barre revint. Il l’approcha de la lumière : c’était une lame d’épée, gravée de deux mots, « Thuận Thiên », « Suivre le Ciel ».',
          'Long, long ago, a cruel army from the North occupied the country. The people suffered, and the Dragon King decided to lend his magic sword to the Vietnamese. One night, the fisherman Lê Thận cast his net into the river and felt something heavy. It was an iron bar! He threw it back and cast his net elsewhere. But three times in a row, the same bar came back. He held it to the light: it was a sword blade, engraved with two words, “Thuận Thiên”, “Follow Heaven”.',
          'Ngày xưa, giặc Minh từ phương Bắc sang đô hộ nước ta, nhân dân vô cùng khổ cực. Đức Long Quân quyết định cho nghĩa quân mượn gươm thần. Một đêm, người đánh cá Lê Thận thả lưới xuống sông, thấy lưới nặng trĩu. Kéo lên thì là một thanh sắt! Chàng ném xuống nước rồi thả lưới chỗ khác. Nhưng ba lần liền, thanh sắt ấy lại mắc vào lưới. Đưa lại gần ánh lửa, chàng thấy đó là một lưỡi gươm, có khắc hai chữ “Thuận Thiên”.',
        ),
        pistes: T(
          ['Combien de fois Lê Thận remonte-t-il la lame ?', 'Que veulent dire les mots gravés ?'],
          ['How many times does Lê Thận pull up the blade?', 'What do the engraved words mean?'],
          ['Lê Thận kéo được lưỡi gươm mấy lần?', 'Hai chữ khắc trên gươm có nghĩa là gì?'],
        ),
        action: {
          label: T('Tirer le filet', 'Pull up the net', 'Kéo lưới'),
          aide: T('Qu’est-ce qui brille dans l’eau ?', 'What is shining in the water?', 'Cái gì sáng lấp lánh dưới nước?'),
        },
        decor: { ciel: 'nuit', fond: ['montagnes', 'mer'], sol: 'riviere' },
        elements: [
          { t: 'thuyen', x: 400, y: 392, s: 1 },
          { p: 'leThan', x: 380, y: 372, s: 0.72, bras: 'haut' },
          { t: 'filet', x: 470, y: 400, s: 0.7, fx: 'eleve', id: 'filet' },
          { t: 'guom', x: 470, y: 380, s: 0.7, r: 90, fx: 'brille', d: 0.6 },
          { t: 'etincelles', x: 470, y: 360, s: 1.3, fx: 'apparait', d: 0.8 },
          { t: 'arbre', k: 'bambou', x: 150, y: 388, s: 0.9 },
          { t: 'herbe', x: 640, y: 412, s: 0.7, z: 'avant' },
        ],
      },
      {
        id: 'chuoi-guom',
        lieu: T('Dans la forêt', 'In the forest', 'Trong rừng'),
        titre: T('La garde dans le banian', 'The hilt in the banyan tree', 'Chuôi gươm trên ngọn đa'),
        texte: T(
          'Lê Lợi voit une lueur au sommet d’un banian : c’est une garde d’épée en jade.',
          'Lê Lợi sees a glow at the top of a banyan tree: it is a sword hilt made of jade.',
          'Lê Lợi thấy ánh sáng lạ trên ngọn cây đa: đó là một chuôi gươm nạm ngọc.',
        ),
        recit: T(
          'Lê Thận rejoignit l’armée de Lê Lợi, le chef qui luttait pour libérer le pays. Un jour, Lê Lợi traversait la forêt quand il vit une lueur étrange au sommet d’un grand banian. Il grimpa et trouva une garde d’épée incrustée de pierres précieuses. Il la rapporta au camp. Quand on posa la lame de Lê Thận dans la garde, elles s’emboîtèrent parfaitement ! Tous comprirent que le Ciel confiait cette épée à Lê Lợi.',
          'Lê Thận joined the army of Lê Lợi, the leader who was fighting to free the country. One day, Lê Lợi was crossing the forest when he saw a strange glow at the top of a big banyan tree. He climbed up and found a sword hilt set with precious stones. He brought it back to camp. When Lê Thận’s blade was placed in the hilt, they fit perfectly! Everyone understood that Heaven was entrusting this sword to Lê Lợi.',
          'Lê Thận gia nhập nghĩa quân của Lê Lợi, người lãnh đạo cuộc khởi nghĩa giải phóng đất nước. Một hôm, Lê Lợi đi qua khu rừng, bỗng thấy ánh sáng lạ trên ngọn một cây đa lớn. Ông trèo lên, thấy một chuôi gươm nạm ngọc. Ông mang về doanh trại. Đem lưỡi gươm của Lê Thận tra vào chuôi thì vừa như in! Mọi người hiểu rằng trời đã trao gươm thần cho Lê Lợi.',
        ),
        pistes: T(
          ['Où Lê Lợi trouve-t-il la garde ?', 'Que se passe-t-il quand on réunit la lame et la garde ?'],
          ['Where does Lê Lợi find the hilt?', 'What happens when the blade and the hilt are joined?'],
          ['Lê Lợi tìm thấy chuôi gươm ở đâu?', 'Điều gì xảy ra khi tra lưỡi gươm vào chuôi?'],
        ),
        action: {
          label: T('Réunir l’épée', 'Join the sword', 'Tra gươm vào chuôi'),
          aide: T('Elles s’emboîtent parfaitement !', 'They fit perfectly!', 'Vừa như in!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'bambous'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'da', x: 260, y: 398, s: 0.95 },
          { t: 'etincelles', x: 260, y: 250, s: 1.2, fx: 'apparait' },
          { p: 'leLoi', x: 440, y: 404, s: 0.86, bras: 'haut' },
          { t: 'guom', x: 462, y: 284, s: 0.8, fx: 'brille', id: 'guom' },
          { p: 'leThan', x: 560, y: 406, s: 0.78 },
          { p: 'linh', x: 640, y: 408, s: 0.74 },
        ],
      },
      {
        id: 'chien-thang',
        lieu: T('Le champ de bataille', 'The battlefield', 'Chiến trường'),
        titre: T('La victoire', 'Victory', 'Chiến thắng'),
        texte: T(
          'Avec l’épée magique, l’armée de Lê Lợi chasse les envahisseurs. Le pays est libre !',
          'With the magic sword, Lê Lợi’s army drives out the invaders. The country is free!',
          'Có gươm thần, nghĩa quân Lê Lợi đánh tan quân giặc. Đất nước được giải phóng!',
        ),
        recit: T(
          'Grâce à l’épée magique, l’armée de Lê Lợi devint plus courageuse que jamais. Partout où l’épée brillait, les soldats ennemis prenaient peur. Les paysans, les pêcheurs et les artisans rejoignirent l’armée. Après dix longues années de lutte, les envahisseurs furent chassés du pays. Lê Lợi devint roi, et la paix revint enfin dans les villages.',
          'Thanks to the magic sword, Lê Lợi’s army became braver than ever. Wherever the sword shone, the enemy soldiers took fright. Farmers, fishermen and craftsmen joined the army. After ten long years of struggle, the invaders were driven out of the country. Lê Lợi became king, and peace finally returned to the villages.',
          'Từ khi có gươm thần, nghĩa quân càng đánh càng mạnh. Gươm thần tung hoành đến đâu, quân giặc khiếp sợ đến đó. Nông dân, người đánh cá, thợ thủ công đều theo nghĩa quân. Sau mười năm chiến đấu gian khổ, giặc Minh bị đánh đuổi khỏi bờ cõi. Lê Lợi lên ngôi vua, hòa bình trở về khắp xóm làng.',
        ),
        pistes: T(
          ['Qui rejoint l’armée de Lê Lợi ?', 'Combien de temps dure la lutte ?'],
          ['Who joins Lê Lợi’s army?', 'How long does the struggle last?'],
          ['Những ai đã theo nghĩa quân Lê Lợi?', 'Cuộc kháng chiến kéo dài bao lâu?'],
        ),
        action: {
          label: T('Lever l’épée', 'Raise the sword', 'Giơ cao gươm thần'),
          aide: T('Le pays est libéré !', 'The country is free!', 'Đất nước sạch bóng quân thù!'),
        },
        decor: { ciel: 'aube', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'cheval', x: 380, y: 402, s: 0.9, c: '#f2efe8', criniere: '#9a8a6a', selle: '#c0392b' },
          { p: 'leLoi', x: 380, y: 324, s: 0.7, bras: 'haut', tient: 'epee', fx: 'saute', id: 'leLoi' },
          { p: 'linh', x: 200, y: 406, s: 0.74, bras: 'haut', fx: 'saute', d: 0.3 },
          { p: 'leThan', x: 560, y: 406, s: 0.76, bras: 'haut', fx: 'saute', d: 0.5 },
          { p: 'linh', x: 640, y: 408, s: 0.72, fx: 'saute', d: 0.7 },
          { t: 'etincelles', x: 410, y: 230, s: 1.6, fx: 'apparait' },
          { t: 'lua', x: 680, y: 416, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'ho-ta-vong',
        lieu: T('Le lac Tả Vọng', 'Tả Vọng Lake', 'Hồ Tả Vọng'),
        titre: T('La tortue d’or', 'The golden turtle', 'Rùa Vàng nổi lên'),
        texte: T(
          'Le roi se promène en barque sur le lac. Une grande tortue d’or sort de l’eau.',
          'The king takes a boat ride on the lake. A great golden turtle rises out of the water.',
          'Nhà vua đi thuyền dạo trên hồ. Một con Rùa Vàng lớn nhô lên khỏi mặt nước.',
        ),
        recit: T(
          'Un an plus tard, le roi Lê Lợi se promenait en barque sur le lac Tả Vọng, au milieu de la capitale. L’épée magique pendait à sa ceinture. Soudain, l’eau se mit à frémir, et une immense tortue aux écailles d’or sortit la tête des flots. Elle s’approcha lentement de la barque et dit d’une voix grave : « Majesté, la guerre est finie. Rendez au Roi-Dragon l’épée qu’il vous a prêtée. »',
          'A year later, King Lê Lợi was out in a boat on Tả Vọng Lake, in the middle of the capital. The magic sword hung at his belt. Suddenly, the water began to ripple, and a huge turtle with golden scales lifted its head from the waves. It came slowly to the boat and said in a deep voice: “Your Majesty, the war is over. Return to the Dragon King the sword he lent you.”',
          'Một năm sau, vua Lê Lợi cưỡi thuyền rồng dạo quanh hồ Tả Vọng, giữa kinh thành Thăng Long. Gươm thần đeo bên hông. Bỗng mặt hồ gợn sóng, một con Rùa Vàng lớn nhô đầu lên. Rùa tiến lại gần thuyền, cất tiếng: “Bệ hạ hoàn gươm lại cho Long Quân!”',
        ),
        pistes: T(
          ['Que demande la tortue ?', 'Pourquoi faut-il rendre l’épée maintenant ?'],
          ['What does the turtle ask?', 'Why must the sword be returned now?'],
          ['Rùa Vàng đòi điều gì?', 'Vì sao bây giờ phải trả lại gươm?'],
        ),
        action: {
          label: T('Faire venir la tortue', 'Call the turtle', 'Rùa Vàng nổi lên'),
          aide: T('Regarde l’eau frémir…', 'Watch the water ripple…', 'Xem mặt hồ gợn sóng…'),
        },
        decor: { ciel: 'jour', fond: ['ville-orient', 'mer'], sol: 'mer' },
        elements: [
          { t: 'thuyen', x: 300, y: 394, s: 1.1, c: '#c0392b' },
          { p: 'vua', x: 300, y: 372, s: 0.74, bouche: 'o' },
          { p: 'rua', x: 520, y: 410, s: 1.1, fx: 'emerge', id: 'rua' },
          { t: 'bulle', x: 560, y: 270, txt: T('Rendez l’épée !', 'Return the sword!', 'Hoàn gươm lại!'), fx: 'apparait', d: 1.6 },
          { t: 'vague', x: 680, y: 430, s: 0.6, z: 'avant' },
          { t: 'vague', x: 140, y: 430, s: 0.6, f: 1, z: 'avant' },
        ],
      },
      {
        id: 'hoan-kiem',
        lieu: T('Le lac Hoàn Kiếm', 'Hoàn Kiếm Lake', 'Hồ Hoàn Kiếm'),
        titre: T('L’épée restituée', 'The sword returned', 'Trả gươm'),
        texte: T(
          'Le roi tend l’épée. La tortue la saisit et plonge. Le lac s’appelle désormais Hoàn Kiếm.',
          'The king holds out the sword. The turtle takes it and dives. The lake is now called Hoàn Kiếm.',
          'Nhà vua trao gươm. Rùa ngậm lấy rồi lặn xuống. Từ đó hồ mang tên Hoàn Kiếm.',
        ),
        recit: T(
          'Le roi comprit. Il détacha l’épée et la tendit vers la tortue. L’épée s’envola de ses mains, et la tortue la saisit dans sa bouche, puis plongea doucement. Pendant un instant, on vit encore une lueur briller sous l’eau, puis plus rien. Depuis ce jour, le lac s’appelle Hồ Hoàn Kiếm, le lac de l’Épée restituée. Aujourd’hui encore, au cœur de Hà Nội, la petite tour de la Tortue se dresse au milieu du lac pour nous rappeler cette légende.',
          'The king understood. He unfastened the sword and held it out toward the turtle. The sword flew from his hands, and the turtle caught it in its mouth, then dived gently. For a moment, a glow still shone beneath the water, then nothing. Since that day, the lake has been called Hồ Hoàn Kiếm, the Lake of the Returned Sword. Even today, in the heart of Hà Nội, the little Turtle Tower stands in the middle of the lake to remind us of this legend.',
          'Nhà vua hiểu ra. Ngài tháo gươm, hướng về phía rùa. Thanh gươm bay vụt khỏi tay vua, Rùa Vàng há miệng đớp lấy rồi lặn xuống đáy hồ. Một lúc lâu, dưới mặt nước vẫn còn le lói ánh sáng. Từ đó, hồ Tả Vọng được gọi là hồ Hoàn Kiếm, nghĩa là hồ Trả Gươm. Ngày nay, giữa lòng Hà Nội, Tháp Rùa vẫn đứng giữa hồ, nhắc nhở chúng ta về truyền thuyết ấy.',
        ),
        pistes: T(
          ['Que fait la tortue avec l’épée ?', 'Que signifie « Hoàn Kiếm » ?'],
          ['What does the turtle do with the sword?', 'What does “Hoàn Kiếm” mean?'],
          ['Rùa Vàng làm gì với thanh gươm?', '“Hoàn Kiếm” có nghĩa là gì?'],
        ),
        action: {
          label: T('Rendre l’épée', 'Return the sword', 'Trao gươm'),
          aide: T('La tortue plonge avec l’épée.', 'The turtle dives with the sword.', 'Rùa ngậm gươm lặn xuống.'),
        },
        decor: { ciel: 'soir', fond: ['ville-orient', 'mer'], sol: 'mer' },
        elements: [
          { t: 'thuyen', x: 290, y: 394, s: 1.1, c: '#c0392b' },
          { p: 'vua', x: 290, y: 372, s: 0.74, bras: 'tendu' },
          { p: 'rua', x: 520, y: 410, s: 1.1, epee: true, fx: 'tombe', d: 0.6, id: 'rua' },
          { t: 'etincelles', x: 480, y: 340, s: 1.5, fx: 'apparait', d: 0.2 },
          { t: 'dinh', x: 660, y: 344, s: 0.45 },
          { t: 'vague', x: 400, y: 432, s: 0.6, z: 'avant' },
        ],
      },
    ],
  });
})();
