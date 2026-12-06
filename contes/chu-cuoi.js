// Chú Cuội cung trăng — Cuội sur la lune — Cuội on the Moon (légende vietnamienne de la fête de la mi-automne)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'chu-cuoi',
    groupe: 'viet',
    emoji: '🌕',
    couleur: '#3b3f78',
    titre: T('Cuội sur la lune', 'Cuội on the Moon', 'Chú Cuội cung trăng'),
    resume: T(
      'Un bûcheron découvre un banian aux feuilles magiques. Mais un jour, l’arbre s’envole… et Cuội avec lui, jusqu’à la lune !',
      'A woodcutter finds a banyan tree with magic leaves. But one day the tree flies away… and Cuội with it, all the way to the moon!',
      'Chàng tiều phu tìm được cây đa có lá thuốc thần. Rồi một ngày cây bay lên trời… kéo theo Cuội lên tận cung trăng!',
    ),
    source: T('D’après la légende vietnamienne « Sự tích chú Cuội cung trăng ».', 'Adapted from the Vietnamese legend of Cuội on the Moon.', 'Phỏng theo truyện cổ tích Sự tích chú Cuội cung trăng.'),
    morale: T(
      'Les dons précieux demandent du soin et de l’attention. Et à la fête de la mi-automne, les enfants allument leurs lanternes pour que Cuội ne se sente pas seul.',
      'Precious gifts need care and attention. And at the Mid-Autumn Festival, children light their lanterns so Cuội won’t feel lonely.',
      'Của quý cần được nâng niu, gìn giữ. Đêm Trung thu, các em rước đèn để chú Cuội trên cung trăng bớt cô đơn.',
    ),
    persos: {
      cuoi: { t: 'perso', habit: '#6b8a3a', bas: '#4a3426', coiffure: 'court', cheveux: '#1d1a14', chapeau: 'khan', khan: '#8a5a33', tient: 'baton' },
      vo: { t: 'perso', robe: true, habit: '#8a5a3a', robe2: '#c9a26a', coiffure: 'chignon', cheveux: '#1d1a14' },
      ho: { t: 'tigre' },
      dan: { t: 'perso', habit: '#9b7a52', bas: '#5b4630', coiffure: 'court', chapeau: 'nonla' },
      be: { t: 'perso', habit: '#e8452c', bas: '#8a2a1f', coiffure: 'touffe', cheveux: '#1d1a14' },
      be2: { t: 'perso', robe: true, habit: '#f2c230', robe2: '#e8726a', coiffure: 'chignon', cheveux: '#1d1a14' },
    },
    scenes: [
      {
        id: 'cay-da-than',
        lieu: T('La forêt profonde', 'The deep forest', 'Rừng sâu'),
        titre: T('Le banian magique', 'The magic banyan tree', 'Cây đa thần'),
        texte: T(
          'Cuội voit une tigresse soigner son petit avec les feuilles d’un banian. Le petit se relève !',
          'Cuội sees a tigress heal her cub with banyan leaves. The cub gets up again!',
          'Cuội thấy hổ mẹ nhai lá đa đắp cho hổ con. Hổ con sống lại!',
        ),
        recit: T(
          'Il était une fois un bûcheron nommé Cuội, qui allait chaque jour couper du bois dans la forêt. Un jour, caché derrière un rocher, il vit une tigresse s’approcher de son petit, qui ne bougeait plus. Elle courut jusqu’à un grand banian, mâcha quelques feuilles et les posa sur son petit. Quelques instants plus tard, le tigreau ouvrit les yeux et se releva ! Quand les tigres furent partis, Cuội creusa doucement autour du banian et l’emporta chez lui.',
          'Once upon a time, there was a woodcutter named Cuội who went into the forest every day to cut wood. One day, hiding behind a rock, he saw a tigress come up to her cub, which was no longer moving. She ran to a big banyan tree, chewed a few leaves and laid them on her cub. A few moments later, the cub opened its eyes and got up! When the tigers had gone, Cuội carefully dug around the banyan tree and carried it home.',
          'Ngày xưa, có một chàng tiều phu tên là Cuội, ngày ngày vào rừng đốn củi. Một hôm, nấp sau tảng đá, Cuội thấy hổ mẹ chạy đến bên hổ con đang nằm bất động. Hổ mẹ chạy đến gốc một cây đa, nhai mấy lá rồi đắp lên mình hổ con. Một lát sau, hổ con mở mắt và đứng dậy! Đợi hổ đi khỏi, Cuội đào gốc cây đa, vác về nhà trồng.',
        ),
        pistes: T(
          ['Que fait la tigresse avec les feuilles ?', 'Pourquoi Cuội emporte-t-il l’arbre ?'],
          ['What does the tigress do with the leaves?', 'Why does Cuội take the tree home?'],
          ['Hổ mẹ làm gì với lá đa?', 'Vì sao Cuội mang cây đa về nhà?'],
        ),
        action: {
          label: T('Poser les feuilles', 'Lay the leaves', 'Đắp lá đa'),
          aide: T('Le tigreau se relève !', 'The cub gets up!', 'Hổ con đứng dậy rồi!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'foret'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'da', x: 560, y: 398, s: 0.95 },
          { p: 'ho', x: 430, y: 404, s: 0.85 },
          { p: 'ho', x: 340, y: 410, s: 0.5, fx: 'releve', d: 0.4, id: 'hoCon' },
          { t: 'etincelles', x: 340, y: 370, s: 1, fx: 'apparait', d: 0.2, c: '#9effa1' },
          { t: 'rocher', x: 180, y: 410, s: 1.1 },
          { p: 'cuoi', x: 140, y: 404, s: 0.8, bouche: 'o' },
        ],
      },
      {
        id: 'chua-benh',
        lieu: T('Le village de Cuội', 'Cuội’s village', 'Làng của Cuội'),
        titre: T('Cuội le guérisseur', 'Cuội the healer', 'Cuội chữa bệnh'),
        texte: T(
          'Grâce aux feuilles magiques, Cuội soigne tous les malades du village.',
          'Thanks to the magic leaves, Cuội heals everyone who is sick in the village.',
          'Nhờ lá đa thần, Cuội chữa khỏi bệnh cho dân làng.',
        ),
        recit: T(
          'Cuội planta le banian près de sa maison et l’arrosa chaque jour avec de l’eau claire. Bientôt, la nouvelle se répandit : les feuilles de l’arbre de Cuội guérissaient toutes les maladies ! Les gens venaient de partout. Cuội les soignait tous, sans jamais rien demander en échange. Un jour, il guérit même la fille d’un riche seigneur, qui l’aima et devint sa femme.',
          'Cuội planted the banyan tree near his house and watered it every day with clean water. Soon the news spread: the leaves of Cuội’s tree could heal any illness! People came from everywhere. Cuội cared for them all, never asking for anything in return. One day he even healed the daughter of a rich lord, who fell in love with him and became his wife.',
          'Cuội trồng cây đa bên cạnh nhà, ngày ngày tưới nước trong. Tin đồn lan đi khắp nơi: lá cây đa của Cuội chữa được bách bệnh! Người ốm từ khắp nơi tìm đến. Cuội chữa cho tất cả mà chẳng lấy gì. Một hôm, Cuội còn chữa khỏi bệnh cho con gái một phú ông, nàng đem lòng thương mến và trở thành vợ Cuội.',
        ),
        pistes: T(
          ['Avec quelle eau Cuội arrose-t-il l’arbre ?', 'Que demande Cuội aux malades ?'],
          ['What water does Cuội use for the tree?', 'What does Cuội ask of the sick people?'],
          ['Cuội tưới cây bằng nước gì?', 'Cuội có đòi người bệnh trả công không?'],
        ),
        action: {
          label: T('Soigner les malades', 'Heal the sick', 'Chữa bệnh'),
          aide: T('Tout le monde va mieux !', 'Everyone feels better!', 'Ai cũng khỏe lại!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 180, y: 352, s: 0.7 },
          { t: 'arbre', k: 'da', x: 330, y: 398, s: 0.75 },
          { p: 'cuoi', x: 440, y: 404, s: 0.82, tient: null, bras: 'tendu' },
          { p: 'dan', x: 540, y: 406, s: 0.78, fx: 'releve', d: 0.4 },
          { p: 'vo', x: 620, y: 408, s: 0.76, fx: 'saute', d: 0.8 },
          { t: 'etincelles', x: 530, y: 350, s: 1.3, fx: 'apparait', c: '#9effa1' },
          { t: 'fleurs', x: 260, y: 414, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'nuoc-ban',
        lieu: T('Devant la maison', 'In front of the house', 'Trước sân nhà'),
        titre: T('L’eau sale', 'The dirty water', 'Tưới nước bẩn'),
        texte: T(
          '« N’arrose jamais l’arbre avec de l’eau sale ! » avait dit Cuội. Mais sa femme oublie…',
          '“Never water the tree with dirty water!” Cuội had said. But his wife forgets…',
          'Cuội dặn vợ: “Đừng bao giờ tưới cây bằng nước bẩn!” Nhưng vợ Cuội quên mất…',
        ),
        recit: T(
          'Cuội répétait souvent à sa femme : « Prends soin de l’arbre et n’arrose jamais ses racines avec de l’eau sale, sinon il s’envolera au ciel ! » Mais sa femme était étourdie, et elle oubliait souvent. Un jour, pendant que Cuội était dans la forêt, elle jeta au pied du banian l’eau sale de la vaisselle. Aussitôt, la terre se mit à trembler, les racines sortirent du sol, et l’arbre commença à s’élever doucement.',
          'Cuội often told his wife: “Take care of the tree and never pour dirty water on its roots, or it will fly up to the sky!” But his wife was scatterbrained and often forgot. One day, while Cuội was in the forest, she threw the dirty dishwater at the foot of the banyan tree. At once the ground began to shake, the roots came out of the earth, and the tree slowly started to rise.',
          'Cuội thường dặn vợ: “Phải chăm sóc cây cẩn thận, đừng bao giờ tưới nước bẩn vào gốc, kẻo cây bay lên trời!” Nhưng vợ Cuội tính hay quên. Một hôm, Cuội vào rừng, vợ lại đổ nước bẩn vào gốc đa. Lập tức, mặt đất rung chuyển, rễ cây bật lên khỏi mặt đất, cây đa từ từ bay lên.',
        ),
        pistes: T(
          ['Quelle consigne Cuội donne-t-il ?', 'Que se passe-t-il quand on oublie ?'],
          ['What instruction does Cuội give?', 'What happens when it is forgotten?'],
          ['Cuội dặn vợ điều gì?', 'Chuyện gì xảy ra khi vợ Cuội quên lời dặn?'],
        ),
        action: {
          label: T('Jeter l’eau sale', 'Throw the dirty water', 'Đổ nước bẩn'),
          aide: T('L’arbre tremble…', 'The tree trembles…', 'Cây đa rung lên…'),
        },
        decor: { ciel: 'soir', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 170, y: 352, s: 0.7 },
          { t: 'arbre', k: 'da', x: 470, y: 398, s: 0.85, fx: 'tremble', id: 'cay' },
          { t: 'tache', x: 470, y: 412, s: 1.2, c: '#7a6a4a', fx: 'apparait' },
          { p: 'vo', x: 330, y: 406, s: 0.8, bras: 'tendu', bouche: 'o' },
          { t: 'panier', x: 360, y: 384, s: 0.7 },
          { t: 'fleurs', x: 640, y: 414, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'bay-len',
        lieu: T('Dans le ciel', 'In the sky', 'Bay lên trời'),
        titre: T('L’arbre s’envole', 'The tree flies away', 'Cây đa bay lên'),
        texte: T(
          'Cuội attrape les racines avec sa hache… et s’envole avec l’arbre, toujours plus haut !',
          'Cuội grabs the roots with his axe… and flies away with the tree, higher and higher!',
          'Cuội móc rìu vào rễ đa… và bị cây kéo bay lên, cao mãi, cao mãi!',
        ),
        recit: T(
          'Cuội rentrait de la forêt quand il vit son arbre monter dans le ciel. Il courut, sauta et accrocha sa hache aux racines pour le retenir. Mais l’arbre était trop fort ! Il continua de monter, emportant Cuội avec lui, au-dessus des rizières, au-dessus des montagnes, au-dessus des nuages… La femme de Cuội et les villageois le regardaient s’éloigner, impuissants, jusqu’à ce qu’il ne soit plus qu’un petit point dans la nuit.',
          'Cuội was coming back from the forest when he saw his tree rising into the sky. He ran, jumped and hooked his axe onto the roots to hold it back. But the tree was too strong! It kept rising, carrying Cuội with it, above the rice fields, above the mountains, above the clouds… Cuội’s wife and the villagers watched him drift away, helpless, until he was just a tiny dot in the night.',
          'Cuội đi rừng về, thấy cây đa đang bay lên trời. Cuội vội chạy tới, nhảy lên, móc rìu vào rễ cây để níu lại. Nhưng cây đa khỏe quá! Cây cứ bay lên mãi, kéo theo cả Cuội, qua ruộng lúa, qua núi cao, qua những đám mây… Vợ Cuội và dân làng đứng nhìn theo mà chẳng làm gì được, cho đến khi Cuội chỉ còn là một chấm nhỏ trong đêm.',
        ),
        pistes: T(
          ['Comment Cuội essaie-t-il de retenir l’arbre ?', 'Que ressentent les villageois ?'],
          ['How does Cuội try to hold the tree back?', 'How do the villagers feel?'],
          ['Cuội níu cây đa lại bằng cách nào?', 'Dân làng cảm thấy thế nào?'],
        ),
        action: {
          label: T('L’arbre s’envole !', 'The tree flies off!', 'Cây đa bay lên!'),
          aide: T('Tiens bon, Cuội !', 'Hold on, Cuội!', 'Cố lên chú Cuội!'),
        },
        decor: { ciel: 'nuit', fond: ['montagnes', 'nuages'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'da', x: 420, y: 330, s: 0.7, fx: 'monte', id: 'cay' },
          { p: 'cuoi', x: 420, y: 380, s: 0.6, bras: 'haut', fx: 'monte', bouche: 'o' },
          { t: 'nuage', x: 200, y: 260, s: 1.2, o: 0.7 },
          { t: 'nuage', x: 620, y: 280, s: 1.1, o: 0.7 },
          { p: 'vo', x: 200, y: 406, s: 0.72, bras: 'haut', bouche: 'triste' },
          { p: 'dan', x: 620, y: 408, s: 0.72, bras: 'haut' },
        ],
      },
      {
        id: 'trung-thu',
        lieu: T('La fête de la mi-automne', 'The Mid-Autumn Festival', 'Đêm Trung thu'),
        titre: T('Les lanternes de la mi-automne', 'The Mid-Autumn lanterns', 'Rước đèn Trung thu'),
        texte: T(
          'Cuội vit sur la lune, sous son banian. À la mi-automne, les enfants allument des lanternes pour lui.',
          'Cuội lives on the moon, under his banyan tree. At Mid-Autumn, children light lanterns for him.',
          'Cuội ở trên cung trăng, ngồi dưới gốc cây đa. Đêm Trung thu, các em rước đèn để chú vui.',
        ),
        recit: T(
          'L’arbre s’arrêta enfin… sur la lune ! Cuội s’y installa, assis au pied de son banian. Depuis, quand la lune est pleine, on peut voir l’ombre d’un arbre et d’un homme assis. Cuội regarde la Terre et pense à son village. Alors, chaque année, à la fête de la mi-automne, les enfants vietnamiens sortent avec des lanternes en forme d’étoile, de carpe ou de lapin, pour que la lumière monte jusqu’à lui et qu’il ne se sente jamais seul.',
          'At last the tree stopped… on the moon! Cuội settled there, sitting at the foot of his banyan tree. Since then, when the moon is full, you can see the shadow of a tree and a man sitting. Cuội looks down at the Earth and thinks of his village. So every year, at the Mid-Autumn Festival, Vietnamese children go out with lanterns shaped like stars, carp or rabbits, so the light can rise up to him and he never feels alone.',
          'Cuối cùng, cây đa dừng lại… trên cung trăng! Cuội ở lại đó, ngồi dưới gốc cây đa. Từ đó, mỗi khi trăng tròn, người ta thấy bóng cây đa và chú Cuội ngồi trên mặt trăng. Chú nhìn xuống trần gian, nhớ về làng quê. Vì thế, mỗi năm vào đêm rằm tháng Tám, trẻ em Việt Nam lại rước đèn ông sao, đèn cá chép, đèn thỏ, để ánh sáng bay lên tới cung trăng, cho chú Cuội không bao giờ thấy cô đơn.',
        ),
        pistes: T(
          ['Que voit-on sur la pleine lune ?', 'Pourquoi les enfants allument-ils des lanternes ?'],
          ['What can you see on the full moon?', 'Why do children light lanterns?'],
          ['Trăng rằm có hình gì?', 'Vì sao các em rước đèn Trung thu?'],
        ),
        action: {
          label: T('Allumer les lanternes', 'Light the lanterns', 'Thắp đèn'),
          aide: T('La lumière monte jusqu’à la lune.', 'The light rises up to the moon.', 'Ánh đèn bay lên cung trăng.'),
        },
        decor: { ciel: 'nuit', fond: ['montagnes'], sol: 'herbe' },
        elements: [
          { t: 'lune', x: 560, y: 230, s: 1, r: 76 },
          { t: 'arbre', k: 'da', x: 580, y: 260, s: 0.4, c: '#c9b878' },
          { p: 'cuoi', x: 530, y: 262, s: 0.36, tient: null },
          { p: 'be', x: 220, y: 406, s: 0.62, bras: 'haut', fx: 'saute' },
          { t: 'lanterne', x: 240, y: 332, s: 1, fx: 'brille', id: 'den' },
          { p: 'be2', x: 330, y: 408, s: 0.6, bras: 'haut', fx: 'saute', d: 0.2 },
          { t: 'lanterne', x: 350, y: 336, s: 1, c: '#f2c230', fx: 'brille', d: 0.2 },
          { p: 'be', x: 430, y: 410, s: 0.6, bras: 'haut', fx: 'saute', d: 0.4, habit: '#4fb3e8' },
          { t: 'lanterne', x: 450, y: 338, s: 1, c: '#ff8fb1', fx: 'brille', d: 0.4 },
          { t: 'etincelles', x: 480, y: 260, s: 1.6, fx: 'apparait', d: 0.6 },
        ],
      },
    ],
  });
})();
