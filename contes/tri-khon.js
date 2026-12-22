// Trí khôn của ta đây — Les rayures du tigre — How the Tiger Got His Stripes — style papier découpé
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'tri-khon',
    groupe: 'viet',
    style: 'papier',
    emoji: '🐯',
    couleur: '#c9762a',
    titre: T('Comment le tigre eut ses rayures', 'How the Tiger Got His Stripes', 'Trí khôn của ta đây'),
    resume: T(
      'Un tigre veut voir « l’intelligence » d’un paysan. Le paysan l’a laissée à la maison… Le tigre veut bien se laisser attacher en attendant !',
      'A tiger wants to see a farmer’s “wisdom”. The farmer has left it at home… The tiger agrees to be tied up while he waits!',
      'Cọp muốn xem “trí khôn” của bác nông dân. Bác bảo để quên ở nhà… và cọp chịu để bác trói lại trong lúc chờ!',
    ),
    source: T('D’après le conte populaire vietnamien « Trí khôn của ta đây ».', 'Adapted from the Vietnamese folk tale “Trí khôn của ta đây”.', 'Phỏng theo truyện cổ tích Việt Nam “Trí khôn của ta đây”.'),
    morale: T(
      'La force ne suffit pas : c’est l’intelligence qui fait la différence. Et méfie-toi de ce que tu acceptes sans réfléchir !',
      'Strength is not enough: it is wisdom that makes the difference. And beware of what you agree to without thinking!',
      'Sức mạnh thôi chưa đủ, trí khôn mới làm nên sự khác biệt. Và hãy nghĩ kỹ trước khi gật đầu!',
    ),
    persos: {
      nongDan: { t: 'perso', habit: '#7a4a2a', bas: '#4a3426', coiffure: 'court', cheveux: '#1d1a14', chapeau: 'nonla' },
      trau: { t: 'boeuf', c: '#5f6470', cornes: 'longues' },
      cop: { t: 'ho' },
      copVan: { t: 'ho', rayures: true },
    },
    scenes: [
      {
        id: 'canh-dong',
        lieu: T('Au bord de la rizière', 'At the edge of the rice field', 'Bên bờ ruộng'),
        titre: T('Le tigre curieux', 'The curious tiger', 'Cọp tò mò'),
        texte: T(
          'Caché derrière les bambous, un tigre tout doré s’étonne : pourquoi le gros buffle obéit-il au petit homme ?',
          'Hidden behind the bamboo, an all-golden tiger wonders: why does the big buffalo obey the little man?',
          'Nấp sau bụi tre, một con cọp lông vàng óng ngạc nhiên: sao trâu to thế lại nghe lời người bé nhỏ?',
        ),
        recit: T(
          'Autrefois, le tigre avait un beau pelage tout doré, sans la moindre rayure. Un jour, au bord de la forêt, il vit un paysan qui labourait avec son buffle. Le buffle était énorme et tirait la charrue, tête baissée ; l’homme, tout petit, le menait à la baguette. Le tigre n’en croyait pas ses yeux. « Comment un animal si grand peut-il obéir à un être si petit ? » se demanda-t-il. Il attendit midi, l’heure du repos, pour poser la question au buffle.',
          'Long ago, the tiger had a fine golden coat, without a single stripe. One day, at the edge of the forest, he saw a farmer ploughing with his buffalo. The buffalo was enormous and pulled the plough with his head down; the man, who was tiny, drove him with a stick. The tiger could not believe his eyes. “How can such a big animal obey such a small being?” he wondered. He waited until noon, when they rested, to ask the buffalo.',
          'Ngày xưa, cọp có bộ lông vàng óng rất đẹp, không một vằn đen nào. Một hôm, ở bìa rừng, cọp thấy một bác nông dân đang cày ruộng với con trâu. Trâu to lớn, cúi đầu kéo cày; người bé nhỏ lại cầm roi điều khiển. Cọp không tin vào mắt mình. “Sao con vật to thế lại chịu nghe lời kẻ bé thế kia?” cọp tự hỏi. Nó đợi đến trưa, lúc nghỉ ngơi, để hỏi trâu.',
        ),
        pistes: T(
          ['À quoi ressemblait le tigre autrefois ?', 'Qu’est-ce qui étonne le tigre ?'],
          ['What did the tiger look like long ago?', 'What surprises the tiger?'],
          ['Ngày xưa, bộ lông cọp trông thế nào?', 'Điều gì khiến cọp ngạc nhiên?'],
        ),
        action: {
          label: T('Labourer la rizière', 'Plough the field', 'Cày ruộng'),
          aide: T('Le tigre observe en silence…', 'The tiger watches in silence…', 'Cọp lặng lẽ rình xem…'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'rizieres'], sol: 'herbe', cadre: 'feuilles' },
        elements: [
          { p: 'cop', x: 190, y: 398, s: 0.86, f: 1 },
          { t: 'arbre', k: 'bambou', x: 150, y: 408, s: 0.9 },
          { p: 'trau', x: 400, y: 404, s: 1, f: 1, fx: 'marche-d', d: 0 },
          { p: 'nongDan', x: 300, y: 402, s: 0.86, tient: 'baton', bras: 'tendu', fx: 'marche-d', d: 0 },
          { t: 'lua', x: 250, y: 362, s: 0.8 },
        ],
      },
      {
        id: 'hoi-trau',
        lieu: T('À l’ombre, à midi', 'In the shade at noon', 'Dưới bóng mát buổi trưa'),
        titre: T('L’intelligence, qu’est-ce que c’est ?', 'What is wisdom?', 'Trí khôn là cái gì?'),
        texte: T(
          '« L’homme a l’intelligence », répond le buffle. Le tigre voudrait bien la voir, cette intelligence !',
          '“The man has wisdom,” says the buffalo. The tiger would very much like to see this wisdom!',
          '“Người có trí khôn,” trâu đáp. Cọp rất muốn được xem trí khôn ấy ra sao!',
        ),
        recit: T(
          'À midi, le tigre s’approcha du buffle. « Tu es si fort ! Pourquoi te laisses-tu commander ? » « L’homme est petit, dit le buffle, mais il a l’intelligence. » « L’intelligence ? C’est une bête ? À quoi ça ressemble ? » « Je ne sais pas. Demande-lui ! » Alors le tigre alla trouver le paysan. « Bonhomme, montre-moi ton intelligence. Peux-tu m’en donner un peu ? » Le paysan eut peur, mais il réfléchit très vite. « Mon intelligence ? Ah ! Je l’ai laissée à la maison. »',
          'At noon, the tiger went up to the buffalo. “You are so strong! Why do you let yourself be ordered about?” “The man is small,” said the buffalo, “but he has wisdom.” “Wisdom? Is it an animal? What does it look like?” “I don’t know. Ask him!” So the tiger went to find the farmer. “Good man, show me your wisdom. Could you give me a little of it?” The farmer was afraid, but he thought very fast. “My wisdom? Oh! I left it at home.”',
          'Đến trưa, cọp lại gần trâu. “Anh khỏe thế, sao để người ta sai khiến?” “Người tuy nhỏ, trâu nói, nhưng có trí khôn.” “Trí khôn là con gì? Trông nó ra sao?” “Tôi không biết. Anh hỏi người ấy xem!” Cọp bèn đến gặp bác nông dân. “Này bác, trí khôn của bác đâu, cho tôi xem với. Bác chia cho tôi một ít được không?” Bác nông dân sợ lắm, nhưng nghĩ rất nhanh. “Trí khôn của tôi à? Chết, tôi để quên ở nhà rồi.”',
        ),
        pistes: T(
          ['Que croit le tigre à propos de l’intelligence ?', 'Et toi, comment expliquerais-tu ce mot ?'],
          ['What does the tiger think wisdom is?', 'How would you explain this word?'],
          ['Cọp nghĩ trí khôn là gì?', 'Còn em, em giải thích từ này thế nào?'],
        ),
        action: {
          label: T('Poser la question', 'Ask the question', 'Hỏi trí khôn'),
          aide: T('« Montre-moi ton intelligence ! »', '“Show me your wisdom!”', '“Cho tôi xem trí khôn!”'),
        },
        decor: { ciel: 'jour', fond: ['collines', 'rizieres'], sol: 'herbe' },
        elements: [
          { p: 'trau', x: 210, y: 404, s: 0.95, f: 1 },
          { p: 'cop', x: 430, y: 406, s: 1.02, f: 1, fx: 'saute' },
          { p: 'nongDan', x: 580, y: 404, s: 0.98, bouche: 'o', fx: 'tremble' },
          { t: 'bulle', x: 450, y: 232, txt: T('Où est-elle ?', 'Where is it?', 'Trí khôn đâu?'), fx: 'apparait', d: 0.4 },
          { t: 'arbre', x: 680, y: 382, s: 0.62 },
        ],
      },
      {
        id: 'troi-cop',
        lieu: T('Au pied de l’arbre', 'At the foot of the tree', 'Dưới gốc cây'),
        titre: T('Le tigre se laisse attacher', 'The tiger lets himself be tied up', 'Cọp chịu trói'),
        texte: T(
          '« Si je pars, tu mangeras mon buffle ! Laisse-moi t’attacher. » Et le tigre accepte !',
          '“If I leave, you’ll eat my buffalo! Let me tie you up.” And the tiger agrees!',
          '“Tôi đi rồi, anh ăn mất trâu của tôi! Để tôi trói anh lại đã.” Và cọp đồng ý!',
        ),
        recit: T(
          '« Va la chercher ! » dit le tigre, impatient. Le paysan fit quelques pas, puis se retourna. « Mais si je pars, tu mangeras mon buffle ! » « Je te promets que non ! » « Hum… Laisse-moi plutôt t’attacher à cet arbre, et je serai tranquille. » Le tigre avait tellement envie de voir l’intelligence qu’il accepta. Le paysan l’attacha solidement au tronc avec une grosse corde, un tour, deux tours, dix tours. Puis il ramassa de la paille et l’entassa tout autour.',
          '“Go and fetch it!” said the tiger impatiently. The farmer took a few steps, then turned round. “But if I leave, you’ll eat my buffalo!” “I promise I won’t!” “Hmm… Let me tie you to this tree instead, and my mind will be at rest.” The tiger wanted so much to see the wisdom that he agreed. The farmer tied him firmly to the trunk with a thick rope, once round, twice round, ten times round. Then he gathered straw and piled it all around.',
          '“Bác về lấy đi!” cọp sốt ruột nói. Bác nông dân đi vài bước rồi quay lại. “Nhưng tôi đi rồi, anh ăn mất trâu của tôi thì sao!” “Tôi hứa không ăn!” “Hừm… Hay để tôi trói anh vào gốc cây này cho yên tâm.” Cọp thèm xem trí khôn quá nên bằng lòng. Bác lấy dây thừng to trói cọp thật chặt vào thân cây, một vòng, hai vòng, mười vòng. Rồi bác ôm rơm chất xung quanh.',
        ),
        pistes: T(
          ['Quelle est la ruse du paysan ?', 'Pourquoi le tigre accepte-t-il ?'],
          ['What is the farmer’s trick?', 'Why does the tiger agree?'],
          ['Bác nông dân đã dùng mưu gì?', 'Vì sao cọp đồng ý?'],
        ),
        action: {
          label: T('Serrer la corde', 'Tighten the rope', 'Siết dây thừng'),
          aide: T('Un tour, deux tours, dix tours !', 'Once, twice, ten times round!', 'Một vòng, hai vòng, mười vòng!'),
        },
        decor: { ciel: 'jour', fond: ['bambous'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'da', x: 380, y: 396, s: 0.95 },
          { p: 'cop', x: 390, y: 406, s: 1 },
          { t: 'corde', x: 396, y: 402, l: 40, fx: 'apparait', d: 0.2 },
          { t: 'paille', x: 280, y: 412, s: 0.8, fx: 'arrive-d', d: 0.8 },
          { t: 'paille', x: 490, y: 412, s: 0.8, fx: 'arrive-d', d: 1 },
          { p: 'nongDan', x: 590, y: 404, s: 0.95, bras: 'tendu' },
          { p: 'trau', x: 170, y: 398, s: 0.68, f: 1 },
        ],
      },
      {
        id: 'lua-chay',
        lieu: T('Au pied de l’arbre', 'At the foot of the tree', 'Dưới gốc cây'),
        titre: T('« La voilà, mon intelligence ! »', '“Here is my wisdom!”', '“Trí khôn của ta đây!”'),
        texte: T(
          'Le paysan allume la paille : « La voilà, mon intelligence ! » Le tigre rugit et se débat.',
          'The farmer lights the straw: “Here is my wisdom!” The tiger roars and struggles.',
          'Bác nông dân châm lửa đốt rơm: “Trí khôn của ta đây!” Cọp gầm lên, vùng vẫy.',
        ),
        recit: T(
          'Quand le tigre fut bien attaché, le paysan alluma la paille et cria : « La voilà, mon intelligence ! La voilà ! » Les flammes montèrent. Le tigre rugit, tira, se tordit dans tous les sens. À côté, le buffle trouvait la scène si drôle qu’il riait à gorge déployée. Il rit tant et si fort que sa mâchoire heurta une pierre et que toutes ses dents du haut tombèrent ! Enfin, le feu brûla la corde. Le tigre bondit et s’enfuit dans la forêt sans regarder derrière lui.',
          'When the tiger was well tied up, the farmer lit the straw and shouted: “Here is my wisdom! Here it is!” The flames rose. The tiger roared, pulled and twisted every way. Close by, the buffalo found it all so funny that he roared with laughter. He laughed so long and so hard that his jaw struck a stone and all his upper teeth fell out! At last, the fire burned through the rope. The tiger leapt up and fled into the forest without looking back.',
          'Khi cọp đã bị trói chặt, bác nông dân châm lửa đốt rơm và quát: “Trí khôn của ta đây! Trí khôn của ta đây!” Lửa bốc lên. Cọp gầm rú, vùng vẫy, quẫy đạp tứ tung. Đứng bên cạnh, trâu thấy buồn cười quá, cười lăn cười lộn. Nó cười ngặt nghẽo đến nỗi hàm trên đập vào đá, gãy hết cả răng! Cuối cùng, lửa cháy đứt dây thừng. Cọp nhảy phóc ra, chạy thẳng vào rừng, không dám ngoái lại.',
        ),
        pistes: T(
          ['Que se passe-t-il quand la corde brûle ?', 'Pourquoi le buffle perd-il ses dents ?'],
          ['What happens when the rope burns?', 'Why does the buffalo lose his teeth?'],
          ['Chuyện gì xảy ra khi dây thừng cháy đứt?', 'Vì sao trâu mất răng?'],
        ),
        action: {
          label: T('« La voilà ! »', '“Here it is!”', '“Trí khôn đây!”'),
          aide: T('Le tigre se sauve à toutes pattes !', 'The tiger runs for his life!', 'Cọp chạy bán sống bán chết!'),
        },
        decor: { ciel: 'soir', fond: ['bambous'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'da', x: 360, y: 396, s: 0.95, c: '#6a7a3a' },
          { p: 'cop', x: 370, y: 404, s: 1, fx: 'marche-g', d: 1.6, id: 'cop' },
          { t: 'corde', x: 376, y: 400, l: 40, fx: 'disparait', d: 1.2 },
          { t: 'feu', x: 300, y: 412, s: 1.3, fx: 'apparait' },
          { t: 'feu', x: 440, y: 414, s: 1.2, fx: 'apparait', d: 0.2 },
          { p: 'trau', x: 620, y: 404, s: 0.86, fx: 'tremble', d: 0.4 },
          { p: 'nongDan', x: 520, y: 404, s: 0.92, bras: 'haut' },
          { t: 'bulle', x: 540, y: 236, txt: T('La voilà !', 'Here it is!', 'Trí khôn đây!'), fx: 'apparait' },
        ],
      },
      {
        id: 'van-den',
        lieu: T('La forêt', 'The forest', 'Khu rừng'),
        titre: T('Les rayures noires', 'The black stripes', 'Những vằn đen'),
        texte: T(
          'Les brûlures de la corde sont restées sur son pelage : depuis ce jour, le tigre est rayé.',
          'The burns from the rope stayed on his coat: ever since that day, the tiger has had stripes.',
          'Vết dây cháy in mãi trên bộ lông: từ đó, cọp có những vằn đen.',
        ),
        recit: T(
          'Au bord d’un étang, le tigre se regarda dans l’eau. Sur son beau pelage doré, la corde brûlée avait laissé de longues marques noires. Il eut beau se laver, se frotter, se rouler dans l’herbe, elles ne partirent jamais. Voilà pourquoi, depuis ce temps, tous les tigres portent des rayures noires, et pourquoi le buffle n’a pas de dents sur la mâchoire du haut. Quant au tigre, quand il voit un paysan au loin, il fait un grand détour : il a vu l’intelligence une fois, et cela lui suffit !',
          'At the edge of a pond, the tiger looked at himself in the water. On his fine golden coat, the burnt rope had left long black marks. He washed, he scrubbed, he rolled in the grass, but they never came off. That is why, ever since, all tigers have black stripes, and why the buffalo has no teeth in his upper jaw. As for the tiger, when he sees a farmer in the distance, he takes a long way round: he has seen wisdom once, and that is quite enough!',
          'Bên bờ đầm, cọp soi mình xuống nước. Trên bộ lông vàng óng, dây thừng cháy đã để lại những vệt đen dài. Cọp tắm rửa, kỳ cọ, lăn lộn trên cỏ, nhưng chúng chẳng bao giờ mất. Vì thế, từ đó về sau, con cọp nào cũng có vằn đen, còn trâu thì không có răng hàm trên. Về phần cọp, hễ thấy bóng bác nông dân từ xa là nó đi đường vòng: xem trí khôn một lần là đủ lắm rồi!',
        ),
        pistes: T(
          ['Quels deux mystères d’animaux ce conte explique-t-il ?', 'Invente une histoire : pourquoi le zèbre est-il rayé ?'],
          ['Which two animal mysteries does this tale explain?', 'Make up a story: why does the zebra have stripes?'],
          ['Truyện giải thích hai điều gì về loài vật?', 'Em thử nghĩ một câu chuyện: vì sao ngựa vằn có vằn?'],
        ),
        action: {
          label: T('Voir les rayures', 'See the stripes', 'Hiện vằn đen'),
          aide: T('Impossible de les enlever !', 'They won’t come off!', 'Rửa mãi không sạch!'),
        },
        decor: { ciel: 'aube', fond: ['foret'], sol: 'riviere' },
        elements: [
          { p: 'cop', x: 360, y: 398, s: 1.3, fx: 'disparait', d: 0.3 },
          { p: 'copVan', x: 360, y: 398, s: 1.3, fx: 'apparait', d: 0.8, id: 'copVan' },
          { t: 'arbre', k: 'bambou', x: 610, y: 398, s: 1 },
          { t: 'nenuphar', x: 540, y: 408, s: 0.6 },
          { t: 'corbeau', x: 190, y: 398, s: 0.9, f: 1, c: '#7a4a8a' },
          { t: 'fleurs', x: 220, y: 414, s: 0.9 },
        ],
      },
    ],
  });
})();
