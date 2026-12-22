// Ngưu Lang Chức Nữ — Le Bouvier et la Tisserande — The Cowherd and the Weaver Girl — style papier découpé
(() => {
  const T = (fr, en, vi) => ({ fr, en, vi });
  (window.CONTES ||= []).push({
    id: 'nguu-lang',
    groupe: 'viet',
    style: 'papier',
    emoji: '🌌',
    couleur: '#3a3f8a',
    titre: T('Le Bouvier et la Tisserande', 'The Cowherd and the Weaver Girl', 'Ngưu Lang Chức Nữ'),
    resume: T(
      'Séparés par la Voie lactée, un bouvier et une fée ne se voient qu’une nuit par an, sur un pont d’oiseaux.',
      'Parted by the Milky Way, a cowherd and a fairy meet only one night a year, on a bridge of birds.',
      'Bị dải Ngân Hà chia cắt, chàng chăn trâu và nàng tiên dệt vải mỗi năm chỉ gặp nhau một đêm trên chiếc cầu Ô Thước.',
    ),
    source: T('D’après la légende du septième mois lunaire, racontée au Vietnam et dans toute l’Asie de l’Est.', 'Adapted from the legend of the seventh lunar month, told in Vietnam and across East Asia.', 'Phỏng theo truyền thuyết tháng Bảy âm lịch, lưu truyền ở Việt Nam và khắp Đông Á.'),
    morale: T(
      'Même séparés par la distance, ceux qui s’aiment restent proches par le cœur. Et la patience mérite sa récompense.',
      'Even when distance parts them, those who love each other stay close at heart. And patience earns its reward.',
      'Dù cách xa, những người yêu thương nhau vẫn gần nhau trong tim. Và lòng kiên nhẫn sẽ được đền đáp.',
    ),
    persos: {
      nguu: { t: 'perso', habit: '#3f7d8a', bas: '#2a4a5a', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'khan', khan: '#e2b13c' },
      chuc: { t: 'perso', robe: true, habit: '#f2a0b8', robe2: '#fff0f6', coiffure: 'chignon', cheveux: '#1d1a14', chapeau: 'fleur', cape: '#d6b0ff' },
      trau: { t: 'boeuf', c: '#7a6a5a', cornes: 'longues' },
      ngocHoang: { t: 'perso', habit: '#f2c230', bas: '#c9a227', coiffure: 'chignon', chapeau: 'mu-vua', barbe: '#ffffff', cheveux: '#ffffff', ceinture: '#c0392b', cape: '#c0392b' },
    },
    scenes: [
      {
        id: 'gap-go',
        lieu: T('Les prairies du ciel', 'The meadows of heaven', 'Đồng cỏ nhà trời'),
        titre: T('La rencontre', 'The meeting', 'Gặp gỡ'),
        texte: T(
          'Ngưu Lang garde les buffles du ciel. Un jour, il entend chanter Chức Nữ, la fée qui tisse les nuages.',
          'Ngưu Lang herds the buffaloes of heaven. One day, he hears Chức Nữ singing, the fairy who weaves the clouds.',
          'Ngưu Lang chăn trâu cho nhà trời. Một hôm, chàng nghe tiếng hát của Chức Nữ, nàng tiên dệt mây.',
        ),
        recit: T(
          'Tout là-haut, dans le royaume du ciel, vivait un jeune bouvier nommé Ngưu Lang. Il gardait les buffles de l’Empereur de Jade et jouait de la flûte sous les étoiles. De l’autre côté des prairies, la fée Chức Nữ tissait les nuages : roses pour l’aube, dorés pour le soir. Un jour, elle entendit la flûte ; un jour, il entendit sa chanson. Ils se cherchèrent, se trouvèrent, et aussitôt s’aimèrent. L’Empereur de Jade, touché, leur permit de se marier.',
          'High above, in the kingdom of heaven, lived a young cowherd named Ngưu Lang. He tended the Jade Emperor’s buffaloes and played the flute beneath the stars. On the far side of the meadows, the fairy Chức Nữ wove the clouds: pink for dawn, golden for evening. One day she heard his flute; one day he heard her song. They looked for each other, found each other, and at once fell in love. The Jade Emperor was touched and allowed them to marry.',
          'Trên thiên đình, có chàng Ngưu Lang chăn trâu cho Ngọc Hoàng, thường thổi sáo dưới trời sao. Phía bên kia đồng cỏ, nàng tiên Chức Nữ ngồi dệt mây: mây hồng cho bình minh, mây vàng cho buổi chiều. Một hôm, nàng nghe tiếng sáo; một hôm, chàng nghe tiếng hát. Họ đi tìm nhau, gặp nhau, rồi đem lòng yêu thương. Ngọc Hoàng cảm động, cho hai người nên duyên vợ chồng.',
        ),
        pistes: T(
          ['Quel est le travail de chacun ?', 'De quelles couleurs tisserais-tu les nuages ?'],
          ['What is each one’s work?', 'What colours would you weave the clouds?'],
          ['Mỗi người làm công việc gì?', 'Em sẽ dệt mây màu gì?'],
        ),
        action: {
          label: T('Jouer et chanter', 'Play and sing', 'Thổi sáo và hát'),
          aide: T('La flûte répond à la chanson.', 'The flute answers the song.', 'Tiếng sáo hòa tiếng hát.'),
        },
        decor: { ciel: 'aube', fond: ['nuages'], sol: 'jardin' },
        elements: [
          { p: 'trau', x: 180, y: 404, s: 0.85 },
          { p: 'nguu', x: 310, y: 404, s: 0.95, tient: 'flute', bras: 'tendu' },
          { t: 'notes', x: 400, y: 270, s: 1.3, c: '#d9574a', fx: 'apparait' },
          { p: 'chuc', x: 500, y: 404, s: 0.95, fx: 'arrive-d' },
          { t: 'metier', x: 620, y: 404, s: 1 },
          { t: 'coeur', x: 405, y: 330, s: 0.9, c: '#e2475f', fx: 'apparait', d: 1.6 },
        ],
      },
      {
        id: 'quen-viec',
        lieu: T('Le jardin céleste', 'The heavenly garden', 'Vườn trời'),
        titre: T('Le travail oublié', 'The forgotten work', 'Quên cả công việc'),
        texte: T(
          'Trop heureux, ils oublient tout : les buffles envahissent le palais et le ciel n’a plus de nuages.',
          'Too happy, they forget everything: the buffaloes overrun the palace and the sky has no more clouds.',
          'Mải vui bên nhau, họ quên hết việc: trâu giẫm nát vườn thiên đình, còn bầu trời chẳng có mây.',
        ),
        recit: T(
          'Les deux amoureux étaient si heureux qu’ils en oublièrent leur travail. Du matin au soir, ils se promenaient, riaient et regardaient les étoiles. Le métier à tisser prenait la poussière, et le ciel n’avait plus de nuages. Les buffles, sans gardien, piétinaient les fleurs du palais et broutaient les pêchers de l’Empereur ! Une fois, l’Empereur de Jade les gronda. Ils promirent de faire attention… et oublièrent encore.',
          'The two lovers were so happy that they forgot their work. From morning till night they strolled, laughed and gazed at the stars. The loom gathered dust, and the sky had no more clouds. The buffaloes, with no one to mind them, trampled the palace flowers and nibbled the Emperor’s peach trees! Once, the Jade Emperor scolded them. They promised to be careful… and forgot again.',
          'Đôi vợ chồng hạnh phúc quá nên quên cả công việc. Từ sáng đến tối, họ dạo chơi, cười đùa, ngắm sao. Khung cửi bám đầy bụi, bầu trời chẳng còn mây. Đàn trâu không ai trông, giẫm nát hoa trong vườn thiên đình, gặm cả cây đào của Ngọc Hoàng! Ngọc Hoàng đã nhắc nhở một lần. Họ hứa sẽ chú ý… rồi lại quên.',
        ),
        pistes: T(
          ['Que se passe-t-il quand ils oublient leur travail ?', 'T’arrive-t-il d’oublier quelque chose parce que tu t’amuses ?'],
          ['What happens when they forget their work?', 'Do you ever forget something because you are having fun?'],
          ['Khi họ quên việc, chuyện gì xảy ra?', 'Em có khi nào mải chơi mà quên việc không?'],
        ),
        action: {
          label: T('Les buffles s’échappent', 'The buffaloes break loose', 'Trâu sổng chuồng'),
          aide: T('Oh non, pas les fleurs du palais !', 'Oh no, not the palace flowers!', 'Ôi, đừng giẫm hoa trong vườn!'),
        },
        decor: { ciel: 'palais', fond: ['nuages'], sol: 'jardin' },
        elements: [
          { t: 'dinh', x: 600, y: 370, s: 0.86, toit: '#f2c230', mur: '#c0392b' },
          { p: 'nguu', x: 180, y: 404, s: 0.88, bras: 'tendu' },
          { p: 'chuc', x: 260, y: 404, s: 0.88 },
          { t: 'coeur', x: 220, y: 280, s: 1, c: '#e2475f', fx: 'eleve' },
          { t: 'rosier', x: 420, y: 404, s: 0.9, fx: 'tremble', d: 0.8 },
          { p: 'trau', x: 500, y: 408, s: 0.88, fx: 'arrive-d' },
          { p: 'trau', x: 360, y: 414, s: 0.7, c: '#8a7a6a', fx: 'arrive-d', d: 0.4 },
        ],
      },
      {
        id: 'chia-cat',
        lieu: T('La rivière d’argent', 'The silver river', 'Sông Ngân'),
        titre: T('La Voie lactée', 'The Milky Way', 'Dải Ngân Hà'),
        texte: T(
          'L’Empereur de Jade trace une rivière d’étoiles entre eux. Chacun pleure sur sa rive.',
          'The Jade Emperor draws a river of stars between them. Each weeps on their own shore.',
          'Ngọc Hoàng vạch một dòng sông sao ngăn đôi hai người. Mỗi người khóc một bên bờ.',
        ),
        recit: T(
          'L’Empereur de Jade se fâcha. D’un geste de la manche, il fit couler entre eux une immense rivière d’étoiles : la Voie lactée, qu’on appelle au Vietnam « sông Ngân », la rivière d’argent. Ngưu Lang resta sur une rive avec ses buffles, Chức Nữ sur l’autre avec son métier. Ils reprirent leur travail, mais leur cœur n’y était plus. Chaque soir, ils se regardaient de loin, et leurs larmes tombaient dans la rivière.',
          'The Jade Emperor grew angry. With a sweep of his sleeve, he set a vast river of stars flowing between them: the Milky Way, which in Vietnam is called “sông Ngân”, the silver river. Ngưu Lang stayed on one shore with his buffaloes, Chức Nữ on the other with her loom. They went back to work, but their hearts were not in it. Every evening they gazed at each other from afar, and their tears fell into the river.',
          'Ngọc Hoàng nổi giận. Ngài phất tay áo, một dòng sông sao mênh mông chảy ngăn đôi hai người: đó là dải Ngân Hà, còn gọi là sông Ngân. Ngưu Lang ở bờ bên này với đàn trâu, Chức Nữ ở bờ bên kia với khung cửi. Họ trở lại làm việc, nhưng lòng buồn rười rượi. Mỗi tối, họ nhìn nhau từ xa, nước mắt rơi xuống dòng sông.',
        ),
        pistes: T(
          ['Quel est l’autre nom de la Voie lactée au Vietnam ?', 'La punition te semble-t-elle juste ?'],
          ['What is the Milky Way called in Vietnam?', 'Does the punishment seem fair to you?'],
          ['Dải Ngân Hà còn được gọi là gì?', 'Em thấy hình phạt này có công bằng không?'],
        ),
        action: {
          label: T('Tracer la rivière', 'Draw the river', 'Vạch sông Ngân'),
          aide: T('Une rivière d’étoiles les sépare.', 'A river of stars parts them.', 'Dòng sông sao chia đôi hai người.'),
        },
        decor: { ciel: 'nuit', fond: ['nuages'], sol: 'marbre', cadre: 'aucun' },
        elements: [
          { t: 'voielactee', x: 400, y: 330, s: 0.95, fx: 'apparait' },
          { p: 'ngocHoang', x: 400, y: 268, s: 0.76, bras: 'haut' },
          { t: 'nuage', x: 400, y: 288, s: 1.3 },
          { p: 'nguu', x: 170, y: 408, s: 0.95, bras: 'tendu', bouche: 'triste' },
          { p: 'chuc', x: 630, y: 408, s: 0.95, bras: 'haut', bouche: 'triste' },
        ],
      },
      {
        id: 'cau-o-thuoc',
        lieu: T('Au-dessus de la Voie lactée', 'Above the Milky Way', 'Trên sông Ngân'),
        titre: T('Le pont des oiseaux', 'The bridge of birds', 'Cầu Ô Thước'),
        texte: T(
          'Le septième jour du septième mois, corbeaux et pies forment un pont : les amoureux se retrouvent !',
          'On the seventh day of the seventh month, crows and magpies form a bridge: the lovers meet again!',
          'Mùng bảy tháng Bảy, đàn quạ và chim khách kết cánh thành cầu: đôi vợ chồng gặp lại nhau!',
        ),
        recit: T(
          'Leur chagrin était si grand que l’Empereur de Jade finit par s’attendrir. « Une fois par an, dit-il, le septième jour du septième mois, vous pourrez vous revoir. » Mais comment traverser une rivière sans bateau ? Alors tous les corbeaux et toutes les pies du monde s’envolèrent vers le ciel. Aile contre aile, ils formèrent un grand pont vivant : le pont Ô Thước. Ngưu Lang s’élança d’un côté, Chức Nữ de l’autre, et ils se retrouvèrent au milieu, au-dessus des étoiles.',
          'Their sorrow was so great that the Jade Emperor’s heart softened at last. “Once a year,” he said, “on the seventh day of the seventh month, you may meet.” But how can one cross a river without a boat? Then all the crows and all the magpies of the world flew up to the sky. Wing to wing, they formed a great living bridge: the bridge of Ô Thước. Ngưu Lang ran from one side, Chức Nữ from the other, and they met in the middle, above the stars.',
          'Nỗi buồn của họ lớn đến nỗi Ngọc Hoàng cũng mủi lòng. “Mỗi năm một lần, ngài phán, vào ngày mùng bảy tháng Bảy, các con được gặp nhau.” Nhưng làm sao qua sông khi không có thuyền? Thế là tất cả quạ và chim khách trên đời bay lên trời. Cánh liền cánh, chúng kết thành một chiếc cầu sống: cầu Ô Thước. Ngưu Lang chạy sang từ bờ này, Chức Nữ chạy sang từ bờ kia, và họ gặp nhau giữa cầu, bên trên muôn vàn vì sao.',
        ),
        pistes: T(
          ['Quel jour les amoureux se retrouvent-ils ?', 'Qui forme le pont ?'],
          ['On which day do the lovers meet?', 'Who forms the bridge?'],
          ['Họ gặp nhau vào ngày nào?', 'Ai đã kết thành chiếc cầu?'],
        ),
        action: {
          label: T('Former le pont', 'Form the bridge', 'Bắc cầu Ô Thước'),
          aide: T('Aile contre aile !', 'Wing to wing!', 'Cánh liền cánh!'),
        },
        decor: { ciel: 'nuit', fond: ['nuages'], sol: 'mer', cadre: 'aucun' },
        elements: [
          { t: 'voielactee', x: 400, y: 384, s: 0.95 },
          { p: 'nguu', x: 360, y: 306, s: 0.8, bras: 'tendu', fx: 'arrive-g', d: 0.8 },
          { p: 'chuc', x: 436, y: 306, s: 0.8, bras: 'haut', fx: 'arrive-d', d: 0.8 },
          { t: 'pontpies', x: 400, y: 366, s: 1.2, fx: 'apparait' },
          { t: 'corbeau', x: 160, y: 250, s: 0.8, f: 1, vol: true, ventre: '#ffffff', anim: 'plane', c: '#3a3a5a', fx: 'arrive-g' },
          { t: 'corbeau', x: 630, y: 240, s: 0.8, vol: true, anim: 'plane', c: '#3a3a5a', fx: 'arrive-d' },
          { t: 'coeur', x: 398, y: 200, s: 1, c: '#ff6a86', fx: 'apparait', d: 2.6 },
        ],
      },
      {
        id: 'mua-ngau',
        lieu: T('Sur la terre, au septième mois', 'On earth, in the seventh month', 'Dưới trần gian, tháng Bảy'),
        titre: T('La pluie des larmes', 'The rain of tears', 'Mưa ngâu'),
        texte: T(
          'Quand il pleut doucement au septième mois, on dit que ce sont leurs larmes de joie et d’adieu.',
          'When soft rain falls in the seventh month, people say it is their tears of joy and farewell.',
          'Tháng Bảy có mưa ngâu rả rích, người ta bảo đó là nước mắt mừng tủi của hai người.',
        ),
        recit: T(
          'Au matin, il faut se séparer. Ngưu Lang et Chức Nữ pleurent, de joie de s’être revus et de chagrin de se quitter. Leurs larmes tombent sur la terre en une pluie fine que les Vietnamiens appellent « mưa ngâu ». Ces jours-là, dit-on, on ne voit presque plus de corbeaux, et ils reviennent la tête déplumée d’avoir porté tant de pas ! Les nuits claires, lève les yeux : de chaque côté de la Voie lactée brillent deux étoiles, Altaïr et Véga. Ce sont eux, et ils attendent l’année prochaine.',
          'In the morning they must part. Ngưu Lang and Chức Nữ weep, for joy at having met and for sorrow at leaving. Their tears fall to earth as a fine rain that the Vietnamese call “mưa ngâu”. On those days, they say, there are hardly any crows to be seen, and they come back with bald heads from carrying so many steps! On clear nights, look up: on either side of the Milky Way shine two stars, Altair and Vega. That is them, waiting for next year.',
          'Trời sáng, họ phải chia tay. Ngưu Lang và Chức Nữ khóc, vì vui mừng gặp lại và vì buồn phải xa nhau. Nước mắt rơi xuống trần gian thành làn mưa nhỏ rả rích, gọi là mưa ngâu. Người ta bảo những ngày ấy hiếm thấy quạ, và khi trở về, đầu chúng trụi lông vì đã làm cầu cho bao bước chân! Những đêm trời quang, em hãy ngước nhìn: hai bên dải Ngân Hà có hai ngôi sao sáng, sao Ngưu Lang và sao Chức Nữ. Họ vẫn đang chờ đến năm sau.',
        ),
        pistes: T(
          ['Pourquoi les corbeaux ont-ils la tête déplumée ?', 'Quelles étoiles représentent les amoureux ?'],
          ['Why are the crows’ heads bald?', 'Which stars stand for the lovers?'],
          ['Vì sao quạ bị trụi đầu?', 'Hai ngôi sao nào tượng trưng cho đôi vợ chồng?'],
        ),
        action: {
          label: T('Faire tomber la pluie', 'Let the rain fall', 'Mưa ngâu rơi'),
          aide: T('Une pluie toute douce…', 'A soft, gentle rain…', 'Mưa rơi nhè nhẹ…'),
        },
        decor: { ciel: 'nuit', fond: ['montagnes', 'rizieres'], sol: 'riviere' },
        elements: [
          { t: 'voielactee', x: 400, y: 200, s: 0.8 },
          { t: 'pluie', x: 400, y: 300, s: 1.4, fx: 'apparait' },
          { t: 'chaumiere', x: 200, y: 366, s: 0.86, lumiere: true },
          { p: 'nguu', x: 440, y: 404, s: 0.72, chapeau: 'nonla', habit: '#7a4a2a', bras: 'haut' },
          { p: 'chuc', x: 510, y: 406, s: 0.6, chapeau: null, cape: null, habit: '#c0574a', coiffure: 'tresse' },
          { t: 'corbeau', x: 620, y: 398, s: 0.95, ventre: '#ffffff', fx: 'saute' },
        ],
      },
    ],
  });
})();
