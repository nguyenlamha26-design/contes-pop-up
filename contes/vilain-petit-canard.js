// Le Vilain Petit Canard — The Ugly Duckling — Chú vịt con xấu xí (d'après Hans Christian Andersen)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'vilain-petit-canard',
    groupe: 'monde',
    emoji: '🦢',
    couleur: '#4f9ac9',
    titre: T('Le Vilain Petit Canard', 'The Ugly Duckling', 'Chú vịt con xấu xí'),
    resume: T(
      'Un caneton gris et maladroit est rejeté par tous. Après un long hiver, il découvre qui il est vraiment.',
      'A clumsy grey duckling is rejected by everyone. After a long winter, he discovers who he really is.',
      'Chú vịt con xám xịt, vụng về bị mọi người xa lánh. Sau mùa đông dài, chú mới biết mình thật sự là ai.',
    ),
    source: T('D’après Hans Christian Andersen.', 'Adapted from Hans Christian Andersen.', 'Phỏng theo Hans Christian Andersen.'),
    morale: T(
      'On ne juge pas quelqu’un sur son apparence. Chacun grandit à son rythme, et la vraie beauté se révèle avec le temps.',
      'Never judge someone by their looks. Everyone grows at their own pace, and true beauty shows itself in time.',
      'Đừng đánh giá người khác qua vẻ bề ngoài. Ai cũng lớn lên theo cách riêng, và vẻ đẹp thật sự sẽ hiện ra theo thời gian.',
    ),
    persos: {
      gris: { t: 'canard', c: '#9a9aa2', bec: '#5a5a62' },
      maman: { t: 'canard', c: '#f6f0e6' },
      caneton: { t: 'canard', c: '#f2d04a' },
      cygne: { t: 'canard', c: '#ffffff', cygne: true, bec: '#f08a24' },
      poule: { t: 'poule' },
      paysan: { t: 'perso', habit: '#6b8a3a', bas: '#4a3426', coiffure: 'court', cheveux: '#8a5a33', chapeau: 'bonnet', bonnet: '#c0392b' },
    },
    scenes: [
      {
        id: 'l-eclosion',
        lieu: T('Au bord de l’étang', 'By the pond', 'Bên bờ ao'),
        titre: T('Le gros œuf', 'The big egg', 'Quả trứng to'),
        texte: T(
          'Les œufs éclosent un à un. Le dernier, le plus gros, laisse sortir un caneton tout gris…',
          'The eggs hatch one by one. The last and biggest lets out an all-grey duckling…',
          'Từng quả trứng nở ra. Quả cuối cùng, to nhất, nở ra một chú vịt con xám xịt…',
        ),
        recit: T(
          'C’était l’été à la campagne. Au bord d’un étang, une maman cane couvait ses œufs. Crac, crac ! Un à un, de jolis canetons jaunes sortirent de leur coquille. Mais le plus gros œuf ne voulait pas s’ouvrir. Enfin, il craqua, et il en sortit un caneton grand, gris et maladroit. « Comme il est vilain ! » dirent les autres animaux. La maman cane, elle, le protégea : « Il nage très bien, et il est courageux. »',
          'It was summer in the countryside. By a pond, a mother duck was sitting on her eggs. Crack, crack! One by one, pretty yellow ducklings came out of their shells. But the biggest egg would not open. At last it cracked, and out came a big, grey, clumsy duckling. “How ugly he is!” said the other animals. But mother duck protected him: “He swims very well, and he is brave.”',
          'Mùa hè ở làng quê. Bên bờ ao, vịt mẹ đang ấp trứng. Lách cách, lách cách! Từng chú vịt con vàng óng chui ra khỏi vỏ. Nhưng quả trứng to nhất mãi không chịu nở. Cuối cùng, vỏ trứng nứt ra, một chú vịt con to, xám xịt và vụng về bước ra. Các con vật khác chê: “Xấu xí quá!” Nhưng vịt mẹ che chở cho chú: “Nó bơi giỏi lắm, lại dũng cảm nữa.”',
        ),
        pistes: T(
          ['En quoi le dernier caneton est-il différent ?', 'Que dit la maman cane pour le défendre ?'],
          ['How is the last duckling different?', 'What does mother duck say to defend him?'],
          ['Chú vịt con cuối cùng khác các anh chị ra sao?', 'Vịt mẹ bênh vực chú thế nào?'],
        ),
        action: {
          label: T('Faire éclore les œufs', 'Hatch the eggs', 'Trứng nở'),
          aide: T('Crac, crac !', 'Crack, crack!', 'Lách cách!'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'riviere' },
        elements: [
          { p: 'maman', x: 230, y: 380, s: 1.3 },
          { t: 'oeufs', x: 380, y: 390, s: 0.8, fx: 'tremble' },
          { p: 'caneton', x: 340, y: 392, s: 0.6, fx: 'apparait', d: 1.2 },
          { p: 'caneton', x: 400, y: 396, s: 0.6, fx: 'apparait', d: 1.4 },
          { p: 'gris', x: 480, y: 394, s: 0.9, fx: 'apparait', d: 1.8, id: 'gris' },
          { t: 'arbre', k: 'rond', x: 640, y: 380, s: 0.8 },
          { t: 'herbe', x: 160, y: 416, s: 0.7, z: 'avant' },
        ],
      },
      {
        id: 'la-basse-cour',
        lieu: T('La basse-cour', 'The farmyard', 'Sân trại'),
        titre: T('Tout le monde se moque', 'Everyone makes fun of him', 'Bị chế giễu'),
        texte: T(
          'Dans la basse-cour, les poules picorent le petit canard gris. Triste, il s’enfuit.',
          'In the farmyard, the hens peck at the little grey duck. Sad, he runs away.',
          'Trong sân trại, lũ gà mổ chú vịt xám. Buồn bã, chú bỏ đi.',
        ),
        recit: T(
          'Dans la basse-cour, personne n’était gentil avec le caneton gris. Les canards le bousculaient, les poules lui donnaient des coups de bec, et même ses frères et sœurs disaient : « Va-t’en, tu es trop laid ! » Le pauvre caneton baissait la tête. Un matin, il ne put plus le supporter. Il passa sous la haie et s’enfuit loin, très loin, vers les grands marais.',
          'In the farmyard, no one was kind to the grey duckling. The ducks pushed him, the hens pecked him, and even his brothers and sisters said: “Go away, you are too ugly!” The poor duckling hung his head. One morning he could not bear it any longer. He slipped under the hedge and ran far, far away, to the great marshes.',
          'Trong sân trại, chẳng ai đối xử tốt với chú vịt xám. Lũ vịt xô đẩy chú, đàn gà mổ chú, ngay cả anh chị em cũng bảo: “Đi đi, mày xấu quá!” Chú vịt con tội nghiệp cúi gằm mặt. Một buổi sáng, không chịu nổi nữa, chú chui qua hàng rào và chạy đi thật xa, đến tận những đầm lầy rộng lớn.',
        ),
        pistes: T(
          ['Comment les autres traitent-ils le caneton ?', 'Que ressens-tu pour lui ?'],
          ['How do the others treat the duckling?', 'How do you feel about him?'],
          ['Mọi người đối xử với vịt con thế nào?', 'Em cảm thấy thế nào về chú?'],
        ),
        action: {
          label: T('Le caneton s’enfuit', 'The duckling runs off', 'Vịt con bỏ đi'),
          aide: T('Loin de la basse-cour…', 'Far from the farmyard…', 'Rời xa sân trại…'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 170, y: 352, s: 0.7 },
          { p: 'poule', x: 300, y: 404, s: 1.2 },
          { p: 'poule', x: 360, y: 410, s: 1.1, c: '#c0612b' },
          { p: 'caneton', x: 260, y: 412, s: 0.6 },
          { p: 'gris', x: 460, y: 410, s: 0.9, f: 1, fx: 'marche-d', id: 'gris' },
          { t: 'bulle', x: 330, y: 300, txt: T('Va-t’en !', 'Go away!', 'Đi đi!') },
          { t: 'buisson', x: 640, y: 412, s: 1.4 },
        ],
      },
      {
        id: 'l-hiver',
        lieu: T('Le marais gelé', 'The frozen marsh', 'Đầm lầy băng giá'),
        titre: T('Le long hiver', 'The long winter', 'Mùa đông dài'),
        texte: T(
          'Seul dans le froid, le caneton voit passer de grands oiseaux blancs. Comme il les trouve beaux !',
          'Alone in the cold, the duckling sees big white birds fly past. How beautiful he finds them!',
          'Một mình giữa giá rét, vịt con nhìn thấy những con chim trắng bay qua. Chú thấy chúng đẹp quá!',
        ),
        recit: T(
          'L’automne arriva, puis l’hiver. Un soir, le caneton vit passer dans le ciel de grands oiseaux d’un blanc éclatant, au long cou gracieux. C’étaient des cygnes qui partaient vers les pays chauds. Le caneton les regarda longtemps, le cœur serré : « Comme j’aimerais être aussi beau qu’eux ! » L’hiver fut terrible. L’eau gela, et un paysan au grand cœur le trouva coincé dans la glace et l’emporta pour le réchauffer.',
          'Autumn came, then winter. One evening, the duckling saw big, dazzling white birds with long, graceful necks flying across the sky. They were swans flying to warm countries. The duckling watched them for a long time, his heart aching: “How I wish I were as beautiful as they are!” The winter was terrible. The water froze, and a kind-hearted farmer found him stuck in the ice and carried him home to warm him up.',
          'Mùa thu đến, rồi mùa đông. Một buổi chiều, vịt con thấy những con chim lớn trắng muốt, cổ dài duyên dáng bay ngang bầu trời. Đó là đàn thiên nga bay về phương Nam ấm áp. Vịt con ngước nhìn mãi, lòng buồn rười rượi: “Ước gì mình cũng đẹp như họ!” Mùa đông thật khắc nghiệt. Nước ao đóng băng, một bác nông dân tốt bụng thấy chú bị kẹt trong băng liền mang về sưởi ấm.',
        ),
        pistes: T(
          ['Quels oiseaux le caneton admire-t-il ?', 'Qui l’aide pendant l’hiver ?'],
          ['Which birds does the duckling admire?', 'Who helps him during the winter?'],
          ['Vịt con ngưỡng mộ loài chim nào?', 'Ai đã giúp chú trong mùa đông?'],
        ),
        action: {
          label: T('Faire passer les cygnes', 'Let the swans fly by', 'Đàn thiên nga bay qua'),
          aide: T('Ils s’envolent vers le soleil.', 'They fly off toward the sun.', 'Họ bay về phía mặt trời.'),
        },
        decor: { ciel: 'orage', fond: ['collines'], sol: 'neige' },
        elements: [
          { p: 'cygne', x: 300, y: 240, s: 0.8, fx: 'vole-g', anim: 'plane' },
          { p: 'cygne', x: 420, y: 210, s: 0.7, fx: 'vole-g', d: 0.3, anim: 'plane' },
          { p: 'cygne', x: 540, y: 250, s: 0.75, fx: 'vole-g', d: 0.6, anim: 'plane' },
          { p: 'gris', x: 330, y: 410, s: 1 },
          { p: 'paysan', x: 560, y: 404, s: 0.82, fx: 'arrive-d', d: 1.4 },
          { t: 'arbre', k: 'sapin', x: 680, y: 390, s: 0.9, c: '#4a6b5a' },
        ],
      },
      {
        id: 'le-printemps',
        lieu: T('Le grand lac', 'The big lake', 'Hồ lớn'),
        titre: T('Le printemps', 'Spring', 'Mùa xuân'),
        texte: T(
          'Au printemps, le caneton a grandi. Il s’approche des cygnes en tremblant.',
          'In spring, the duckling has grown. He approaches the swans, trembling.',
          'Mùa xuân về, vịt con đã lớn. Chú run run bơi lại gần đàn thiên nga.',
        ),
        recit: T(
          'Enfin, le printemps revint. Le soleil réchauffa la terre, les fleurs s’ouvrirent et le caneton sentit que ses ailes étaient devenues grandes et fortes. Il s’envola et se posa sur un grand lac. Là, il revit les magnifiques oiseaux blancs. Le cœur battant, il nagea vers eux. « Ils vont sûrement me chasser, pensa-t-il. Tant pis, je veux les approcher. » Et il baissa la tête vers l’eau…',
          'At last spring came back. The sun warmed the earth, the flowers opened, and the duckling felt that his wings had grown big and strong. He flew off and landed on a big lake. There he saw the magnificent white birds again. His heart pounding, he swam toward them. “They will surely chase me away,” he thought. “Never mind, I want to be near them.” And he bowed his head toward the water…',
          'Cuối cùng mùa xuân trở lại. Nắng sưởi ấm mặt đất, hoa đua nở, vịt con thấy đôi cánh mình đã to khỏe. Chú bay lên và đáp xuống một hồ nước lớn. Ở đó, chú lại thấy những con chim trắng tuyệt đẹp. Tim đập thình thịch, chú bơi lại gần. Chú nghĩ: “Chắc họ sẽ đuổi mình đi. Mặc kệ, mình vẫn muốn được ở gần họ.” Rồi chú cúi đầu nhìn xuống mặt nước…',
        ),
        pistes: T(
          ['Qu’est-ce qui a changé chez le caneton ?', 'Pourquoi a-t-il peur ?'],
          ['What has changed about the duckling?', 'Why is he afraid?'],
          ['Vịt con đã thay đổi thế nào?', 'Vì sao chú sợ?'],
        ),
        action: {
          label: T('Faire fleurir le printemps', 'Bring spring flowers', 'Mùa xuân nở hoa'),
          aide: T('Le soleil revient !', 'The sun is back!', 'Nắng ấm đã về!'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'riviere' },
        elements: [
          { p: 'cygne', x: 520, y: 388, s: 1 },
          { p: 'cygne', x: 620, y: 384, s: 0.95 },
          { p: 'gris', x: 340, y: 392, s: 1.1, f: 1, fx: 'saute' },
          { t: 'fleurs', x: 160, y: 416, s: 1, fx: 'grandit', z: 'avant' },
          { t: 'fleurs', x: 260, y: 420, s: 0.9, v: 2, fx: 'grandit', d: 0.3, z: 'avant' },
          { t: 'arbre', k: 'pommier', x: 140, y: 380, s: 0.8, c: '#f6c6d8' },
        ],
      },
      {
        id: 'le-cygne',
        lieu: T('Le reflet dans l’eau', 'The reflection in the water', 'Bóng hình dưới nước'),
        titre: T('Un cygne magnifique', 'A magnificent swan', 'Chú thiên nga lộng lẫy'),
        texte: T(
          'Dans l’eau, il voit son reflet : il n’est pas un canard, c’est un cygne magnifique !',
          'In the water he sees his reflection: he is not a duck, he is a magnificent swan!',
          'Dưới nước, chú thấy bóng mình: chú không phải vịt, mà là một chú thiên nga lộng lẫy!',
        ),
        recit: T(
          'Dans l’eau claire, il vit son reflet. Ce n’était plus un caneton gris et maladroit : c’était un cygne, blanc comme la neige, au long cou élégant ! Les autres cygnes nagèrent autour de lui et le caressèrent du bec pour lui souhaiter la bienvenue. Des enfants sur la rive s’écrièrent : « Regardez le nouveau cygne, c’est le plus beau de tous ! » Le jeune cygne ne devint pas orgueilleux. Il se souvint de tout ce qu’il avait vécu, et son cœur déborda de bonheur.',
          'In the clear water he saw his reflection. He was no longer a clumsy grey duckling: he was a swan, white as snow, with a long, elegant neck! The other swans swam around him and stroked him with their beaks to welcome him. Children on the bank cried out: “Look at the new swan, he is the most beautiful of all!” The young swan did not become proud. He remembered everything he had been through, and his heart overflowed with happiness.',
          'Dưới làn nước trong, chú nhìn thấy bóng mình. Đó không còn là chú vịt xám vụng về nữa, mà là một chú thiên nga trắng như tuyết, cổ dài thanh thoát! Những con thiên nga khác bơi quanh, lấy mỏ vuốt ve chào đón chú. Lũ trẻ trên bờ reo lên: “Nhìn kìa, con thiên nga mới, đẹp nhất trong đàn!” Chú thiên nga trẻ không hề kiêu ngạo. Chú nhớ lại những ngày đã qua, lòng tràn ngập hạnh phúc.',
        ),
        pistes: T(
          ['Que découvre le caneton ?', 'Pourquoi ne devient-il pas orgueilleux ?'],
          ['What does the duckling discover?', 'Why doesn’t he become proud?'],
          ['Vịt con đã phát hiện ra điều gì?', 'Vì sao chú không kiêu ngạo?'],
        ),
        action: {
          label: T('Regarder son reflet', 'Look at his reflection', 'Soi bóng'),
          aide: T('Un cygne ! C’était un cygne !', 'A swan! He was a swan!', 'Thiên nga! Hóa ra là thiên nga!'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'riviere' },
        elements: [
          { p: 'gris', x: 400, y: 392, s: 1.1, fx: 'disparait', d: 0.2 },
          { p: 'cygne', x: 400, y: 392, s: 1.15, fx: 'apparait', d: 0.8, id: 'cygne' },
          { p: 'cygne', x: 540, y: 388, s: 1 },
          { p: 'cygne', x: 260, y: 394, s: 0.95, f: 1 },
          { t: 'etincelles', x: 400, y: 320, s: 1.6, fx: 'apparait', d: 0.8 },
          { t: 'coeur', x: 470, y: 260, s: 1, fx: 'eleve', d: 1.4 },
          { t: 'rosier', x: 660, y: 410, s: 0.7, z: 'avant' },
        ],
      },
    ],
  });
})();
