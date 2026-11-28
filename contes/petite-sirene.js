// La Petite Sirène — The Little Mermaid — Nàng tiên cá (d'après Hans Christian Andersen, 1837)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'petite-sirene',
    groupe: 'monde',
    emoji: '🧜',
    couleur: '#2f8a9a',
    titre: T('La Petite Sirène', 'The Little Mermaid', 'Nàng tiên cá'),
    resume: T(
      'Au fond de la mer, une sirène rêve du monde des humains… et donne sa voix pour y vivre.',
      'Deep under the sea, a mermaid dreams of the human world… and gives up her voice to live there.',
      'Dưới đáy biển sâu, nàng tiên cá mơ về thế giới loài người… và đánh đổi giọng hát để được lên bờ.',
    ),
    source: T('D’après le conte de Hans Christian Andersen (1837).', 'Adapted from the tale by Hans Christian Andersen (1837).', 'Phỏng theo truyện của Hans Christian Andersen (1837).'),
    morale: T(
      'La petite sirène n’obtient pas ce qu’elle désirait, mais elle choisit de ne faire de mal à personne. Son cœur généreux lui ouvre un nouveau chemin : aimer, c’est vouloir le bonheur de l’autre.',
      'The little mermaid does not get what she wished for, but she chooses to harm no one. Her generous heart opens a new path for her: to love is to want the other person’s happiness.',
      'Nàng tiên cá không có được điều mình mong ước, nhưng nàng chọn không làm hại ai. Tấm lòng cao thượng mở ra cho nàng một con đường mới: yêu thương là mong người kia được hạnh phúc.',
    ),
    persos: {
      sirene: { t: 'perso', queue: '#2fb59a', habit: '#9be3d3', coiffure: 'sirene', cheveux: '#e8743b', chapeau: 'fleur' },
      humaine: { t: 'perso', robe: true, habit: '#bfe6f0', robe2: '#e6f8fb', coiffure: 'sirene', cheveux: '#e8743b', chapeau: 'fleur' },
      soeur: { t: 'perso', queue: '#6a7fe0', habit: '#c4cdf7', coiffure: 'long', cheveux: '#f2d34a' },
      prince: { t: 'perso', habit: '#f2f2f2', bas: '#2f4fa0', cape: '#2f4fa0', coiffure: 'court', cheveux: '#1a1414', ceinture: '#e8b93b' },
      sorciere: { t: 'perso', queue: '#5b3a6b', habit: '#3d2f4a', coiffure: 'long', cheveux: '#d9d9d9', bras: 'tendu' },
      fiancee: { t: 'perso', robe: true, habit: '#f6f0e6', robe2: '#ffffff', coiffure: 'chignon', cheveux: '#3b2a20', chapeau: 'voile' },
    },
    scenes: [
      {
        id: 'fond-de-la-mer',
        lieu: T('Le royaume sous la mer', 'The kingdom under the sea', 'Vương quốc dưới đáy biển'),
        titre: T('Au fond de la mer', 'At the bottom of the sea', 'Dưới đáy biển sâu'),
        texte: T(
          'La plus jeune des six sœurs sirènes rêve de monter à la surface pour voir le monde des humains.',
          'The youngest of six mermaid sisters dreams of rising to the surface to see the human world.',
          'Cô út trong sáu chị em tiên cá ước mơ được ngoi lên mặt nước để ngắm thế giới loài người.',
        ),
        recit: T(
          'Loin, très loin dans la mer, là où l’eau est bleue comme un bleuet, vivait le roi de la mer avec ses six filles. La plus jeune avait la peau douce comme une feuille de rose et les yeux bleus comme la mer profonde. Elle aimait plus que tout écouter sa grand-mère parler des navires, des villes et des humains. « À quinze ans, tu pourras monter à la surface », lui disait-on. Chaque soir, elle regardait la lumière qui tombait d’en haut, et elle attendait.',
          'Far, far out at sea, where the water is as blue as a cornflower, lived the sea king with his six daughters. The youngest had skin as soft as a rose petal and eyes as blue as the deep sea. More than anything, she loved to hear her grandmother talk about ships, towns and humans. “When you are fifteen, you may go up to the surface,” they told her. Every evening she gazed at the light falling from above, and she waited.',
          'Xa thật xa ngoài khơi, nơi nước biển xanh như hoa thanh cúc, có vua biển sống cùng sáu cô con gái. Cô út có làn da mịn như cánh hồng, đôi mắt xanh như biển sâu. Cô thích nhất là nghe bà kể chuyện về tàu thuyền, phố xá và loài người. “Khi tròn mười lăm tuổi, cháu sẽ được ngoi lên mặt nước”, mọi người bảo cô. Tối nào cô cũng ngước nhìn ánh sáng rọi xuống từ phía trên và chờ đợi.',
        ),
        pistes: T(
          ['De quoi rêve la petite sirène ?', 'À quel âge peut-on monter à la surface ?'],
          ['What does the little mermaid dream of?', 'At what age can they go up to the surface?'],
          ['Nàng tiên cá út mơ ước điều gì?', 'Đến bao nhiêu tuổi thì được ngoi lên mặt nước?'],
        ),
        action: {
          label: T('Nager avec les poissons', 'Swim with the fish', 'Bơi cùng đàn cá'),
          aide: T('Touche la petite sirène.', 'Touch the little mermaid.', 'Chạm vào nàng tiên cá.'),
        },
        decor: { ciel: 'mer', fond: ['fond-marin'], sol: 'fond' },
        elements: [
          { t: 'rocher', x: 160, y: 396, s: 1.2, c: '#7a7f9a' },
          { t: 'algue', x: 640, y: 410, s: 1, h: 140 },
          { t: 'algue', x: 670, y: 410, s: 0.8, c: '#3fb58a' },
          { p: 'soeur', x: 230, y: 330, s: 0.85, anim: 'flotte' },
          { p: 'sirene', x: 400, y: 360, s: 1, anim: 'flotte', fx: 'saute' },
          { t: 'poisson', x: 520, y: 260, s: 1.1, c: '#f2c230' },
          { t: 'poisson', x: 560, y: 300, s: 0.8, c: '#ff7a5a' },
          { t: 'poisson', x: 300, y: 240, s: 0.9, c: '#a0e0ff', f: 1, fx: 'nage-d' },
          { t: 'coffre', x: 520, y: 408, s: 1, fx: 'brille' },
        ],
      },
      {
        id: 'la-tempete',
        lieu: T('La mer, pendant la tempête', 'The sea, during the storm', 'Biển cả giữa cơn bão'),
        titre: T('La tempête', 'The storm', 'Cơn bão biển'),
        texte: T(
          'À quinze ans, elle voit un navire et un jeune prince. La tempête éclate : elle le sauve des vagues.',
          'At fifteen she sees a ship and a young prince. A storm breaks out: she saves him from the waves.',
          'Năm mười lăm tuổi, cô thấy một con tàu và chàng hoàng tử trẻ. Bão nổi lên: cô cứu chàng khỏi sóng dữ.',
        ),
        recit: T(
          'Le jour de ses quinze ans, la petite sirène monta à la surface. Un grand navire illuminé fêtait l’anniversaire d’un jeune prince, et elle ne pouvait le quitter des yeux. Soudain, le ciel devint noir, le vent hurla, et une vague énorme brisa le navire. Le prince tomba dans la mer déchaînée. La petite sirène plongea entre les vagues, le prit dans ses bras et le porta jusqu’à la plage, où elle le déposa doucement sur le sable.',
          'On her fifteenth birthday, the little mermaid rose to the surface. A great ship full of lights was celebrating a young prince’s birthday, and she could not take her eyes off him. Suddenly the sky turned black, the wind howled, and a huge wave broke the ship apart. The prince fell into the raging sea. The little mermaid dived between the waves, took him in her arms and carried him to the beach, where she laid him gently on the sand.',
          'Đúng sinh nhật mười lăm tuổi, nàng tiên cá ngoi lên mặt nước. Một con tàu lớn đèn đuốc sáng trưng đang mừng sinh nhật chàng hoàng tử trẻ, cô ngắm chàng mãi không rời mắt. Bỗng trời tối sầm, gió rít lên, một con sóng khổng lồ đánh vỡ con tàu. Hoàng tử rơi xuống biển dữ. Nàng tiên cá lao vào giữa những con sóng, ôm lấy chàng và đưa vào bờ, nhẹ nhàng đặt chàng nằm trên cát.',
        ),
        pistes: T(
          ['Que voit la sirène lors de sa première visite à la surface ?', 'Comment sauve-t-elle le prince ?'],
          ['What does the mermaid see on her first visit to the surface?', 'How does she save the prince?'],
          ['Lần đầu lên mặt nước, nàng tiên cá thấy gì?', 'Nàng đã cứu hoàng tử thế nào?'],
        ),
        action: {
          label: T('Déchaîner la tempête', 'Unleash the storm', 'Nổi cơn giông'),
          aide: T('Touche le navire.', 'Touch the ship.', 'Chạm vào con tàu.'),
        },
        decor: { ciel: 'orage', fond: ['mer'], sol: 'mer' },
        elements: [
          { t: 'eclair', x: 560, y: 300, s: 0.8, fx: 'apparait', d: 0.2 },
          { t: 'thuyen', x: 300, y: 350, s: 1.2, voile: true, fx: 'tremble' },
          { t: 'pluie', x: 400, y: 280, s: 1.6 },
          { p: 'prince', x: 450, y: 380, s: 0.8, bras: 'haut', yeuxFermes: true },
          { p: 'sirene', x: 520, y: 400, s: 0.9, f: 1, bras: 'tendu', fx: 'saute', d: 0.8 },
          { t: 'vague', x: 180, y: 420, s: 1, z: 'avant' },
          { t: 'vague', x: 640, y: 424, s: 0.9, f: 1, z: 'avant' },
        ],
      },
      {
        id: 'la-sorciere',
        lieu: T('La grotte de la sorcière des mers', 'The sea witch’s cave', 'Hang mụ phù thủy biển'),
        titre: T('La sorcière des mers', 'The sea witch', 'Mụ phù thủy biển'),
        texte: T(
          'Pour avoir des jambes, la sirène donne sa voix à la sorcière. Si le prince en épouse une autre, elle deviendra écume.',
          'To get legs, the mermaid gives her voice to the witch. If the prince marries another, she will turn to sea foam.',
          'Để có đôi chân, nàng tiên cá đổi giọng hát cho mụ phù thủy. Nếu hoàng tử cưới người khác, nàng sẽ tan thành bọt biển.',
        ),
        recit: T(
          'La petite sirène ne pensait plus qu’au prince. Elle alla trouver la sorcière des mers, au milieu des tourbillons. « Je sais ce que tu veux, ricana la sorcière. Je te donnerai une potion : ta queue deviendra deux jolies jambes. Mais en échange, tu me donneras ta voix, la plus belle de la mer. Et si le prince en épouse une autre, ton cœur se brisera et tu deviendras écume. » La petite sirène accepta, et but la potion sur la plage, au lever du soleil.',
          'The little mermaid could think of nothing but the prince. She went to find the sea witch among the whirlpools. “I know what you want,” cackled the witch. “I will give you a potion: your tail will become two pretty legs. But in exchange you will give me your voice, the most beautiful in the sea. And if the prince marries another, your heart will break and you will turn into sea foam.” The little mermaid agreed, and drank the potion on the beach at sunrise.',
          'Nàng tiên cá chẳng nghĩ được gì ngoài hoàng tử. Nàng tìm đến mụ phù thủy biển giữa những xoáy nước. “Ta biết ngươi muốn gì”, mụ cười khẩy. “Ta sẽ cho ngươi thuốc: đuôi cá sẽ thành đôi chân xinh xắn. Nhưng đổi lại, ngươi phải trao cho ta giọng hát, giọng hát hay nhất biển cả. Và nếu hoàng tử cưới người khác, tim ngươi sẽ vỡ và ngươi sẽ tan thành bọt biển.” Nàng tiên cá đồng ý, và uống thuốc trên bãi biển lúc mặt trời mọc.',
        ),
        pistes: T(
          ['Que donne la sirène en échange de ses jambes ?', 'Quel est le grand danger ?'],
          ['What does the mermaid give in exchange for legs?', 'What is the great danger?'],
          ['Nàng tiên cá phải đổi gì để có đôi chân?', 'Điều nguy hiểm nhất là gì?'],
        ),
        action: {
          label: T('Boire la potion', 'Drink the potion', 'Uống thuốc phép'),
          aide: T('Regarde la queue de la sirène…', 'Watch the mermaid’s tail…', 'Nhìn đuôi của nàng tiên cá…'),
        },
        decor: { ciel: 'caverne', fond: ['caverne'], sol: 'caverne' },
        elements: [
          { t: 'algue', x: 150, y: 408, s: 1, c: '#5b8f4a' },
          { t: 'algue', x: 660, y: 408, s: 1.1, c: '#5b8f4a' },
          { p: 'sorciere', x: 260, y: 380, s: 1.05, anim: 'flotte' },
          { t: 'feu', x: 360, y: 408, s: 0.8, z: 'avant' },
          { p: 'sirene', x: 480, y: 372, s: 1, f: 1, anim: 'flotte', fx: 'disparait', d: 0.7 },
          { p: 'humaine', x: 480, y: 410, s: 1, f: 1, fx: 'apparait', d: 1 },
          { t: 'etincelles', x: 480, y: 330, s: 1.6, fx: 'apparait', d: 0.4, c: '#c9a0ff' },
          { t: 'bulle', x: 280, y: 250, txt: T('Ta voix, en échange !', 'Your voice, in exchange!', 'Đổi lấy giọng hát!'), fx: 'apparait', d: 0.1 },
        ],
      },
      {
        id: 'le-palais',
        lieu: T('Le palais du prince', 'The prince’s palace', 'Cung điện của hoàng tử'),
        titre: T('Au palais', 'At the palace', 'Trong cung điện'),
        texte: T(
          'Le prince l’aime comme une petite sœur… mais il en épouse une autre, qu’il croit être celle qui l’a sauvé.',
          'The prince loves her like a little sister… but he marries another, whom he believes saved him.',
          'Hoàng tử quý nàng như em gái… nhưng chàng lại cưới một cô gái khác mà chàng tưởng là người đã cứu mình.',
        ),
        recit: T(
          'Le prince trouva la jeune fille muette sur la plage et l’emmena dans son palais. Elle dansait plus gracieusement que personne, même si chaque pas lui faisait mal. Le prince l’aimait beaucoup, mais comme on aime une enfant ; il ne pensait qu’à la jeune fille qu’il avait vue en se réveillant sur la plage. Un jour, il la retrouva : c’était une princesse d’un royaume voisin, et il la crut sa sauveuse. Le mariage fut célébré sur un grand navire, et la petite sirène, sans voix, ne put rien dire.',
          'The prince found the silent girl on the beach and took her to his palace. She danced more gracefully than anyone, even though every step hurt her. The prince loved her dearly, but as one loves a child; he thought only of the girl he had seen when he woke up on the beach. One day he found her: she was a princess from a neighbouring kingdom, and he believed she had saved him. The wedding was held on a great ship, and the little mermaid, without her voice, could say nothing.',
          'Hoàng tử gặp cô gái câm trên bãi biển và đưa nàng về cung. Nàng múa uyển chuyển hơn bất kỳ ai, dù mỗi bước chân đều đau đớn. Hoàng tử rất quý nàng, nhưng như quý một đứa em nhỏ; chàng chỉ nhớ đến cô gái chàng thấy khi tỉnh dậy trên bãi biển. Một hôm chàng gặp lại cô: đó là công chúa của nước láng giềng, và chàng tin cô là người đã cứu mình. Đám cưới được tổ chức trên một con tàu lớn, còn nàng tiên cá, không còn giọng nói, chẳng thể nói được lời nào.',
        ),
        pistes: T(
          ['Pourquoi la sirène ne peut-elle pas dire la vérité au prince ?', 'Qui le prince croit-il être sa sauveuse ?'],
          ['Why can’t the mermaid tell the prince the truth?', 'Who does the prince think saved him?'],
          ['Vì sao nàng tiên cá không thể nói sự thật với hoàng tử?', 'Hoàng tử tưởng ai là người đã cứu mình?'],
        ),
        action: {
          label: T('Danser pour le prince', 'Dance for the prince', 'Múa cho hoàng tử xem'),
          aide: T('Touche la jeune fille muette.', 'Touch the silent girl.', 'Chạm vào cô gái câm.'),
        },
        decor: { ciel: 'soir', fond: ['mer', 'ville-euro'], sol: 'marbre' },
        elements: [
          { t: 'chateau', x: 610, y: 350, s: 0.7, mur: '#f6efe2', toit: '#2f8a9a' },
          { p: 'humaine', x: 260, y: 408, s: 1, fx: 'tourne', bouche: 'triste' },
          { p: 'prince', x: 420, y: 406, s: 1, f: 1 },
          { p: 'fiancee', x: 480, y: 406, s: 1, f: 1 },
          { t: 'coeur', x: 450, y: 290, s: 0.8, fx: 'apparait', d: 1.2 },
          { t: 'lanterne', x: 160, y: 340, s: 0.8, c: '#f2b33d' },
        ],
      },
      {
        id: 'les-filles-de-l-air',
        lieu: T('Le navire, à l’aube', 'The ship, at dawn', 'Con tàu lúc bình minh'),
        titre: T('Les filles de l’air', 'The daughters of the air', 'Những người con của không trung'),
        texte: T(
          'Elle refuse de faire du mal au prince. Au lever du soleil, elle s’élève avec les filles de l’air.',
          'She refuses to harm the prince. At sunrise she rises up with the daughters of the air.',
          'Nàng không nỡ làm hại hoàng tử. Lúc mặt trời mọc, nàng bay lên cùng những người con của không trung.',
        ),
        recit: T(
          'Cette nuit-là, ses sœurs sortirent de l’eau : elles avaient donné leurs cheveux à la sorcière en échange d’un couteau. « Si tu l’utilises contre le prince avant l’aube, tu redeviendras sirène ! » Mais la petite sirène regarda le prince endormi et jeta le couteau dans les vagues. Au lever du soleil, elle ne se changea pas en écume : elle se sentit légère et s’éleva dans la lumière. Des voix douces l’entouraient : « Tu es devenue une fille de l’air. Par ta bonté, tu apporteras la fraîcheur et le bonheur au monde. »',
          'That night her sisters rose out of the water: they had given their hair to the witch in exchange for a knife. “If you use it against the prince before dawn, you will become a mermaid again!” But the little mermaid looked at the sleeping prince and threw the knife into the waves. At sunrise she did not turn into foam: she felt light and rose up into the light. Gentle voices surrounded her: “You have become a daughter of the air. Through your kindness, you will bring freshness and happiness to the world.”',
          'Đêm ấy, các chị nàng ngoi lên mặt nước: họ đã đổi mái tóc cho mụ phù thủy để lấy một con dao. “Nếu em dùng nó với hoàng tử trước bình minh, em sẽ lại thành tiên cá!” Nhưng nàng tiên cá nhìn hoàng tử đang ngủ rồi ném con dao xuống sóng. Lúc mặt trời mọc, nàng không tan thành bọt biển: nàng thấy mình nhẹ bẫng và bay lên trong ánh sáng. Những giọng nói dịu dàng vây quanh nàng: “Em đã thành người con của không trung. Nhờ lòng tốt, em sẽ mang mát lành và hạnh phúc đến cho thế gian.”',
        ),
        pistes: T(
          ['Que décide la petite sirène avec le couteau ?', 'Que devient-elle à la fin ?'],
          ['What does the little mermaid decide to do with the knife?', 'What does she become at the end?'],
          ['Nàng tiên cá quyết định làm gì với con dao?', 'Cuối cùng nàng trở thành gì?'],
        ),
        action: {
          label: T('S’élever dans la lumière', 'Rise into the light', 'Bay lên trong ánh sáng'),
          aide: T('Touche la petite sirène.', 'Touch the little mermaid.', 'Chạm vào nàng tiên cá.'),
        },
        decor: { ciel: 'aube', fond: ['mer'], sol: 'mer' },
        elements: [
          { t: 'thuyen', x: 470, y: 352, s: 1.3, voile: true },
          { p: 'prince', x: 520, y: 330, s: 0.6, yeuxFermes: true },
          { t: 'halo', x: 330, y: 380, s: 1, fx: 'apparait', d: 0.2 },
          { p: 'humaine', x: 330, y: 380, s: 0.95, bras: 'haut', fx: 'monte', d: 0.8 },
          { p: 'soeur', x: 180, y: 410, s: 0.8, bras: 'haut' },
          { t: 'etincelles', x: 330, y: 260, s: 2, fx: 'apparait', d: 0.6 },
          { t: 'vague', x: 640, y: 424, s: 0.8, f: 1, z: 'avant' },
        ],
      },
    ],
  });
})();
