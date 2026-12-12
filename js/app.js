(function(){
"use strict";
/* ---------- языки: единый словарь переводов ---------- */
/* Ключ — исходная русская строка, значение — перевод. Чтобы добавить язык, допишите объект рядом с «en» и строку в LANGS. */
var LANGS=[["ru","RU"],["en","EN"]];
var I18N={en:{
"Ускорение":"Acceleration",
"Скорость":"Pace",
"Ловкость":"Agility",
"Равновесие":"Balance",
"Прыжок":"Jumping Reach",
"Выносливость":"Stamina",
"Сила":"Strength",
"Техника":"Technique",
"Дриблинг":"Dribbling",
"Завершение":"Finishing",
"Первое касание":"First Touch",
"Игра головой":"Heading",
"Опека":"Marking",
"Пас":"Passing",
"Отбор мяча":"Tackling",
"Навесы":"Crossing",
"Дальние удары":"Long Shots",
"Агрессия":"Aggression",
"Предвидение":"Anticipation",
"Храбрость":"Bravery",
"Хладнокровие":"Composure",
"Концентрация":"Concentration",
"Принятие решений":"Decisions",
"Решительность":"Determination",
"Креативность":"Flair",
"Игра без мяча":"Off the Ball",
"Выбор позиции":"Positioning",
"Командная работа":"Teamwork",
"Видение":"Vision",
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
"Вратарь-свипер":"Sweeper Keeper",
"Играет высоко, подчищает пространство за линией защиты и начинает атаки точным пасом.":"Plays high, clears space behind the defence and starts attacks with an accurate pass.",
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
"Трудолюбие и командная работа":"Work rate and teamwork",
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
"Вратарь-свипер страхует пространство за спиной защиты.":"A sweeper keeper covers the space behind the defence.",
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
"Состав уровня Чемпионшипа без технарей.":"A Championship-level squad with no technicians.",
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
"Премьер-лига":"Premier League",
"Ключевые позиции требуют игроков высокого уровня, дешёвые заплатки там заметно проваливаются.":"Key positions need top-level players, cheap stopgaps there fail visibly.",
"Чемпионшип":"Championship",
"46 туров и плотный календарь: ценятся выносливость и физика, баланс важнее звёздности.":"46 matches and a busy calendar: stamina and physique are valued, balance matters more than star power.",
"Первая лига":"League One",
"Физика и игра в воздухе решают больше техники, берите крепких и опытных игроков.":"Physique and aerial play matter more than technique, sign strong, experienced players.",
"Вторая лига":"League Two",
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
"Моды и аддоны":"Mods and add-ons",
"Выберите стиль игры, и страница соберёт схемы, роли на каждой позиции и атрибуты для поиска игроков под эти роли.":"Pick a playing style and the page builds formations, roles for every position and the attributes to scout for those roles.",
"Лига":"League",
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
"Сезон в Чемпионшипе: 46 матчей лиги, в Кубке Англии и Кубке лиги минимум по одному матчу (итого от 48), плей-офф добавляет 2–3 матча, а при глубоком пути в кубках набегает 55–60 игр. Универсальные игроки, закрывающие несколько позиций, позволяют держать состав меньше.":"A Championship season is 46 league matches, at least one match each in the FA Cup and the League Cup (48 in total), 2-3 more in the play-offs, and a deep cup run pushes it to 55-60 games. Versatile players who cover several positions let you keep a smaller squad.",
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
"Моды обновляются после патчей игры, поэтому перед установкой сверьте версию мода с вашей версией FM27 на странице автора. Список составлен по обзору сообщества, это не проверенный каталог.":"Mods get updated after game patches, so before installing check the mod's version against your FM27 version on the author's page. The list is compiled from a community review and is not a verified catalogue.",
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
"Список для поиска — кнопка «Скопировать список атрибутов» переносит пороги в поиск игроков в игре.":"Search list — the Copy attribute list button carries the thresholds over into the player search in the game.",
"Отчёт скаута — после находки откройте его: в FM27 он показывает, подходит ли игрок вашей системе.":"Scout report — once you find someone, open it: in FM27 it shows whether the player suits your system.",
"Проверка игрока перед покупкой":"Checking a player before you buy",
"Блок «Подходит ли игрок?» — выберите позицию и роль, впишите ключевые атрибуты, и вердикт скажет, проходит ли игрок планку вашего уровня.":"The Is the player a fit? block — pick the position and role, enter the key attributes and the verdict says whether the player passes the bar for your level.",
"Почти подходит — если не хватает одного пункта по одному атрибуту, игрока можно рассмотреть, когда лучшего варианта нет. Если же MUST HAVE ниже порога, вердикт строже.":"Almost fits — if one attribute is short by one point, the player can be considered when there is no better option. If a MUST HAVE is below the threshold, the verdict is stricter.",
"Лучшая роль — чем больше атрибутов введено, тем точнее приложение выберет роль. Пустые поля считаются средними (10), и точность падает.":"Best role — the more attributes you enter, the more accurately the app picks a role. Empty fields count as average (10) and accuracy drops.",
"Другая роль — если игрок лучше подходит другой роли на этой позиции, подумайте, есть ли она в вашей схеме.":"Another role — if the player suits another role at this position better, think about whether your formation has it.",
"Глубина состава и календарь":"Squad depth and the calendar",
"Чемпионшип — 46 матчей лиги, минимум по одному матчу в кубках, итого от 48. С плей-офф это 50–51, а при долгом пути в кубках 55–60.":"Championship — 46 league matches, at least one match in each cup, 48 in total at minimum. With the play-offs that is 50-51, and with a long cup run 55-60.",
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
"Для модов на BepInEx 6 сначала установите BepInEx 6 и один раз запустите игру.":"For BepInEx 6 mods, install BepInEx 6 first and run the game once.",
"Если что-то сломалось, в Steam используйте «Проверить целостность файлов игры», чтобы вернуть оригинальные файлы.":"If something breaks, use Verify integrity of game files in Steam to restore the original files.",
"Скины, заменяющие файлы игры, конфликтуют друг с другом. Не запускайте два сразу, не вернув оригиналы.":"Skins that replace game files conflict with each other. Do not run two at once without restoring the originals.",
"Живые редакторы записывают изменения навсегда после сохранения. Всегда делайте копию сохранения.":"Live editors write changes permanently after saving. Always keep a copy of the save.",
"Инструменты скаутинга (Moleman, Genie Scout) показывают скрытую информацию и ломают реалистичную карьеру, где вы ищете игроков сами.":"Scouting tools (Moleman, Genie Scout) show hidden information and spoil a realistic career where you scout players yourself.",
"Неподписанные программы могут вызвать предупреждение системы. Проверьте автора и хеш файла, прежде чем обходить предупреждение.":"Unsigned programs can trigger a system warning. Check the author and the file hash before bypassing a warning.",
"После обновления игры проверьте версию каждого мода заново.":"After a game update, check the version of every mod again.",
"Тактик FM27":"Tactix FM27","Нужно ещё {0}":"Need {0} more",
"Хватит, можно +{0}":"Enough, up to +{0}",
"Лишних: {0}":"Surplus: {0}",
"Ниже минимума: {0} {1}":"Below minimum: {0} {1}",
"Для схемы {0}: {1}–{2} взрослых игроков и 3–4 молодых из академии. Нагрузка {3}.":"For {0}: {1}–{2} senior players plus 3–4 academy youngsters. Workload {3}."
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
  acc:"Ускорение",pace:"Скорость",agi:"Ловкость",bal:"Равновесие",jump:"Прыжок",stam:"Выносливость",str:"Сила",
  tech:"Техника",drib:"Дриблинг",fin:"Завершение",first:"Первое касание",head:"Игра головой",mark:"Опека",pass:"Пас",tackle:"Отбор мяча",cross:"Навесы",long:"Дальние удары",
  agg:"Агрессия",ant:"Предвидение",bra:"Храбрость",comp:"Хладнокровие",conc:"Концентрация",dec:"Принятие решений",det:"Решительность",flair:"Креативность",off:"Игра без мяча",pos:"Выбор позиции",team:"Командная работа",vis:"Видение",work:"Работоспособность",
  refl:"Рефлексы",hand:"Игра руками",aer:"Игра в воздухе",cmd:"Командование штрафной",kick:"Игра ногами",oneon:"Один на один",rush:"Выходы"
};
var GROUPS=[
  ["Физика",["acc","pace","agi","bal","jump","stam","str"]],
  ["Техника",["tech","drib","fin","first","head","mark","pass","tackle","cross","long"]],
  ["Ментальные",["agg","ant","bra","comp","conc","dec","det","flair","off","pos","team","vis","work"]],
  ["Вратарские",["refl","hand","aer","cmd","kick","oneon","rush"]]
];
var R={
  gk:{n:"Вратарь",s:"Вратарь",d:"Надёжный вратарь, который держит ворота и выходит на подачи, когда это нужно.",k:{refl:3,hand:3,pos:3,aer:2,cmd:2,oneon:2,conc:2,dec:1}},
  gk_sweep:{n:"Вратарь-свипер",s:"Вратарь-свипер",d:"Играет высоко, подчищает пространство за линией защиты и начинает атаки точным пасом.",k:{rush:3,kick:3,dec:3,ant:3,refl:3,pass:2,hand:2,pos:2,comp:2,pace:1,acc:1}},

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
  GK:["gk","gk_sweep"],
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
  "532":{n:"5-3-2",s:[["GK",50,92],["WB",14,56],["DC",26,74],["DC",50,74],["DC",74,74],["WB",86,56],["CM",26,40],["CM",50,40],["CM",74,40],["ST",36,16],["ST",64,16]]}
};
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
  ["composure","Хладнокровие","mind"],["underPress","Умение играть под прессингом","mind"],["workRate","Трудолюбие и командная работа","mind"],
  ["decisions","Принятие решений и позиционная игра","mind"],["leaders","Опыт и лидерские качества","mind"]
];
var AFF={
  fastWings:{"433":2,"4231":1,"442":1},
  fastST:{"442":2,"433":1,"4231":1},
  targetMan:{"442":2,"442d":1,"532":1},
  creativeMid:{"442d":2,"4231":2,"433":1},
  strongDM:{"4141":2,"4231":2,"433":1},
  goodFB:{"532":2,"433":1,"442":1},
  threeCB:{"532":3},
  fastDef:{"433":1,"4231":1},
  stamina:{"442d":2,"433":1,"4141":1},
  strong:{"532":1,"442":1,"4141":1},
  aerial:{"442":2,"532":1,"442d":1},
  techPass:{"433":1,"4231":1,"442d":1,"4141":1},
  dribbler:{"433":2,"4231":1},
  crosser:{"442":2,"532":1,"4231":1},
  setPieces:{"442d":1,"442":1},
  tackler:{"4141":2,"532":1,"433":1},
  ballGK:{"433":1,"4231":1,"442d":1},
  finisher:{"442":1,"4231":1},
  pressFW:{"433":1,"442":1,"4231":1},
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
  possession:{n:"Владение под контролем",forms:["4231","442d","433"],
    tag:["Взять под контроль ход матча.","Спокойствие в атаке."],
    d:"Играем в короткий пас, строим атаки от обороны и держим мяч. Нужна техничная защита и полузащита.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk_sweep"],DC:["dc_bpd","dc_bpd","dc_bpd"],FB:["fb_inv","fb_wb"],DM:["dm_regista","dm_anchor"],CM:["cm_playmaker","cm_b2b","cm_support"],WM:["w_invert","w_invert"],W:["w_invert","inside_forward"],AM:["am_playmaker"],ST:["st_dlf","st_complete"]},
    tips:["Короткие передачи, низкий или средний темп, терпеливое построение.","Защитники и вратарь должны хорошо играть ногами.","Узкую игру компенсируют латерали, иначе соперник закроет центр.","Против низкого блока добавьте игрока на подключение из глубины."],
    cons:["Много передач в своей трети: ошибка защитника сразу даёт шанс сопернику.","Медленное построение: против глубокого низкого блока атаки застревают.","Нужны техничные и спокойные игроки, слабые исполнители ломают игру."],
    avoid:["Слабые центральные защитники и вратарь без игры ногами.","Состав из физических игроков без техники.","Нужно срочно отыгрываться в конце матча: темп слишком низкий."]},
  gegen:{n:"Контрпрессинг",forms:["433","4231","4141"],
    tag:["Крайне агрессивный прессинг.","Атаковать быстро и интенсивно."],
    d:"Высокая линия, давление на мяч сразу после потери и быстрое возвращение. Нужна выносливость во всём составе.",
    roles:{WB:["fb_wb","fb_wb"],GK:["gk_sweep"],DC:["dc_bpd","dc_stopper"],FB:["fb_wb","fb_wb"],DM:["dm_ball_winner"],CM:["cm_b2b","cm_b2b","cm_support"],WM:["wm_support","wm_support"],W:["inside_forward","w_att"],AM:["am_shadow"],ST:["st_press","st_complete"]},
    tips:["Высокая линия обороны и высокий прессинг, сразу после потери мяча давим.","Вратарь-свипер страхует пространство за спиной защиты.","Следите за выносливостью: 3-4 игрока с высокой работоспособностью обязательны.","Ротация обязательна, иначе к концу матча прессинг сломается."],
    cons:["Очень большая нагрузка: игроки быстро устают и чаще получают травмы.","Если прессинг обойдут, за спиной остаётся много свободного места.","Высокая линия уязвима для длинных передач за спину."],
    avoid:["Плотный календарь 55–60 матчей без ротации.","Медленные центральные защитники.","Состав с низкой выносливостью и работоспособностью."]},
  tiki:{n:"Тики-така",forms:["433","4231","442d"],
    tag:["Доминирование во владении мячом.","Комбинационный футбол."],
    d:"Много коротких комбинаций, команда прижимает соперника и играет в быстрый пас. Самый требовательный к технике стиль.",
    roles:{WB:["fb_inv","fb_pm"],GK:["gk_sweep"],DC:["dc_bpd","dc_bpd","dc_bpd"],FB:["fb_inv","fb_pm"],DM:["dm_regista","dm_roam"],CM:["cm_playmaker","cm_carr","cm_playmaker"],WM:["w_invert","pm_free"],W:["w_invert","inside_forward"],AM:["am_playmaker","am_trq"],ST:["st_f9","st_dlf"]},
    tips:["Очень короткие передачи и частая смена позиций.","Каждый игрок должен уметь принять и отдать мяч под давлением.","Ложная девятка и плеймейкеры дают преимущество в центре.","После потери мяча сразу давите, иначе контратаки опасны."],
    cons:["Нужны очень техничные игроки во всех линиях.","Потеря мяча в центре ведёт к опасным контратакам.","Мало ширины: соперник закрывает центр и ждёт."],
    avoid:["Состав уровня Чемпионшипа без технарей.","Против глубокого блока с быстрыми контратаками.","В составе нет ни одного плеймейкера."]},
  vtiki:{n:"Вертикальная «Тики-така»",forms:["4231","433","442d"],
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
  fcounter:{n:"Подвижная контратака",forms:["442","4231","4141"],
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
  "442":{cons:["В центре всего два полузащитника: соперник с тремя в центре перегружает.","Нападающим мало поддержки, если не работают фланги."],avoid:["Против схем с тремя в центре (4-3-3, 4-2-3-1).","Нет двух хороших нападающих."]},
  "442d":{cons:["Фланги без вингеров, фланговые защитники остаются одни.","Опорный должен закрывать всю зону перед защитой."],avoid:["Нет сильного опорного полузащитника.","Соперник играет широко и забрасывает навесы."]},
  "4231":{cons:["Один нападающий впереди часто остаётся в одиночестве.","Два опорных ограничивают подключение к атаке."],avoid:["Нет сильного одинокого форварда.","Слабые вингеры и некому создавать моменты."]},
  "433":{cons:["Один опорный легко перегружается соперником.","Вингеры и нападающий уязвимы против плотной обороны."],avoid:["Нет сильного опорного полузащитника.","Мало быстрых вингеров."]},
  "4141":{cons:["Единственный нападающий изолирован.","Мало игроков в атаке без подключения вингеров."],avoid:["Нужно много забивать.","Нет универсального форварда."]},
  "532":{cons:["Латерали быстро устают: нужны двое выносливых.","Всего два нападающих и мало атакующих сил."],avoid:["Нужно владеть мячом и атаковать позиционно.","Нет трёх надёжных центральных защитников и выносливых латералей."]}
};

/* ---------- уровень клуба: лига и позиция в таблице ---------- */
var LG={pl:{n:"Премьер-лига",base:13,note:"Ключевые позиции требуют игроков высокого уровня, дешёвые заплатки там заметно проваливаются."},
  ch:{n:"Чемпионшип",base:11,note:"46 туров и плотный календарь: ценятся выносливость и физика, баланс важнее звёздности."},
  l1:{n:"Первая лига",base:9,note:"Физика и игра в воздухе решают больше техники, берите крепких и опытных игроков."},
  l2:{n:"Вторая лига",base:7,note:"Бюджет мал: ищите свободных агентов и универсалов, сложная техника редко окупается."}};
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
var st={league:"ch",pos:"top",fp:"",fr:"",fv:{},style:"possession",form:"4231",traits:[],tmore:false,over:{},sel:0,load:"normal",have:{}};
try{var raw=localStorage.getItem("fm27-tactician");if(raw){var p=JSON.parse(raw);if(p&&typeof p==="object"){for(var k in st){if(p[k]!==undefined)st[k]=p[k]}}}}catch(e){}
try{var op=JSON.parse(localStorage.getItem("fm27-tactician")||"null");if(op&&!op.league&&op.tier){var mp={"11":["ch","bot"],"13":["pl","mid"],"15":["pl","top"]}[op.tier];if(mp){st.league=mp[0];st.pos=mp[1]}}}catch(e){}
if(!LG[st.league])st.league="ch";
if(!PS[st.pos])st.pos="mid";
if(!S[st.style])st.style="possession";
if(!F[st.form])st.form="4231";
if(S[st.style].forms.indexOf(st.form)<0)st.form=S[st.style].forms[0];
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
    var def=list[idx%list.length];
    var ov=st.over[st.form+":"+i];
    var role=(ov&&R[ov]&&ALT[t].indexOf(ov)>=0)?ov:def;
    return{i:i,type:t,x:s[1],y:s[2],role:role,def:def,idx:idx};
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
      st.style=id;st.over={};st.sel=0;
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
  if(!st.traits.length){row("mute",[T("Отметьте сильные стороны состава: схемы пересортируются, а на стилях появится метка «подходит составу». Ниже будет видно, чего не хватает выбранному стилю.")]);return}
  var order=sortedForms(),top=order[0];
  if(top.sc>0)row("",[T("Лучшая схема для «"),{t:"b",x:S[st.style].n},"»: ",{t:"b",x:F[top.f].n},top.why.length?" ("+top.why.join(", ")+")":"","."]);
  else row("mute",[T("Для стиля «")+S[st.style].n+T("» отмеченные качества не влияют на выбор схемы.")]);
  var best=STYLE_ORDER.map(function(id){return{id:id,m:styleMatch(id).have.length}}).filter(function(x){return x.m>=2}).sort(function(a,b){return b.m-a.m}).slice(0,3);
  if(best.length)row("",[T("Ваш состав лучше всего подходит стилям: "),{t:"b",x:best.map(function(x){return S[x.id].n}).join(", ")},"."]);
  var m=styleMatch(st.style);
  if(m.need.length){
    row("",[T("Для стиля «"),{t:"b",x:S[st.style].n},T("» важны: "),{t:"span",c:"ok",x:m.have.length?T("есть — ")+m.have.map(tLabel).join(", "):T("пока ничего не отмечено")},m.lack.length?"; ":"."].concat(m.lack.length?[{t:"span",c:"no",x:T("проверьте или докупите — ")+m.lack.map(tLabel).join(", ")},"."]:[]));
  }
}
function renderForms0(){
  var box=$("forms");box.textContent="";var order=sortedForms();var top=order[0].sc>0?order[0].f:null;
  order.forEach(function(o){
    var b=document.createElement("button");b.type="button";b.className="chip";
    b.appendChild(document.createTextNode(F[o.f].n));
    if(o.f===top){var tg=document.createElement("span");tg.className="tag";tg.textContent=T("лучше всего");b.appendChild(tg)}
    b.setAttribute("aria-pressed",String(o.f===st.form));
    b.addEventListener("click",function(){st.form=o.f;st.userForm=true;st.over={};st.sel=0;save();renderAll()});
    box.appendChild(b);
  });
  var cur=order.filter(function(o){return o.f===st.form})[0];
  $("formWhy").textContent=cur&&cur.why.length?T("Подходит вашему составу: ")+cur.why.join(", ")+".":T("Отметьте сильные стороны состава, и порядок схем изменится.");
}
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
  c.appendChild(mkTwo(S0.cons,S0.avoid));
  box.appendChild(c);
}
function renderFormInfo(){
  var box=$("formInfo");box.textContent="";
  var f=FINFO[st.form];if(!f)return;
  var lab=document.createElement("div");lab.className="label";lab.textContent=T("Схема ")+F[st.form].n+T(": риски");box.appendChild(lab);
  box.appendChild(mkTwo(f.cons,f.avoid));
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
var ARCH_OF={gk:"gk",gk_sweep:"sweeper",dc_lib:"sweeper",dc_def:"stopper",dc_stopper:"stopper",dc_bpd:"builder",dc_adv:"builder",dm_half:"builder",dc_wide:"fbdef",fb_def:"fbdef",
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
      b.addEventListener("click",function(){st.sel=parseInt(this.getAttribute("data-i"),10);save();renderPitch();renderPanel();renderLineup()});
      pitch.appendChild(b);
    });
    els=pitch.querySelectorAll(".slot");
  }
  sl.forEach(function(s,i){
    var b=els[i];
    b.style.left=s.x+"%";b.style.top=s.y+"%";
    b.setAttribute("aria-pressed",String(s.i===st.sel));
    b.setAttribute("aria-label",POS[s.type][1]+": "+R[s.role].n);
    b.querySelector(".disc").textContent=POS[s.type][0];
    var rn=b.querySelector(".rn"),txt=R[s.role].s;
    if(rn.textContent!==txt){var had=rn.textContent!=="";rn.textContent=txt;if(had){rn.classList.remove("pop");void rn.offsetWidth;rn.classList.add("pop")}}
  });
  drawArrows(sl);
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
function renderPanel(){
  var sl=slots();var s=sl[st.sel]||sl[0];var box=$("slotPanel");box.textContent="";
  var lab=document.createElement("div");lab.className="label";lab.textContent=POS[s.type][1]+(sl.filter(function(x){return x.type===s.type}).length>1?T(", слот ")+(s.idx+1):"");
  var h=document.createElement("h2");h.textContent=R[s.role].n;h.style.marginTop="4px";
  var d=document.createElement("p");d.style.margin="6px 0 0";d.textContent=R[s.role].d;
  var fld=document.createElement("div");fld.className="field";fld.style.marginTop="12px";
  var l2=document.createElement("label");l2.className="label";l2.htmlFor="roleSel";l2.textContent=T("Сменить роль");
  var sel=document.createElement("select");sel.id="roleSel";
  ALT[s.type].forEach(function(id){var o=document.createElement("option");o.value=id;o.textContent=R[id].n+(id===s.def?T(" (по стилю)"):"");if(id===s.role)o.selected=true;sel.appendChild(o)});
  sel.addEventListener("change",function(){
    if(sel.value===s.def)delete st.over[st.form+":"+s.i];else st.over[st.form+":"+s.i]=sel.value;
    save();renderPitch();renderPanel();renderLineup();renderFit();
  });
  fld.appendChild(l2);fld.appendChild(sel);
  var l3=document.createElement("div");l3.className="label";l3.style.marginTop="18px";l3.textContent=T("Что искать у игрока");
  var ks=keyAttrs(s.role),key=keysOrd(s.role).map(function(a){return{a:a,w:3}}),sec=ks.filter(function(x){return x.w<3});
  var groups=document.createElement("div");groups.className="ags";
  groups.appendChild(attrGroup(T("Ключевые"),T("порог для уровня клуба"),key,"key",s.role));
  if(sec.length)groups.appendChild(attrGroup(T("Второстепенные"),T("можно подтянуть тренировками"),sec,"sec",s.role));
  var tip=document.createElement("div");tip.className="tip-card";
  var th=document.createElement("div");th.className="tip-h";th.textContent=T("Совет скаута");
  var tp=document.createElement("p");tp.textContent=T("Берите игроков, у которых все ключевые атрибуты не ниже порога. Второстепенные можно подтянуть тренировками, поэтому по ним допустимо небольшое отставание.");
  var row=document.createElement("div");row.className="row";row.style.marginTop="10px";
  var cb=document.createElement("button");cb.type="button";cb.className="btn primary";cb.textContent=T("Скопировать список атрибутов");
  var msg=document.createElement("span");msg.className="note";msg.setAttribute("role","status");
  cb.addEventListener("click",function(){copyText(listText(s),function(ok){msg.textContent=ok?T("Скопировано"):T("Не удалось скопировать, выделите текст вручную")})});
  row.appendChild(cb);row.appendChild(msg);
  tip.appendChild(th);tip.appendChild(tp);tip.appendChild(row);
  box.appendChild(lab);box.appendChild(h);box.appendChild(d);box.appendChild(fld);box.appendChild(l3);box.appendChild(groups);box.appendChild(tip);
  box.classList.remove("swap");void box.offsetWidth;box.classList.add("swap");
}
var DUTY={gk:"d",gk_sweep:"s",dc_def:"d",dc_stopper:"d",dc_bpd:"s",dc_wide:"s",dc_adv:"a",dc_lib:"s",fb_def:"d",fb_ins:"s",fb_wb:"a",fb_inv:"s",fb_pm:"s",wb_comp:"a",dm_anchor:"d",dm_regista:"s",dm_roam:"s",dm_half:"d",dm_ball_winner:"d",cm_b2b:"s",cm_support:"s",cm_carr:"s",cm_playmaker:"s",cm_att:"a",cm_pen:"a",am_playmaker:"s",am_trq:"a",am_shadow:"a",wm_support:"s",w_att:"a",w_invert:"s",pm_free:"s",inside_forward:"a",wf:"a",st_adv:"a",st_pen:"a",st_dlf:"s",st_target:"s",st_poacher:"a",st_f9:"s",st_complete:"a",st_press:"a"};
var DUTY_N={a:"Атака",s:"Поддержка",d:"Оборона"};
var LU_G=[["gk","Вратарь",["GK"]],["def","Оборона",["DC","FB","WB"]],["mid","Полузащита",["DM","CM","WM"]],["att","Атака",["W","AM","ST"]]];
function hlSlot(i,on){var e=$("pitch").querySelectorAll(".slot")[i];if(e)e.classList.toggle("hl",on)}
function renderLineup(){
  var body=$("lineupBody");body.textContent="";
  var sl=slots();
  LU_G.forEach(function(g){
    var list=sl.filter(function(s){return g[2].indexOf(s.type)>=0});
    if(!list.length)return;
    var box=document.createElement("div");box.className="lu-g";box.setAttribute("data-g",g[0]);
    var h=document.createElement("div");h.className="lu-h";h.textContent=g[1];box.appendChild(h);
    list.forEach(function(s){
      var c=document.createElement("button");c.type="button";c.className="lu-c";c.setAttribute("data-i",s.i);c.setAttribute("aria-selected",String(s.i===st.sel));
      var b=document.createElement("span");b.className="lu-b";b.textContent=POS[s.type][0];b.title=POS[s.type][1];
      var m=document.createElement("span");m.className="lu-m";
      var n=document.createElement("span");n.className="lu-n";n.textContent=R[s.role].n;
      var d=DUTY[s.role]||"s",t=document.createElement("span");t.className="lu-t";t.setAttribute("data-d",d);t.textContent=DUTY_N[d];
      m.appendChild(n);m.appendChild(t);
      var a=document.createElement("span");a.className="lu-a";
      keysOrd(s.role).slice(0,3).forEach(function(k){
        var e=document.createElement("span");e.appendChild(document.createTextNode((isMust(s.role,k)?"★ ":"")+A[k]+" "));
        if(isMust(s.role,k))e.title="MUST HAVE";
        var v=document.createElement("b");v.textContent="≥ "+thrFor(s.role,k);e.appendChild(v);a.appendChild(e);
      });
      c.appendChild(b);c.appendChild(m);c.appendChild(a);
      c.addEventListener("mouseenter",function(){hlSlot(s.i,true)});
      c.addEventListener("mouseleave",function(){hlSlot(s.i,false)});
      c.addEventListener("focus",function(){hlSlot(s.i,true)});
      c.addEventListener("blur",function(){hlSlot(s.i,false)});
      c.addEventListener("click",function(){
        st.sel=s.i;save();renderPitch();renderPanel();renderLineup();
        var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        $("pitch").scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"});
      });
      box.appendChild(c);
    });
    body.appendChild(box);
  });
}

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
  ["442","442d","433","4231","4141","532"].forEach(function(f){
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
var decoBase=[],scP=0,scRaf=0,scTimer=0,NSV="http://www.w3.org/2000/svg",radCur=[0,0,0,0,0,0,0],radRaf=0,decoBuilt=false;
function svgEl(n,a){var e=document.createElementNS(NSV,n);for(var k in a)e.setAttribute(k,a[k]);return e}
function radPt(i,v){var a=-Math.PI/2+i*2*Math.PI/7,r=78*v;return[120+Math.cos(a)*r,128+Math.sin(a)*r]}
function radDraw(vals){
  $("radarPoly").setAttribute("points",vals.map(function(v,i){var q=radPt(i,v);return q[0].toFixed(1)+","+q[1].toFixed(1)}).join(" "));
  var ds=$("radarDots").children;vals.forEach(function(v,i){var q=radPt(i,v);ds[i].setAttribute("cx",q[0]);ds[i].setAttribute("cy",q[1])});
}
function buildDeco(){
  var g=$("decoDots");
  for(var i=0;i<11;i++){
    var d=svgEl("g",{"class":"d"});
    d.appendChild(svgEl("line",{"class":"push",x1:0,y1:-7,x2:0,y2:-22}));
    var c=svgEl("circle",{"class":"bob",r:4.6});
    c.style.setProperty("--bx",(((i*37)%7)-3)*0.8+"px");c.style.setProperty("--by",(((i*53)%7)-3)*0.8+"px");
    c.style.animationDelay=(-i*0.37)+"s";
    d.appendChild(c);g.appendChild(d);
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
  var ds=$("decoDots").children;
  decoBase.forEach(function(b,i){
    var X=100+(b[0]-100)*(1+.1*scP),Y=b[1]*(1-.1*scP)-22*scP;
    X=Math.max(8,Math.min(192,X));Y=Math.max(10,Math.min(292,Y));
    ds[i].style.transform="translate("+X.toFixed(1)+"px,"+Y.toFixed(1)+"px)";
  });
}
function scrollMotion(){
  scRaf=0;
  var L=document.querySelector(".deco-l"),R=document.querySelector(".deco-r");
  if(!L||window.innerWidth<1480||!decoBuilt)return;
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  var y=window.scrollY||document.documentElement.scrollTop||0,max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
  var p=Math.max(0,Math.min(1,y/max));scP=p;
  L.style.setProperty("--py",((.5-p)*80).toFixed(1)+"px");
  R.style.setProperty("--py",((p-.5)*60).toFixed(1)+"px");
  $("decoPitch").style.setProperty("--td",".35s");decoPhase();
  $("radarRings").setAttribute("transform","rotate("+(p*30).toFixed(1)+" 120 128)");
  R.classList.add("sc");clearTimeout(scTimer);scTimer=setTimeout(function(){R.classList.remove("sc")},260);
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
  $("decoCapR").textContent=T("Профиль стиля");
  var target=RAD_V[st.style]||RAD_V.possession,from=radCur.slice();
  cancelAnimationFrame(radRaf);
  if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches){radCur=target.slice();radDraw(radCur);return}
  var t0=null;
  function step(t){if(t0===null)t0=t;var k=Math.min(1,(t-t0)/800),e=1-Math.pow(1-k,3);
    radCur=target.map(function(v,i){return from[i]+(v-from[i])*e});radDraw(radCur);
    if(k<1)radRaf=requestAnimationFrame(step)}
  radRaf=requestAnimationFrame(step);
}
/* ---------- запуск ---------- */
function renderAll(){renderStyles();renderTraits();renderForms();renderPitch();renderPanel();renderLineup();renderDepth();renderFit();updateDeco()}
function renderLevel(){
  function fill(id,order,map,key){
    var box=$(id);box.textContent="";
    order.forEach(function(k){
      var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=map[k].n;
      b.setAttribute("aria-pressed",String(st[key]===k));
      b.addEventListener("click",function(){
        if(st[key]===k)return;st[key]=k;save();renderLevel();renderStyles();renderPanel();renderLineup();buildFit();renderFit();
      });
      box.appendChild(b);
    });
  }
  fill("lvLeague",LG_ORDER,LG,"league");fill("lvPos",PS_ORDER,PS,"pos");
  var pk=peakVal();$("tierBadge").textContent=T("Планка: главные навыки от ")+pk+T(", остальные ключевые ")+(pk-2)+"–"+(pk-1)+T(", второстепенные ")+(pk-4)+"–"+(pk-3);
  var h=$("lvlHint");h.textContent="";
  var names=recStyles().map(function(id){return S[id].n}).join(", ");
  var l1=document.createElement("span");l1.appendChild(document.createTextNode(LG[st.league].note+" "+PS[st.pos].note+" "));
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
/* ---------- разделы: Тактика, Гайды и советы, Моды и аддоны ---------- */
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
  "Список для поиска — кнопка «Скопировать список атрибутов» переносит пороги в поиск игроков в игре.",
  "Отчёт скаута — после находки откройте его: в FM27 он показывает, подходит ли игрок вашей системе."]},
 {c:"scout",t:"Проверка игрока перед покупкой",l:[
  "Блок «Подходит ли игрок?» — выберите позицию и роль, впишите ключевые атрибуты, и вердикт скажет, проходит ли игрок планку вашего уровня.",
  "Почти подходит — если не хватает одного пункта по одному атрибуту, игрока можно рассмотреть, когда лучшего варианта нет. Если же MUST HAVE ниже порога, вердикт строже.",
  "Лучшая роль — чем больше атрибутов введено, тем точнее приложение выберет роль. Пустые поля считаются средними (10), и точность падает.",
  "Другая роль — если игрок лучше подходит другой роли на этой позиции, подумайте, есть ли она в вашей схеме."]},
 {c:"squad",t:"Глубина состава и календарь",l:[
  "Чемпионшип — 46 матчей лиги, минимум по одному матчу в кубках, итого от 48. С плей-офф это 50–51, а при долгом пути в кубках 55–60.",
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
var MOD_CATS=[["all","Все"],["gfx","Графика"],["skin","Скины"],["tool","Утилиты и редакторы"],["data","Данные"]];
var MOD_CAT_N={gfx:"Графика",skin:"Скин",tool:"Утилита",data:"Данные"};
/* [категория, название, источник, описание, метки, предупреждение] */
var MODS=[
 ["data","FM27 Real Name Fix","sortitoutsi","Возвращает настоящие названия клубов, турниров, стадионов и наград. Работает на существующих сохранениях. Папки dbc, edt и lnc нужно положить в папки всех версий базы, а не только новейшей.",["Win/Mac","бесплатно","v2 от 30 октября"],""],
 ["gfx","Cut-Out Player Faces Megapack","sortitoutsi","Около 558 тысяч портретов игроков в стиле вырезок. Распаковывается в папку graphics внутри Documents/Sports Interactive/Football Manager 27, после чего обновляется кэш.",["Win/Mac","14,9 ГБ"],"Очень большой архив"],
 ["gfx","FMG Logos Megapack","FM Graphics, sortitoutsi","Около 93 тысяч логотипов клубов и турниров размером 512 px. Устанавливается так же, как портреты.",["Win/Mac"],""],
 ["gfx","FranklyFM84 2026/27 Kitpack","passion4fm","2D-изображения форм клубов 12 стран. Меняют экраны клуба, но не 3D-форму в матче.",["Win/Mac","бесплатно"],""],
 ["gfx","NG_Regens","ngregens.org","Реалистичные портреты для нью-генов, мужские и женские. Инструмент для сохранений работает на FM27, старая программа чтения памяти нет.",["Win/Mac/Linux/Steam Deck","бесплатно"],""],
 ["gfx","FranklyFM84 Newgen Facepack","passion4fm","200 портретов, созданных ИИ. Привязываются к игрокам вручную по ID через config.xml.",["бесплатно"],"Много ручной работы"],
 ["skin","Comeback Skin","FM Extra Time","Возвращает боковое меню и экраны штата как в FM24, сохраняя навигацию FM27. На Windows закройте игру и запустите Install.bat, на Mac Install.command.",["Win/Mac","бесплатно","v1.5.1"],"Меняет файлы игры"],
 ["skin","Hardcore Light","Kronk862, sortitoutsi","Добавляет «пиццы» атрибутов, дополнительную статистику, анализ матча и тепловые карты. Устанавливается через Install.bat.",["Win","бесплатно","v1.0.1"],"Заменяет 10 файлов, конфликтует с Comeback"],
 ["skin","Nev's FM27 Skin","NevFM, sortitoutsi","Почти чёрная цветовая схема, хорошо смотрится на OLED. В основном визуальный скин.",["Win/Mac","бесплатно"],""],
 ["skin","Calm Dark","ImmersiveFM","Переработанные профили игроков с «пиццами» и таблицами. Проверен на 1920×1080 и 1440×810.",["Win (Mac Lite)","бесплатно","v0.26.6"],""],
 ["skin","FM27 Light Skin","Power, sortitoutsi","Светлая тема в бело-синих тонах. Нужен плагин BepInEx, иначе текст становится нечитаемым.",["Win","бесплатно"],"Нужен BepInEx"],
 ["skin","Libero 94","Bifi93, sortitoutsi","Ретро-оформление в духе 90-х с пиксельными шрифтами. Проверен только на 2560×1440.",["Win/Steam","бесплатно"],"Заменяет 13 файлов"],
 ["skin","Golden Boy Skin","Bifi93, sortitoutsi","Чёрно-серо-золотая тема с упором на экраны финансов. Есть необязательные картинки стадионов и городов.",["Win/Steam","v1.0.1"],"Будущие версии могут просить донаты"],
 ["tool","FMLibreEditor","tozmoz, GitHub","Внешний редактор в реальном времени: атрибуты, контракты, финансы, травмы и многое другое, с отменой изменений. Бета, открытый код.",["Win/Mac","бесплатно"],"Сохранённые правки необратимы"],
 ["tool","Regenesis 27","dzikijas, GitHub","Редактор молодёжного набора, «ДНК академии» и живой редактор. На Mac редактирование работает только на Apple Silicon.",["Win/Mac","бесплатно","v0.3.0"],"Ранняя версия"],
 ["tool","FM Moleman 27","Martin Maclean, sortitoutsi","Инструмент только для чтения: скрытые атрибуты, потенциал и склонность к травмам.",["Win","бесплатно"],"Раскрывает скрытую информацию"],
 ["tool","FMMatchLens","osnsyc, sortitoutsi","Панель матча: сети передач, тепловые карты и карты событий. Нужны BepInEx 6 и отдельная панель, которая открывается как index.html.",["Win/Steam","v0.7.1"],"Нужен BepInEx 6"],
 ["tool","The Director","ImmersiveFM","ИИ-помощник по трансферам и планированию состава, открывается клавишей F7. Пока не читает атрибуты штата.",["Win/Steam (Mac эксперимент)"],"Возможны расходы на ИИ-сервис"],
 ["tool","ManagerLife","Eduardo Veiga, sortitoutsi","Добавляет менеджеру личную жизнь и финансы, открывается клавишей F10. Ранние сборки имели баг со сбросом, исправлен в 1.1.6 и 1.1.7.",["Win/Apple Silicon","бесплатно","v1.1.7"],"Нужен BepInEx 6"],
 ["tool","FM 27 Skin Manager","lam2, sortitoutsi","Импортирует, включает и выключает скины и делает их резервные копии. Не решает проблемы совместимости, ещё в разработке.",["Win/Mac/Linux","бесплатно"],""],
 ["tool","FM27 Skip Intro","yoshialfie, sortitoutsi","Пропускает заставку при запуске. Разработан на Linux, на Mac не проверялся.",["бесплатно","v1.1.1"],"Нужен BepInEx 6"],
 ["tool","FM Kit Switcher","biavva, fmscout.com","Выбор формы на матч, мячей и формы арбитров.",["бесплатно","v0.3"],"Экспериментальный, нужен BepInEx 6"],
 ["skin","MoneyBall Skin 2027","sortitoutsi","Скрывает атрибуты в пользу статистики. Совместимость не подтверждена, права на распространение графики не выяснены.",["под вопросом"],"Не рекомендуется без проверки"],
 ["tool","FM Genie Scout 27","fmscout.com","Публичный выпуск планировался на начало декабря, у ранней версии для подписчиков есть жалобы на совместимость после последнего обновления.",["Win","под вопросом"],"Раскрывает скрытую информацию"],
 ["data","Базы нижних лиг и исторические базы","сообщество","Надёжных готовых вариантов для FM27 на момент обзора не было. Не рассчитывайте, что базы FM24 или FM26 подойдут. Базы обычно требуют новой карьеры.",["под вопросом"],"Только для новой карьеры"]
];
var MOD_WORK=[
 "В Workshop FM27 две категории: «Тактики» и «Обновления лиг и данных». Всё бесплатно.",
 "Работает только в версии Steam, но не в Epic Games Store, Microsoft Store, Game Pass и на консолях.",
 "Подписка: Steam → «Центр сообщества» игры → вкладка Workshop → «Подписаться». Steam сам скачает и обновит. Отписка — там же или «Ваши предметы» → «Подписки».",
 "Обновления лиг и данных рассчитаны на новую карьеру, а не на старые сохранения.",
 "В описании предмета должна быть указана версия FM27, под которую он сделан."
];
var MOD_STEPS=[
 "Сделайте резервную копию сохранений и включите автосохранения в новый файл каждый раз.",
 "Проверьте, что мод подходит вашей платформе (Windows, Mac, Steam) и версии игры.",
 "Графику (портреты, логотипы, формы) распакуйте в папку graphics внутри Documents/Sports Interactive/Football Manager 27 и обновите кэш в игре.",
 "Скины и утилиты ставьте по инструкции автора: чаще всего запускается Install.bat (Windows) или Install.command (Mac) при закрытой игре.",
 "Для модов на BepInEx 6 сначала установите BepInEx 6 и один раз запустите игру.",
 "Если что-то сломалось, в Steam используйте «Проверить целостность файлов игры», чтобы вернуть оригинальные файлы."
];
var MOD_CAUT=[
 "Скины, заменяющие файлы игры, конфликтуют друг с другом. Не запускайте два сразу, не вернув оригиналы.",
 "Живые редакторы записывают изменения навсегда после сохранения. Всегда делайте копию сохранения.",
 "Инструменты скаутинга (Moleman, Genie Scout) показывают скрытую информацию и ломают реалистичную карьеру, где вы ищете игроков сами.",
 "Неподписанные программы могут вызвать предупреждение системы. Проверьте автора и хеш файла, прежде чем обходить предупреждение.",
 "После обновления игры проверьте версию каждого мода заново."
];
var MOD_SRC=[
 ["Best FM27 Mods, Skins and Tools (Ingenuity Fantasy)","https://ingenuityfantasy.com/?p=11759"],
 ["FM27 Steam Workshop (allthings.how)","https://allthings.how/fm27-steam-workshop/"],
 ["sortitoutsi.net","https://sortitoutsi.net/"],
 ["fmscout.com","https://www.fmscout.com/"]
];
function mk(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function leadBold(text){var f=document.createDocumentFragment(),i=text.indexOf(" — ");if(i>0){f.appendChild(mk("b","",text.slice(0,i)));f.appendChild(document.createTextNode(" — "+text.slice(i+3)))}else f.appendChild(document.createTextNode(text));return f}
function fillLinks(ul,arr){ul.textContent="";arr.forEach(function(x){var li=mk("li"),a=mk("a","ext",x[0]);a.href=x[1];a.target="_blank";a.rel="noopener noreferrer";li.appendChild(a);ul.appendChild(li)})}
function fillList(ul,arr){ul.textContent="";arr.forEach(function(t){ul.appendChild(mk("li","",t))})}
function filterChips(box,cats,cur,onPick){
  box.textContent="";
  cats.forEach(function(c){var b=mk("button","chip",c[1]);b.type="button";b.setAttribute("aria-pressed",String(c[0]===cur));b.addEventListener("click",function(){onPick(c[0])});box.appendChild(b)});
}
var gFilter="all",mFilter="all";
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
}
function renderMods(){
  filterChips($("mFilter"),MOD_CATS,mFilter,function(v){mFilter=v;renderMods()});
  var box=$("mList");box.textContent="";
  MODS.filter(function(m){return mFilter==="all"||m[0]===mFilter}).forEach(function(m){
    var c=mk("article","panel mcard");c.appendChild(mk("span","mcat",MOD_CAT_N[m[0]]));
    var h=mk("h3","",m[1]);c.appendChild(h);c.appendChild(mk("div","msrc",m[2]));c.appendChild(mk("p","",m[3]));
    var tg=mk("div","mtags");
    m[4].forEach(function(x){tg.appendChild(mk("span","pillt"+(x===T("бесплатно")?" ok":(x===T("под вопросом")?" warn":"")),x))});
    if(m[5])tg.appendChild(mk("span","pillt warn","⚠ "+m[5]));
    c.appendChild(tg);box.appendChild(c);
  });
  fillList($("mWork"),MOD_WORK);fillList($("mSteps"),MOD_STEPS);fillList($("mCaut"),MOD_CAUT);fillLinks($("mSrc"),MOD_SRC);
}
var curView="";
function route(first){
  var h=(location.hash||"").replace("#",""),v=(h==="guides"||h==="mods")?h:"tactics";
  if(v===curView)return;
  curView=v;
  ["tactics","guides","mods"].forEach(function(n){var e=$("v-"+n);if(e)e.hidden=(n!==v)});
  document.body.setAttribute("data-view",v);
  Array.prototype.forEach.call(document.querySelectorAll(".tn-tabs a"),function(a){if(a.getAttribute("data-v")===v)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
  if(v==="guides")renderGuides();
  if(v==="mods")renderMods();
  if(!first){try{window.scrollTo(0,0)}catch(e){}}
  decoVis();onScroll();
}
window.addEventListener("hashchange",function(){route(false)});

route(true);
/* данные интерфейса переводятся на месте из русского снимка */
var DSNAP={};
function snapData(){var o={A:A,GROUPS:GROUPS,R:R,POS:POS,F:F,TGROUPS:TGROUPS,TRAITS:TRAITS,S:S,FINFO:FINFO,LG:LG,PS:PS,DUTY_N:DUTY_N,LU_G:LU_G,FV_TXT:FV_TXT,GRP:GRP,GNOTE:GNOTE,RAD_L:RAD_L,GUIDE_CATS:GUIDE_CATS,GUIDE_TAG:GUIDE_TAG,GUIDES:GUIDES,MOD_CATS:MOD_CATS,MOD_CAT_N:MOD_CAT_N,MODS:MODS,MOD_WORK:MOD_WORK,MOD_STEPS:MOD_STEPS,MOD_CAUT:MOD_CAUT};for(var k in o)DSNAP[k]=JSON.parse(JSON.stringify(o[k]))}
function trInto(dst,src){
  for(var k in src){var v=src[k];
    if(typeof v==="string")dst[k]=T(v);
    else if(v&&typeof v==="object")trInto(dst[k],v);
  }
}
function applyData(){trInto(A,DSNAP.A);trInto(GROUPS,DSNAP.GROUPS);trInto(R,DSNAP.R);trInto(POS,DSNAP.POS);trInto(F,DSNAP.F);trInto(TGROUPS,DSNAP.TGROUPS);trInto(TRAITS,DSNAP.TRAITS);trInto(S,DSNAP.S);trInto(FINFO,DSNAP.FINFO);trInto(LG,DSNAP.LG);trInto(PS,DSNAP.PS);trInto(DUTY_N,DSNAP.DUTY_N);trInto(LU_G,DSNAP.LU_G);trInto(FV_TXT,DSNAP.FV_TXT);trInto(GRP,DSNAP.GRP);trInto(GNOTE,DSNAP.GNOTE);trInto(RAD_L,DSNAP.RAD_L);trInto(GUIDE_CATS,DSNAP.GUIDE_CATS);trInto(GUIDE_TAG,DSNAP.GUIDE_TAG);trInto(GUIDES,DSNAP.GUIDES);trInto(MOD_CATS,DSNAP.MOD_CATS);trInto(MOD_CAT_N,DSNAP.MOD_CAT_N);trInto(MODS,DSNAP.MODS);trInto(MOD_WORK,DSNAP.MOD_WORK);trInto(MOD_STEPS,DSNAP.MOD_STEPS);trInto(MOD_CAUT,DSNAP.MOD_CAUT);}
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
  if(curView==="mods")renderMods();
  syncSwitch();
}
function setLang(l){
  if(l===LANG||!I18N[l]&&l!=="ru")return;
  LANG=l;try{localStorage.setItem("fm27-lang",l)}catch(e){}
  applyLang();
}
Array.prototype.forEach.call(document.querySelectorAll("#lang button"),function(b){b.addEventListener("click",function(){setLang(b.getAttribute("data-lang"))})});
snapData();
syncSwitch();
if(LANG!=="ru")applyLang();
})();
