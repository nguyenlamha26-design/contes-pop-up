// La Reine des neiges — The Snow Queen — Bà chúa Tuyết (Andersen, 1844) — style papier découpé
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'reine-des-neiges',
    groupe: 'monde',
    style: 'papier',
    emoji: '❄️',
    couleur: '#3f6fa8',
    titre: T('La Reine des neiges', 'The Snow Queen', 'Bà chúa Tuyết'),
    resume: T(
      'Un éclat de miroir gèle le cœur de Kay, et la Reine des neiges l’emmène. Gerda traverse le monde pour retrouver son ami.',
      'A splinter of mirror freezes Kay’s heart, and the Snow Queen takes him away. Gerda crosses the world to find her friend.',
      'Một mảnh gương làm trái tim Kay đóng băng, rồi Bà chúa Tuyết mang cậu đi. Gerda băng qua bao xứ sở để tìm bạn.',
    ),
    source: T('D’après « La Reine des neiges » de Hans Christian Andersen (1844).', 'Adapted from “The Snow Queen” by Hans Christian Andersen (1844).', 'Phỏng theo “Bà chúa Tuyết” của Hans Christian Andersen (1844).'),
    morale: T(
      'Aucune magie n’est plus forte qu’un cœur fidèle. L’amitié et la tendresse font fondre même la glace la plus dure.',
      'No magic is stronger than a faithful heart. Friendship and tenderness can melt even the hardest ice.',
      'Không phép thuật nào mạnh hơn một trái tim chung thủy. Tình bạn và lòng yêu thương làm tan cả lớp băng cứng nhất.',
    ),
    persos: {
      gerda: { t: 'perso', robe: true, habit: '#d9573a', robe2: '#fff3dc', coiffure: 'tresse', cheveux: '#e2b13c' },
      kay: { t: 'perso', habit: '#3f7d6a', bas: '#3a3a55', coiffure: 'court', cheveux: '#6b4226' },
      reine: { t: 'perso', robe: true, habit: '#dcebfb', robe2: '#8fb4dc', coiffure: 'long', cheveux: '#eef4ff', chapeau: 'couronne', couronne: '#a9d3f2', cape: '#5b8fd6' },
      mamie: { t: 'perso', robe: true, habit: '#7a5a8a', robe2: '#c9b3d9', coiffure: 'chignon', cheveux: '#e6e6e6' },
    },
    scenes: [
      {
        id: 'le-miroir',
        lieu: T('Les toits de la ville', 'The rooftops of the town', 'Trên những mái nhà'),
        titre: T('Les éclats du miroir', 'The splinters of the mirror', 'Những mảnh gương vỡ'),
        texte: T(
          'Kay et Gerda s’aiment comme frère et sœur. Mais un éclat de miroir magique entre dans l’œil de Kay.',
          'Kay and Gerda love each other like brother and sister. But a splinter of a magic mirror flies into Kay’s eye.',
          'Kay và Gerda thương nhau như anh em ruột. Nhưng một mảnh gương phép bay vào mắt Kay.',
        ),
        recit: T(
          'Il était une fois un miroir fabriqué par un méchant lutin : tout ce qui était beau y paraissait laid. Un jour, le miroir se brisa en mille morceaux qui s’envolèrent aux quatre vents. Dans une petite ville vivaient deux amis, Kay et Gerda, qui cultivaient ensemble un rosier sur le toit. Un soir d’été, Kay poussa un cri : un éclat était entré dans son œil, et un autre dans son cœur ! Aussitôt, son cœur devint froid comme la glace. Il se moqua de Gerda et arracha les roses.',
          'Once upon a time there was a mirror made by a wicked goblin: everything beautiful looked ugly in it. One day the mirror broke into a thousand pieces that flew off on the four winds. In a little town lived two friends, Kay and Gerda, who grew a rosebush together on the roof. One summer evening, Kay cried out: a splinter had flown into his eye, and another into his heart! At once his heart turned as cold as ice. He made fun of Gerda and tore up the roses.',
          'Ngày xưa, có một tấm gương do con quỷ độc ác làm ra: vật gì đẹp soi vào cũng hóa xấu. Một hôm, tấm gương vỡ thành nghìn mảnh, bay theo gió khắp bốn phương. Trong một thị trấn nhỏ, có đôi bạn Kay và Gerda cùng trồng một khóm hồng trên mái nhà. Một chiều hè, Kay bỗng kêu lên: một mảnh gương bay vào mắt cậu, một mảnh khác đâm vào tim! Lập tức, trái tim cậu lạnh như băng. Cậu chế giễu Gerda và bứt hết hoa hồng.',
        ),
        pistes: T(
          ['Que fait le miroir du lutin ?', 'Comment Kay change-t-il ?'],
          ['What does the goblin’s mirror do?', 'How does Kay change?'],
          ['Tấm gương của con quỷ có gì lạ?', 'Kay thay đổi thế nào?'],
        ),
        action: {
          label: T('Briser le miroir', 'Shatter the mirror', 'Gương vỡ tan'),
          aide: T('Les éclats s’envolent partout !', 'The splinters fly everywhere!', 'Các mảnh gương bay khắp nơi!'),
        },
        decor: { ciel: 'soir', fond: ['ville-euro'], sol: 'pierre' },
        elements: [
          { t: 'rosier', x: 220, y: 404, s: 1 },
          { p: 'kay', x: 330, y: 404, s: 0.84, fx: 'tremble', d: 1 },
          { p: 'gerda', x: 430, y: 404, s: 0.84, bras: 'tendu' },
          { t: 'miroir', x: 590, y: 404, s: 0.95, fx: 'disparait', d: 0.2 },
          { t: 'tessons', x: 590, y: 350, s: 1.5, fx: 'vole-g', d: 0.6 },
          { t: 'tessons', x: 340, y: 300, s: 0.8, fx: 'apparait', d: 1.6 },
        ],
      },
      {
        id: 'le-traineau',
        lieu: T('La place enneigée', 'The snowy square', 'Quảng trường tuyết phủ'),
        titre: T('Le traîneau blanc', 'The white sleigh', 'Cỗ xe trượt trắng'),
        texte: T(
          'En hiver, la Reine des neiges emporte Kay dans son grand traîneau, loin vers le nord.',
          'In winter, the Snow Queen carries Kay off in her great sleigh, far to the north.',
          'Mùa đông, Bà chúa Tuyết chở Kay trên cỗ xe trượt lớn, bay về phương Bắc xa xôi.',
        ),
        recit: T(
          'L’hiver arriva. Kay jouait avec son petit traîneau sur la place quand un grand traîneau blanc passa. Pour s’amuser, il y accrocha le sien. Le grand traîneau fila de plus en plus vite, sortit de la ville et s’envola dans la tempête ! La conductrice se retourna : c’était la Reine des neiges, belle et froide, toute de glace. Elle embrassa Kay sur le front, et il oublia Gerda, sa grand-mère et sa maison.',
          'Winter came. Kay was playing with his little sled in the square when a great white sleigh went by. For fun, he tied his own to it. The great sleigh went faster and faster, left the town and flew up into the storm! The driver turned round: it was the Snow Queen, beautiful and cold, made all of ice. She kissed Kay on the forehead, and he forgot Gerda, his grandmother and his home.',
          'Mùa đông đến. Kay đang chơi xe trượt nhỏ ngoài quảng trường thì một cỗ xe trượt trắng to lớn đi ngang. Cậu buộc xe mình vào cho vui. Cỗ xe lớn lao đi mỗi lúc một nhanh, ra khỏi thị trấn rồi bay vút vào cơn bão! Người đánh xe quay lại: đó là Bà chúa Tuyết, đẹp và lạnh lùng, toàn thân bằng băng. Bà hôn lên trán Kay, và cậu quên hết Gerda, quên bà, quên cả nhà mình.',
        ),
        pistes: T(
          ['Pourquoi Kay accroche-t-il son traîneau ?', 'Qu’est-ce que le baiser de la Reine lui fait oublier ?'],
          ['Why does Kay tie on his sled?', 'What does the Queen’s kiss make him forget?'],
          ['Vì sao Kay buộc xe trượt của mình vào cỗ xe lớn?', 'Nụ hôn của Bà chúa Tuyết khiến Kay quên điều gì?'],
        ),
        action: {
          label: T('Partir dans la tempête', 'Off into the storm', 'Bay vào bão tuyết'),
          aide: T('Le traîneau s’envole !', 'The sleigh takes flight!', 'Cỗ xe bay lên!'),
        },
        decor: { ciel: 'nuit', fond: ['ville-euro', 'neige'], sol: 'neige' },
        elements: [
          { p: 'reine', x: 330, y: 392, s: 0.86, fx: 'vole-d', d: 0.3 },
          { p: 'kay', x: 280, y: 394, s: 0.62, fx: 'vole-d', d: 0.3 },
          { t: 'traineau', x: 312, y: 408, s: 1.05, f: 1, fx: 'vole-d', d: 0.3 },
          { p: 'gerda', x: 150, y: 406, s: 0.76, bras: 'haut', bouche: 'o' },
          { t: 'neige', x: 400, y: 260 },
        ],
      },
      {
        id: 'le-renne',
        lieu: T('Le pays des Lapons', 'Lapland', 'Xứ Lapland'),
        titre: T('Sur le dos du renne', 'On the reindeer’s back', 'Trên lưng tuần lộc'),
        texte: T(
          'Gerda part à la recherche de Kay. Une corneille la guide et un renne la porte jusqu’au Grand Nord.',
          'Gerda sets out to find Kay. A crow guides her and a reindeer carries her to the far north.',
          'Gerda lên đường tìm Kay. Chú quạ chỉ đường, còn tuần lộc cõng cô tới tận miền cực Bắc.',
        ),
        recit: T(
          'Au printemps, Gerda mit ses souliers rouges et partit seule chercher Kay. Elle suivit la rivière, traversa des jardins et des forêts. Une corneille lui montra le chemin d’un château. Dans les bois, une petite fille de brigands, touchée par son histoire, lui donna son renne. « La Reine des neiges habite tout au nord ! » dit le renne. Il galopa jour et nuit sous les aurores boréales. Une vieille femme de Laponie dit alors : « Je ne peux pas donner à Gerda plus de force qu’elle n’en a déjà. Sa force est dans son cœur. »',
          'In spring, Gerda put on her red shoes and went off alone to look for Kay. She followed the river, crossed gardens and forests. A crow showed her the way to a castle. In the woods, a little robber girl, touched by her story, gave her a reindeer. “The Snow Queen lives in the far north!” said the reindeer. He galloped day and night beneath the northern lights. Then an old woman of Lapland said: “I cannot give Gerda more power than she already has. Her strength is in her heart.”',
          'Mùa xuân, Gerda xỏ đôi giày đỏ, một mình lên đường tìm Kay. Cô đi dọc dòng sông, qua những khu vườn và cánh rừng. Một chú quạ chỉ cho cô đường đến lâu đài. Trong rừng, con gái bọn cướp cảm động trước câu chuyện của cô, tặng cô con tuần lộc của mình. “Bà chúa Tuyết ở tận cực Bắc!” tuần lộc nói. Nó phi suốt ngày đêm dưới ánh cực quang. Một bà lão xứ Lapland bảo: “Ta không thể cho Gerda sức mạnh nào lớn hơn sức mạnh cô bé đang có. Sức mạnh ấy nằm trong trái tim cô.”',
        ),
        pistes: T(
          ['Qui aide Gerda pendant son voyage ?', 'Où se trouve la vraie force de Gerda ?'],
          ['Who helps Gerda on her journey?', 'Where does Gerda’s true strength lie?'],
          ['Những ai đã giúp Gerda trên đường đi?', 'Sức mạnh thật sự của Gerda nằm ở đâu?'],
        ),
        action: {
          label: T('Galoper vers le nord', 'Gallop north', 'Phi về phương Bắc'),
          aide: T('Vite, avant la nuit !', 'Quick, before nightfall!', 'Nhanh lên, trước khi trời tối!'),
        },
        decor: { ciel: 'aube', fond: ['neige', 'foret'], sol: 'neige' },
        elements: [
          { p: 'gerda', x: 268, y: 346, s: 0.6, bras: 'tendu', fx: 'marche-d' },
          { t: 'renne', x: 270, y: 406, s: 0.95, f: 1, fx: 'marche-d', id: 'renne' },
          { t: 'corbeau', x: 460, y: 262, s: 1.1, f: 1, vol: true, anim: 'plane', fx: 'vole-d', d: 0.3 },
          { t: 'arbre', k: 'sapin', x: 640, y: 396, s: 0.9, c: '#3f7a72' },
          { t: 'arbre', k: 'sapin', x: 130, y: 386, s: 0.7, c: '#4f8a80' },
        ],
      },
      {
        id: 'le-palais',
        lieu: T('Le palais de glace', 'The ice palace', 'Lâu đài băng'),
        titre: T('Les larmes de Gerda', 'Gerda’s tears', 'Nước mắt của Gerda'),
        texte: T(
          'Kay est bleu de froid. Les larmes chaudes de Gerda font fondre la glace de son cœur.',
          'Kay is blue with cold. Gerda’s warm tears melt the ice in his heart.',
          'Kay tím tái vì lạnh. Những giọt nước mắt ấm nóng của Gerda làm tan băng trong tim cậu.',
        ),
        recit: T(
          'Dans l’immense palais de glace, Kay était assis tout seul. Avec des morceaux de glace, il essayait de former un mot, « éternité », mais n’y arrivait jamais. Gerda entra, le reconnut et courut le serrer dans ses bras. Il resta raide et froid. Alors Gerda pleura, et ses larmes chaudes tombèrent sur la poitrine de Kay. La glace de son cœur fondit ! Kay se mit à pleurer aussi, et l’éclat de miroir coula de son œil. « Gerda ! Où étais-tu si longtemps ? » Les morceaux de glace dansèrent de joie et formèrent le mot tout seuls.',
          'In the vast ice palace, Kay sat all alone. With pieces of ice, he was trying to spell a word, “eternity”, but he never could. Gerda came in, recognized him and ran to hug him. He stayed stiff and cold. Then Gerda wept, and her warm tears fell on Kay’s chest. The ice in his heart melted! Kay began to cry too, and the splinter of mirror washed out of his eye. “Gerda! Where have you been so long?” The pieces of ice danced for joy and spelled the word all by themselves.',
          'Trong lâu đài băng mênh mông, Kay ngồi một mình. Cậu cố dùng những mảnh băng xếp thành chữ “vĩnh cửu”, nhưng mãi không được. Gerda bước vào, nhận ra bạn, chạy đến ôm chầm lấy cậu. Cậu vẫn cứng đờ, lạnh ngắt. Gerda bật khóc, nước mắt ấm nóng rơi xuống ngực Kay. Băng trong tim cậu tan ra! Kay cũng òa khóc, và mảnh gương theo nước mắt trôi khỏi mắt cậu. “Gerda! Bạn ở đâu lâu thế?” Các mảnh băng nhảy múa vui mừng rồi tự xếp thành chữ.',
        ),
        pistes: T(
          ['Quel mot Kay essaie-t-il de former ?', 'Qu’est-ce qui fait fondre la glace de son cœur ?'],
          ['Which word is Kay trying to spell?', 'What melts the ice in his heart?'],
          ['Kay cố xếp chữ gì?', 'Điều gì làm tan băng trong tim Kay?'],
        ),
        action: {
          label: T('Faire fondre la glace', 'Melt the ice', 'Làm tan băng'),
          aide: T('Le cœur de Kay se réchauffe !', 'Kay’s heart grows warm!', 'Trái tim Kay ấm lại!'),
        },
        decor: { ciel: 'nuit', fond: ['neige'], sol: 'neige' },
        elements: [
          { t: 'palaisglace', x: 400, y: 356, s: 1.05 },
          { p: 'kay', x: 370, y: 406, s: 0.84, peau: '#c9dcf0', fx: 'disparait', d: 0.5 },
          { p: 'kay', x: 370, y: 406, s: 0.84, bras: 'tendu', fx: 'apparait', d: 1 },
          { p: 'gerda', x: 450, y: 406, s: 0.84 },
          { t: 'coeur', x: 410, y: 292, s: 1.1, fx: 'apparait', d: 1.2, c: '#e2475f' },
          { t: 'tessons', x: 240, y: 412, s: 1, fx: 'saute', d: 1.4 },
          { t: 'tessons', x: 580, y: 412, s: 1, fx: 'saute', d: 1.6 },
        ],
      },
      {
        id: 'le-retour',
        lieu: T('Le toit aux roses', 'The rooftop of roses', 'Mái nhà hoa hồng'),
        titre: T('Le retour du printemps', 'Spring returns', 'Mùa xuân trở lại'),
        texte: T(
          'Main dans la main, Kay et Gerda rentrent chez eux. Les roses ont refleuri : c’est l’été !',
          'Hand in hand, Kay and Gerda go home. The roses have bloomed again: it is summer!',
          'Tay trong tay, Kay và Gerda trở về nhà. Hoa hồng lại nở: mùa hè đã đến!',
        ),
        recit: T(
          'Kay et Gerda sortirent du palais main dans la main. Partout où ils passaient, le vent se calmait et le soleil brillait. Le renne les attendait et les ramena jusqu’au pays vert. Quand ils entrèrent dans la maison, rien n’avait changé : l’horloge faisait tic tac et la grand-mère lisait près de la fenêtre. Mais eux, ils avaient grandi. Les roses du toit étaient en fleurs. Ils s’assirent l’un près de l’autre, grands et pourtant enfants, enfants par le cœur. Et c’était l’été, le bel été chaud.',
          'Kay and Gerda left the palace hand in hand. Wherever they went, the wind grew calm and the sun shone. The reindeer was waiting and carried them back to the green country. When they came into the house, nothing had changed: the clock went tick-tock and Grandmother was reading by the window. But the two of them had grown. The roses on the roof were in bloom. They sat down side by side, grown up and yet children, children at heart. And it was summer, warm and lovely summer.',
          'Kay và Gerda nắm tay nhau rời lâu đài. Họ đi đến đâu, gió lặng và nắng lên đến đó. Tuần lộc đang chờ, đưa họ trở về miền đất xanh tươi. Bước vào nhà, mọi thứ vẫn như xưa: đồng hồ kêu tích tắc, bà ngồi đọc sách bên cửa sổ. Chỉ có hai người là đã lớn. Hoa hồng trên mái nhà nở rộ. Họ ngồi bên nhau, đã lớn mà vẫn là trẻ thơ, trẻ thơ trong trái tim. Và mùa hè đã đến, mùa hè ấm áp tươi đẹp.',
        ),
        pistes: T(
          ['Qu’est-ce qui a changé à leur retour ?', 'Que veut dire « rester enfant par le cœur » ?'],
          ['What has changed when they return?', 'What does it mean to be “a child at heart”?'],
          ['Khi trở về, điều gì đã thay đổi?', '“Trẻ thơ trong trái tim” nghĩa là gì?'],
        ),
        action: {
          label: T('Faire fleurir les roses', 'Make the roses bloom', 'Hoa hồng nở rộ'),
          aide: T('C’est l’été !', 'It is summer!', 'Mùa hè đến rồi!'),
        },
        decor: { ciel: 'jour', fond: ['ville-euro', 'collines'], sol: 'jardin' },
        elements: [
          { p: 'mamie', x: 180, y: 402, s: 0.8 },
          { t: 'rose', x: 290, y: 406, s: 1, fx: 'eleve' },
          { p: 'kay', x: 370, y: 404, s: 0.92, bras: 'tendu' },
          { p: 'gerda', x: 450, y: 404, s: 0.92 },
          { t: 'rose', x: 530, y: 406, s: 1, fx: 'eleve', d: 0.2, c: '#f08aa6' },
          { t: 'rose', x: 580, y: 408, s: 0.85, fx: 'eleve', d: 0.4, c: '#ffffff' },
          { t: 'renne', x: 654, y: 388, s: 0.62 },
          { t: 'coeur', x: 410, y: 280, s: 1, fx: 'apparait', d: 0.8, c: '#e2475f' },
        ],
      },
    ],
  });
})();
