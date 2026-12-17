
(function(){
"use strict";
/* ---------- языки: единый словарь переводов ---------- */
/* Ключ — исходная русская строка, значение — перевод. Чтобы добавить язык, допишите объект рядом с «en» и строку в LANGS. */
var LANGS=[["ru","RU"],["en","EN"]];
var I18N={en:{
"Физическая форма":"Physical",
"Технические":"Technical",
"Психологические":"Mental",
"Ускорение":"Acceleration",
"Скорость":"Pace",
"Ловкость":"Agility",
"Координация":"Balance",
"Высота прыжка":"Jumping Reach",
"Выносливость":"Stamina",
"Сила":"Strength",
"Техника":"Technique",
"Дриблинг":"Dribbling",
"Завершение атаки":"Finishing",
"Первое касание":"First Touch",
"Игра головой":"Heading",
"Опека":"Marking",
"Пас":"Passing",
"Отбор":"Tackling",
"Навесы":"Crossing",
"Дальние удары":"Long Shots",
"Агрессивность":"Aggression",
"Интуиция":"Anticipation",
"Храбрость":"Bravery",
"Самообладание":"Composure",
"Концентрация":"Concentration",
"Принятие решений":"Decisions",
"Решительность":"Determination",
"Импровизация":"Flair",
"Игра без мяча":"Off the Ball",
"Выбор позиции":"Positioning",
"Командная игра":"Teamwork",
"Видение поля":"Vision",
"Работоспособность":"Work Rate",
"Рефлексы":"Reflexes",
"Игра руками":"Handling",
"Игра в воздухе":"Aerial Reach",
"Командование штрафной":"Command of Area",
"Игра ногами":"Kicking",
"Один на один":"One on Ones",
"Выходы":"Rushing Out",
"Физика":"Physical",
"Ментальные":"Mental",
"Вратарские":"Goalkeeping",
"Вратарь":"Goalkeeper",
"Надёжный вратарь, который держит ворота и выходит на подачи, когда это нужно.":"A reliable keeper who holds the goal and comes for crosses when needed.",
"Центральный защитник":"Central Defender",
"Выбивает мяч, выигрывает верховые, страхует партнёра. Основа любой обороны.":"Clears the ball, wins headers and covers his partner. The basis of any defence.",
"Чистый центральный защитник":"No-Nonsense Centre-Back",
"Чистый ЦЗ":"No-Nonsense CB",
"Без затей выбивает мяч и выигрывает единоборства. Не рискует и не играет в пас без нужды.":"Clears the ball and wins duels without fuss. Takes no risks and rarely plays a pass.",
"Созидающий центральный защитник":"Ball-Playing Defender",
"Созидающий ЦЗ":"Ball-Playing CB",
"Начинает атаку из обороны передачей через линии. Нужен там, где команда владеет мячом.":"Starts attacks from the back with passes through the lines. Needed where the team keeps possession.",
"Фланговый центральный защитник":"Wide Centre-Back",
"Фланговый ЦЗ":"Wide CB",
"Смещается к флангу и закрывает пространство за латералем. Нужны скорость и выносливость.":"Shifts to the flank and covers the space behind the full-back. Needs pace and stamina.",
"Забегающий центральный защитник":"Advanced Centre-Back",
"Забегающий ЦЗ":"Advanced CB",
"Выходит с мячом из обороны в полузащиту и подключается к атаке.":"Carries the ball out of defence into midfield and joins the attack.",
"Либеро":"Libero",
"Играет за спинами партнёров, страхует и при случае идёт вперёд с мячом.":"Plays behind team-mates, sweeps up and sometimes carries the ball forward.",
"Фланговый защитник":"Full-Back",
"Остаётся сзади, закрывает фланг и страхует вингера.":"Stays back, covers the flank and protects the winger.",
"Фланговый защитник-инсайд":"Inside Full-Back",
"Защитник-инсайд":"Inside FB",
"Заходит в центр при владении мячом и помогает построению, в обороне остаётся на фланге.":"Steps inside in possession to help build play, stays wide in defence.",
"Крайний атакующий защитник":"Wing-Back",
"Крайний атак. защитник":"Wing-Back",
"Бежит по флангу вверх и вниз, подаёт и подключается к атаке. Требует выносливости.":"Runs the flank up and down, crosses and joins the attack. Needs stamina.",
"Переставленный крайний защитник":"Inverted Wing-Back",
"Перест. защитник":"Inv. Wing-Back",
"Смещается к центру, добавляя надёжности в защите и в построении атаки.":"Moves toward the centre, adding security in defence and help in build-up.",
"Разыгрывающий крайний защитник":"Playmaking Wing-Back",
"Разыгр. защитник":"Playm. Wing-Back",
"Берёт на себя роль плеймейкера с фланга и строит атаку короткими передачами.":"Takes the playmaker role from the flank and builds attacks with short passes.",
"Универсальный крайний атакующий защитник":"Complete Wing-Back",
"Универс. защитник":"Compl. Wing-Back",
"Делает на фланге всё: подаёт, обыгрывает, смещается в центр. Нужен очень сильный игрок.":"Does everything on the flank: crosses, dribbles, drifts inside. Needs a very strong player.",
"Опорный полузащитник":"Anchor",
"Опорный":"Anchor",
"Сидит перед защитой, закрывает центр и подбирает мячи.":"Sits in front of the defence, shuts the centre and picks up loose balls.",
"Оттянутый плеймейкер":"Deep-Lying Playmaker",
"Играет с глубины и раздаёт точные передачи на всё поле.":"Plays from deep and spreads accurate passes across the pitch.",
"Блуждающий плеймейкер":"Roaming Playmaker",
"Свободно перемещается по центру, подбирает мяч и разгоняет атаки. Нужны выносливость и пас.":"Moves freely through the centre, picks up the ball and drives attacks. Needs stamina and passing.",
"Хавбек":"Half Back",
"Опускается между центральных защитников и превращает оборону в линию из трёх.":"Drops between the centre-backs and turns the defence into a line of three.",
"Хавбек-разрушитель":"Ball-Winning Midfielder",
"Прессингует, отбирает мяч и мешает чужим плеймейкерам.":"Presses, wins the ball and stops opposing playmakers.",
"Полузащитник бокс-ту-бокс":"Box-to-Box Midfielder",
"Бокс-ту-бокс":"Box-to-Box",
"Работает на всём поле: помогает в обороне и поддерживает атаку.":"Works all over the pitch: helps in defence and supports the attack.",
"Центральный полузащитник":"Central Midfielder",
"Центр. полузащитник":"Central Mid",
"Простой надёжный игрок: отдаёт мяч, подстраховывает, помогает в обороне.":"A simple reliable player: passes, covers and helps in defence.",
"Каррилеро":"Carrilero",
"Двигается между линиями по горизонтали, закрывает пространство перед защитой и даёт простой пас.":"Shuttles sideways between the lines, shields the defence and keeps the passing simple.",
"Плеймейкер":"Playmaker",
"Забирает мяч и строит игру: короткие и длинные передачи, подсказки партнёрам.":"Takes the ball and runs the game: short and long passes, guidance for team-mates.",
"Атакующий полузащитник":"Attacking Midfielder",
"Подключается к атаке, получает мяч у штрафной и пробует бить.":"Joins the attack, receives near the box and tries shots.",
"Проникающий полузащитник":"Penetrating Midfielder",
"Врывается из глубины в штрафную и в зону между защитниками, создаёт численное преимущество.":"Bursts from deep into the box and the gaps between defenders, creating extra numbers.",
"Выдвинутый плеймейкер":"Advanced Playmaker",
"Живёт между линиями соперника и подаёт форвардам.":"Lives between the opposition lines and feeds the forwards.",
"Треквартиста":"Trequartista",
"Свободный художник за спиной нападающих. Не возвращается назад, зато создаёт и забивает.":"A free spirit behind the strikers. Does not track back, but creates and scores.",
"Теневой нападающий":"Shadow Striker",
"Выходит из глубины за спину защитникам и забивает, а при потере мяча прессингует.":"Runs from deep behind the defenders and scores, then presses when the ball is lost.",
"Фланговый полузащитник":"Wide Midfielder",
"Работает на фланге на оборону и атаку, подаёт и возвращается.":"Works the flank in defence and attack, crosses and tracks back.",
"Крайний полузащитник":"Winger",
"Идёт вдоль бровки, обыгрывает защитника и подаёт.":"Hugs the touchline, beats the full-back and crosses.",
"Переставленный крайний полузащитник":"Inverted Winger",
"Перест. крайний":"Inv. Winger",
"Смещается с фланга в центр и создаёт моменты пасом или дриблингом.":"Drifts from the flank to the centre and creates chances with passes or dribbling.",
"Свободный плеймейкер":"Wide Playmaker",
"Уходит с фланга в центр, забирает мяч и раздаёт передачи с разных позиций.":"Moves inside from the flank, takes the ball and distributes from different areas.",
"Инсайд-форвард":"Inside Forward",
"Уходит с фланга в центр и бьёт по воротам.":"Cuts in from the flank to the centre and shoots.",
"Фланговый форвард":"Wide Forward",
"Играет высоко на фланге почти как нападающий: уходит за спину защитника и завершает атаки.":"Plays high on the flank almost as a striker: runs behind the full-back and finishes attacks.",
"Выдвинутый форвард":"Advanced Forward",
"Постоянно угрожает за спиной обороны, выбегает на длинные передачи.":"Constantly threatens behind the defence and runs onto long passes.",
"Проникающий форвард":"Penetrating Forward",
"Лезет в зоны между защитниками, много двигается без мяча и забегает за линию.":"Probes the gaps between defenders, moves a lot off the ball and runs in behind.",
"Оттянутый форвард":"Deep-Lying Forward",
"Опускается за мячом, держит его и отдаёт партнёрам, подходящим сзади.":"Drops to get the ball, holds it up and sets up team-mates arriving from behind.",
"Таргетмен":"Target Forward",
"Принимает верховые передачи, борется с защитниками и выигрывает вторые мячи.":"Takes aerial passes, battles defenders and wins second balls.",
"Голеадор":"Poacher",
"Живёт в штрафной площади и реализует моменты.":"Lives in the penalty area and converts chances.",
"Ложная девятка":"False Nine",
"Уходит с передней линии в полузащиту, тянет за собой защитника и отдаёт набегающим партнёрам.":"Drops from the front line into midfield, drags a defender out and feeds the runners.",
"Универсальный форвард":"Complete Forward",
"Универс. форвард":"Compl. Forward",
"Умеет всё: забивает, отдаёт, обыгрывает. Редкий тип, нужен очень сильный игрок.":"Does everything: scores, lays off, dribbles. A rare type that needs a very strong player.",
"Прессингующий форвард":"Pressing Forward",
"Прессинг. форвард":"Press. Forward",
"Давит на защитников и вратаря, не даёт спокойно играть с мячом.":"Pressures defenders and the keeper and does not let them play calmly.",
"ВР":"GK",
"ЦЗ":"CB",
"ЗЩ":"FB",
"Защитник (фланг)":"Full-back",
"КЗ":"WB",
"Крайний защитник":"Wing-back",
"ОП":"DM",
"ЦП":"CM",
"ФП":"WM",
"Полузащитник (фланг)":"Wide midfielder",
"АФ":"AW",
"Атакующий полузащитник (фланг)":"Attacking wide midfielder",
"АЦП":"AM",
"Атакующий полузащитник (центр)":"Attacking midfielder (centre)",
"НП":"ST",
"Нападающий":"Striker",
"4-1-2-1-2 ромб":"4-1-2-1-2 diamond",
"Техника и творчество":"Technique and creativity",
"Оборона":"Defence",
"Атака":"Attack",
"Ментальные качества":"Mental qualities",
"Быстрые вингеры":"Fast wingers",
"Быстрые форварды":"Fast strikers",
"Быстрые защитники":"Fast defenders",
"Высокая выносливость":"High stamina",
"Сила и борьба":"Strength and physical duels",
"Игра головой и мощь в воздухе":"Heading and aerial power",
"Креативные центральные полузащитники":"Creative central midfielders",
"Техника и точный пас":"Technique and accurate passing",
"Сильные дриблёры":"Strong dribblers",
"Мастера навесов":"Crossing specialists",
"Стандарты и дальний удар":"Set pieces and long shots",
"Сильный опорник":"Strong holding midfielder",
"Сильные крайние защитники":"Strong full-backs",
"Три надёжных центральных защитника":"Three reliable centre-backs",
"Сильный отбор и агрессия":"Strong tackling and aggression",
"Вратарь с игрой ногами":"Goalkeeper good with his feet",
"Мощный таранный форвард":"Powerful target man",
"Реализация и завершающий удар":"Finishing and composure in front of goal",
"Форварды, готовые прессинговать":"Forwards ready to press",
"Умение играть под прессингом":"Ability to play under pressure",
"Работоспособность и командная игра":"Work rate and teamwork",
"Принятие решений и позиционная игра":"Decision-making and positional play",
"Опыт и лидерские качества":"Experience and leadership",
"Владение под контролем":"Controlled possession",
"Взять под контроль ход матча.":"Take control of the match.",
"Спокойствие в атаке.":"Calm in attack.",
"Играем в короткий пас, строим атаки от обороны и держим мяч. Нужна техничная защита и полузащита.":"We play short passes, build attacks from the back and keep the ball. Needs a technical defence and midfield.",
"Короткие передачи, низкий или средний темп, терпеливое построение.":"Short passes, low or medium tempo, patient build-up.",
"Защитники и вратарь должны хорошо играть ногами.":"Defenders and the keeper must be good with their feet.",
"Узкую игру компенсируют латерали, иначе соперник закроет центр.":"Narrow play is made up for by the full-backs, otherwise the opponent shuts the centre.",
"Против низкого блока добавьте игрока на подключение из глубины.":"Against a low block add a player who runs in from deep.",
"Много передач в своей трети: ошибка защитника сразу даёт шанс сопернику.":"Lots of passes in your own third: a defender's mistake hands the opponent a chance at once.",
"Медленное построение: против глубокого низкого блока атаки застревают.":"Slow build-up: against a deep low block attacks get stuck.",
"Нужны техничные и спокойные игроки, слабые исполнители ломают игру.":"Needs technical and calm players, weak passers ruin the game.",
"Слабые центральные защитники и вратарь без игры ногами.":"Weak centre-backs and a keeper who is poor with his feet.",
"Состав из физических игроков без техники.":"A squad of physical players without technique.",
"Нужно срочно отыгрываться в конце матча: темп слишком низкий.":"You urgently need to chase a result late in the match: the tempo is too low.",
"Контрпрессинг":"Counter-pressing",
"Крайне агрессивный прессинг.":"Extremely aggressive pressing.",
"Атаковать быстро и интенсивно.":"Attack quickly and intensely.",
"Высокая линия, давление на мяч сразу после потери и быстрое возвращение. Нужна выносливость во всём составе.":"High line, pressure on the ball right after losing it and a quick recovery. Needs stamina across the squad.",
"Высокая линия обороны и высокий прессинг, сразу после потери мяча давим.":"High defensive line and high press, we squeeze straight after losing the ball.",
"Вратарь с хорошей игрой ногами и выходами страхует пространство за спиной защиты.":"A goalkeeper who is good with his feet and rushing out covers the space behind the defence.",
"Следите за выносливостью: 3-4 игрока с высокой работоспособностью обязательны.":"Watch stamina: 3-4 players with a high work rate are a must.",
"Ротация обязательна, иначе к концу матча прессинг сломается.":"Rotation is a must, otherwise the press falls apart by the end of the match.",
"Очень большая нагрузка: игроки быстро устают и чаще получают травмы.":"Very high workload: players tire fast and get injured more often.",
"Если прессинг обойдут, за спиной остаётся много свободного места.":"If the press is bypassed, a lot of space is left behind you.",
"Высокая линия уязвима для длинных передач за спину.":"The high line is vulnerable to long balls over the top.",
"Плотный календарь 55–60 матчей без ротации.":"A busy fixture list of 55-60 matches without rotation.",
"Медленные центральные защитники.":"Slow centre-backs.",
"Состав с низкой выносливостью и работоспособностью.":"A squad with low stamina and work rate.",
"Тики-така":"Tiki-taka",
"Доминирование во владении мячом.":"Dominating possession.",
"Комбинационный футбол.":"Combination football.",
"Много коротких комбинаций, команда прижимает соперника и играет в быстрый пас. Самый требовательный к технике стиль.":"Many short combinations, the team pins the opponent back and plays quick passes. The style most demanding on technique.",
"Очень короткие передачи и частая смена позиций.":"Very short passes and frequent position swaps.",
"Каждый игрок должен уметь принять и отдать мяч под давлением.":"Every player must be able to receive and release the ball under pressure.",
"Ложная девятка и плеймейкеры дают преимущество в центре.":"The false nine and playmakers give an advantage in the centre.",
"После потери мяча сразу давите, иначе контратаки опасны.":"Press straight after losing the ball, otherwise counter-attacks are dangerous.",
"Нужны очень техничные игроки во всех линиях.":"Needs very technical players in every line.",
"Потеря мяча в центре ведёт к опасным контратакам.":"Losing the ball in the centre leads to dangerous counter-attacks.",
"Мало ширины: соперник закрывает центр и ждёт.":"Little width: the opponent shuts the centre and waits.",
"Состав без технарей, типичный для нижних дивизионов.":"A squad with no technicians, typical of the lower divisions.",
"Против глубокого блока с быстрыми контратаками.":"Against a deep block with quick counter-attacks.",
"В составе нет ни одного плеймейкера.":"There is not a single playmaker in the squad.",
"Вертикальная «Тики-така»":"Vertical tiki-taka",
"Владение под контролем.":"Controlled possession.",
"Узкое атакующее построение.":"Narrow attacking shape.",
"Тики-така с упором на вертикальные передачи в узкой атаке. Нужны игроки с хорошей игрой без мяча.":"Tiki-taka built on vertical passes in a narrow attack. Needs players with good off-the-ball play.",
"Играем узко: в центре много пасов и подключений полузащитников.":"We play narrow: lots of passes in the centre and midfielders joining in.",
"Латерали или защитники смещаются в центр и страхуют.":"Full-backs or defenders tuck into the centre and cover.",
"Вертикальные передачи на нападающих между линиями защиты.":"Vertical passes to forwards between the defensive lines.",
"Нужен быстрый игрок в атаке, чтобы развивать вертикаль.":"Needs a quick player in attack to develop the vertical play.",
"Фланги остаются пустыми, а передачи через центр легко перехватить.":"The flanks stay empty and passes through the centre are easy to intercept.",
"Высокий риск потерь в своей зоне при вертикальных передачах.":"High risk of turnovers in your own zone with vertical passes.",
"Нужны подвижные полузащитники и нападающие, играющие в комбинации.":"Needs mobile midfielders and forwards who play in combinations.",
"Нет фланговых защитников с хорошей выносливостью.":"No full-backs with good stamina.",
"Соперник сильно давит в центре.":"The opponent presses hard in the centre.",
"Нет техничных и подвижных полузащитников.":"No technical, mobile midfielders.",
"Игра краями":"Wing play",
"Перегрузка флангов.":"Overloading the flanks.",
"Навешивать в штрафную.":"Cross into the box.",
"Растягиваем соперника и подаём в штрафную. Нужны быстрые крайние и сильный игрок на верховые.":"Stretch the opponent and cross into the box. Needs quick wide players and a strong aerial presence.",
"Широкая схема, подачи на дальнюю и ближнюю штангу.":"A wide shape, crosses to the far and near post.",
"Латерали и вингеры работают в паре: один идёт на подачу, второй страхует.":"Full-backs and wingers work in pairs: one goes for the cross, the other covers.",
"Таргетмен и голеадор в штрафной ждут навесов.":"A target man and a poacher in the box wait for crosses.",
"Опорник прикрывает зону, которую оставили латерали.":"The holding midfielder covers the zone the full-backs leave.",
"Центр остаётся слабо защищённым, когда латерали убегают вперёд.":"The centre is left poorly protected when the full-backs run forward.",
"Предсказуемо: соперник ставит высоких защитников и выбивает навесы.":"Predictable: the opponent fields tall defenders and clears the crosses.",
"Без мощного нападающего подачи пропадают зря.":"Without a powerful striker the crosses are wasted.",
"Нет быстрых вингеров и латералей с хорошими навесами.":"No quick wingers or full-backs with good crossing.",
"Против плотной обороны из пяти защитников.":"Against a compact defence of five at the back.",
"В штрафной нет игрока, который выигрывает верховые.":"There is nobody in the box who wins headers.",
"Кратчайший маршрут":"Shortest route",
"Быстрая доставка мяча вперёд.":"Quick delivery of the ball forward.",
"Преодоление прессинга соперника.":"Getting past the opponent's press.",
"Длинные передачи на нападающих и борьба за вторые мячи. Игра без излишеств, зато надёжная.":"Long passes to the forwards and a fight for second balls. Plain football, but reliable.",
"Длинные передачи вперёд, высокий темп.":"Long passes forward, high tempo.",
"Таргетмен выигрывает верховой мяч, голеадор подбирает.":"The target man wins the aerial ball, the poacher picks it up.",
"Полузащитники прессингуют вторые мячи.":"Midfielders press for second balls.",
"Подходит командам с сильной физикой и слабой техникой.":"Suits teams with strong physique and weak technique.",
"Мало владения мячом, команда много обороняется.":"Little possession, the team defends a lot.",
"Всё держится на форварде, который выигрывает верховые.":"Everything rests on a forward who wins headers.",
"Низкая креативность: сложно пробить плотную оборону.":"Low creativity: hard to break down a compact defence.",
"Нападающие невысокие, без силы и прыжка.":"The forwards are short, without strength or jumping.",
"Нужно доминировать в матче с техничным соперником.":"You need to dominate the match against a technical opponent.",
"Полузащитники слабы в отборе и борьбе за вторые мячи.":"Midfielders are weak at tackling and fighting for second balls.",
"Подвижная контратака":"Fluid counter-attack",
"Игра вторым номером.":"Playing as a second striker.",
"Яркие и подвижные контратаки.":"Bright and mobile counter-attacks.",
"Компактная оборона, потом быстрый и гибкий выход вперёд, игроки смещаются между линиями. Нужны скоростные нападающие и вингеры.":"A compact defence, then a quick and flexible break forward, with players moving between the lines. Needs fast forwards and wingers.",
"Средний или низкий блок, мяч отбираем в своей половине.":"Medium or low block, the ball is won in your own half.",
"Высокий темп и быстрый выход вперёд сразу после отбора.":"High tempo and a quick break forward right after winning the ball.",
"Ширина узкая или средняя, фланги открываем на контратаке.":"Narrow or medium width, the flanks open up on the counter.",
"Оттянутый форвард даёт точку опоры для быстрого партнёра.":"The deep-lying forward gives a reference point for a quick partner.",
"Соперник долго держит мяч, команда много обороняется.":"The opponent holds the ball for long, the team defends a lot.",
"Против глубокого низкого блока нет простора для контратак.":"Against a deep low block there is no space for counters.",
"Много движений без мяча: нужны умные и выносливые игроки.":"Lots of off-the-ball movement: needs smart and fit players.",
"Вы фаворит и должны доминировать в матче.":"You are the favourite and must dominate the match.",
"Нападающие медленные.":"The forwards are slow.",
"Соперник сам ждёт ошибок и не открывается.":"The opponent waits for mistakes and does not open up.",
"Прямая контратака":"Direct counter-attack",
"Прямые и организованные контратаки.":"Direct and organised counter-attacks.",
"Отбираем мяч и отдаём вперёд прямо, без лишних комбинаций. Проще и надёжнее подвижной контратаки.":"Win the ball and play it forward directly, without extra combinations. Simpler and more reliable than the fluid counter-attack.",
"Низкий или средний блок, мяч отбираем и сразу отдаём вперёд.":"Low or medium block, win the ball and send it forward at once.",
"Форварды получают длинные передачи за спину обороны.":"Forwards receive long passes behind the defence.",
"Полузащитники поддерживают быстро, без лишних комбинаций.":"Midfielders support quickly, without extra combinations.",
"Нужен хотя бы один быстрый нападающий.":"Needs at least one quick forward.",
"Низкая креативность: без быстрых форвардов нет угрозы.":"Low creativity: without fast forwards there is no threat.",
"Много обороны, если соперник сильнее по владению.":"A lot of defending if the opponent is stronger in possession.",
"Передачи вперёд часто перехватываются.":"Passes forward are often intercepted.",
"Нужно отыгрываться и атаковать позиционно.":"You need to chase the game and attack in positional play.",
"Нет скоростных нападающих.":"No fast forwards.",
"Соперник играет низким блоком и не открывается.":"The opponent plays a low block and does not open up.",
"Катеначчо":"Catenaccio",
"Глубокая и надёжная оборона.":"Deep and reliable defence.",
"Редкие быстрые выпады.":"Rare quick breaks.",
"Плотная оборона со свободным защитником, ставка на надёжность и редкие выпады. Минимум риска.":"A compact defence with a sweeper, relying on reliability and rare breaks. Minimum risk.",
"Глубокая линия, закрыты центр и зона штрафной.":"A deep line, the centre and the penalty area are closed.",
"Свободный защитник страхует партнёров и перехватывает проброс.":"The sweeper covers his team-mates and intercepts through balls.",
"Угловые и штрафные: держите двух игроков для игры головой.":"Corners and free kicks: keep two players for heading.",
"Один быстрый нападающий нужен для выпадов.":"One quick forward is needed for the breaks.",
"Почти нет владения мячом и острых моментов.":"Almost no possession and few real chances.",
"Долгая осада: давление соперника рано или поздно прорывает оборону.":"A long siege: the opponent's pressure breaks the defence sooner or later.",
"Мало голов: много ничьих и побед 1:0.":"Few goals: many draws and 1-0 wins.",
"Вы фаворит и нужны победы в каждом матче.":"You are the favourite and need wins in every match.",
"Нужно срочно отыгрываться.":"You urgently need to chase the game.",
"Нет сильных центральных защитников и свободного защитника.":"No strong centre-backs and no sweeper.",
"В центре всего два полузащитника: соперник с тремя в центре перегружает.":"Only two midfielders in the centre: an opponent with three in the middle overloads you.",
"Нападающим мало поддержки, если не работают фланги.":"The forwards get little support if the flanks do not work.",
"Против схем с тремя в центре (4-3-3, 4-2-3-1).":"Against formations with three in the centre (4-3-3, 4-2-3-1).",
"Нет двух хороших нападающих.":"There are no two good strikers.",
"Фланги без вингеров, фланговые защитники остаются одни.":"No wingers on the flanks, the wide defenders are left on their own.",
"Опорный должен закрывать всю зону перед защитой.":"The holding midfielder must cover the whole zone in front of the defence.",
"Нет сильного опорного полузащитника.":"There is no strong holding midfielder.",
"Соперник играет широко и забрасывает навесы.":"The opponent plays wide and crosses a lot.",
"Один нападающий впереди часто остаётся в одиночестве.":"A lone forward is often left isolated.",
"Два опорных ограничивают подключение к атаке.":"Two holding midfielders limit joining the attack.",
"Нет сильного одинокого форварда.":"There is no strong lone forward.",
"Слабые вингеры и некому создавать моменты.":"Weak wingers and nobody to create chances.",
"Один опорный легко перегружается соперником.":"A single holding midfielder is easily overloaded by the opponent.",
"Вингеры и нападающий уязвимы против плотной обороны.":"Wingers and the striker are vulnerable against a compact defence.",
"Мало быстрых вингеров.":"Few quick wingers.",
"Единственный нападающий изолирован.":"The only striker is isolated.",
"Мало игроков в атаке без подключения вингеров.":"Few players in attack without the wingers joining in.",
"Нужно много забивать.":"You need to score a lot.",
"Нет универсального форварда.":"There is no complete forward.",
"Латерали быстро устают: нужны двое выносливых.":"Full-backs tire quickly: you need two with high stamina.",
"Всего два нападающих и мало атакующих сил.":"Only two strikers and little attacking strength.",
"Нужно владеть мячом и атаковать позиционно.":"You need to keep the ball and attack in positional play.",
"Нет трёх надёжных центральных защитников и выносливых латералей.":"No three reliable centre-backs and no wing-backs with stamina.",
"Ключевые позиции требуют игроков высокого уровня, дешёвые заплатки там заметно проваливаются.":"Key positions need top-level players, cheap stopgaps there fail visibly.",
"Физика и игра в воздухе решают больше техники, берите крепких и опытных игроков.":"Physique and aerial play matter more than technique, sign strong, experienced players.",
"Бюджет мал: ищите свободных агентов и универсалов, сложная техника редко окупается.":"The budget is small: look for free agents and versatile players, complex technique rarely pays off.",
"Верх таблицы":"Top of the table",
"Вы фаворит, соперники сядут в оборону: нужны контроль мяча и глубокий состав с ротацией, нагрузка, скорее всего, высокая (кубки).":"You are the favourite and opponents will sit deep: you need possession and a deep squad with rotation, the workload is probably high (cups).",
"Середина таблицы":"Mid-table",
"Нужна стабильность: подойдут сбалансированные стили. Держите 20–22 основных игрока и несколько молодых, состав не раздувайте.":"You need stability: balanced styles suit you. Keep 20-22 regular players and a few youngsters, do not bloat the squad.",
"Зона вылета":"Relegation zone",
"Задача набрать очки и не вылететь: надёжная оборона и быстрые выпады. Берите опытных и универсальных игроков, планка атрибутов ниже.":"The goal is to pick up points and stay up: a reliable defence and quick breaks. Sign experienced, versatile players, the attribute bar is lower.",
"Критично для игрового движка FM: слабое значение сильно заметно в матче":"Critical for the FM game engine: a weak value is very noticeable in matches",
"подходит уровню":"fits your level",
"подходит составу":"fits your squad",
"Свернуть":"Collapse",
"Показать все характеристики (+":"Show all traits (+",
"Отмечено: ":"Selected: ",
"Отметьте сильные стороны состава: схемы пересортируются, а на стилях появится метка «подходит составу». Ниже будет видно, чего не хватает выбранному стилю.":"Tick your squad's strengths: formations will be re-sorted and styles will get a \"fits your squad\" label. Below you will see what the chosen style lacks.",
"Лучшая схема для «":"Best formation for “",
"Для стиля «":"For the style “",
"» отмеченные качества не влияют на выбор схемы.":"” the selected qualities do not affect the choice of formation.",
"Ваш состав лучше всего подходит стилям: ":"Your squad best suits these styles: ",
"» важны: ":"” these matter: ",
"есть — ":"you have — ",
"пока ничего не отмечено":"nothing selected yet",
"проверьте или докупите — ":"check or sign — ",
"лучше всего":"best fit",
"Подходит вашему составу: ":"Fits your squad: ",
"Отметьте сильные стороны состава, и порядок схем изменится.":"Tick your squad's strengths and the order of formations will change.",
"Минусы":"Downsides",
"Не рекомендуется, когда":"Not recommended when",
"Стиль: ":"Style: ",
"Схема ":"Formation ",
": риски":": risks",
", роль «":", role “",
"Ключевые: ":"Key: ",
"Второстепенные: ":"Secondary: ",
"Развивается тренировками":"Improves with training",
", слот ":", slot ",
"Сменить роль":"Change role",
" (по стилю)":" (by style)",
"Что искать у игрока":"What to look for in a player",
"Ключевые":"Key",
"порог для уровня клуба":"threshold for your club level",
"Второстепенные":"Secondary",
"можно подтянуть тренировками":"can be trained up",
"Совет скаута":"Scout tip",
"Берите игроков, у которых все ключевые атрибуты не ниже порога. Второстепенные можно подтянуть тренировками, поэтому по ним допустимо небольшое отставание.":"Sign players whose key attributes are all at or above the bar. Secondary attributes can be trained, so a small gap there is acceptable.",
"Скопировать список атрибутов":"Copy attribute list",
"Скопировано":"Copied",
"Не удалось скопировать, выделите текст вручную":"Could not copy, select the text manually",
"Поддержка":"Support",
"Полузащита":"Midfield",
"Для сравнения других ролей этой позиции":"For comparing other roles in this position",
"Подходит":"Fits",
"Пока подходит":"Fits for now",
"Почти подходит":"Almost fits",
"Не подходит":"Does not fit",
"Мало данных":"Not enough data",
"Игрок":"Player",
"Введите ключевые атрибуты на шаге 2, и здесь появится вердикт.":"Enter the key attributes in step 2 and the verdict will appear here.",
"Все ключевые атрибуты не ниже порогов для уровня «":"All key attributes are at or above the thresholds for the level “",
"» (главные от ":"” (main ones from ",
"Введённые ключевые атрибуты проходят пороги уровня «":"The entered key attributes pass the thresholds for the level “",
"». Осталось ввести: ":"”. Still to enter: ",
"Не дотягивает на 1 пункт: ":"Short by 1 point: ",
" из ":" of ",
". Для уровня «":". For the level “",
"» допустимо, если нет лучшего варианта.":"” this is acceptable if there is no better option.",
"Ниже порогов уровня «":"Below the thresholds for the level “",
". Такой игрок будет слабым звеном на этой роли.":". Such a player will be a weak link in this role.",
" MUST HAVE ниже порога: ":" MUST HAVE below threshold: ",
"Второстепенные ниже порога: ":"Secondary attributes below threshold: ",
". Их можно подтянуть тренировками.":". They can be improved by training.",
"В вашей схеме ":"In your formation ",
"Позиции «":"The position “",
"» в этой схеме нет.":"” is not in this formation.",
" Она есть в схемах: ":" It is in the formations: ",
"На позиции «":"At the position “",
"» играют: ":"” these roles are played: ",
"Выбранная роль есть в схеме.":"The selected role is in the formation.",
"Выбранной роли в схеме нет, её можно поставить в панели роли на поле.":"The selected role is not in the formation, you can set it in the role panel on the pitch.",
"Лучшая роль для ":"Best role for ",
"Лучшая роль":"Best role",
"Это и есть выбранная роль.":"This is the selected role.",
"Проходит порог уровня, стоит рассмотреть вместо выбранной.":"Passes the level threshold, worth considering instead of the selected one.",
"Совпадение выше, чем у выбранной роли, но порог уровня проходит не по всем ключевым.":"The match is higher than for the selected role, but it does not pass the level threshold on all key attributes.",
"выбрана":"selected",
"в схеме":"in formation",
"Процент считается по введённым атрибутам, пустые считаются равными 10.":"The percentage is calculated from the entered attributes, empty ones count as 10.",
"Вратари":"Goalkeepers",
"Центральные защитники":"Centre-backs",
"Фланговые защитники":"Wide defenders",
"Центральные полузащитники":"Central midfielders",
"Фланговые полузащитники и вингеры":"Wide midfielders and wingers",
"Нападающие":"Forwards",
"Третьего вратаря берите из академии.":"Take the third goalkeeper from the academy.",
"Один запасной может играть и в опорной зоне.":"One backup can also play in the holding role.",
"Запасной, который умеет играть на обеих сторонах, позволяет обойтись тремя.":"A backup who can play on both sides lets you get by with three.",
"Универсал для опорной зоны и центра закрывает обе позиции.":"A versatile player for the holding and central roles covers both.",
"Запасной, умеющий играть слева и справа, заменяет двоих.":"A backup who can play left and right replaces two.",
"Заменой может быть центральный или фланговый игрок, отдельный запасной не обязателен.":"Cover can come from a central or wide player, a dedicated backup is optional.",
"Запасным может быть оттянутый форвард или теневой нападающий.":"The backup can be a deep-lying forward or a shadow striker.",
"Впишите":"Enter",
"Нужно ещё ":"Need {0} more ",
"Хватит, можно +":"Enough, up to +{0}",
"Достаточно":"Enough",
"Лишних: ":"Surplus: {0} ",
"Заполните все":"Fill in all",
"Ниже минимума: ":"Below minimum: {0} {1} ",
"группа":"group",
"группы":"groups",
"Есть лишние игроки":"Some groups have surplus",
"Состав укомплектован":"Squad is complete",
"в основе: ":"starters: ",
"Сколько у вас: ":"How many you have: ",
"Всего":"Total",
"Для схемы ":"For {0}: {1}–{2} senior players plus 3–4 academy youngsters. Workload {3}. ",
" взрослых игроков и 3–4 молодых из академии. Нагрузка ":" For formation ",
"55–60 матчей":"55-60 matches",
"48–51 матч":"48-51 matches",
"Схема":"Formation",
"Центральные ":"Central ",
"Фланг. полузащитники":"Wide mids / wingers",
"Центр. АП":"Central AM",
"Владение":"Possession",
"Прессинг":"Pressing",
"Темп":"Tempo",
"Ширина":"Width",
"Креатив":"Creativity",
"Нагрузка":"Workload",
"Профиль стиля":"Style profile",
"Планка: главные навыки от ":"Bar: main skills from ",
", остальные ключевые ":", other key ones ",
", второстепенные ":", secondary ",
"Подходящие стили: ":"Fitting styles: ",
"Пример: быстрый вингер":"Example: fast winger",
"Все темы":"All topics",
"Тактика":"Tactics",
"Скаутинг":"Scouting",
"Состав и нагрузка":"Squad and workload",
"Все":"All",
"Графика":"Graphics",
"Скины":"Skins",
"Утилиты и редакторы":"Utilities and editors",
"Данные":"Data",
"Скин":"Skin",
"Утилита":"Utility",
"Ваш уровень: ":"Your level: ",
"Что это значит для подбора игроков":"What this means for recruitment",
"Планка атрибутов: главные навыки роли от ":"Attribute bar: main skills of the role from ",
". Подходящие стили: ":". Fitting styles: ",
"Изменить уровень":"Change level",
"Гайды и советы":"Guides and tips",
"Выберите стиль игры, и страница соберёт схемы, роли на каждой позиции и атрибуты для поиска игроков под эти роли.":"Pick a playing style and the page builds formations, roles for every position and the attributes to scout for those roles.",
"Позиция в таблице":"Table position",
"Стиль игры":"Playing style",
"Что есть в составе":"What your squad has",
"Сбросить":"Reset",
"Глубина состава":"Squad depth",
"Сколько игроков нужно на группу в этой схеме. Впишите, сколько их у вас.":"How many players each group needs in this formation. Enter how many you have.",
"Нагрузка в сезоне":"Season workload",
"Обычная: 48–51 матч":"Normal: 48-51 matches",
"Высокая: 55–60 матчей (глубокие кубки)":"Heavy: 55-60 matches (deep cup runs)",
"Группа":"Group",
"Нужно":"Needed",
"У вас":"You have",
"Вывод":"Verdict",
"Как сэкономить на составе":"How to save on squad size",
"Как играть в этом стиле":"How to play this style",
"Состав по ролям":"Squad by role",
"Наведите на карточку, чтобы подсветить игрока на поле. Нажмите, чтобы открыть атрибуты роли.":"Hover a card to highlight the player on the pitch. Click to open the role attributes.",
"Как меняется состав при другой схеме":"How the squad changes with another formation",
"Рекомендуемое число игроков по группам. Текущая схема выделена.":"Recommended number of players per group. The current formation is highlighted.",
"Календарь зависит от лиги. Например, в английском Чемпионшипе 46 матчей лиги, в двух национальных кубках минимум по одному матчу (итого от 48), плей-офф добавляет 2–3 матча, а при глубоком пути в кубках набегает 55–60 игр. Универсальные игроки, закрывающие несколько позиций, позволяют держать состав меньше.":"The calendar depends on the league. For example, an English Championship season is 46 league matches, at least one match in each of the two domestic cups (48 in total), 2-3 more in the play-offs, and a deep cup run pushes it to 55-60 games. Versatile players who cover several positions let you keep a smaller squad.",
"Подходит ли игрок?":"Is the player a fit?",
"Выберите позицию, введите атрибуты и получите вердикт":"Pick a position, enter the attributes and get a verdict",
"Позиция и роль":"Position and role",
"Роль":"Role",
"Имя игрока":"Player name",
"Ключевые атрибуты":"Key attributes",
"1–20, рядом порог для вашего уровня":"1-20, with the threshold for your level next to each",
"Второстепенные атрибуты":"Secondary attributes",
"необязательно,":"optional,",
"полей":"fields",
"Подставить пример":"Fill example",
"Очистить":"Clear",
"Короткие разборы: как собрать тактику, на что смотреть при покупке игроков и как не перегрузить состав.":"Short breakdowns: how to build a tactic, what to look at when signing players and how not to overload the squad.",
"Источники":"Sources",
"Графика, скины, утилиты и данные для FM27: что делает каждый мод, где его искать и чем он рискует.":"Graphics, skins, utilities and data for FM27: what each mod does, where to find it and what it risks.",
"Сведения на середину ноября 2026.":"Information as of mid-November 2026.",
"Как устанавливать":"How to install",
"Осторожно":"Careful",
"Разделы сайта":"Site sections",
"Tactix FM27: тренер и игроки празднуют гол на ночном стадионе":"Tactix FM27: the manager and players celebrate a goal in a night stadium",
"Уровень клуба":"Club level",
"Позиция":"Position",
"Тема":"Topic",
"Категория":"Category",
"Быстрый старт тактики в FM27":"FM27 tactics quick start",
"Стиль — выберите один из 10 стилей или «Чистый лист» (Clean Slate). Стиль задаёт стандартные инструкции и менталитет, поэтому это первое решение.":"Style — pick one of the 10 styles or Clean Slate. The style sets the default instructions and mentality, so it is the first decision.",
"Оценка штаба — у каждого стиля видны два плюса и два минуса, а также метки интенсивности и сложности. Самый требовательный стиль — контрпрессинг: очень высокая интенсивность и высокая сложность.":"Staff feedback — every style shows two pluses and two minuses, plus intensity and complexity tags. The most demanding style is counter-pressing: very high intensity and high complexity.",
"Палец вверх — в игре рядом со стилем может стоять значок «палец вверх». Он показывает, какие стили подходят вашей команде.":"Thumbs up — in the game a thumbs-up icon can appear next to a style. It shows which styles suit your team.",
"Схемы — с мячом и без мяча формации выбираются отдельно, и они могут отличаться.":"Formations — in and out of possession formations are chosen separately and can differ.",
"Менталитет — семь ступеней от «Очень оборонительный» до «Очень атакующий». Стиль ставит свою, менять её нужно только при необходимости.":"Mentality — seven levels from Very Defensive to Very Attacking. The style sets its own, change it only when needed.",
"Роли — у каждой позиции есть роль с мячом и роль без мяча. Звёзды в списке ролей показывают, насколько игрок в этом слоте ей подходит.":"Roles — every position has a role in possession and a role out of possession. The stars in the role list show how well the player in that slot fits it.",
"Инструкции — с мячом они делятся на «Построение», «Продвижение» и «Финальная треть», без мяча на высокий прессинг, средний и низкий блок. Начните со стандартных.":"Instructions — in possession they are split into Buildup, Progression and Final Third, out of possession into High Press, Mid Block and Low Block. Start with the defaults.",
"Тактическая эффективность":"Tactical effectiveness",
"Что это — в FM27 она заменила прежнюю «слаженность тактики». Учитываются класс игроков, понимание тактики, вера в философию тренера и знание соперника.":"What it is — in FM27 it replaced the old tactical familiarity. It takes into account player ability, tactical understanding, belief in the manager's philosophy and knowledge of the opposition.",
"Класс игрока — складывается из способностей и пригодности к роли. Если в «Взглядах игрока» роль плохо подходит, лучше сменить роль или игрока.":"Player ability — made up of capability and role suitability. If Player Views show a poor role fit, change the role or the player.",
"Вера в тренера — влияют поддержка менеджера, отношения с партнёрами и штабом, любимый стиль и результаты.":"Belief in the manager — influenced by the manager's support, relationships with team-mates and staff, preferred style and results.",
"Знание соперника — дайте аналитикам время подготовить отчёт перед матчем, иначе эффективность будет ниже.":"Knowledge of the opposition — give the analysts time to prepare a report before the match, otherwise effectiveness will be lower.",
"Сложность и физическая нагрузка":"Complexity and physical load",
"Сложность — каждая командная, личная и против-соперника инструкция повышает сложность, и игрокам труднее понять тактику. Начинайте с простой и добавляйте инструкции по мере того, как команда привыкает.":"Complexity — every team, player and opposition instruction raises complexity, and players find the tactic harder to understand. Start simple and add instructions as the team adapts.",
"Интенсивность — отслеживается отдельно от сложности. Агрессивный прессинг, жёсткий отбор и высокий темп расходуют силы.":"Intensity — tracked separately from complexity. Aggressive pressing, hard tackling and high tempo use up energy.",
"Небольшой состав — если игроки быстро выдыхаются, снизьте прессинг, жёсткость и темп, а не усложняйте тактику.":"Small squad — if players tire quickly, lower the pressing, tackling and tempo instead of making the tactic more complex.",
"Тренировка и терпение":"Training and patience",
"Понимание тактики — оно делится на восемь областей: схема с мячом, стиль передач, построение, создание моментов, схема без мяча, линия давления, интенсивность прессинга и ловушка прессинга.":"Tactical understanding — it is split into eight areas: in-possession shape, passing style, build-up, chance creation, out-of-possession shape, line of engagement, pressing intensity and pressing trap.",
"Тренируйте слабое — смотрите самые слабые области и выбирайте главную тренируемую тактику в разделе «Тренировка», вместо случайных занятий.":"Train the weak spots — look at the weakest areas and set your primary trained tactic in the Training menu instead of running random sessions.",
"Не дёргайтесь — не меняйте тактику после нескольких неудачных матчей. Командам нужно время привыкнуть, особенно после смены стиля.":"Stay calm — do not change the tactic after a few bad results. Teams need time to settle, especially after a change of style.",
"Как искать игрока под роль":"How to find a player for a role",
"Порядок — выберите лигу и место в таблице, стиль, схему, затем нажмите на позицию на поле. Справа будут атрибуты выбранной роли.":"Order — choose the league and table position, the style, the formation, then click a position on the pitch. The attributes of the chosen role appear on the right.",
"Ключевые и второстепенные — ключевые должны быть не ниже порога вашего уровня, второстепенные можно подтянуть тренировками. У главных навыков порог выше, остальные ключевые чуть ниже.":"Key and secondary — key attributes should be at or above the threshold for your level, secondary ones can be trained up. The main skills have a higher threshold, the other key ones are a little lower.",
"MUST HAVE — тег ставится на навыки, которые сильнее всего влияют на матч: ускорение и скорость, если они ключевые для роли, и главный ментальный навык. Их стоит проверять первыми.":"MUST HAVE — the tag marks the skills that affect matches most: acceleration and pace if they are key for the role, and the main mental skill. Check them first.",
"Отчёт скаута — после находки откройте его: в FM27 он показывает, подходит ли игрок вашей системе.":"Scout report — once you find someone, open it: in FM27 it shows whether the player suits your system.",
"Проверка игрока перед покупкой":"Checking a player before you buy",
"Блок «Подходит ли игрок?» — выберите позицию и роль, впишите ключевые атрибуты, и вердикт скажет, проходит ли игрок планку вашего уровня.":"The Is the player a fit? block — pick the position and role, enter the key attributes and the verdict says whether the player passes the bar for your level.",
"Почти подходит — если не хватает одного пункта по одному атрибуту, игрока можно рассмотреть, когда лучшего варианта нет. Если же MUST HAVE ниже порога, вердикт строже.":"Almost fits — if one attribute is short by one point, the player can be considered when there is no better option. If a MUST HAVE is below the threshold, the verdict is stricter.",
"Лучшая роль — чем больше атрибутов введено, тем точнее приложение выберет роль. Пустые поля считаются средними (10), и точность падает.":"Best role — the more attributes you enter, the more accurately the app picks a role. Empty fields count as average (10) and accuracy drops.",
"Другая роль — если игрок лучше подходит другой роли на этой позиции, подумайте, есть ли она в вашей схеме.":"Another role — if the player suits another role at this position better, think about whether your formation has it.",
"Глубина состава и календарь":"Squad depth and the calendar",
"Календарь зависит от лиги. Например, в Чемпионшипе 46 матчей лиги, минимум по одному матчу в кубках, итого от 48. С плей-офф это 50–51, а при долгом пути в кубках 55–60.":"The calendar depends on the league. For example, the Championship has 46 league matches, at least one match in each cup, 48 in total at minimum. With the play-offs that is 50-51, and with a long cup run 55-60.",
"Не перекупайте — раздел «Глубина состава» показывает по группам, сколько игроков нужно и сколько есть. Лишних лучше не покупать, а недостающих добирать.":"Do not overbuy — the Squad depth section shows by group how many players you need and how many you have. It is better not to buy surplus players and to fill the gaps instead.",
"Универсалы — игрок, закрывающий две позиции, экономит место в заявке. Учитывайте их, когда считаете состав.":"Versatile players — a player who covers two positions saves a place in the squad. Count them when you work out your squad.",
"Нагрузка — при высокой нагрузке рекомендуемое число игроков в каждой группе растёт на одного.":"Workload — with a heavy workload the recommended number of players in each group goes up by one.",
"Типичные ошибки":"Common mistakes",
"Слишком много инструкций — тактику сложно понять, и эффективность падает. Уберите лишнее.":"Too many instructions — the tactic is hard to understand and effectiveness drops. Remove the extras.",
"Смена тактики после двух-трёх поражений — даже хорошая схема нуждается во времени.":"Changing the tactic after two or three defeats — even a good formation needs time.",
"Покупка под схему, а не под роль — смотрите, какую роль игрок будет играть и как он на ней оценён.":"Buying for the formation, not the role — look at which role the player will play and how he is rated in it.",
"Три игрока на одну позицию — зато нет никого на фланге. Проверяйте глубину по группам, а не общее число игроков.":"Three players for one position — and nobody on the wing. Check depth by group, not the total number of players.",
"Интенсивный стиль в маленьком составе — контрпрессинг без ротации выматывает команду к середине сезона.":"An intense style in a small squad — counter-pressing without rotation wears the team out by mid-season.",
"Возвращает настоящие названия клубов, турниров, стадионов и наград. Работает на существующих сохранениях. Папки dbc, edt и lnc нужно положить в папки всех версий базы, а не только новейшей.":"Restores real names of clubs, competitions, stadiums and awards. Works on existing saves. The dbc, edt and lnc folders must be placed in the folders of all database versions, not just the newest one.",
"бесплатно":"free",
"v2 от 30 октября":"v2 of 30 October",
"Около 558 тысяч портретов игроков в стиле вырезок. Распаковывается в папку graphics внутри Documents/Sports Interactive/Football Manager 27, после чего обновляется кэш.":"About 558 thousand cut-out style player portraits. Extract into the graphics folder inside Documents/Sports Interactive/Football Manager 27, then refresh the cache.",
"14,9 ГБ":"14.9 GB",
"Очень большой архив":"Very large archive",
"Около 93 тысяч логотипов клубов и турниров размером 512 px. Устанавливается так же, как портреты.":"About 93 thousand club and competition logos at 512 px. Installs the same way as the portraits.",
"2D-изображения форм клубов 12 стран. Меняют экраны клуба, но не 3D-форму в матче.":"2D kit images for clubs of 12 countries. They change the club screens, but not the 3D kits in matches.",
"Реалистичные портреты для нью-генов, мужские и женские. Инструмент для сохранений работает на FM27, старая программа чтения памяти нет.":"Realistic portraits for newgens, male and female. The save-file tool works on FM27, the old memory reader does not.",
"200 портретов, созданных ИИ. Привязываются к игрокам вручную по ID через config.xml.":"200 AI-generated portraits. They are assigned to players manually by ID via config.xml.",
"Много ручной работы":"A lot of manual work",
"Возвращает боковое меню и экраны штата как в FM24, сохраняя навигацию FM27. На Windows закройте игру и запустите Install.bat, на Mac Install.command.":"Brings back the sidebar and staff screens from FM24 while keeping the FM27 navigation. On Windows close the game and run Install.bat, on Mac Install.command.",
"Меняет файлы игры":"Modifies game files",
"Добавляет «пиццы» атрибутов, дополнительную статистику, анализ матча и тепловые карты. Устанавливается через Install.bat.":"Adds attribute pizza charts, extra statistics, match analysis and heatmaps. Installed with Install.bat.",
"Заменяет 10 файлов, конфликтует с Comeback":"Replaces 10 files, conflicts with Comeback",
"Почти чёрная цветовая схема, хорошо смотрится на OLED. В основном визуальный скин.":"A near-black colour scheme that looks good on OLED. Mostly a visual skin.",
"Переработанные профили игроков с «пиццами» и таблицами. Проверен на 1920×1080 и 1440×810.":"Reworked player profiles with pizza charts and tables. Tested at 1920×1080 and 1440×810.",
"Светлая тема в бело-синих тонах. Нужен плагин BepInEx, иначе текст становится нечитаемым.":"A light theme in white and blue tones. Needs the BepInEx plugin, otherwise the text becomes unreadable.",
"Нужен BepInEx":"Needs BepInEx",
"Ретро-оформление в духе 90-х с пиксельными шрифтами. Проверен только на 2560×1440.":"A retro 90s look with pixel fonts. Tested only at 2560×1440.",
"Заменяет 13 файлов":"Replaces 13 files",
"Чёрно-серо-золотая тема с упором на экраны финансов. Есть необязательные картинки стадионов и городов.":"A black, grey and gold theme with a focus on finance screens. Optional stadium and city images are included.",
"Будущие версии могут просить донаты":"Future versions may ask for donations",
"Внешний редактор в реальном времени: атрибуты, контракты, финансы, травмы и многое другое, с отменой изменений. Бета, открытый код.":"An external live editor: attributes, contracts, finances, injuries and much more, with undo. Beta, open source.",
"Сохранённые правки необратимы":"Saved edits are permanent",
"Редактор молодёжного набора, «ДНК академии» и живой редактор. На Mac редактирование работает только на Apple Silicon.":"A youth intake editor, academy DNA and a live editor. On Mac editing works only on Apple Silicon.",
"Ранняя версия":"Early version",
"Инструмент только для чтения: скрытые атрибуты, потенциал и склонность к травмам.":"A read-only tool: hidden attributes, potential and injury proneness.",
"Раскрывает скрытую информацию":"Reveals hidden information",
"Панель матча: сети передач, тепловые карты и карты событий. Нужны BepInEx 6 и отдельная панель, которая открывается как index.html.":"A match dashboard: passing networks, heatmaps and event maps. Needs BepInEx 6 and a separate dashboard that opens as index.html.",
"Нужен BepInEx 6":"Needs BepInEx 6",
"ИИ-помощник по трансферам и планированию состава, открывается клавишей F7. Пока не читает атрибуты штата.":"An AI assistant for transfers and squad planning, opened with the F7 key. It does not yet read staff attributes.",
"Win/Steam (Mac эксперимент)":"Win/Steam (Mac experimental)",
"Возможны расходы на ИИ-сервис":"AI service costs are possible",
"Добавляет менеджеру личную жизнь и финансы, открывается клавишей F10. Ранние сборки имели баг со сбросом, исправлен в 1.1.6 и 1.1.7.":"Gives the manager a personal life and finances, opened with the F10 key. Early builds had a reset bug, fixed in 1.1.6 and 1.1.7.",
"Импортирует, включает и выключает скины и делает их резервные копии. Не решает проблемы совместимости, ещё в разработке.":"Imports, enables and disables skins and makes backups of them. It does not solve compatibility problems and is still in development.",
"Пропускает заставку при запуске. Разработан на Linux, на Mac не проверялся.":"Skips the intro at startup. Developed on Linux, not tested on Mac.",
"Выбор формы на матч, мячей и формы арбитров.":"Choose match kits, balls and referee kits.",
"Экспериментальный, нужен BepInEx 6":"Experimental, needs BepInEx 6",
"Скрывает атрибуты в пользу статистики. Совместимость не подтверждена, права на распространение графики не выяснены.":"Hides attributes in favour of statistics. Compatibility is not confirmed and redistribution rights for the graphics have not been established.",
"под вопросом":"in question",
"Не рекомендуется без проверки":"Not recommended without checking",
"Публичный выпуск планировался на начало декабря, у ранней версии для подписчиков есть жалобы на совместимость после последнего обновления.":"The public release was planned for early December, and the early supporter version has compatibility complaints after the latest update.",
"Базы нижних лиг и исторические базы":"Lower-league and historical databases",
"сообщество":"community",
"Надёжных готовых вариантов для FM27 на момент обзора не было. Не рассчитывайте, что базы FM24 или FM26 подойдут. Базы обычно требуют новой карьеры.":"There were no reliable ready-made options for FM27 at the time of the review. Do not assume FM24 or FM26 databases will work. Databases usually require a new career.",
"Только для новой карьеры":"New career only",
"В Workshop FM27 две категории: «Тактики» и «Обновления лиг и данных». Всё бесплатно.":"The FM27 Workshop has two categories: Tactics and League & Data Updates. Everything is free.",
"Работает только в версии Steam, но не в Epic Games Store, Microsoft Store, Game Pass и на консолях.":"It works only in the Steam version, not in the Epic Games Store, Microsoft Store, Game Pass or on consoles.",
"Подписка: Steam → «Центр сообщества» игры → вкладка Workshop → «Подписаться». Steam сам скачает и обновит. Отписка — там же или «Ваши предметы» → «Подписки».":"Subscribing: Steam → the game's Community Hub → Workshop tab → Subscribe. Steam downloads and updates it. To remove it, unsubscribe there or go to Your Items → Subscribed Items.",
"Обновления лиг и данных рассчитаны на новую карьеру, а не на старые сохранения.":"League and data updates are meant for a new career, not for old saves.",
"В описании предмета должна быть указана версия FM27, под которую он сделан.":"The item description should name the FM27 version it was made for.",
"Сделайте резервную копию сохранений и включите автосохранения в новый файл каждый раз.":"Back up your saves and turn on autosaves into a new file each time.",
"Проверьте, что мод подходит вашей платформе (Windows, Mac, Steam) и версии игры.":"Check that the mod suits your platform (Windows, Mac, Steam) and game version.",
"Графику (портреты, логотипы, формы) распакуйте в папку graphics внутри Documents/Sports Interactive/Football Manager 27 и обновите кэш в игре.":"Extract graphics (portraits, logos, kits) into the graphics folder inside Documents/Sports Interactive/Football Manager 27 and refresh the cache in the game.",
"Скины и утилиты ставьте по инструкции автора: чаще всего запускается Install.bat (Windows) или Install.command (Mac) при закрытой игре.":"Install skins and utilities following the author's instructions: most often you run Install.bat (Windows) or Install.command (Mac) with the game closed.",
"Если что-то сломалось, в Steam используйте «Проверить целостность файлов игры», чтобы вернуть оригинальные файлы.":"If something breaks, use Verify integrity of game files in Steam to restore the original files.",
"Скины, заменяющие файлы игры, конфликтуют друг с другом. Не запускайте два сразу, не вернув оригиналы.":"Skins that replace game files conflict with each other. Do not run two at once without restoring the originals.",
"Живые редакторы записывают изменения навсегда после сохранения. Всегда делайте копию сохранения.":"Live editors write changes permanently after saving. Always keep a copy of the save.",
"Инструменты скаутинга (Moleman, Genie Scout) показывают скрытую информацию и ломают реалистичную карьеру, где вы ищете игроков сами.":"Scouting tools (Moleman, Genie Scout) show hidden information and spoil a realistic career where you scout players yourself.",
"Неподписанные программы могут вызвать предупреждение системы. Проверьте автора и хеш файла, прежде чем обходить предупреждение.":"Unsigned programs can trigger a system warning. Check the author and the file hash before bypassing a warning.",
"После обновления игры проверьте версию каждого мода заново.":"After a game update, check the version of every mod again.",
"Нужно ещё {0}":"Need {0} more",
"Хватит, можно +{0}":"Enough, up to +{0}",
"Лишних: {0}":"Surplus: {0}",
"Ниже минимума: {0} {1}":"Below minimum: {0} {1}",
"Для схемы {0}: {1}–{2} взрослых игроков и 3–4 молодых из академии. Нагрузка {3}.":"For {0}: {1}–{2} senior players plus 3–4 academy youngsters. Workload {3}.",
"{0} ролей зависят от скорости и ускорения, а быстрых игроков на этом уровне мало.":"{0} roles depend on pace and acceleration, and fast players are scarce at this level.",
"{0} фланг остаётся без прикрытия: и защитник, и вингер в атаке.":"{0} flank is left uncovered: both the full-back and the winger are on Attack.",
"В центре поля нет игрока с обязанностью «Оборона»: защита остаётся без прикрытия.":"There is no midfielder on the «Defence» duty: the back line is left without cover.",
"Вертикальная игра требует и техники, и выносливости: для вашего бюджета это дорого.":"Vertical play needs both technique and stamina: that is expensive for your budget.",
"Взять схему с экрана «Тактика»":"Take the scheme from the «Tactics» screen",
"Созидающий вратарь рискует с мячом, а стиль требует простой глубокой обороны.":"A ball-playing goalkeeper takes risks with the ball, while this style needs a simple deep defence.",
"Выберите схему с вингерами или крайними защитниками, например 4-3-3 или 4-4-2.":"Pick a formation with wingers or wing-backs, for example 4-3-3 or 4-4-2.",
"Высокая нагрузка и прессинг: без ротации игроки быстро выдохнутся.":"High workload plus pressing: without rotation the players will burn out quickly.",
"Где эта схема работает лучше всего":"Where this scheme works best",
"Глубина и нагрузка":"Depth and workload",
"Дайте атакующую роль вингеру или игроку центра, чтобы кто-то подключался к форварду.":"Give a winger or a central player an attacking role so someone joins the striker.",
"Дайте обязанность «Атака» форварду или вингеру.":"Give the striker or a winger the «Attack» duty.",
"Держите глубокий состав и чаще ротируйте игроков в кубках.":"Keep a deep squad and rotate players more often in the cups.",
"Для вашего положения в таблице лучше подходят стили: {0}.":"Styles that suit your table position better: {0}.",
"Для стиля «{0}» лучше подходят схемы: {1}.":"Formations that suit the «{0}» style better: {1}.",
"Есть неудачные сочетания ролей.":"Some role combinations don't work well.",
"Замените его на «Центрального защитника».":"Replace him with a «Central Defender».",
"Замените часть сложных ролей на более простые: нужных игроков на этом уровне мало или они дорогие.":"Swap some demanding roles for simpler ones: the players you need are scarce or expensive at this level.",
"Защитник с выходом вперёд не нужен в плотной обороне.":"An advancing defender is not needed in a compact defence.",
"Играйте компактнее или выберите стиль с меньшей нагрузкой.":"Play more compactly or choose a style with a lower workload.",
"Изменения сохранены.":"Changes saved.",
"Изменить":"Edit",
"Изменить схему":"Edit scheme",
"Импорт":"Import",
"Импортировано схем: {0}.":"Schemes imported: {0}.",
"Контрпрессинг требует выносливости и глубокого состава, а в этой лиге или позиции ресурсов обычно не хватает.":"Counter-pressing needs stamina and a deep squad, and this league or table position usually lacks the resources.",
"Левый":"Left",
"Лучшая схема для этого стиля.":"The best formation for this style.",
"Можно хранить не больше {0} схем: удалите ненужные.":"You can keep at most {0} schemes: delete the ones you don't need.",
"Мои схемы":"My schemes",
"На позиции {0} замените «{1}» на «{2}».":"At {0}, replace «{1}» with «{2}».",
"Нагрузка и размер состава соответствуют уровню.":"Workload and squad size fit the level.",
"Название":"Name",
"Название схемы":"Scheme name",
"Назначьте одному из центральных полузащитников роль с обязанностью «Оборона».":"Give one of the central midfielders a role with the «Defence» duty.",
"Например: контратаки на выезде":"For example: away counter-attacks",
"Не удалось прочитать файл: нужен файл, скачанный из этой вкладки.":"Could not read the file: it must be a file downloaded from this tab.",
"Не удалось скачать файл.":"Could not download the file.",
"Нет ни одной роли с обязанностью «Атака»: атаки будут медленными и предсказуемыми.":"No role has the «Attack» duty: attacks will be slow and predictable.",
"Новая схема":"New scheme",
"Нужно минимум {0}, комфортно {1} игроков основного состава.":"At least {0} first-team players are needed, {1} for comfort.",
"Обязанности ролей сбалансированы.":"Role duties are balanced.",
"Она показывает, насколько схема логична и реалистична для выбранного уровня. Результат в самой игре она не гарантирует.":"It shows how logical and realistic a scheme is for the chosen level. It does not guarantee results in the game itself.",
"Оставьте двух плеймейкеров, остальных замените на более простые роли.":"Keep two playmakers and replace the rest with simpler roles.",
"Отдайте на этом фланге одному из двух роль с обязанностью «Поддержка».":"On this flank give one of the two a role with the «Support» duty.",
"Открыть на поле":"Open on the pitch",
"Отличная схема для вашего уровня":"An excellent scheme for your level",
"Отмена":"Cancel",
"Оценка {0} из 100":"Score {0} out of 100",
"Переведите одну-две роли на «Поддержку», чтобы команду не раскрывали на контратаках.":"Switch one or two roles to «Support» so the team isn't exposed to counter-attacks.",
"Подробнее":"Details",
"Пока нет сохранённых схем":"No saved schemes yet",
"Поставьте обычного вратаря.":"Use a regular goalkeeper.",
"Поставьте обязанность «Оборона» центральному защитнику и одному игроку центра поля.":"Give the «Defence» duty to a central defender and one central midfielder.",
"Почти нет ролей с обязанностью «Оборона»: после потери мяча команда уязвима.":"Almost no roles have the «Defence» duty: the team is vulnerable after losing the ball.",
"Правый":"Right",
"Предварительная оценка":"Preliminary score",
"Рабочая схема, но есть слабые места":"A workable scheme, but with weak spots",
"Расстановка":"Line-up",
"Реалистичность атрибутов":"Attribute realism",
"Рискованная схема для этого уровня":"A risky scheme for this level",
"Роли в основном соответствуют выбранному стилю.":"The roles mostly match the chosen style.",
"Роли и баланс":"Roles and balance",
"Роли плохо сочетаются.":"The roles combine poorly.",
"Роли по позициям":"Roles by position",
"Роли по силам игрокам вашего уровня.":"The roles are within reach of players at your level.",
"Роли подходят стилю и дополняют друг друга.":"The roles suit the style and complement each other.",
"Роли реалистично укомплектовать на этом уровне.":"These roles can realistically be staffed at this level.",
"Роли слабо подходят стилю «{0}»: совпадает {1} из {2} позиций.":"The roles fit the «{0}» style poorly: {1} of {2} positions match.",
"Сбросить роли по стилю":"Reset roles to the style",
"Сделайте роли форвардов разными: один опускается за мячом, другой убегает за спину.":"Make the strikers' roles different: one drops deep, the other runs in behind.",
"Сильные стороны":"Strengths",
"Слабые места":"Weak spots",
"Слишком много плеймейкеров ({0}): не хватит игроков для отбора и страховки.":"Too many playmakers ({0}): there won't be enough players to win the ball and cover.",
"Слишком много ролей с обязанностью «Атака»: {0}.":"Too many roles with the «Attack» duty: {0}.",
"Сложных ролей {0}, а на этом уровне реально укомплектовать около {1}.":"There are {0} demanding roles, while about {1} can realistically be staffed at this level.",
"Соберите свою схему, выберите лигу и позицию в таблице, и страница оценит её по пяти критериям и подскажет, что исправить. Схемы хранятся в вашем браузере.":"Build your scheme, pick a league and table position, and the page will rate it on five criteria and suggest what to fix. Schemes are stored in your browser.",
"Соберите схему слева или сохраните ту, что сейчас открыта на экране «Тактика». Для каждой схемы я посчитаю оценку и подскажу, что исправить.":"Build a scheme on the left or save the one currently open on the «Tactics» screen. For each scheme you get a score and tips on what to fix.",
"Сохранено: {0}":"Saved: {0}",
"Сохранить в мои схемы":"Save to my schemes",
"Сохранить изменения":"Save changes",
"Сохранить схему":"Save scheme",
"Сохранённые схемы":"Saved schemes",
"Стиль «{0}» плохо подходит лиге «{1}»: {2}.":"The «{0}» style is a poor fit for the «{1}»: {2}.",
"Стиль «{0}» рекомендован для позиции «{1}».":"The «{0}» style is recommended for the «{1}» position.",
"Стиль «{0}» хорошо работает в лиге «{1}».":"The «{0}» style works well in the «{1}».",
"Стиль и уровень":"Style and level",
"Стиль игры через фланги, а широких игроков нет.":"The style is play through the flanks, but there are no wide players.",
"Стиль плохо подходит вашему уровню.":"The style is a poor fit for your level.",
"Стиль подходит, но с оговорками.":"The style fits, with some reservations.",
"Стиль соответствует вашему уровню.":"The style matches your level.",
"Схема {0} лучше всего подходит стилю «{1}».":"The {0} formation suits the «{1}» style best.",
"Схема {0} не входит в рекомендованные для стиля «{1}».":"The {0} formation is not among those recommended for the «{1}» style.",
"Схема и стиль":"Formation and style",
"Схема на экране «Тактика»":"Scheme on the «Tactics» screen",
"Схема не из рекомендованных для стиля.":"The formation is not among those recommended for the style.",
"Схема подходит стилю.":"The formation suits the style.",
"Схема сохранена во вкладке «Мои схемы».":"Scheme saved in the «My schemes» tab.",
"Схема требует до {0} игроков основного состава: для вашего бюджета это много.":"This formation needs up to {0} first-team players: that is a lot for your budget.",
"Точно удалить?":"Really delete?",
"У двух форвардов одинаковая роль: они будут мешать друг другу.":"Both strikers have the same role: they will get in each other's way.",
"Удалить":"Delete",
"Файл со схемами скачивается. Копия также отправлена в буфер обмена.":"The schemes file is downloading. A copy was also sent to the clipboard.",
"Форвард отходит назад, а бежать в штрафную некому.":"The striker drops deep and nobody runs into the box.",
"Хорошая схема, нужны небольшие доработки":"A good scheme that needs minor tweaks",
"Часть ролей слишком требовательна для уровня.":"Some roles are too demanding for the level.",
"Что исправить":"What to fix",
"Что нужно от игроков (планка вашего уровня: {0})":"What you need from players (your level's bar: {0})",
"Экспорт":"Export",
"Эта схема не входит в рекомендованные для стиля, поэтому на поле её открыть нельзя.":"This formation is not among those recommended for the style, so it cannot be opened on the pitch.",
"Это расчётная оценка, а не симуляция матчей.":"This is a calculated rating, not a match simulation.",
"нужны техничные игроки, а их в этой лиге мало":"it needs technical players, and there are few in this league",
"пассивная оборона отдаёт соперникам инициативу":"a passive defence hands the initiative to the opponents",
"прессинг требует выносливости и глубокого состава":"pressing needs stamina and a deep squad",
"против сильных защитников длинные передачи редко работают":"long balls rarely work against strong defenders",
"Тактик FM27":"Tactix FM27",
"Football Manager 27 • Тактический движок":"Football Manager 27 • Tactical engine",
"Соберите свою философию игры. Получите схемы, движения ролей и точные цели скаутинга для каждой позиции.":"Build your philosophy. Get tailored formations, role movements, and exact scout targets for every position.",
"Черты игроков":"Player traits",
"Короткие поведенческие черты игрока в FM27. Они меняют, как он играет внутри роли. Здесь собрано, что делает каждая черта, когда её стоит брать и с какими ролями она конфликтует.":"Short behavioural traits of a player in FM27. They change how he plays inside a role. Here is what each trait does, when to pick it and which roles it clashes with.",
"Найти черту: диктует темп, финты...":"Find a trait: dictates tempo, tricks...",
"Поиск по чертам":"Search traits",
"Категория черт":"Trait category",
"Ничего не найдено. Сбросьте поиск или выберите другую категорию.":"Nothing found. Clear the search or choose another category.",
"Названия на русском это мой перевод, английское название стоит рядом: в вашей игре формулировки могут отличаться. Список черт и общие советы по ним взяты из":"Russian names are my own translation and the English name sits next to it, so the wording in your game may differ. The list of traits and the general advice on them come from",
". Описания изложены своими словами, а привязка к ролям это моя интерпретация, а не данные из игры.":". The descriptions are in my own words, and the match with roles is my interpretation, not data from the game.",
"Все черты":"All traits",
"Контроль мяча":"Ball control",
"Передачи":"Passing",
"Удары":"Shooting",
"Движение":"Movement",
"Стандарты":"Set pieces",
"Дриблинг и бег":"Dribbling and running",
"Общие":"General",
"Что делает: ":"What it does: ",
"Когда брать: ":"When to take it: ",
"Подходит ролям: ":"Fits roles: ",
"Лучше не сочетать с: ":"Better not combined with: ",
"Роль: ":"Role: ",
"Показано: {0} из {1}":"Showing {0} of {1}",
"Рекомендуемые черты":"Recommended traits",
"Для этой роли особых черт нет: ориентируйтесь на атрибуты.":"This role has no special traits: go by attributes.",
"Лучше убрать или не брать":"Better to remove or avoid",
"Все черты и пояснения":"All traits and explanations",
"Минусы и когда стиль не подходит":"Cons and when the style does not fit",
"Что важно для этого стиля":"What matters for this style",
"Как пользоваться":"How to use it",
"Нажмите на карточку, чтобы открыть роль.":"Click a card to open the role.",
"Отметьте качества состава, чтобы подобрать схему и стиль.":"Mark your squad's qualities to pick a formation and style.",
"Список для поиска — пороги из карточки роли переносятся в фильтр поиска игроков в игре.":"Search list — the thresholds from the role card carry over into the player search filter in the game.",
"С мячом":"With the ball",
"Без мяча":"Without the ball",
"Фаза игры":"Phase of play",
"Блок":"Block",
"Блок: ":"Block: ",
"Высота блока":"Block height",
"Низкий":"Low",
"Средний":"Medium",
"Высокий":"High",
"Роль без мяча":"Out-of-possession role",
"Для вратаря роль без мяча не выбирается.":"The goalkeeper has no out-of-possession role to choose.",
"Атрибуты и движения: режим «С мячом»":"Attributes and movement: \"With the ball\" mode",
"Прессинг в средней зоне":"Presses in the middle zone",
"Прессинг сразу после потери":"Presses right after losing the ball",
"Ждёт в блоке":"Waits in the block",
"Отбор и быстрый выход":"Wins it and breaks quickly",
"Выходит вперёд":"Steps out",
"Напористый":"Aggressive",
"Держит позицию":"Holds position",
"Осторожный":"Cautious",
"Подняться вверх":"Step up",
"Сопровождает назад":"Tracks back",
"Поддерживает защиту":"Supports the defence",
"Остаётся впереди":"Stays forward",
"Контратаки":"Counter-attacks",
"Возвращается на позицию ЦЗ":"Drops into the centre-back position",
"Прикрывает фланги":"Covers the flanks",
"Инструкции команде":"Team instructions",
"Менталитет: ":"Mentality: ",
"Что это даёт":"What this does",
"эксперимент":"experimental",
"Экспериментальная схема: с мячом {0}, без мяча {1}. Результат зависит от состава и сейва.":"Experimental formation: {0} with the ball, {1} without it. Results depend on your squad and save.",
"Форма без мяча: ":"Shape out of possession: ",
" (по схеме)":" (by formation)",
"Высокий прессинг, низкая линия обороны":"High press, lower defensive line",
"Форма без мяча задана схемой":"Out-of-possession shape is set by the formation",
"Источник настроек: ":"Settings source: ",
". Пояснения «Что это даёт» мои. Результаты автора относятся к одному сейву.":". The “What this does” notes are mine. The author’s results come from a single save.",
"Что искать":"What to look for",
"С мячом: ":"With the ball: ",
"Нет классического нападающего: если инсайды и «тень» не завершают атаки, голов не будет.":"No classic striker: if the inside forwards and the shadow striker do not finish attacks, there are no goals.",
"Три центральных защитника и только два крайних: при потере мяча фланги открыты.":"Three centre-backs and only two wide players: the flanks are open after a turnover.",
"Прессинг сверху и низкая линия обороны: если прессинг обойдут, между линиями много свободного места.":"A high press with a low defensive line: if the press is beaten, there is a lot of space between the lines.",
"Нет игрока, который умеет завершать из второй линии, и быстрых инсайдов.":"No player who can finish from the second line, and no quick inside forwards.",
"Крайние защитники без выносливости: им бежать по всей бровке.":"Wing-backs without stamina: they have to cover the whole touchline.",
"Против глубокой обороны с плотным центром: навесов и верховых почти нет.":"Against a deep defence with a packed centre: there are almost no crosses or aerial balls.",
"3-4-3 без форварда":"3-4-3 Strikerless",
"Высокий прессинг, стандартная линия обороны":"High press, standard defensive line",
"Пять защитников и один опорный: при потере мяча центр держат только они, а впереди остаётся много игроков.":"Five defenders and one holding midfielder: after a turnover only they cover the centre while many players are far forward.",
"Вся игра с мячом держится на выдвинутом центральном защитнике: если он слаб с мячом, построение ломается.":"Build-up relies on the advanced centre-back: if he is weak on the ball, the build-up breaks down.",
"Два «тени» и один форвард: без техничных игроков между линиями атака замирает.":"Two shadow strikers and one forward: without technical players between the lines the attack stalls.",
"Нет центрального защитника, уверенно играющего с мячом.":"No centre-back who is confident on the ball.",
"Крайние защитники без выносливости: им бежать всю бровку.":"Wing-backs without stamina: they have to cover the whole touchline.",
"Нужно срочно отыгрываться: короткие передачи медленнее прямых.":"You need a quick comeback: short passing is slower than direct passing.",
"Созидающий вратарь":"Ball-Playing Goalkeeper",
"Традиционный вратарь":"Traditional Goalkeeper",
"Уверенно играет ногами, выходит из ворот и начинает атаки точным пасом.":"Confident with his feet, comes off his line and starts attacks with an accurate pass.",
"Остаётся на линии ворот, надёжно ловит и выбивает мяч, без лишнего риска в передачах.":"Stays on his line, catches and clears the ball reliably and takes no extra risks with passing.",
"Низкий блок, низкая линия обороны":"Low block, low defensive line",
"Всего два центральных защитника, а крайние защитники играют высоко: при потере мяча в центре остаётся мало игроков.":"Only two centre-backs while the wing-backs play high: few players are left in the centre after a turnover.",
"Пятеро игроков работают между линиями: без техничных исполнителей мяч не доходит до форварда.":"Five players work between the lines: without technical players the ball does not reach the forward.",
"Очень высокий темп и контратаки сильно нагружают команду, нужна выносливость.":"A much higher tempo and counter-attacks put a heavy load on the team, so stamina matters.",
"Нет двух быстрых центральных защитников, уверенных с мячом.":"No two quick centre-backs who are confident on the ball.",
"Крайние защитники без выносливости: они высоко играют с мячом и возвращаются в линию из четырёх без мяча.":"Wing-backs without stamina: they play high with the ball and drop into a back four without it.",
"1-й уровень":"Tier 1",
"2-й уровень":"Tier 2",
"3-й уровень":"Tier 3",
"4-й уровень":"Tier 4",
"Уровень лиги":"League tier",
"АПЛ, Ла Лига, Серия A…":"Premier League, La Liga, Serie A…",
"Чемпионшип, Сегунда…":"Championship, Segunda…",
"Первая лига, Серия C…":"League One, Serie C…",
"Вторая лига и аналоги":"League Two and equivalents",
"Высший дивизион: АПЛ, Ла Лига, Серия A, Бундеслига, Лига 1":"Top division: Premier League, La Liga, Serie A, Bundesliga, Ligue 1",
"Второй дивизион: Чемпионшип, Сегунда, Серия B, 2. Бундеслига, Лига 2":"Second division: Championship, Segunda, Serie B, 2. Bundesliga, Ligue 2",
"Третий дивизион: Первая лига, Примера Федерасьон, Серия C, 3. Лига, Насьональ":"Third division: League One, Primera Federación, Serie C, 3. Liga, National",
"Четвёртый дивизион: Вторая лига и аналоги в других странах":"Fourth division: League Two and equivalents in other countries",
"Плотный календарь и много матчей: ценятся выносливость и физика, баланс важнее звёздности.":"A packed calendar with many matches: stamina and physique are valued, and balance matters more than star quality.",
"Профиль стиля и схемы":"Style and shape profile",
"Путь по странице":"Page route",
"Клуб и стиль":"Club and style",
"Поле и роли":"Pitch and roles",
"Инструкции":"Instructions",
"Состав":"Squad depth",
"Разделы страницы":"Page sections"
}};
function detectLang(){
  var l="";try{l=localStorage.getItem("fm27-lang")||""}catch(e){}
  if(l==="ru"||I18N[l])return l;
  var n=((navigator.languages&&navigator.languages[0])||navigator.language||"en").toLowerCase().slice(0,2);
  return ({ru:1,kk:1,be:1,uk:1})[n]?"ru":"en";
}
var LANG=detectLang();
function T(s){if(LANG==="ru")return s;var d=I18N[LANG],v=d&&d[s];return v===undefined?s:v}
function TF(s){for(var i=1;i<arguments.length;i++)s=s.split("{"+(i-1)+"}").join(arguments[i]);return s}
var CYR=/[А-Яа-яЁё]/,STAT=[];
function captureStatic(){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentNode&&n.parentNode.nodeName;return(p==="SCRIPT"||p==="STYLE")?NodeFilter.FILTER_REJECT:(CYR.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP)}});
  var n;while((n=w.nextNode()))STAT.push({n:n,o:n.nodeValue});
  Array.prototype.forEach.call(document.body.querySelectorAll("[aria-label],[title],[alt],[placeholder]"),function(e){
    ["aria-label","title","alt","placeholder"].forEach(function(a){var v=e.getAttribute(a);if(v&&CYR.test(v))STAT.push({e:e,a:a,o:v})});
  });
}
function applyStatic(){
  STAT.forEach(function(x){
    if(x.n){var m=/^(\s*)([\s\S]*?)(\s*)$/.exec(x.o);x.n.nodeValue=m[1]+T(m[2])+m[3]}
    else x.e.setAttribute(x.a,T(x.o));
  });
}
captureStatic();

