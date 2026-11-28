// La Belle et la Bête — Beauty and the Beast — Người đẹp và Quái vật
// (d'après Jeanne-Marie Leprince de Beaumont, 1756)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'belle-bete',
    groupe: 'monde',
    emoji: '🌹',
    couleur: '#8a3a5a',
    titre: T('La Belle et la Bête', 'Beauty and the Beast', 'Người đẹp và Quái vật'),
    resume: T(
      'Une rose cueillie, un château enchanté et une jeune fille qui apprend à voir le cœur derrière le visage.',
      'A picked rose, an enchanted castle and a young woman who learns to see the heart behind the face.',
      'Một bông hồng bị hái, tòa lâu đài phép thuật và cô gái học cách nhìn thấu tấm lòng sau gương mặt.',
    ),
    source: T('D’après le conte de Mme Leprince de Beaumont (1756).', 'Adapted from the tale by Mme Leprince de Beaumont (1756).', 'Phỏng theo truyện của bà Leprince de Beaumont (1756).'),
    morale: T(
      'Ce qui compte, ce n’est pas l’apparence mais la bonté. Belle aime la Bête pour sa douceur et sa générosité, et c’est cet amour sincère qui rompt le sortilège.',
      'What matters is not appearance but kindness. Beauty loves the Beast for his gentleness and generosity, and it is this true love that breaks the spell.',
      'Điều quan trọng không phải vẻ bề ngoài mà là lòng tốt. Người đẹp yêu Quái vật vì sự dịu dàng, rộng lượng của chàng, và chính tình yêu chân thành ấy đã phá tan lời nguyền.',
    ),
    persos: {
      belle: { t: 'perso', robe: true, habit: '#e8b93b', robe2: '#f6dc8a', coiffure: 'long', cheveux: '#6b4226' },
      pere: { t: 'perso', habit: '#5b4a3a', bas: '#3a2e24', coiffure: 'court', cheveux: '#cfcfcf', barbe: '#e2e2e2', cape: '#3a2e24' },
      bete: { t: 'bete', c: '#7a4a2a', habit: '#3d2f6b' },
      prince: { t: 'perso', habit: '#3d2f6b', bas: '#e8e2f2', cape: '#6b1f2a', coiffure: 'court', cheveux: '#c98a3a', chapeau: 'couronne' },
    },
    scenes: [
      {
        id: 'la-rose',
        lieu: T('Le jardin du château enchanté', 'The garden of the enchanted castle', 'Khu vườn lâu đài phép thuật'),
        titre: T('La rose', 'The rose', 'Bông hồng'),
        texte: T(
          'Perdu dans la tempête, un marchand cueille une rose pour sa fille Belle. Une Bête terrible apparaît.',
          'Lost in a storm, a merchant picks a rose for his daughter Beauty. A terrible Beast appears.',
          'Lạc đường trong bão, người lái buôn hái một bông hồng cho cô con gái út. Một con quái vật hiện ra.',
        ),
        recit: T(
          'Un marchand avait trois filles. La plus jeune était si bonne et si jolie qu’on l’appelait la Belle. Un jour, le marchand partit en voyage, et Belle ne lui demanda qu’une chose : une rose. Sur le chemin du retour, perdu dans la neige, il trouva un château désert où un repas l’attendait. Le matin, en partant, il cueillit une rose dans le jardin. Aussitôt, une Bête effrayante surgit : « Je t’ai sauvé la vie, et tu voles mes roses ? Tu mourras, à moins qu’une de tes filles ne vienne à ta place ! »',
          'A merchant had three daughters. The youngest was so good and so lovely that they called her Beauty. One day the merchant went on a journey, and Beauty asked him for only one thing: a rose. On the way home, lost in the snow, he found a deserted castle where a meal was waiting for him. In the morning, as he left, he picked a rose in the garden. At once a frightening Beast appeared: “I saved your life, and you steal my roses? You shall die, unless one of your daughters comes in your place!”',
          'Có một người lái buôn sinh được ba cô con gái. Cô út hiền hậu và xinh đẹp đến mức người ta gọi là Người đẹp. Một hôm ông đi xa, Người đẹp chỉ xin cha một bông hồng. Trên đường về, lạc giữa trời tuyết, ông tìm thấy một tòa lâu đài vắng vẻ, nơi có sẵn bữa ăn chờ ông. Sáng ra, lúc ra về, ông hái một bông hồng trong vườn. Lập tức một con quái vật đáng sợ hiện ra: “Ta cứu mạng ngươi, vậy mà ngươi hái trộm hoa của ta? Ngươi phải chết, trừ khi một đứa con gái của ngươi đến thế chỗ!”',
        ),
        pistes: T(
          ['Que demande Belle à son père ?', 'Pourquoi la Bête est-elle en colère ?'],
          ['What does Beauty ask her father for?', 'Why is the Beast angry?'],
          ['Người đẹp xin cha món quà gì?', 'Vì sao Quái vật nổi giận?'],
        ),
        action: {
          label: T('Cueillir la rose', 'Pick the rose', 'Hái bông hồng'),
          aide: T('Touche le rosier… attention !', 'Touch the rose bush… watch out!', 'Chạm vào bụi hồng… coi chừng!'),
        },
        decor: { ciel: 'orage', fond: ['foret'], sol: 'neige' },
        elements: [
          { t: 'chateau', x: 560, y: 350, s: 0.78, mur: '#c9c3d6', toit: '#3d3f6b' },
          { t: 'rosier', x: 300, y: 404, s: 1.1, fx: 'tremble', d: 0.2 },
          { p: 'pere', x: 210, y: 406, s: 1, bras: 'tendu', tient: 'rose' },
          { p: 'bete', x: 420, y: 408, s: 1.15, f: 1, fx: 'arrive-d', bras: 'haut' },
          { t: 'pluie', x: 400, y: 260, s: 1.4, c: '#ffffff' },
        ],
      },
      {
        id: 'le-chateau',
        lieu: T('La grande salle du château', 'The great hall of the castle', 'Đại sảnh lâu đài'),
        titre: T('Le château enchanté', 'The enchanted castle', 'Lâu đài phép thuật'),
        texte: T(
          'Pour sauver son père, Belle vient vivre au château. Chaque soir, la Bête dîne avec elle.',
          'To save her father, Beauty comes to live at the castle. Every evening the Beast dines with her.',
          'Để cứu cha, Người đẹp đến sống ở lâu đài. Tối nào Quái vật cũng dùng bữa cùng nàng.',
        ),
        recit: T(
          'Belle refusa de laisser mourir son père : elle partit pour le château. Les portes s’ouvrirent toutes seules, les chandelles s’allumèrent, et une belle chambre l’attendait, avec ces mots : « Vous êtes ici la reine et la maîtresse. » Chaque soir, la Bête venait dîner avec elle. Elle était laide, mais douce, polie et pleine d’esprit, et Belle cessa peu à peu d’avoir peur. À la fin du repas, la Bête demandait toujours : « Belle, voulez-vous être ma femme ? » Et Belle répondait doucement : « Non, la Bête. »',
          'Beauty refused to let her father die: she set off for the castle. The doors opened by themselves, the candles lit up, and a lovely room was waiting for her, with these words: “Here you are queen and mistress.” Every evening the Beast came to dine with her. He was ugly, but gentle, polite and witty, and little by little Beauty stopped being afraid. At the end of each meal the Beast always asked: “Beauty, will you marry me?” And Beauty would answer softly: “No, Beast.”',
          'Người đẹp không để cha phải chết: nàng lên đường đến lâu đài. Cửa tự mở, nến tự thắp sáng, một căn phòng đẹp đẽ đang chờ nàng với dòng chữ: “Ở đây nàng là nữ chủ nhân.” Tối nào Quái vật cũng đến ăn tối cùng nàng. Chàng xấu xí nhưng hiền lành, lịch sự và thông minh, dần dần Người đẹp không còn sợ nữa. Cuối mỗi bữa ăn, Quái vật lại hỏi: “Người đẹp ơi, nàng có muốn làm vợ ta không?” Và nàng nhẹ nhàng đáp: “Không, Quái vật ạ.”',
        ),
        pistes: T(
          ['Qu’est-ce qui est magique dans le château ?', 'Pourquoi Belle n’a-t-elle plus peur de la Bête ?'],
          ['What is magical about the castle?', 'Why is Beauty no longer afraid of the Beast?'],
          ['Lâu đài có những điều kỳ diệu gì?', 'Vì sao Người đẹp không còn sợ Quái vật?'],
        ),
        action: {
          label: T('Allumer les chandelles', 'Light the candles', 'Thắp nến'),
          aide: T('Elles s’allument toutes seules !', 'They light up by themselves!', 'Nến tự sáng lên đấy!'),
        },
        decor: { ciel: 'nuit', fond: ['salle-bal'], sol: 'marbre' },
        elements: [
          { t: 'chandelier', x: 210, y: 360, s: 1, fx: 'apparait' },
          { t: 'chandelier', x: 590, y: 360, s: 1, fx: 'apparait', d: 0.3 },
          { t: 'table', x: 400, y: 404, s: 1.3 },
          { p: 'belle', x: 300, y: 408, s: 1 },
          { p: 'bete', x: 500, y: 408, s: 1.1, f: 1, bras: 'tendu' },
          { t: 'bulle', x: 520, y: 260, txt: T('Voulez-vous être ma femme ?', 'Will you marry me?', 'Nàng có muốn làm vợ ta?'), fx: 'apparait', d: 1.2 },
          { t: 'etincelles', x: 400, y: 300, s: 1.6, fx: 'apparait', d: 0.4 },
        ],
      },
      {
        id: 'le-miroir',
        lieu: T('La chambre de Belle', 'Beauty’s room', 'Phòng của Người đẹp'),
        titre: T('Le miroir et la bague', 'The mirror and the ring', 'Chiếc gương và chiếc nhẫn'),
        texte: T(
          'Dans un miroir magique, Belle voit son père malade. La Bête la laisse partir huit jours.',
          'In a magic mirror, Beauty sees her father is ill. The Beast lets her go home for eight days.',
          'Trong gương thần, Người đẹp thấy cha ốm nặng. Quái vật cho nàng về nhà tám ngày.',
        ),
        recit: T(
          'Un jour, dans un miroir magique, Belle vit son père malade de chagrin. « Laissez-moi aller le voir, je vous promets de revenir dans huit jours. » La Bête soupira : « Je ne veux pas vous faire de peine. Prenez cette bague : posez-la sur la table avant de dormir, et vous serez chez vous. Mais si vous ne revenez pas, votre pauvre Bête mourra de tristesse. » Belle partit, son père guérit de joie, mais ses sœurs jalouses firent tout pour la retenir plus longtemps…',
          'One day, in a magic mirror, Beauty saw that her father was sick with grief. “Let me go and see him; I promise to come back in eight days.” The Beast sighed: “I do not want to make you sad. Take this ring: place it on the table before you sleep, and you will be home. But if you do not come back, your poor Beast will die of sorrow.” Beauty left, her father was cured by joy, but her jealous sisters did everything to keep her longer…',
          'Một hôm, trong gương thần, Người đẹp thấy cha ốm vì thương nhớ con. “Hãy cho tôi về thăm cha, tôi hứa tám ngày nữa sẽ quay lại.” Quái vật thở dài: “Ta không muốn nàng buồn. Hãy cầm chiếc nhẫn này: đặt nó lên bàn trước khi ngủ, nàng sẽ về đến nhà. Nhưng nếu nàng không trở lại, Quái vật tội nghiệp sẽ chết vì buồn.” Người đẹp về nhà, cha nàng vui mừng khỏi bệnh, nhưng hai người chị ghen tị tìm mọi cách giữ nàng ở lại lâu hơn…',
        ),
        pistes: T(
          ['Que voit Belle dans le miroir ?', 'Que promet-elle à la Bête ?'],
          ['What does Beauty see in the mirror?', 'What does she promise the Beast?'],
          ['Người đẹp thấy gì trong gương?', 'Nàng hứa gì với Quái vật?'],
        ),
        action: {
          label: T('Regarder dans le miroir', 'Look in the mirror', 'Soi gương thần'),
          aide: T('Touche le miroir magique.', 'Touch the magic mirror.', 'Chạm vào chiếc gương thần.'),
        },
        decor: { ciel: 'nuit', fond: ['interieur'], sol: 'marbre' },
        elements: [
          { t: 'fenetre', x: 620, y: 300, s: 0.85, lune: true },
          { t: 'miroir', x: 260, y: 404, s: 1.1, fx: 'brille' },
          { t: 'bulle', x: 270, y: 250, txt: T('Papa est malade…', 'Father is ill…', 'Cha ốm rồi…'), fx: 'apparait', d: 0.8 },
          { p: 'belle', x: 380, y: 408, s: 1, bouche: 'triste' },
          { p: 'bete', x: 500, y: 408, s: 1.1, f: 1, bras: 'tendu' },
          { t: 'couronne', x: 470, y: 340, s: 0.5, fx: 'apparait', d: 1.4 },
        ],
      },
      {
        id: 'le-jardin',
        lieu: T('Le jardin, près du canal', 'The garden, by the canal', 'Khu vườn bên dòng kênh'),
        titre: T('La Bête se meurt', 'The Beast is dying', 'Quái vật héo hon'),
        texte: T(
          'Belle rêve que la Bête se meurt dans le jardin. Elle revient en courant et pleure sur lui.',
          'Beauty dreams that the Beast is dying in the garden. She hurries back and weeps over him.',
          'Người đẹp mơ thấy Quái vật sắp chết trong vườn. Nàng vội quay về và khóc bên chàng.',
        ),
        recit: T(
          'La dixième nuit, Belle rêva qu’elle voyait la Bête couchée dans l’herbe du jardin, presque morte. Elle se réveilla en larmes, posa la bague sur la table et se retrouva au château. Elle courut partout et trouva enfin la Bête étendue près du canal, sans connaissance. Belle lui jeta de l’eau fraîche sur le visage. « Vous avez oublié votre promesse, murmura la Bête, j’ai voulu mourir de chagrin. » « Non, ma chère Bête, vous ne mourrez pas ! Vivez pour devenir mon époux ! »',
          'On the tenth night, Beauty dreamed that she saw the Beast lying in the grass of the garden, almost dead. She woke up in tears, put the ring on the table and found herself back at the castle. She ran everywhere and at last found the Beast lying by the canal, unconscious. Beauty splashed cool water on his face. “You forgot your promise,” the Beast whispered, “and I wished to die of grief.” “No, dear Beast, you shall not die! Live, and be my husband!”',
          'Đêm thứ mười, Người đẹp mơ thấy Quái vật nằm thoi thóp trên bãi cỏ trong vườn. Nàng tỉnh dậy trong nước mắt, đặt chiếc nhẫn lên bàn và thấy mình đã ở lâu đài. Nàng chạy khắp nơi, cuối cùng thấy Quái vật nằm bất tỉnh bên dòng kênh. Nàng vốc nước mát vẩy lên mặt chàng. “Nàng đã quên lời hứa”, Quái vật thì thầm, “ta đã muốn chết vì buồn.” “Không, Quái vật thân yêu, chàng không được chết! Hãy sống và làm chồng em!”',
        ),
        pistes: T(
          ['Comment Belle sait-elle que la Bête va mal ?', 'Qu’est-ce que Belle découvre sur ses sentiments ?'],
          ['How does Beauty know the Beast is unwell?', 'What does Beauty discover about her feelings?'],
          ['Vì sao Người đẹp biết Quái vật gặp chuyện?', 'Người đẹp nhận ra tình cảm của mình thế nào?'],
        ),
        action: {
          label: T('Dire « Je vous aime »', 'Say “I love you”', 'Nói “Em yêu chàng”'),
          aide: T('Touche la Bête…', 'Touch the Beast…', 'Chạm vào Quái vật…'),
        },
        decor: { ciel: 'soir', fond: ['collines'], sol: 'riviere' },
        elements: [
          { t: 'rosier', x: 150, y: 396, s: 0.9 },
          { t: 'rosier', x: 650, y: 392, s: 0.8, fleur: '#ff8fb1' },
          { p: 'bete', x: 420, y: 404, s: 1.1, yeuxFermes: true, fx: 'releve' },
          { p: 'belle', x: 320, y: 404, s: 1, bras: 'tendu', bouche: 'triste' },
          { t: 'coeur', x: 380, y: 300, s: 1, fx: 'apparait', d: 1 },
        ],
      },
      {
        id: 'le-prince',
        lieu: T('Le château illuminé', 'The castle, lit up', 'Lâu đài rực sáng'),
        titre: T('Le sortilège est rompu', 'The spell is broken', 'Lời nguyền tan biến'),
        texte: T(
          'Le château s’illumine, la musique éclate… et la Bête devient un prince.',
          'The castle lights up, music bursts out… and the Beast becomes a prince.',
          'Lâu đài bừng sáng, tiếng nhạc vang lên… và Quái vật biến thành chàng hoàng tử.',
        ),
        recit: T(
          'À peine Belle avait-elle prononcé ces mots que le château brilla de mille lumières. Des feux d’artifice éclatèrent dans le ciel et la musique se mit à jouer. Belle se retourna vers la Bête : à sa place se tenait un prince. « Une méchante fée m’avait condamné à garder cette apparence jusqu’à ce qu’une jeune fille accepte de m’épouser, sans voir autre chose que mon cœur. » Belle et le prince se marièrent, et ils vécurent longtemps dans un bonheur parfait, fondé sur la bonté.',
          'No sooner had Beauty spoken these words than the castle shone with a thousand lights. Fireworks burst in the sky and music began to play. Beauty turned towards the Beast: in his place stood a prince. “A wicked fairy had condemned me to keep that shape until a young woman agreed to marry me, seeing nothing but my heart.” Beauty and the prince were married, and they lived for a long time in perfect happiness, built on kindness.',
          'Người đẹp vừa dứt lời, lâu đài bỗng rực sáng muôn ngàn ánh đèn. Pháo hoa nổ tung trên trời, tiếng nhạc réo rắt vang lên. Nàng quay lại nhìn Quái vật: đứng đó là một chàng hoàng tử. “Một bà tiên độc ác đã bắt ta mang hình dạng ấy cho đến khi có một cô gái bằng lòng lấy ta mà chỉ nhìn vào tấm lòng ta.” Người đẹp và hoàng tử nên duyên vợ chồng, sống hạnh phúc lâu dài, dựa trên lòng nhân hậu.',
        ),
        pistes: T(
          ['Pourquoi le prince avait-il l’apparence d’une Bête ?', 'Qu’est-ce qui a rompu le sortilège ?'],
          ['Why did the prince look like a Beast?', 'What broke the spell?'],
          ['Vì sao hoàng tử mang hình dạng quái vật?', 'Điều gì đã phá tan lời nguyền?'],
        ),
        action: {
          label: T('Rompre le sortilège', 'Break the spell', 'Phá lời nguyền'),
          aide: T('Regarde bien la Bête !', 'Watch the Beast closely!', 'Nhìn kỹ Quái vật nhé!'),
        },
        decor: { ciel: 'nuit', fond: ['collines'], sol: 'jardin' },
        elements: [
          { t: 'chateau', x: 400, y: 350, s: 0.9, lumiere: true, fx: 'brille' },
          { p: 'belle', x: 320, y: 408, s: 1 },
          { p: 'bete', x: 450, y: 408, s: 1.1, f: 1, fx: 'disparait', d: 0.6 },
          { p: 'prince', x: 450, y: 408, s: 1.05, f: 1, bras: 'tendu', fx: 'apparait', d: 0.9 },
          { t: 'etincelles', x: 450, y: 340, s: 1.8, fx: 'apparait', d: 0.5 },
          { t: 'etincelles', x: 200, y: 230, s: 2, fx: 'apparait', d: 1.2, c: '#ff9ad5' },
          { t: 'etincelles', x: 620, y: 220, s: 2, fx: 'apparait', d: 1.5, c: '#9ae6ff' },
          { t: 'rosier', x: 160, y: 404, s: 0.8, z: 'avant' },
          { t: 'rosier', x: 640, y: 404, s: 0.8, z: 'avant', fleur: '#ff8fb1' },
        ],
      },
    ],
  });
})();
