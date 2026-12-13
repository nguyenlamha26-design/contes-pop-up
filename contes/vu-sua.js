// Sự tích cây vú sữa — L'arbre au lait de maman — The Milk Fruit Tree (légende vietnamienne)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'vu-sua',
    groupe: 'viet',
    emoji: '🍈',
    couleur: '#8e5aa8',
    titre: T('L’arbre au lait de maman', 'The Milk Fruit Tree', 'Sự tích cây vú sữa'),
    resume: T(
      'Un garçon fâché quitte la maison. Quand il revient enfin, sa maman a disparu… mais un arbre étrange l’attend dans le jardin.',
      'An angry boy leaves home. When he finally comes back, his mother is gone… but a strange tree is waiting for him in the garden.',
      'Cậu bé ham chơi giận mẹ bỏ nhà đi. Khi cậu trở về, mẹ không còn nữa… chỉ có một cây lạ đứng chờ trong vườn.',
    ),
    source: T('D’après la légende vietnamienne « Sự tích cây vú sữa ».', 'Adapted from the Vietnamese legend “Sự tích cây vú sữa”.', 'Phỏng theo truyện cổ tích Việt Nam.'),
    morale: T(
      'L’amour d’une maman ne s’arrête jamais. Il faut le chérir et le dire pendant qu’il est encore temps.',
      'A mother’s love never ends. Cherish it and say “I love you” while there is still time.',
      'Tình mẹ bao la không bao giờ cạn. Hãy biết yêu thương, hiếu thảo với cha mẹ khi còn có thể.',
    ),
    persos: {
      be: { t: 'perso', habit: '#4fb3e8', bas: '#2a5a8a', coiffure: 'touffe', cheveux: '#1d1a14' },
      me: { t: 'perso', robe: true, habit: '#8a5a3a', robe2: '#c9a26a', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#3a2a22' },
    },
    scenes: [
      {
        id: 'bo-nha-di',
        lieu: T('La petite maison', 'The little house', 'Ngôi nhà nhỏ'),
        titre: T('Le garçon s’en va', 'The boy runs away', 'Cậu bé bỏ nhà đi'),
        texte: T(
          'Grondé par sa maman, le garçon se fâche et part sans se retourner.',
          'Scolded by his mother, the boy gets angry and leaves without looking back.',
          'Bị mẹ mắng, cậu bé giận dỗi bỏ đi, không ngoái lại.',
        ),
        recit: T(
          'Il était une fois un petit garçon qui ne pensait qu’à jouer. Sa maman l’aimait de tout son cœur et travaillait dur pour lui. Un jour, il rentra très tard, et sa maman le gronda un peu. Vexé, le garçon claqua la porte et partit sur les routes. « Je ne reviendrai jamais ! » cria-t-il. Sa maman l’appela longtemps, longtemps, mais il ne se retourna pas.',
          'Once upon a time there was a little boy who only thought about playing. His mother loved him with all her heart and worked hard for him. One day he came home very late, and his mother scolded him a little. Upset, the boy slammed the door and set off down the road. “I’ll never come back!” he shouted. His mother called after him for a long, long time, but he did not turn around.',
          'Ngày xưa, có một cậu bé ham chơi. Mẹ cậu yêu thương cậu hết mực, làm lụng vất vả nuôi con. Một lần, cậu đi chơi đến tối mịt mới về, bị mẹ mắng. Giận dỗi, cậu vùng vằng bỏ đi. Cậu hét lên: “Con sẽ không bao giờ về nữa!” Mẹ gọi theo mãi, gọi mãi, nhưng cậu chẳng ngoái lại.',
        ),
        pistes: T(
          ['Pourquoi le garçon se fâche-t-il ?', 'Que ressent sa maman quand il part ?'],
          ['Why does the boy get angry?', 'How does his mother feel when he leaves?'],
          ['Vì sao cậu bé giận dỗi?', 'Mẹ cảm thấy thế nào khi cậu bỏ đi?'],
        ),
        action: {
          label: T('Claquer la porte', 'Slam the door', 'Bỏ nhà đi'),
          aide: T('Il s’en va sur la route…', 'He walks off down the road…', 'Cậu đi mất rồi…'),
        },
        decor: { ciel: 'soir', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 220, y: 352, s: 0.76, lumiere: true },
          { p: 'me', x: 320, y: 404, s: 0.84, bras: 'tendu', bouche: 'triste' },
          { p: 'be', x: 440, y: 408, s: 0.64, f: 1, fx: 'marche-d', id: 'be', bouche: 'triste' },
          { t: 'bulle', x: 320, y: 260, txt: T('Reviens, mon fils !', 'Come back, my son!', 'Con ơi, về đi!'), fx: 'apparait', d: 1 },
          { t: 'arbre', x: 660, y: 384, s: 0.7 },
        ],
      },
      {
        id: 'me-cho',
        lieu: T('Devant le portail', 'At the gate', 'Trước ngõ'),
        titre: T('Maman attend', 'Mother waits', 'Mẹ đứng chờ'),
        texte: T(
          'Jour après jour, la maman attend son fils devant le portail. Elle finit par disparaître.',
          'Day after day, the mother waits for her son at the gate. In the end, she disappears.',
          'Ngày qua ngày, mẹ đứng ở cổng chờ con. Rồi mẹ không còn nữa.',
        ),
        recit: T(
          'Chaque jour, la maman restait devant le portail, les yeux fixés sur la route. Elle attendit sous le soleil brûlant, sous la pluie et dans le vent du soir. Elle pleurait tant que ses larmes mouillaient la terre. Les saisons passèrent, et le garçon ne revenait pas. La maman, épuisée par le chagrin, s’assit un soir au bord du jardin… et ne se releva plus. Elle disparut, et la terre garda son amour.',
          'Every day, the mother stood at the gate, her eyes on the road. She waited under the burning sun, in the rain and in the evening wind. She cried so much that her tears soaked the ground. The seasons passed, and the boy did not come back. Worn out by sorrow, the mother sat down one evening at the edge of the garden… and never got up again. She was gone, and the earth kept her love.',
          'Ngày ngày, mẹ ra đứng ở đầu ngõ, mắt dõi theo con đường. Mẹ chờ dưới nắng gắt, dưới mưa và trong gió chiều. Mẹ khóc nhiều đến nỗi nước mắt thấm ướt cả mặt đất. Mùa này qua mùa khác, cậu bé vẫn không về. Một chiều, mẹ mỏi mòn ngồi xuống bên góc vườn… rồi không đứng dậy nữa. Mẹ đã đi xa, để lại cả tình thương trong lòng đất.',
        ),
        pistes: T(
          ['Que fait la maman chaque jour ?', 'Que penses-tu du garçon à ce moment-là ?'],
          ['What does the mother do every day?', 'What do you think of the boy at this moment?'],
          ['Ngày ngày, người mẹ làm gì?', 'Lúc này, em nghĩ gì về cậu bé?'],
        ),
        action: {
          label: T('Faire passer les saisons', 'Let the seasons pass', 'Mùa thay mùa'),
          aide: T('Soleil, pluie, vent…', 'Sun, rain, wind…', 'Nắng, mưa, gió…'),
        },
        decor: { ciel: 'orage', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 200, y: 352, s: 0.72 },
          { p: 'me', x: 400, y: 404, s: 0.84, bouche: 'triste', fx: 'disparait', d: 2.2, id: 'me' },
          { t: 'pluie', x: 400, y: 300, s: 1.2, fx: 'apparait' },
          { t: 'nuage', x: 560, y: 220, s: 1.4, c: '#8a93a6', fx: 'arrive-d' },
          { t: 'herbe', x: 520, y: 416, s: 0.7, z: 'avant' },
        ],
      },
      {
        id: 'tro-ve',
        lieu: T('Le jardin vide', 'The empty garden', 'Khu vườn vắng'),
        titre: T('Le retour', 'Coming home', 'Trở về'),
        texte: T(
          'Affamé et grelottant, le garçon rentre enfin. « Maman ! Maman ! » Personne ne répond.',
          'Hungry and shivering, the boy finally comes home. “Mother! Mother!” No one answers.',
          'Vừa đói vừa rét, cậu bé trở về nhà. “Mẹ ơi! Mẹ ơi!” Không ai trả lời.',
        ),
        recit: T(
          'Le garçon avait erré longtemps. On l’avait bousculé, il avait eu froid et faim, et personne ne l’avait consolé. Un jour, il se souvint de sa maman, de sa voix douce et de ses repas chauds. Il courut jusqu’à la maison en criant : « Maman, pardon ! Maman, j’ai faim ! » Mais la maison était vide et silencieuse. Il s’assit au milieu du jardin, serra ses bras autour de lui et pleura, pleura toutes les larmes de son corps.',
          'The boy had wandered for a long time. People had pushed him around, he had been cold and hungry, and no one had comforted him. One day, he remembered his mother, her gentle voice and her warm meals. He ran all the way home, shouting: “Mother, I’m sorry! Mother, I’m hungry!” But the house was empty and silent. He sat down in the middle of the garden, wrapped his arms around himself and cried and cried.',
          'Cậu bé lang thang mãi. Bị người ta xua đuổi, vừa đói vừa rét, chẳng ai dỗ dành. Một hôm, cậu nhớ đến mẹ, nhớ giọng nói dịu dàng, nhớ bữa cơm nóng mẹ nấu. Cậu chạy một mạch về nhà, gọi to: “Mẹ ơi, con xin lỗi! Mẹ ơi, con đói quá!” Nhưng ngôi nhà vắng tanh, im lặng. Cậu ngồi giữa vườn, ôm lấy mình mà khóc, khóc mãi không thôi.',
        ),
        pistes: T(
          ['Pourquoi le garçon décide-t-il de rentrer ?', 'Que trouve-t-il en arrivant ?'],
          ['Why does the boy decide to come home?', 'What does he find when he arrives?'],
          ['Vì sao cậu bé quyết định trở về?', 'Về đến nhà, cậu thấy gì?'],
        ),
        action: {
          label: T('Appeler maman', 'Call for mother', 'Gọi mẹ'),
          aide: T('« Maman ! Maman ! »', '“Mother! Mother!”', '“Mẹ ơi! Mẹ ơi!”'),
        },
        decor: { ciel: 'soir', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 200, y: 352, s: 0.72 },
          { p: 'be', x: 600, y: 408, s: 0.66, fx: 'marche-g', bras: 'haut', id: 'be' },
          { t: 'bulle', x: 460, y: 270, txt: T('Maman !', 'Mother!', 'Mẹ ơi!'), fx: 'apparait', d: 2 },
          { t: 'herbe', x: 400, y: 416, s: 0.8 },
          { t: 'tache', x: 400, y: 414, s: 0.8, c: '#7aa34a' },
        ],
      },
      {
        id: 'cay-moc',
        lieu: T('Au milieu du jardin', 'In the middle of the garden', 'Giữa vườn'),
        titre: T('L’arbre qui pousse', 'The tree that grows', 'Cây lạ mọc lên'),
        texte: T(
          'Là où tombent ses larmes, un arbre pousse, fleurit… et un fruit tombe dans ses mains.',
          'Where his tears fall, a tree grows and blossoms… and a fruit falls into his hands.',
          'Nơi nước mắt cậu rơi xuống, một cây non mọc lên, nở hoa… rồi một quả rơi vào tay cậu.',
        ),
        recit: T(
          'Les larmes du garçon tombèrent sur la terre, à l’endroit où sa maman l’avait attendu. Soudain, le sol trembla. Une petite pousse verte sortit de terre, grandit, grandit, et devint un grand arbre. Ses branches se couvrirent de fleurs blanches, légères comme des nuages. Les fleurs devinrent des fruits ronds et lisses, qui grossirent et prirent une jolie couleur violette. Un fruit se détacha et tomba tout doucement dans les mains tendues du garçon.',
          'The boy’s tears fell on the ground, right where his mother had waited for him. Suddenly the earth trembled. A little green shoot came out of the ground, grew and grew, and became a big tree. Its branches were covered in white flowers, light as clouds. The flowers turned into round, smooth fruits, which grew bigger and took on a pretty purple colour. One fruit came loose and fell gently into the boy’s outstretched hands.',
          'Nước mắt cậu rơi xuống đất, đúng nơi mẹ đã đứng chờ. Bỗng mặt đất rung chuyển. Từ dưới đất, một mầm xanh nhú lên, lớn nhanh, lớn nhanh thành một cái cây cao lớn. Hoa trắng nở ra trắng muốt như mây. Hoa rụng, quả xuất hiện, lớn dần, căng mịn, xanh óng ánh rồi chuyển màu tím. Một quả to rơi vào lòng bàn tay cậu bé.',
        ),
        pistes: T(
          ['Où l’arbre pousse-t-il ?', 'Comment l’arbre change-t-il ?'],
          ['Where does the tree grow?', 'How does the tree change?'],
          ['Cây mọc lên ở đâu?', 'Cái cây đã thay đổi thế nào?'],
        ),
        action: {
          label: T('Faire pousser l’arbre', 'Grow the tree', 'Cây lớn lên'),
          aide: T('Des fleurs, puis des fruits !', 'Flowers, then fruit!', 'Hoa nở, rồi kết trái!'),
        },
        decor: { ciel: 'aube', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 170, y: 352, s: 0.68 },
          { t: 'arbre', k: 'vusua', x: 420, y: 398, s: 1, c: '#4f8a3a', fx: 'grandit', id: 'cay' },
          { t: 'etincelles', x: 420, y: 300, s: 1.6, fx: 'apparait', d: 1, c: '#ffffff' },
          { p: 'be', x: 520, y: 408, s: 0.66, bras: 'tendu', bouche: 'o' },
          { t: 'pomme', x: 548, y: 344, s: 0.8, c: '#8e5aa8', fx: 'tombe', d: 1.6 },
          { t: 'fleurs', x: 640, y: 416, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'dong-sua',
        lieu: T('Sous l’arbre de maman', 'Under mother’s tree', 'Dưới gốc cây mẹ'),
        titre: T('Le lait de maman', 'Mother’s milk', 'Dòng sữa mẹ'),
        texte: T(
          'Le fruit donne un lait doux comme celui de maman. Les feuilles sont rouges comme ses yeux d’avoir pleuré.',
          'The fruit gives a milk as sweet as mother’s. The leaves are red like her eyes from crying.',
          'Quả cho dòng sữa ngọt thơm như sữa mẹ. Lá cây đỏ hoe như mắt mẹ khóc chờ con.',
        ),
        recit: T(
          'Le garçon mordit dans le fruit, mais il était trop dur. Il le pressa doucement entre ses mains, et un lait blanc, doux et parfumé, en coula, aussi bon que le lait de sa maman quand il était bébé. Il leva les yeux : d’un côté, les feuilles étaient vertes et lisses, de l’autre, elles étaient rouges, comme les yeux de sa maman d’avoir tant pleuré. Le garçon serra le tronc dans ses bras : l’arbre avait la douceur des bras de sa maman. Les gens l’appelèrent « vú sữa », l’arbre au lait de maman.',
          'The boy bit into the fruit, but it was too hard. He squeezed it gently in his hands, and a white milk, sweet and fragrant, flowed out, as good as his mother’s milk when he was a baby. He looked up: on one side the leaves were green and smooth, on the other they were red, like his mother’s eyes from crying so much. The boy hugged the trunk: the tree had the softness of his mother’s arms. People called it “vú sữa”, the milk tree.',
          'Cậu bé cắn một miếng, quả chát đắng. Cậu khẽ bóp quanh quả, một dòng sữa trắng trào ra, ngọt thơm như sữa mẹ. Cậu ngước nhìn: lá cây một mặt xanh bóng, một mặt đỏ hoe như mắt mẹ khóc chờ con. Cậu bé ôm lấy thân cây, thấy cây xòe cành ôm cậu như tay mẹ âu yếm vỗ về. Người ta gọi đó là cây vú sữa.',
        ),
        pistes: T(
          ['Que coule-t-il du fruit ?', 'Pourquoi les feuilles sont-elles rouges d’un côté ?'],
          ['What flows from the fruit?', 'Why are the leaves red on one side?'],
          ['Từ quả cây chảy ra thứ gì?', 'Vì sao lá cây có một mặt đỏ hoe?'],
        ),
        action: {
          label: T('Serrer l’arbre', 'Hug the tree', 'Ôm lấy cây'),
          aide: T('Comme dans les bras de maman.', 'Like being in mother’s arms.', 'Như vòng tay mẹ.'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'vusua', x: 400, y: 398, s: 1.05, c: '#8a3a3a' },
          { p: 'be', x: 400, y: 408, s: 0.68, bras: 'haut', yeuxFermes: true },
          { t: 'halo', x: 400, y: 330, r: 90, fx: 'apparait' },
          { t: 'coeur', x: 400, y: 250, s: 1.2, fx: 'eleve', d: 0.4 },
          { t: 'chaumiere', x: 170, y: 352, s: 0.66 },
          { t: 'fleurs', x: 620, y: 416, s: 0.8, z: 'avant' },
        ],
      },
    ],
  });
})();