var $=function(id){return document.getElementById(id)};

/* ---------- данные ---------- */
var A={
  acc:"Ускорение",pace:"Скорость",agi:"Ловкость",bal:"Координация",jump:"Высота прыжка",stam:"Выносливость",str:"Сила",
  tech:"Техника",drib:"Дриблинг",fin:"Завершение атаки",first:"Первое касание",head:"Игра головой",mark:"Опека",pass:"Пас",tackle:"Отбор",cross:"Навесы",long:"Дальние удары",
  agg:"Агрессивность",ant:"Интуиция",bra:"Храбрость",comp:"Самообладание",conc:"Концентрация",dec:"Принятие решений",det:"Решительность",flair:"Импровизация",off:"Игра без мяча",pos:"Выбор позиции",team:"Командная игра",vis:"Видение поля",work:"Работоспособность",
  refl:"Рефлексы",hand:"Игра руками",aer:"Игра в воздухе",cmd:"Командование штрафной",kick:"Игра ногами",oneon:"Один на один",rush:"Выходы"
};
var GROUPS=[
  ["Физическая форма",["acc","pace","agi","bal","jump","stam","str"]],
  ["Технические",["tech","drib","fin","first","head","mark","pass","tackle","cross","long"]],
  ["Психологические",["agg","ant","bra","comp","conc","dec","det","flair","off","pos","team","vis","work"]],
  ["Вратарские",["refl","hand","aer","cmd","kick","oneon","rush"]]
];
var R={
  gk:{n:"Вратарь",s:"Вратарь",d:"Надёжный вратарь, который держит ворота и выходит на подачи, когда это нужно.",k:{refl:3,hand:3,pos:3,aer:2,cmd:2,oneon:2,conc:2,dec:1}},
  gk_sweep:{n:"Созидающий вратарь",s:"Созидающий вратарь",d:"Уверенно играет ногами, выходит из ворот и начинает атаки точным пасом.",k:{rush:3,kick:3,dec:3,ant:3,refl:3,pass:2,hand:2,pos:2,comp:2,pace:1,acc:1}},
  gk_trad:{n:"Традиционный вратарь",s:"Традиционный вратарь",d:"Остаётся на линии ворот, надёжно ловит и выбивает мяч, без лишнего риска в передачах.",k:{refl:3,hand:3,pos:3,cmd:3,aer:2,conc:2,oneon:2,bra:1}},

  dc_def:{n:"Центральный защитник",s:"Центральный защитник",d:"Выбивает мяч, выигрывает верховые, страхует партнёра. Основа любой обороны.",k:{head:3,mark:3,tackle:3,pos:3,jump:2,str:2,bra:2,conc:2,dec:2,ant:2}},
  dc_stopper:{n:"Чистый центральный защитник",s:"Чистый ЦЗ",d:"Без затей выбивает мяч и выигрывает единоборства. Не рискует и не играет в пас без нужды.",k:{tackle:3,bra:3,head:3,str:3,agg:2,jump:2,mark:2,pace:2,acc:1}},
  dc_bpd:{n:"Созидающий центральный защитник",s:"Созидающий ЦЗ",d:"Начинает атаку из обороны передачей через линии. Нужен там, где команда владеет мячом.",k:{pass:3,comp:3,first:2,tech:2,dec:2,vis:2,pos:2,mark:2,tackle:2,head:2,ant:2}},
  dc_wide:{n:"Фланговый центральный защитник",s:"Фланговый ЦЗ",d:"Смещается к флангу и закрывает пространство за латералем. Нужны скорость и выносливость.",k:{pace:3,stam:3,tackle:2,pos:2,mark:2,acc:2,work:2,ant:1,head:1}},
  dc_adv:{n:"Забегающий центральный защитник",s:"Забегающий ЦЗ",d:"Выходит с мячом из обороны в полузащиту и подключается к атаке.",k:{comp:3,dec:2,pace:2,str:2,tackle:2,pos:2,head:2,pass:2,tech:2,drib:1}},
  dc_lib:{n:"Либеро",s:"Либеро",d:"Играет за спинами партнёров, страхует и при случае идёт вперёд с мячом.",k:{pass:3,comp:3,dec:3,pos:3,vis:2,ant:2,first:2,tackle:2,head:2,tech:2}},

  fb_def:{n:"Фланговый защитник",s:"Фланговый защитник",d:"Остаётся сзади, закрывает фланг и страхует вингера.",k:{tackle:3,pos:3,mark:2,pace:2,ant:2,conc:2,stam:2,work:2}},
  fb_ins:{n:"Фланговый защитник-инсайд",s:"Защитник-инсайд",d:"Заходит в центр при владении мячом и помогает построению, в обороне остаётся на фланге.",k:{pos:3,tackle:2,pass:2,dec:2,first:2,comp:2,ant:2,stam:2,work:2}},
  fb_wb:{n:"Крайний атакующий защитник",s:"Крайний атак. защитник",d:"Бежит по флангу вверх и вниз, подаёт и подключается к атаке. Требует выносливости.",k:{pace:3,stam:3,work:3,cross:3,acc:2,drib:2,tech:2,off:2,team:2}},
  fb_inv:{n:"Переставленный крайний защитник",s:"Перест. защитник",d:"Смещается к центру, добавляя надёжности в защите и в построении атаки.",k:{tackle:3,pos:3,pass:2,dec:2,comp:2,first:2,ant:2,head:2}},
  fb_pm:{n:"Разыгрывающий крайний защитник",s:"Разыгр. защитник",d:"Берёт на себя роль плеймейкера с фланга и строит атаку короткими передачами.",k:{pass:3,vis:3,tech:2,first:2,dec:3,comp:2,stam:3,work:2,pos:2}},
  wb_comp:{n:"Универсальный крайний атакующий защитник",s:"Универс. защитник",d:"Делает на фланге всё: подаёт, обыгрывает, смещается в центр. Нужен очень сильный игрок.",k:{pace:3,stam:3,work:3,cross:2,drib:3,tech:3,pass:2,first:2,off:3,flair:2,acc:2,dec:2}},

  dm_anchor:{n:"Опорный полузащитник",s:"Опорный",d:"Сидит перед защитой, закрывает центр и подбирает мячи.",k:{pos:3,tackle:3,ant:3,conc:3,mark:2,dec:2,team:2,work:2}},
  dm_regista:{n:"Оттянутый плеймейкер",s:"Оттянутый плеймейкер",d:"Играет с глубины и раздаёт точные передачи на всё поле.",k:{pass:3,vis:3,comp:3,dec:3,tech:2,first:2,pos:2,team:2,tackle:1}},
  dm_roam:{n:"Блуждающий плеймейкер",s:"Блуждающий плеймейкер",d:"Свободно перемещается по центру, подбирает мяч и разгоняет атаки. Нужны выносливость и пас.",k:{pass:3,vis:2,tech:2,dec:3,stam:3,work:3,first:2,comp:2,team:2,drib:1}},
  dm_half:{n:"Хавбек",s:"Хавбек",d:"Опускается между центральных защитников и превращает оборону в линию из трёх.",k:{pos:3,tackle:3,ant:3,conc:3,mark:2,head:2,dec:2,comp:2,team:2,pass:1}},
  dm_ball_winner:{n:"Хавбек-разрушитель",s:"Хавбек-разрушитель",d:"Прессингует, отбирает мяч и мешает чужим плеймейкерам.",k:{tackle:3,agg:3,work:3,stam:3,bra:2,team:2,ant:2,det:2}},

  cm_b2b:{n:"Полузащитник бокс-ту-бокс",s:"Бокс-ту-бокс",d:"Работает на всём поле: помогает в обороне и поддерживает атаку.",k:{stam:3,work:3,pass:2,tackle:2,off:2,team:2,dec:2,fin:1,acc:1,str:1}},
  cm_support:{n:"Центральный полузащитник",s:"Центр. полузащитник",d:"Простой надёжный игрок: отдаёт мяч, подстраховывает, помогает в обороне.",k:{team:3,pass:2,first:2,work:2,dec:2,stam:2,tackle:1}},
  cm_carr:{n:"Каррилеро",s:"Каррилеро",d:"Двигается между линиями по горизонтали, закрывает пространство перед защитой и даёт простой пас.",k:{pos:3,team:3,work:3,stam:3,pass:2,tackle:2,dec:2,ant:2,first:1}},
  cm_playmaker:{n:"Плеймейкер",s:"Плеймейкер",d:"Забирает мяч и строит игру: короткие и длинные передачи, подсказки партнёрам.",k:{pass:3,vis:3,tech:3,dec:3,first:2,comp:2,flair:2,team:2,off:2}},
  cm_att:{n:"Атакующий полузащитник",s:"Атакующий полузащитник",d:"Подключается к атаке, получает мяч у штрафной и пробует бить.",k:{off:3,pass:3,tech:2,first:2,fin:2,dec:2,vis:2,work:2,long:1}},
  cm_pen:{n:"Проникающий полузащитник",s:"Проникающий полузащитник",d:"Врывается из глубины в штрафную и в зону между защитниками, создаёт численное преимущество.",k:{off:3,stam:3,work:2,drib:2,pass:2,first:2,dec:2,acc:1,fin:2,vis:2}},

  am_playmaker:{n:"Выдвинутый плеймейкер",s:"Выдвинутый плеймейкер",d:"Живёт между линиями соперника и подаёт форвардам.",k:{pass:3,vis:3,tech:3,first:3,flair:3,dec:3,off:3,comp:2}},
  am_trq:{n:"Треквартиста",s:"Треквартиста",d:"Свободный художник за спиной нападающих. Не возвращается назад, зато создаёт и забивает.",k:{flair:3,drib:3,tech:3,vis:3,pass:3,first:3,off:3,fin:2,comp:2,dec:2}},
  am_shadow:{n:"Теневой нападающий",s:"Теневой нападающий",d:"Выходит из глубины за спину защитникам и забивает, а при потере мяча прессингует.",k:{off:3,acc:3,fin:3,ant:2,first:2,comp:2,work:2,pace:2}},

  wm_support:{n:"Фланговый полузащитник",s:"Фланговый полузащитник",d:"Работает на фланге на оборону и атаку, подаёт и возвращается.",k:{work:3,stam:3,cross:3,pass:2,team:2,drib:2,pace:1}},
  w_att:{n:"Крайний полузащитник",s:"Крайний полузащитник",d:"Идёт вдоль бровки, обыгрывает защитника и подаёт.",k:{pace:3,acc:3,drib:3,cross:2,agi:2,flair:2,off:2,tech:2}},
  w_invert:{n:"Переставленный крайний полузащитник",s:"Перест. крайний",d:"Смещается с фланга в центр и создаёт моменты пасом или дриблингом.",k:{drib:3,tech:3,flair:3,vis:2,pass:2,first:2,acc:2,off:2,dec:2}},
  pm_free:{n:"Свободный плеймейкер",s:"Свободный плеймейкер",d:"Уходит с фланга в центр, забирает мяч и раздаёт передачи с разных позиций.",k:{pass:3,vis:3,tech:3,dec:2,first:2,flair:2,team:2,off:2,comp:2}},
  inside_forward:{n:"Инсайд-форвард",s:"Инсайд-форвард",d:"Уходит с фланга в центр и бьёт по воротам.",k:{drib:3,fin:3,off:3,pace:2,acc:2,first:2,flair:2,comp:2,tech:2,long:1}},
  wf:{n:"Фланговый форвард",s:"Фланговый форвард",d:"Играет высоко на фланге почти как нападающий: уходит за спину защитника и завершает атаки.",k:{pace:3,acc:3,off:3,fin:2,drib:2,first:2,work:2,cross:1,comp:1}},

  st_adv:{n:"Выдвинутый форвард",s:"Выдвинутый форвард",d:"Постоянно угрожает за спиной обороны, выбегает на длинные передачи.",k:{pace:3,acc:3,off:3,fin:3,drib:2,first:2,comp:2,work:2,stam:2,tech:1}},
  st_pen:{n:"Проникающий форвард",s:"Проникающий форвард",d:"Лезет в зоны между защитниками, много двигается без мяча и забегает за линию.",k:{off:3,acc:3,work:3,pace:2,fin:2,ant:2,first:2,drib:1,dec:2,stam:2}},
  st_dlf:{n:"Оттянутый форвард",s:"Оттянутый форвард",d:"Опускается за мячом, держит его и отдаёт партнёрам, подходящим сзади.",k:{first:3,tech:3,team:3,pass:2,off:2,vis:2,dec:2,comp:2,str:2,bal:2,fin:2}},
  st_target:{n:"Таргетмен",s:"Таргетмен",d:"Принимает верховые передачи, борется с защитниками и выигрывает вторые мячи.",k:{head:3,jump:3,str:3,bra:2,bal:2,team:2,fin:2,agg:1}},
  st_poacher:{n:"Голеадор",s:"Голеадор",d:"Живёт в штрафной площади и реализует моменты.",k:{off:3,fin:3,ant:3,comp:3,first:2,dec:2,conc:2}},
  st_f9:{n:"Ложная девятка",s:"Ложная девятка",d:"Уходит с передней линии в полузащиту, тянет за собой защитника и отдаёт набегающим партнёрам.",k:{first:3,tech:3,pass:3,vis:3,off:2,drib:2,fin:2,comp:2,dec:2,flair:2}},
  st_complete:{n:"Универсальный форвард",s:"Универс. форвард",d:"Умеет всё: забивает, отдаёт, обыгрывает. Редкий тип, нужен очень сильный игрок.",k:{fin:3,tech:2,first:2,drib:2,pace:2,acc:2,str:2,off:2,work:2,pass:2,dec:2,comp:2,head:2}},
  st_press:{n:"Прессингующий форвард",s:"Прессинг. форвард",d:"Давит на защитников и вратаря, не даёт спокойно играть с мячом.",k:{work:3,stam:3,agg:2,team:2,acc:2,ant:2,det:2,bra:2,fin:1}}
};
var ALT={
  GK:["gk","gk_sweep","gk_trad"],
  DC:["dc_def","dc_bpd","dc_stopper","dc_wide","dc_adv","dc_lib"],
  FB:["fb_def","fb_ins","fb_wb","fb_inv","fb_pm"],
  WB:["fb_wb","wb_comp","fb_inv","fb_pm"],
  DM:["dm_anchor","dm_regista","dm_roam","dm_half","dm_ball_winner","cm_b2b"],
  CM:["cm_b2b","cm_support","cm_carr","cm_playmaker","am_playmaker","cm_att","cm_pen"],
  WM:["wm_support","w_att","w_invert","pm_free"],
  W:["w_att","w_invert","inside_forward","pm_free","wf"],
  AM:["am_playmaker","cm_pen","am_trq","cm_att","am_shadow"],
  ST:["st_adv","st_pen","st_dlf","st_target","st_poacher","st_f9","st_complete","st_press"]
};
var POS={
  GK:["ВР","Вратарь","gk"],DC:["ЦЗ","Центральный защитник","def"],FB:["ЗЩ","Защитник (фланг)","def"],WB:["КЗ","Крайний защитник","def"],
  DM:["ОП","Опорный полузащитник","mid"],CM:["ЦП","Центральный полузащитник","mid"],WM:["ФП","Полузащитник (фланг)","mid"],
  W:["АФ","Атакующий полузащитник (фланг)","att"],AM:["АЦП","Атакующий полузащитник (центр)","att"],ST:["НП","Нападающий","att"]
};
/* слоты: [тип, x%, y%], внутри типа слева направо; ряды на одной высоте, края симметричны */
var F={
  "442":{n:"4-4-2",s:[["GK",50,92],["FB",14,74],["DC",38,74],["DC",62,74],["FB",86,74],["WM",14,50],["CM",38,50],["CM",62,50],["WM",86,50],["ST",36,21],["ST",64,21]]},
  "442d":{n:"4-1-2-1-2 ромб",s:[["GK",50,92],["FB",14,74],["DC",38,74],["DC",62,74],["FB",86,74],["DM",50,61],["CM",24,47],["CM",76,47],["AM",50,34],["ST",36,16],["ST",64,16]]},
  "4231":{n:"4-2-3-1",s:[["GK",50,92],["FB",14,74],["DC",38,74],["DC",62,74],["FB",86,74],["DM",36,59],["DM",64,59],["W",14,36],["AM",50,36],["W",86,36],["ST",50,15]]},
  "433":{n:"4-3-3",s:[["GK",50,92],["FB",14,74],["DC",38,74],["DC",62,74],["FB",86,74],["DM",50,61],["CM",28,47],["CM",72,47],["W",14,20],["ST",50,20],["W",86,20]]},
  "4141":{n:"4-1-4-1",s:[["GK",50,92],["FB",14,74],["DC",38,74],["DC",62,74],["FB",86,74],["DM",50,61],["WM",14,41],["CM",38,41],["CM",62,41],["WM",86,41],["ST",50,15]]},
  "532":{n:"5-3-2",s:[["GK",50,92],["WB",14,56],["DC",26,74],["DC",50,74],["DC",74,74],["WB",86,56],["CM",26,40],["CM",50,40],["CM",74,40],["ST",36,16],["ST",64,16]]},
  "21223":{n:"2-1-2-2-3",x:1,ip:"2-1-2-2-3",on:"5-2-1-2",opr:"Высокий прессинг, низкая линия обороны",
    s:[["GK",50,92],["DC",38,74],["DC",62,74],["DM",50,50],["W",10,35],["W",90,35],["AM",30,31],["AM",70,31],["ST",32,16],["ST",50,16],["ST",68,16]],
    dr:["gk_sweep","dc_bpd","dc_bpd","dm_anchor","w_att","w_att","am_playmaker","am_playmaker","st_complete","st_complete","st_complete"],
    ot:["GK","DC","DC","DC","WB","WB","DM","DM","W","AM","W"],
    od:["","dc_c","dc_c","dc_cov","wb_b","wb_b","dm_b","dm_b","w_o","am_b","w_o"],
    op:[[50,90],[32,72],[68,72],[50,72],[14,72],[86,72],[38,62],[62,62],[24,42],[50,52],[76,42]]},
  "343sl":{n:"3-4-3 без форварда",x:1,ip:"3-4-3",on:"5-2-3",opr:"Высокий прессинг, низкая линия обороны",
    s:[["GK",50,92],["DC",30,74],["DC",50,74],["DC",70,74],["WB",10,54],["WB",90,54],["CM",34,38],["CM",66,38],["W",10,20],["AM",50,18],["W",90,20]],
    dr:["gk_sweep","dc_bpd","dc_bpd","dc_bpd","fb_wb","fb_wb","cm_b2b","cm_b2b","inside_forward","am_shadow","inside_forward"],
    ot:["GK","DC","DC","DC","FB","FB","DM","DM","W","AM","W"],
    od:["","dc_c","dc_c","dc_c","fb_b","fb_b","dm_b","dm_b","w_b","am_b","w_b"],
    op:[[50,90],[30,72],[50,72],[70,72],[10,72],[90,72],[38,56],[62,56],[10,28],[50,28],[90,28]]},
  "51121":{n:"5-1-1-2-1",x:1,ip:"5-1-1-2-1",on:"5-1-3-1",opr:"Высокий прессинг, стандартная линия обороны",
    s:[["GK",50,92],["DC",30,74],["DC",50,74],["DC",70,74],["WB",10,54],["WB",90,54],["DM",50,56],["CM",50,40],["AM",36,22],["AM",64,22],["ST",50,12]],
    dr:["gk_sweep","dc_bpd","dc_def","dc_adv","fb_wb","fb_wb","dm_regista","cm_playmaker","am_shadow","am_shadow","st_complete"],
    ot:["GK","DC","DC","DC","FB","FB","DM","AM","AM","AM","ST"],
    od:["","dc_c","dc_c","dc_c","fb_b","fb_b","dm_b","am_b","am_b","am_b","st_p"],
    op:[[50,91],[30,78],[50,78],[70,78],[10,78],[90,78],[50,56],[50,26],[30,26],[70,26],[50,12]]},
  "3421":{n:"2-3-2-2-1",x:1,ip:"2-3-2-2-1",on:"4-3-3",opr:"Низкий блок, низкая линия обороны",
    s:[["GK",50,92],["DC",37,75],["DC",63,75],["WB",10,58],["WB",90,58],["DM",50,59],["CM",37,41],["CM",63,41],["AM",37,26],["AM",63,26],["ST",50,12]],
    dr:["gk_sweep","dc_bpd","dc_bpd","fb_wb","fb_wb","dm_regista","cm_playmaker","am_playmaker","cm_att","am_shadow","st_pen"],
    ot:["GK","DC","DC","FB","FB","DM","DM","DM","W","W","ST"],
    od:["","dc_c","dc_c","fb_b","fb_b","dm_h","dm_b","dm_b","w_b","w_b","st_o"],
    op:[[50,91],[37,76],[63,76],[10,72],[90,72],[50,58],[30,56],[70,56],[10,28],[90,28],[50,12]]}
};
/* ---------- Игра без мяча: роли из FM27 (по скриншотам пользователя) ---------- */
/* [id, тип, ru, en, коротко ru, коротко en, строки поведения ru, широкая роль ЦЗ] */
var OOP={
 DC:[["dc_c","base","Центральный защитник","Centre-Back","Центральный","Central",[]],
  ["dc_blk","press","Блокирующий центральный защитник","Blocking Centre-Back","Блокирующий","Blocking",["Выходит вперёд","Напористый"]],
  ["dc_cov","hold","Страхующий центральный защитник","Covering Centre-Back","Страхующий","Covering",["Держит позицию","Осторожный"]],
  ["dc_w","base","Фланговый центральный защитник","Wide Centre-Back","Фланговый","Wide",[],1],
  ["dc_wblk","press","Блокирующий фланг центральный защитник","Blocking Wide Centre-Back","Блок. фланг","Blk. wide",["Выходит вперёд","Напористый"],1],
  ["dc_wcov","hold","Страхующий фланг центральный защитник","Covering Wide Centre-Back","Страх. фланг","Cov. wide",["Держит позицию","Осторожный"],1]],
 FB:[["fb_b","base","Фланговый защитник","Full-Back","Фланговый","Full-back",[]],
  ["fb_p","press","Прессингующий фланговый защитник","Pressing Full-Back","Прессинг","Pressing",["Подняться вверх","Напористый"]],
  ["fb_h","hold","Сдерживающий фланговый защитник","Holding Full-Back","Сдерживает","Holding",["Держит позицию","Осторожный"]]],
 WB:[["wb_b","base","Крайний защитник","Wing-Back","Крайний","Wing-back",[]],
  ["wb_p","press","Прессингующий крайний атакующий защитник","Pressing Attacking Wing-Back","Прессинг","Pressing",["Подняться вверх","Напористый"]],
  ["wb_h","hold","Сдерживающий крайний атакующий защитник","Holding Attacking Wing-Back","Сдерживает","Holding",["Держит позицию","Осторожный"]]],
 DM:[["dm_b","base","Опорный полузащитник","Defensive Midfielder","Опорный","Anchor",[]],
  ["dm_d","drop","Опускающийся опорный полузащитник","Dropping Defensive Midfielder","Опускается","Dropping",["Возвращается на позицию ЦЗ"]],
  ["dm_p","press","Прессингующий опорный полузащитник","Pressing Defensive Midfielder","Прессинг","Pressing",["Подняться вверх","Напористый"]],
  ["dm_h","hold","Перехватывающий опорный полузащитник","Intercepting Defensive Midfielder","Перехват","Intercepting",["Держит позицию","Осторожный"]],
  ["dm_c","cover","Страхующий фланг опорный полузащитник","Wide-Covering Defensive Midfielder","Страхует фланг","Covers wide",["Прикрывает фланги"]]],
 CM:[["cm_b","base","Центральный полузащитник","Central Midfielder","Центральный","Central",[]],
  ["cm_p","press","Прессингующий центральный полузащитник","Pressing Central Midfielder","Прессинг","Pressing",["Подняться вверх","Напористый"]],
  ["cm_h","hold","Перехватывающий центральный полузащитник","Intercepting Central Midfielder","Перехват","Intercepting",["Держит позицию","Осторожный"]]],
 WM:[["wm_b","base","Фланговый полузащитник","Wide Midfielder","Фланговый","Wide mid",[]],
  ["wm_s","support","Сопровождающий фланговый полузащитник","Tracking Wide Midfielder","Сопровождает","Tracking",["Сопровождает назад","Поддерживает защиту"]],
  ["wm_o","outlet","Фланговый полузащитник-аутлет","Wide Midfielder Outlet","Аутлет","Outlet",["Остаётся впереди","Контратаки"]]],
 W:[["w_b","base","Крайний полузащитник","Winger","Крайний","Winger",[]],
  ["w_s","support","Сопровождающий крайний полузащитник","Tracking Winger","Сопровождает","Tracking",["Сопровождает назад","Поддерживает защиту"]],
  ["w_o","outlet","Крайний полузащитник-аутлет","Winger Outlet","Аутлет","Outlet",["Остаётся впереди","Контратаки"]],
  ["w_oi","outlet","Смещающийся в центр крайний полузащитник-аутлет","Cutting-In Winger Outlet","Аутлет в центр","Inside outlet",["Остаётся впереди","Контратаки"]]],
 AM:[["am_b","base","Атакующий полузащитник","Attacking Midfielder","Атакующий","Attacking",[]],
  ["am_s","support","Сопровождающий атакующий полузащитник","Tracking Attacking Midfielder","Сопровождает","Tracking",["Сопровождает назад","Поддерживает защиту"]],
  ["am_o","outlet","Центральный атакующий полузащитник-аутлет","Central Attacking Midfielder Outlet","Аутлет","Outlet",["Остаётся впереди","Контратаки"]]],
 ST:[["st_p","press","Выдвинутый форвард","Pushed-Up Forward","Выдвинутый","Pushed up",[]],
  ["st_s","support","Сопровождающий центрфорвард","Tracking Centre Forward","Сопровождает","Tracking",["Сопровождает назад","Поддерживает защиту"]],
  ["st_o","outlet","Центрфорвард-аутлет","Centre Forward Outlet","Аутлет","Outlet",["Остаётся впереди","Контратаки"]],
  ["st_ol","outlet","Располагающийся между линиями центрфорвард-аутлет","Between-the-Lines Centre Forward Outlet","Между линиями","Between lines",["Остаётся впереди","Контратаки"]]]
};
var OOP_ST={possession:"base",gegen:"press",tiki:"press",vtiki:"press",wings:"base",route:"hold",fcounter:"counter",dcounter:"counter",cat:"hold"};
var OOP_BLK={possession:"mid",gegen:"high",tiki:"high",vtiki:"high",wings:"mid",route:"mid",fcounter:"mid",dcounter:"low",cat:"low"};
var OOP_PREF={base:["base"],press:["press"],hold:["hold","support"],counter:["outlet","hold"]};
var OOP_BK={low:[.62,.8],mid:[.8,.9],high:[.95,1]};
var OOP_BN={low:"Низкий",mid:"Средний",high:"Высокий"};
var OOP_PR={base:"Прессинг в средней зоне",press:"Прессинг сразу после потери",hold:"Ждёт в блоке",counter:"Отбор и быстрый выход"};
var TGROUPS=[["phys","Физика"],["tech","Техника и творчество"],["def","Оборона"],["att","Атака"],["mind","Ментальные качества"]];
/* [id, название, группа, 1 = показывать сразу] */
var TRAITS=[
  ["fastWings","Быстрые вингеры","phys",1],["fastST","Быстрые форварды","phys",1],["fastDef","Быстрые защитники","phys"],
  ["stamina","Высокая выносливость","phys"],["strong","Сила и борьба","phys"],["aerial","Игра головой и мощь в воздухе","phys"],
  ["creativeMid","Креативные центральные полузащитники","tech",1],["techPass","Техника и точный пас","tech"],["dribbler","Сильные дриблёры","tech"],
  ["crosser","Мастера навесов","tech"],["setPieces","Стандарты и дальний удар","tech"],
  ["strongDM","Сильный опорник","def",1],["goodFB","Сильные крайние защитники","def",1],["threeCB","Три надёжных центральных защитника","def",1],
  ["tackler","Сильный отбор и агрессия","def"],["ballGK","Вратарь с игрой ногами","def"],
  ["targetMan","Мощный таранный форвард","att",1],["finisher","Реализация и завершающий удар","att"],["pressFW","Форварды, готовые прессинговать","att"],
  ["composure","Самообладание","mind"],["underPress","Умение играть под прессингом","mind"],["workRate","Работоспособность и командная игра","mind"],
  ["decisions","Принятие решений и позиционная игра","mind"],["leaders","Опыт и лидерские качества","mind"]
];
var AFF={
  fastWings:{"343sl":1,"21223":2,"433":2,"4231":1,"442":1},
  fastST:{"21223":2,"442":2,"433":1,"4231":1},
  targetMan:{"442":2,"442d":1,"532":1},
  creativeMid:{"3421":2,"51121":1,"343sl":1,"442d":2,"4231":2,"433":1},
  strongDM:{"4141":2,"4231":2,"433":1},
  goodFB:{"3421":1,"51121":2,"343sl":1,"532":2,"433":1,"442":1},
  threeCB:{"51121":2,"343sl":2,"532":3},
  fastDef:{"433":1,"4231":1},
  stamina:{"3421":1,"51121":1,"343sl":1,"21223":2,"442d":2,"433":1,"4141":1},
  strong:{"532":1,"442":1,"4141":1},
  aerial:{"442":2,"532":1,"442d":1},
  techPass:{"3421":2,"51121":2,"343sl":1,"433":1,"4231":1,"442d":1,"4141":1},
  dribbler:{"343sl":2,"433":2,"4231":1},
  crosser:{"442":2,"532":1,"4231":1},
  setPieces:{"442d":1,"442":1},
  tackler:{"4141":2,"532":1,"433":1},
  ballGK:{"3421":1,"51121":1,"433":1,"4231":1,"442d":1},
  finisher:{"21223":1,"442":1,"4231":1},
  pressFW:{"21223":1,"433":1,"442":1,"4231":1},
  composure:{"442d":1,"4231":1},
  underPress:{"442d":1,"433":1,"4231":1},
  workRate:{"4141":1,"442":1,"532":1},
  decisions:{"4141":1,"532":1,"4231":1},
  leaders:{"532":1,"4141":1}
};
/* какие характеристики состава важнее всего для каждого стиля */
var NEED={
  possession:["techPass","underPress","composure","creativeMid","strongDM"],
  gegen:["stamina","workRate","fastDef","tackler","pressFW"],
  tiki:["techPass","underPress","composure","creativeMid","ballGK"],
  vtiki:["techPass","creativeMid","fastST","underPress","stamina"],
  wings:["fastWings","crosser","aerial","goodFB","stamina"],
  route:["targetMan","aerial","strong","crosser","finisher"],
  fcounter:["fastWings","fastST","stamina","finisher","creativeMid"],
  dcounter:["fastST","fastWings","strongDM","finisher","strong"],
  cat:["threeCB","tackler","strongDM","aerial","leaders"]
};
var S={
  possession:{n:"Владение под контролем",forms:["4231","442d","433","51121","3421"],
    tag:["Взять под контроль ход матча.","Спокойствие в атаке."],
    d:"Играем в короткий пас, строим атаки от обороны и держим мяч. Нужна техничная защита и полузащита.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk_sweep"],DC:["dc_bpd","dc_bpd","dc_bpd"],FB:["fb_inv","fb_wb"],DM:["dm_regista","dm_anchor"],CM:["cm_playmaker","cm_b2b","cm_support"],WM:["w_invert","w_invert"],W:["w_invert","inside_forward"],AM:["am_playmaker"],ST:["st_dlf","st_complete"]},
    tips:["Короткие передачи, низкий или средний темп, терпеливое построение.","Защитники и вратарь должны хорошо играть ногами.","Узкую игру компенсируют латерали, иначе соперник закроет центр.","Против низкого блока добавьте игрока на подключение из глубины."],
    cons:["Много передач в своей трети: ошибка защитника сразу даёт шанс сопернику.","Медленное построение: против глубокого низкого блока атаки застревают.","Нужны техничные и спокойные игроки, слабые исполнители ломают игру."],
    avoid:["Слабые центральные защитники и вратарь без игры ногами.","Состав из физических игроков без техники.","Нужно срочно отыгрываться в конце матча: темп слишком низкий."]},
  gegen:{n:"Контрпрессинг",forms:["433","4231","4141","21223","343sl"],
    tag:["Крайне агрессивный прессинг.","Атаковать быстро и интенсивно."],
    d:"Высокая линия, давление на мяч сразу после потери и быстрое возвращение. Нужна выносливость во всём составе.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk_sweep"],DC:["dc_bpd","dc_stopper"],FB:["fb_wb","fb_wb"],DM:["dm_ball_winner"],CM:["cm_b2b","cm_b2b","cm_support"],WM:["wm_support","wm_support"],W:["inside_forward","w_att"],AM:["am_shadow"],ST:["st_press","st_complete"]},
    tips:["Высокая линия обороны и высокий прессинг, сразу после потери мяча давим.","Вратарь с хорошей игрой ногами и выходами страхует пространство за спиной защиты.","Следите за выносливостью: 3-4 игрока с высокой работоспособностью обязательны.","Ротация обязательна, иначе к концу матча прессинг сломается."],
    cons:["Очень большая нагрузка: игроки быстро устают и чаще получают травмы.","Если прессинг обойдут, за спиной остаётся много свободного места.","Высокая линия уязвима для длинных передач за спину."],
    avoid:["Плотный календарь 55–60 матчей без ротации.","Медленные центральные защитники.","Состав с низкой выносливостью и работоспособностью."]},
  tiki:{n:"Тики-така",forms:["433","4231","442d","51121","3421"],
    tag:["Доминирование во владении мячом.","Комбинационный футбол."],
    d:"Много коротких комбинаций, команда прижимает соперника и играет в быстрый пас. Самый требовательный к технике стиль.",
    roles:{WB:["fb_inv","fb_pm"],GK:["gk_sweep"],DC:["dc_bpd","dc_bpd","dc_bpd"],FB:["fb_inv","fb_pm"],DM:["dm_regista","dm_roam"],CM:["cm_playmaker","cm_carr","cm_playmaker"],WM:["w_invert","pm_free"],W:["w_invert","inside_forward"],AM:["am_playmaker","am_trq"],ST:["st_f9","st_dlf"]},
    tips:["Очень короткие передачи и частая смена позиций.","Каждый игрок должен уметь принять и отдать мяч под давлением.","Ложная девятка и плеймейкеры дают преимущество в центре.","После потери мяча сразу давите, иначе контратаки опасны."],
    cons:["Нужны очень техничные игроки во всех линиях.","Потеря мяча в центре ведёт к опасным контратакам.","Мало ширины: соперник закрывает центр и ждёт."],
    avoid:["Состав без технарей, типичный для нижних дивизионов.","Против глубокого блока с быстрыми контратаками.","В составе нет ни одного плеймейкера."]},
  vtiki:{n:"Вертикальная «Тики-така»",forms:["4231","433","442d","21223","343sl"],
    tag:["Владение под контролем.","Узкое атакующее построение."],
    d:"Тики-така с упором на вертикальные передачи в узкой атаке. Нужны игроки с хорошей игрой без мяча.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk_sweep"],DC:["dc_bpd","dc_bpd","dc_bpd"],FB:["fb_inv","fb_wb"],DM:["dm_regista","dm_anchor"],CM:["cm_pen","cm_playmaker","cm_b2b"],WM:["w_invert","w_att"],W:["inside_forward","w_invert"],AM:["am_playmaker"],ST:["st_pen","st_dlf"]},
    tips:["Играем узко: в центре много пасов и подключений полузащитников.","Латерали или защитники смещаются в центр и страхуют.","Вертикальные передачи на нападающих между линиями защиты.","Нужен быстрый игрок в атаке, чтобы развивать вертикаль."],
    cons:["Фланги остаются пустыми, а передачи через центр легко перехватить.","Высокий риск потерь в своей зоне при вертикальных передачах.","Нужны подвижные полузащитники и нападающие, играющие в комбинации."],
    avoid:["Нет фланговых защитников с хорошей выносливостью.","Соперник сильно давит в центре.","Нет техничных и подвижных полузащитников."]},
  wings:{n:"Игра краями",forms:["442","4231","532"],
    tag:["Перегрузка флангов.","Навешивать в штрафную."],
    d:"Растягиваем соперника и подаём в штрафную. Нужны быстрые крайние и сильный игрок на верховые.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk"],DC:["dc_def","dc_def","dc_def"],FB:["fb_wb","fb_wb"],DM:["dm_anchor","dm_anchor"],CM:["cm_support","cm_b2b","cm_support"],WM:["w_att","w_att"],W:["w_att","w_att"],AM:["am_playmaker"],ST:["st_target","st_poacher"]},
    tips:["Широкая схема, подачи на дальнюю и ближнюю штангу.","Латерали и вингеры работают в паре: один идёт на подачу, второй страхует.","Таргетмен и голеадор в штрафной ждут навесов.","Опорник прикрывает зону, которую оставили латерали."],
    cons:["Центр остаётся слабо защищённым, когда латерали убегают вперёд.","Предсказуемо: соперник ставит высоких защитников и выбивает навесы.","Без мощного нападающего подачи пропадают зря."],
    avoid:["Нет быстрых вингеров и латералей с хорошими навесами.","Против плотной обороны из пяти защитников.","В штрафной нет игрока, который выигрывает верховые."]},
  route:{n:"Кратчайший маршрут",forms:["442","442d","532"],
    tag:["Быстрая доставка мяча вперёд.","Преодоление прессинга соперника."],
    d:"Длинные передачи на нападающих и борьба за вторые мячи. Игра без излишеств, зато надёжная.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk"],DC:["dc_stopper","dc_def"],FB:["fb_def","fb_def"],DM:["dm_ball_winner"],CM:["cm_b2b","cm_b2b","cm_support"],WM:["wm_support","w_att"],AM:["am_shadow"],ST:["st_target","st_poacher"]},
    tips:["Длинные передачи вперёд, высокий темп.","Таргетмен выигрывает верховой мяч, голеадор подбирает.","Полузащитники прессингуют вторые мячи.","Подходит командам с сильной физикой и слабой техникой."],
    cons:["Мало владения мячом, команда много обороняется.","Всё держится на форварде, который выигрывает верховые.","Низкая креативность: сложно пробить плотную оборону."],
    avoid:["Нападающие невысокие, без силы и прыжка.","Нужно доминировать в матче с техничным соперником.","Полузащитники слабы в отборе и борьбе за вторые мячи."]},
  fcounter:{n:"Подвижная контратака",forms:["442","4231","4141","21223","3421"],
    tag:["Игра вторым номером.","Яркие и подвижные контратаки."],
    d:"Компактная оборона, потом быстрый и гибкий выход вперёд, игроки смещаются между линиями. Нужны скоростные нападающие и вингеры.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk"],DC:["dc_def","dc_stopper","dc_def"],FB:["fb_def","fb_wb"],DM:["dm_anchor","dm_ball_winner"],CM:["cm_b2b","cm_b2b","cm_support"],WM:["w_att","wm_support"],W:["inside_forward","w_att"],AM:["am_shadow"],ST:["st_pen","st_dlf"]},
    tips:["Средний или низкий блок, мяч отбираем в своей половине.","Высокий темп и быстрый выход вперёд сразу после отбора.","Ширина узкая или средняя, фланги открываем на контратаке.","Оттянутый форвард даёт точку опоры для быстрого партнёра."],
    cons:["Соперник долго держит мяч, команда много обороняется.","Против глубокого низкого блока нет простора для контратак.","Много движений без мяча: нужны умные и выносливые игроки."],
    avoid:["Вы фаворит и должны доминировать в матче.","Нападающие медленные.","Соперник сам ждёт ошибок и не открывается."]},
  dcounter:{n:"Прямая контратака",forms:["442","532","4141"],
    tag:["Игра вторым номером.","Прямые и организованные контратаки."],
    d:"Отбираем мяч и отдаём вперёд прямо, без лишних комбинаций. Проще и надёжнее подвижной контратаки.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk"],DC:["dc_def","dc_stopper","dc_def"],FB:["fb_def","fb_def"],DM:["dm_ball_winner"],CM:["cm_b2b","cm_support","cm_b2b"],WM:["w_att","wm_support"],AM:["am_shadow"],ST:["st_adv","st_target"]},
    tips:["Низкий или средний блок, мяч отбираем и сразу отдаём вперёд.","Форварды получают длинные передачи за спину обороны.","Полузащитники поддерживают быстро, без лишних комбинаций.","Нужен хотя бы один быстрый нападающий."],
    cons:["Низкая креативность: без быстрых форвардов нет угрозы.","Много обороны, если соперник сильнее по владению.","Передачи вперёд часто перехватываются."],
    avoid:["Нужно отыгрываться и атаковать позиционно.","Нет скоростных нападающих.","Соперник играет низким блоком и не открывается."]},
  cat:{n:"Катеначчо",forms:["532","4141","442"],
    tag:["Глубокая и надёжная оборона.","Редкие быстрые выпады."],
    d:"Плотная оборона со свободным защитником, ставка на надёжность и редкие выпады. Минимум риска.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk"],DC:["dc_stopper","dc_lib","dc_stopper"],FB:["fb_def","fb_def"],DM:["dm_half","dm_anchor"],CM:["cm_support","cm_carr","cm_support"],WM:["wm_support","wm_support"],AM:["am_shadow"],ST:["st_dlf","st_adv"]},
    tips:["Глубокая линия, закрыты центр и зона штрафной.","Свободный защитник страхует партнёров и перехватывает проброс.","Угловые и штрафные: держите двух игроков для игры головой.","Один быстрый нападающий нужен для выпадов."],
    cons:["Почти нет владения мячом и острых моментов.","Долгая осада: давление соперника рано или поздно прорывает оборону.","Мало голов: много ничьих и побед 1:0."],
    avoid:["Вы фаворит и нужны победы в каждом матче.","Нужно срочно отыгрываться.","Нет сильных центральных защитников и свободного защитника."]}
};
var STYLE_ORDER=["possession","gegen","tiki","vtiki","wings","route","fcounter","dcounter","cat"];
var FINFO={
  "3421":{cons:["Всего два центральных защитника, а крайние защитники играют высоко: при потере мяча в центре остаётся мало игроков.","Пятеро игроков работают между линиями: без техничных исполнителей мяч не доходит до форварда.","Очень высокий темп и контратаки сильно нагружают команду, нужна выносливость."],avoid:["Нет двух быстрых центральных защитников, уверенных с мячом.","Крайние защитники без выносливости: они высоко играют с мячом и возвращаются в линию из четырёх без мяча."]},
  "51121":{cons:["Пять защитников и один опорный: при потере мяча центр держат только они, а впереди остаётся много игроков.","Вся игра с мячом держится на выдвинутом центральном защитнике: если он слаб с мячом, построение ломается.","Два «тени» и один форвард: без техничных игроков между линиями атака замирает."],avoid:["Нет центрального защитника, уверенно играющего с мячом.","Крайние защитники без выносливости: им бежать всю бровку.","Нужно срочно отыгрываться: короткие передачи медленнее прямых."]},
  "343sl":{cons:["Нет классического нападающего: если инсайды и «тень» не завершают атаки, голов не будет.","Три центральных защитника и только два крайних: при потере мяча фланги открыты.","Прессинг сверху и низкая линия обороны: если прессинг обойдут, между линиями много свободного места."],avoid:["Нет игрока, который умеет завершать из второй линии, и быстрых инсайдов.","Крайние защитники без выносливости: им бежать по всей бровке.","Против глубокой обороны с плотным центром: навесов и верховых почти нет."]},
  "21223":{cons:["За тремя защитниками при атаке остаются только два центральных защитника и один опорный: потеря мяча в центре опасна.","Нужны три сильных нападающих, двое быстрых вингеров-аутлетов и выносливые крайние защитники.","Тактика авторская и узкая: против плотного низкого блока игра в центре может застрять."],avoid:["Нет трёх надёжных нападающих и быстрых игроков на фланги.","Слабые центральные защитники по скорости: линия обороны ниже, но за спиной всё равно открыто.","Нужно держать мяч и играть позиционно, а не быстро и прямо."]},
  "442":{cons:["В центре всего два полузащитника: соперник с тремя в центре перегружает.","Нападающим мало поддержки, если не работают фланги."],avoid:["Против схем с тремя в центре (4-3-3, 4-2-3-1).","Нет двух хороших нападающих."]},
  "442d":{cons:["Фланги без вингеров, фланговые защитники остаются одни.","Опорный должен закрывать всю зону перед защитой."],avoid:["Нет сильного опорного полузащитника.","Соперник играет широко и забрасывает навесы."]},
  "4231":{cons:["Один нападающий впереди часто остаётся в одиночестве.","Два опорных ограничивают подключение к атаке."],avoid:["Нет сильного одинокого форварда.","Слабые вингеры и некому создавать моменты."]},
  "433":{cons:["Один опорный легко перегружается соперником.","Вингеры и нападающий уязвимы против плотной обороны."],avoid:["Нет сильного опорного полузащитника.","Мало быстрых вингеров."]},
  "4141":{cons:["Единственный нападающий изолирован.","Мало игроков в атаке без подключения вингеров."],avoid:["Нужно много забивать.","Нет универсального форварда."]},
  "532":{cons:["Латерали быстро устают: нужны двое выносливых.","Всего два нападающих и мало атакующих сил."],avoid:["Нужно владеть мячом и атаковать позиционно.","Нет трёх надёжных центральных защитников и выносливых латералей."]}
};

