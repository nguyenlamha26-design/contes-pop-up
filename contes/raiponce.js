// Raiponce — Rapunzel — Nàng tóc mây (d'après les frères Grimm)
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'raiponce',
    groupe: 'monde',
    emoji: '👱‍♀️',
    couleur: '#8e3b5a',
    titre: T('Raiponce', 'Rapunzel', 'Nàng tóc mây Rapunzel'),
    resume: T(
      'Enfermée dans une tour sans porte, une jeune fille aux cheveux immenses chante à la fenêtre… et un prince l’entend.',
      'Locked in a tower with no door, a girl with endless hair sings at the window… and a prince hears her.',
      'Bị nhốt trong tòa tháp không cửa, cô gái tóc dài hát bên cửa sổ… và một hoàng tử nghe thấy.',
    ),
    source: T('D’après les frères Grimm.', 'Adapted from the Brothers Grimm.', 'Phỏng theo anh em nhà Grimm.'),
    morale: T(
      'Aucun mur ne peut enfermer l’amour et l’espoir. Et les larmes sincères ont un pouvoir de guérison.',
      'No wall can lock away love and hope. And sincere tears have the power to heal.',
      'Không bức tường nào giam được tình yêu và hy vọng. Những giọt nước mắt chân thành có sức mạnh chữa lành.',
    ),
    persos: {
      raiponce: { t: 'perso', robe: true, habit: '#a678c8', robe2: '#e8d6f6', coiffure: 'long', cheveux: '#e6b83a', chapeau: 'fleur' },
      prince: { t: 'perso', habit: '#2f6f8a', bas: '#1f3a4a', coiffure: 'court', cheveux: '#5a3a22', cape: '#c0392b', tient: 'epee' },
      sorciere: { t: 'perso', robe: true, habit: '#3b2a4a', robe2: '#2c2438', cheveux: '#cfcfcf', coiffure: 'chignon', tient: 'canne', bouche: 'triste' },
      papa: { t: 'perso', habit: '#8a5a33', bas: '#4a3426', coiffure: 'court', cheveux: '#6b4226', barbe: '#6b4226', tient: 'panier' },
    },
    scenes: [
      {
        id: 'le-jardin',
        lieu: T('Le jardin de la sorcière', 'The witch’s garden', 'Khu vườn của mụ phù thủy'),
        titre: T('Les raiponces du jardin', 'The rampion in the garden', 'Rau cải trong vườn'),
        texte: T(
          'Un homme cueille des raiponces dans le jardin de la sorcière. Elle le surprend !',
          'A man picks rampion in the witch’s garden. She catches him!',
          'Một người đàn ông hái rau trong vườn mụ phù thủy. Mụ bắt gặp!',
        ),
        recit: T(
          'Un homme et une femme attendaient un bébé. De leur fenêtre, ils voyaient un jardin magnifique, plein de salades appelées raiponces. Mais ce jardin appartenait à une sorcière. La femme avait tellement envie de raiponces que son mari escalada le mur pour en cueillir. La sorcière le surprit : « Tu me voles ? Je te laisse partir, mais quand ton enfant naîtra, il sera à moi ! » Quand la petite fille naquit, la sorcière l’emporta et l’appela Raiponce.',
          'A man and his wife were expecting a baby. From their window, they could see a wonderful garden full of a salad called rampion. But the garden belonged to a witch. The wife wanted rampion so badly that her husband climbed the wall to pick some. The witch caught him: “You are stealing from me? I’ll let you go, but when your child is born, it will be mine!” When the baby girl was born, the witch took her away and named her Rapunzel.',
          'Có hai vợ chồng sắp có em bé. Từ cửa sổ, họ nhìn thấy một khu vườn tuyệt đẹp, trồng đầy một loại rau tên là rapunzel. Nhưng khu vườn ấy là của một mụ phù thủy. Người vợ thèm rau đến mức người chồng phải trèo tường vào hái. Mụ phù thủy bắt gặp: “Dám ăn trộm của ta à? Ta tha cho, nhưng khi con ngươi ra đời, nó sẽ thuộc về ta!” Khi bé gái chào đời, mụ phù thủy mang bé đi và đặt tên là Rapunzel.',
        ),
        pistes: T(
          ['Pourquoi le papa entre-t-il dans le jardin ?', 'Que demande la sorcière en échange ?'],
          ['Why does the father go into the garden?', 'What does the witch demand in return?'],
          ['Vì sao người bố trèo vào vườn?', 'Mụ phù thủy đòi đổi lấy gì?'],
        ),
        action: {
          label: T('Cueillir les raiponces', 'Pick the rampion', 'Hái rau'),
          aide: T('Attention, la sorcière arrive !', 'Watch out, the witch is coming!', 'Cẩn thận, mụ phù thủy đến kìa!'),
        },
        decor: { ciel: 'soir', fond: ['collines'], sol: 'jardin' },
        elements: [
          { t: 'tour', x: 650, y: 400, s: 0.8, mur: '#bfb3a3' },
          { t: 'herbe', x: 260, y: 414, s: 0.8 },
          { t: 'herbe', x: 380, y: 418, s: 0.8 },
          { t: 'buisson', x: 140, y: 410, s: 1, c: '#5fae4a' },
          { p: 'papa', x: 300, y: 404, s: 0.84, bouche: 'o' },
          { p: 'sorciere', x: 480, y: 404, s: 0.82, bras: 'tendu', fx: 'arrive-d' },
          { t: 'bulle', x: 480, y: 250, txt: T('Voleur !', 'Thief!', 'Kẻ trộm!'), fx: 'apparait', d: 0.8 },
        ],
      },
      {
        id: 'la-tour',
        lieu: T('La tour dans la forêt', 'The tower in the forest', 'Tòa tháp trong rừng'),
        titre: T('Raiponce, descends tes cheveux !', 'Rapunzel, let down your hair!', 'Rapunzel ơi, thả tóc xuống!'),
        texte: T(
          'La sorcière enferme Raiponce dans une tour sans porte et grimpe par ses longs cheveux.',
          'The witch locks Rapunzel in a tower without a door and climbs up her long hair.',
          'Mụ phù thủy nhốt Rapunzel trong tòa tháp không cửa và leo lên bằng mái tóc dài của nàng.',
        ),
        recit: T(
          'Raiponce devint la plus belle enfant du monde, avec de longs cheveux d’or. Quand elle eut douze ans, la sorcière l’enferma au sommet d’une tour, au milieu de la forêt. La tour n’avait ni porte ni escalier, seulement une petite fenêtre tout en haut. Pour monter, la sorcière criait : « Raiponce, Raiponce, descends-moi tes cheveux ! » Raiponce laissait tomber sa longue tresse, et la sorcière y grimpait comme à une corde.',
          'Rapunzel grew into the most beautiful child in the world, with long golden hair. When she was twelve, the witch locked her at the top of a tower in the middle of the forest. The tower had no door and no stairs, only a small window at the very top. To get in, the witch would call: “Rapunzel, Rapunzel, let down your hair!” Rapunzel would drop her long braid, and the witch climbed up it like a rope.',
          'Rapunzel lớn lên thành cô bé xinh đẹp nhất trần gian, với mái tóc vàng óng thật dài. Năm mười hai tuổi, nàng bị mụ phù thủy nhốt trên đỉnh một tòa tháp giữa rừng. Tháp không có cửa, không có cầu thang, chỉ có một ô cửa sổ nhỏ trên cao. Muốn lên, mụ gọi: “Rapunzel ơi, Rapunzel, thả tóc xuống cho ta!” Rapunzel buông bím tóc dài xuống, và mụ phù thủy leo lên như leo dây thừng.',
        ),
        pistes: T(
          ['Comment entre-t-on dans la tour ?', 'Comment Raiponce se sent-elle, seule là-haut ?'],
          ['How do you get into the tower?', 'How does Rapunzel feel, alone up there?'],
          ['Làm sao để vào được tòa tháp?', 'Một mình trên tháp, Rapunzel cảm thấy thế nào?'],
        ),
        action: {
          label: T('Descends tes cheveux !', 'Let down your hair!', 'Thả tóc xuống!'),
          aide: T('Regarde la longue tresse tomber.', 'Watch the long braid fall.', 'Xem bím tóc dài buông xuống.'),
        },
        decor: { ciel: 'jour', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'tour', x: 400, y: 414, s: 0.85 },
          { p: 'raiponce', x: 400, y: 236, s: 0.42 },
          { t: 'tresse', x: 404, y: 222, h: 190, s: 1, fx: 'apparait', id: 'tresse' },
          { p: 'sorciere', x: 520, y: 406, s: 0.8, bras: 'haut' },
          { t: 'bulle', x: 560, y: 260, txt: T('Raiponce, tes cheveux !', 'Rapunzel, your hair!', 'Rapunzel, thả tóc xuống!') },
          { t: 'arbre', k: 'sapin', x: 160, y: 390, s: 1.1 },
          { t: 'fleurs', x: 260, y: 414, s: 0.8, z: 'avant' },
        ],
      },
      {
        id: 'le-prince',
        lieu: T('Au pied de la tour', 'At the foot of the tower', 'Dưới chân tháp'),
        titre: T('Le prince', 'The prince', 'Chàng hoàng tử'),
        texte: T(
          'Un prince entend Raiponce chanter. Il appelle à son tour… et grimpe jusqu’à elle.',
          'A prince hears Rapunzel singing. He calls out too… and climbs up to her.',
          'Một hoàng tử nghe tiếng Rapunzel hát. Chàng cũng gọi… và leo lên gặp nàng.',
        ),
        recit: T(
          'Un jour, un prince qui chevauchait dans la forêt entendit une voix si douce qu’il s’arrêta. C’était Raiponce qui chantait pour oublier sa solitude. Caché derrière un arbre, il vit la sorcière appeler et grimper. Le soir, il s’approcha et cria à son tour : « Raiponce, Raiponce, descends-moi tes cheveux ! » Raiponce eut peur en voyant un inconnu, mais le prince lui parla si gentiment qu’ils devinrent amis. Il revint chaque soir, et ils décidèrent de s’enfuir ensemble.',
          'One day, a prince riding through the forest heard a voice so sweet that he stopped. It was Rapunzel, singing to forget her loneliness. Hidden behind a tree, he saw the witch call and climb up. In the evening, he came closer and called out too: “Rapunzel, Rapunzel, let down your hair!” Rapunzel was frightened to see a stranger, but the prince spoke so kindly that they became friends. He came back every evening, and they decided to run away together.',
          'Một hôm, có chàng hoàng tử cưỡi ngựa qua rừng, nghe một giọng hát ngọt ngào đến nỗi phải dừng lại. Đó là Rapunzel đang hát cho vơi nỗi cô đơn. Nấp sau gốc cây, chàng thấy mụ phù thủy gọi và leo lên. Tối đến, chàng lại gần và cũng gọi: “Rapunzel ơi, Rapunzel, thả tóc xuống!” Rapunzel sợ hãi khi thấy người lạ, nhưng hoàng tử nói chuyện thật dịu dàng nên hai người trở thành bạn. Tối nào chàng cũng đến, và họ quyết định cùng nhau trốn đi.',
        ),
        pistes: T(
          ['Comment le prince découvre-t-il Raiponce ?', 'Pourquoi Raiponce chante-t-elle ?'],
          ['How does the prince discover Rapunzel?', 'Why does Rapunzel sing?'],
          ['Hoàng tử phát hiện ra Rapunzel nhờ đâu?', 'Vì sao Rapunzel hát?'],
        ),
        action: {
          label: T('Grimper à la tresse', 'Climb the braid', 'Leo theo bím tóc'),
          aide: T('Le prince monte, monte…', 'The prince climbs higher and higher…', 'Hoàng tử leo lên, leo lên…'),
        },
        decor: { ciel: 'soir', fond: ['foret'], sol: 'herbe' },
        elements: [
          { t: 'tour', x: 400, y: 414, s: 0.85, lumiere: true },
          { p: 'raiponce', x: 400, y: 236, s: 0.42 },
          { t: 'tresse', x: 404, y: 222, h: 190, s: 1 },
          { p: 'prince', x: 420, y: 404, s: 0.7, bras: 'haut', fx: 'grimpe', id: 'prince' },
          { t: 'cheval', x: 590, y: 404, s: 0.62, c: '#f2efe8', criniere: '#c9a26a', selle: '#c0392b' },
          { t: 'arbre', x: 170, y: 388, s: 0.9 },
          { t: 'coeur', x: 440, y: 200, s: 0.8, fx: 'apparait', d: 1.2 },
        ],
      },
      {
        id: 'le-desert',
        lieu: T('Le désert', 'The desert', 'Vùng đất hoang'),
        titre: T('Les ciseaux de la sorcière', 'The witch’s scissors', 'Chiếc kéo của mụ phù thủy'),
        texte: T(
          'Furieuse, la sorcière coupe la tresse et emmène Raiponce dans un désert lointain.',
          'Furious, the witch cuts off the braid and takes Rapunzel to a far-away desert.',
          'Giận dữ, mụ phù thủy cắt phăng bím tóc và đưa Rapunzel đến vùng hoang mạc xa xôi.',
        ),
        recit: T(
          'Mais un jour, la sorcière découvrit le secret. Folle de rage, elle prit de grands ciseaux et coupa la longue tresse de Raiponce : clic, clac ! Puis elle emmena la jeune fille dans un désert lointain. Le soir, le prince appela, et la sorcière lui tendit la tresse coupée. Quand il arriva en haut, il ne trouva que la sorcière ! De désespoir, il tomba dans les buissons d’épines et ses yeux furent blessés. Aveugle, il erra pendant des années à la recherche de Raiponce.',
          'But one day, the witch discovered the secret. Wild with rage, she took a pair of big scissors and cut Rapunzel’s long braid: snip, snap! Then she took the girl to a far-away desert. In the evening, the prince called, and the witch let down the cut braid. When he reached the top, he found only the witch! In despair, he fell into the thorn bushes and his eyes were hurt. Blind, he wandered for years searching for Rapunzel.',
          'Nhưng rồi một ngày, mụ phù thủy phát hiện ra bí mật. Tức điên lên, mụ cầm chiếc kéo lớn cắt phăng bím tóc dài của Rapunzel: xoẹt, xoẹt! Rồi mụ đưa nàng đến một vùng hoang mạc xa xôi. Tối hôm ấy, hoàng tử đến gọi, mụ thả bím tóc đã cắt xuống. Lên đến nơi, chàng chỉ thấy mụ phù thủy! Tuyệt vọng, chàng ngã xuống bụi gai, đôi mắt bị thương. Mù lòa, chàng lang thang nhiều năm trời đi tìm Rapunzel.',
        ),
        pistes: T(
          ['Que fait la sorcière quand elle découvre le secret ?', 'Pourquoi le prince ne voit-il plus ?'],
          ['What does the witch do when she discovers the secret?', 'Why can’t the prince see anymore?'],
          ['Mụ phù thủy làm gì khi biết bí mật?', 'Vì sao hoàng tử không nhìn thấy nữa?'],
        ),
        action: {
          label: T('Chercher Raiponce', 'Search for Rapunzel', 'Đi tìm Rapunzel'),
          aide: T('Le prince marche, marche…', 'The prince walks on and on…', 'Hoàng tử đi mãi, đi mãi…'),
        },
        decor: { ciel: 'soir', fond: ['desert'], sol: 'sable' },
        elements: [
          { t: 'rocher', x: 150, y: 400, s: 0.9, c: '#c9a26a' },
          { t: 'arbre', k: 'palmier', x: 660, y: 384, s: 0.85 },
          { p: 'raiponce', x: 560, y: 404, s: 0.76, coiffure: 'court', chapeau: null, bouche: 'triste' },
          { p: 'prince', x: 260, y: 404, s: 0.78, yeuxFermes: true, tient: 'canne', fx: 'marche-d', id: 'prince' },
          { t: 'buisson', x: 400, y: 414, s: 0.8, c: '#7a8a4a', z: 'avant' },
        ],
      },
      {
        id: 'les-larmes',
        lieu: T('Le royaume du prince', 'The prince’s kingdom', 'Vương quốc của hoàng tử'),
        titre: T('Les larmes magiques', 'The magic tears', 'Giọt nước mắt nhiệm màu'),
        texte: T(
          'Raiponce reconnaît le prince. Ses larmes tombent sur ses yeux… et il voit de nouveau !',
          'Rapunzel recognizes the prince. Her tears fall on his eyes… and he can see again!',
          'Rapunzel nhận ra hoàng tử. Nước mắt nàng rơi vào mắt chàng… và chàng sáng mắt trở lại!',
        ),
        recit: T(
          'Un jour, le prince entendit une voix qu’il connaissait bien. C’était Raiponce qui chantait ! Elle le reconnut aussitôt, courut vers lui et le serra dans ses bras en pleurant. Deux larmes tombèrent sur les yeux du prince, et soudain, il vit de nouveau, aussi bien qu’avant ! Ensemble, ils rentrèrent dans son royaume, où tout le monde les accueillit avec joie. Ils se marièrent et vécurent heureux pour toujours.',
          'One day, the prince heard a voice he knew well. It was Rapunzel singing! She recognized him at once, ran to him and hugged him, weeping. Two tears fell on the prince’s eyes, and suddenly he could see again, as well as before! Together they returned to his kingdom, where everyone welcomed them with joy. They married and lived happily ever after.',
          'Một ngày nọ, hoàng tử nghe thấy một giọng hát quen thuộc. Đó là Rapunzel! Nàng nhận ra chàng ngay, chạy đến ôm chàng mà khóc. Hai giọt nước mắt rơi vào mắt hoàng tử, và bỗng nhiên chàng nhìn thấy trở lại, sáng rõ như xưa! Họ cùng nhau trở về vương quốc, mọi người vui mừng chào đón. Hai người cưới nhau và sống hạnh phúc mãi mãi.',
        ),
        pistes: T(
          ['Comment le prince retrouve-t-il Raiponce ?', 'Qu’est-ce qui guérit ses yeux ?'],
          ['How does the prince find Rapunzel again?', 'What heals his eyes?'],
          ['Hoàng tử tìm lại Rapunzel nhờ đâu?', 'Điều gì đã chữa lành đôi mắt chàng?'],
        ),
        action: {
          label: T('Verser une larme', 'Shed a tear', 'Rơi nước mắt'),
          aide: T('La magie opère !', 'The magic works!', 'Phép màu xuất hiện!'),
        },
        decor: { ciel: 'jour', fond: ['collines'], sol: 'jardin' },
        elements: [
          { t: 'chateau', x: 600, y: 344, s: 0.72 },
          { p: 'prince', x: 380, y: 404, s: 0.82 },
          { p: 'raiponce', x: 460, y: 406, s: 0.8, coiffure: 'court', bras: 'tendu' },
          { t: 'etincelles', x: 400, y: 330, s: 1.6, fx: 'apparait', c: '#bfe6ff' },
          { t: 'coeur', x: 420, y: 280, s: 1.1, fx: 'eleve', d: 0.8 },
          { t: 'rosier', x: 180, y: 410, s: 0.8 },
          { t: 'fleurs', x: 280, y: 416, s: 0.9, z: 'avant' },
        ],
      },
    ],
  });
})();
