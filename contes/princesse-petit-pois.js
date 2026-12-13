// La Princesse au petit pois — The Princess and the Pea — Nàng công chúa và hạt đậu (d'après Hans Christian Andersen)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'princesse-petit-pois',
    groupe: 'monde',
    emoji: '🟢',
    couleur: '#6a8fc9',
    titre: T('La Princesse au petit pois', 'The Princess and the Pea', 'Nàng công chúa và hạt đậu'),
    resume: T(
      'Un soir d’orage, une jeune fille trempée affirme qu’elle est princesse. La reine a une drôle d’idée pour le vérifier…',
      'One stormy night, a soaking wet girl says she is a princess. The queen has a funny idea to check…',
      'Một đêm giông bão, cô gái ướt sũng nói mình là công chúa. Hoàng hậu nghĩ ra một cách kì lạ để thử…',
    ),
    source: T('D’après Hans Christian Andersen.', 'Adapted from Hans Christian Andersen.', 'Phỏng theo Hans Christian Andersen.'),
    morale: T(
      'On ne reconnaît pas les gens à leurs beaux habits. Et il ne faut pas renoncer à trouver quelqu’un qui nous ressemble vraiment.',
      'You can’t tell who people are by their fine clothes. And it’s worth waiting to find someone who truly suits you.',
      'Không thể đánh giá con người qua quần áo đẹp. Và hãy kiên nhẫn tìm người thật sự hợp với mình.',
    ),
    persos: {
      prince: { t: 'perso', habit: '#2f6f8a', bas: '#1f3a4a', coiffure: 'court', cheveux: '#5a3a22', cape: '#c0392b' },
      reine: { t: 'perso', robe: true, habit: '#8e3b5a', robe2: '#f6d58a', coiffure: 'chignon', cheveux: '#e6e6e6', chapeau: 'couronne' },
      roi: { t: 'perso', habit: '#5b3fa0', bas: '#2c2450', coiffure: 'court', cheveux: '#e6e6e6', barbe: '#e6e6e6', chapeau: 'couronne', tient: 'canne' },
      princesse: { t: 'perso', robe: true, habit: '#7fa8d6', robe2: '#d6e8f6', coiffure: 'long', cheveux: '#c98a3a' },
    },
    scenes: [
      {
        id: 'le-voyage',
        lieu: T('Les routes du monde', 'The roads of the world', 'Khắp mọi nẻo đường'),
        titre: T('Une vraie princesse', 'A real princess', 'Một nàng công chúa thật'),
        texte: T(
          'Le prince fait le tour du monde pour trouver une vraie princesse. Il n’en trouve aucune.',
          'The prince travels around the world to find a real princess. He doesn’t find a single one.',
          'Hoàng tử đi khắp thế gian tìm một nàng công chúa thật. Chàng chẳng tìm được ai.',
        ),
        recit: T(
          'Il était une fois un prince qui voulait épouser une princesse, mais une vraie princesse. Il fit le tour du monde pour en trouver une. Des princesses, il en rencontra beaucoup ! Mais il y avait toujours quelque chose qui n’allait pas : l’une était trop fière, l’autre ne riait jamais, une troisième ne parlait que de ses bijoux. Le prince rentra chez lui, tout triste, car il aurait tant voulu trouver une vraie princesse.',
          'Once upon a time there was a prince who wanted to marry a princess, but a real princess. He travelled around the whole world to find one. He met plenty of princesses! But there was always something wrong: one was too proud, another never laughed, a third only talked about her jewels. The prince came home very sad, for he wished so much to find a real princess.',
          'Ngày xưa, có một hoàng tử muốn cưới một nàng công chúa, nhưng phải là công chúa thật. Chàng đi khắp thế gian để tìm. Công chúa thì chàng gặp nhiều lắm! Nhưng lúc nào cũng có điều không ổn: người thì kiêu kì, người thì chẳng bao giờ cười, người khác lại chỉ nói về châu báu. Hoàng tử buồn bã trở về, vì chàng rất mong tìm được một nàng công chúa thật.',
        ),
        pistes: T(
          ['Que cherche le prince ?', 'Pour toi, qu’est-ce qu’une « vraie » princesse ?'],
          ['What is the prince looking for?', 'What do you think a “real” princess is?'],
          ['Hoàng tử đi tìm điều gì?', 'Theo em, công chúa “thật” là người thế nào?'],
        ),
        action: {
          label: T('Partir en voyage', 'Set off on a journey', 'Lên đường'),
          aide: T('Au galop autour du monde !', 'Galloping around the world!', 'Phi ngựa khắp thế gian!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'collines'], sol: 'herbe' },
        elements: [
          { t: 'chateau', x: 160, y: 344, s: 0.7 },
          { t: 'cheval', x: 420, y: 404, s: 0.85, c: '#f2efe8', criniere: '#c9a26a', selle: '#c0392b', fx: 'marche-d', id: 'cheval' },
          { p: 'prince', x: 420, y: 330, s: 0.62, fx: 'marche-d' },
          { t: 'arbre', x: 640, y: 384, s: 0.8 },
          { t: 'fleurs', x: 280, y: 416, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'l-orage',
        lieu: T('À la porte du château', 'At the castle gate', 'Trước cổng lâu đài'),
        titre: T('Un soir d’orage', 'A stormy night', 'Đêm giông bão'),
        texte: T(
          'Toc, toc ! Une jeune fille trempée frappe à la porte. « Je suis une princesse », dit-elle.',
          'Knock, knock! A soaking wet girl knocks at the gate. “I am a princess,” she says.',
          'Cốc, cốc! Một cô gái ướt sũng gõ cửa. “Tôi là công chúa”, cô nói.',
        ),
        recit: T(
          'Un soir, un terrible orage éclata. Le tonnerre grondait, les éclairs zébraient le ciel et la pluie tombait à verse. Soudain, on frappa à la porte du château. Le vieux roi alla ouvrir. Devant lui se tenait une jeune fille ! L’eau coulait de ses cheveux et de sa robe, et ses souliers étaient pleins de boue. « Je suis une princesse, dit-elle. Je me suis perdue dans la tempête. » « Une princesse, vraiment ? » pensa la reine. « C’est ce que nous allons voir… »',
          'One evening, a terrible storm broke out. Thunder rumbled, lightning streaked the sky and rain poured down. Suddenly, someone knocked at the castle gate. The old king went to open it. In front of him stood a young girl! Water was running from her hair and her dress, and her shoes were full of mud. “I am a princess,” she said. “I got lost in the storm.” “A princess, really?” thought the queen. “We shall see about that…”',
          'Một buổi tối, giông bão nổi lên dữ dội. Sấm rền vang, chớp lóe sáng, mưa như trút nước. Bỗng có tiếng gõ cổng lâu đài. Ông vua già ra mở cửa. Đứng trước mặt ông là một cô gái! Nước chảy ròng ròng từ tóc xuống váy, đôi giày lấm đầy bùn. Cô nói: “Tôi là công chúa. Tôi bị lạc trong cơn bão.” Hoàng hậu nghĩ thầm: “Công chúa thật ư? Để xem nào…”',
        ),
        pistes: T(
          ['Comment est la jeune fille quand elle arrive ?', 'Pourquoi la reine doute-t-elle ?'],
          ['What does the girl look like when she arrives?', 'Why does the queen have doubts?'],
          ['Cô gái trông thế nào khi đến lâu đài?', 'Vì sao hoàng hậu nghi ngờ?'],
        ),
        action: {
          label: T('Déclencher l’orage', 'Start the storm', 'Bão nổi lên'),
          aide: T('Boum ! Toc, toc !', 'Boom! Knock, knock!', 'Ầm! Cốc, cốc!'),
        },
        decor: { ciel: 'orage', fond: ['collines'], sol: 'pierre' },
        elements: [
          { t: 'chateau', x: 330, y: 344, s: 0.95 },
          { t: 'pluie', x: 400, y: 280, s: 1.3, fx: 'apparait' },
          { t: 'eclair', x: 620, y: 300, s: 0.6, fx: 'apparait', d: 0.3 },
          { p: 'princesse', x: 480, y: 406, s: 0.8, bouche: 'o' },
          { p: 'roi', x: 330, y: 404, s: 0.8, fx: 'apparait', d: 1 },
          { p: 'reine', x: 250, y: 406, s: 0.78, fx: 'apparait', d: 1.2 },
        ],
      },
      {
        id: 'les-matelas',
        lieu: T('La chambre d’amis', 'The guest room', 'Phòng khách'),
        titre: T('Vingt matelas', 'Twenty mattresses', 'Hai mươi tấm nệm'),
        texte: T(
          'La reine cache un petit pois sous vingt matelas et vingt édredons.',
          'The queen hides a little pea under twenty mattresses and twenty eiderdowns.',
          'Hoàng hậu giấu một hạt đậu dưới hai mươi tấm nệm và hai mươi tấm chăn lông.',
        ),
        recit: T(
          'La reine ne dit rien, mais elle monta dans la chambre d’amis. Elle enleva toute la literie et posa un minuscule petit pois tout au fond du lit. Puis elle empila par-dessus vingt matelas, et encore vingt édredons moelleux. Le lit était si haut qu’il fallut une échelle pour y grimper ! « Bonne nuit, ma chère », dit la reine avec un petit sourire. La jeune fille grimpa tout en haut et se coucha.',
          'The queen said nothing, but she went up to the guest room. She took off all the bedding and placed one tiny pea at the very bottom of the bed. Then she piled twenty mattresses on top of it, and twenty soft eiderdowns on top of those. The bed was so high that a ladder was needed to climb up! “Good night, my dear,” said the queen with a little smile. The girl climbed all the way to the top and lay down.',
          'Hoàng hậu chẳng nói gì, chỉ lên phòng dành cho khách. Bà dỡ hết chăn nệm, đặt một hạt đậu nhỏ xíu xuống đáy giường. Rồi bà chồng lên trên hai mươi tấm nệm, thêm hai mươi tấm chăn lông mềm mại. Chiếc giường cao đến nỗi phải bắc thang mới leo lên được! Hoàng hậu mỉm cười: “Chúc con ngủ ngon.” Cô gái trèo lên tận trên cùng và nằm xuống.',
        ),
        pistes: T(
          ['Où la reine cache-t-elle le pois ?', 'Combien de matelas y a-t-il ?'],
          ['Where does the queen hide the pea?', 'How many mattresses are there?'],
          ['Hoàng hậu giấu hạt đậu ở đâu?', 'Có bao nhiêu tấm nệm?'],
        ),
        action: {
          label: T('Empiler les matelas', 'Pile up the mattresses', 'Chồng nệm lên'),
          aide: T('Toujours plus haut !', 'Higher and higher!', 'Cao mãi, cao mãi!'),
        },
        decor: { ciel: 'nuit', fond: [{ t: 'interieur', c: '#e6dcef' }], sol: 'plancher' },
        elements: [
          { t: 'lit', x: 380, y: 414, s: 1, n: 14, pois: true, c: '#8e3b5a', fx: 'eleve', id: 'lit' },
          { t: 'etincelles', x: 380, y: 400, s: 0.6, fx: 'brille', c: '#9effa1' },
          { p: 'reine', x: 560, y: 406, s: 0.8, bras: 'tendu' },
          { p: 'princesse', x: 210, y: 408, s: 0.76 },
          { t: 'fenetre', x: 660, y: 310, s: 0.8, lune: true },
          { t: 'chandelier', x: 120, y: 380, s: 0.8 },
        ],
      },
      {
        id: 'nuit-blanche',
        lieu: T('En haut des matelas', 'On top of the mattresses', 'Trên chồng nệm'),
        titre: T('Une nuit sans sommeil', 'A sleepless night', 'Một đêm mất ngủ'),
        texte: T(
          'Toute la nuit, la jeune fille se tourne et se retourne. Quelque chose la gêne…',
          'All night long, the girl tosses and turns. Something is bothering her…',
          'Suốt đêm, cô gái trằn trọc trở mình. Có gì đó cấn cấn…',
        ),
        recit: T(
          'La nuit fut longue, très longue. La jeune fille se tournait à gauche, puis à droite, puis encore à gauche. Elle n’arrivait pas à trouver une position confortable. « Il y a quelque chose de dur sous moi », murmurait-elle. Elle compta les moutons, puis les étoiles, mais rien à faire : elle ne ferma pas l’œil de la nuit. Au matin, elle avait des bleus partout !',
          'The night was long, very long. The girl turned to the left, then to the right, then to the left again. She just could not get comfortable. “There’s something hard under me,” she murmured. She counted sheep, then stars, but it was no use: she did not sleep a wink all night. In the morning, she was black and blue all over!',
          'Đêm dài, dài lắm. Cô gái trở mình sang trái, rồi sang phải, rồi lại sang trái. Nằm thế nào cũng không thấy dễ chịu. Cô thì thầm: “Hình như có cái gì cứng cứng bên dưới.” Cô đếm cừu, rồi đếm sao, nhưng chẳng ăn thua: suốt đêm cô không chợp mắt được chút nào. Sáng ra, người cô thâm tím khắp nơi!',
        ),
        pistes: T(
          ['Pourquoi la jeune fille ne dort-elle pas ?', 'As-tu déjà eu du mal à dormir ? Pourquoi ?'],
          ['Why can’t the girl sleep?', 'Have you ever had trouble sleeping? Why?'],
          ['Vì sao cô gái không ngủ được?', 'Em đã bao giờ khó ngủ chưa? Vì sao?'],
        ),
        action: {
          label: T('Se retourner', 'Toss and turn', 'Trở mình'),
          aide: T('Aïe, quelque chose pique !', 'Ouch, something’s poking!', 'Ái, cấn quá!'),
        },
        decor: { ciel: 'nuit', fond: [{ t: 'interieur', c: '#cfc6e0' }], sol: 'plancher' },
        elements: [
          { t: 'lit', x: 380, y: 414, s: 1, n: 14, pois: true, c: '#8e3b5a' },
          { p: 'princesse', x: 376, y: 286, s: 0.62, bouche: 'triste', r: -80, fx: 'tremble', id: 'princesse' },
          { t: 'bulle', x: 520, y: 220, txt: T('Aïe !', 'Ouch!', 'Ái!'), fx: 'apparait', d: 1 },
          { t: 'fenetre', x: 660, y: 310, s: 0.8, lune: true },
          { t: 'etincelles', x: 380, y: 410, s: 0.6, fx: 'brille', c: '#9effa1' },
        ],
      },
      {
        id: 'le-mariage',
        lieu: T('La salle du trône', 'The throne room', 'Đại sảnh'),
        titre: T('Une vraie princesse !', 'A real princess!', 'Công chúa thật rồi!'),
        texte: T(
          'Seule une vraie princesse peut sentir un pois sous vingt matelas ! Le prince l’épouse.',
          'Only a real princess could feel a pea under twenty mattresses! The prince marries her.',
          'Chỉ công chúa thật mới cảm thấy hạt đậu dưới hai mươi tấm nệm! Hoàng tử cưới nàng.',
        ),
        recit: T(
          'Au petit-déjeuner, la reine demanda : « Avez-vous bien dormi ? » « Oh, très mal ! répondit la jeune fille. Il y avait quelque chose de dur dans le lit. » La reine battit des mains : « Seule une vraie princesse peut sentir un petit pois à travers vingt matelas et vingt édredons ! » Le prince fut fou de joie, car il avait enfin trouvé sa vraie princesse, gentille et sincère. Ils se marièrent, et le petit pois fut exposé au musée du château, où l’on peut peut-être encore le voir aujourd’hui !',
          'At breakfast, the queen asked: “Did you sleep well?” “Oh, very badly!” answered the girl. “There was something hard in the bed.” The queen clapped her hands: “Only a real princess could feel a pea through twenty mattresses and twenty eiderdowns!” The prince was overjoyed, for at last he had found his real princess, kind and honest. They were married, and the pea was put on show in the castle museum, where you may still be able to see it today!',
          'Bữa sáng, hoàng hậu hỏi: “Đêm qua con ngủ có ngon không?” Cô gái đáp: “Ôi, con ngủ chẳng được chút nào! Trong giường có cái gì cứng lắm ạ.” Hoàng hậu vỗ tay: “Chỉ có công chúa thật mới cảm thấy hạt đậu qua hai mươi tấm nệm và hai mươi tấm chăn!” Hoàng tử mừng vô cùng, vì cuối cùng chàng đã tìm được nàng công chúa thật, hiền lành và chân thành. Họ cưới nhau, còn hạt đậu được bày trong bảo tàng của lâu đài, có lẽ đến nay vẫn còn ở đó!',
        ),
        pistes: T(
          ['Comment la reine sait-elle que c’est une vraie princesse ?', 'Où met-on le petit pois à la fin ?'],
          ['How does the queen know she is a real princess?', 'Where is the pea put at the end?'],
          ['Làm sao hoàng hậu biết đó là công chúa thật?', 'Cuối truyện, hạt đậu được để ở đâu?'],
        ),
        action: {
          label: T('Célébrer le mariage', 'Celebrate the wedding', 'Mừng đám cưới'),
          aide: T('Vive les mariés !', 'Hooray for the newlyweds!', 'Chúc mừng đôi uyên ương!'),
        },
        decor: { ciel: 'palais', fond: ['salle-bal'], sol: 'marbre' },
        elements: [
          { p: 'prince', x: 360, y: 404, s: 0.84 },
          { p: 'princesse', x: 440, y: 406, s: 0.82, chapeau: 'tiare', habit: '#f6f0e6', robe2: '#d6e8f6' },
          { p: 'reine', x: 220, y: 406, s: 0.8, bras: 'haut', fx: 'saute' },
          { p: 'roi', x: 150, y: 404, s: 0.8 },
          { t: 'rosier', x: 610, y: 412, s: 0.8 },
          { t: 'coeur', x: 400, y: 270, s: 1.2, fx: 'eleve' },
          { t: 'etincelles', x: 400, y: 300, s: 2, fx: 'apparait', d: 0.4 },
        ],
      },
    ],
  });
})();
