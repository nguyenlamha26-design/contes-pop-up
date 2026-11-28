// Aladin et la lampe merveilleuse — Aladdin and the Wonderful Lamp — Aladdin và cây đèn thần
// (d'après les Mille et une nuits, traduction d'Antoine Galland, 1712)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'aladin',
    groupe: 'monde',
    emoji: '🪔',
    couleur: '#c0782b',
    titre: T('Aladin et la lampe merveilleuse', 'Aladdin and the Wonderful Lamp', 'Aladdin và cây đèn thần'),
    resume: T(
      'Une caverne pleine de trésors, une vieille lampe, un génie… et un magicien rusé qui veut tout reprendre.',
      'A cave full of treasure, an old lamp, a genie… and a cunning magician who wants it all back.',
      'Hang động đầy châu báu, cây đèn cũ, vị thần đèn… và lão phù thủy gian xảo muốn chiếm đoạt tất cả.',
    ),
    source: T('D’après les Mille et une nuits (traduction d’Antoine Galland, 1712).', 'Adapted from the Thousand and One Nights (Antoine Galland’s version, 1712).', 'Phỏng theo Nghìn lẻ một đêm (bản của Antoine Galland, 1712).'),
    morale: T(
      'Aladin n’est ni le plus fort ni le plus riche, mais il apprend à être patient, courageux et généreux. La ruse du magicien se retourne contre lui : la cupidité finit toujours par se trahir.',
      'Aladdin is neither the strongest nor the richest, but he learns to be patient, brave and generous. The magician’s trickery turns against him: greed always gives itself away in the end.',
      'Aladdin không phải người mạnh nhất hay giàu nhất, nhưng cậu học được sự kiên nhẫn, dũng cảm và rộng lượng. Mưu mẹo của lão phù thủy quay lại hại chính lão: lòng tham rồi sẽ tự lộ mặt.',
    ),
    persos: {
      aladin: { t: 'perso', habit: '#d6a12b', bas: '#6b2f8a', coiffure: 'court', cheveux: '#1a1414', chapeau: 'turban', turban: '#e8452c', peau: '#d9a77a', ceinture: '#2f8a6a' },
      magicien: { t: 'perso', robe: true, habit: '#2b2b5b', robe2: '#3d3d7a', cape: '#5b1f2a', coiffure: 'chauve', barbe: '#1a1414', chapeau: 'turban', turban: '#3d1f4a', peau: '#cf9f78' },
      princesse: { t: 'perso', robe: true, habit: '#2fa59a', robe2: '#9be3d3', coiffure: 'long', cheveux: '#1a1414', chapeau: 'tiare', peau: '#d9a77a' },
      genie: { t: 'genie', c: '#5aa7ff' },
      sultan: { t: 'perso', robe: true, habit: '#f2f2f2', robe2: '#e8b93b', coiffure: 'chauve', barbe: '#f2f2f2', chapeau: 'turban', turban: '#f6efe2', peau: '#d9a77a' },
    },
    scenes: [
      {
        id: 'la-caverne',
        lieu: T('La caverne aux trésors', 'The treasure cave', 'Hang kho báu'),
        titre: T('La caverne', 'The cave', 'Hang kho báu'),
        texte: T(
          'Un magicien envoie le jeune Aladin chercher une vieille lampe au fond d’une caverne pleine de trésors.',
          'A magician sends young Aladdin to fetch an old lamp from the depths of a cave full of treasure.',
          'Một lão phù thủy sai cậu bé Aladdin xuống hang sâu đầy châu báu để lấy một cây đèn cũ.',
        ),
        recit: T(
          'Dans une ville d’Orient vivait Aladin, un garçon pauvre et insouciant, fils d’un tailleur. Un jour, un étranger se présenta comme son oncle : c’était en réalité un magicien venu d’Afrique. Il emmena Aladin dans la montagne, prononça des mots magiques, et la terre s’ouvrit. « Descends, lui dit-il, ne touche à rien, et rapporte-moi la vieille lampe qui brûle au fond. » Pour le protéger, il lui glissa au doigt un anneau. Aladin descendit et découvrit des arbres dont les fruits étaient des pierres précieuses.',
          'In a city of the East lived Aladdin, a poor, carefree boy, the son of a tailor. One day a stranger introduced himself as his uncle: in truth he was a magician from Africa. He took Aladdin into the mountains, spoke magic words, and the earth opened. “Go down,” he said, “touch nothing, and bring me the old lamp burning at the bottom.” To protect him, he slipped a ring onto his finger. Aladdin went down and discovered trees whose fruits were precious stones.',
          'Ở một thành phố phương Đông có cậu bé Aladdin, con ông thợ may, nghèo nhưng vô tư. Một hôm, có người lạ tự xưng là chú của cậu: thật ra đó là một lão phù thủy từ châu Phi. Lão dẫn Aladdin lên núi, đọc thần chú, và mặt đất nứt ra. “Xuống đi”, lão bảo, “đừng chạm vào thứ gì, hãy mang lên cho ta cây đèn cũ đang cháy dưới đáy hang.” Để bảo vệ cậu, lão đeo vào tay cậu một chiếc nhẫn. Aladdin bước xuống và thấy những cái cây trĩu quả là đá quý.',
        ),
        pistes: T(
          ['Qui est vraiment l’« oncle » d’Aladin ?', 'Qu’y a-t-il dans la caverne ?'],
          ['Who is Aladdin’s “uncle” really?', 'What is inside the cave?'],
          ['Người “chú” của Aladdin thật ra là ai?', 'Trong hang có những gì?'],
        ),
        action: {
          label: T('Ouvrir la caverne', 'Open the cave', 'Mở cửa hang'),
          aide: T('Les trésors s’illuminent…', 'The treasures light up…', 'Châu báu bừng sáng…'),
        },
        decor: { ciel: 'caverne', fond: ['caverne'], sol: 'caverne' },
        elements: [
          { t: 'arbre', x: 180, y: 396, s: 0.8, c: '#3fb5a6', fx: 'brille' },
          { t: 'arbre', x: 640, y: 396, s: 0.75, c: '#c06ad6', fx: 'brille', d: 0.3 },
          { t: 'coffre', x: 280, y: 410, s: 1.2, fx: 'brille', d: 0.2 },
          { t: 'or', x: 540, y: 412, s: 1.4, fx: 'brille', d: 0.4 },
          { p: 'aladin', x: 400, y: 408, s: 1, bras: 'haut', bouche: 'o' },
          { t: 'lampe', x: 470, y: 380, s: 0.9, fx: 'brille', d: 0.6 },
          { t: 'etincelles', x: 400, y: 300, s: 2, fx: 'apparait', d: 0.3 },
        ],
      },
      {
        id: 'la-lampe',
        lieu: T('La petite maison d’Aladin', 'Aladdin’s little house', 'Căn nhà nhỏ của Aladdin'),
        titre: T('Le génie de la lampe', 'The genie of the lamp', 'Thần đèn'),
        texte: T(
          'Sa mère frotte la vieille lampe pour la nettoyer… et un génie immense en sort !',
          'His mother rubs the old lamp to clean it… and a huge genie comes out!',
          'Mẹ Aladdin chà cây đèn cũ cho sạch… và một vị thần khổng lồ hiện ra!',
        ),
        recit: T(
          'Aladin refusa de donner la lampe avant de sortir, et le magicien, furieux, referma la caverne sur lui. Dans le noir, Aladin frotta l’anneau sans le vouloir : un génie apparut et le ramena chez lui. Pour vendre la lampe, sa mère voulut la nettoyer. À peine l’eut-elle frottée qu’un génie gigantesque jaillit dans un nuage de fumée bleue : « Que veux-tu ? Je suis prêt à t’obéir, moi et tous les esclaves de la lampe ! » Aladin comprit que la vieille lampe était le plus grand des trésors.',
          'Aladdin refused to hand over the lamp before climbing out, and the magician, furious, shut the cave on him. In the dark, Aladdin rubbed the ring by accident: a genie appeared and carried him home. To sell the lamp, his mother wanted to clean it. No sooner had she rubbed it than a gigantic genie burst out in a cloud of blue smoke: “What do you wish? I am ready to obey you, I and all the servants of the lamp!” Aladdin understood that the old lamp was the greatest treasure of all.',
          'Aladdin không chịu đưa đèn trước khi ra khỏi hang, lão phù thủy tức giận đóng cửa hang nhốt cậu lại. Trong bóng tối, Aladdin vô tình xoa chiếc nhẫn: một vị thần hiện ra và đưa cậu về nhà. Mẹ cậu định lau cây đèn để đem bán. Bà vừa chà nhẹ thì một vị thần khổng lồ vụt ra giữa làn khói xanh: “Chủ nhân muốn gì? Ta và mọi nô lệ của cây đèn sẵn sàng vâng lệnh!” Aladdin hiểu rằng cây đèn cũ chính là kho báu quý nhất.',
        ),
        pistes: T(
          ['Combien de génies y a-t-il dans l’histoire ?', 'Pourquoi le magicien enferme-t-il Aladin ?'],
          ['How many genies are there in the story?', 'Why does the magician shut Aladdin in?'],
          ['Trong truyện có mấy vị thần?', 'Vì sao lão phù thủy nhốt Aladdin trong hang?'],
        ),
        action: {
          label: T('Frotter la lampe', 'Rub the lamp', 'Xoa cây đèn'),
          aide: T('Touche la lampe magique.', 'Touch the magic lamp.', 'Chạm vào cây đèn thần.'),
        },
        decor: { ciel: 'soir', fond: ['interieur'], sol: 'plancher' },
        elements: [
          { t: 'fenetre', x: 620, y: 290, s: 0.85, c: '#f2a65a' },
          { p: 'aladin', x: 270, y: 408, s: 1, bras: 'haut', bouche: 'o' },
          { t: 'lampe', x: 400, y: 410, s: 1.2, fx: 'tremble', id: 'lampe' },
          { t: 'genie', x: 420, y: 380, s: 1.3, fx: 'apparait', d: 0.8, anim: 'flotte' },
          { t: 'etincelles', x: 410, y: 340, s: 1.8, fx: 'apparait', d: 0.6, c: '#bfe0ff' },
          { t: 'tapis', x: 560, y: 410, s: 0.8 },
        ],
      },
      {
        id: 'le-palais',
        lieu: T('Devant le palais du sultan', 'In front of the sultan’s palace', 'Trước cung điện vua'),
        titre: T('Le palais en une nuit', 'A palace in one night', 'Cung điện mọc lên sau một đêm'),
        texte: T(
          'Grâce au génie, Aladin épouse la princesse. En une seule nuit, un palais magnifique sort de terre.',
          'Thanks to the genie, Aladdin marries the princess. In a single night, a magnificent palace rises from the ground.',
          'Nhờ thần đèn, Aladdin cưới được công chúa. Chỉ sau một đêm, một cung điện lộng lẫy mọc lên.',
        ),
        recit: T(
          'Les années passèrent, et Aladin devint un jeune homme sage et généreux. Un jour, il aperçut la princesse Badroulboudour, la fille du sultan, et voulut l’épouser. Avec l’aide du génie, il offrit au sultan des corbeilles de pierres précieuses. « Il me faut un palais digne de ma fille », dit le sultan. Aladin frotta la lampe, et pendant la nuit, en face du palais du sultan, s’éleva un palais aux coupoles brillantes et aux fenêtres de diamant. Le mariage fut célébré dans la joie.',
          'The years went by, and Aladdin became a wise and generous young man. One day he caught sight of Princess Badroulboudour, the sultan’s daughter, and wished to marry her. With the genie’s help he offered the sultan baskets of precious stones. “My daughter needs a palace worthy of her,” said the sultan. Aladdin rubbed the lamp, and during the night, opposite the sultan’s palace, there rose a palace with gleaming domes and diamond windows. The wedding was celebrated with great joy.',
          'Năm tháng trôi qua, Aladdin trở thành một chàng trai khôn ngoan, rộng lượng. Một hôm chàng nhìn thấy công chúa Badroulboudour, con gái nhà vua, và muốn cưới nàng. Nhờ thần đèn, chàng dâng lên nhà vua những giỏ đầy ngọc ngà châu báu. “Con gái ta cần một cung điện xứng đáng”, nhà vua nói. Aladdin xoa đèn, và chỉ trong một đêm, ngay trước cung điện nhà vua, mọc lên một tòa lâu đài mái vòm lấp lánh, cửa sổ nạm kim cương. Đám cưới diễn ra trong niềm vui rộn rã.',
        ),
        pistes: T(
          ['Que demande le sultan pour sa fille ?', 'Comment Aladin a-t-il changé en grandissant ?'],
          ['What does the sultan ask for his daughter?', 'How has Aladdin changed as he grew up?'],
          ['Nhà vua đòi hỏi điều gì cho con gái?', 'Lớn lên, Aladdin đã thay đổi ra sao?'],
        ),
        action: {
          label: T('Faire un vœu', 'Make a wish', 'Ước một điều'),
          aide: T('Regarde ce qui sort de terre !', 'See what rises from the ground!', 'Xem cái gì mọc lên kìa!'),
        },
        decor: { ciel: 'aube', fond: ['desert', 'ville-orient'], sol: 'sable' },
        elements: [
          { t: 'palais', x: 420, y: 352, s: 0.9, fx: 'eleve', d: 0.3 },
          { t: 'arbre', k: 'palmier', x: 150, y: 380, s: 0.9 },
          { p: 'sultan', x: 220, y: 404, s: 0.95, bouche: 'o' },
          { p: 'aladin', x: 420, y: 408, s: 1 },
          { p: 'princesse', x: 480, y: 408, s: 1, f: 1 },
          { t: 'genie', x: 640, y: 330, s: 0.9, anim: 'flotte', f: 1 },
          { t: 'etincelles', x: 420, y: 250, s: 2, fx: 'apparait', d: 0.8 },
        ],
      },
      {
        id: 'lampes-neuves',
        lieu: T('La place du marché', 'The market square', 'Quảng trường chợ'),
        titre: T('Lampes neuves contre lampes vieilles !', 'New lamps for old!', 'Đổi đèn mới lấy đèn cũ!'),
        texte: T(
          'Le magicien revient, échange la vieille lampe contre une neuve… et fait voler le palais jusqu’en Afrique.',
          'The magician returns, swaps the old lamp for a new one… and makes the palace fly away to Africa.',
          'Lão phù thủy quay lại, đổi đèn mới lấy cây đèn cũ… rồi khiến cung điện bay sang tận châu Phi.',
        ),
        recit: T(
          'Le magicien apprit qu’Aladin vivait dans un palais : il comprit qu’il avait la lampe. Il se déguisa en marchand et cria dans les rues : « Lampes neuves contre lampes vieilles ! » Une servante de la princesse, qui ignorait le secret, lui donna la vieille lampe en riant. Aussitôt, le magicien la frotta et ordonna au génie d’emporter le palais, avec la princesse, jusqu’en Afrique. Le lendemain matin, le sultan regarda par sa fenêtre : à la place du palais, il n’y avait plus rien qu’un terrain vide.',
          'The magician learned that Aladdin lived in a palace: he understood that Aladdin had the lamp. He disguised himself as a merchant and cried through the streets: “New lamps for old!” One of the princess’s servants, who did not know the secret, laughed and gave him the old lamp. At once the magician rubbed it and ordered the genie to carry the palace, with the princess, all the way to Africa. The next morning the sultan looked out of his window: where the palace had stood there was nothing but empty ground.',
          'Lão phù thủy nghe tin Aladdin sống trong cung điện: lão hiểu rằng cây đèn đang ở trong tay chàng. Lão cải trang thành người bán hàng, rao khắp phố: “Đổi đèn mới lấy đèn cũ đây!” Một thị nữ của công chúa không biết bí mật, cười vui và đưa cho lão cây đèn cũ. Lập tức lão xoa đèn, ra lệnh cho thần mang cả cung điện cùng công chúa sang tận châu Phi. Sáng hôm sau, nhà vua nhìn qua cửa sổ: chỗ cung điện chỉ còn lại một bãi đất trống.',
        ),
        pistes: T(
          ['Quelle ruse le magicien utilise-t-il ?', 'Pourquoi la servante tombe-t-elle dans le piège ?'],
          ['What trick does the magician use?', 'Why does the servant fall into the trap?'],
          ['Lão phù thủy dùng mưu gì?', 'Vì sao thị nữ bị mắc lừa?'],
        ),
        action: {
          label: T('Échanger les lampes', 'Swap the lamps', 'Đổi đèn'),
          aide: T('Oh non… le palais s’envole !', 'Oh no… the palace flies away!', 'Ôi không… cung điện bay mất rồi!'),
        },
        decor: { ciel: 'jour', fond: ['desert', 'ville-orient'], sol: 'sable' },
        elements: [
          { t: 'palais', x: 520, y: 350, s: 0.75, fx: 'vole-d', d: 0.8 },
          { p: 'magicien', x: 250, y: 406, s: 1, bras: 'tendu', tient: 'lampe' },
          { t: 'bulle', x: 250, y: 250, txt: T('Lampes neuves !', 'New lamps!', 'Đổi đèn mới đây!'), fx: 'apparait' },
          { t: 'panier', x: 180, y: 410, s: 1.1 },
          { t: 'genie', x: 400, y: 360, s: 1, fx: 'apparait', d: 0.4, anim: 'flotte' },
          { t: 'etincelles', x: 520, y: 260, s: 2, fx: 'apparait', d: 0.6 },
        ],
      },
      {
        id: 'le-retour',
        lieu: T('Le palais retrouvé', 'The palace restored', 'Cung điện trở về'),
        titre: T('Le retour du palais', 'The palace returns', 'Cung điện trở về'),
        texte: T(
          'Avec le génie de l’anneau, Aladin retrouve la princesse. Ils reprennent la lampe et le palais revient.',
          'With the genie of the ring, Aladdin finds the princess. They take back the lamp, and the palace returns.',
          'Nhờ thần của chiếc nhẫn, Aladdin tìm lại công chúa. Họ lấy lại cây đèn và cung điện bay về.',
        ),
        recit: T(
          'Le sultan, en colère, voulut punir Aladin. « Donnez-moi quarante jours pour retrouver votre fille », supplia Aladin. Désespéré, il se tordit les mains et frotta sans le vouloir l’anneau magique : le génie de l’anneau apparut et le transporta en Afrique, sous la fenêtre de la princesse. Ensemble, ils trouvèrent un moyen d’endormir le magicien et de reprendre la lampe. Aladin la frotta : le palais traversa le ciel et se reposa à sa place. Aladin et la princesse vécurent heureux, et Aladin devint plus tard un sultan juste et aimé.',
          'The angry sultan wanted to punish Aladdin. “Give me forty days to find your daughter,” Aladdin begged. In despair, he wrung his hands and accidentally rubbed the magic ring: the genie of the ring appeared and carried him to Africa, beneath the princess’s window. Together they found a way to put the magician to sleep and take back the lamp. Aladdin rubbed it: the palace crossed the sky and settled back in its place. Aladdin and the princess lived happily, and Aladdin later became a just and beloved sultan.',
          'Nhà vua nổi giận muốn trị tội Aladdin. “Xin bệ hạ cho con bốn mươi ngày để tìm công chúa”, Aladdin van xin. Tuyệt vọng, chàng xoa hai tay vào nhau và vô tình chạm vào chiếc nhẫn: thần của chiếc nhẫn hiện ra và đưa chàng sang châu Phi, ngay dưới cửa sổ công chúa. Hai người cùng nghĩ cách làm lão phù thủy ngủ say và lấy lại cây đèn. Aladdin xoa đèn: cung điện bay ngang trời và đáp xuống chỗ cũ. Aladdin và công chúa sống hạnh phúc, và về sau chàng trở thành một vị vua công minh, được mọi người yêu mến.',
        ),
        pistes: T(
          ['Qui aide Aladin à rejoindre la princesse ?', 'Quel genre de sultan Aladin devient-il ?'],
          ['Who helps Aladdin reach the princess?', 'What kind of sultan does Aladdin become?'],
          ['Ai đã giúp Aladdin đến được chỗ công chúa?', 'Aladdin trở thành một vị vua như thế nào?'],
        ),
        action: {
          label: T('Ramener le palais', 'Bring the palace back', 'Gọi cung điện trở về'),
          aide: T('Touche la lampe.', 'Touch the lamp.', 'Chạm vào cây đèn.'),
        },
        decor: { ciel: 'soir', fond: ['desert', 'ville-orient'], sol: 'sable' },
        elements: [
          { t: 'palais', x: 420, y: 352, s: 0.85, fx: 'arrive-g', d: 0.4 },
          { t: 'tapis', x: 220, y: 300, s: 0.9, anim: 'flotte' },
          { p: 'aladin', x: 320, y: 410, s: 1, bras: 'haut', tient: 'lampe' },
          { p: 'princesse', x: 520, y: 410, s: 1, f: 1, bras: 'haut' },
          { t: 'genie', x: 640, y: 380, s: 0.9, f: 1, anim: 'flotte', fx: 'apparait' },
          { t: 'etincelles', x: 420, y: 260, s: 2, fx: 'apparait', d: 1.6 },
        ],
      },
    ],
  });
})();
