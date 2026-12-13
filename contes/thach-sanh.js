// Thạch Sanh — Le bûcheron au grand cœur — The Kind-Hearted Woodcutter (conte populaire vietnamien)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'thach-sanh',
    groupe: 'viet',
    emoji: '🪕',
    couleur: '#5a6b3a',
    titre: T('Thạch Sanh, le bûcheron au grand cœur', 'Thạch Sanh, the Kind-Hearted Woodcutter', 'Thạch Sanh'),
    resume: T(
      'Un bûcheron honnête tue un serpent géant, sauve une princesse… mais un ami menteur lui vole sa gloire. Sa cithare magique dira la vérité.',
      'An honest woodcutter slays a giant snake and saves a princess… but a lying friend steals his glory. His magic lute will tell the truth.',
      'Chàng tiều phu thật thà diệt chằn tinh, cứu công chúa… nhưng bị Lý Thông cướp công. Tiếng đàn thần sẽ nói lên sự thật.',
    ),
    source: T('D’après le conte populaire vietnamien « Thạch Sanh ».', 'Adapted from the Vietnamese folk tale “Thạch Sanh”.', 'Phỏng theo truyện cổ tích Việt Nam.'),
    morale: T(
      'L’honnêteté et la bonté finissent toujours par triompher du mensonge. Et la vraie force, c’est aussi de savoir pardonner et de préférer la paix à la guerre.',
      'Honesty and kindness always triumph over lies in the end. And true strength also means knowing how to forgive and choosing peace over war.',
      'Ở hiền gặp lành, ác giả ác báo. Sức mạnh thật sự còn là lòng bao dung và yêu chuộng hòa bình.',
    ),
    persos: {
      thachSanh: { t: 'perso', habit: '#6b5a3a', bas: '#4a3426', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#4a3426', tient: 'baton' },
      lyThong: { t: 'perso', habit: '#8e3b5a', bas: '#4a1f2a', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#c9a227', ceinture: '#c9a227', barbe: '#1d1a14' },
      congChua: { t: 'perso', robe: true, habit: '#f6c6d8', robe2: '#fff0f6', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'tiare' },
      vua: { t: 'perso', habit: '#e7b928', bas: '#a37c12', coiffure: 'chignon', chapeau: 'mu-vua', barbe: '#e6e6e6', cheveux: '#e6e6e6', ceinture: '#c0392b' },
      linh: { t: 'perso', habit: '#5a5a62', bas: '#3a3a44', coiffure: 'court', chapeau: 'casque', tient: 'epee' },
      chan: { t: 'serpent', c: '#4a6a3a' },
      daiBang: { t: 'oiseau', c: '#6b4226', c2: '#c9a26a' },
    },
    scenes: [
      {
        id: 'gap-ly-thong',
        lieu: T('Sous le banian', 'Under the banyan tree', 'Gốc đa đầu làng'),
        titre: T('Deux frères de serment', 'Sworn brothers', 'Kết nghĩa anh em'),
        texte: T(
          'Thạch Sanh, bûcheron orphelin, rencontre Lý Thông, un marchand rusé qui devient son « frère ».',
          'Thạch Sanh, an orphan woodcutter, meets Lý Thông, a sly merchant who becomes his “brother”.',
          'Thạch Sanh mồ côi, sống bằng nghề đốn củi, gặp Lý Thông, một gã bán rượu gian xảo, và kết nghĩa anh em.',
        ),
        recit: T(
          'Thạch Sanh était un jeune bûcheron orphelin qui vivait seul sous un vieux banian. Il était fort, honnête et toujours prêt à aider. Un jour, un marchand de vin nommé Lý Thông passa par là. Voyant la force de Thạch Sanh, il pensa : « Ce garçon pourrait m’être très utile. » Il lui proposa de devenir son frère et de venir vivre chez lui. Thạch Sanh, heureux de ne plus être seul, accepta de bon cœur.',
          'Thạch Sanh was a young orphan woodcutter who lived alone under an old banyan tree. He was strong, honest and always ready to help. One day, a wine seller named Lý Thông came by. Seeing Thạch Sanh’s strength, he thought: “This boy could be very useful to me.” He offered to become his brother and invited him to live in his house. Thạch Sanh, happy not to be alone anymore, gladly agreed.',
          'Thạch Sanh mồ côi cha mẹ từ nhỏ, sống một mình trong túp lều dưới gốc đa, ngày ngày lên rừng đốn củi. Chàng khỏe mạnh, thật thà, luôn sẵn lòng giúp đỡ người khác. Một hôm, có gã bán rượu tên Lý Thông đi qua. Thấy Thạch Sanh khỏe mạnh, hắn nghĩ: “Thằng này có thể giúp được mình.” Hắn ngỏ ý kết nghĩa anh em và mời chàng về ở chung. Thạch Sanh mừng vì không còn cô đơn, vui vẻ nhận lời.',
        ),
        pistes: T(
          ['Comment vit Thạch Sanh ?', 'Pourquoi Lý Thông veut-il devenir son frère ?'],
          ['How does Thạch Sanh live?', 'Why does Lý Thông want to become his brother?'],
          ['Thạch Sanh sống thế nào?', 'Vì sao Lý Thông muốn kết nghĩa với Thạch Sanh?'],
        ),
        action: {
          label: T('Se serrer la main', 'Shake hands', 'Kết nghĩa anh em'),
          aide: T('Mais Lý Thông est-il sincère ?', 'But is Lý Thông sincere?', 'Nhưng Lý Thông có thật lòng?'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'arbre', k: 'da', x: 220, y: 398, s: 0.9 },
          { t: 'cabane', x: 140, y: 360, s: 0.6 },
          { p: 'thachSanh', x: 360, y: 404, s: 0.86, bras: 'tendu' },
          { p: 'lyThong', x: 470, y: 406, s: 0.82, bras: 'tendu' },
          { t: 'coeur', x: 410, y: 290, s: 0.9, fx: 'eleve' },
          { t: 'panier', x: 560, y: 410, s: 0.9 },
        ],
      },
      {
        id: 'diet-chan-tinh',
        lieu: T('Le temple de la montagne', 'The mountain temple', 'Miếu thờ trên núi'),
        titre: T('Le serpent géant', 'The giant snake', 'Diệt chằn tinh'),
        texte: T(
          'Lý Thông envoie Thạch Sanh à sa place affronter le serpent géant. Thạch Sanh le terrasse !',
          'Lý Thông sends Thạch Sanh in his place to face the giant snake. Thạch Sanh defeats it!',
          'Lý Thông lừa Thạch Sanh đi canh miếu thay mình. Thạch Sanh diệt được chằn tinh!',
        ),
        recit: T(
          'Dans la région, un serpent géant dévorait chaque année une personne. Cette année, c’était le tour de Lý Thông ! Lâche, il dit à Thạch Sanh : « Ce soir, c’est mon tour de garder le temple, mais j’ai du vin à préparer. Vas-y à ma place. » Thạch Sanh y alla sans se douter de rien. À minuit, le serpent surgit en sifflant. Thạch Sanh se battit avec courage, frappa de toutes ses forces avec sa hache et vainquit le monstre. Dans son repaire, il trouva un arc et des flèches d’or.',
          'In that region, a giant snake devoured one person every year. This year, it was Lý Thông’s turn! The coward said to Thạch Sanh: “Tonight it’s my turn to guard the temple, but I have wine to make. Go in my place.” Thạch Sanh went without suspecting anything. At midnight, the snake appeared, hissing. Thạch Sanh fought bravely, struck with all his might with his axe and defeated the monster. In its lair, he found a golden bow and arrows.',
          'Vùng ấy có con chằn tinh hung dữ, mỗi năm bắt dân nộp một người. Năm ấy đến lượt Lý Thông! Hắn hèn nhát, lừa Thạch Sanh: “Đêm nay đến phiên anh canh miếu, nhưng anh dở cất rượu, em đi thay anh nhé.” Thạch Sanh thật thà nhận lời. Nửa đêm, chằn tinh hiện ra, rít lên ghê rợn. Thạch Sanh dũng cảm chiến đấu, dùng búa đánh chết chằn tinh. Trong hang, chàng nhặt được bộ cung tên bằng vàng.',
        ),
        pistes: T(
          ['Pourquoi Lý Thông envoie-t-il Thạch Sanh ?', 'Que trouve Thạch Sanh dans le repaire ?'],
          ['Why does Lý Thông send Thạch Sanh?', 'What does Thạch Sanh find in the lair?'],
          ['Vì sao Lý Thông bảo Thạch Sanh đi thay?', 'Thạch Sanh tìm thấy gì trong hang chằn tinh?'],
        ),
        action: {
          label: T('Combattre le serpent', 'Fight the snake', 'Đánh chằn tinh'),
          aide: T('Le monstre est vaincu !', 'The monster is defeated!', 'Chằn tinh đã bị tiêu diệt!'),
        },
        decor: { ciel: 'nuit', fond: ['montagnes', 'foret'], sol: 'pierre' },
        elements: [
          { t: 'dinh', x: 160, y: 352, s: 0.6 },
          { p: 'chan', x: 470, y: 406, s: 1.2, fx: 'couche', d: 0.8, id: 'chan' },
          { p: 'thachSanh', x: 320, y: 404, s: 0.86, bras: 'haut', fx: 'saute' },
          { t: 'eclair', x: 400, y: 330, s: 0.4, fx: 'apparait', d: 0.4 },
          { t: 'etincelles', x: 440, y: 330, s: 1.5, fx: 'apparait', d: 0.6 },
          { t: 'or', x: 640, y: 414, s: 1, fx: 'brille', d: 1.2 },
        ],
      },
      {
        id: 'cuu-cong-chua',
        lieu: T('La grotte de l’aigle', 'The eagle’s cave', 'Hang đại bàng'),
        titre: T('La princesse enlevée', 'The kidnapped princess', 'Cứu công chúa'),
        texte: T(
          'Un aigle géant enlève la princesse. Thạch Sanh la sauve, mais Lý Thông l’enferme dans la grotte !',
          'A giant eagle carries off the princess. Thạch Sanh saves her, but Lý Thông traps him in the cave!',
          'Đại bàng khổng lồ bắt công chúa. Thạch Sanh cứu nàng, nhưng Lý Thông lấp cửa hang nhốt chàng lại!',
        ),
        recit: T(
          'Lý Thông raconta au roi que c’était lui qui avait tué le serpent, et il devint un grand seigneur. Peu après, un aigle géant enleva la princesse. Thạch Sanh tira une flèche d’or et blessa l’aigle, puis suivit les gouttes de sang jusqu’à une grotte profonde. Il descendit, combattit l’aigle et délivra la princesse. Mais quand elle fut remontée, Lý Thông fit boucher l’entrée de la grotte avec de gros rochers, pour garder toute la gloire pour lui.',
          'Lý Thông told the king that he had killed the snake, and he became a great lord. Soon after, a giant eagle carried off the princess. Thạch Sanh shot a golden arrow and wounded the eagle, then followed the drops of blood to a deep cave. He went down, fought the eagle and freed the princess. But once she had been pulled up, Lý Thông had the cave entrance blocked with big rocks, to keep all the glory for himself.',
          'Lý Thông mang đầu chằn tinh vào kinh, nhận là mình đã giết, được vua phong làm quận công. Ít lâu sau, công chúa bị đại bàng khổng lồ quắp đi. Thạch Sanh giương cung tên vàng bắn trúng cánh đại bàng, rồi lần theo vết máu đến một cái hang sâu. Chàng xuống hang, giết đại bàng và cứu công chúa. Nhưng khi công chúa vừa được kéo lên, Lý Thông sai quân lấp kín cửa hang để cướp công.',
        ),
        pistes: T(
          ['Comment Thạch Sanh retrouve-t-il la grotte ?', 'Que fait Lý Thông, encore une fois ?'],
          ['How does Thạch Sanh find the cave?', 'What does Lý Thông do, once again?'],
          ['Thạch Sanh tìm ra hang đại bàng nhờ đâu?', 'Lý Thông lại làm điều gì xấu?'],
        ),
        action: {
          label: T('Tirer la flèche d’or', 'Shoot the golden arrow', 'Bắn tên vàng'),
          aide: T('L’aigle lâche la princesse !', 'The eagle drops the princess!', 'Đại bàng buông công chúa!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes'], sol: 'pierre' },
        elements: [
          { p: 'daiBang', x: 480, y: 230, s: 1.2, fx: 'vole-d', d: 0.4, anim: 'plane', id: 'daiBang' },
          { p: 'congChua', x: 460, y: 270, s: 0.5, fx: 'tombe', d: 0.6, bouche: 'o' },
          { p: 'thachSanh', x: 260, y: 404, s: 0.86, bras: 'haut' },
          { t: 'etincelles', x: 380, y: 290, s: 1.2, fx: 'apparait', d: 0.2, c: '#ffe26b' },
          { t: 'rocher', x: 620, y: 412, s: 1.3, c: '#7a7068' },
          { p: 'lyThong', x: 640, y: 404, s: 0.78, fx: 'apparait', d: 1.6 },
        ],
      },
      {
        id: 'tieng-dan',
        lieu: T('La prison du palais', 'The palace prison', 'Ngục tối'),
        titre: T('La cithare magique', 'The magic lute', 'Tiếng đàn thần'),
        texte: T(
          'Prisonnier, Thạch Sanh joue de sa cithare. La musique dit toute la vérité à la princesse.',
          'In prison, Thạch Sanh plays his lute. The music tells the princess the whole truth.',
          'Bị giam trong ngục, Thạch Sanh gảy đàn. Tiếng đàn kể hết sự thật cho công chúa nghe.',
        ),
        recit: T(
          'Au fond de la grotte, Thạch Sanh délivra un prince prisonnier, le fils du Roi des Eaux, qui lui offrit une cithare magique. Mais à peine sorti, Thạch Sanh fut accusé d’un vol qu’il n’avait pas commis et jeté en prison. Depuis son retour, la princesse ne parlait plus et ne souriait plus. Dans sa cellule, Thạch Sanh prit sa cithare et joua. La musique chantait : « Toi qui as sauvé la princesse, pourquoi es-tu en prison ? Toi qui as menti, pourquoi es-tu seigneur ? » En l’entendant, la princesse se mit à rire et à parler, et elle courut tout raconter au roi.',
          'At the bottom of the cave, Thạch Sanh freed an imprisoned prince, the son of the King of the Waters, who gave him a magic lute. But hardly was he out when Thạch Sanh was accused of a theft he had not committed and thrown into prison. Since her return, the princess had stopped speaking and smiling. In his cell, Thạch Sanh took his lute and played. The music sang: “You who saved the princess, why are you in prison? You who lied, why are you a lord?” Hearing it, the princess began to laugh and speak again, and she ran to tell the king everything.',
          'Dưới hang, Thạch Sanh còn cứu được thái tử con vua Thủy Tề, được tặng một cây đàn thần. Nhưng chàng vừa về đã bị hồn chằn tinh và đại bàng hãm hại, bị bắt giam vào ngục. Từ khi được cứu về, công chúa không nói không cười. Trong ngục, Thạch Sanh lấy đàn ra gảy. Tiếng đàn vang lên: “Đàn kêu tích tịch tình tang, ai mang công chúa dưới hang trở về? Ai đem phụ nghĩa vong ân?” Nghe tiếng đàn, công chúa bỗng cười nói trở lại, liền xin vua cha cho gặp người gảy đàn.',
        ),
        pistes: T(
          ['D’où vient la cithare magique ?', 'Que raconte la musique ?'],
          ['Where does the magic lute come from?', 'What does the music tell?'],
          ['Cây đàn thần từ đâu mà có?', 'Tiếng đàn đã nói lên điều gì?'],
        ),
        action: {
          label: T('Jouer de la cithare', 'Play the lute', 'Gảy đàn'),
          aide: T('La princesse sourit enfin !', 'The princess smiles at last!', 'Công chúa cười trở lại!'),
        },
        decor: { ciel: 'nuit', fond: [{ t: 'interieur', c: '#9a9088' }], sol: 'pierre' },
        elements: [
          { t: 'cage', x: 260, y: 414, s: 1.8 },
          { p: 'thachSanh', x: 260, y: 406, s: 0.78, tient: null, bras: 'tendu' },
          { t: 'dan', x: 280, y: 370, s: 0.8, fx: 'tremble' },
          { t: 'notes', x: 380, y: 300, s: 1.3, fx: 'apparait', id: 'notes' },
          { p: 'congChua', x: 540, y: 406, s: 0.82, fx: 'saute', d: 1 },
          { p: 'vua', x: 640, y: 404, s: 0.84, fx: 'apparait', d: 1.4 },
          { t: 'fenetre', x: 420, y: 300, s: 0.7, lune: true },
        ],
      },
      {
        id: 'nieu-com',
        lieu: T('La frontière', 'The border', 'Biên cương'),
        titre: T('La marmite inépuisable', 'The never-empty pot', 'Niêu cơm thần'),
        texte: T(
          'Thạch Sanh épouse la princesse. Avec sa marmite magique, il nourrit les armées ennemies… qui repartent en paix.',
          'Thạch Sanh marries the princess. With his magic pot, he feeds the enemy armies… who leave in peace.',
          'Thạch Sanh cưới công chúa. Với niêu cơm thần, chàng mời quân giặc ăn no… rồi họ rút về trong hòa bình.',
        ),
        recit: T(
          'La vérité éclata. Le roi voulut punir Lý Thông, mais Thạch Sanh, au grand cœur, lui pardonna et le laissa rentrer chez lui. Il épousa la princesse. Furieux de ne pas avoir obtenu sa main, les princes de dix-huit pays voisins vinrent attaquer avec leurs armées. Thạch Sanh prit sa cithare et joua : la musique fit tomber les armes des soldats. Puis il leur offrit à manger dans une toute petite marmite de riz. Les soldats se moquèrent, mais la marmite ne se vida jamais ! Touchés par tant de bonté, ils rentrèrent chez eux, et la paix revint.',
          'The truth came out. The king wanted to punish Lý Thông, but kind-hearted Thạch Sanh forgave him and let him go home. He married the princess. Angry at not winning her hand, the princes of eighteen neighbouring countries came to attack with their armies. Thạch Sanh took his lute and played: the music made the soldiers drop their weapons. Then he offered them food from a tiny pot of rice. The soldiers laughed, but the pot never ran empty! Moved by such kindness, they went home, and peace returned.',
          'Sự thật được phơi bày. Vua định trị tội Lý Thông, nhưng Thạch Sanh bao dung tha cho hắn về quê. Chàng cưới công chúa. Hoàng tử mười tám nước chư hầu tức giận vì bị từ hôn, kéo quân sang đánh. Thạch Sanh lấy đàn ra gảy, tiếng đàn khiến quân giặc bủn rủn tay chân, không còn muốn đánh nhau. Chàng sai dọn một niêu cơm tí xíu mời quân sĩ. Họ cười chê, nhưng ăn mãi, ăn mãi mà niêu cơm vẫn đầy! Cảm phục lòng tốt của Thạch Sanh, quân sĩ mười tám nước kéo nhau về, đất nước lại thái bình.',
        ),
        pistes: T(
          ['Pourquoi Thạch Sanh pardonne-t-il à Lý Thông ?', 'Comment arrête-t-il la guerre sans combattre ?'],
          ['Why does Thạch Sanh forgive Lý Thông?', 'How does he stop the war without fighting?'],
          ['Vì sao Thạch Sanh tha cho Lý Thông?', 'Thạch Sanh đã dẹp giặc mà không cần đánh như thế nào?'],
        ),
        action: {
          label: T('Servir le riz', 'Serve the rice', 'Mời cơm'),
          aide: T('La marmite reste toujours pleine !', 'The pot always stays full!', 'Niêu cơm ăn mãi không hết!'),
        },
        decor: { ciel: 'aube', fond: ['montagnes', 'rizieres'], sol: 'herbe' },
        elements: [
          { t: 'marmite', x: 400, y: 412, s: 0.6, fx: 'brille', id: 'nieu' },
          { t: 'etincelles', x: 400, y: 370, s: 1.2, fx: 'apparait', d: 0.3 },
          { p: 'thachSanh', x: 300, y: 404, s: 0.86, chapeau: 'mu-vua', tient: null, bras: 'tendu' },
          { p: 'congChua', x: 220, y: 406, s: 0.8 },
          { p: 'linh', x: 520, y: 406, s: 0.78, bras: 'haut', fx: 'saute', d: 0.6 },
          { p: 'linh', x: 600, y: 408, s: 0.76, tient: null, fx: 'saute', d: 0.8 },
          { p: 'linh', x: 670, y: 410, s: 0.74, fx: 'saute', d: 1 },
          { t: 'notes', x: 300, y: 300, s: 1, fx: 'apparait', d: 0.4 },
        ],
      },
    ],
  });
})();