/* ---------- уровень клуба: лига и позиция в таблице ---------- */
var LG={pl:{n:"1-й уровень",ex:"АПЛ, Ла Лига, Серия A…",exf:"Высший дивизион: АПЛ, Ла Лига, Серия A, Бундеслига, Лига 1",base:13,note:"Ключевые позиции требуют игроков высокого уровня, дешёвые заплатки там заметно проваливаются."},
  ch:{n:"2-й уровень",ex:"Чемпионшип, Сегунда…",exf:"Второй дивизион: Чемпионшип, Сегунда, Серия B, 2. Бундеслига, Лига 2",base:11,note:"Плотный календарь и много матчей: ценятся выносливость и физика, баланс важнее звёздности."},
  l1:{n:"3-й уровень",ex:"Первая лига, Серия C…",exf:"Третий дивизион: Первая лига, Примера Федерасьон, Серия C, 3. Лига, Насьональ",base:9,note:"Физика и игра в воздухе решают больше техники, берите крепких и опытных игроков."},
  l2:{n:"4-й уровень",ex:"Вторая лига и аналоги",exf:"Четвёртый дивизион: Вторая лига и аналоги в других странах",base:7,note:"Бюджет мал: ищите свободных агентов и универсалов, сложная техника редко окупается."}};
var LG_ORDER=["pl","ch","l1","l2"];
var PS={top:{n:"Верх таблицы",d:2,rec:["possession","tiki","gegen","vtiki"],note:"Вы фаворит, соперники сядут в оборону: нужны контроль мяча и глубокий состав с ротацией, нагрузка, скорее всего, высокая (кубки)."},
  mid:{n:"Середина таблицы",d:0,rec:["fcounter","wings","vtiki","gegen"],note:"Нужна стабильность: подойдут сбалансированные стили. Держите 20–22 основных игрока и несколько молодых, состав не раздувайте."},
  bot:{n:"Зона вылета",d:-1,rec:["cat","dcounter","route","fcounter"],note:"Задача набрать очки и не вылететь: надёжная оборона и быстрые выпады. Берите опытных и универсальных игроков, планка атрибутов ниже."}};
