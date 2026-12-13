// La Belle au bois dormant — Sleeping Beauty — Người đẹp ngủ trong rừng (d'après Perrault et les frères Grimm)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'belle-au-bois-dormant',
    groupe: 'monde',
    emoji: '🌹',
    couleur: '#b0507a',
    titre: T('La Belle au bois dormant', 'Sleeping Beauty', 'Người đẹp ngủ trong rừng'),
    resume: T(
      'Une fée oubliée jette un sort à une petite princesse. Mais une autre fée adoucit la malédiction : elle ne mourra pas, elle dormira cent ans.',
      'A forgotten fairy curses a baby princess. But another fairy softens the spell: she will not die, she will sleep for a hundred years.',
      'Bà tiên bị lãng quên ếm bùa công chúa nhỏ. Nhưng một bà tiên khác hóa giải: nàng sẽ không chết, chỉ ngủ một trăm năm.',
    ),
    source: T('D’après Charles Perrault et les frères Grimm.', 'Adapted from Charles Perrault and the Brothers Grimm.', 'Phỏng theo Charles Perrault và anh em nhà Grimm.'),
    morale: T(
      'La gentillesse peut adoucir même les mauvais sorts. Et ce qui doit arriver arrive, même après cent ans d’attente.',
      'Kindness can soften even the worst spells. And what is meant to be will happen, even after a hundred years of waiting.',
      'Lòng tốt có thể hóa giải cả lời nguyền độc ác. Điều tốt đẹp rồi sẽ đến, dù phải chờ đợi trăm năm.',
    ),
    persos: {
      aurore: { t: 'perso', robe: true, habit: '#f6a6c8', robe2: '#ffe0ee', coiffure: 'long', cheveux: '#e6b83a', chapeau: 'tiare' },
      roi: { t: 'perso', habit: '#5b3fa0', bas: '#2c2450', coiffure: 'court', cheveux: '#8a5a33', barbe: '#8a5a33', chapeau: 'couronne', cape: '#c0392b' },
      reine: { t: 'perso', robe: true, habit: '#3f8ac0', robe2: '#bfe6ff', coiffure: 'chignon', cheveux: '#8a5a33', chapeau: 'couronne' },
      fee: { t: 'perso', robe: true, habit: '#9effa1', robe2: '#e6fff0', coiffure: 'chignon', cheveux: '#f6f0e6', ailes: true, tient: 'baguette' },
      mechante: { t: 'perso', robe: true, habit: '#3b2a4a', robe2: '#1d1626', peau: '#c9d6a0', coiffure: 'long', cheveux: '#1d1a14', chapeau: 'capuche', capuche: '#1d1626', tient: 'canne', bouche: 'triste' },
      prince: { t: 'perso', habit: '#2f6f8a', bas: '#1f3a4a', coiffure: 'court', cheveux: '#5a3a22', cape: '#8e3b5a', tient: 'epee' },
      vieille: { t: 'perso', robe: true, habit: '#8a7a6a', robe2: '#c9b8a0', coiffure: 'chignon', cheveux: '#e6e6e6', chapeau: 'bonnet', bonnet: '#f6f0e6' },
    },
    scenes: [
      {
        id: 'le-bapteme',
        lieu: T('La salle du trône', 'The throne room', 'Đại sảnh cung điện'),
        titre: T('Les dons des fées', 'The fairies’ gifts', 'Món quà của các bà tiên'),
        texte: T(
          'Les fées offrent leurs dons à la petite princesse. Mais une fée oubliée arrive, furieuse…',
          'The fairies give their gifts to the baby princess. But a forgotten fairy arrives, furious…',
          'Các bà tiên ban phép lành cho công chúa nhỏ. Nhưng một bà tiên bị lãng quên xuất hiện, giận dữ…',
        ),
        recit: T(
          'Un roi et une reine eurent enfin une petite fille. Pour fêter sa naissance, ils invitèrent toutes les fées du royaume. Chacune offrit un don : la beauté, la gentillesse, la grâce, une voix d’ange… Mais une vieille fée qu’on avait oubliée entra soudain : « Le jour de ses quinze ans, la princesse se piquera le doigt à un fuseau et mourra ! » Alors la plus jeune fée s’avança : « Je ne peux pas effacer ce sort, mais je peux l’adoucir. La princesse ne mourra pas : elle dormira cent ans. »',
          'A king and queen at last had a baby girl. To celebrate, they invited all the fairies of the kingdom. Each one gave a gift: beauty, kindness, grace, a voice like an angel… But an old fairy who had been forgotten suddenly came in: “On her fifteenth birthday, the princess will prick her finger on a spindle and die!” Then the youngest fairy stepped forward: “I cannot undo this spell, but I can soften it. The princess will not die: she will sleep for a hundred years.”',
          'Vua và hoàng hậu mong mãi mới sinh được một nàng công chúa. Để mừng, họ mời tất cả các bà tiên trong vương quốc. Mỗi bà tiên ban một điều: sắc đẹp, lòng tốt, sự duyên dáng, giọng hát thiên thần… Bỗng một bà tiên già bị quên mời bước vào: “Năm mười lăm tuổi, công chúa sẽ bị con suốt đâm vào tay mà chết!” Bà tiên trẻ nhất liền bước ra: “Tôi không xóa được lời nguyền, nhưng có thể làm nó nhẹ đi. Công chúa sẽ không chết, nàng chỉ ngủ một trăm năm.”',
        ),
        pistes: T(
          ['Quels dons offrent les fées ?', 'Pourquoi la vieille fée est-elle en colère ?'],
          ['What gifts do the fairies give?', 'Why is the old fairy angry?'],
          ['Các bà tiên ban cho công chúa những gì?', 'Vì sao bà tiên già nổi giận?'],
        ),
        action: {
          label: T('Agiter la baguette', 'Wave the wand', 'Vẫy đũa thần'),
          aide: T('La bonne fée adoucit le sort.', 'The good fairy softens the spell.', 'Bà tiên tốt hóa giải lời nguyền.'),
        },
        decor: { ciel: 'palais', fond: ['salle-bal'], sol: 'marbre' },
        elements: [
          { t: 'trone', x: 200, y: 400, s: 0.85 },
          { p: 'roi', x: 200, y: 404, s: 0.82 },
          { p: 'reine', x: 290, y: 406, s: 0.8 },
          { p: 'mechante', x: 620, y: 404, s: 0.86, bras: 'tendu', fx: 'tremble' },
          { p: 'fee', x: 450, y: 404, s: 0.72, bras: 'haut', fx: 'saute', d: 0.6 },
          { t: 'etincelles', x: 450, y: 320, s: 1.6, fx: 'apparait', d: 0.8, c: '#9effa1' },
          { t: 'chandelier', x: 370, y: 370, s: 0.9 },
        ],
      },
      {
        id: 'le-fuseau',
        lieu: T('En haut de la tour', 'At the top of the tower', 'Trên đỉnh tháp'),
        titre: T('Le fuseau', 'The spindle', 'Con suốt'),
        texte: T(
          'Le roi fait brûler tous les fuseaux. Mais dans une tour, une vieille femme file encore…',
          'The king has every spindle burned. But in a tower, an old woman is still spinning…',
          'Vua ra lệnh đốt hết các con suốt. Nhưng trên một tòa tháp, một bà lão vẫn ngồi kéo sợi…',
        ),
        recit: T(
          'Le roi fit brûler tous les fuseaux du royaume. La princesse grandit, belle et gentille comme l’avaient promis les fées. Le jour de ses quinze ans, elle explora le château et grimpa jusqu’en haut d’une vieille tour. Là, une vieille femme filait la laine. Personne ne lui avait dit que c’était interdit ! « Que faites-vous ? Puis-je essayer ? » demanda la princesse. À peine eut-elle touché le fuseau qu’elle se piqua le doigt… et tomba endormie.',
          'The king had every spindle in the kingdom burned. The princess grew up, beautiful and kind as the fairies had promised. On her fifteenth birthday, she explored the castle and climbed to the top of an old tower. There, an old woman was spinning wool. No one had told her it was forbidden! “What are you doing? May I try?” asked the princess. Hardly had she touched the spindle when she pricked her finger… and fell asleep.',
          'Vua ra lệnh đốt hết mọi con suốt trong vương quốc. Công chúa lớn lên xinh đẹp, hiền hậu như lời các bà tiên. Năm mười lăm tuổi, nàng đi khắp lâu đài và leo lên đỉnh một tòa tháp cũ. Ở đó, có một bà lão đang kéo sợi. Chẳng ai báo cho bà rằng việc ấy đã bị cấm! Công chúa hỏi: “Bà đang làm gì thế? Cháu thử được không?” Vừa chạm vào con suốt, nàng bị đâm vào ngón tay… và ngã xuống ngủ thiếp đi.',
        ),
        pistes: T(
          ['Pourquoi la vieille femme file-t-elle encore ?', 'Que se passe-t-il quand la princesse touche le fuseau ?'],
          ['Why is the old woman still spinning?', 'What happens when the princess touches the spindle?'],
          ['Vì sao bà lão vẫn kéo sợi?', 'Chuyện gì xảy ra khi công chúa chạm vào con suốt?'],
        ),
        action: {
          label: T('Toucher le fuseau', 'Touch the spindle', 'Chạm vào con suốt'),
          aide: T('La princesse s’endort…', 'The princess falls asleep…', 'Công chúa ngủ thiếp đi…'),
        },
        decor: { ciel: 'soir', fond: [{ t: 'interieur', c: '#cfc2b2' }], sol: 'pierre' },
        elements: [
          { t: 'fenetre', x: 400, y: 320, s: 0.9, c: '#ffd6a0' },
          { t: 'rouet', x: 300, y: 410, s: 1.1, fx: 'tourne' },
          { p: 'vieille', x: 200, y: 406, s: 0.8 },
          { p: 'aurore', x: 470, y: 404, s: 0.82, bras: 'tendu', fx: 'couche', d: 0.8, id: 'aurore' },
          { t: 'etincelles', x: 420, y: 340, s: 1.3, fx: 'apparait', d: 0.6, c: '#d6b0ff' },
          { t: 'chandelier', x: 620, y: 380, s: 0.9 },
        ],
      },
      {
        id: 'cent-ans',
        lieu: T('Le château endormi', 'The sleeping castle', 'Lâu đài say ngủ'),
        titre: T('Cent ans de sommeil', 'A hundred years of sleep', 'Giấc ngủ trăm năm'),
        texte: T(
          'Tout le château s’endort avec elle. Une forêt de ronces pousse tout autour.',
          'The whole castle falls asleep with her. A forest of brambles grows all around.',
          'Cả lâu đài chìm vào giấc ngủ cùng nàng. Một rừng gai mọc kín xung quanh.',
        ),
        recit: T(
          'La bonne fée accourut. Pour que la princesse ne soit pas seule à son réveil, elle toucha de sa baguette tout le château : le roi, la reine, les cuisiniers, les chevaux, et même le petit chien. Tout le monde s’endormit à l’instant. Puis, autour du château, poussa une forêt de ronces et d’épines si épaisse que personne ne pouvait la traverser. On ne voyait plus que le haut des tours. Les années passèrent, et l’on raconta partout l’histoire de la Belle au bois dormant.',
          'The good fairy came running. So that the princess would not be alone when she woke, she touched the whole castle with her wand: the king, the queen, the cooks, the horses, even the little dog. Everyone fell asleep at once. Then, around the castle, a forest of brambles and thorns grew so thick that no one could get through. Only the tops of the towers could be seen. The years went by, and everywhere people told the story of Sleeping Beauty.',
          'Bà tiên tốt vội vã chạy đến. Để công chúa không cô đơn khi tỉnh dậy, bà chạm đũa thần lên khắp lâu đài: vua, hoàng hậu, đầu bếp, ngựa, cả chú chó nhỏ. Mọi người lập tức ngủ say. Rồi quanh lâu đài mọc lên một rừng gai dày đặc, chẳng ai qua nổi. Người ta chỉ còn thấy những ngọn tháp. Năm tháng trôi qua, khắp nơi truyền nhau câu chuyện về nàng công chúa ngủ trong rừng.',
        ),
        pistes: T(
          ['Pourquoi la fée endort-elle tout le château ?', 'Qu’est-ce qui pousse autour du château ?'],
          ['Why does the fairy put the whole castle to sleep?', 'What grows around the castle?'],
          ['Vì sao bà tiên cho cả lâu đài ngủ?', 'Thứ gì mọc lên quanh lâu đài?'],
        ),
        action: {
          label: T('Faire pousser les ronces', 'Grow the brambles', 'Rừng gai mọc lên'),
          aide: T('Plus personne ne peut entrer.', 'No one can get in anymore.', 'Không ai vào được nữa.'),
        },
        decor: { ciel: 'nuit', fond: ['collines'], sol: 'herbe' },
        elements: [
          { t: 'chateau', x: 400, y: 344, s: 0.95 },
          { t: 'buisson', x: 220, y: 414, s: 2, c: '#3e5a2e', fx: 'grandit', z: 'avant' },
          { t: 'buisson', x: 400, y: 420, s: 2.4, c: '#2f4a24', fx: 'grandit', d: 0.3, z: 'avant' },
          { t: 'buisson', x: 590, y: 414, s: 2, c: '#3e5a2e', fx: 'grandit', d: 0.6, z: 'avant' },
          { t: 'rosier', x: 300, y: 412, s: 0.8, fx: 'grandit', d: 0.9, z: 'avant' },
          { p: 'fee', x: 640, y: 300, s: 0.6, bras: 'haut' },
          { t: 'etincelles', x: 400, y: 240, s: 1.8, fx: 'apparait', c: '#d6b0ff' },
        ],
      },
      {
        id: 'le-prince',
        lieu: T('La forêt de ronces', 'The bramble forest', 'Rừng gai'),
        titre: T('Le prince', 'The prince', 'Chàng hoàng tử'),
        texte: T(
          'Cent ans plus tard, un prince s’approche. Les ronces s’écartent devant lui et se couvrent de roses.',
          'A hundred years later, a prince comes near. The brambles part before him and burst into roses.',
          'Một trăm năm sau, một hoàng tử đi tới. Bụi gai tự rẽ lối và nở đầy hoa hồng.',
        ),
        recit: T(
          'Cent ans plus tard, un jeune prince chassait dans la région. Un vieux paysan lui raconta qu’une princesse merveilleuse dormait dans ce château depuis un siècle. Le prince décida d’aller la voir. Quand il s’approcha, les ronces s’écartèrent toutes seules devant lui et se couvrirent de grandes roses parfumées. Les cent ans étaient passés ! Il traversa la cour où les gardes ronflaient et monta jusqu’à la chambre de la princesse.',
          'A hundred years later, a young prince was hunting nearby. An old farmer told him that a wonderful princess had been sleeping in that castle for a century. The prince decided to go and see her. As he came near, the brambles parted by themselves and burst into big, fragrant roses. The hundred years were over! He crossed the courtyard where the guards were snoring and climbed up to the princess’s room.',
          'Một trăm năm sau, có chàng hoàng tử trẻ đi săn gần đó. Một bác nông dân già kể cho chàng nghe về nàng công chúa tuyệt đẹp đã ngủ trong lâu đài suốt trăm năm. Hoàng tử quyết định đến thăm. Chàng vừa tới gần, rừng gai tự rẽ lối, nở đầy những bông hồng thơm ngát. Một trăm năm đã trôi qua! Chàng đi qua sân, nơi lính gác đang ngáy khò khò, rồi lên tận phòng công chúa.',
        ),
        pistes: T(
          ['Pourquoi les ronces s’écartent-elles ?', 'Que voit le prince dans la cour ?'],
          ['Why do the brambles part?', 'What does the prince see in the courtyard?'],
          ['Vì sao bụi gai tự rẽ lối?', 'Hoàng tử thấy gì ngoài sân?'],
        ),
        action: {
          label: T('Faire fleurir les roses', 'Make the roses bloom', 'Hoa hồng nở'),
          aide: T('Le chemin s’ouvre !', 'The path opens up!', 'Con đường mở ra!'),
        },
        decor: { ciel: 'aube', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'chateau', x: 560, y: 344, s: 0.85 },
          { t: 'buisson', x: 330, y: 416, s: 1.8, c: '#3e5a2e', fx: 'disparait', d: 0.4 },
          { t: 'rosier', x: 200, y: 412, s: 1, fx: 'grandit' },
          { t: 'rosier', x: 430, y: 414, s: 1, fx: 'grandit', d: 0.3 },
          { p: 'prince', x: 280, y: 404, s: 0.84, fx: 'marche-d', d: 0.8, id: 'prince' },
          { t: 'cheval', x: 120, y: 404, s: 0.6, c: '#f2efe8', criniere: '#c9a26a', selle: '#8e3b5a' },
        ],
      },
      {
        id: 'le-reveil',
        lieu: T('La chambre de la princesse', 'The princess’s room', 'Phòng công chúa'),
        titre: T('Le réveil', 'Waking up', 'Thức giấc'),
        texte: T(
          'La princesse ouvre les yeux. Tout le château se réveille et fait la fête !',
          'The princess opens her eyes. The whole castle wakes up and celebrates!',
          'Công chúa mở mắt. Cả lâu đài thức dậy và mở tiệc mừng!',
        ),
        recit: T(
          'Le prince s’agenouilla près du lit. À ce moment précis, la princesse ouvrit les yeux et sourit : « Est-ce vous, mon prince ? Vous vous êtes fait attendre ! » Au même instant, tout le château se réveilla : le roi et la reine s’étirèrent, les cuisiniers reprirent leurs casseroles et le petit chien aboya. On prépara une grande fête, et la princesse épousa le prince. Ils vécurent heureux très, très longtemps.',
          'The prince knelt beside the bed. At that very moment, the princess opened her eyes and smiled: “Is it you, my prince? You kept me waiting!” At the same instant, the whole castle woke up: the king and queen stretched, the cooks picked up their pans and the little dog barked. A great feast was prepared, and the princess married the prince. They lived happily for a very, very long time.',
          'Hoàng tử quỳ xuống bên giường. Đúng lúc ấy, công chúa mở mắt và mỉm cười: “Có phải chàng đấy không? Chàng để em chờ lâu quá!” Cùng lúc, cả lâu đài bừng tỉnh: vua và hoàng hậu vươn vai, các đầu bếp lại cầm xoong nồi, chú chó nhỏ sủa vang. Người ta mở tiệc thật lớn, công chúa kết duyên cùng hoàng tử. Họ sống hạnh phúc mãi mãi về sau.',
        ),
        pistes: T(
          ['Que dit la princesse en se réveillant ?', 'Qui d’autre se réveille ?'],
          ['What does the princess say when she wakes?', 'Who else wakes up?'],
          ['Công chúa nói gì khi tỉnh dậy?', 'Còn những ai cũng thức dậy?'],
        ),
        action: {
          label: T('Réveiller le château', 'Wake the castle', 'Đánh thức lâu đài'),
          aide: T('Debout tout le monde !', 'Everybody up!', 'Mọi người dậy thôi!'),
        },
        decor: { ciel: 'palais', fond: [{ t: 'interieur', c: '#f0e0f0' }], sol: 'marbre' },
        elements: [
          { t: 'fenetre', x: 620, y: 320, s: 0.9, c: '#ffd1b3' },
          { t: 'lit', x: 280, y: 412, s: 1.1, c: '#8e3b5a' },
          { p: 'aurore', x: 300, y: 380, s: 0.78, fx: 'releve', id: 'aurore' },
          { p: 'prince', x: 440, y: 404, s: 0.82, tient: 'rose' },
          { p: 'roi', x: 560, y: 406, s: 0.76, bras: 'haut', fx: 'saute', d: 1 },
          { p: 'reine', x: 630, y: 408, s: 0.74, bras: 'haut', fx: 'saute', d: 1.2 },
          { t: 'coeur', x: 370, y: 270, s: 1.1, fx: 'eleve', d: 0.6 },
        ],
      },
    ],
  });
})();
