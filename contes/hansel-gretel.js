// Hansel et Gretel — Hansel and Gretel — Hansel và Gretel (d'après les frères Grimm)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'hansel-gretel',
    groupe: 'monde',
    emoji: '🍬',
    couleur: '#a8643a',
    titre: T('Hansel et Gretel', 'Hansel and Gretel', 'Hansel và Gretel'),
    resume: T(
      'Perdus dans la forêt, un frère et une sœur découvrent une maison en pain d’épices… habitée par une sorcière.',
      'Lost in the forest, a brother and sister find a gingerbread house… where a witch lives.',
      'Lạc trong rừng, hai anh em tìm thấy ngôi nhà bằng bánh kẹo… nơi mụ phù thủy ở.',
    ),
    source: T('D’après les frères Grimm.', 'Adapted from the Brothers Grimm.', 'Phỏng theo anh em nhà Grimm.'),
    morale: T(
      'Hansel et Gretel s’en sortent grâce à leur courage, à leur intelligence et parce qu’ils ne se quittent jamais.',
      'Hansel and Gretel succeed thanks to their courage, their cleverness and because they always stay together.',
      'Hansel và Gretel thoát nạn nhờ dũng cảm, thông minh và luôn ở bên nhau.',
    ),
    persos: {
      hansel: { t: 'perso', habit: '#3f7d3a', bas: '#6b4226', coiffure: 'court', cheveux: '#c98a3a' },
      gretel: { t: 'perso', robe: true, habit: '#5a7bb0', robe2: '#f3efe4', coiffure: 'tresse', cheveux: '#e6b83a' },
      papa: { t: 'perso', habit: '#8a5a33', bas: '#4a3426', coiffure: 'court', barbe: '#6b4226', cheveux: '#6b4226' },
      sorciere: { t: 'perso', robe: true, habit: '#4a3b5c', robe2: '#2c2438', peau: '#c9d6a0', chapeau: 'capuche', capuche: '#2c2438', tient: 'canne', bouche: 'triste' },
      oiseau: { t: 'moineau' },
    },
    scenes: [
      {
        id: 'les-cailloux',
        lieu: T('Le sentier de la forêt', 'The forest path', 'Đường mòn trong rừng'),
        titre: T('Les cailloux blancs', 'The white pebbles', 'Những viên sỏi trắng'),
        texte: T(
          'Hansel sème des petits cailloux blancs pour retrouver le chemin de la maison.',
          'Hansel drops little white pebbles to find the way back home.',
          'Hansel rải những viên sỏi trắng để tìm đường về nhà.',
        ),
        recit: T(
          'Au bord d’une grande forêt vivait un pauvre bûcheron avec ses deux enfants, Hansel et Gretel. Il n’y avait presque plus rien à manger. Un jour, on emmena les enfants très loin dans les bois. Mais Hansel, malin, avait rempli ses poches de petits cailloux blancs. Tout le long du chemin, il en laissa tomber un, puis un autre. Le soir, sous la lune, les cailloux brillèrent comme des pièces d’argent et montrèrent le chemin du retour.',
          'At the edge of a great forest lived a poor woodcutter with his two children, Hansel and Gretel. There was almost nothing left to eat. One day, the children were taken deep into the woods. But clever Hansel had filled his pockets with little white pebbles. All along the path, he dropped one, then another. In the evening, under the moon, the pebbles shone like silver coins and showed them the way home.',
          'Ở bìa một khu rừng lớn, có bác tiều phu nghèo sống cùng hai con là Hansel và Gretel. Nhà chẳng còn gì để ăn. Một hôm, hai đứa trẻ bị dẫn vào sâu trong rừng. Nhưng Hansel thông minh đã nhét đầy túi những viên sỏi trắng. Dọc đường đi, cậu thả từng viên, từng viên một. Tối đến, dưới ánh trăng, những viên sỏi sáng lấp lánh như đồng bạc, chỉ đường cho hai anh em về nhà.',
        ),
        pistes: T(
          ['Pourquoi Hansel sème-t-il des cailloux ?', 'Comment les retrouvent-ils la nuit ?'],
          ['Why does Hansel drop pebbles?', 'How do they find them at night?'],
          ['Vì sao Hansel rải sỏi?', 'Ban đêm, làm sao hai anh em thấy được sỏi?'],
        ),
        action: {
          label: T('Semer les cailloux', 'Drop the pebbles', 'Rải sỏi'),
          aide: T('Ils brillent sous la lune !', 'They shine in the moonlight!', 'Sỏi sáng lên dưới ánh trăng!'),
        },
        decor: { ciel: 'nuit', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'sapin', x: 120, y: 388, s: 1.2 },
          { t: 'arbre', k: 'sapin', x: 680, y: 384, s: 1.15 },
          { t: 'cailloux', x: 250, y: 414, s: 1, n: 4, fx: 'brille' },
          { t: 'cailloux', x: 560, y: 404, s: 0.9, n: 4, fx: 'brille', d: 0.4 },
          { p: 'hansel', x: 360, y: 404, s: 0.74, bras: 'tendu' },
          { p: 'gretel', x: 440, y: 406, s: 0.72 },
          { t: 'etincelles', x: 400, y: 380, s: 1.6, fx: 'apparait', d: 0.6 },
        ],
      },
      {
        id: 'les-miettes',
        lieu: T('Au fond des bois', 'Deep in the woods', 'Sâu trong rừng'),
        titre: T('Les miettes de pain', 'The breadcrumbs', 'Những mẩu bánh mì'),
        texte: T(
          'La deuxième fois, Hansel sème des miettes de pain… mais les oiseaux les mangent toutes !',
          'The second time, Hansel drops breadcrumbs… but the birds eat them all!',
          'Lần thứ hai, Hansel rải vụn bánh mì… nhưng chim chóc ăn sạch cả!',
        ),
        recit: T(
          'Quelques jours plus tard, on emmena les enfants encore plus loin. Cette fois, Hansel n’avait pas de cailloux, seulement un morceau de pain. Il l’émietta et sema les miettes sur le chemin. Mais quand la lune se leva, plus une miette ! Les oiseaux de la forêt les avaient toutes picorées. Hansel et Gretel marchèrent longtemps, la main dans la main, sans retrouver leur chemin.',
          'A few days later, the children were taken even further away. This time Hansel had no pebbles, only a piece of bread. He crumbled it and dropped the crumbs along the path. But when the moon rose, not a crumb was left! The forest birds had pecked them all up. Hansel and Gretel walked for a long time, hand in hand, without finding their way.',
          'Vài hôm sau, hai đứa trẻ lại bị dẫn đi xa hơn nữa. Lần này Hansel không có sỏi, chỉ có một mẩu bánh mì. Cậu bẻ vụn và rải dọc đường. Nhưng khi trăng lên thì chẳng còn mẩu nào! Lũ chim trong rừng đã mổ sạch cả rồi. Hansel và Gretel nắm tay nhau đi mãi, đi mãi mà không tìm được đường về.',
        ),
        pistes: T(
          ['Pourquoi les miettes ne marchent-elles pas ?', 'Comment Hansel et Gretel se donnent-ils du courage ?'],
          ['Why don’t the breadcrumbs work?', 'How do Hansel and Gretel keep their courage up?'],
          ['Vì sao vụn bánh mì không giúp được hai anh em?', 'Hansel và Gretel động viên nhau thế nào?'],
        ),
        action: {
          label: T('Appeler les oiseaux', 'Call the birds', 'Gọi chim đến'),
          aide: T('Ils picorent toutes les miettes.', 'They peck up every crumb.', 'Chim mổ hết vụn bánh.'),
        },
        decor: { ciel: 'soir', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'sapin', x: 130, y: 386, s: 1.15 },
          { t: 'arbre', k: 'sapin', x: 670, y: 382, s: 1.2 },
          { t: 'cailloux', x: 470, y: 412, s: 0.7, n: 6, c: '#e8c27a' },
          { p: 'oiseau', x: 440, y: 404, s: 1.3, fx: 'arrive-d' },
          { p: 'oiseau', x: 520, y: 400, s: 1.2, fx: 'arrive-d', d: 0.3, c: '#7a5a3a' },
          { p: 'oiseau', x: 580, y: 408, s: 1.3, fx: 'arrive-d', d: 0.6 },
          { p: 'hansel', x: 270, y: 404, s: 0.74, bouche: 'o' },
          { p: 'gretel', x: 340, y: 406, s: 0.72, bouche: 'triste' },
        ],
      },
      {
        id: 'maison-pain-epices',
        lieu: T('Une clairière', 'A clearing', 'Bãi đất trống trong rừng'),
        titre: T('La maison en pain d’épices', 'The gingerbread house', 'Ngôi nhà bánh kẹo'),
        texte: T(
          'Les murs sont en pain d’épices, le toit en gâteau et les fenêtres en sucre !',
          'The walls are gingerbread, the roof is cake and the windows are sugar!',
          'Tường làm bằng bánh gừng, mái bằng bánh ngọt, cửa sổ bằng đường!',
        ),
        recit: T(
          'Au troisième matin, un bel oiseau blanc chanta et les guida jusqu’à une clairière. Là se dressait une maison incroyable : les murs étaient en pain d’épices, le toit en gâteau et les fenêtres en sucre transparent ! Affamés, les enfants croquèrent un morceau du toit. Alors la porte s’ouvrit, et une vieille femme sortit en souriant : « Entrez, mes petits, je vais vous donner à manger. » Mais c’était une méchante sorcière.',
          'On the third morning, a beautiful white bird sang and led them to a clearing. There stood an incredible house: the walls were gingerbread, the roof was cake and the windows were clear sugar! Starving, the children bit off a piece of the roof. Then the door opened and an old woman came out, smiling: “Come in, my little ones, I’ll give you something to eat.” But she was a wicked witch.',
          'Sáng ngày thứ ba, một chú chim trắng hót líu lo, dẫn hai anh em đến một bãi đất trống. Ở đó có một ngôi nhà kì lạ: tường làm bằng bánh gừng, mái bằng bánh ngọt, cửa sổ bằng đường trong suốt! Đói quá, hai đứa trẻ bẻ một miếng mái nhà ăn. Bỗng cửa mở, một bà già bước ra, mỉm cười: “Vào đây các cháu, bà cho ăn no.” Nhưng đó là một mụ phù thủy độc ác.',
        ),
        pistes: T(
          ['De quoi est faite la maison ?', 'Pourquoi faut-il se méfier de la vieille femme ?'],
          ['What is the house made of?', 'Why should they be careful of the old woman?'],
          ['Ngôi nhà làm bằng gì?', 'Vì sao phải cẩn thận với bà già?'],
        ),
        action: {
          label: T('Croquer le toit', 'Nibble the roof', 'Cắn thử mái nhà'),
          aide: T('Qui ouvre la porte ?', 'Who opens the door?', 'Ai ra mở cửa thế?'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'jardin' },
        elements: [
          { t: 'maisonbonbon', x: 360, y: 362, s: 1, fx: 'brille' },
          { p: 'sorciere', x: 360, y: 400, s: 0.74, fx: 'apparait', d: 0.8 },
          { p: 'hansel', x: 520, y: 404, s: 0.74, bras: 'tendu' },
          { p: 'gretel', x: 590, y: 406, s: 0.72 },
          { p: 'oiseau', x: 200, y: 250, s: 1.4, c: '#f4f4f0', anim: 'plane' },
          { t: 'fleurs', x: 200, y: 414, s: 0.9, z: 'avant' },
        ],
      },
      {
        id: 'le-four',
        lieu: T('La cuisine de la sorcière', 'The witch’s kitchen', 'Bếp của mụ phù thủy'),
        titre: T('La ruse de Gretel', 'Gretel’s trick', 'Mẹo của Gretel'),
        texte: T(
          'La sorcière enferme Hansel. Mais Gretel la pousse dans le four et libère son frère !',
          'The witch locks Hansel up. But Gretel pushes her into the oven and frees her brother!',
          'Mụ phù thủy nhốt Hansel. Nhưng Gretel đẩy mụ vào lò và giải cứu anh trai!',
        ),
        recit: T(
          'La sorcière enferma Hansel dans une cage pour l’engraisser. Chaque matin, elle disait : « Montre-moi ton doigt, que je voie si tu es gras ! » Mais Hansel lui tendait un petit os, et la sorcière, qui voyait mal, s’étonnait qu’il reste si maigre. Un jour, elle dit à Gretel : « Regarde dans le four si le feu est prêt. » Gretel répondit : « Je ne sais pas comment faire, montrez-moi. » La sorcière se pencha… et Gretel la poussa dedans et referma la porte ! Elle courut ouvrir la cage de son frère.',
          'The witch locked Hansel in a cage to fatten him up. Every morning she said: “Show me your finger so I can see if you are fat!” But Hansel held out a little bone, and the witch, who could not see well, wondered why he stayed so thin. One day she told Gretel: “Look in the oven and see if the fire is ready.” Gretel answered: “I don’t know how, show me.” The witch leaned in… and Gretel pushed her inside and shut the door! She ran to open her brother’s cage.',
          'Mụ phù thủy nhốt Hansel vào lồng để vỗ béo. Sáng nào mụ cũng bảo: “Chìa ngón tay ra xem đã béo chưa!” Nhưng Hansel chìa ra một khúc xương nhỏ, mụ mắt kém nên cứ ngạc nhiên sao cậu mãi gầy. Một hôm, mụ sai Gretel: “Nhìn vào lò xem lửa đã đủ nóng chưa.” Gretel đáp: “Cháu không biết làm, bà chỉ cho cháu với.” Mụ cúi xuống… Gretel liền đẩy mụ vào lò và đóng sập cửa! Cô bé chạy đi mở lồng cứu anh.',
        ),
        pistes: T(
          ['Comment Hansel trompe-t-il la sorcière ?', 'Quelle est la ruse de Gretel ?'],
          ['How does Hansel trick the witch?', 'What is Gretel’s trick?'],
          ['Hansel lừa mụ phù thủy thế nào?', 'Gretel đã dùng mẹo gì?'],
        ),
        action: {
          label: T('Ouvrir la cage', 'Open the cage', 'Mở lồng'),
          aide: T('Hansel est libre !', 'Hansel is free!', 'Hansel được tự do rồi!'),
        },
        decor: { ciel: 'jour', fond: [{ t: 'interieur', c: '#d9c2a6' }], sol: 'plancher' },
        elements: [
          { t: 'cheminee', x: 220, y: 410, s: 1 },
          { p: 'sorciere', x: 220, y: 404, s: 0.66, fx: 'disparait', d: 0.2 },
          { p: 'gretel', x: 380, y: 408, s: 0.76, bras: 'tendu' },
          { p: 'hansel', x: 560, y: 404, s: 0.72, bras: 'haut', fx: 'saute', d: 1 },
          { t: 'cage', x: 560, y: 410, s: 1.05, fx: 'eleve', d: 0.6 },
        ],
      },
      {
        id: 'le-retour',
        lieu: T('La maison du bûcheron', 'The woodcutter’s house', 'Nhà bác tiều phu'),
        titre: T('Le retour', 'Home again', 'Trở về nhà'),
        texte: T(
          'Les enfants rentrent avec les trésors de la sorcière. Papa les serre dans ses bras !',
          'The children come home with the witch’s treasures. Father hugs them tight!',
          'Hai anh em mang kho báu của mụ phù thủy về nhà. Bố ôm chầm lấy hai con!',
        ),
        recit: T(
          'Dans la maison de la sorcière, Hansel et Gretel trouvèrent des coffres remplis de perles et de pierres précieuses. Ils en remplirent leurs poches et leur tablier, puis partirent. Un canard blanc les aida à traverser une grande rivière, et bientôt ils reconnurent la forêt, puis leur maison. Leur père, qui pleurait chaque jour de les avoir perdus, les serra dans ses bras. Grâce aux trésors, ils n’eurent plus jamais faim et vécurent heureux ensemble.',
          'In the witch’s house, Hansel and Gretel found chests full of pearls and precious stones. They filled their pockets and apron, then set off. A white duck helped them cross a wide river, and soon they recognized the forest, then their house. Their father, who had cried every day since losing them, hugged them tight. Thanks to the treasure, they were never hungry again and lived happily together.',
          'Trong nhà mụ phù thủy, Hansel và Gretel tìm thấy những chiếc rương đầy ngọc trai và đá quý. Hai anh em nhét đầy túi áo, túi tạp dề rồi lên đường. Một chú vịt trắng giúp chúng qua sông lớn, chẳng mấy chốc chúng nhận ra khu rừng quen, rồi thấy ngôi nhà của mình. Người bố ngày nào cũng khóc thương các con, giờ ôm chặt lấy chúng. Nhờ kho báu, cả nhà không bao giờ phải chịu đói nữa và sống hạnh phúc bên nhau.',
        ),
        pistes: T(
          ['Que rapportent les enfants ?', 'Comment se sent papa en les revoyant ?'],
          ['What do the children bring back?', 'How does father feel when he sees them?'],
          ['Hai anh em mang về những gì?', 'Bố cảm thấy thế nào khi gặp lại các con?'],
        ),
        action: {
          label: T('Ouvrir le trésor', 'Open the treasure', 'Mở kho báu'),
          aide: T('Des perles et de l’or !', 'Pearls and gold!', 'Ngọc trai và vàng!'),
        },
        decor: { ciel: 'aube', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 200, y: 352, s: 0.75, lumiere: true },
          { p: 'papa', x: 330, y: 402, s: 0.86, bras: 'haut' },
          { p: 'hansel', x: 430, y: 406, s: 0.72 },
          { p: 'gretel', x: 500, y: 408, s: 0.7 },
          { t: 'coffre', x: 600, y: 410, s: 1.1 },
          { t: 'etincelles', x: 600, y: 360, s: 1.3, fx: 'apparait' },
          { t: 'or', x: 620, y: 414, s: 1, fx: 'brille', d: 0.4 },
          { t: 'coeur', x: 400, y: 280, s: 1, fx: 'eleve', d: 0.8 },
        ],
      },
    ],
  });
})();