var PS_ORDER=["top","mid","bot"];
var PEAK={pl:{top:16,mid:15,bot:14},ch:{top:14,mid:13,bot:12},l1:{top:12,mid:11,bot:10},l2:{top:11,mid:10,bot:9}};
function peakVal(){return PEAK[st.league][st.pos]}
function levelLabel(){return LG[st.league].n+", "+PS[st.pos].n.toLowerCase()}
function recStyles(){
  var r=PS[st.pos].rec.slice();
  if((st.league==="l1"||st.league==="l2")&&r.indexOf("route")<0)r.push("route");
  if(st.league==="l2")r=r.filter(function(x){return x!=="tiki"});
  return r;
}
/* ---------- состояние ---------- */
var st={league:"ch",pos:"top",fp:"",fr:"",fv:{},style:"possession",form:"4231",traits:[],tmore:false,over:{},sel:0,load:"normal",have:{},phase:"in",block:"",ovo:{}};
try{var raw=localStorage.getItem("fm27-tactician");if(raw){var p=JSON.parse(raw);if(p&&typeof p==="object"){for(var k in st){if(p[k]!==undefined)st[k]=p[k]}}}}catch(e){}
try{var op=JSON.parse(localStorage.getItem("fm27-tactician")||"null");if(op&&!op.league&&op.tier){var mp={"11":["ch","bot"],"13":["pl","mid"],"15":["pl","top"]}[op.tier];if(mp){st.league=mp[0];st.pos=mp[1]}}}catch(e){}
if(!LG[st.league])st.league="ch";
if(!PS[st.pos])st.pos="mid";
if(!S[st.style])st.style="possession";
if(!F[st.form])st.form="4231";
if(S[st.style].forms.indexOf(st.form)<0)st.form=S[st.style].forms[0];
st.phase="in";if(!st.ovo||typeof st.ovo!=="object")st.ovo={};if(st.block&&!OOP_BK[st.block])st.block="";
function save(){try{localStorage.setItem("fm27-tactician",JSON.stringify(st))}catch(e){}}

/* ---------- расчёты ---------- */
function traitScore(f){var sc=0,why=[];st.traits.forEach(function(t){var v=AFF[t]&&AFF[t][f];if(v){sc+=v;var l=TRAITS.filter(function(x){return x[0]===t})[0];if(l)why.push(l[1].toLowerCase())}});return{sc:sc,why:why}}
function styleMatch(id){var need=NEED[id]||[],have=need.filter(function(t){return st.traits.indexOf(t)>=0});return{need:need,have:have,lack:need.filter(function(t){return have.indexOf(t)<0})}}
function tLabel(id){var l=TRAITS.filter(function(x){return x[0]===id})[0];return l?l[1].toLowerCase():id}
function sortedForms(){
  return S[st.style].forms.map(function(f,i){var t=traitScore(f);return{f:f,i:i,sc:t.sc,why:t.why}})
    .sort(function(a,b){return b.sc-a.sc||a.i-b.i});
}
function slots(){
  var cnt={};
  return F[st.form].s.map(function(s,i){
    var t=s[0];cnt[t]=(cnt[t]||0)+1;var idx=cnt[t]-1;
    var list=S[st.style].roles[t]||ALT[t];
    var FF=F[st.form],def=(FF.dr&&FF.dr[i])||list[idx%list.length];
    var ov=st.over[st.form+":"+i];
    var role=(ov&&R[ov]&&ALT[t].indexOf(ov)>=0)?ov:def;
    return{i:i,type:t,ot:FF.ot?FF.ot[i]:t,x:s[1],y:s[2],role:role,def:def,idx:idx};
  });
}
function cl20(v){return Math.max(1,Math.min(20,v))}
var TCACHE={};
/* ключевые по порядку профильности: Ускорение и Скорость первыми, дальше как в данных роли */
function keysOrd(id){
  var keys=Object.keys(R[id].k).filter(function(a){return R[id].k[a]===3});
  var fast=keys.filter(function(a){return a==="acc"||a==="pace"}),rest=keys.filter(function(a){return a!=="acc"&&a!=="pace"});
  return fast.concat(rest);
}
/* порог для атрибута роли: 1-й главный = пик уровня, 2-й = пик-1, остальные ключевые = пик-2, второстепенные = пик-3 / пик-4 */
function tiers(id){
  var ck=id+"|"+st.league+"|"+st.pos;if(TCACHE[ck])return TCACHE[ck];
  var P=peakVal(),o={thr:{},rank:{},must:{}},keys=keysOrd(id);
  keys.forEach(function(a,i){o.rank[a]=i;o.thr[a]=cl20(P-(i===0?0:(i===1?1:2)))});
  Object.keys(R[id].k).forEach(function(a){var w=R[id].k[a];if(w<3)o.thr[a]=cl20(w===2?P-3:P-4)});
  var mental=GROUPS[2][1],m=[];
  keys.forEach(function(a){if(a==="acc"||a==="pace")m.push(a)});
  if(id.indexOf("gk")===0){if(keys[0])m.push(keys[0])}
  else{for(var q=0;q<keys.length;q++){if(mental.indexOf(keys[q])>=0){m.push(keys[q]);break}}}
  m.slice(0,3).forEach(function(a){o.must[a]=true});
  return TCACHE[ck]=o;
}
function thrFor(id,a){var t=tiers(id).thr[a];return t===undefined?cl20(peakVal()-4):t}
function isMust(id,a){return !!tiers(id).must[a]}
function mustTag(){var t=document.createElement("span");t.className="must";t.textContent="MUST HAVE";t.title=T("Критично для игрового движка FM: слабое значение сильно заметно в матче");return t}
function keyAttrs(role){
  return Object.keys(R[role].k).map(function(a){return{a:a,w:R[role].k[a]}}).sort(function(x,y){return y.w-x.w});
}
function dots(w){return w===3?"●●●":(w===2?"●●○":"●○○")}

/* ---------- отрисовка ---------- */
function renderStyles(){
  var box=$("styles");box.textContent="";
  STYLE_ORDER.forEach(function(id){
    var b=document.createElement("button");b.type="button";b.className="chip";
    var t1=document.createElement("span");t1.textContent=S[id].n;var t2=document.createElement("span");t2.className="tile-sub";t2.textContent=S[id].tag[0];b.appendChild(t1);b.appendChild(t2);
    var tg=document.createElement("span");tg.className="tags";
    if(recStyles().indexOf(id)>=0){var rt=document.createElement("span");rt.className="tag";rt.textContent=T("подходит уровню");tg.appendChild(rt)}
    var mt=styleMatch(id);if(mt.have.length>=2){var qt=document.createElement("span");qt.className="tag sq";qt.textContent=T("подходит составу");tg.appendChild(qt)}
    if(tg.children.length)b.appendChild(tg);
    b.setAttribute("aria-pressed",String(id===st.style));
    b.addEventListener("click",function(){
      st.style=id;st.over={};st.ovo={};st.block="";st.sel=0;track('select_style',{style:id});
      if(S[id].forms.indexOf(st.form)<0)st.form=sortedForms()[0].f;
      save();renderAll();
    });
    box.appendChild(b);
  });
  renderStyleInfo();
  var ul=$("tips");ul.textContent="";
  S[st.style].tips.forEach(function(t){var li=document.createElement("li");li.textContent=t;ul.appendChild(li)});
}
function renderTraits(){
  var box=$("traits");box.textContent="";
  var all=!!st.tmore,hidden=0;
  TGROUPS.forEach(function(g){
    var list=TRAITS.filter(function(t){return t[2]===g[0]});
    var shown=list.filter(function(t){return all||t[3]||st.traits.indexOf(t[0])>=0});
    hidden+=list.length-shown.length;
    if(!shown.length)return;
    var wrap=document.createElement("div");wrap.className="tg";
    var h=document.createElement("div");h.className="tg-h";h.textContent=g[1];wrap.appendChild(h);
    var row=document.createElement("div");row.className="checks";
    shown.forEach(function(t){
      var l=document.createElement("label");var c=document.createElement("input");c.type="checkbox";c.id="tr-"+t[0];
      c.checked=st.traits.indexOf(t[0])>=0;
      c.addEventListener("change",function(){
        st.traits=st.traits.filter(function(x){return x!==t[0]});if(c.checked)st.traits.push(t[0]);
        var order=sortedForms();
        if(order[0].sc>0&&!st.userForm){st.form=order[0].f;st.over={};st.sel=0}
        save();renderAll();
      });
      l.appendChild(c);l.appendChild(document.createTextNode(t[1]));row.appendChild(l);
    });
    wrap.appendChild(row);box.appendChild(wrap);
  });
  var mb=$("trMore");
  mb.hidden=!all&&hidden===0;
  mb.setAttribute("aria-expanded",String(all));
  mb.textContent=all?T("Свернуть"):T("Показать все характеристики (+")+hidden+")";
  mb.onclick=function(){st.tmore=!st.tmore;save();renderTraits()};
  var n=st.traits.length;
  $("trCount").textContent=n?T("Отмечено: ")+n:"";
  var cl=$("trClear");cl.hidden=!n;
  cl.onclick=function(){st.traits=[];save();renderAll()};
  renderTraitHint();
}
function renderTraitHint(){
  var box=$("trHint");box.textContent="";
  function row(cls,parts){var d=document.createElement("div");d.className="r "+cls;parts.forEach(function(p){if(typeof p==="string")d.appendChild(document.createTextNode(p));else{var e=document.createElement(p.t);e.textContent=p.x;if(p.c)e.className=p.c;d.appendChild(e)}});box.appendChild(d)}
  if(!st.traits.length){row("mute",[T("Отметьте качества состава, чтобы подобрать схему и стиль.")]);return}
  var order=sortedForms(),top=order[0];
  if(top.sc>0)row("",[T("Лучшая схема для «"),{t:"b",x:S[st.style].n},"»: ",{t:"b",x:F[top.f].n},top.why.length?" ("+top.why.join(", ")+")":"","."]);
  else row("mute",[T("Для стиля «")+S[st.style].n+T("» отмеченные качества не влияют на выбор схемы.")]);
  var best=STYLE_ORDER.map(function(id){return{id:id,m:styleMatch(id).have.length}}).filter(function(x){return x.m>=2}).sort(function(a,b){return b.m-a.m}).slice(0,3);
  if(best.length)row("",[T("Ваш состав лучше всего подходит стилям: "),{t:"b",x:best.map(function(x){return S[x.id].n}).join(", ")},"."]);
  var m=styleMatch(st.style);
  if(m.need.length){
    row("",[T("Для стиля «"),{t:"b",x:S[st.style].n},T("» важны: "),{t:"span",c:"ok",x:m.have.length?T("есть — ")+m.have.map(tLabel).join(", "):T("пока ничего не отмечено")},m.lack.length?"; ":"."].concat(m.lack.length?[{t:"span",c:"no",x:T("проверьте или докупите — ")+m.lack.map(tLabel).join(", ")},"."]:[]));
    var lr=box.lastChild,dt2=document.createElement("details");dt2.className="more";var sm2=document.createElement("summary");sm2.textContent=T("Что важно для этого стиля");box.removeChild(lr);dt2.appendChild(sm2);dt2.appendChild(lr);box.appendChild(dt2);
  }
}
function renderForms0(){
  var box=$("forms");box.textContent="";var order=sortedForms();var top=order[0].sc>0?order[0].f:null;
  order.forEach(function(o){
    var b=document.createElement("button");b.type="button";b.className="chip";
    b.appendChild(document.createTextNode(F[o.f].n));
    if(F[o.f].x){var xg=document.createElement("span");xg.className="tag sq";xg.textContent=T("эксперимент");b.appendChild(xg)}
    if(o.f===top){var tg=document.createElement("span");tg.className="tag";tg.textContent=T("лучше всего");b.appendChild(tg)}
    b.setAttribute("aria-pressed",String(o.f===st.form));
    b.addEventListener("click",function(){st.form=o.f;st.userForm=true;st.over={};st.sel=0;track('select_formation',{formation:o.f,style:st.style});save();renderAll()});
    box.appendChild(b);
  });
  var cur=order.filter(function(o){return o.f===st.form})[0];
  $("formWhy").textContent=cur&&cur.why.length?T("Подходит вашему составу: ")+cur.why.join(", ")+".":T("Отметьте сильные стороны состава, и порядок схем изменится.");
}
function track(n,o){try{if(typeof window.gtag==='function')window.gtag('event',n,o||{})}catch(e){}}
function mkList(items){var ul=document.createElement("ul");items.forEach(function(t){var li=document.createElement("li");li.textContent=t;ul.appendChild(li)});return ul}
function mkTwo(cons,avoid){
  var two=document.createElement("div");two.className="two";
  var c1=document.createElement("div"),h1=document.createElement("h4");h1.className="h-cons";h1.textContent=T("Минусы");c1.appendChild(h1);c1.appendChild(mkList(cons));
  var c2=document.createElement("div"),h2=document.createElement("h4");h2.className="h-avoid";h2.textContent=T("Не рекомендуется, когда");c2.appendChild(h2);c2.appendChild(mkList(avoid));
  two.appendChild(c1);two.appendChild(c2);return two;
}
function renderStyleInfo(){
  var box=$("styleInfo");box.textContent="";
  var S0=S[st.style];
  var c=document.createElement("div");c.className="callout";
  var lab=document.createElement("div");lab.className="label";lab.textContent=T("Стиль: ")+S0.n;c.appendChild(lab);
  var tags=document.createElement("div");tags.className="tags";
  S0.tag.forEach(function(t){var sp=document.createElement("span");sp.textContent=t;tags.appendChild(sp)});
  c.appendChild(tags);
  var d=document.createElement("p");d.className="desc";d.textContent=S0.d;c.appendChild(d);
  var dt=document.createElement("details");dt.className="more";var sm=document.createElement("summary");sm.textContent=T("Минусы и когда стиль не подходит");dt.appendChild(sm);dt.appendChild(mkTwo(S0.cons,S0.avoid));c.appendChild(dt);
  box.appendChild(c);
}
function renderFormInfo(){
  var box=$("formInfo");box.textContent="";
  if(F[st.form].x)box.appendChild(mk("p","note",TF(T("Экспериментальная схема: с мячом {0}, без мяча {1}. Результат зависит от состава и сейва."),F[st.form].ip||F[st.form].n,F[st.form].on)));
  var f=FINFO[st.form];if(!f)return;
  var dt=document.createElement("details");dt.className="more";var sm=document.createElement("summary");sm.textContent=T("Схема ")+F[st.form].n+T(": риски");dt.appendChild(sm);dt.appendChild(mkTwo(f.cons,f.avoid));box.appendChild(dt);
}
function renderForms(){renderForms0();renderFormInfo()}
var ARROW_FWD={fb_wb:1,wb_comp:1,w_att:1,wf:1,st_adv:1,st_pen:1,am_shadow:1,cm_pen:1,cm_b2b:1,cm_att:1,dc_adv:1};
var ARROW_IN={fb_inv:1,fb_ins:1,w_invert:1,inside_forward:1,pm_free:1};
/* ---------- эпизод движения выбранной роли: 12 архетипов ---------- */
/* точки: [x,dy] от фишки (x > 0 к центру поля, зеркалится по флангам); [x,f,4] доля пути до линии yt; [xo,Y,1] абсолютная точка (xo со стороны игрока) */
var ARCH={
gk:{P:[[4,-1],[4,-3],[4,-3]],B0:[16,-38],S:[{k:"move",b:[8,-16]},{k:"move",b:[4,-4]},{k:"pass",b:[-20,-34]}],O:[[[16,-42],[10,-22],[9,-18],[14,-26]]]},
sweeper:{P:[[0,-12],[0,-15],[0,-9]],B0:[0,-36],S:[{k:"move",b:[0,-18]},{k:"move",b:[0,-14]},{k:"pass",b:[10,-34]}],O:[[[2,-46],[2,-28],[1,-19],[3,-24]]]},
stopper:{P:[[-3,-2],[0,-12],[0,-8]],B0:[2,-28],S:[{k:"move",b:[3,-22]},{k:"move",b:[0,-13]},{k:"pass",b:[12,-42]}],O:[[[4,-32],[3,-23],[4,-17],[8,-21]]]},
builder:{P:[[0,-3],[0,-15],[0,-15]],B0:null,S:[{k:"carry"},{k:"carry"},{k:"pass",b:[14,-46]}],O:[[[6,-30],[5,-24],[2,-14],[8,-26]],[[-8,-24],[-6,-20],[-3,-14],[-6,-20]]]},
fbdef:{P:[[-1,-3],[-2,-11],[-2,-7]],B0:[-4,-28],S:[{k:"move",b:[-3,-17]},{k:"move",b:[-2,-12]},{k:"pass",b:[10,-28]}],O:[[[-4,-32],[-4,-20],[-3,-13],[-3,-16]]]},
overlap:{yt:16,P:[[-1,.3,4],[-2,.72,4],[-1,.84,4]],B0:null,S:[{k:"carry"},{k:"carry"},{k:"pass",cv:1,b:[-6,16,1]}],O:[[[-3,.45,4],[-3,.62,4],[-4,.88,4],[-4,.95,4]]]},
cutin:{yt:20,P:[[3,.25,4],[9,.55,4],[14,.7,4]],B0:null,S:[{k:"carry"},{k:"carry"},{k:"shot",b:[0,1,1]}],O:[[[7,.45,4],[10,.6,4],[16,.74,4],[19,.82,4]],[[12,.15,4],[12,.3,4],[14,.5,4],[17,.62,4]]]},
screen:{P:[[-4,-3],[0,-9],[0,-6]],B0:[0,-18],S:[{k:"move",b:[1,-14]},{k:"move",b:[0,-10]},{k:"pass",b:[12,-16]}],O:[[[0,-22],[1,-15],[0,-11],[3,-14]]]},
playmaker:{P:[[1,-3],[-3,-5],[0,-5]],B0:null,S:[{k:"carry"},{k:"pass",b:[-14,-14]},{k:"move",b:[0,-7]}],O:[[[10,-8],[8,-6],[4,-6],[6,-8]]],X:[{s:2,to:[-16,-16]},{s:2,to:[0,-24]},{s:2,to:[16,-16]}]},
b2b:{P:[[0,-10],[0,-26],[0,-4]],B0:null,S:[{k:"carry"},{k:"pass",b:[10,-32]},{k:"move",b:[10,-32]}],O:[[[6,-14],[5,-22],[4,-30],[8,-24]]]},
holdup:{P:[[0,0],[0,2],[0,2]],B0:[-8,30],S:[{k:"move",b:[0,-2]},{k:"carry"},{k:"pass",b:[12,14]}],O:[[[0,-10],[0,-6],[0,-4],[2,-6]]]},
runner:{yt:16,P:[[-3,.2,4],[2,.62,4],[0,.84,4]],B0:[-8,24],S:[{k:"move",b:[-8,24]},{k:"pass",bp:1},{k:"shot",b:[0,1,1]}],O:[[[4,.18,4],[4,.4,4],[2,.66,4],[3,.74,4]],[[-6,.3,4],[-5,.5,4],[-3,.72,4],[-3,.8,4]]]}
};
var ARCH_OF={gk:"gk",gk_trad:"gk",gk_sweep:"sweeper",dc_lib:"sweeper",dc_def:"stopper",dc_stopper:"stopper",dc_bpd:"builder",dc_adv:"builder",dm_half:"builder",dc_wide:"fbdef",fb_def:"fbdef",
 fb_wb:"overlap",wb_comp:"overlap",wm_support:"overlap",w_att:"overlap",wf:"overlap",fb_ins:"cutin",fb_inv:"cutin",w_invert:"cutin",inside_forward:"cutin",
 dm_anchor:"screen",dm_ball_winner:"screen",cm_carr:"screen",st_press:"screen",fb_pm:"playmaker",dm_regista:"playmaker",dm_roam:"playmaker",cm_playmaker:"playmaker",am_playmaker:"playmaker",pm_free:"playmaker",
 cm_b2b:"b2b",cm_support:"b2b",cm_att:"b2b",am_trq:"holdup",st_dlf:"holdup",st_target:"holdup",st_f9:"holdup",st_complete:"holdup",
 cm_pen:"runner",am_shadow:"runner",st_adv:"runner",st_pen:"runner",st_poacher:"runner"};
