// Les Musiciens de Brême — The Bremen Town Musicians — Những nhạc sĩ thành Bremen (Grimm, 1819) — style papier découpé
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'musiciens-breme',
    groupe: 'monde',
    style: 'papier',
    emoji: '🎶',
    couleur: '#b8703a',
    titre: T('Les Musiciens de Brême', 'The Bremen Town Musicians', 'Những nhạc sĩ thành Bremen'),
    resume: T(
      'Un âne, un chien, un chat et un coq, trop vieux pour leurs maîtres, partent devenir musiciens… et font fuir une bande de voleurs !',
      'A donkey, a dog, a cat and a rooster, too old for their masters, set off to become musicians… and scare away a gang of robbers!',
      'Lừa, chó, mèo và gà trống bị chủ chê già, rủ nhau đi làm nhạc sĩ… và đuổi được cả một bọn cướp!',
    ),
    source: T('D’après « Les Musiciens de Brême » des frères Grimm (1819).', 'Adapted from “The Bremen Town Musicians” by the Brothers Grimm (1819).', 'Phỏng theo “Những nhạc sĩ thành Bremen” của anh em Grimm (1819).'),
    morale: T(
      'On n’est jamais trop vieux pour commencer une nouvelle vie. Et ce qu’on ne peut pas faire seul, on le réussit à plusieurs.',
      'You are never too old to start a new life. And what you cannot do alone, you can do together.',
      'Không bao giờ là quá già để bắt đầu một cuộc sống mới. Việc một mình không làm nổi, cùng nhau sẽ làm được.',
    ),
    persos: {
      ane: { t: 'ane' },
      chien: { t: 'chien' },
      chat: { t: 'minet' },
      coq: { t: 'coq' },
      meunier: { t: 'perso', habit: '#d9c9a0', bas: '#8a6a44', coiffure: 'court', cheveux: '#8a5a33', chapeau: 'bonnet', bonnet: '#f3efe4', barbe: '#8a5a33' },
      voleur: { t: 'perso', habit: '#4a4a5c', bas: '#2a2a38', coiffure: 'court', cheveux: '#1d1a14', chapeau: 'capuche', capuche: '#3a3a4a', bouche: 'o' },
      voleur2: { t: 'perso', habit: '#6b3a3a', bas: '#3a2222', coiffure: 'touffe', cheveux: '#5b2a1a', barbe: '#5b2a1a', bouche: 'o' },
    },
    scenes: [
      {
        id: 'l-ane',
        lieu: T('Le moulin', 'The mill', 'Cối xay'),
        titre: T('L’âne s’en va', 'The donkey sets off', 'Chú lừa ra đi'),
        texte: T(
          'Trop vieux pour porter les sacs, l’âne quitte son maître : « Je serai musicien à Brême ! »',
          'Too old to carry sacks, the donkey leaves his master: “I’ll be a musician in Bremen!”',
          'Già rồi, không vác nổi bao bột, lừa rời bỏ ông chủ: “Mình sẽ làm nhạc sĩ ở Bremen!”',
        ),
        recit: T(
          'Il était une fois un âne qui, pendant de longues années, avait porté des sacs de farine au moulin. Mais ses forces diminuaient, et son maître voulait se débarrasser de lui. L’âne comprit que le vent tournait. Il se sauva et prit la route de Brême. « Là-bas, pensa-t-il, je pourrai devenir musicien ! Ma voix est puissante, et je sais taper du sabot. » Et il partit, les oreilles bien droites, en chantant : « Hi-han ! »',
          'Once upon a time there was a donkey who, for many long years, had carried sacks of flour to the mill. But his strength was failing, and his master wanted to get rid of him. The donkey felt which way the wind was blowing. He ran away and took the road to Bremen. “There,” he thought, “I can become a musician! My voice is strong, and I can stamp my hooves.” And off he went, ears held high, singing: “Hee-haw!”',
          'Ngày xưa, có một chú lừa bao năm ròng chở bao bột đến cối xay. Nhưng sức lừa ngày một yếu, và ông chủ muốn tống khứ nó đi. Lừa hiểu chuyện chẳng lành. Nó bỏ trốn, lên đường đi Bremen. “Đến đó, lừa nghĩ, mình có thể làm nhạc sĩ! Giọng mình khỏe, lại biết gõ móng nữa.” Thế là lừa lên đường, hai tai vểnh cao, vừa đi vừa hát: “Hí ha!”',
        ),
        pistes: T(
          ['Pourquoi l’âne quitte-t-il son maître ?', 'Quel instrument l’âne pourrait-il jouer ?'],
          ['Why does the donkey leave his master?', 'Which instrument could the donkey play?'],
          ['Vì sao lừa rời bỏ ông chủ?', 'Theo em, lừa có thể chơi nhạc cụ gì?'],
        ),
        action: {
          label: T('En route pour Brême', 'Off to Bremen', 'Lên đường đi Bremen'),
          aide: T('Hi-han ! Adieu, les sacs !', 'Hee-haw! Goodbye, sacks!', 'Hí ha! Tạm biệt bao bột!'),
        },
        decor: { ciel: 'aube', fond: ['collines'], sol: 'herbe' },
        elements: [
          { t: 'tour', x: 170, y: 372, s: 0.62 },
          { p: 'meunier', x: 260, y: 402, s: 0.86, bras: 'haut' },
          { t: 'sac', x: 210, y: 410, s: 0.9 },
          { t: 'arbre', x: 660, y: 366, s: 0.66, c: '#d98a3c' },
          { p: 'ane', x: 350, y: 406, s: 1, f: 1, fx: 'marche-d', id: 'ane' },
          { t: 'notes', x: 500, y: 270, s: 1.2, c: '#b8453a', fx: 'apparait', d: 0.4 },
        ],
      },
      {
        id: 'les-amis',
        lieu: T('La route de Brême', 'The road to Bremen', 'Đường đến Bremen'),
        titre: T('Quatre amis', 'Four friends', 'Bốn người bạn'),
        texte: T(
          'En chemin, l’âne rencontre un vieux chien, un vieux chat et un coq. « Venez avec moi ! »',
          'On the way, the donkey meets an old dog, an old cat and a rooster. “Come with me!”',
          'Dọc đường, lừa gặp một chú chó già, một chú mèo già và một chú gà trống. “Đi với mình nhé!”',
        ),
        recit: T(
          'Au bord de la route, un vieux chien haletait. « Je ne cours plus assez vite, mon maître ne veut plus de moi. » « Viens à Brême, dit l’âne, tu joueras des timbales ! » Plus loin, un chat faisait une mine de trois jours de pluie. « Mes dents sont usées, je préfère le feu aux souris. » « Viens aussi, tu connais la musique de nuit ! » Enfin, sur un portail, un coq criait de toutes ses forces : la cuisinière voulait en faire une soupe ! « Suis-nous, Crête-Rouge ! On trouve toujours mieux que la mort. » Et les quatre partirent ensemble.',
          'By the roadside, an old dog lay panting. “I can’t run fast enough any more, my master doesn’t want me.” “Come to Bremen,” said the donkey, “you’ll play the kettledrums!” Further on sat a cat with a face like three days of rain. “My teeth are worn, I’d rather sit by the fire than chase mice.” “Come along, you know all about night music!” At last, on a gate, a rooster was crowing with all his might: the cook wanted to make soup of him! “Follow us, Red-Comb! There’s always something better than death.” And the four set off together.',
          'Bên đường, một chú chó già nằm thở dốc. “Tôi chạy không nhanh nữa, ông chủ chẳng cần tôi.” “Đến Bremen đi, lừa bảo, cậu sẽ đánh trống!” Đi một quãng, họ gặp chú mèo mặt ủ rũ như trời mưa ba ngày. “Răng tôi mòn rồi, tôi thích nằm bên lửa hơn bắt chuột.” “Đi luôn, cậu rành nhạc đêm mà!” Sau cùng, trên cổng, một chú gà trống gáy khản cả giọng: bà bếp định nấu cháo chú! “Theo bọn mình đi, Mào Đỏ! Thế nào cũng tìm được chỗ tốt hơn cái chết.” Thế là cả bốn cùng lên đường.',
        ),
        pistes: T(
          ['Quel est le problème de chaque animal ?', 'Qu’est-ce qu’ils ont en commun ?'],
          ['What is each animal’s problem?', 'What do they have in common?'],
          ['Mỗi con vật gặp chuyện gì?', 'Chúng có điểm gì giống nhau?'],
        ),
        action: {
          label: T('Former l’orchestre', 'Form the band', 'Lập ban nhạc'),
          aide: T('Un, deux, trois, quatre !', 'One, two, three, four!', 'Một, hai, ba, bốn!'),
        },
        decor: { ciel: 'jour', fond: ['montagnes', 'collines'], sol: 'herbe' },
        elements: [
          { p: 'ane', x: 230, y: 404, s: 0.95, f: 1, fx: 'saute' },
          { p: 'chien', x: 370, y: 408, s: 0.95, f: 1, fx: 'arrive-d', d: 0.2 },
          { p: 'chat', x: 490, y: 408, s: 1, fx: 'arrive-d', d: 0.6 },
          { t: 'panier', x: 600, y: 410, s: 1.2 },
          { p: 'coq', x: 600, y: 386, s: 1.2, fx: 'arrive-d', d: 1 },
          { t: 'notes', x: 420, y: 270, s: 1.2, c: '#b8453a', fx: 'apparait', d: 1.6 },
        ],
      },
      {
        id: 'la-lumiere',
        lieu: T('La maison dans la forêt', 'The house in the forest', 'Ngôi nhà trong rừng'),
        titre: T('Une lumière dans la nuit', 'A light in the night', 'Ánh đèn trong đêm'),
        texte: T(
          'La nuit tombe. Par la fenêtre d’une maison, l’âne voit des voleurs assis à une table bien garnie.',
          'Night falls. Through the window of a house, the donkey sees robbers sitting at a table full of food.',
          'Đêm xuống. Qua cửa sổ một ngôi nhà, lừa thấy bọn cướp đang ngồi bên bàn đầy thức ăn.',
        ),
        recit: T(
          'Brême était trop loin pour un seul jour. Le soir, les amis s’arrêtèrent dans une forêt. Du haut d’un arbre, le coq aperçut une petite lumière. Ils marchèrent vers elle et trouvèrent une maison bien éclairée. L’âne, le plus grand, regarda par la fenêtre. « Que vois-tu ? » demanda le coq. « Une table couverte de bonnes choses, et des voleurs qui se régalent ! » « Voilà ce qu’il nous faudrait ! » soupira le chat. Alors ils se mirent à chuchoter et préparèrent un plan.',
          'Bremen was too far for a single day. In the evening, the friends stopped in a forest. From the top of a tree, the rooster spotted a little light. They walked towards it and found a brightly lit house. The donkey, the tallest, looked in at the window. “What do you see?” asked the rooster. “A table covered with good things, and robbers enjoying themselves!” “That’s just what we need!” sighed the cat. So they began to whisper, and made a plan.',
          'Bremen xa quá, một ngày không tới nổi. Chiều tối, bốn bạn dừng chân trong rừng. Từ trên ngọn cây, gà trống thấy một đốm sáng nhỏ. Họ đi về phía ấy và gặp một ngôi nhà sáng trưng. Lừa cao nhất, ghé mắt nhìn qua cửa sổ. “Cậu thấy gì?” gà hỏi. “Một bàn đầy món ngon, và bọn cướp đang chén no nê!” “Đúng thứ bọn mình cần!” mèo thở dài. Thế là họ thì thầm bàn mưu tính kế.',
        ),
        pistes: T(
          ['Qui voit la lumière en premier ?', 'Quel plan inventerais-tu à leur place ?'],
          ['Who sees the light first?', 'What plan would you make in their place?'],
          ['Ai thấy ánh đèn đầu tiên?', 'Nếu là em, em sẽ nghĩ ra kế gì?'],
        ),
        action: {
          label: T('Regarder par la fenêtre', 'Peek through the window', 'Nhìn qua cửa sổ'),
          aide: T('Chut… pas un bruit !', 'Shh… not a sound!', 'Suỵt… khẽ thôi!'),
        },
        decor: { ciel: 'nuit', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'chaumiere', x: 550, y: 376, s: 1.15, lumiere: true, fx: 'brille' },
          { p: 'ane', x: 380, y: 408, s: 0.88, f: 1 },
          { p: 'chien', x: 260, y: 410, s: 0.8, f: 1 },
          { p: 'chat', x: 170, y: 410, s: 0.8, f: 1 },
          { p: 'coq', x: 372, y: 340, s: 0.85, f: 1, fx: 'saute' },
          { t: 'bulle', x: 260, y: 256, txt: T('Chut !', 'Shh!', 'Suỵt!'), fx: 'apparait', d: 0.6 },
        ],
      },
      {
        id: 'le-concert',
        lieu: T('Devant la fenêtre', 'At the window', 'Trước cửa sổ'),
        titre: T('Le grand concert', 'The great concert', 'Buổi hòa nhạc'),
        texte: T(
          'L’un sur l’autre, ils chantent tous ensemble : hi-han ! ouaf ! miaou ! cocorico ! Les voleurs s’enfuient !',
          'One on top of the other, they all sing at once: hee-haw! woof! meow! cock-a-doodle-doo! The robbers flee!',
          'Con nọ đứng trên lưng con kia, cả bốn cùng hát: hí ha! gâu gâu! meo meo! ò ó o! Bọn cướp bỏ chạy!',
        ),
        recit: T(
          'L’âne posa ses sabots sur le bord de la fenêtre. Le chien sauta sur le dos de l’âne, le chat grimpa sur le chien, et le coq se percha sur la tête du chat. Au signal, ils commencèrent leur musique : l’âne se mit à braire, le chien à aboyer, le chat à miauler et le coq à chanter. Puis, patatras ! ils sautèrent par la fenêtre, et les vitres volèrent en éclats. Les voleurs crurent voir un fantôme à quatre têtes ! Ils s’enfuirent dans la forêt, morts de peur. Les quatre amis se mirent à table et mangèrent de bon appétit.',
          'The donkey put his hooves on the window ledge. The dog jumped on the donkey’s back, the cat climbed on the dog, and the rooster perched on the cat’s head. At the signal, they struck up their music: the donkey brayed, the dog barked, the cat meowed and the rooster crowed. Then, crash! they burst through the window, and the panes flew to pieces. The robbers thought they saw a ghost with four heads! They fled into the forest, scared to death. The four friends sat down at the table and ate their fill.',
          'Lừa đặt hai móng trước lên bệ cửa sổ. Chó nhảy lên lưng lừa, mèo leo lên lưng chó, còn gà trống đậu trên đầu mèo. Theo hiệu lệnh, cả bọn cùng cất tiếng: lừa hí, chó sủa, mèo kêu, gà gáy. Rồi, loảng xoảng! chúng nhảy ào qua cửa sổ, kính vỡ tan tành. Bọn cướp tưởng gặp con ma bốn đầu! Chúng chạy tuốt vào rừng, sợ mất mật. Bốn người bạn ngồi vào bàn, ăn một bữa thật ngon.',
        ),
        pistes: T(
          ['Dans quel ordre les animaux montent-ils ?', 'Que croient voir les voleurs ?'],
          ['In what order do the animals climb up?', 'What do the robbers think they see?'],
          ['Các con vật đứng chồng lên nhau theo thứ tự nào?', 'Bọn cướp tưởng mình thấy gì?'],
        ),
        action: {
          label: T('Musique !', 'Music!', 'Nhạc lên!'),
          aide: T('Hi-han ! Ouaf ! Miaou ! Cocorico !', 'Hee-haw! Woof! Meow! Cock-a-doodle-doo!', 'Hí ha! Gâu! Meo! Ò ó o!'),
        },
        decor: { ciel: 'nuit', fond: ['foret'], sol: 'herbe', cadre: 'feuilles' },
        elements: [
          { p: 'ane', x: 250, y: 408, s: 1.15, f: 1, fx: 'tremble' },
          { p: 'chien', x: 246, y: 332, s: 0.78, f: 1, fx: 'tremble', d: 0.1 },
          { p: 'chat', x: 246, y: 272, s: 0.62, f: 1, fx: 'tremble', d: 0.2 },
          { p: 'coq', x: 252, y: 226, s: 0.85, f: 1, fx: 'tremble', d: 0.3 },
          { t: 'notes', x: 370, y: 240, s: 1.6, fx: 'apparait' },
          { t: 'notes', x: 420, y: 300, s: 1.2, c: '#ff9ab0', fx: 'apparait', d: 0.3 },
          { p: 'voleur', x: 520, y: 404, s: 0.86, bras: 'haut', fx: 'marche-d', d: 0.7 },
          { p: 'voleur2', x: 610, y: 406, s: 0.86, bras: 'haut', fx: 'marche-d', d: 0.5 },
        ],
      },
      {
        id: 'la-maison',
        lieu: T('La maison des musiciens', 'The musicians’ house', 'Ngôi nhà của các nhạc sĩ'),
        titre: T('On est si bien ici !', 'It’s so nice here!', 'Ở đây thích quá!'),
        texte: T(
          'Un voleur revient dans le noir : griffé, mordu, frappé ! Les amis gardent la maison pour toujours.',
          'A robber comes back in the dark: scratched, bitten, kicked! The friends keep the house for ever.',
          'Một tên cướp quay lại trong bóng tối: bị cào, bị cắn, bị đá! Bốn bạn ở lại ngôi nhà mãi mãi.',
        ),
        recit: T(
          'À minuit, un voleur revint à pas de loup. Il prit les yeux brillants du chat pour des braises et s’approcha avec une allumette. Le chat lui griffa le visage ! Il courut vers la porte, et le chien lui mordit la jambe. Dans la cour, l’âne lui donna un bon coup de sabot, et le coq cria : « Cocorico ! » Le voleur courut raconter à son chef : « Il y a là une sorcière aux ongles pointus, un homme avec un couteau, un monstre avec un bâton, et sur le toit un juge qui crie : Amenez-moi le coquin ! » Les voleurs ne revinrent jamais. Et les quatre musiciens se trouvèrent si bien dans la maison qu’ils y restèrent.',
          'At midnight, one robber crept back. He took the cat’s shining eyes for glowing coals and came close with a match. The cat scratched his face! He ran for the door, and the dog bit his leg. In the yard, the donkey gave him a good kick, and the rooster cried: “Cock-a-doodle-doo!” The robber ran to tell his chief: “There’s a witch in there with sharp nails, a man with a knife, a monster with a club, and on the roof a judge who shouts: Bring me the rascal!” The robbers never came back. And the four musicians liked the house so much that they stayed there.',
          'Nửa đêm, một tên cướp rón rén quay lại. Hắn tưởng đôi mắt sáng của mèo là than hồng, bèn đưa que diêm lại gần. Mèo cào vào mặt hắn! Hắn chạy ra cửa thì chó cắn vào chân. Ra đến sân, lừa đá cho một phát, còn gà trống gáy vang: “Ò ó o!” Tên cướp chạy về kể với tướng cướp: “Trong đó có mụ phù thủy móng nhọn hoắt, một gã cầm dao, một con quái vật cầm chùy, trên mái nhà lại có quan tòa hét: Giải thằng gian lại đây!” Bọn cướp không bao giờ dám trở lại. Còn bốn nhạc sĩ thấy ngôi nhà thích quá nên ở luôn đó.',
        ),
        pistes: T(
          ['Qui sont vraiment la sorcière, l’homme au couteau et le monstre ?', 'Les amis sont-ils allés jusqu’à Brême ?'],
          ['Who are the witch, the man with the knife and the monster really?', 'Did the friends ever reach Bremen?'],
          ['Mụ phù thủy, gã cầm dao và con quái vật thật ra là ai?', 'Bốn bạn có đến được Bremen không?'],
        ),
        action: {
          label: T('Fêter la nouvelle maison', 'Celebrate the new home', 'Mừng nhà mới'),
          aide: T('Et la musique continue !', 'And the music goes on!', 'Và âm nhạc vẫn vang lên!'),
        },
        decor: { ciel: 'jour', fond: ['foret', 'collines'], sol: 'jardin' },
        elements: [
          { t: 'chaumiere', x: 400, y: 362, s: 1.1, lumiere: true },
          { p: 'coq', x: 400, y: 244, s: 1.1, fx: 'saute' },
          { p: 'ane', x: 200, y: 406, s: 0.88, f: 1, fx: 'saute', d: 0.1 },
          { p: 'chien', x: 560, y: 408, s: 0.88, fx: 'saute', d: 0.2 },
          { p: 'chat', x: 330, y: 412, s: 0.85, fx: 'saute', d: 0.3 },
          { t: 'notes', x: 290, y: 250, s: 1.2, c: '#b8453a', fx: 'apparait' },
          { t: 'notes', x: 540, y: 250, s: 1.2, c: '#3f7d6a', fx: 'apparait', d: 0.3 },
          { t: 'fleurs', x: 650, y: 412, s: 1 },
        ],
      },
    ],
  });
})();
