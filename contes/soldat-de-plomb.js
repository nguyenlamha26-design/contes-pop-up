// Le Petit Soldat de plomb — The Steadfast Tin Soldier — Chú lính chì dũng cảm (Andersen, 1838) — style papier découpé
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'soldat-de-plomb',
    groupe: 'monde',
    style: 'papier',
    emoji: '💂',
    couleur: '#a8323a',
    titre: T('Le Petit Soldat de plomb', 'The Steadfast Tin Soldier', 'Chú lính chì dũng cảm'),
    resume: T(
      'Un soldat de plomb à une seule jambe aime une danseuse de papier. Tombé de la fenêtre, il vit une incroyable aventure sans jamais trembler.',
      'A tin soldier with only one leg loves a paper dancer. Fallen from the window, he lives through an incredible adventure without ever trembling.',
      'Chú lính chì một chân đem lòng yêu cô vũ nữ bằng giấy. Rơi khỏi cửa sổ, chú trải qua bao gian nan mà không hề nao núng.',
    ),
    source: T('D’après « Le Vaillant Soldat de plomb » de Hans Christian Andersen (1838).', 'Adapted from “The Steadfast Tin Soldier” by Hans Christian Andersen (1838).', 'Phỏng theo “Chú lính chì dũng cảm” của Hans Christian Andersen (1838).'),
    morale: T(
      'Le courage, ce n’est pas d’être le plus grand ni le plus fort : c’est de rester debout et fidèle, même quand tout va mal.',
      'Courage is not about being the biggest or the strongest: it is about standing tall and staying true, even when everything goes wrong.',
      'Dũng cảm không phải là to lớn hay mạnh nhất, mà là đứng vững và thủy chung, dù gặp bao sóng gió.',
    ),
    persos: {
      soldat: { t: 'soldat' },
      danseuse: { t: 'danseuse' },
      garcon: { t: 'perso', habit: '#3f8fc4', bas: '#2a4a6a', coiffure: 'touffe', cheveux: '#c98a3a' },
      ami: { t: 'perso', habit: '#e2a13c', bas: '#6b4226', coiffure: 'court', cheveux: '#3b2a20' },
      cuisiniere: { t: 'perso', robe: true, habit: '#5f8f7a', robe2: '#fffaf0', coiffure: 'chignon', cheveux: '#8a5a33' },
    },
    scenes: [
      {
        id: 'la-table',
        lieu: T('La table des jouets', 'The toy table', 'Bàn đồ chơi'),
        titre: T('Le soldat et la danseuse', 'The soldier and the dancer', 'Chú lính và cô vũ nữ'),
        texte: T(
          'Vingt-cinq soldats de plomb dans une boîte. Le dernier n’a qu’une jambe, mais il se tient aussi droit que les autres.',
          'Twenty-five tin soldiers in a box. The last one has only one leg, but he stands as straight as the others.',
          'Hai mươi lăm chú lính chì trong hộp. Chú cuối cùng chỉ có một chân, nhưng đứng thẳng chẳng kém ai.',
        ),
        recit: T(
          'Il était une fois vingt-cinq soldats de plomb, tous frères, nés de la même vieille cuillère. Un petit garçon les reçut pour son anniversaire. Le dernier n’avait qu’une jambe, car il ne restait plus assez de plomb. Pourtant, il se tenait aussi droit que les autres. Sur la table, devant un château de carton, dansait une demoiselle de papier. Elle levait une jambe si haut que le soldat ne la voyait pas. « Elle n’a qu’une jambe, comme moi, pensa-t-il. Quelle femme ce serait pour moi ! »',
          'Once upon a time there were twenty-five tin soldiers, all brothers, made from the same old spoon. A little boy got them for his birthday. The last one had only one leg, because there was not enough tin left. Yet he stood as straight as the others. On the table, in front of a cardboard castle, danced a paper lady. She lifted one leg so high that the soldier could not see it. “She has only one leg, like me,” he thought. “What a wife she would be for me!”',
          'Ngày xưa, có hai mươi lăm chú lính chì, đều là anh em, đúc từ một chiếc thìa cũ. Một cậu bé được tặng chúng trong ngày sinh nhật. Chú cuối cùng chỉ có một chân, vì không còn đủ chì. Vậy mà chú vẫn đứng thẳng như các anh. Trên bàn, trước tòa lâu đài bằng bìa, có một cô vũ nữ bằng giấy đang múa. Cô đưa một chân lên cao đến nỗi chú lính không nhìn thấy. “Cô ấy cũng một chân như mình, chú nghĩ. Giá mà cô ấy là vợ mình!”',
        ),
        pistes: T(
          ['Pourquoi le soldat n’a-t-il qu’une jambe ?', 'Pourquoi croit-il que la danseuse lui ressemble ?'],
          ['Why does the soldier have only one leg?', 'Why does he think the dancer is like him?'],
          ['Vì sao chú lính chỉ có một chân?', 'Vì sao chú nghĩ cô vũ nữ giống mình?'],
        ),
        action: {
          label: T('Faire danser les jouets', 'Make the toys dance', 'Đồ chơi nhảy múa'),
          aide: T('La nuit, les jouets s’amusent !', 'At night, the toys play!', 'Đêm đến, đồ chơi vui đùa!'),
        },
        decor: { ciel: 'palais', fond: [{ t: 'interieur', c: '#dfe6d2' }], sol: 'plancher' },
        elements: [
          { t: 'chateaucarton', x: 520, y: 392, s: 1.05 },
          { p: 'danseuse', x: 440, y: 406, s: 0.95, fx: 'tourne' },
          { p: 'soldat', x: 150, y: 398, s: 0.72, unijambe: false },
          { p: 'soldat', x: 200, y: 400, s: 0.74, unijambe: false },
          { p: 'soldat', x: 310, y: 406, s: 0.95, id: 'soldat', fx: 'brille', d: 0.6 },
          { t: 'coeur', x: 372, y: 288, s: 0.9, c: '#e2475f', fx: 'apparait', d: 1 },
          { t: 'notes', x: 590, y: 240, fx: 'apparait', d: 0.2, c: '#a8323a' },
        ],
      },
      {
        id: 'le-diable',
        lieu: T('Le rebord de la fenêtre', 'The window sill', 'Bệ cửa sổ'),
        titre: T('Le diable dans la boîte', 'The jack-in-the-box', 'Con quỷ trong hộp'),
        texte: T(
          'Jaloux, le diable à ressort menace le soldat. Le lendemain, la fenêtre s’ouvre et le soldat tombe !',
          'The jealous jack-in-the-box threatens the soldier. The next day, the window blows open and the soldier falls!',
          'Con quỷ lò xo ghen tức đe dọa chú lính. Hôm sau, cửa sổ bật mở và chú lính rơi xuống!',
        ),
        recit: T(
          'À minuit, clac ! une boîte s’ouvrit, et un petit diable noir en jaillit sur son ressort. « Soldat de plomb, cesse de regarder la danseuse ! » cria-t-il. Le soldat fit semblant de ne pas entendre. « Attends un peu demain ! » gronda le diable. Le lendemain, on posa le soldat sur le bord de la fenêtre. Était-ce le diable ou le vent ? La fenêtre s’ouvrit d’un coup, et le soldat tomba du troisième étage, la tête la première, dans la rue. Il pleuvait à torrents.',
          'At midnight, snap! a box flew open, and a little black goblin sprang out on its spring. “Tin soldier, stop looking at the dancer!” he shouted. The soldier pretended not to hear. “Just you wait until tomorrow!” growled the goblin. The next day, the soldier was put on the window sill. Was it the goblin or the wind? The window flew open, and the soldier fell from the third floor, head first, into the street. It was pouring with rain.',
          'Nửa đêm, tách! nắp hộp bật mở, một con quỷ đen nhỏ nhảy vọt ra trên chiếc lò xo. “Lính chì, thôi ngắm cô vũ nữ đi!” nó quát. Chú lính giả vờ không nghe. “Cứ đợi đến mai!” con quỷ gầm gừ. Hôm sau, người ta đặt chú lính lên bệ cửa sổ. Do con quỷ hay do gió? Cửa sổ bỗng bật tung, chú lính rơi từ tầng ba xuống đường, đầu cắm xuống đất. Trời mưa như trút nước.',
        ),
        pistes: T(
          ['Que veut le petit diable ?', 'À ton avis, est-ce le vent ou le diable qui ouvre la fenêtre ?'],
          ['What does the little goblin want?', 'Do you think it was the wind or the goblin that opened the window?'],
          ['Con quỷ nhỏ muốn gì?', 'Theo em, gió hay con quỷ đã mở cửa sổ?'],
        ),
        action: {
          label: T('Ouvrir la boîte', 'Open the box', 'Mở nắp hộp'),
          aide: T('Attention, soldat !', 'Watch out, soldier!', 'Cẩn thận, chú lính ơi!'),
        },
        decor: { ciel: 'nuit', fond: [{ t: 'interieur', c: '#a9b4cf' }], sol: 'plancher' },
        elements: [
          { t: 'fenetre', x: 540, y: 372, s: 1.45, lune: true },
          { t: 'diable', x: 290, y: 406, s: 1.25, fx: 'saute' },
          { p: 'soldat', x: 540, y: 392, s: 0.8, fx: 'tombe', d: 1.1, id: 'soldat' },
          { t: 'eclair', x: 660, y: 330, s: 0.7, fx: 'apparait', d: 0.8 },
          { p: 'danseuse', x: 410, y: 400, s: 0.68 },
        ],
      },
      {
        id: 'le-bateau',
        lieu: T('Le ruisseau de la rue', 'The gutter stream', 'Dòng nước trên phố'),
        titre: T('Le bateau de papier', 'The paper boat', 'Chiếc thuyền giấy'),
        texte: T(
          'Deux garçons font naviguer le soldat dans un bateau de papier. Un gros rat lui réclame son passeport !',
          'Two boys set the soldier sailing in a paper boat. A big rat demands his passport!',
          'Hai cậu bé thả chú lính trôi trên chiếc thuyền giấy. Một con chuột cống đòi xem hộ chiếu!',
        ),
        recit: T(
          'Deux garçons trouvèrent le soldat. Ils plièrent un bateau dans un journal, mirent le soldat au milieu, et le bateau descendit le ruisseau. Quelles vagues ! Le soldat tremblait, mais ne bougeait pas et gardait son fusil sur l’épaule. Le bateau entra dans un égout tout noir. Un gros rat surgit : « Ton passeport ! Paie le passage ! » Le soldat ne répondit pas. Le courant était de plus en plus fort. Au bout du tunnel, l’eau tombait en cascade ! Le papier se déchira, et le soldat coula.',
          'Two boys found the soldier. They folded a boat out of newspaper, put the soldier in the middle, and the boat sailed down the gutter. What waves! The soldier was shaken, but he did not move and kept his rifle on his shoulder. The boat went into a dark sewer. A big rat popped up: “Your passport! Pay the toll!” The soldier did not answer. The current grew stronger and stronger. At the end of the tunnel, the water fell in a cascade! The paper tore, and the soldier sank.',
          'Hai cậu bé nhặt được chú lính. Họ gấp một chiếc thuyền bằng giấy báo, đặt chú vào giữa, và thuyền trôi theo dòng nước. Sóng to quá! Chú lính chao đảo, nhưng vẫn đứng yên, súng vác trên vai. Thuyền trôi vào một đường cống tối om. Một con chuột cống nhảy ra: “Hộ chiếu đâu! Nộp tiền qua đường!” Chú lính không đáp. Dòng nước chảy mỗi lúc một xiết. Cuối đường cống, nước đổ xuống như thác! Thuyền giấy rách toạc, và chú lính chìm xuống.',
        ),
        pistes: T(
          ['Avec quoi le bateau est-il fait ?', 'Comment réagit le soldat face au rat ?'],
          ['What is the boat made of?', 'How does the soldier react to the rat?'],
          ['Chiếc thuyền được làm bằng gì?', 'Chú lính phản ứng thế nào trước con chuột?'],
        ),
        action: {
          label: T('Lancer le bateau', 'Launch the boat', 'Thả thuyền'),
          aide: T('Tiens bon, petit soldat !', 'Hold on, little soldier!', 'Vững vàng nhé, chú lính!'),
        },
        decor: { ciel: 'orage', fond: ['ville-euro'], sol: 'mer' },
        elements: [
          { t: 'pluie', x: 400, y: 280, s: 1.2 },
          { p: 'garcon', x: 130, y: 356, s: 0.66, bras: 'haut' },
          { p: 'ami', x: 190, y: 354, s: 0.64, bras: 'haut' },
          { p: 'soldat', x: 330, y: 386, s: 0.8, fx: 'marche-d', id: 'soldat' },
          { t: 'bateaupapier', x: 330, y: 410, s: 1.05, fx: 'marche-d' },
          { t: 'rat', x: 660, y: 372, s: 1, fx: 'emerge', d: 1.4 },
          { t: 'bulle', x: 640, y: 262, txt: T('Ton passeport !', 'Your passport!', 'Hộ chiếu đâu!'), fx: 'apparait', d: 2 },
        ],
      },
      {
        id: 'le-poisson',
        lieu: T('Au fond de l’eau', 'Under the water', 'Dưới đáy nước'),
        titre: T('Dans le ventre du poisson', 'Inside the fish', 'Trong bụng cá'),
        texte: T(
          'Un gros poisson avale le soldat. Il fait noir… mais le soldat reste vaillant.',
          'A big fish swallows the soldier. It is dark… but the soldier stays brave.',
          'Một con cá lớn nuốt chửng chú lính. Tối đen… nhưng chú vẫn kiên cường.',
        ),
        recit: T(
          'Le soldat descendait au fond de l’eau en pensant à la jolie danseuse qu’il ne reverrait plus. Hop ! un gros poisson l’avala. Qu’il faisait noir là-dedans, et comme c’était étroit ! Mais le soldat restait étendu, son fusil sur l’épaule. Le poisson s’agita, puis ne bougea plus. Longtemps après, une lumière jaillit et une voix cria : « Le soldat de plomb ! » Le poisson avait été pêché, vendu au marché, et la cuisinière venait de l’ouvrir. Le soldat était revenu dans la même maison !',
          'The soldier sank to the bottom, thinking of the pretty dancer he would never see again. Gulp! a big fish swallowed him. How dark it was in there, and how narrow! But the soldier lay still, his rifle on his shoulder. The fish thrashed about, then lay quiet. Long after, a light flashed and a voice cried: “The tin soldier!” The fish had been caught, sold at the market, and the cook had just cut it open. The soldier was back in the very same house!',
          'Chú lính chìm dần, lòng nghĩ đến cô vũ nữ xinh đẹp mà chú sẽ không gặp lại nữa. Ực! một con cá lớn nuốt chửng chú. Trong ấy tối om, lại chật chội biết bao! Nhưng chú vẫn nằm im, súng vác trên vai. Con cá vùng vẫy rồi nằm yên. Rất lâu sau, ánh sáng lóe lên, có tiếng reo: “Chú lính chì!” Con cá đã bị bắt, đem bán ngoài chợ, và chị bếp vừa mổ nó ra. Chú lính đã trở về đúng ngôi nhà cũ!',
        ),
        pistes: T(
          ['À qui pense le soldat au fond de l’eau ?', 'Comment revient-il à la maison ?'],
          ['Who does the soldier think of under the water?', 'How does he get back home?'],
          ['Dưới đáy nước, chú lính nghĩ đến ai?', 'Chú trở về nhà bằng cách nào?'],
        ),
        action: {
          label: T('Le poisson arrive !', 'Here comes the fish!', 'Cá đến kìa!'),
          aide: T('Gloup ! Avalé tout rond !', 'Gulp! Swallowed whole!', 'Ực! Nuốt chửng luôn!'),
        },
        decor: { ciel: 'mer', fond: ['fond-marin'], sol: 'fond', cadre: 'aucun' },
        elements: [
          { p: 'soldat', x: 300, y: 384, s: 0.9, r: -24, fx: 'disparait', d: 1.5, id: 'soldat' },
          { t: 'poisson', x: 400, y: 326, s: 4, c: '#e2893c', fx: 'arrive-d', d: 0.1 },
          { t: 'poisson', x: 170, y: 220, s: 1, c: '#f2c230' },
          { t: 'poisson', x: 220, y: 180, s: 0.8, c: '#e2574f' },
          { t: 'bateaupapier', x: 600, y: 400, s: 0.7, r: 28 },
          { t: 'rocher', x: 160, y: 402, s: 0.8, c: '#6a7a9a' },
        ],
      },
      {
        id: 'le-coeur',
        lieu: T('Devant la cheminée', 'By the fireplace', 'Bên lò sưởi'),
        titre: T('Le cœur de plomb', 'The tin heart', 'Trái tim bằng chì'),
        texte: T(
          'Réunis dans les flammes, le soldat et la danseuse laissent un petit cœur de plomb.',
          'Reunited in the flames, the soldier and the dancer leave behind a little tin heart.',
          'Bên nhau trong ánh lửa, chú lính và cô vũ nữ để lại một trái tim nhỏ bằng chì.',
        ),
        recit: T(
          'Le soldat retrouva la table, le château de carton et la jolie danseuse, toujours debout sur une jambe. Ils se regardèrent sans rien dire. Soudain, sans raison, un enfant prit le soldat et le lança dans la cheminée. Le soldat sentit une grande chaleur : était-ce le feu, ou l’amour ? Il gardait les yeux sur la danseuse. Une porte s’ouvrit, le vent la souleva, et, légère comme une plume, elle vola jusqu’à lui. Le lendemain, dans les cendres, on trouva un petit cœur de plomb et, tout près, une paillette d’or.',
          'The soldier found the table again, the cardboard castle and the pretty dancer, still standing on one leg. They looked at each other and said nothing. Suddenly, for no reason, a child took the soldier and threw him into the fireplace. The soldier felt a great heat: was it the fire, or love? He kept his eyes on the dancer. A door opened, the wind lifted her up, and, light as a feather, she flew to him. The next day, in the ashes, they found a little tin heart and, close beside it, a golden spangle.',
          'Chú lính thấy lại chiếc bàn, tòa lâu đài bằng bìa và cô vũ nữ xinh đẹp vẫn đứng trên một chân. Họ nhìn nhau, chẳng nói lời nào. Bỗng nhiên, chẳng vì sao cả, một đứa trẻ cầm chú lính ném vào lò sưởi. Chú thấy nóng rực: vì lửa, hay vì tình yêu? Mắt chú vẫn hướng về cô vũ nữ. Cánh cửa mở ra, gió nâng cô lên, và cô bay đến bên chú, nhẹ như lông hồng. Hôm sau, trong đống tro, người ta tìm thấy một trái tim nhỏ bằng chì và bên cạnh là một hạt kim sa vàng óng.',
        ),
        pistes: T(
          ['Que reste-t-il du soldat et de la danseuse ?', 'Trouves-tu cette fin triste ou belle ? Pourquoi ?'],
          ['What is left of the soldier and the dancer?', 'Do you find this ending sad or beautiful? Why?'],
          ['Chú lính và cô vũ nữ để lại điều gì?', 'Em thấy kết thúc này buồn hay đẹp? Vì sao?'],
        ),
        action: {
          label: T('Réunir les deux amis', 'Bring them together', 'Đưa họ về bên nhau'),
          aide: T('Un petit cœur brille dans les cendres.', 'A little heart shines in the ashes.', 'Một trái tim nhỏ sáng lên trong tro.'),
        },
        decor: { ciel: 'palais', fond: [{ t: 'interieur', c: '#e6c9b0' }], sol: 'plancher' },
        elements: [
          { t: 'cheminee', x: 330, y: 392, s: 1.25 },
          { p: 'soldat', x: 306, y: 396, s: 0.66, fx: 'disparait', d: 2.4, id: 'soldat' },
          { p: 'danseuse', x: 352, y: 396, s: 0.62, fx: 'arrive-d', d: 0.2 },
          { t: 'coeur', x: 330, y: 396, s: 1.5, c: '#b9c2cc', fx: 'apparait', d: 3 },
          { t: 'etincelles', x: 330, y: 380, s: 1, fx: 'apparait', d: 3.2 },
          { t: 'chateaucarton', x: 590, y: 394, s: 0.8 },
          { p: 'garcon', x: 480, y: 404, s: 0.74, bras: 'tendu' },
        ],
      },
    ],
  });
})();