var ARCH_OVR={fb_inv:{k:"pass",b:[0,62,1]},fb_ins:{k:"pass",b:[0,62,1]}};
var EP_T={
gk:{ru:["Смещается, закрывая угол","Забирает мяч","Быстро вводит мяч на фланг"],en:["Shifts to close the angle","Gathers the ball","Throws it quickly to the flank"],es:["Se desplaza y cierra el ángulo","Se hace con el balón","Saca rápido hacia la banda"],pt:["Desloca-se e fecha o ângulo","Segura a bola","Repõe rápido para a ala"]},
sweeper:{ru:["Встаёт высоко за линией защиты","Выходит и подчищает мяч","Пасом начинает атаку"],en:["Plays high behind the line","Rushes out and sweeps the ball","Starts the attack with a pass"],es:["Se coloca alto tras la línea defensiva","Sale y barre el balón","Inicia el ataque con un pase"],pt:["Posiciona-se alto atrás da linha","Sai e varre a bola","Inicia o ataque com um passe"]},
stopper:{ru:["Страхует партнёра","Выходит на форварда и выигрывает единоборство","Выбивает мяч от ворот"],en:["Covers his partner","Steps out and wins the duel","Clears the ball away"],es:["Cubre a su compañero","Sale y gana el duelo","Despeja lejos de la portería"],pt:["Cobre o colega","Sai e ganha o duelo","Afasta a bola da baliza"]},
builder:{ru:["Принимает мяч, открывшись под передачу","Выносит мяч и вытягивает соперника","Пас через линию соперника"],en:["Receives the ball, open for the pass","Carries it forward and draws the opponent out","Plays a pass through the line"],es:["Recibe el balón, desmarcado","Conduce y atrae al rival","Pase entre líneas"],pt:["Recebe a bola, desmarcado","Conduz e atrai o adversário","Passe entre linhas"]},
fbdef:{ru:["Держит бровку и не даёт обыграть себя","Выбирает момент и отбирает мяч","Пасом выводит мяч вперёд"],en:["Holds the touchline and stays on his feet","Picks the moment and wins the ball","Plays the ball forward"],es:["Mantiene la banda y no se deja regatear","Elige el momento y roba el balón","Juega el balón hacia delante"],pt:["Segura a linha lateral e não se deixa driblar","Escolhe o momento e ganha a bola","Joga a bola para a frente"]},
overlap:{ru:["Рывок по бровке","Обгоняет соперника и выходит на линию","Навес в штрафную"],en:["Runs down the touchline","Beats his man and reaches the byline","Crosses into the box"],es:["Arranca por la banda","Supera al rival y llega a la línea de fondo","Centra al área"],pt:["Arranca pela linha lateral","Passa pelo adversário e chega à linha de fundo","Cruza para a área"]},
cutin:{ru:["Смещается с фланга в полуфланг","Обыгрывает соперника и открывается в центре","Удар по воротам или ключевой пас"],en:["Drifts from the flank into the half-space","Beats his man and opens up in the centre","Shoots or plays the key pass"],es:["Se mete de la banda al carril interior","Supera al rival y se abre en el centro","Remata o da el pase clave"],pt:["Descai da ala para o meio-espaço","Passa pelo adversário e abre-se no centro","Remata ou faz o passe-chave"]},
screen:{ru:["Закрывает центр и читает игру","Прессингует и отбирает мяч","Простым пасом отдаёт партнёру"],en:["Shields the centre and reads the play","Presses and wins the ball","Passes it simply to a team-mate"],es:["Cierra el centro y lee el juego","Presiona y roba el balón","Entrega con un pase sencillo"],pt:["Fecha o centro e lê o jogo","Pressiona e ganha a bola","Passa de forma simples a um colega"]},
playmaker:{ru:["Находит свободную зону между линиями","Играет в одно касание и сдвигает соперника","Получает мяч обратно и открывает веер передач"],en:["Finds free space between the lines","Plays one-touch and pulls the opponent","Gets it back and opens a fan of passes"],es:["Busca espacio libre entre líneas","Juega a un toque y mueve al rival","Recupera el balón y abre un abanico de pases"],pt:["Procura espaço livre entre linhas","Joga de primeira e desloca o adversário","Recebe de volta e abre um leque de passes"]},
b2b:{ru:["Подключается к атаке из глубины","Отдаёт пас и забегает дальше","Возвращается в центр и страхует"],en:["Joins the attack from deep","Passes and keeps running","Returns to the centre and covers"],es:["Se suma al ataque desde atrás","Pasa y sigue corriendo","Vuelve al centro y cubre"],pt:["Junta-se ao ataque de trás","Passa e continua a correr","Volta ao centro e cobre"]},
holdup:{ru:["Показывается под мяч","Принимает спиной к воротам и держит защитника","Скидывает мяч набегающему партнёру"],en:["Shows for the ball","Receives with his back to goal and holds off the defender","Lays it off to the arriving team-mate"],es:["Se ofrece para recibir","Recibe de espaldas y aguanta al defensa","Descarga para el compañero que llega"],pt:["Oferece-se para receber","Recebe de costas e segura o defesa","Descarrega para o colega que chega"]},
runner:{ru:["Смещается на границу офсайда","Рывок за спину защитнику и приём мяча","Удар по воротам"],en:["Shifts to the offside line","Sprints in behind and takes the pass","Shoots at goal"],es:["Se coloca en el límite del fuera de juego","Arranca a la espalda y recibe el pase","Remata a portería"],pt:["Posiciona-se no limite do fora de jogo","Arranca nas costas e recibe o passe","Remata à baliza"]}
};
function epLang(){return LANG}
var mvRaf=0;
function drawMove(s){
  cancelAnimationFrame(mvRaf);
  var g=$("moveG");g.textContent="";
  var key=ARCH_OF[s.role]||"stopper",A0=ARCH[key],NS="http://www.w3.org/2000/svg";
  var inw=s.x<50?1:s.x>50?-1:1,cx=s.x,cy=s.y*1.4,yt=A0.yt||0;
  function cl(p){return[Math.max(3,Math.min(97,p[0])),Math.max(3,Math.min(137,p[1]))]}
  function pt(p){
    if(p[2]===1)return cl([50-inw*p[0],p[1]]);
    if(p[2]===4)return cl([cx+inw*p[0],cy+p[1]*(yt-cy)]);
    return cl([cx+inw*p[0],cy+p[1]]);
  }
  function mk(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);return e}
  var Pw=[[cx,cy]].concat(A0.P.map(pt));
  var Sx=A0.S.map(function(x,i){var o=(i===2&&ARCH_OVR[s.role])||null;return o?{k:o.k,b:o.b,cv:x.cv}:x});
  var B=[A0.B0?pt(A0.B0):[Pw[0][0],Pw[0][1]-2.4]];
  Sx.forEach(function(x,i){
    if(x.k==="carry")B.push([Pw[i+1][0],Pw[i+1][1]-2.4]);
    else if(x.bp)B.push([Pw[i+1][0],Pw[i+1][1]-2.4]);
    else B.push(pt(x.b));
  });
  var Ow=(A0.O||[]).map(function(o){return o.map(pt)});
  /* тепловая зона по пути игрока */
  var xs=Pw.map(function(p){return p[0]}),ys=Pw.map(function(p){return p[1]});
  var hx=(Math.min.apply(null,xs)+Math.max.apply(null,xs))/2,hy=(Math.min.apply(null,ys)+Math.max.apply(null,ys))/2;
  var hrx=Math.max(8,(Math.max.apply(null,xs)-Math.min.apply(null,xs))/2+7),hry=Math.max(9,(Math.max.apply(null,ys)-Math.min.apply(null,ys))/2+8);
  g.appendChild(mk("ellipse",{"class":"heat",cx:hx.toFixed(1),cy:hy.toFixed(1),rx:hrx.toFixed(1),ry:hry.toFixed(1),fill:"url(#heatG)"}));
  /* стрелки паса и удара (изумрудные) */
  var arrows=[];
  Sx.forEach(function(x,i){
    if(x.k!=="pass"&&x.k!=="shot")return;
    var a=B[i],b=B[i+1],el;
    if(x.cv){var q=[(a[0]+b[0])/2+(50-(a[0]+b[0])/2)*0.25,(a[1]+b[1])/2-4];el=mk("path",{d:"M"+a[0].toFixed(1)+" "+a[1].toFixed(1)+" Q"+q[0].toFixed(1)+" "+q[1].toFixed(1)+" "+b[0].toFixed(1)+" "+b[1].toFixed(1)})}
    else el=mk("line",{x1:a[0].toFixed(1),y1:a[1].toFixed(1),x2:b[0].toFixed(1),y2:b[1].toFixed(1)});
    el.setAttribute("class","mv-arr"+(x.k==="shot"?" shot":""));el.style.opacity=0;g.appendChild(el);arrows.push({el:el,s:i,hold:0});
  });
  (A0.X||[]).forEach(function(x){
    var from=Pw[x.s+1],to=cl([from[0]+inw*x.to[0],from[1]+x.to[1]]);
    var el=mk("line",{x1:from[0].toFixed(1),y1:from[1].toFixed(1),x2:to[0].toFixed(1),y2:to[1].toFixed(1)});
    el.setAttribute("class","mv-arr opt");el.style.opacity=0;g.appendChild(el);arrows.push({el:el,s:x.s,hold:1});
  });
  var trail=mk("polyline",{"class":"mv-trail",points:""});g.appendChild(trail);
  var opp=Ow.map(function(){var c=mk("circle",{"class":"mv-opp",r:2.7});g.appendChild(c);return c});
  var ghost=mk("circle",{"class":"ghost",r:3.4});g.appendChild(ghost);
  var ball=mk("circle",{"class":"mv-ball",r:1.8});g.appendChild(ball);
  /* строка шагов вверху поля */
  var lang=epLang(),txt=(EP_T[key][lang]||EP_T[key].en),bar=$("mvSteps");
  bar.textContent="";var segs=txt.map(function(t,i){
    var sp=document.createElement("span");sp.className="mv-s";var n=document.createElement("b");n.textContent=(i+1)+".";sp.appendChild(n);sp.appendChild(document.createTextNode(" "+t));
    bar.appendChild(sp);if(i<2){var ar=document.createElement("i");ar.className="mv-sep";ar.textContent="→";bar.appendChild(ar)}return sp});
  bar.hidden=false;
  var FR=.28,reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function lerp(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
  function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}
  var pts=[],lastStep=-1;
  function render(u){
    var i=Math.min(2,Math.floor(u/FR)),lu=u>=FR*3?1:(u-i*FR)/FR,e=ease(lu);
    var pp=lerp(Pw[i],Pw[i+1],e);
    ghost.setAttribute("cx",pp[0].toFixed(2));ghost.setAttribute("cy",pp[1].toFixed(2));
    if(u<.01)pts=[];
    pts.push(pp[0].toFixed(1)+","+pp[1].toFixed(1));if(pts.length>400)pts.shift();trail.setAttribute("points",pts.join(" "));
    var st0=Sx[i],bp;
    if(st0.k==="carry")bp=lerp([Pw[i][0],Pw[i][1]-2.4],[Pw[i+1][0],Pw[i+1][1]-2.4],e);
    else{var tb=Math.max(0,Math.min(1,(lu-.3)/.7));bp=lerp(B[i],B[i+1],ease(tb))}
    ball.setAttribute("cx",bp[0].toFixed(2));ball.setAttribute("cy",bp[1].toFixed(2));
    Ow.forEach(function(o,k){var op=lerp(o[i],o[i+1],e);opp[k].setAttribute("cx",op[0].toFixed(2));opp[k].setAttribute("cy",op[1].toFixed(2))});
    arrows.forEach(function(a){
      var t0=a.s*FR+(a.hold?0.02:FR*.3),v=u>=t0?Math.min(1,(u-t0)/.04):0;
      a.el.style.opacity=(a.hold?.6:1)*v;
    });
    if(i!==lastStep){lastStep=i;segs.forEach(function(sp,k){sp.classList.toggle("on",k===i);sp.classList.toggle("done",k<i)})}
  }
  if(reduce){pts=[];for(var q=0;q<=40;q++)render(Math.min(.84,q/40*.84));render(.84);segs.forEach(function(sp){sp.classList.add("on")});return}
  var CYC=8200,t0=0;
  function frame(now){if(!t0)t0=now;render(((now-t0)%CYC)/CYC);mvRaf=requestAnimationFrame(frame)}
  mvRaf=requestAnimationFrame(frame);
}

var lastSig="";
function drawArrows(sl){
  var sig=st.sel+"#"+sl.map(function(s){return s.role+s.x+s.y}).join("|");
  if(sig===lastSig)return;lastSig=sig;
  var selS=sl.filter(function(s){return s.i===st.sel})[0];
  if(selS)drawMove(selS);else $("moveG").textContent="";
  var g=$("arrowG");g.textContent="";
  var NS="http://www.w3.org/2000/svg";
  sl.forEach(function(s){
    if(s.i===st.sel)return;
    var fwd=ARROW_FWD[s.role],inw=ARROW_IN[s.role];
    if(!fwd&&!inw)return;
    var dx=0,dy=-1,len=9;
    if(inw&&s.x!==50){dx=s.x<50?0.55:-0.55;dy=-0.83}
    var cx=s.x,cy=s.y*1.4,x0=cx+dx*5.4,y0=cy+dy*5.4,x1=x0+dx*len,y1=y0+dy*len;
    var ln=document.createElementNS(NS,"line");
    ln.setAttribute("x1",x0);ln.setAttribute("y1",y0);ln.setAttribute("x2",x1);ln.setAttribute("y2",y1);
    ln.setAttribute("class","arr");ln.setAttribute("marker-end","url(#ah)");
    g.appendChild(ln);
  });
}
function renderPitch(){
  var pitch=$("pitch"),sl=slots();
  var els=pitch.querySelectorAll(".slot");
  if(els.length!==sl.length){
    Array.prototype.slice.call(els).forEach(function(n){n.remove()});
    sl.forEach(function(s,i){
      var b=document.createElement("button");b.type="button";b.className="slot";b.setAttribute("data-i",i);
      b.style.left=s.x+"%";b.style.top=s.y+"%";
      var d=document.createElement("span");d.className="disc";
      var r=document.createElement("span");r.className="rn";
      b.appendChild(d);b.appendChild(r);
      b.addEventListener("click",function(){st.sel=parseInt(this.getAttribute("data-i"),10);save();renderPitch();renderPanel();showTip(this)});
      b.addEventListener("mouseenter",function(){showTip(this)});b.addEventListener("mouseleave",hideTipM);
      b.addEventListener("focus",function(){showTip(this)});b.addEventListener("blur",hideTipM);
      pitch.appendChild(b);
    });
    els=pitch.querySelectorAll(".slot");
  }
  var out=st.phase==="out";
  sl.forEach(function(s,i){
    var b=els[i],o=out?oopOf(s):null,pp=out?oopPos(s,o):{x:s.x,y:s.y};
    b.style.left=pp.x+"%";b.style.top=pp.y+"%";
    b.setAttribute("aria-pressed",String(s.i===st.sel));
    var pt=out?(s.ot||s.type):s.type;
    b.setAttribute("aria-label",POS[pt][1]+": "+(o?oopName(o):R[s.role].n));
    b.querySelector(".disc").textContent=POS[pt][0];
    var rn=b.querySelector(".rn"),txt=o?oopShort(o):R[s.role].s;
    if(rn.textContent!==txt){var had=rn.textContent!=="";rn.textContent=txt;if(had){rn.classList.remove("pop");void rn.offsetWidth;rn.classList.add("pop")}}
  });
  if(out)drawOop(sl);else drawArrows(sl);
  renderPhaseBar();refreshTip();
}
function filterText(s){
  var role=R[s.role];
  var parts=keyAttrs(s.role).filter(function(x){return x.w>=2}).map(function(x){return A[x.a]+" ≥ "+thrFor(s.role,x.a)});
  return levelLabel()+", "+POS[s.type][1]+T(", роль «")+role.n+"»: "+parts.join(", ");
}
function copyText(t,cb){
  function fallback(){var ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}ta.remove();cb(ok)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){cb(true)},fallback)}else fallback();
}
function listText(s){
  var ks=keyAttrs(s.role),key=keysOrd(s.role).map(function(a){return{a:a,w:3}}),sec=ks.filter(function(x){return x.w<3});
  function fmt(a){return A[a.a]+" "+thrFor(s.role,a.a)+"+"+(isMust(s.role,a.a)?" [MUST HAVE]":"")}
  var lines=[levelLabel()+": "+POS[s.type][1]+T(", роль «")+R[s.role].n+"»",T("Ключевые: ")+key.map(fmt).join(", ")];
  if(sec.length)lines.push(T("Второстепенные: ")+sec.map(fmt).join(", "));
  return lines.join("\n");
}
function growIcon(){
  var sv=svgEl("svg",{viewBox:"0 0 16 16",width:14,height:14,"class":"grow","aria-hidden":"true"});
  sv.appendChild(svgEl("path",{d:"M2 12l4-4 3 3 5-6",fill:"none",stroke:"currentColor","stroke-width":1.7,"stroke-linecap":"round","stroke-linejoin":"round"}));
  sv.appendChild(svgEl("path",{d:"M10.5 5H14v3.5",fill:"none",stroke:"currentColor","stroke-width":1.7,"stroke-linecap":"round","stroke-linejoin":"round"}));
  return sv;
}
function attrGroup(title,sub,items,kind,rid){
  var wrap=document.createElement("div");wrap.className="ag";
  var h=document.createElement("div");h.className="ag-h "+kind;
  var t=document.createElement("b");t.textContent=title;var sp=document.createElement("span");sp.textContent=sub;h.appendChild(t);h.appendChild(sp);wrap.appendChild(h);
  var bars=[];
  items.forEach(function(x){
    var v=thrFor(rid,x.a);
    var row=document.createElement("div");row.className="arow "+kind;
    var nm=document.createElement("span");nm.className="an";nm.textContent=A[x.a];if(isMust(rid,x.a))nm.appendChild(mustTag());
    if(kind==="sec"){var ic=growIcon();ic.setAttribute("class","grow");var tt=svgEl("title",{});tt.textContent=T("Развивается тренировками");ic.appendChild(tt);nm.appendChild(ic)}
    var bd=document.createElement("span");bd.className="nb";bd.textContent=v+"+";
    var bar=document.createElement("div");bar.className="abar";var f=document.createElement("b");f.style.width="0%";bar.appendChild(f);bars.push([f,v]);
    row.appendChild(nm);row.appendChild(bd);row.appendChild(bar);wrap.appendChild(row);
  });
  requestAnimationFrame(function(){requestAnimationFrame(function(){bars.forEach(function(b){b[0].style.width=(b[1]/20*100)+"%"})})});
  return wrap;
}
function blockNow(){return OOP_BK[st.block]?st.block:(OOP_BLK[st.style]||"mid")}
function oopList(s){var ot=s.ot||s.type,l=OOP[ot];if(!l)return null;if(ot==="DC"){var wide=Math.abs(s.x-50)>20;var f=l.filter(function(r){return wide?!!r[7]:!r[7]});if(f.length)return f}return l}
function oopDef(s){
  var l=oopList(s);if(!l)return null;
  var ex=F[st.form].od&&F[st.form].od[s.i];
  if(ex){var m=l.filter(function(r){return r[0]===ex})[0];if(m)return m}
  var pr=OOP_PREF[OOP_ST[st.style]||"base"];
  for(var i=0;i<pr.length;i++){var f=l.filter(function(r){return r[1]===pr[i]})[0];if(f)return f}
  return l[0];
}
function oopOf(s){
  var l=oopList(s);if(!l)return null;
  var id=st.ovo[st.form+":"+s.i],r=id&&l.filter(function(x){return x[0]===id})[0];
  return r||oopDef(s);
}
function oopName(o){return LANG==="ru"?o[2]:o[3]}
function oopShort(o){return LANG==="ru"?o[4]:o[5]}
function oopPos(s,o){
  var ep=F[st.form].op;if(ep)return{x:ep[s.i][0],y:ep[s.i][1]};
  if(s.type==="GK")return{x:s.x,y:s.y};
  var k=OOP_BK[blockNow()],kd=o?o[1]:"base";
  var x=50+(s.x-50)*k[1],y=92-(92-s.y)*k[0];
  y+={press:-3,hold:2,support:5,cover:2,drop:0,outlet:0,base:0}[kd];
  if(kd==="outlet")y=Math.min(y,s.y+4);
  if(kd==="drop")y=Math.max(y,70);
  return{x:Math.max(6,Math.min(94,x)),y:Math.max(10,Math.min(90,y))};
}
/* ---------- Инструкции команде (по скриншотам FM27) ---------- */
/* плитка: [название ru, название en, значение ru, значение en] */
var INS={
 "21223":{
  ment:["Атакующий","Attacking"],
  src:"LXS 21223 WB WOW by Lololox (FMScout)",
  in:[
   ["Обзор","Overview",[
    ["Прямота передач","Passing Directness","Более прямая","More Direct"],
    ["Темп","Tempo","Намного выше","Much Higher"],
    ["Ширина атаки","Attacking Width","Намного уже","Much Narrower"],
    ["Переход в атаку","Attacking Transition","Держать форму","Hold Shape"],
    ["Творческая свобода","Creative Freedom","Сбалансированно","Balanced"],
    ["Трата времени","Time Wasting","Реже","Less Often"],
    ["Стандарты","Play for Set Pieces","Держать мяч в игре","Keep Ball in Play"]]],
   ["Финальная треть","Final Third",[
    ["Терпение","Patience","Стандартно","Standard"],
    ["Удары издали","Shots from Distance","Не поощрять","Discourage"],
    ["Стиль навесов","Crossing Style","Низкие навесы","Low Crosses"],
    ["Дриблинг","Dribbling","Поощрять","Encourage"]]],
   ["Прогрессия","Progression",[
    ["Подключения","Supporting Runs","Обе бровки","Overlap Both Flanks"],
    ["Прохождение через","Progress Through","Сбалансированно","Balanced"],
    ["Приём передачи","Pass Reception","Пас в свободное место","Pass Into Space"]]],
   ["Построение","Buildup",[
    ["Стратегия","Build-Up Strategy","Играть через прессинг","Play Through Press"],
    ["Удары от ворот","Goal Kicks","Короткие","Short"],
    ["Скорость розыгрыша","GK Distribution (Speed)","Быстро","Distribute Quickly"],
    ["Розыгрыш вратаря","GK Distribution","Центральным защитникам","Centre-Backs"]]]],
  out:[
   ["Прессинг и линия","Press and line",[
    ["Линия давления","Line of Engagement","Высокий прессинг","High Press"],
    ["Линия обороны","Defensive Line","Ниже","Lower"],
    ["Поведение линии","Defensive Line Behaviour","Сбалансированно","Balanced"],
    ["Триггер прессинга","Trigger Press","Намного чаще","Much More Often"],
    ["Ловушка прессинга","Pressing Trap","Сбалансированно","Balanced"]]],
   ["Переходы и отбор","Transitions and tackling",[
    ["Переход в защиту","Defensive Transition","Перегруппироваться","Regroup"],
    ["Отбор","Tackling","Стандартно","Standard"],
    ["Игра против навесов","Cross Engagement","Приглашать навесы","Invite Crosses"],
    ["Короткий розыгрыш вратаря","Short GK Distribution","Нет","No"]]]],
  why:{
   in:[["Прямые передачи и высокий темп быстро выводят мяч к трём нападающим.","Direct passing and a high tempo get the ball to the three forwards fast."],
       ["Узкая ширина и подключения по обеим бровкам: в центре перегрузка, фланги занимают вингеры.","Narrow width with overlaps on both flanks: overload in the centre, wingers hold the flanks."],
       ["Низкие навесы и дриблинг вместо ударов издали: атаки заканчиваются ближе к воротам.","Low crosses and dribbling instead of long shots: attacks finish closer to goal."],
       ["Игра через прессинг и короткие от ворот: вратарь вводит мяч центральным защитникам.","Play through the press and short goal kicks: the keeper builds to the centre-backs."]],
   out:[["Высокий прессинг и «намного чаще» триггер: давят сразу, но линия обороны ниже, и за спиной меньше места.","High press with the trigger “much more often”: pressure straight away, but a lower line leaves less space behind."],
        ["«Перегруппироваться» вместо контрпрессинга: после потери команда сначала собирает форму 5-2-1-2.","“Regroup” instead of counter-press: after a turnover the team first rebuilds the 5-2-1-2 shape."],
        ["Приглашать навесы: пять защитников хорошо играют на верхних мячах, центр закрыт.","Invite crosses: five defenders handle aerial balls and the centre stays closed."]]}},
 "343sl":{
  ment:["Атакующий","Attacking"],
  src:"Strikerless FM DNA",
  in:[
   ["Обзор","Overview",[
    ["Прямота передач","Passing Directness","Более прямая","More Direct"],
    ["Темп","Tempo","Намного выше","Much Higher"],
    ["Ширина атаки","Attacking Width","Намного уже","Much Narrower"],
    ["Переход в атаку","Attacking Transition","Стандартно","Standard"],
    ["Творческая свобода","Creative Freedom","Сбалансированно","Balanced"],
    ["Трата времени","Time Wasting","Стандартно","Standard"],
    ["Стандарты","Play for Set Pieces","Держать мяч в игре","Keep Ball in Play"]]],
   ["Финальная треть","Final Third",[
    ["Терпение","Patience","Доводить мяч до штрафной","Work Ball Into Box"],
    ["Удары издали","Shots from Distance","Не поощрять","Discourage"],
    ["Стиль навесов","Crossing Style","Низкие навесы","Low Crosses"],
    ["Дриблинг","Dribbling","Поощрять","Encourage"]]],
   ["Прогрессия","Progression",[
    ["Подключения","Supporting Runs","Оба фланга","Both Flanks"],
    ["Прохождение через","Progress Through","Сбалансированно","Balanced"],
    ["Приём передачи","Pass Reception","Пас в свободное место","Pass Into Space"]]],
   ["Построение","Buildup",[
    ["Стратегия","Build-Up Strategy","Играть через прессинг","Play Through Press"],
    ["Удары от ворот","Goal Kicks","Короткие","Short"],
    ["Скорость розыгрыша","GK Distribution (Speed)","Сбалансированно","Balanced"],
    ["Розыгрыш вратаря","GK Distribution","Центральным защитникам","Centre-Backs"]]]],
  out:[
   ["Прессинг и линия","Press and line",[
    ["Линия давления","Line of Engagement","Высокий прессинг","High Press"],
    ["Линия обороны","Defensive Line","Намного ниже","Much Lower"],
    ["Поведение линии","Defensive Line Behaviour","Сбалансированно","Balanced"],
    ["Триггер прессинга","Trigger Press","Намного чаще","Much More Often"],
    ["Ловушка прессинга","Pressing Trap","Загонять на фланг","Trap Outside"]]],
   ["Переходы и отбор","Transitions and tackling",[
    ["Переход в защиту","Defensive Transition","Контрпрессинг","Counter-Press"],
    ["Отбор","Tackling","Жёсткий отбор","Get Stuck In"],
    ["Игра против навесов","Cross Engagement","Приглашать навесы","Invite Crosses"],
    ["Короткий розыгрыш вратаря","Short GK Distribution","Да","Yes"]]]],
  why:{
   in:[["Три атакующих в одной линии без классического нападающего: «тень» и два инсайда играют внутрь и сбивают привязку защитников.","Three attackers on one line with no classic striker: the shadow striker and two inside forwards cut inside and break the defenders’ marking."],
       ["Узкая ширина и подключения с двух флангов: бровку занимают крайние защитники, а не вингеры.","Narrow width with runs from both flanks: the wing-backs hold the touchline, not the wingers."],
       ["Низкие навесы, дриблинг и пас в свободное место: атака идёт через зоны между линиями.","Low crosses, dribbling and passes into space: attacks run through the gaps between the lines."]],
   out:[["Высокий прессинг, триггер «намного чаще» и контрпрессинг: трое впереди и два опорных давят сразу после потери.","High press, the trigger “much more often” and counter-press: three forwards and two holding midfielders press right after a turnover."],
        ["Линия обороны намного ниже: пять защитников стоят глубоко, за спиной мало места.","A much lower line: five defenders sit deep, leaving little space behind."],
        ["«Загонять на фланг» и «Приглашать навесы»: соперника уводят к бровке, где пять защитников выигрывают воздух.","“Trap outside” and “invite crosses”: the opponent is pushed to the touchline where five defenders win the air."]]}},
 "51121":{
  ment:["Позитивный","Positive"],
  src:"Xmas Pudding (Positive 5-1-1-2-1 DM WB)",
  in:[
   ["Обзор","Overview",[
    ["Прямота передач","Passing Directness","Короче","Shorter"],
    ["Темп","Tempo","Выше","Higher"],
    ["Ширина атаки","Attacking Width","Шире","Wider"],
    ["Переход в атаку","Attacking Transition","Стандартно","Standard"],
    ["Творческая свобода","Creative Freedom","Сбалансированно","Balanced"],
    ["Трата времени","Time Wasting","Реже","Less Often"],
    ["Стандарты","Play for Set Pieces","Держать мяч в игре","Keep Ball in Play"]]],
   ["Финальная треть","Final Third",[
    ["Терпение","Patience","Стандартно","Standard"],
    ["Удары издали","Shots from Distance","Не поощрять","Discourage"],
    ["Стиль навесов","Crossing Style","Сбалансированно","Balanced"],
    ["Дриблинг","Dribbling","Сбалансированно","Balanced"]]],
   ["Прогрессия","Progression",[
    ["Подключения","Supporting Runs","Сбалансированно","Balanced"],
    ["Прохождение через","Progress Through","Через оба фланга","Both Flanks"],
    ["Приём передачи","Pass Reception","Пас в свободное место","Pass Into Space"]]],
   ["Построение","Buildup",[
    ["Стратегия","Build-Up Strategy","Сбалансированно","Balanced"],
    ["Удары от ворот","Goal Kicks","Короткие","Short"],
    ["Скорость розыгрыша","GK Distribution (Speed)","Сбалансированно","Balanced"],
    ["Розыгрыш вратаря","GK Distribution","Центральным защитникам","Centre-Backs"]]]],
  out:[
   ["Прессинг и линия","Press and line",[
    ["Линия давления","Line of Engagement","Высокий прессинг","High Press"],
    ["Линия обороны","Defensive Line","Стандартно","Standard"],
    ["Поведение линии","Defensive Line Behaviour","Сбалансированно","Balanced"],
    ["Триггер прессинга","Trigger Press","Чаще","More Often"],
    ["Ловушка прессинга","Pressing Trap","Сбалансированно","Balanced"]]],
   ["Переходы и отбор","Transitions and tackling",[
    ["Переход в защиту","Defensive Transition","Контрпрессинг","Counter-Press"],
    ["Отбор","Tackling","Стандартно","Standard"],
    ["Игра против навесов","Cross Engagement","Сбалансированно","Balanced"],
    ["Короткий розыгрыш вратаря","Short GK Distribution","Нет","No"]]]],
  why:{
   in:[["Короткие передачи и высокий темп: команда держит мяч и быстро двигает его между линиями.","Shorter passing and a higher tempo: the team keeps the ball and moves it quickly between the lines."],
       ["Ширину дают два крайних защитника, а две «тени» работают за форвардом в центре.","Two wing-backs give the width while two shadow strikers work behind the forward through the middle."],
       ["Выдвинутый центральный защитник подключается к атаке. По словам автора, ему важны дриблинг, пас, видение и принятие решений.","The advanced centre-back joins the attack. The author says dribbling, passing, vision and decisions matter most for him."],
       ["Против сильных соперников, особенно в гостях, автор меняет «Переход в атаку» со «Стандартно» на «Контратаку».","Against stronger opposition, especially away, the author switches Attacking Transition from Standard to Counter Attack."]],
   out:[["Высокий прессинг, триггер «чаще» и контрпрессинг: давят сразу после потери, линия обороны остаётся стандартной.","High press, the trigger “more often” and counter-press: pressure right after a turnover while the defensive line stays standard."],
        ["Крайние защитники возвращаются в линию из пяти, а «тени» и плеймейкер встают тремя впереди.","The wing-backs drop into a back five while the shadow strikers and the playmaker form a three up front."]]}},
 "3421":{
  ment:["Сбалансированный","Balanced"],
  src:"Man United 433 tikitaka (Custom)",
  in:[
   ["Обзор","Overview",[
    ["Прямота передач","Passing Directness","Короче","Shorter"],
    ["Темп","Tempo","Намного выше","Much Higher"],
    ["Ширина атаки","Attacking Width","Уже","Narrower"],
    ["Переход в атаку","Attacking Transition","Контратака","Counter-Attack"],
    ["Творческая свобода","Creative Freedom","Сбалансированно","Balanced"],
    ["Трата времени","Time Wasting","Стандартно","Standard"],
    ["Стандарты","Play for Set Pieces","Держать мяч в игре","Keep Ball in Play"]]],
   ["Финальная треть","Final Third",[
    ["Терпение","Patience","Стандартно","Standard"],
    ["Удары издали","Shots from Distance","Сбалансированно","Balanced"],
    ["Стиль навесов","Crossing Style","Сбалансированно","Balanced"],
    ["Дриблинг","Dribbling","Сбалансированно","Balanced"]]],
   ["Прогрессия","Progression",[
    ["Подключения","Supporting Runs","Сбалансированно","Balanced"],
    ["Прохождение через","Progress Through","Сбалансированно","Balanced"],
    ["Приём передачи","Pass Reception","Сбалансированно","Balanced"]]],
   ["Построение","Buildup",[
    ["Стратегия","Build-Up Strategy","Играть через прессинг","Play Through Press"],
    ["Удары от ворот","Goal Kicks","Смешанные","Mixed"],
    ["Скорость розыгрыша","GK Distribution (Speed)","Сбалансированно","Balanced"],
    ["Розыгрыш вратаря","GK Distribution","Центральным защитникам","Centre-Backs"]]]],
  out:[
   ["Прессинг и линия","Press and line",[
    ["Линия давления","Line of Engagement","Низкий блок","Low Block"],
    ["Линия обороны","Defensive Line","Ниже","Lower"],
    ["Поведение линии","Defensive Line Behaviour","Чаще отходить","Drop Off More"],
    ["Триггер прессинга","Trigger Press","Чаще","More Often"],
    ["Ловушка прессинга","Pressing Trap","Сбалансированно","Balanced"]]],
   ["Переходы и отбор","Transitions and tackling",[
    ["Переход в защиту","Defensive Transition","Стандартно","Standard"],
    ["Отбор","Tackling","Жёсткий отбор","Get Stuck In"],
    ["Игра против навесов","Cross Engagement","Сбалансированно","Balanced"],
    ["Короткий розыгрыш вратаря","Short GK Distribution","Нет","No"]]]],
  why:{
   in:[["Короткие передачи и очень высокий темп: мяч быстро идёт через центр, где собраны пять игроков.","Shorter passing and a much higher tempo: the ball moves quickly through the centre, where five players gather."],
       ["Крайние защитники и оттянутый плеймейкер образуют линию из трёх, а два созидающих ЦЗ остаются сзади.","The wing-backs and the deep-lying playmaker form a line of three while two ball-playing centre-backs stay behind."],
       ["«Контратака» после потери: соперник сразу получает быстрый ответ. Роль перехода меняют под соперника.","“Counter-Attack” after a turnover: the opponent gets an immediate quick reply. Change the transition to suit the opponent."]],
   out:[["Низкий блок и «Чаще отходить»: команда сидит глубоко и ждёт ошибки, а триггер «чаще» включает давление при плохом приёме.","Low block and “Drop Off More”: the team sits deep and waits for a mistake, while the trigger “more often” starts pressing after a poor first touch."],
        ["Вратарь без короткого розыгрыша, а нападающий остаётся высоко как выход для длинной передачи.","The keeper does not play short and the striker stays high as an outlet for a long pass."]]}}
};
function renderIns(){
  var box=$("insBox"),I=INS[st.form];
  if(!I){box.hidden=true;box.textContent="";return}
  box.hidden=false;box.textContent="";
  var ru=LANG==="ru",ph=st.phase==="out"?"out":"in";
  var head=mk("div","ins-h");head.appendChild(mk("h3","",T("Инструкции команде")));
  var sg=mk("div","seg");sg.setAttribute("role","group");sg.setAttribute("aria-label",T("Фаза игры"));
  [["in",T("С мячом")],["out",T("Без мяча")]].forEach(function(it){
    var b=mk("button","",it[1]);b.type="button";b.setAttribute("aria-pressed",String(it[0]===ph));
    b.addEventListener("click",function(){if(st.phase===it[0])return;st.phase=it[0];save();lastSig="";renderPitch();renderPanel();renderIns()});
    sg.appendChild(b);
  });
  head.appendChild(sg);box.appendChild(head);
  box.appendChild(mk("p","note ins-m",T("Менталитет: ")+(ru?I.ment[0]:I.ment[1])));
  I[ph].forEach(function(g){
    box.appendChild(mk("div","label ins-g",ru?g[0]:g[1]));
    var grid=mk("div","ins-grid");
    g[2].forEach(function(t){
      var d=mk("div","ins-t");d.appendChild(mk("span","ins-l",ru?t[0]:t[1]));d.appendChild(mk("b","",ru?t[2]:t[3]));grid.appendChild(d);
    });
    box.appendChild(grid);
  });
  var dt=mk("details","more");dt.appendChild(mk("summary","",T("Что это даёт")));
  var ul=mk("ul","");I.why[ph].forEach(function(w){ul.appendChild(mk("li","",ru?w[0]:w[1]))});dt.appendChild(ul);box.appendChild(dt);
  box.appendChild(mk("p","note ins-src",T("Источник настроек: ")+I.src+T(". Пояснения «Что это даёт» мои. Результаты автора относятся к одному сейву.")));
}
function renderPhaseBar(){
  var bar=$("phaseBar");bar.textContent="";
  function seg(label,items,cur,pick){
    var w=mk("div","seg");w.setAttribute("role","group");w.setAttribute("aria-label",label);
    items.forEach(function(it){var b=mk("button","",it[1]);b.type="button";b.setAttribute("aria-pressed",String(it[0]===cur));b.addEventListener("click",function(){pick(it[0])});w.appendChild(b)});
    return w;
  }
  bar.appendChild(seg(T("Фаза игры"),[["in",T("С мячом")],["out",T("Без мяча")]],st.phase,function(v){
    if(st.phase===v)return;st.phase=v;save();lastSig="";renderPitch();renderPanel();renderIns();
  }));
  if(st.phase==="out"&&F[st.form].op){bar.appendChild(mk("span","note phase-fix",T("Форма без мяча задана схемой")))}
  else if(st.phase==="out"){
    var g=mk("div","phase-blk");g.appendChild(mk("span","label",T("Блок")));
    g.appendChild(seg(T("Высота блока"),["low","mid","high"].map(function(k){return[k,T(OOP_BN[k])]}),blockNow(),function(v){st.block=v;save();renderPitch()}));
    bar.appendChild(g);
  }
}
function drawOop(sl){
  cancelAnimationFrame(mvRaf);lastSig="";
  $("moveG").textContent="";
  var g=$("arrowG");g.textContent="";var NS="http://www.w3.org/2000/svg";
  sl.forEach(function(s){
    var o=oopOf(s);if(!o||o[1]!=="press")return;
    var p=oopPos(s,o),x0=p.x,y0=p.y*1.4-5.4,len=Math.min(8,y0-26);
    if(len<3)return;
    var ln=document.createElementNS(NS,"line");
    ln.setAttribute("x1",x0);ln.setAttribute("y1",y0);ln.setAttribute("x2",x0);ln.setAttribute("y2",y0-len);
    ln.setAttribute("class","arr");ln.setAttribute("marker-end","url(#ah)");g.appendChild(ln);
  });
  var bar=$("mvSteps");bar.textContent="";
  var cur=sl.filter(function(s){return s.i===st.sel})[0],co=cur&&oopOf(cur);
  var FX=F[st.form];
  (FX.op?[T("Форма без мяча: ")+FX.on,T(FX.opr),co?oopName(co):""]:[T("Блок: ")+T(OOP_BN[blockNow()]).toLowerCase(),T(OOP_PR[OOP_ST[st.style]||"base"]),co?oopName(co):""]).forEach(function(t){
    if(!t)return;var sp=mk("span","mv-s done",t);bar.appendChild(sp);
  });
  bar.hidden=false;
}
function renderPanelOop(s,box){
  var list=oopList(s),cur=oopOf(s);
  var lab=mk("div","label",POS[s.ot||s.type][1]+" · "+T("Без мяча"));
  box.appendChild(lab);
  if(!list){
    box.appendChild(mk("h2","",R[s.role].n)).style.marginTop="4px";
    box.appendChild(mk("p","note",T("Для вратаря роль без мяча не выбирается.")));
  }else{
    var h=mk("h2","",oopName(cur));h.style.marginTop="4px";box.appendChild(h);
    if(cur[6].length)box.appendChild(mk("p","oo-l",cur[6].map(function(x){return T(x)}).join(" · ")));
    box.appendChild(mk("div","label",T("Роль без мяча"))).style.marginTop="16px";
    var ul=mk("div","oo-list"),def=oopDef(s);
    list.forEach(function(r){
      var b=mk("button","oo");b.type="button";b.setAttribute("aria-pressed",String(r===cur));
      b.appendChild(mk("b","",oopName(r)+(r===def?(F[st.form].od?T(" (по схеме)"):T(" (по стилю)")):"")));
      if(r[6].length)b.appendChild(mk("span","",r[6].map(function(x){return T(x)}).join(" · ")));
      b.addEventListener("click",function(){
        var key=st.form+":"+s.i;if(r===def)delete st.ovo[key];else st.ovo[key]=r[0];
        save();renderPitch();renderPanel();
      });
      ul.appendChild(b);
    });
    box.appendChild(ul);
  }
  var back=mk("button","btn-s",T("Атрибуты и движения: режим «С мячом»"));back.type="button";back.style.marginTop="14px";
  back.addEventListener("click",function(){st.phase="in";save();lastSig="";renderPitch();renderPanel();renderIns()});
  box.appendChild(back);
  box.classList.remove("swap");void box.offsetWidth;box.classList.add("swap");
}
function renderPanel(){
  var sl=slots();var s=sl[st.sel]||sl[0];var box=$("slotPanel");box.textContent="";
  if(st.phase==="out"){renderPanelOop(s,box);return}
  var lab=document.createElement("div");lab.className="label";lab.textContent=POS[s.type][1]+(sl.filter(function(x){return x.type===s.type}).length>1?T(", слот ")+(s.idx+1):"");
  var h=document.createElement("h2");h.textContent=R[s.role].n;h.style.marginTop="4px";
  var d=document.createElement("p");d.style.margin="6px 0 0";d.textContent=R[s.role].d;
  var fld=document.createElement("div");fld.className="field";fld.style.marginTop="12px";
  var l2=document.createElement("label");l2.className="label";l2.htmlFor="roleSel";l2.textContent=T("Сменить роль");
  var sel=document.createElement("select");sel.id="roleSel";
  ALT[s.type].forEach(function(id){var o=document.createElement("option");o.value=id;o.textContent=R[id].n+(id===s.def?T(" (по стилю)"):"");if(id===s.role)o.selected=true;sel.appendChild(o)});
  sel.addEventListener("change",function(){
    if(sel.value===s.def)delete st.over[st.form+":"+s.i];else st.over[st.form+":"+s.i]=sel.value;
    save();renderPitch();renderPanel();renderFit();
  });
  fld.appendChild(l2);fld.appendChild(sel);
  var l3=document.createElement("div");l3.className="label";l3.style.marginTop="18px";l3.textContent=T("Что искать у игрока");
  var ks=keyAttrs(s.role),key=keysOrd(s.role).map(function(a){return{a:a,w:3}}),sec=ks.filter(function(x){return x.w<3});
  var groups=document.createElement("div");groups.className="ags";
  groups.appendChild(attrGroup(T("Ключевые"),T("порог для уровня клуба"),key,"key",s.role));
  if(sec.length)groups.appendChild(attrGroup(T("Второстепенные"),T("можно подтянуть тренировками"),sec,"sec",s.role));
  box.appendChild(lab);box.appendChild(h);box.appendChild(d);box.appendChild(fld);box.appendChild(l3);box.appendChild(groups);box.appendChild(traitBlock(s.role));
  box.classList.remove("swap");void box.offsetWidth;box.classList.add("swap");
}
/* ---------- Черты игроков (player traits) ---------- */
var TR_CATS=[["all","Все черты"],["def","Оборона"],["ball","Контроль мяча"],["pass","Передачи"],["shoot","Удары"],["move","Движение"],["set","Стандарты"],["drib","Дриблинг и бег"],["gen","Общие"]];
var TR_CAT_N={def:"Оборона",ball:"Контроль мяча",pass:"Передачи",shoot:"Удары",move:"Движение",set:"Стандарты",drib:"Дриблинг и бег",gen:"Общие"};
/* [id, категория, English, Русский, что делает RU, EN, когда брать RU, EN, осторожно RU, EN, подходит ролям, лучше не сочетать с ролями] */
var TR=[
["marks_tight","def","Marks Opponent Tightly","Играет плотно с соперником","Держится рядом со своим подопечным и не отпускает его.","Stays close to the opponent he marks and does not let him go.","Опорный-разрушитель или центральный защитник против сильного форварда или плеймейкера.","A ball-winning midfielder or centre-back against a dangerous striker or playmaker.","Выходит из позиции вслед за соперником и оставляет дыру в линии.","Follows the opponent out of position and leaves a gap in the line.",["dm_ball_winner","dc_stopper","dm_anchor","st_press"],["dc_lib","dm_regista"]],
["dives_in","def","Dives Into Tackles","Применяет подкаты","Чаще вступает в отбор, в том числе в подкат.","Goes to ground and tackles more often.","Агрессивному отборщику в середине поля, если команда играет в прессинг.","An aggressive ball-winner in midfield when the team presses.","Больше фолов и карточек, а промах в подкате оставляет игрока на земле.","More fouls and cards, and a missed tackle leaves the player on the floor.",["dm_ball_winner","st_press"],["dm_anchor","dc_def"]],
["no_dive","def","Does Not Dive Into Tackles","Не применяет подкаты","Остаётся на ногах и выжидает, пока соперник ошибётся.","Stays on his feet and waits for the opponent to make a mistake.","Защитникам и опорным, которым нужна дисциплина и мало карточек.","Defenders and holding midfielders who need discipline and few cards.","Реже отбирает мяч, а быстрого и техничного соперника труднее остановить.","Wins the ball less often and finds it harder to stop a quick, skilful opponent.",["dm_anchor","dc_def","dc_lib","fb_def"],["dm_ball_winner"]],
["stays_back","def","Stays Back At All Times","Не подключается к атакам","Не подключается к атаке и держит позицию в обороне.","Never joins the attack and holds his defensive position.","Страхующий защитник или опорный, когда остальные игроки линии идут вперёд.","A covering defender or holding midfielder when his line-mates push on.","Мешает ролям, которые должны подключаться: крайний атакующий защитник, бокс-ту-бокс.","Clashes with roles that must join in: attacking wing-backs, box-to-box midfielders.",["dm_anchor","dc_def","dc_stopper","fb_def"],["fb_wb","wb_comp","cm_b2b","cm_pen","dc_adv"]],
["bring_out","def","Brings Ball Out Of Defence","Выводит мяч из обороны","Сам несёт мяч вперёд с позиции защитника.","Carries the ball forward himself from a defensive position.","Созидающему центральному защитнику, когда перед ним свободное пространство и соперник не прессингует.","A ball-playing centre-back with free space ahead and no pressing opponent.","Нужны Дриблинг, Самообладание и Принятие решений: при потере мяча сзади никого нет.","Needs Dribbling, Composure and Decisions: if the ball is lost, nobody is behind him.",["dc_bpd","dc_lib","dc_wide","dm_half"],["dc_stopper"]],
["play_out","def","Tries To Play Way Out Of Trouble","Старается найти выход из любой ситуации","Пробует пасом или дриблингом выбраться из-под давления, а не выбивает мяч.","Tries to pass or dribble out of pressure instead of clearing the ball.","Созидающему вратарю и созидающему защитнику в команде, которая строит игру от своих ворот.","A ball-playing goalkeeper or defender in a team that builds from the back.","Ошибка рядом со своими воротами стоит гола. Нужны Самообладание и Пас.","A mistake near your own goal costs a goal. Needs Composure and Passing.",["gk_sweep","dc_bpd","dm_regista","dc_lib"],["dc_stopper","gk_trad"]],

["weak_foot","ball","Avoids Using Weaker Foot","Старается не использовать слабую ногу","Почти всё делает сильной ногой.","Does almost everything with his stronger foot.","Редко нужна. Полезно знать, что игрока легко предсказать и закрыть.","Rarely wanted. Useful to know that he is easy to read and to shut down.","Соперник вынуждает его играть слабой ногой, и качество падает.","The opponent forces him onto the weaker foot and his quality drops.",[],[]],
["dwells","ball","Dwells On Ball","Передерживает мяч","Дольше держит мяч, прежде чем отдать.","Holds the ball longer before releasing it.","Плеймейкеру, который ищет момент для паса при медленном владении.","A playmaker looking for the right moment in slow possession football.","Тормозит атаки в контратакующих стилях и плохо работает при высоком прессинге.","Slows attacks in counter-attacking styles and struggles against heavy pressing.",["am_playmaker","am_trq","dm_regista","pm_free"],["st_adv","st_pen"]],
["curls","ball","Curls Ball","Подкручивает мяч","Накручивает мяч в передачах и ударах.","Puts curve on passes and shots.","Вингеру или крайнему защитнику, которые часто навешивают.","A winger or full-back who crosses a lot.","Даёт эффект только при хороших Навесах и Технике.","Only pays off with good Crossing and Technique.",["w_att","fb_wb","wf","wm_support","fb_pm"],[]],
["outside_foot","ball","Uses Outside Of Foot","Использует удар шведой","Выполняет передачи и удары внешней стороной стопы.","Passes and shoots with the outside of his foot.","Творческому игроку между линиями, у которого высокие Техника и Импровизация.","A creative player between the lines with high Technique and Flair.","Больше неточных передач, если Техника не на высоте.","More inaccurate passes if his Technique is not high.",["am_playmaker","am_trq"],["dm_anchor"]],
["dictates","ball","Dictates Tempo","Диктует темп","Сам решает, когда ускорить, а когда замедлить игру команды.","Decides when the team speeds up and when it slows the game down.","Оттянутому плеймейкеру и центральному полузащитнику, который строит игру в центре.","A deep-lying playmaker or central midfielder who runs the build-up.","Нужны Видение поля и Принятие решений, иначе он задержит команду без пользы. Один такой игрок на линию.","Needs Vision and Decisions, otherwise he just slows the team. One per line is enough.",["dm_regista","cm_playmaker","dm_roam","dm_half"],["st_poacher"]],

["short_simple","pass","Plays Short Simple Passes","Играет в короткий и простой пас","Выбирает безопасные короткие пасы вместо рискованных.","Chooses safe short passes over risky ones.","Опорному, центральному защитнику и крайнему защитнику при игре на владение.","Holding midfielders and defenders in possession football.","Не вяжется с дальними пасами и передачами вразрез.","Conflicts with long passes and through balls.",["cm_support","dm_anchor","dm_half","fb_def","dc_def"],["am_playmaker","dm_regista"]],
["switch","pass","Likes To Switch Ball To Wide Areas","Любит переводить мяч на фланг","Часто меняет сторону атаки длинным пасом.","Often switches the play to the other side with a long pass.","Против низкого блока: растягивает его и открывает вингера на другом краю.","Against a low block: it stretches it and finds the winger on the far side.","Нужны игроки на флангах, которые готовы принять мяч.","Needs wide players ready to receive.",["dm_regista","dc_bpd","cm_playmaker","dm_roam","fb_pm","pm_free"],[]],
["one_twos","pass","Plays One-Twos","Любит играть в стенку","Отдаёт и получает мяч обратно, чтобы пройти соперника.","Passes and takes the return to get past an opponent.","Связующим игрокам и атакующим в плотной комбинационной игре.","Link players and attackers in tight combination play.","Нужен партнёр рядом, готовый к комбинации.","Needs a team-mate close by who is ready to combine.",["cm_support","am_trq","st_dlf","cm_att","fb_wb","fb_pm","pm_free"],[]],
["long_range","pass","Tries Long Range Passes","Старается раздавать длинные пасы","Чаще отдаёт длинные диагонали и забросы.","Plays long diagonals and balls over the top more often.","Вратарю и центральному защитнику в контратаке и в прямой игре.","Goalkeepers and centre-backs in counter-attacking and direct play.","Не сочетается с тики-такой и с короткими пасами.","Does not fit tiki-taka or short passing.",["gk_sweep","dc_bpd","dm_regista"],["cm_support","dm_anchor"]],
["crosses_early","pass","Crosses Early","Навешивает при первой возможности","Подаёт в штрафную, не добегая до линии ворот.","Delivers into the box without reaching the byline.","Когда в штрафной ждёт таргетмен или высокие форварды.","When a target man or tall forwards wait in the box.","Мешает вингеру, который должен уходить в центр.","Gets in the way of a winger who should cut inside.",["wf","w_att","fb_wb","wm_support"],["inside_forward","w_invert"]],
["ball_feet","pass","Plays Ball With Feet","Играет ногами","Вратарь охотно участвует в розыгрыше.","The keeper takes part in the build-up willingly.","Созидающему вратарю при игре с розыгрышем от ворот.","A ball-playing goalkeeper in teams that build from the goalkeeper.","Вратарь должен иметь Самообладание и Пас, иначе это риск.","The keeper needs Composure and Passing, otherwise it is a risk.",["gk_sweep","gk"],["gk_trad"]],

["power","shoot","Shoots With Power","Бьет на силу","Выбирает мощный удар вместо точного.","Chooses a powerful shot over a placed one.","Форвардам с высокими Силой и Дальним ударом, особенно с ближней дистанции.","Strikers with high Strength and Long Shots, especially from close range.","Страдает точность, если Завершение атаки и Техника невысоки.","Accuracy suffers without good Finishing and Technique.",["st_poacher","st_adv","cm_pen"],[]],
["distance","shoot","Shoots From Distance","Бьет с любой дистанции","Чаще пробует удар из-за пределов штрафной.","Tries shots from outside the box more often.","Атакующему и центральному полузащитнику с хорошим дальним ударом против низкого блока.","An attacking or central midfielder with a good long shot against a low block.","Много неточных ударов, если Дальний удар ниже 13.","Many wasted shots if Long Shots is below 13.",["am_trq","cm_att","cm_pen","w_invert","cm_b2b"],["dm_anchor"]],
["places","shoot","Places Shots","Бьет на точность","Выбирает угол вместо силы.","Picks the corner rather than power.","Форварду с высоким Завершением атаки и Самообладанием.","A forward with high Finishing and Composure.","Мало смысла, если Завершение атаки невысоко.","Little point if his Finishing is low.",["st_poacher","st_complete","inside_forward"],[]],
["first_time","shoot","Tries First Time Shots","Старается бить с ходу","Пробует удар без обработки.","Shoots without a first touch to control the ball.","Голеадору и проникающему форварду, которые играют на опережение.","A poacher or deep-running forward who plays on reaction.","Если Техника и Реакция низкие, удары неточны.","With low Technique and Anticipation the shots are inaccurate.",["st_poacher","st_pen"],[]],
["lob","shoot","Likes To Lob Keeper","Любит перекидывать вратаря","Пробует перебросить вратаря «ложкой».","Tries to chip the goalkeeper.","Редко. Полезно, если форвард хладнокровно выходит один на один.","Rarely. Useful if the forward is calm in one-on-ones.","Если вратарь не выходит, шанс пропадает зря.","Wasted when the keeper stays on his line.",["st_poacher"],[]],
["overhead","shoot","Attempts Overhead Kicks","Пытается бить через себя","Иногда бьёт через себя в падении.","Occasionally tries overhead and bicycle kicks.","Почти никогда не нужна.","Almost never wanted.","Рискованно и редко окупается.","Risky and rarely pays off.",[],[]],
["refrains","shoot","Refrains From Taking Long Shots","Воздерживается от дальних ударов","Не пытается пробить из-за штрафной.","Does not shoot from outside the box.","Опорному и плеймейкеру, чьи удары с дистанции бесполезны.","Holding midfielders and playmakers whose long shots are poor.","Игрок с мощным ударом тоже перестанет бить.","A player with a good shot will stop shooting as well.",["dm_anchor","dm_regista","cm_playmaker","dc_adv"],["am_trq","cm_att"]],

["channels","move","Moves Into Channels","Смещается в свободные зоны","Движется в зоны между защитниками и по фланговым коридорам.","Moves into the lanes between defenders and down the channels.","Проникающему форварду и инсайд-форварду против глубокой линии.","A deep-running forward or inside forward against a deep line.","Нужен разыгрывающий, который может отдать пас на ход.","Needs a passer who can play the ball in behind.",["st_pen","st_adv","wf","cm_pen","inside_forward","st_press"],["st_target"]],
["into_area","move","Gets Into Opposition Area","Идет в штрафную соперника","Старается оказаться в штрафной соперника.","Tries to get into the opponent's box.","Атакующему полузащитнику и теневому нападающему, которым нужны голы.","Attacking midfielders and shadow strikers who should score.","Оставляет середину без игрока.","Leaves midfield short of a player.",["st_poacher","cm_att","am_shadow","inside_forward","cm_pen"],["dm_anchor"]],
["forward","move","Gets Forward Whenever Possible","Идет вперед при первой возможности","Идёт вперёд, как только команда в атаке.","Pushes forward whenever the team attacks.","Крайним атакующим защитникам и бокс-ту-бокс, когда команда играет с верхним прессингом.","Attacking wing-backs and box-to-box midfielders in a high-pressing team.","Пустое пространство сзади при потере мяча: нужен страхующий.","Open space behind on a turnover: you need cover.",["fb_wb","wb_comp","cm_b2b","cm_pen","dc_adv"],["dm_anchor","dc_def","fb_def"]],
["arrives_late","move","Arrives Late In Opposition Area","Не спешит входить в штрафную соперника","Подключается к атаке с задержкой и подбегает к концу эпизода.","Joins the attack late and arrives at the end of the move.","Центральному полузащитнику, который добивает после навеса.","A central midfielder who finishes off after a cross.","Требует Движения без мяча и Рывков.","Needs Off the Ball and Acceleration.",["cm_b2b","cm_att","cm_pen","am_shadow"],[]],
["comes_deep","move","Comes Deep To Get Ball","Отходит назад, чтобы получить мяч","Опускается к середине поля, чтобы взять мяч.","Drops deeper to get on the ball.","Ложной девятке и оттянутому форварду: открывает пространство для партнёров.","A false nine or deep-lying forward: it opens space for team-mates.","Нужен другой игрок, который побежит в освободившееся место.","Needs another player to run into the vacated space.",["st_f9","st_dlf","am_shadow","am_trq"],["st_poacher","st_target"]],
["hugs_line","move","Hugs Line","Играет по самой бровке","Держится у боковой линии и не уходит в центр.","Stays out wide on the touchline and does not drift in.","Классическому вингеру и фланговому защитнику, которым нужно растягивать оборону.","Traditional wingers and full-backs who must stretch the defence.","Мешает инсайд-форварду и инвертированным ролям.","Clashes with inside forwards and inverted roles.",["w_att","wm_support","wf","fb_wb","wb_comp"],["inside_forward","w_invert","fb_inv","fb_ins"]],

["long_throw","set","Possesses Long Flat Throw","Обладает дальним планирующим броском из-за боковой","Бросает мяч далеко и по низкой траектории.","Throws the ball a long way on a flat trajectory.","Крайнему защитнику, если в штрафной есть высокие нападающие.","A full-back when you have tall attackers in the box.","Даёт мало, если в штрафной некому играть головой.","Little use if nobody can win it in the air.",["fb_def","fb_wb"],[]],
["gk_throw","set","Uses Long Throw To Start Counter Attacks","Использует длинный заброс для начала контратаки","Вратарь быстро выбрасывает мяч далеко вперёд.","The keeper quickly throws the ball a long way upfield.","Вратарю в контратакующих стилях: быстрый вброс до блока соперника.","A keeper in counter-attacking styles: a fast throw before the opponent sets.","Нужны форварды, которые бегут на мяч.","Needs forwards who run onto the ball.",["gk","gk_sweep","gk_trad"],[]],
["lr_freekick","set","Tries Long Range Free Kicks","Выполняет штрафные с большого расстояния","Пробует бить штрафные с большой дистанции.","Shoots direct free kicks from long range.","Подходит хорошему исполнителю с высокими Штрафными и Дальним ударом.","Suits a good taker with high Free Kicks and Long Shots.","Иначе мяч улетает в трибуны.","Otherwise the ball ends up in the stands.",["am_trq","cm_att","w_invert"],[]],
["power_fk","set","Hits Free Kicks With Power","Бьет штрафные на силу","Бьёт штрафные мощно, а не с подкруткой.","Hits free kicks with power rather than curl.","Игроку с мощным ударом, когда штрафной у границы штрафной.","A player with a strong shot when the free kick is near the box.","Мощь без точности часто уходит выше ворот.","Power without accuracy often flies over.",["cm_pen","st_adv"],[]],

["runs_often","drib","Runs With Ball Often","Любит двигаться с мячом","Чаще несёт мяч вперёд, а не отдаёт.","Carries the ball forward more often instead of passing.","Вингеру, каррилеро и бокс-ту-бокс в контратаке или против пространства.","Wingers, carrileros and box-to-box midfielders on the counter or into space.","Нужны Скорость, Дриблинг и Координация, иначе много потерь.","Needs Pace, Dribbling and Balance, otherwise many turnovers.",["w_att","inside_forward","fb_wb","cm_carr","cm_b2b"],["dm_anchor","dc_def"]],
["runs_rarely","drib","Runs With Ball Rarely","Не любит двигаться с мячом","Предпочитает отдавать мяч, а не вести.","Prefers to pass rather than carry the ball.","Опорному, разыгрывающему и тому, кто должен быстро распределять.","A holding midfielder, a passer or anyone who must distribute quickly.","Не подходит вингеру или любому, кто должен создавать.","Not for wingers or anyone who must create.",["dm_anchor","dc_def","cm_support","dm_regista"],["w_att","inside_forward"]],
["run_left","drib","Runs With Ball Down Left","Смещается с мячом на левый фланг","Выбирает левый фланг для ведения мяча.","Chooses the left flank when carrying the ball.","Левому вингеру или защитнику, когда нужна ширина слева.","A left winger or full-back when you need width on the left.","Делает маршрут предсказуемым.","Makes the route predictable.",["w_att","fb_wb","wf"],[]],
["run_right","drib","Runs With Ball Down Right","Смещается с мячом на правый фланг","Выбирает правый фланг для ведения мяча.","Chooses the right flank when carrying the ball.","Правому вингеру или защитнику, когда нужна ширина справа.","A right winger or full-back when you need width on the right.","Делает маршрут предсказуемым.","Makes the route predictable.",["w_att","fb_wb","wf"],[]],
["run_centre","drib","Runs With Ball Through The Centre","Смещается с мячом в центр","Ведёт мяч через центр поля.","Carries the ball through the centre of the pitch.","Каррилеро, бокс-ту-бокс и теневому нападающему.","A carrilero, box-to-box midfielder or shadow striker.","Закрывает центр, если рядом нет подстраховки.","Leaves the centre open without cover.",["cm_carr","cm_b2b","am_shadow","st_adv"],[]],
["knocks_past","drib","Knocks Ball Past Opponent","Любит прокидывать мяч мимо соперника","Прокидывает мяч себе за спину защитника и обегает его.","Pushes the ball past the defender and sprints around him.","Быстрому вингеру или форварду против медленной линии защиты.","A quick winger or forward against a slow back line.","Нужны Скорость и Рывок, иначе защитник забирает мяч.","Needs Pace and Acceleration, otherwise the defender takes the ball.",["w_att","wf","st_pen","inside_forward"],[]],
["tricks","drib","Tries Tricks","Старается финтить","Использует финты и неожиданные движения.","Uses flicks and unexpected moves.","Креативному игроку с высокими Техникой и Импровизацией.","A creative player with high Technique and Flair.","Больше потерь, если игрок не на высоте.","More turnovers unless the player is truly skilful.",["am_trq","w_att","am_playmaker"],["dm_anchor"]],
["beats_repeat","drib","Likes To Beat Opponent Repeatedly","Любит обыгрывать соперника по несколько раз","Раз за разом пытается обыграть одного защитника.","Keeps trying to beat the same defender over and over.","Выдающемуся дриблёру против слабого защитника.","An outstanding dribbler against a weak defender.","Время уходит, остальные ждут, а защитник может помочь.","It costs time, others wait, and a second defender can step in.",["inside_forward","wf","w_att"],[]],
["to_left","drib","Moves Ball To Left Foot Before Dribble Attempt","Перед финтом перекладывает мяч под левую ногу","Перед дриблингом перекладывает мяч на левую ногу.","Moves the ball to his left foot before dribbling.","Левоногому игроку, у которого левая нога сильнее.","A left-footed player whose left is clearly the stronger foot.","Предсказуемо и теряет секунду.","Predictable and costs a split second.",["w_att","inside_forward"],[]],
["to_right","drib","Moves Ball To Right Foot Before Dribble Attempt","Перед финтом перекладывает мяч под правую ногу","Перед дриблингом перекладывает мяч на правую ногу.","Moves the ball to his right foot before dribbling.","Правоногому игроку, у которого правая нога сильнее.","A right-footed player whose right is clearly the stronger foot.","Предсказуемо и теряет секунду.","Predictable and costs a split second.",["w_att","inside_forward"],[]],
["cut_both","drib","Cuts Inside From Both Wings","Смещается в центр с обоих флангов","Смещается с фланга в центр на любую сторону.","Cuts inside from either wing.","Инсайд-форварду и инвертированному вингеру, которые бьют сильной ногой с края штрафной.","Inside forwards and inverted wingers who shoot from the edge of the box.","Освобождает фланг, и без атакующего защитника он остаётся пустым.","It empties the flank, so you need an overlapping full-back.",["inside_forward","w_invert","fb_inv","fb_ins"],["wf","w_att"]],
["cut_left","drib","Cuts Inside From Left Wing","Смещается в центр с левого фланга","Смещается в центр только с левого фланга.","Cuts inside only from the left flank.","Правоногому игроку, который играет слева.","A right-footed player on the left wing.","Не делай его вингером на правом краю.","Do not use him as a winger on the right.",["inside_forward","w_invert"],["wf"]],
["cut_right","drib","Cuts Inside From Right Wing","Смещаться в центр с правого фланга","Смещается в центр только с правого фланга.","Cuts inside only from the right flank.","Левоногому игроку, который играет справа.","A left-footed player on the right wing.","Не делай его вингером на левом краю.","Do not use him as a winger on the left.",["inside_forward","w_invert"],["wf"]],
["round_keeper","drib","Likes To Round Keeper","Любит обводить вратаря","Обегает вратаря вместо удара.","Dribbles around the goalkeeper instead of shooting.","Быстрому форварду с высоким Дриблингом и Самообладанием.","A quick forward with high Dribbling and Composure.","Если вратарь опережает, шанс пропадает.","If the keeper gets there first, the chance is lost.",["st_poacher","st_pen"],[]],

["looks_pass","gen","Looks For Pass Rather Than Attempting To Score","Стремится отдать пас, а не попытаться забить","Предпочитает отдать партнёру, а не бить сам.","Prefers to pass to a team-mate rather than shoot.","Ложной девятке и оттянутому форварду, которые создают для других.","A false nine or deep-lying forward who creates for others.","Голеадору она вредит: он должен бить.","A poacher must shoot, so this hurts him.",["st_dlf","st_f9","am_playmaker","st_complete"],["st_poacher"]],
["offside","gen","Likes To Try To Break Offside Trap","Любит играть на грани офсайда","Идёт на грани офсайда, чтобы убежать за линию.","Plays on the offside line to break behind it.","Быстрому форварду против высокой линии защиты.","A quick forward against a high defensive line.","Много офсайдов, если пасующих нет.","Many offsides unless the passer is good.",["st_poacher","st_pen","st_adv"],["st_dlf","st_f9"]],
["argues","gen","Argues With Officials","Спорит с судьями","Часто возмущается решениями судьи.","Often complains about the referee's decisions.","Почти всегда лучше убрать черту.","Almost always better to remove it.","Карточки за возражения.","Cards for dissent.",[],[]],
["winds_up","gen","Winds Up Opponents","Провоцирует соперников","Провоцирует соперников и может вывести их из равновесия.","Provokes opponents and can throw them off.","Полезно, если у него хорошая дисциплина.","Useful only if his discipline is good.","Сам получает карточки.","He gets booked himself.",[],[]],
["crowd","gen","Gets Crowd Going","Заводит болельщиков","Поднимает болельщиков своими действиями.","Gets the crowd going with his actions.","Приятный бонус на домашних матчах.","A pleasant bonus at home games.","Влияет мало.","Little effect on its own.",[],[]],
["ball_to_feet","gen","Likes Ball Played Into Feet","Любит принимать мяч низом","Хочет получать мяч в ноги, а не на ход.","Wants the ball played into his feet, not into space.","Таргетмену и оттянутому форварду в игре на владение.","A target man or deep-lying forward in possession football.","Не подходит быстрому форварду, который бегает за спину.","Not for a quick forward who runs in behind.",["st_target","st_dlf","st_f9","dm_regista"],["st_pen","st_adv"]],
["back_to_goal","gen","Plays With Back To Goal","Принимает мяч спиной к воротам","Принимает мяч спиной к воротам и держит его.","Receives the ball with his back to goal and holds it.","Таргетмену и универсальному форварду: держат мяч до подхода партнёров.","A target man or complete forward who holds up the ball until team-mates arrive.","Нужна сила и баланс, иначе его просто отберут.","Needs Strength and Balance, otherwise he loses it.",["st_target","st_dlf","st_complete"],["st_f9"]]
];
var DUTY={gk:"d",gk_trad:"d",gk_sweep:"s",dc_def:"d",dc_stopper:"d",dc_bpd:"s",dc_wide:"s",dc_adv:"a",dc_lib:"s",fb_def:"d",fb_ins:"s",fb_wb:"a",fb_inv:"s",fb_pm:"s",wb_comp:"a",dm_anchor:"d",dm_regista:"s",dm_roam:"s",dm_half:"d",dm_ball_winner:"d",cm_b2b:"s",cm_support:"s",cm_carr:"s",cm_playmaker:"s",cm_att:"a",cm_pen:"a",am_playmaker:"s",am_trq:"a",am_shadow:"a",wm_support:"s",w_att:"a",w_invert:"s",pm_free:"s",inside_forward:"a",wf:"a",st_adv:"a",st_pen:"a",st_dlf:"s",st_target:"s",st_poacher:"a",st_f9:"s",st_complete:"a",st_press:"a"};
var DUTY_N={a:"Атака",s:"Поддержка",d:"Оборона"};
var LU_G=[["gk","Вратарь",["GK"]],["def","Оборона",["DC","FB","WB"]],["mid","Полузащита",["DM","CM","WM"]],["att","Атака",["W","AM","ST"]]];
/* ---------- подсказка при наведении на позицию ---------- */
var tipBtn=null;
function tipRow(role,k){
  var r=mk("div","sp-r");var n=mk("span","sp-n",A[k]);if(isMust(role,k))n.appendChild(mustTag());
  r.appendChild(n);r.appendChild(mk("b","sp-v",thrFor(role,k)+"+"));return r;
}
function showTip(b){
  var tip=$("slotTip"),pitch=$("pitch"),i=parseInt(b.getAttribute("data-i"),10),s=slots()[i];if(!tip||!s)return;
  tipBtn=b;tip.textContent="";
  var out=st.phase==="out",o=out?oopOf(s):null,role=s.role;
  tip.appendChild(mk("div","sp-h",o?oopName(o):R[role].n));
  tip.appendChild(mk("div","sp-s",out&&o?T("С мячом: ")+R[role].n:POS[s.type][1]));
  tip.appendChild(mk("div","label sp-k",T("Что искать")));
  keysOrd(role).slice(0,4).forEach(function(k){tip.appendChild(tipRow(role,k))});
  var sec=keyAttrs(role).filter(function(x){return x.w<3}).slice(0,3);
  if(sec.length)tip.appendChild(mk("div","sp-s sp-sec",T("Второстепенные: ")+sec.map(function(x){return A[x.a]+" "+thrFor(role,x.a)+"+"}).join(", ")));
  tip.appendChild(mk("div","sp-f",levelLabel()));
  tip.hidden=false;
  var W=pitch.clientWidth,H=pitch.clientHeight,tw=tip.offsetWidth,th=tip.offsetHeight;
  var x=parseFloat(b.style.left)/100*W,y=parseFloat(b.style.top)/100*H;
  var top=y-62-th;if(top<8)top=y+58;
  top=Math.max(8,Math.min(H-th-8,top));
  tip.style.left=Math.max(8,Math.min(W-tw-8,x-tw/2))+"px";tip.style.top=top+"px";
}
var ptrType="mouse";
function hideTip(){var tip=$("slotTip");tipBtn=null;if(tip)tip.hidden=true}
function hideTipM(){if(ptrType!=="touch")hideTip()}
function refreshTip(){var tip=$("slotTip");if(tipBtn&&tip&&!tip.hidden)showTip(tipBtn)}
document.addEventListener("pointerdown",function(e){ptrType=e.pointerType||"mouse";if(!e.target.closest||!e.target.closest(".slot"))hideTip()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")hideTip()});

/* ---------- проверка игрока: позиция, ключевые, второстепенные, вердикт ---------- */
function fitInit(){
  if(!st.fv||typeof st.fv!=="object")st.fv={};
  if(!POS[st.fp]){var sl0=slots();st.fp=(sl0[st.sel]||sl0[0]).type}
  if(!st.fr||ALT[st.fp].indexOf(st.fr)<0){
    var m=slots().filter(function(s){return s.type===st.fp})[0];
    st.fr=m?m.role:ALT[st.fp][0];
  }
}
function fitVal(a){var v=st.fv[a];if(v===undefined||v===""||v===null)return undefined;v=parseInt(v,10);return isNaN(v)?undefined:Math.max(1,Math.min(20,v))}
function fitRow(a,thr,grid,must){
  var l=document.createElement("label");l.className="fi";l.setAttribute("data-a",a);l.htmlFor="at-"+a;
  var n=document.createElement("span");n.className="fi-n";n.appendChild(document.createTextNode(A[a]));
  if(must)n.appendChild(mustTag());
  if(thr){var e=document.createElement("em");e.textContent="≥ "+thr;n.appendChild(e)}
  var i=document.createElement("input");i.type="number";i.min=1;i.max=20;i.id="at-"+a;i.placeholder="1-20";i.inputMode="numeric";
  var v=fitVal(a);if(v!==undefined)i.value=v;
  i.addEventListener("input",function(){var x=parseInt(i.value,10);if(isNaN(x))delete st.fv[a];else st.fv[a]=Math.max(1,Math.min(20,x));save();renderFit()});
  l.appendChild(n);l.appendChild(i);grid.appendChild(l);
}
function buildFit(){
  fitInit();
  var pbox=$("fitPos");pbox.textContent="";
  Object.keys(POS).forEach(function(t){
    var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=POS[t][1];b.title=POS[t][0];
    b.setAttribute("aria-pressed",String(t===st.fp));
    b.addEventListener("click",function(){if(st.fp===t)return;st.fp=t;st.fr="";save();buildFit();renderFit()});
    pbox.appendChild(b);
  });
  var sel=$("fitRole");sel.textContent="";
  ALT[st.fp].forEach(function(id){var o=document.createElement("option");o.value=id;o.textContent=R[id].n;if(id===st.fr)o.selected=true;sel.appendChild(o)});
  sel.onchange=function(){st.fr=sel.value;save();buildFit();renderFit()};
  var ks=keyAttrs(st.fr),keys=keysOrd(st.fr).map(function(a){return{a:a,w:3}}),secs=ks.filter(function(x){return x.w<3});
  var kb=$("fitKey");kb.textContent="";keys.forEach(function(x){fitRow(x.a,thrFor(st.fr,x.a),kb,isMust(st.fr,x.a))});
  var sb=$("fitSec");sb.textContent="";
  secs.forEach(function(x){fitRow(x.a,thrFor(st.fr,x.a),sb)});
  var seen={};keys.concat(secs).forEach(function(x){seen[x.a]=1});
  var extra=[];ALT[st.fp].forEach(function(id){Object.keys(R[id].k).forEach(function(a){if(!seen[a]&&extra.indexOf(a)<0)extra.push(a)})});
  if(extra.length){var h=document.createElement("div");h.className="fi-sep";h.textContent=T("Для сравнения других ролей этой позиции");sb.appendChild(h);extra.forEach(function(a){fitRow(a,0,sb)})}
  $("fitSecCount").textContent=String(secs.length+extra.length);
}
function fitPct(id){
  var k=R[id].k,num=0,den=0;
  Object.keys(k).forEach(function(a){var val=fitVal(a);if(val===undefined)val=10;num+=k[a]*val;den+=k[a]*20});
  return Math.round(num/den*100);
}
function fitCheck(id){
  var keys=keysOrd(id).map(function(a){return{a:a}}),r={miss:[],unk:[],ok:0,total:keys.length,maxGap:0,missMust:[]};
  keys.forEach(function(x){var thr=thrFor(id,x.a),v=fitVal(x.a);if(v===undefined)r.unk.push(x.a);else if(v<thr){r.miss.push(x.a);if(isMust(id,x.a))r.missMust.push(x.a);r.maxGap=Math.max(r.maxGap,thr-v)}else r.ok++});
  var st2;
  if(r.ok+r.miss.length===0)st2="mute";
  else if(!r.miss.length)st2=r.unk.length?"part":"good";
  else if(r.miss.length<=1&&r.maxGap<=1&&!(r.missMust.length&&r.maxGap>1))st2="near";
  else st2="bad";
  r.state=st2;return r;
}
var FV_TXT={good:"Подходит",part:"Пока подходит",near:"Почти подходит",bad:"Не подходит",mute:"Мало данных"};
function renderFit(){
  var out=$("fitOut");out.textContent="";
  var name=$("pname").value.trim(),role=R[st.fr],P0=peakVal();
  /* подсветка полей */
  Array.prototype.forEach.call(document.querySelectorAll("#fit .fi"),function(l){
    var a=l.getAttribute("data-a"),v=fitVal(a),em=l.querySelector("em");l.classList.remove("ok","bad","near");
    if(v===undefined||!em)return;var t=parseInt(em.textContent.replace(/\D/g,""),10);
    l.classList.add(v>=t?"ok":(v>=t-1?"near":"bad"));
  });
  var c=fitCheck(st.fr),card=document.createElement("div");card.className="fv-card "+c.state;
  var top=document.createElement("div");top.className="fv-top";
  var bd=document.createElement("span");bd.className="fv-badge";bd.textContent=FV_TXT[c.state];top.appendChild(bd);
  var ti=document.createElement("div");ti.className="fv-title";ti.textContent=(name||T("Игрок"))+" · «"+role.n+"»";top.appendChild(ti);card.appendChild(top);
  var lv=document.createElement("p");lv.className="fv-line";
  var msg;
  if(c.state==="mute")msg=T("Введите ключевые атрибуты на шаге 2, и здесь появится вердикт.");
  else if(c.state==="good")msg=T("Все ключевые атрибуты не ниже порогов для уровня «")+levelLabel()+T("» (главные от ")+P0+").";
  else if(c.state==="part")msg=T("Введённые ключевые атрибуты проходят пороги уровня «")+levelLabel()+T("». Осталось ввести: ")+c.unk.map(function(a){return A[a]}).join(", ")+".";
  else if(c.state==="near")msg=T("Не дотягивает на 1 пункт: ")+c.miss.map(function(a){return A[a]+" ("+fitVal(a)+T(" из ")+thrFor(st.fr,a)+")"}).join(", ")+T(". Для уровня «")+levelLabel()+T("» допустимо, если нет лучшего варианта.");
  else msg=T("Ниже порогов уровня «")+levelLabel()+"»: "+c.miss.map(function(a){return A[a]+" ("+fitVal(a)+T(" из ")+thrFor(st.fr,a)+")"}).join(", ")+T(". Такой игрок будет слабым звеном на этой роли.");
  if(c.missMust.length&&c.state!=="mute")msg+=T(" MUST HAVE ниже порога: ")+c.missMust.map(function(a){return A[a]}).join(", ")+".";
  lv.textContent=msg;card.appendChild(lv);
  /* второстепенные */
  var sec=keyAttrs(st.fr).filter(function(x){return x.w<3}),weak=sec.filter(function(x){var v=fitVal(x.a);return v!==undefined&&v<thrFor(st.fr,x.a)});
  if(c.state!=="mute"&&weak.length){var w=document.createElement("p");w.className="fv-line sub";w.textContent=T("Второстепенные ниже порога: ")+weak.map(function(x){return A[x.a]+" ("+fitVal(x.a)+T(" из ")+thrFor(st.fr,x.a)+")"}).join(", ")+T(". Их можно подтянуть тренировками.");card.appendChild(w)}
  out.appendChild(card);
  /* схема */
  var inForm=slots().filter(function(s){return s.type===st.fp}),cur=document.createElement("div");cur.className="fv-card plain";
  var h2=document.createElement("div");h2.className="fv-h";h2.textContent=T("В вашей схеме ")+F[st.form].n;cur.appendChild(h2);
  var p2=document.createElement("p");p2.className="fv-line";
  if(!inForm.length){
    var alt=Object.keys(F).filter(function(f){return F[f].s.some(function(x){return x[0]===st.fp})}).map(function(f){return F[f].n});
    p2.textContent=T("Позиции «")+POS[st.fp][1]+T("» в этой схеме нет.")+(alt.length?T(" Она есть в схемах: ")+alt.join(", ")+".":"");
  }else{
    var roles=[];inForm.forEach(function(s){if(roles.indexOf(s.role)<0)roles.push(s.role)});
    var has=roles.indexOf(st.fr)>=0;
    p2.textContent=T("На позиции «")+POS[st.fp][1]+T("» играют: ")+roles.map(function(id){return R[id].n+" ("+fitPct(id)+"%)"}).join(", ")+". "+(has?T("Выбранная роль есть в схеме."):T("Выбранной роли в схеме нет, её можно поставить в панели роли на поле."));
  }
  cur.appendChild(p2);out.appendChild(cur);
  /* лучшая роль */
  var res=ALT[st.fp].map(function(id){return{id:id,p:fitPct(id),c:fitCheck(id)}}).sort(function(a,b){return b.p-a.p});
  var best=res[0],bc=document.createElement("div");bc.className="fv-card plain";
  var h3=document.createElement("div");h3.className="fv-h";h3.textContent=name?T("Лучшая роль для ")+name:T("Лучшая роль");bc.appendChild(h3);
  var p3=document.createElement("p");p3.className="fv-line";
  var bt="«"+R[best.id].n+"» ("+best.p+"%). ";
  if(best.id===st.fr)bt+=T("Это и есть выбранная роль.");
  else bt+=best.c.state==="good"||best.c.state==="part"?T("Проходит порог уровня, стоит рассмотреть вместо выбранной."):T("Совпадение выше, чем у выбранной роли, но порог уровня проходит не по всем ключевым.");
  p3.textContent=bt;bc.appendChild(p3);
  var ul=document.createElement("ul");ul.className="rank";
  var used={};slots().forEach(function(s){used[s.role]=true});
  res.slice(0,5).forEach(function(x){
    var li=document.createElement("li");var nm=document.createElement("span");nm.textContent=R[x.id].n;
    if(x.id===st.fr){var t0=document.createElement("span");t0.className="in-lineup";t0.textContent=T("выбрана");nm.appendChild(t0)}
    else if(used[x.id]){var t=document.createElement("span");t.className="in-lineup";t.textContent=T("в схеме");nm.appendChild(t)}
    var bar=document.createElement("div");bar.className="bar";var b=document.createElement("b");b.style.width=x.p+"%";bar.appendChild(b);
    var pc=document.createElement("span");pc.className="pct";pc.textContent=x.p+"%";
    li.appendChild(nm);li.appendChild(bar);li.appendChild(pc);ul.appendChild(li);
  });
  bc.appendChild(ul);
  var nt=document.createElement("p");nt.className="note";nt.style.margin="8px 0 0";nt.textContent=T("Процент считается по введённым атрибутам, пустые считаются равными 10.");bc.appendChild(nt);
  out.appendChild(bc);
}
var SAMPLE={pace:16,acc:17,agi:14,bal:11,jump:8,stam:14,str:9,tech:14,drib:16,fin:11,first:13,head:7,mark:6,pass:12,tackle:7,cross:14,long:9,agg:9,ant:11,bra:10,comp:11,conc:10,dec:12,det:13,flair:13,off:15,pos:8,team:12,vis:11,work:14};

/* ---------- глубина состава ---------- */
var GRP=[["gk","Вратари"],["dc","Центральные защитники"],["fb","Фланговые защитники"],["cm","Центральные полузащитники"],["wide","Фланговые полузащитники и вингеры"],["am","Атакующий полузащитник (центр)"],["st","Нападающие"]];
var T2G={GK:"gk",DC:"dc",FB:"fb",WB:"fb",DM:"cm",CM:"cm",WM:"wide",W:"wide",AM:"am",ST:"st"};
var GNOTE={gk:"Третьего вратаря берите из академии.",dc:"Один запасной может играть и в опорной зоне.",fb:"Запасной, который умеет играть на обеих сторонах, позволяет обойтись тремя.",cm:"Универсал для опорной зоны и центра закрывает обе позиции.",wide:"Запасной, умеющий играть слева и справа, заменяет двоих.",am:"Заменой может быть центральный или фланговый игрок, отдельный запасной не обязателен.",st:"Запасным может быть оттянутый форвард или теневой нападающий."};
function groupCounts(f){var c={};GRP.forEach(function(g){c[g[0]]=0});F[f].s.forEach(function(x){c[T2G[x[0]]]++});return c}
function needFor(key,n,heavy){
  if(!n)return{min:0,rec:0};
  var min,rec;
  if(key==="gk"){min=2;rec=2}
  else if(key==="am"){min=1;rec=2}
  else if(key==="fb"){min=n+1;rec=n*2}
  else {min=n+1;rec=n+2}
  if(heavy&&(key==="dc"||key==="cm"||key==="wide"||key==="st"))rec+=1;
  return{min:min,rec:rec};
}
function depthRows(f){
  var c=groupCounts(f),heavy=st.load==="heavy";
  return GRP.map(function(g){var n=c[g[0]],d=needFor(g[0],n,heavy);return{k:g[0],name:g[1],n:n,min:d.min,rec:d.rec}}).filter(function(r){return r.n>0});
}
function statusOf(have,min,rec){
  if(have===""||have===undefined||isNaN(have))return["st-mute",T("Впишите")];
  if(have<min)return["st-bad",TF(T("Нужно ещё {0}"),min-have)];
  if(have<rec)return["st-warn",TF(T("Хватит, можно +{0}"),rec-have)];
  if(have===rec)return["st-ok",T("Достаточно")];
  return["st-warn",TF(T("Лишних: {0}"),have-rec)];
}
function haveVal(k){var v=st.have&&st.have[k];return(v===undefined||v===""||v===null)?"":parseInt(v,10)}
function updateDepthStatus(){
  var rows=depthRows(st.form),tm=0,tr=0,th=0,all=true,below=0,above=0;
  rows.forEach(function(r){
    var h=haveVal(r.k),sp=$("ds-"+r.k);if(!sp)return;
    var s=statusOf(h,r.min,r.rec);sp.className=s[0];sp.textContent=s[1];
    var bb=$("db-"+r.k);if(bb){bb.style.width=h===""?"0%":Math.min(100,Math.round(h/r.rec*100))+"%";bb.style.background=s[0]==="st-bad"?"var(--bad)":(s[0]==="st-ok"?"var(--good)":"var(--warn)")}
    tm+=r.min;tr+=r.rec;if(h==="")all=false;else{th+=h;if(h<r.min)below++;if(h>r.rec)above++}
  });
  var tf=$("ds-total");
  if(tf){
    if(!all){tf.className="st-mute";tf.textContent=T("Заполните все")}
    else if(below){tf.className="st-bad";tf.textContent=TF(T("Ниже минимума: {0} {1}"),below,below===1?T("группа"):T("группы"))}
    else if(above){tf.className="st-warn";tf.textContent=T("Есть лишние игроки")}
    else if(th>=tr){tf.className="st-ok";tf.textContent=T("Состав укомплектован")}
    else{tf.className="st-warn";tf.textContent=TF(T("Хватит, можно +{0}"),tr-th)}
  }
  var ht=0;rows.forEach(function(r){var h=haveVal(r.k);if(h!=="")ht+=h});
  var hs=$("have-total");if(hs)hs.textContent=all?String(ht):"—";
}
function renderDepth(){
  var heavy=st.load==="heavy",body=$("depthBody");body.textContent="";
  var rows=depthRows(st.form),tm=0,tr=0,tn=0;
  rows.forEach(function(r){
    tm+=r.min;tr+=r.rec;tn+=r.n;
    var tx=document.createElement("tr");
    var c1=document.createElement("td");c1.textContent=r.name;c1.style.fontWeight="600";
    var sub=document.createElement("div");sub.className="note";sub.style.fontWeight="400";sub.textContent=T("в основе: ")+r.n;c1.appendChild(sub);
    var c2=document.createElement("td");c2.className="c";c2.style.fontWeight="600";c2.textContent=r.min===r.rec?String(r.min):r.min+"–"+r.rec;
    var c3=document.createElement("td");c3.className="c";
    var inp=document.createElement("input");inp.type="number";inp.min=0;inp.max=15;inp.id="have-"+r.k;inp.inputMode="numeric";
    inp.setAttribute("aria-label",T("Сколько у вас: ")+r.name);
    var hv=haveVal(r.k);inp.value=hv===""?"":hv;
    inp.addEventListener("input",function(){
      if(!st.have)st.have={};
      var x=parseInt(inp.value,10);st.have[r.k]=isNaN(x)?"":Math.max(0,Math.min(15,x));save();updateDepthStatus();
    });
    c3.appendChild(inp);
    var c4=document.createElement("td");var sp=document.createElement("span");sp.id="ds-"+r.k;c4.appendChild(sp);
    var bar=document.createElement("div");bar.className="bar thin";var bb=document.createElement("b");bb.id="db-"+r.k;bar.appendChild(bb);c4.appendChild(bar);
    [c1,c2,c3,c4].forEach(function(c){tx.appendChild(c)});body.appendChild(tx);
  });
  var foot=$("depthFoot");foot.textContent="";
  var ft=document.createElement("tr");
  var f1=document.createElement("td");f1.textContent=T("Всего");
  var f2=document.createElement("td");f2.className="c";f2.textContent=tm+"–"+tr;
  var f3=document.createElement("td");f3.className="c";f3.id="have-total";f3.textContent="—";
  var f4=document.createElement("td");var sp2=document.createElement("span");sp2.id="ds-total";f4.appendChild(sp2);
  [f1,f2,f3,f4].forEach(function(c){ft.appendChild(c)});foot.appendChild(ft);
  $("depthTotal").textContent=TF(T("Для схемы {0}: {1}–{2} взрослых игроков и 3–4 молодых из академии. Нагрузка {3}."),F[st.form].n,tm,tr,heavy?T("55–60 матчей"):T("48–51 матч"));
  var ul=$("depthNotes");ul.textContent="";
  rows.forEach(function(r){var li=document.createElement("li");li.textContent=r.name+": "+GNOTE[r.k];ul.appendChild(li)});
  updateDepthStatus();
  renderCompare();
}
function renderCompare(){
  var head=$("cmpHead");head.textContent="";var tr=document.createElement("tr");
  [T("Схема")].concat(GRP.map(function(g){return g[1].replace(T("Центральные "),"").replace(T("Фланговые полузащитники и вингеры"),T("Фланг. полузащитники")).replace(T("Атакующий полузащитник (центр)"),T("Центр. АП"))})).concat([T("Всего")]).forEach(function(t,i){var th=document.createElement("th");th.textContent=t;if(i>0)th.className="c";tr.appendChild(th)});
  head.appendChild(tr);
  var body=$("cmpBody");body.textContent="";
  ["442","442d","433","4231","4141","532","21223","343sl","51121","3421"].forEach(function(f){
    var c=groupCounts(f),heavy=st.load==="heavy",row=document.createElement("tr"),tot=0;
    if(f===st.form)row.className="cur";
    var n=document.createElement("td");n.textContent=F[f].n;row.appendChild(n);
    GRP.forEach(function(g){var d=needFor(g[0],c[g[0]],heavy).rec;tot+=d;var td=document.createElement("td");td.className="c";td.textContent=d?String(d):"—";row.appendChild(td)});
    var tt=document.createElement("td");tt.className="c";tt.textContent=String(tot);row.appendChild(tt);
    body.appendChild(row);
  });
}

/* ---------- боковые декорации ---------- */
var DECO={possession:{cx:1,cy:1,c:150,spd:6},gegen:{cx:.8,cy:.62,c:130,spd:1.4},tiki:{cx:.82,cy:.82,c:150,spd:3.2},vtiki:{cx:.7,cy:.9,c:150,spd:2.8},wings:{cx:1.1,cy:1,c:150,spd:3.4},route:{cx:.88,cy:.95,c:150,spd:2.4},fcounter:{cx:.88,cy:.85,c:190,spd:2},dcounter:{cx:.84,cy:.8,c:200,spd:1.8},cat:{cx:.78,cy:.38,c:285,spd:4}};
var RAD_L=["Владение","Прессинг","Темп","Ширина","Оборона","Креатив","Нагрузка"];
var RAD_V={possession:[.95,.35,.35,.5,.5,.7,.45],gegen:[.45,1,.85,.5,.4,.45,.95],tiki:[1,.65,.55,.3,.45,.95,.6],vtiki:[.85,.5,.8,.25,.45,.85,.6],wings:[.5,.4,.6,1,.5,.5,.55],route:[.2,.45,.85,.55,.6,.2,.5],fcounter:[.3,.4,.95,.5,.75,.6,.6],dcounter:[.25,.35,.9,.5,.8,.35,.5],cat:[.15,.2,.4,.3,1,.2,.35]};
var decoTrail=[],decoMot=0,radK=1,decoBase=[],scP=0,scS=0,scRaf=0,scTimer=0,NSV="http://www.w3.org/2000/svg",radCur=[0,0,0,0,0,0,0],radRaf=0,decoBuilt=false;
function svgEl(n,a){var e=document.createElementNS(NSV,n);for(var k in a)e.setAttribute(k,a[k]);return e}
function radPt(i,v){var a=-Math.PI/2+i*2*Math.PI/7,r=78*v*radK;return[120+Math.cos(a)*r,128+Math.sin(a)*r]}
function radDraw(vals){
  $("radarPoly").setAttribute("points",vals.map(function(v,i){var q=radPt(i,v);return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" "));
  var ds=$("radarDots").children;vals.forEach(function(v,i){var q=radPt(i,v);ds[i].setAttribute("cx",q[0]);ds[i].setAttribute("cy",q[1])});
}
function buildDeco(){
  var g=$("decoDots");
  for(var i=0;i<11;i++){
    var d=svgEl("g",{"class":"d"});
    d.appendChild(svgEl("line",{"class":"push",x1:0,y1:-9,x2:0,y2:-28}));
    var c=svgEl("circle",{"class":"bob",r:6.4});
    c.style.setProperty("--bx",(((i*37)%7)-3)*0.8+"px");c.style.setProperty("--by",(((i*53)%7)-3)*0.8+"px");
    c.style.animationDelay=(-i*0.37)+"s";
    d.appendChild(c);
    
    g.appendChild(d);
  }
  var gr=$("radarGrid"),rg=$("radarRings");
  [.25,.5,.75,1].forEach(function(k){rg.appendChild(svgEl("polygon",{"class":"rg",points:RAD_L.map(function(_,i){var q=radPt(i,k);return q[0]+","+q[1]}).join(" ")}))});
  RAD_L.forEach(function(t,i){
    var q=radPt(i,1),l=radPt(i,1.2);
    gr.appendChild(svgEl("line",{"class":"rg",x1:120,y1:128,x2:q[0],y2:q[1]}));
    var tx=svgEl("text",{"class":"rl",x:l[0],y:l[1]+3});tx.textContent=t;gr.appendChild(tx);
    var dt=svgEl("circle",{"class":"rd",r:2.6});dt.style.animationDelay=(-i*0.35)+"s";$("radarDots").appendChild(dt);
  });
  radDraw(radCur);decoBuilt=true;
}
function decoPhase(){
  var ds=$("decoDots").children,k=scS;
  decoBase.forEach(function(b,i){
    var X=100+(b[0]-100)*(1+.08*k),Y=b[1]*(1-.07*k)-16*k;
    X=Math.max(8,Math.min(192,X));Y=Math.max(10,Math.min(292,Y));
    ds[i].style.transform="translate("+X.toFixed(1)+"px,"+Y.toFixed(1)+"px)";
  });
}
function decoApply(){
  var L=document.querySelector(".deco-l");if(!L||!decoBuilt)return;
  var amp=Math.min(30,window.innerHeight*.025);
  L.style.setProperty("--py",((.5-scS)*2*amp).toFixed(2)+"px");
  $("radarRings").setAttribute("transform","rotate("+(scS*20).toFixed(2)+" 120 128)");
  decoPhase();
}
function decoLoop(){
  decoMot=0;
  if(!decoBuilt)return;
  var d=scP-scS;
  if(Math.abs(d)<.0004)scS=scP;else scS+=d*.14;
  $("decoPitch").style.setProperty("--td","0s");
  decoApply();
  if(scS!==scP)decoMot=requestAnimationFrame(decoLoop);
}
function scrollMotion(){
  scRaf=0;
  var L=document.querySelector(".deco-l");
  if(!L||window.innerWidth<1480||!decoBuilt)return;
  chainUpdate();
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var y=window.scrollY||document.documentElement.scrollTop||0,max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  scP=Math.max(0,Math.min(1,y/max));
  if(!decoMot)decoMot=requestAnimationFrame(decoLoop);
}
var chN=[],chHit=0,chRaf=0;
var CH_SEC=[[".setup","Клуб и стиль"],["#schemeBar","Схема"],["#pitch","Поле и роли"],["#insBox","Инструкции"],["#depth","Состав"],["#fit","Игрок"]];
function chainBuild(){
  var box=$("chain");if(!box)return;
  Array.prototype.forEach.call(box.querySelectorAll("button"),function(b){box.removeChild(b)});
  chN=[];
  var list=CH_SEC.map(function(c){return[document.querySelector(c[0]),c[1]]}).filter(function(c){return c[0]&&!c[0].hidden});
  list.forEach(function(c,i){
    var n=list.length,yf=n>1?.06+i*(.88/(n-1)):.5,xf=i%2?.7:.3;
    var b=document.createElement("button");b.type="button";b.style.left=(xf*100)+"%";b.style.top=(yf*100)+"%";
    var lab=T(c[1]);b.setAttribute("aria-label",lab);b.title=lab;
    var num=document.createElement("i");num.className="ch-n";num.textContent=String(i+1);b.appendChild(num);
    var sp=document.createElement("span");sp.textContent=lab;b.appendChild(sp);
    b.addEventListener("click",function(){
      var rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      c[0].scrollIntoView({behavior:rm?"auto":"smooth",block:"start"});
    });
    box.insertBefore(b,$("chBallSvg"));
    chN.push({el:c[0],btn:b,xf:xf,yf:yf});
  });
  chHit=0;chainUpdate();
}
function chainUpdate(){
  var box=$("chain");if(!box||!chN.length)return;
  var W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;
  var vh=window.innerHeight,y=window.scrollY||document.documentElement.scrollTop||0;
  var max=Math.max(1,document.documentElement.scrollHeight-vh),n=chN.length;
  var S=chN.map(function(c){return Math.max(0,Math.min(max,c.el.getBoundingClientRect().top+y-vh*.4))});
  S[n-1]=Math.min(S[n-1],max);
  for(var i=n-2;i>=0;i--)S[i]=Math.min(S[i],S[i+1]-40);
  for(i=1;i<n;i++)S[i]=Math.max(S[i],S[i-1]+1);
  var u=0;
  if(y>=S[n-1])u=n-1;
  else if(y>S[0]){for(i=0;i<n-1;i++){if(y<S[i+1]){u=i+(y-S[i])/(S[i+1]-S[i]);break}}}
  var P=chN.map(function(c){return[c.xf*W,c.yf*H]});
  var k=Math.min(n-2,Math.floor(u)),f=n>1?Math.max(0,Math.min(1,u-k)):0;
  var bx=n>1?P[k][0]+(P[k+1][0]-P[k][0])*f:P[0][0],by=n>1?P[k][1]+(P[k+1][1]-P[k][1])*f:P[0][1];
  if(u>=n-1){bx=P[n-1][0];by=P[n-1][1]}
  $("chBase").setAttribute("d",P.map(function(q,j){return(j?"L":"M")+q[0].toFixed(1)+" "+q[1].toFixed(1)}).join(" "));
  var act="M"+P[0][0].toFixed(1)+" "+P[0][1].toFixed(1);
  for(i=1;i<=Math.floor(u)&&i<n;i++)act+=" L"+P[i][0].toFixed(1)+" "+P[i][1].toFixed(1);
  act+=" L"+bx.toFixed(1)+" "+by.toFixed(1);
  $("chAct").setAttribute("d",act);
  $("chBall").setAttribute("transform","translate("+bx.toFixed(1)+" "+by.toFixed(1)+") scale(1.45)");
  $("chBallRot").setAttribute("transform","rotate("+(u*540).toFixed(1)+")");
  var reached=Math.floor(u+.02)+1;
  chN.forEach(function(c,j){
    var on=j<reached;c.btn.classList.toggle("on",on);
    if(j===Math.round(u)){c.btn.setAttribute("aria-current","step")}else c.btn.removeAttribute("aria-current");
  });
  if(reached>chHit&&chHit>0){var hb=chN[reached-1];if(hb){hb.btn.classList.remove("hit");void hb.btn.offsetWidth;hb.btn.classList.add("hit")}}
  chHit=reached;
}
var decoIn=false;
/* боковые схемы скрыты на стартовом экране и появляются, когда к экрану подъезжает основной контент */
function decoVis(){
  var m=document.querySelector("main"),L=document.querySelector(".deco-l"),R=document.querySelector(".deco-r");
  if(!m||!L||!R)return;
  if(curView&&curView!=="tactics"){if(decoIn){decoIn=false;L.classList.remove("in");R.classList.remove("in")}return}
  var top=m.getBoundingClientRect().top,vh=window.innerHeight;
  var want=decoIn?top<vh*.34:top<vh*.22;
  if(want!==decoIn){decoIn=want;L.classList.toggle("in",want);R.classList.toggle("in",want)}
}
function onScroll(){decoVis();if(!scRaf)scRaf=requestAnimationFrame(scrollMotion)}
window.addEventListener("scroll",onScroll,{passive:true});
window.addEventListener("resize",onScroll);
setTimeout(onScroll,0);
function radTarget(sl){
  var v=(RAD_V[st.style]||RAD_V.possession).slice(),c={};
  sl.forEach(function(q){c[q.type]=(c[q.type]||0)+1});
  function n(t){return c[t]||0}
  var wide=n("WB")+n("W")+n("WM");
  v[3]+=.07*(wide-2);
  v[4]+=.08*((n("DC")+.5*n("FB")+.5*n("WB")+n("DM"))-4);
  v[5]+=.08*((n("AM")+.5*n("W"))-1.5);
  v[0]+=.05*((n("CM")+n("DM")+n("AM"))-3.5);
  v[6]+=.07*(n("WB")-1)+.03*(n("W")+n("WM")-2);
  var F0=F[st.form],I=INS[st.form];
  if(F0&&F0.x&&F0.opr){if(/высокий прессинг|high press/i.test(F0.opr))v[1]+=.15;if(/низкий блок|low block/i.test(F0.opr))v[1]-=.15}
  if(I&&I.in&&I.in[0]){I.in[0][2].forEach(function(t){
    if(t[0]==="Темп"){v[2]+={"Намного выше":.12,"Выше":.06,"Ниже":-.06,"Намного ниже":-.12}[t[2]]||0}
    if(t[0]==="Ширина атаки"){v[3]+={"Намного шире":.15,"Шире":.08,"Уже":-.08,"Намного уже":-.15}[t[2]]||0}
  })}
  return v.map(function(x){return Math.max(.08,Math.min(1,x))});
}
function updateDeco(){
  if(!$("decoDots"))return;
  if(!decoBuilt)buildDeco();
  var sl=slots(),P=DECO[st.style]||DECO.possession,svg=$("decoPitch");
  svg.style.setProperty("--spd",P.spd+"s");svg.classList.toggle("def",st.style==="cat");
  var ds=$("decoDots").children;
  sl.forEach(function(s,i){
    var X=100+(s.x*2-100)*P.cx,Y=P.c+(s.y*3-P.c)*P.cy;
    X=Math.max(8,Math.min(192,X));Y=Math.max(10,Math.min(292,Y));
    decoBase[i]=[X,Y];
    ds[i].classList.toggle("att",s.type==="ST"||s.type==="W"||s.type==="AM"||s.type==="WM");
  });
  svg.style.setProperty("--td","1.4s");decoPhase();
  $("decoCapL").textContent=F[st.form].n+" · "+S[st.style].n;
  $("decoCapR").textContent=T("Профиль стиля и схемы");$("decoCapC").textContent=T("Путь по странице");
  chainBuild();
  var target=radTarget(sl),from=radCur.slice();
  cancelAnimationFrame(radRaf);
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){radCur=target.slice();radDraw(radCur);return}
  var t0=null;
  function step(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0)/800),e=1-Math.pow(1-k,3);
    radCur=target.map(function(v,i){return from[i]+(v-from[i])*e});radDraw(radCur);
    if(k<1)radRaf=requestAnimationFrame(step)}
  radRaf=requestAnimationFrame(step);
}
/* ---------- запуск ---------- */
function renderAll(){renderStyles();renderTraits();renderForms();renderPitch();renderIns();renderPanel();renderDepth();renderFit();updateDeco()}
function renderLevel(){
  function fill(id,order,map,key){
    var box=$(id);box.textContent="";
    order.forEach(function(k){
      var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=map[k].n;
      if(map[k].ex){b.classList.add("chip-ex");var sm=document.createElement("small");sm.textContent=map[k].ex;b.appendChild(sm);b.title=map[k].exf}
      b.setAttribute("aria-pressed",String(st[key]===k));
      b.addEventListener("click",function(){
        if(st[key]===k)return;st[key]=k;track(key==='league'?'select_league':'select_position',{value:k});save();renderLevel();renderStyles();renderPanel();buildFit();renderFit();
      });
      box.appendChild(b);
    });
  }
  fill("lvLeague",LG_ORDER,LG,"league");fill("lvPos",PS_ORDER,PS,"pos");
  var pk=peakVal();$("tierBadge").textContent=T("Планка: главные навыки от ")+pk+T(", остальные ключевые ")+(pk-2)+"–"+(pk-1)+T(", второстепенные ")+(pk-4)+"–"+(pk-3);
  var h=$("lvlHint");h.textContent="";
  var names=recStyles().map(function(id){return S[id].n}).join(", ");
  var l1=document.createElement("span");
  var bb=document.createElement("b");bb.textContent=T("Подходящие стили: ");l1.appendChild(bb);l1.appendChild(document.createTextNode(names+"."));
  h.appendChild(l1);
}
renderLevel();
buildFit();
$("load").value=st.load==="heavy"?"heavy":"normal";
$("load").addEventListener("change",function(){st.load=this.value;save();renderDepth()});
$("pname").addEventListener("input",renderFit);
$("sample").addEventListener("click",function(){
  $("pname").value=T("Пример: быстрый вингер");
  st.fp="W";st.fr="w_att";st.fv={};Object.keys(SAMPLE).forEach(function(a){st.fv[a]=SAMPLE[a]});save();
  buildFit();$("fitSecBox").open=true;$("fit").open=true;renderFit();
});
$("reset").addEventListener("click",function(){
  $("pname").value="";st.fv={};save();buildFit();renderFit();
});
renderAll();
/* ---------- разделы: Тактика, Гайды и советы, Мои схемы ---------- */
var GUIDE_CATS=[["all","Все темы"],["tactic","Тактика"],["scout","Скаутинг"],["squad","Состав и нагрузка"]];
var GUIDE_TAG={tactic:"Тактика",scout:"Скаутинг",squad:"Состав и нагрузка"};
var GUIDES=[
 {c:"tactic",t:"Быстрый старт тактики в FM27",l:[
  "Стиль — выберите один из 10 стилей или «Чистый лист» (Clean Slate). Стиль задаёт стандартные инструкции и менталитет, поэтому это первое решение.",
  "Оценка штаба — у каждого стиля видны два плюса и два минуса, а также метки интенсивности и сложности. Самый требовательный стиль — контрпрессинг: очень высокая интенсивность и высокая сложность.",
  "Палец вверх — в игре рядом со стилем может стоять значок «палец вверх». Он показывает, какие стили подходят вашей команде.",
  "Схемы — с мячом и без мяча формации выбираются отдельно, и они могут отличаться.",
  "Менталитет — семь ступеней от «Очень оборонительный» до «Очень атакующий». Стиль ставит свою, менять её нужно только при необходимости.",
  "Роли — у каждой позиции есть роль с мячом и роль без мяча. Звёзды в списке ролей показывают, насколько игрок в этом слоте ей подходит.",
  "Инструкции — с мячом они делятся на «Построение», «Продвижение» и «Финальная треть», без мяча на высокий прессинг, средний и низкий блок. Начните со стандартных."]},
 {c:"tactic",t:"Тактическая эффективность",l:[
  "Что это — в FM27 она заменила прежнюю «слаженность тактики». Учитываются класс игроков, понимание тактики, вера в философию тренера и знание соперника.",
  "Класс игрока — складывается из способностей и пригодности к роли. Если в «Взглядах игрока» роль плохо подходит, лучше сменить роль или игрока.",
  "Вера в тренера — влияют поддержка менеджера, отношения с партнёрами и штабом, любимый стиль и результаты.",
  "Знание соперника — дайте аналитикам время подготовить отчёт перед матчем, иначе эффективность будет ниже."]},
 {c:"tactic",t:"Сложность и физическая нагрузка",l:[
  "Сложность — каждая командная, личная и против-соперника инструкция повышает сложность, и игрокам труднее понять тактику. Начинайте с простой и добавляйте инструкции по мере того, как команда привыкает.",
  "Интенсивность — отслеживается отдельно от сложности. Агрессивный прессинг, жёсткий отбор и высокий темп расходуют силы.",
  "Небольшой состав — если игроки быстро выдыхаются, снизьте прессинг, жёсткость и темп, а не усложняйте тактику."]},
 {c:"tactic",t:"Тренировка и терпение",l:[
  "Понимание тактики — оно делится на восемь областей: схема с мячом, стиль передач, построение, создание моментов, схема без мяча, линия давления, интенсивность прессинга и ловушка прессинга.",
  "Тренируйте слабое — смотрите самые слабые области и выбирайте главную тренируемую тактику в разделе «Тренировка», вместо случайных занятий.",
  "Не дёргайтесь — не меняйте тактику после нескольких неудачных матчей. Командам нужно время привыкнуть, особенно после смены стиля."]},
 {c:"scout",t:"Как искать игрока под роль",l:[
  "Порядок — выберите лигу и место в таблице, стиль, схему, затем нажмите на позицию на поле. Справа будут атрибуты выбранной роли.",
  "Ключевые и второстепенные — ключевые должны быть не ниже порога вашего уровня, второстепенные можно подтянуть тренировками. У главных навыков порог выше, остальные ключевые чуть ниже.",
  "MUST HAVE — тег ставится на навыки, которые сильнее всего влияют на матч: ускорение и скорость, если они ключевые для роли, и главный ментальный навык. Их стоит проверять первыми.",
  "Список для поиска — пороги из карточки роли переносятся в фильтр поиска игроков в игре.",
  "Отчёт скаута — после находки откройте его: в FM27 он показывает, подходит ли игрок вашей системе."]},
 {c:"scout",t:"Проверка игрока перед покупкой",l:[
  "Блок «Подходит ли игрок?» — выберите позицию и роль, впишите ключевые атрибуты, и вердикт скажет, проходит ли игрок планку вашего уровня.",
  "Почти подходит — если не хватает одного пункта по одному атрибуту, игрока можно рассмотреть, когда лучшего варианта нет. Если же MUST HAVE ниже порога, вердикт строже.",
  "Лучшая роль — чем больше атрибутов введено, тем точнее приложение выберет роль. Пустые поля считаются средними (10), и точность падает.",
  "Другая роль — если игрок лучше подходит другой роли на этой позиции, подумайте, есть ли она в вашей схеме."]},
 {c:"squad",t:"Глубина состава и календарь",l:[
  "Календарь зависит от лиги. Например, в Чемпионшипе 46 матчей лиги, минимум по одному матчу в кубках, итого от 48. С плей-офф это 50–51, а при долгом пути в кубках 55–60.",
  "Не перекупайте — раздел «Глубина состава» показывает по группам, сколько игроков нужно и сколько есть. Лишних лучше не покупать, а недостающих добирать.",
  "Универсалы — игрок, закрывающий две позиции, экономит место в заявке. Учитывайте их, когда считаете состав.",
  "Нагрузка — при высокой нагрузке рекомендуемое число игроков в каждой группе растёт на одного."]},
 {c:"squad",t:"Типичные ошибки",l:[
  "Слишком много инструкций — тактику сложно понять, и эффективность падает. Уберите лишнее.",
  "Смена тактики после двух-трёх поражений — даже хорошая схема нуждается во времени.",
  "Покупка под схему, а не под роль — смотрите, какую роль игрок будет играть и как он на ней оценён.",
  "Три игрока на одну позицию — зато нет никого на фланге. Проверяйте глубину по группам, а не общее число игроков.",
  "Интенсивный стиль в маленьком составе — контрпрессинг без ротации выматывает команду к середине сезона."]}
];
var GUIDE_SRC=[
 ["How FM27 Tactics Work (allthings.how)","https://allthings.how/fm27-how-tactics-work/"],
 ["How to Deal with the New Tactical Effectiveness in FM27 (Ingenuity Fantasy)","https://ingenuityfantasy.com/feature-articles/how-to-deal-with-the-new-tactical-effectiveness-in-fm27/"]
];
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function leadBold(text){var f=document.createDocumentFragment(),i=text.indexOf(" — ");if(i>0){f.appendChild(mk("b","",text.slice(0,i)));f.appendChild(document.createTextNode(" — "+text.slice(i+3)))}else f.appendChild(document.createTextNode(text));return f}
function fillLinks(ul,arr){ul.textContent="";arr.forEach(function(x){var li=mk("li"),a=mk("a","ext",x[0]);a.href=x[1];a.target="_blank";a.rel="noopener noreferrer";li.appendChild(a);ul.appendChild(li)})}
function fillList(ul,arr){ul.textContent="";arr.forEach(function(t){ul.appendChild(mk("li","",t))})}
function filterChips(box,cats,cur,onPick){
  box.textContent="";
  cats.forEach(function(c){var b=mk("button","chip",c[1]);b.type="button";b.setAttribute("aria-pressed",String(c[0]===cur));b.addEventListener("click",function(){onPick(c[0])});box.appendChild(b)});
}
var gFilter="all";
function renderGuides(){
  var lv=$("gLevel");lv.textContent="";
  var t=mk("div","lc-t");
  t.appendChild(mk("span","badge",T("Ваш уровень: ")+levelLabel()));
  var h=mk("h2","",T("Что это значит для подбора игроков"));h.style.marginTop="4px";t.appendChild(h);
  t.appendChild(mk("p","",LG[st.league].note+" "+PS[st.pos].note));
  var pk=peakVal();
  t.appendChild(mk("p","",T("Планка атрибутов: главные навыки роли от ")+pk+T(", остальные ключевые ")+(pk-2)+"–"+(pk-1)+T(", второстепенные ")+(pk-4)+"–"+(pk-3)+T(". Подходящие стили: ")+recStyles().map(function(id){return S[id].n}).join(", ")+"."));
  lv.appendChild(t);
  var a=mk("a","btn-s",T("Изменить уровень"));a.href="#tactics";lv.appendChild(a);
  filterChips($("gFilter"),GUIDE_CATS,gFilter,function(v){gFilter=v;renderGuides()});
  var box=$("gList");box.textContent="";
  GUIDES.filter(function(g){return gFilter==="all"||g.c===gFilter}).forEach(function(g){
    var c=mk("article","panel gcard");c.appendChild(mk("span","gtag "+g.c,GUIDE_TAG[g.c]));c.appendChild(mk("h3","",g.t));
    var ul=mk("ul");g.l.forEach(function(x){var li=mk("li");li.appendChild(leadBold(x));ul.appendChild(li)});c.appendChild(ul);box.appendChild(c);
  });
  fillLinks($("gSrc"),GUIDE_SRC);
  renderTraitsRef();
  if(trPending){trPending=false;setTimeout(function(){try{$("trSec").scrollIntoView({behavior:"smooth",block:"start"})}catch(e){}},60)}
}
var trCat="all",trQ="",trRole="",trPending=false;
function trL(i){return LANG==="ru"?i:i+1}
function trName(t){return LANG==="ru"?t[3]:t[2]}
function trAlt(t){return LANG==="ru"?t[2]:""}
function trWhat(t){return t[LANG==="ru"?4:5]}
function trUse(t){return t[LANG==="ru"?6:7]}
function trCaut(t){return t[LANG==="ru"?8:9]}
function trRoleNames(ids,max){
  var o=ids.slice(0,max).map(function(id){return R[id]?R[id].n:id});
  if(ids.length>max)o.push("+"+(ids.length-max));
  return o.join(", ");
}
function trCard(t){
  var c=mk("article","panel tr-card");
  var top=mk("div","tr-top");
  top.appendChild(mk("span","tr-cat "+t[1],T(TR_CAT_N[t[1]])));
  c.appendChild(top);
  c.appendChild(mk("h3","tr-n",trName(t)));
  if(trAlt(t))c.appendChild(mk("div","tr-en",trAlt(t)));
  var w=mk("p","tr-w");w.appendChild(mk("b","",T("Что делает: ")));w.appendChild(document.createTextNode(trWhat(t)));c.appendChild(w);
  var u=mk("p","tr-u");u.appendChild(mk("b","",T("Когда брать: ")));u.appendChild(document.createTextNode(trUse(t)));c.appendChild(u);
  if(trCaut(t))c.appendChild(mk("p","tr-c","⚠ "+trCaut(t)));
  if(t[10].length){var f=mk("p","tr-r");f.appendChild(mk("b","",T("Подходит ролям: ")));f.appendChild(document.createTextNode(trRoleNames(t[10],5)));c.appendChild(f)}
  if(t[11].length){var a=mk("p","tr-r avoid");a.appendChild(mk("b","",T("Лучше не сочетать с: ")));a.appendChild(document.createTextNode(trRoleNames(t[11],4)));c.appendChild(a)}
  return c;
}
function renderTraitsRef(){
  var cats=TR_CATS.map(function(c){return[c[0],T(c[1])]});
  filterChips($("trCats"),cats,trCat,function(v){trCat=v;renderTraitsRef()});
  var q=$("trQ");if(q.value!==trQ)q.value=trQ;
  var rf=$("trRoleF");rf.textContent="";
  if(trRole&&R[trRole]){
    var b=mk("button","chip",T("Роль: ")+R[trRole].n+"  ✕");b.type="button";b.setAttribute("aria-pressed","true");
    b.addEventListener("click",function(){trRole="";renderTraitsRef()});rf.appendChild(b);
  }
  var qq=trQ.trim().toLowerCase();
  var list=TR.filter(function(t){
    if(trCat!=="all"&&t[1]!==trCat)return false;
    if(trRole&&t[10].indexOf(trRole)<0&&t[11].indexOf(trRole)<0)return false;
    if(qq&&(t[2]+" "+t[3]+" "+trWhat(t)).toLowerCase().indexOf(qq)<0)return false;
    return true;
  });
  var g=$("trGrid");g.textContent="";
  list.forEach(function(t){g.appendChild(trCard(t))});
  $("trCount").textContent=TF(T("Показано: {0} из {1}"),list.length,TR.length);
  $("trEmpty").hidden=list.length>0;
}
/* рекомендации для роли на экране «Тактика» */
function roleTraits(role){
  var fit=TR.filter(function(t){return t[10].indexOf(role)>=0}).sort(function(a,b){return a[10].length-b[10].length}).slice(0,5);
  var av=TR.filter(function(t){return t[11].indexOf(role)>=0}).sort(function(a,b){return a[11].length-b[11].length}).slice(0,3);
  return{fit:fit,avoid:av};
}
function traitBlock(role){
  var rt=roleTraits(role);
  var box=mk("div","tr-rec");
  box.appendChild(mk("div","label",T("Рекомендуемые черты")));
  if(!rt.fit.length&&!rt.avoid.length){box.appendChild(mk("p","note",T("Для этой роли особых черт нет: ориентируйтесь на атрибуты.")));return box}
  var ul=mk("ul","tr-list");
  rt.fit.slice(0,3).forEach(function(t){
    var li=mk("li","ok"),d=mk("details","tr-li"),sm=mk("summary");
    sm.appendChild(mk("b","",trName(t)));
    if(trAlt(t))sm.appendChild(mk("span","tr-en-i"," ("+trAlt(t)+")"));
    d.appendChild(sm);d.appendChild(mk("p","tr-d",trWhat(t)));li.appendChild(d);ul.appendChild(li);
  });
  box.appendChild(ul);
  if(rt.avoid.length){
    box.appendChild(mk("div","tr-av-h",T("Лучше убрать или не брать")));
    var u2=mk("ul","tr-list");
    rt.avoid.slice(0,2).forEach(function(t){
      var li=mk("li","bad");li.appendChild(mk("b","",trName(t)));
      if(trAlt(t))li.appendChild(mk("span","tr-en-i"," ("+trAlt(t)+")"));
      u2.appendChild(li);
    });
    box.appendChild(u2);
  }
  var a=mk("a","btn-s",T("Все черты и пояснения"));a.href="#guides";
  a.addEventListener("click",function(){trRole=role;trCat="all";trQ="";trPending=true});
  box.appendChild(a);
  return box;
}
$("trQ").addEventListener("input",function(){trQ=this.value;renderTraitsRef()});
var curView="";
function route(first){
  var h=(location.hash||"").replace("#",""),v=(h==="guides"||h==="schemes")?h:"tactics";
  if(v===curView)return;
  curView=v;if(!first)track('open_tab',{tab:v});
  ["tactics","guides","schemes"].forEach(function(n){var e=$("v-"+n);if(e)e.hidden=(n!==v)});
  document.body.setAttribute("data-view",v);
  Array.prototype.forEach.call(document.querySelectorAll(".tn-tabs a"),function(a){if(a.getAttribute("data-v")===v){a.setAttribute("aria-current","page");try{var tb=a.parentNode;if(tb.scrollWidth>tb.clientWidth)tb.scrollLeft=a.offsetLeft-(tb.clientWidth-a.offsetWidth)/2}catch(e){}}else a.removeAttribute("aria-current")});
  if(v==="guides")renderGuides();
  if(v==="schemes")renderSchemes();
  if(!first){try{window.scrollTo(0,0)}catch(e){}}
  decoVis();onScroll();
}
window.addEventListener("hashchange",function(){route(false)});

/* ---------- Мои схемы: сохранение и оценка по правилам ---------- */
var SCH_KEY="fm27-schemes",SCH_MAX=30;
var schemes=[],sb=null,sbEditing=null,sbOpen={},sbBuilt=false;
var PMS={dm_regista:1,cm_playmaker:1,am_playmaker:1,pm_free:1,fb_pm:1};
/* насколько стиль подходит лиге: 0-100 */
var LGFIT={
  pl:{possession:100,tiki:96,gegen:100,vtiki:96,wings:88,route:62,fcounter:88,dcounter:84,cat:68},
  ch:{possession:94,tiki:84,gegen:96,vtiki:88,wings:92,route:78,fcounter:92,dcounter:88,cat:76},
  l1:{possession:76,tiki:58,gegen:80,vtiki:64,wings:92,route:96,fcounter:92,dcounter:90,cat:86},
  l2:{possession:66,tiki:46,gegen:70,vtiki:52,wings:92,route:96,fcounter:92,dcounter:92,cat:88}
};
var DEM_CAP={16:11,15:9,14:8,13:7,12:6,11:5,10:4,9:3};
var AXD=[["lvl","Стиль и уровень",.25],["frm","Схема и стиль",.2],["rol","Роли и баланс",.25],["att","Реалистичность атрибутов",.15],["dep","Глубина и нагрузка",.15]];

function schId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function slotList(form){var cnt={};return F[form].s.map(function(s,i){var t=s[0];cnt[t]=(cnt[t]||0)+1;return{i:i,type:t,x:s[1],idx:cnt[t]-1}})}
function defRoles(style,form){return slotList(form).map(function(s){var l=S[style].roles[s.type]||ALT[s.type];return(F[form].dr&&F[form].dr[s.i])||l[s.idx%l.length]})}
function schNorm(r){
  if(!r||typeof r!=="object"||!F[r.form]||!S[r.style]||!LG[r.league]||!PS[r.pos])return null;
  var sl=slotList(r.form),d=defRoles(r.style,r.form);
  var roles=sl.map(function(s,i){var v=r.roles&&r.roles[i];return(v&&R[v]&&ALT[s.type].indexOf(v)>=0)?v:d[i]});
  return{id:String(r.id||schId()),name:String(r.name||"").slice(0,40),league:r.league,pos:r.pos,style:r.style,form:r.form,roles:roles,ts:+r.ts||Date.now()};
}
function schLoad(){try{var a=JSON.parse(localStorage.getItem(SCH_KEY)||"[]");schemes=Array.isArray(a)?a.map(schNorm).filter(Boolean):[]}catch(e){schemes=[]}}
function schStore(){try{localStorage.setItem(SCH_KEY,JSON.stringify(schemes))}catch(e){}}
function schCopy(sc,o){var c={};for(var k in sc)c[k]=sc[k];for(var j in o)c[j]=o[j];return c}
function fromCurrent(){return{id:"",name:"",league:st.league,pos:st.pos,style:st.style,form:st.form,roles:slots().map(function(s){return s.role}),ts:0}}
function schName(sc){return sc.name||(F[sc.form].n+" · "+S[sc.style].n)}
function lvlName(sc){return LG[sc.league].n+", "+PS[sc.pos].n.toLowerCase()}

/* ---- движок оценки ---- */
function evalScheme(sc){
  var ol=st.league,op=st.pos;st.league=sc.league;st.pos=sc.pos;
  try{return evalCore(sc)}finally{st.league=ol;st.pos=op}
}
function evalCore(sc){
  var sl=slotList(sc.form),roles=sc.roles,sty=S[sc.style],P=peakVal();
  var good=[],bad=[],adv=[],ax={},note={};
  var sn=sty.n,ln=LG[sc.league].n,pn=PS[sc.pos].n;
  /* 1. стиль и уровень */
  var rec=PS[sc.pos].rec,ri=rec.indexOf(sc.style);
  var posFit=ri<0?58:[100,92,84,76][ri],lgFit=LGFIT[sc.league][sc.style];
  ax.lvl=Math.round(.5*posFit+.5*lgFit);
  if(ri<0){
    bad.push(TF(T("Стиль «{0}» не входит в рекомендованные для позиции «{1}»."),sn,pn));
    adv.push(TF(T("Для вашего положения в таблице лучше подходят стили: {0}."),rec.map(function(x){return S[x].n}).join(", ")));
  }else good.push(TF(T("Стиль «{0}» рекомендован для позиции «{1}»."),sn,pn));
  if(lgFit<70){
    var why=({tiki:1,vtiki:1,possession:1})[sc.style]?T("нужны техничные игроки, а их в этой лиге мало"):(sc.style==="gegen"?T("прессинг требует выносливости и глубокого состава"):(sc.style==="route"?T("против сильных защитников длинные передачи редко работают"):T("пассивная оборона отдаёт соперникам инициативу")));
    bad.push(TF(T("Стиль «{0}» плохо подходит лиге «{1}»: {2}."),sn,ln,why));
  }else if(lgFit>=90)good.push(TF(T("Стиль «{0}» хорошо работает в лиге «{1}»."),sn,ln));
  /* 2. схема и стиль */
  var fi=sty.forms.indexOf(sc.form);
  ax.frm=fi<0?52:[100,92,84,78][Math.min(fi,3)];
  if(fi<0){
    bad.push(TF(T("Схема {0} не входит в рекомендованные для стиля «{1}»."),F[sc.form].n,sn));
    adv.push(TF(T("Для стиля «{0}» лучше подходят схемы: {1}."),sn,sty.forms.map(function(x){return F[x].n}).join(", ")));
  }else if(fi===0)good.push(TF(T("Схема {0} лучше всего подходит стилю «{1}»."),F[sc.form].n,sn));
  note.frm=fi<0?T("Схема не из рекомендованных для стиля."):(fi===0?T("Лучшая схема для этого стиля."):T("Схема подходит стилю."));
  /* 3. роли и баланс */
  var sum=0,okN=0,mism=[];
  sl.forEach(function(s){
    var list=sty.roles[s.type]||ALT[s.type],want=list[s.idx%list.length],r=roles[s.i],v;
    if(r===want)v=1;else if(list.indexOf(r)>=0)v=.85;else if((DUTY[r]||"s")===(DUTY[want]||"s"))v=.5;else v=.2;
    sum+=v;if(v>=.85)okN++;else mism.push({s:s,want:want,r:r,v:v});
  });
  var coh=Math.round(100*sum/sl.length);
  var out=sl.filter(function(s){return s.type!=="GK"}),cA=0,cD=0,pm=0,pen=0;
  out.forEach(function(s){var d=DUTY[roles[s.i]]||"s";if(d==="a")cA++;if(d==="d")cD++;if(PMS[roles[s.i]])pm++});
  function iss(p,text,fix){pen+=p;bad.push(text);if(fix)adv.push(fix)}
  if(cA>5)iss((cA-5)*8,TF(T("Слишком много ролей с обязанностью «Атака»: {0}."),cA),T("Переведите одну-две роли на «Поддержку», чтобы команду не раскрывали на контратаках."));
  if(cA===0)iss(10,T("Нет ни одной роли с обязанностью «Атака»: атаки будут медленными и предсказуемыми."),T("Дайте обязанность «Атака» форварду или вингеру."));
  if(cD<2)iss(14,T("Почти нет ролей с обязанностью «Оборона»: после потери мяча команда уязвима."),T("Поставьте обязанность «Оборона» центральному защитнику и одному игроку центра поля."));
  var mids=sl.filter(function(s){return s.type==="DM"||s.type==="CM"});
  if(mids.length>=2&&!mids.some(function(s){return DUTY[roles[s.i]]==="d"}))iss(12,T("В центре поля нет игрока с обязанностью «Оборона»: защита остаётся без прикрытия."),T("Назначьте одному из центральных полузащитников роль с обязанностью «Оборона»."));
  if(pm>2)iss((pm-2)*8,TF(T("Слишком много плеймейкеров ({0}): не хватит игроков для отбора и страховки."),pm),T("Оставьте двух плеймейкеров, остальных замените на более простые роли."));
  [0,1].forEach(function(side){
    var inSide=function(s){return side?s.x>50:s.x<50};
    var bk=sl.filter(function(s){return(s.type==="FB"||s.type==="WB")&&inSide(s)})[0];
    var wd=sl.filter(function(s){return(s.type==="W"||s.type==="WM")&&inSide(s)})[0];
    if(bk&&wd&&DUTY[roles[bk.i]]==="a"&&DUTY[roles[wd.i]]==="a")iss(6,TF(T("{0} фланг остаётся без прикрытия: и защитник, и вингер в атаке."),side?T("Правый"):T("Левый")),T("Отдайте на этом фланге одному из двух роль с обязанностью «Поддержка»."));
  });
  var sts=sl.filter(function(s){return s.type==="ST"});
  if(sts.length===2&&roles[sts[0].i]===roles[sts[1].i])iss(8,T("У двух форвардов одинаковая роль: они будут мешать друг другу."),T("Сделайте роли форвардов разными: один опускается за мячом, другой убегает за спину."));
  if(sts.length===1&&(roles[sts[0].i]==="st_f9"||roles[sts[0].i]==="st_dlf")&&!sl.some(function(s){return(s.type==="W"||s.type==="WM"||s.type==="AM"||s.type==="CM")&&DUTY[roles[s.i]]==="a"}))iss(8,T("Форвард отходит назад, а бежать в штрафную некому."),T("Дайте атакующую роль вингеру или игроку центра, чтобы кто-то подключался к форварду."));
  if(roles[0]==="gk_sweep"&&(sc.style==="cat"||sc.style==="dcounter"||sc.style==="route"))iss(8,T("Созидающий вратарь рискует с мячом, а стиль требует простой глубокой обороны."),T("Поставьте обычного вратаря."));
  if((sc.style==="cat"||sc.style==="dcounter")&&roles.indexOf("dc_adv")>=0)iss(6,T("Защитник с выходом вперёд не нужен в плотной обороне."),T("Замените его на «Центрального защитника»."));
  if(sc.style==="wings"&&!sl.some(function(s){return(s.type==="W"||s.type==="WM"||s.type==="WB")&&DUTY[roles[s.i]]!=="d"}))iss(14,T("Стиль игры через фланги, а широких игроков нет."),T("Выберите схему с вингерами или крайними защитниками, например 4-3-3 или 4-4-2."));
  if(coh<70){
    bad.push(TF(T("Роли слабо подходят стилю «{0}»: совпадает {1} из {2} позиций."),sn,okN,sl.length));
    mism.sort(function(a,b){return a.v-b.v}).slice(0,3).forEach(function(m){adv.push(TF(T("На позиции {0} замените «{1}» на «{2}»."),POS[m.s.type][0],R[m.r].n,R[m.want].n))});
  }else if(coh>=85)good.push(T("Роли в основном соответствуют выбранному стилю."));
  if(!pen&&cA>=1&&cD>=2)good.push(T("Обязанности ролей сбалансированы."));
  var bal=Math.max(0,100-pen);
  ax.rol=Math.round(.55*coh+.45*bal);
  /* 4. реалистичность атрибутов */
  var dem=0,paceN=0;
  sl.forEach(function(s){
    var id=roles[s.i],k3=Object.keys(R[id].k).filter(function(a){return R[id].k[a]===3}).length;
    if(k3>=4)dem++;
    var m=tiers(id).must;if(m.acc||m.pace)paceN++;
  });
  var cap=DEM_CAP[P]||5,pen4=Math.max(0,dem-cap)*10;
  if(P<=11&&paceN>3)pen4+=(paceN-3)*6;
  ax.att=Math.max(0,100-pen4);
  if(dem>cap){
    bad.push(TF(T("Сложных ролей {0}, а на этом уровне реально укомплектовать около {1}."),dem,cap));
    adv.push(T("Замените часть сложных ролей на более простые: нужных игроков на этом уровне мало или они дорогие."));
  }
  if(P<=11&&paceN>3)bad.push(TF(T("{0} ролей зависят от скорости и ускорения, а быстрых игроков на этом уровне мало."),paceN));
  if(!pen4)good.push(T("Роли по силам игрокам вашего уровня."));
  note.att=!pen4?T("Роли реалистично укомплектовать на этом уровне."):T("Часть ролей слишком требовательна для уровня.");
  var seen={},req=[];
  roles.forEach(function(id){if(!seen[id]){seen[id]=1;req.push(id)}});
  req.sort(function(a,b){return Object.keys(R[b].k).filter(function(x){return R[b].k[x]===3}).length-Object.keys(R[a].k).filter(function(x){return R[a].k[x]===3}).length});
  req=req.slice(0,6).map(function(id){return{role:R[id].n,txt:keysOrd(id).slice(0,2).map(function(a){return A[a]+" "+thrFor(id,a)+"+"}).join(", ")}});
  /* 5. глубина состава и нагрузка */
  var gc=groupCounts(sc.form),heavy=sc.pos==="top",tot=0,mn=0;
  GRP.forEach(function(g){var n=gc[g[0]];if(n){var d=needFor(g[0],n,heavy);tot+=d.rec;mn+=d.min}});
  var pen5=0,low=(sc.league==="l1"||sc.league==="l2"||sc.pos==="bot");
  if(sc.style==="gegen"&&low){pen5+=18;bad.push(T("Контрпрессинг требует выносливости и глубокого состава, а в этой лиге или позиции ресурсов обычно не хватает."));adv.push(T("Играйте компактнее или выберите стиль с меньшей нагрузкой."))}
  if(sc.style==="vtiki"&&low){pen5+=12;bad.push(T("Вертикальная игра требует и техники, и выносливости: для вашего бюджета это дорого."))}
  if(tot>23&&low){pen5+=10;bad.push(TF(T("Схема требует до {0} игроков основного состава: для вашего бюджета это много."),tot))}
  if(heavy&&(sc.style==="gegen"||sc.style==="vtiki")){pen5+=8;bad.push(T("Высокая нагрузка и прессинг: без ротации игроки быстро выдохнутся."));adv.push(T("Держите глубокий состав и чаще ротируйте игроков в кубках."))}
  ax.dep=Math.max(0,100-pen5);
  if(!pen5)good.push(T("Нагрузка и размер состава соответствуют уровню."));
  note.dep=TF(T("Нужно минимум {0}, комфортно {1} игроков основного состава."),mn,tot);
  /* итог: баллы растягиваются, чтобы хорошие и плохие схемы заметно различались */
  Object.keys(ax).forEach(function(k){ax[k]=Math.max(0,Math.round(100-(100-ax[k])*1.8))});
  note.lvl=ax.lvl>=75?T("Стиль соответствует вашему уровню."):(ax.lvl>=50?T("Стиль подходит, но с оговорками."):T("Стиль плохо подходит вашему уровню."));
  note.rol=ax.rol>=75?T("Роли подходят стилю и дополняют друг друга."):(ax.rol>=50?T("Есть неудачные сочетания ролей."):T("Роли плохо сочетаются."));
  var total=0,axes=AXD.map(function(a){total+=ax[a[0]]*a[2];return{k:a[0],name:a[1],score:ax[a[0]],note:note[a[0]]}});
  total=Math.round(total);
  var vd=total>=85?T("Отличная схема для вашего уровня"):(total>=70?T("Хорошая схема, нужны небольшие доработки"):(total>=55?T("Рабочая схема, но есть слабые места"):T("Рискованная схема для этого уровня")));
  return{total:total,verdict:vd,axes:axes,good:good,bad:bad,adv:adv,req:req};
}
function bestLevels(sc){
  var arr=[];
  LG_ORDER.forEach(function(l){PS_ORDER.forEach(function(p){arr.push({l:l,p:p,t:evalScheme(schCopy(sc,{league:l,pos:p})).total})})});
  return arr.sort(function(a,b){return b.t-a.t});
}

/* ---- отрисовка ---- */
function scColor(v){return v>=80?"var(--good)":(v>=60?"var(--warn)":"var(--bad)")}
function ringEl(v){var r=mk("div","ring");r.style.setProperty("--p",v);r.style.setProperty("--c",scColor(v));r.appendChild(mk("b","",String(v)));r.setAttribute("role","img");r.setAttribute("aria-label",TF(T("Оценка {0} из 100"),v));return r}
function listBlock(cls,title,items){
  if(!items.length)return null;
  var d=mk("div","sc-col "+cls);d.appendChild(mk("h4","",title));
  var ul=mk("ul");items.forEach(function(t){ul.appendChild(mk("li","",t))});d.appendChild(ul);return d;
}
function detailEl(sc,ev){
  var d=mk("div","sc-det");
  var axs=mk("div","sc-axes");
  ev.axes.forEach(function(a){
    var row=mk("div","ax");
    row.appendChild(mk("span","ax-n",T(a.name)));
    var bar=mk("span","ax-b"),fill=mk("i");fill.style.width=a.score+"%";fill.style.background=scColor(a.score);bar.appendChild(fill);row.appendChild(bar);
    row.appendChild(mk("b","ax-v",String(a.score)));
    row.appendChild(mk("span","ax-t",a.note));
    axs.appendChild(row);
  });
  d.appendChild(axs);
  var cols=mk("div","sc-cols");
  [listBlock("g",T("Сильные стороны"),ev.good),listBlock("b",T("Слабые места"),ev.bad),listBlock("a",T("Что исправить"),ev.adv)].forEach(function(c){if(c)cols.appendChild(c)});
  d.appendChild(cols);
  var lu=mk("div","sc-sub");lu.appendChild(mk("h4","",T("Расстановка")));
  var g=mk("div","sc-lu");
  slotList(sc.form).forEach(function(s){var id=sc.roles[s.i],row=mk("div","sc-r");row.appendChild(mk("b","",POS[s.type][0]));row.appendChild(mk("span","",R[id].n+" · "+DUTY_N[DUTY[id]||"s"]));g.appendChild(row)});
  lu.appendChild(g);d.appendChild(lu);
  if(ev.req.length){
    var rq=mk("div","sc-sub");rq.appendChild(mk("h4","",TF(T("Что нужно от игроков (планка вашего уровня: {0})"),lvlName(sc))));
    var ul=mk("ul","sc-rq");ev.req.forEach(function(r){var li=mk("li");li.appendChild(mk("b","",r.role+": "));li.appendChild(document.createTextNode(r.txt));ul.appendChild(li)});
    rq.appendChild(ul);d.appendChild(rq);
  }
  var bl=bestLevels(sc).slice(0,3),bw=mk("div","sc-sub");bw.appendChild(mk("h4","",T("Где эта схема работает лучше всего")));
  var ch=mk("div","sc-lv");bl.forEach(function(b){var c=mk("span","sc-lvi");c.appendChild(document.createTextNode(LG[b.l].n+", "+PS[b.p].n.toLowerCase()+" "));c.appendChild(mk("b","",String(b.t)));ch.appendChild(c)});
  bw.appendChild(ch);d.appendChild(bw);
  return d;
}
function openOnPitch(sc){
  if(S[sc.style].forms.indexOf(sc.form)<0)return;
  st.league=sc.league;st.pos=sc.pos;st.style=sc.style;st.form=sc.form;
  Object.keys(st.over).forEach(function(k){if(k.indexOf(sc.form+":")===0)delete st.over[k]});
  slots().forEach(function(s,i){if(sc.roles[i]!==s.def)st.over[sc.form+":"+i]=sc.roles[i]});
  st.sel=0;save();renderLevel();buildFit();renderAll();
  if(location.hash==="#tactics")route(false);else location.hash="#tactics";
}
function cardEl(sc,opts){
  var ev=evalScheme(sc),c=mk("article","panel sc"),h=mk("div","sc-h");
  h.appendChild(ringEl(ev.total));
  var t=mk("div","sc-t");t.appendChild(mk("h3","",opts.cur?T("Схема на экране «Тактика»"):schName(sc)));
  t.appendChild(mk("p","sc-m",F[sc.form].n+" · "+S[sc.style].n+" · "+lvlName(sc)));
  t.appendChild(mk("p","sc-v",ev.verdict));h.appendChild(t);c.appendChild(h);
  var key=opts.cur?"cur":sc.id,det=null;
  var btns=mk("div","sc-btns");
  function btn(txt,cls,fn){var b=mk("button","btn "+(cls||""),txt);b.type="button";b.addEventListener("click",fn);btns.appendChild(b);return b}
  var tg=btn(sbOpen[key]?T("Свернуть"):T("Подробнее"),"",function(){
    sbOpen[key]=!sbOpen[key];if(sbOpen[key]){det=detailEl(sc,ev);c.appendChild(det);tg.textContent=T("Свернуть")}else{if(det)det.remove();det=null;tg.textContent=T("Подробнее")}
    tg.setAttribute("aria-expanded",String(!!sbOpen[key]));
  });
  tg.setAttribute("aria-expanded",String(!!sbOpen[key]));
  if(opts.cur)btn(T("Сохранить в мои схемы"),"primary",function(){schSaveNew(fromCurrent(),opts.msg)});
  else{
    var can=S[sc.style].forms.indexOf(sc.form)>=0;
    var ob=btn(T("Открыть на поле"),"",function(){openOnPitch(sc)});
    if(!can){ob.disabled=true;ob.title=T("Эта схема не входит в рекомендованные для стиля, поэтому на поле её открыть нельзя.")}
    btn(T("Изменить"),"",function(){sbEditing=sc.id;sb=schCopy(sc,{});buildBuilder();try{$("sBuild").scrollIntoView({behavior:"smooth",block:"start"})}catch(e){}});
    var del=btn(T("Удалить"),"",function(){
      if(del.getAttribute("data-armed")!=="1"){del.setAttribute("data-armed","1");del.textContent=T("Точно удалить?");setTimeout(function(){if(del.isConnected){del.removeAttribute("data-armed");del.textContent=T("Удалить")}},3500);return}
      schemes=schemes.filter(function(x){return x.id!==sc.id});delete sbOpen[sc.id];schStore();renderSchemes();
    });
  }
  c.appendChild(btns);
  if(sbOpen[key]){det=detailEl(sc,ev);c.appendChild(det)}
  return c;
}
function schSaveNew(sc,msgEl){
  var m=msgEl?$(msgEl):null;
  if(schemes.length>=SCH_MAX){if(m)m.textContent=TF(T("Можно хранить не больше {0} схем: удалите ненужные."),SCH_MAX);return}
  sc.id=schId();sc.ts=Date.now();schemes.unshift(sc);schStore();track('save_scheme',{formation:sc.form,style:sc.style});
  if(m)m.textContent=T("Схема сохранена во вкладке «Мои схемы».");
  if(curView==="schemes")renderSchemes();
}
function opt(sel,val,txt){var o=document.createElement("option");o.value=val;o.textContent=txt;if(val===sel.getAttribute("data-v"))o.selected=true;sel.appendChild(o)}
function fieldEl(label,child,full){var f=mk("div","sb-f"+(full?" full":""));f.appendChild(mk("span","label",label));f.appendChild(child);return f}
function buildBuilder(){
  var box=$("sBuild");box.textContent="";
  box.appendChild(mk("h2","",sbEditing?T("Изменить схему"):T("Новая схема")));
  var nm=mk("input");nm.type="text";nm.id="sName";nm.maxLength=40;nm.value=sb.name;nm.placeholder=T("Например: контратаки на выезде");
  nm.setAttribute("aria-label",T("Название схемы"));
  nm.addEventListener("input",function(){sb.name=nm.value;});
  box.appendChild(fieldEl(T("Название"),nm,true));
  var g=mk("div","sb-g");
  function sel(id,items,val,fn){var s=mk("select");s.id=id;s.setAttribute("data-v",val);items.forEach(function(i){opt(s,i[0],i[1])});s.value=val;s.addEventListener("change",function(){fn(s.value)});return s}
  g.appendChild(fieldEl(T("Уровень лиги"),sel("sLeague",LG_ORDER.map(function(k){return[k,LG[k].n]}),sb.league,function(v){sb.league=v;liveEval()})));
  g.appendChild(fieldEl(T("Позиция в таблице"),sel("sPos",PS_ORDER.map(function(k){return[k,PS[k].n]}),sb.pos,function(v){sb.pos=v;liveEval()})));
  g.appendChild(fieldEl(T("Стиль игры"),sel("sStyle",Object.keys(S).map(function(k){return[k,S[k].n]}),sb.style,function(v){sb.style=v;sb.roles=defRoles(sb.style,sb.form);buildRoles();liveEval()}),true));
  g.appendChild(fieldEl(T("Схема"),sel("sForm",Object.keys(F).map(function(k){return[k,F[k].n]}),sb.form,function(v){sb.form=v;sb.roles=defRoles(sb.style,sb.form);buildRoles();liveEval()}),true));
  box.appendChild(g);
  box.appendChild(mk("span","label sb-lb",T("Роли по позициям")));
  box.appendChild(mk("div","sb-roles")).id="sRoles";
  var live=mk("div","sb-live");live.id="sLive";live.setAttribute("aria-live","polite");box.appendChild(live);
  var bt=mk("div","sc-btns");
  function btn(txt,cls,fn){var b=mk("button","btn "+(cls||""),txt);b.type="button";b.addEventListener("click",fn);bt.appendChild(b)}
  btn(sbEditing?T("Сохранить изменения"):T("Сохранить схему"),"primary",function(){
    var sc=schNorm(schCopy(sb,{name:(sb.name||"").trim()}));if(!sc)return;
    if(sbEditing){var i=schemes.map(function(x){return x.id}).indexOf(sbEditing);if(i>=0){sc.id=sbEditing;sc.ts=Date.now();schemes[i]=sc}schStore();$("sMsg").textContent=T("Изменения сохранены.");sbEditing=null;sb=schCopy(fromCurrent(),{});renderSchemes();return}
    schSaveNew(sc,"sMsg");sb.name="";var n=$("sName");if(n)n.value="";
  });
  btn(T("Взять схему с экрана «Тактика»"),"",function(){sbEditing=null;sb=fromCurrent();buildBuilder()});
  btn(T("Сбросить роли по стилю"),"",function(){sb.roles=defRoles(sb.style,sb.form);buildRoles();liveEval()});
  if(sbEditing)btn(T("Отмена"),"",function(){sbEditing=null;sb=fromCurrent();buildBuilder()});
  box.appendChild(bt);
  var msg=mk("p","note");msg.id="sMsg";msg.setAttribute("aria-live","polite");box.appendChild(msg);
  buildRoles();liveEval();
}
function buildRoles(){
  var box=$("sRoles");if(!box)return;box.textContent="";
  slotList(sb.form).forEach(function(s){
    var r=mk("div","sb-r"),b=mk("b","",POS[s.type][0]);b.title=POS[s.type][1];r.appendChild(b);
    var se=mk("select");se.setAttribute("aria-label",POS[s.type][1]+" "+(s.i+1));
    ALT[s.type].forEach(function(id){var o=document.createElement("option");o.value=id;o.textContent=R[id].n+" ("+DUTY_N[DUTY[id]||"s"]+")";se.appendChild(o)});
    se.value=sb.roles[s.i];
    se.addEventListener("change",function(){sb.roles[s.i]=se.value;liveEval()});
    r.appendChild(se);box.appendChild(r);
  });
}
function liveEval(){
  var live=$("sLive");if(!live)return;live.textContent="";
  var sc=schNorm(sb);if(!sc)return;var ev=evalScheme(sc);
  live.appendChild(ringEl(ev.total));
  var t=mk("div");t.appendChild(mk("b","",T("Предварительная оценка")));t.appendChild(mk("p","sc-v",ev.verdict));live.appendChild(t);
}
function renderSchemes(){
  if(!sb)sb=fromCurrent();
  buildBuilder();
  var cur=$("sCur");cur.textContent="";cur.appendChild(cardEl(fromCurrent(),{cur:true,msg:"sCurMsg"}));
  var l=$("sList");l.textContent="";
  $("sCount").textContent=schemes.length?TF(T("Сохранено: {0}"),schemes.length):"";
  if(!schemes.length){var e=mk("div","panel sc-empty");e.appendChild(mk("h3","",T("Пока нет сохранённых схем")));e.appendChild(mk("p","",T("Соберите схему слева или сохраните ту, что сейчас открыта на экране «Тактика». Для каждой схемы я посчитаю оценку и подскажу, что исправить.")));l.appendChild(e)}
  schemes.forEach(function(sc){l.appendChild(cardEl(sc,{}))});
}
function schExport(){
  var txt=JSON.stringify({app:"fm27-tactix",v:1,schemes:schemes},null,1),ok=false;
  try{var b=new Blob([txt],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="my-fm27-schemes.json";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);ok=true}catch(e){}
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){},function(){})}catch(e){}
  $("sIoMsg").textContent=ok?T("Файл со схемами скачивается. Копия также отправлена в буфер обмена."):T("Не удалось скачать файл.");
}
function schImport(file){
  var m=$("sIoMsg"),fr=new FileReader();
  fr.onload=function(){
    try{
      var d=JSON.parse(String(fr.result)),a=Array.isArray(d)?d:(d&&d.schemes),n=0;
      if(!Array.isArray(a))throw 0;
      a.map(schNorm).filter(Boolean).forEach(function(sc){if(schemes.length<SCH_MAX){sc.id=schId();schemes.push(sc);n++}});
      schStore();renderSchemes();$("sIoMsg").textContent=TF(T("Импортировано схем: {0}."),n);
    }catch(e){m.textContent=T("Не удалось прочитать файл: нужен файл, скачанный из этой вкладки.")}
  };
  fr.onerror=function(){m.textContent=T("Не удалось прочитать файл: нужен файл, скачанный из этой вкладки.")};
  fr.readAsText(file);
}
schLoad();
$("sExport").addEventListener("click",schExport);
$("sImport").addEventListener("change",function(e){var f=e.target.files&&e.target.files[0];if(f)schImport(f);e.target.value=""});
$("saveScheme").addEventListener("click",function(){schSaveNew(fromCurrent(),"saveMsg")});



route(true);
/* данные интерфейса переводятся на месте из русского снимка */
var DSNAP={};
function snapData(){var o={A:A,GROUPS:GROUPS,R:R,POS:POS,F:F,TGROUPS:TGROUPS,TRAITS:TRAITS,S:S,FINFO:FINFO,LG:LG,PS:PS,DUTY_N:DUTY_N,LU_G:LU_G,FV_TXT:FV_TXT,GRP:GRP,GNOTE:GNOTE,RAD_L:RAD_L,GUIDE_CATS:GUIDE_CATS,GUIDE_TAG:GUIDE_TAG,GUIDES:GUIDES};for(var k in o)DSNAP[k]=JSON.parse(JSON.stringify(o[k]))}
function trInto(dst,src){
  for(var k in src){var v=src[k];
    if(typeof v==="string")dst[k]=T(v);
    else if(v&&typeof v==="object")trInto(dst[k],v);
  }
}
function applyData(){trInto(A,DSNAP.A);trInto(GROUPS,DSNAP.GROUPS);trInto(R,DSNAP.R);trInto(POS,DSNAP.POS);trInto(F,DSNAP.F);trInto(TGROUPS,DSNAP.TGROUPS);trInto(TRAITS,DSNAP.TRAITS);trInto(S,DSNAP.S);trInto(FINFO,DSNAP.FINFO);trInto(LG,DSNAP.LG);trInto(PS,DSNAP.PS);trInto(DUTY_N,DSNAP.DUTY_N);trInto(LU_G,DSNAP.LU_G);trInto(FV_TXT,DSNAP.FV_TXT);trInto(GRP,DSNAP.GRP);trInto(GNOTE,DSNAP.GNOTE);trInto(RAD_L,DSNAP.RAD_L);trInto(GUIDE_CATS,DSNAP.GUIDE_CATS);trInto(GUIDE_TAG,DSNAP.GUIDE_TAG);trInto(GUIDES,DSNAP.GUIDES);}
function syncSwitch(){
  var sw=$("lang");if(!sw)return;
  var idx=0;Array.prototype.forEach.call(sw.querySelectorAll("button"),function(b,i){var on=b.getAttribute("data-lang")===LANG;b.setAttribute("aria-pressed",String(on));if(on)idx=i});
  sw.style.setProperty("--li",idx);
}
function applyLang(){
  applyData();applyStatic();document.documentElement.lang=LANG;document.title=T("Тактик FM27");
  Array.prototype.forEach.call(document.querySelectorAll("#radarGrid text.rl"),function(t,i){if(RAD_L[i])t.textContent=RAD_L[i]});
  renderLevel();buildFit();renderAll();
  if(curView==="guides")renderGuides();
  if(curView==="schemes")renderSchemes();
  syncSwitch();
}
function setLang(l){
  if(l===LANG||!I18N[l]&&l!=="ru")return;
  LANG=l;try{localStorage.setItem("fm27-lang",l)}catch(e){}track('change_language',{language:l});
  applyLang();
}
Array.prototype.forEach.call(document.querySelectorAll("#lang button"),function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-lang"))})});
snapData();
syncSwitch();
if(LANG!=="ru")applyLang();
})();
