/* ============ редкости ============ */
const RAR = {
  common:    { ru:'Обычный',     c:'#cfd6e6' },
  uncommon:  { ru:'Необычный',   c:'#5fe07a' },
  legendary: { ru:'Легендарный', c:'#ff7a5c' },
  boss:      { ru:'Босс',        c:'#ffd75e' },
  lunar:     { ru:'Лунный',      c:'#5cc8ff' },
  void:      { ru:'Пустотный',   c:'#c98bff' }
};

/* ============ предметы ============ */
const ITEMS = {};
function I(id, ru, en, r, e, note){ ITEMS[id] = {id, ru, en, r, e, note}; }

/* обычные */
I('syringe','Солдатский шприц',"Soldier's Syringe",'common','💉','+15% скорости атаки за стак');
I('glasses','Очки мастера линз',"Lens-Maker's Glasses",'common','👓','+10% шанса крита');
I('dagger','Кинжал с тремя остриями','Tri-Tip Dagger','common','🗡️','Шанс наложить кровотечение');
I('teddy','Крепкие времена','Tougher Times','common','🧸','Шанс заблокировать входящий урон');
I('fungus','Гриб-непоседа','Bustling Fungus','common','🍄','Лечение, пока стоишь на месте');
I('sticky','Липкая бомба','Sticky Bomb','common','💣','Шанс прилепить бомбу при попадании');
I('gas','Бензин','Gasoline','common','⛽','Поджигает врагов при убийстве');
I('medkit','Аптечка','Medkit','common','➕','Лечение через 2 секунды после урона');
I('feather','Перо Хопо','Hopoo Feather','common','🕊️','Дополнительный прыжок в воздухе');
I('slug','Осторожный слизень','Cautious Slug','common','🐌','Быстрый реген вне боя');
I('mag','Запасной магазин','Backup Magazine','common','📦','+1 заряд вторичной способности');
I('aprounds','Бронебойные патроны','Armor-Piercing Rounds','common','🔩','+20% урона боссам');
I('crystal','Кристалл фокуса','Focus Crystal','common','🔷','+20% урона вблизи');
I('shieldgen','Личный генератор щита','Personal Shield Generator','common','🛡️','Щит вне боя');
I('topaz','Топазовый браслет','Topaz Brooch','common','💠','Щит за каждое убийство');
I('banner','Боевое знамя','Warbanner','common','🏳️','Знамя на телепорте и при уровне');
I('hoof','Козье копыто',"Paul's Goat Hoof",'common','🐐','+14% скорости передвижения');
I('rustkey','Ржавый ключ','Rusted Key','common','🔑','Шанс открыть кэш с редким предметом');
I('fireworks','Связка фейерверков','Bundle of Fireworks','common','🎆','Залп при активации объектов');
I('stun','Оглушающая граната','Stun Grenade','common','💥','Шанс оглушить при попадании');
I('tooth','Зуб монстра','Monster Tooth','common','🦷','Лечение с убитых врагов');
I('steak','Стейк бизона','Bison Steak','common','🥩','+25 максимального здоровья');
I('mocha','Мокка','Mocha','common','☕','Скорость атаки и передвижения');
I('drink','Энергетик','Energy Drink','common','🥤','+30% скорости бега за стак');

/* необычные */
I('ukulele','Укулеле','Ukulele','uncommon','🎸','Цепная молния при попадании');
I('atg','Ракета «АтГ» Мк.1','AtG Missile Mk.1','uncommon','🚀','Шанс запустить ракету');
I('wisp','Блуждающий огонёк',"Will-o'-the-Wisp",'uncommon','🔥','Взрыв при убийстве');
I('infusion','Насыщение','Infusion','uncommon','🩸','+1 макс. здоровья за убийство');
I('scythe','Серп жнеца',"Harvester's Scythe",'uncommon','🌾','Крит лечит');
I('predatory','Инстинкты хищника','Predatory Instincts','uncommon','🐾','Криты дают скорость атаки');
I('fuel','Топливный элемент','Fuel Cell','uncommon','🔋','Заряд спецспособности, меньше кулдаун');
I('bandolier','Патронташ','Bandolier','uncommon','🎽','Убийства снижают кулдауны');
I('buckler','Розовый щит','Rose Buckler','uncommon','🌹','Броня во время бега');
I('pauldron','Наплечник берсерка',"Berzerker's Pauldron",'uncommon','🛡️','Убийства дают ярость');
I('chrono','Хронобабл','Chronobauble','uncommon','⏱️','Замедление при попадании');
I('leech','Семя-пиявка','Leeching Seed','uncommon','🌱','Лечение за нанесённый урон');
I('guillotine','Старая гильотина','Old Guillotine','uncommon','🔪','Добивает ослабленных врагов');
I('runald','Кольцо Рунальда',"Runald's Band",'uncommon','❄️','Ледяной взрыв при крите');
I('kjaro','Кольцо Кьяро',"Kjaro's Band",'uncommon','♨️','Огненный вихрь при крите');
I('quail','Восковой перепел','Wax Quail','uncommon','🐦','Толчок вперёд в прыжке');
I('tome','Том Гора',"Ghor's Tome",'uncommon','📖','Шанс выпадения золота с убийств');
I('mark','Метка смерти','Death Mark','uncommon','☠️','+50% урона по врагу с 4 дебаффами');
I('catalyst','Катализатор душ','Soulbound Catalyst','uncommon','🔮','Убийства перезаряжают снаряжение');
I('shuriken','Сюрикен','Shuriken','uncommon','✴️','Метательные сюрикены с шансом крита');
I('polyp','Полип-кальмар','Squid Polyp','uncommon','🦑','Ставит дружелюбного турель-полипа');
I('razor','Колючая проволока','Razorwire','uncommon','🕸️','Урон врагам вокруг при получении урона');
I('ceredagger','Церемониальный кинжал','Ceremonial Dagger','uncommon','⚔️','Самонаводящиеся кинжалы с убийств');
I('whip','Красный хлыст','Red Whip','uncommon','🏃','Скорость вне боя');
I('stealth','Стелс-набор','Old War Stealthkit','uncommon','🕶️','Невидимость при низком HP');
I('form','Форма заказа доставки','Shipping Request Form','uncommon','📄','Больше предметов в кэшах');
I('ignition','Бак воспламенения','Ignition Tank','uncommon','🛢️','Сильнее и чаще поджигает');
I('watch','Хрупкие часы','Delicate Watch','uncommon','⌚','+урон, пока здоровье высокое');

/* легендарные */
I('behemoth','Бриллиантовый бегемот','Brilliant Behemoth','legendary','🐘','Взрывы при атаках');
I('clover','Клевер на 57 листьев','57 Leaf Clover','legendary','🍀','Перебрасывает все шансы в твою пользу');
I('tesla','Катушка Теслы','Unstable Tesla Coil','legendary','⚡','Бьёт молниями врагов рядом');
I('alienhead','Голова пришельца','Alien Head','legendary','👽','−25% кулдаунов');
I('dio','Лучший друг Дио',"Dio's Best Friend",'legendary','🎎','Второй шанс: воскрешение');
I('vulture','Пробуждение стервятников','Wake of Vultures','legendary','🦅','Копирует силы элит');
I('frost','Реликвия мороза','Frost Relic','legendary','🧊','Ледяная аура после убийства');
I('hook','Разумный мясной крюк','Sentient Meat Hook','legendary','🪝','Шанс притянуть врагов');
I('head5t','H3AD-5T v2','H3AD-5T v2','legendary','🎧','Огромный урон при падении с высоты');
I('brain','Мозговые стебли','Brainstalks','legendary','🧠','Бесконечные кулдауны в ярости');
I('rack','Стойка омоложения','Rejuvenation Rack','legendary','🧬','Удваивает лечение');
I('aegis','Эгида','Aegis','legendary','⚜️','Избыточное лечение превращается в щит');
I('plant','Межзвёздное настольное растение','Interstellar Desk Plant','legendary','🌿','Лечебные зоны с убийств');
I('justice','Сокрушающее правосудие','Shattering Justice','legendary','🔨','Атаки снижают броню врага');
I('nkuhana',"Мнение Н'куханы","N'kuhana's Opinion",'legendary','💀','Лечение стреляет черепами');
I('mask','Счастливейшая маска','Happiest Mask','legendary','🎭','Убитые восстают как призраки');
I('afterburner','Жёсткосветовая форсажная камера','Hardlight Afterburner','legendary','🛫','+2 заряда утилиты');
I('microbots','Защитные микроботы','Defensive Microbots','legendary','🛰️','Сбивает снаряды (пассивка Капитана)');

/* боссы */
I('knurl','Титанический нарост','Titanic Knurl','boss','⛰️','Здоровье и регенерация');
I('gland','Железа королевы',"Queen's Gland",'boss','🥚','Призывает дружелюбного жука');
I('perforator','Расплавленный перфоратор','Molten Perforator','boss','🌋','Огненные шары при атаках');
I('chargedperf','Заряженный перфоратор','Charged Perforator','boss','🔺','Молнии при атаках');
I('urn','Заиленное кадило','Mired Urn','boss','🏺','Притягивает и замедляет врагов');
I('planula','Планула','Planula','boss','🧫','Лечение при получении урона');
I('spleen','Разрывающая селезёнка','Shatterspleen','boss','❤️','Криты дают кровотечение и взрыв');
I('pearl','Сияющая жемчужина','Irradiant Pearl','boss','⚪','+10% ко всем характеристикам');
I('loop','Петля генезиса','Genesis Loop','boss','🔁','Взрыв при низком HP');
I('capacitor','Королевский конденсатор','Royal Capacitor','boss','🔌','Молния по цели');
I('disciple','Малый ученик','Little Disciple','boss','🧿','Снаряды во время бега');

/* лунные */
I('glass','Гранёное стекло','Shaped Glass','lunar','🔷','×2 урон, но ×0.5 здоровья за стак');
I('transcend','Трансцендентность','Transcendence','lunar','👁️','Всё здоровье превращается в щит');
I('gesture','Жест утонувшего','Gesture of the Drowned','lunar','🤲','Снаряжение срабатывает само');
I('crown','Хрупкая корона','Brittle Crown','lunar','👑','Золото за урон, но теряешь его при уроне');
I('convergence','Сфокусированная конвергенция','Focused Convergence','lunar','🌀','Телепорт быстрее, но зона меньше');
I('steps','Поступь ереси','Strides of Heresy','lunar','👢','Заменяет утилиту на парящий рывок');
I('visions','Видения ереси','Visions of Heresy','lunar','🧿','Заменяет основную атаку на самонаводку');
I('hooks','Крюки ереси','Hooks of Heresy','lunar','⛓️','Заменяет вторичную атаку на вихрь');
I('egocentrism','Эгоцентризм','Egocentrism','lunar','🌐','Орбы вокруг тебя, но съедают предметы');
I('beads','Бусы верности','Beads of Fealty','lunar','📿','Шанс мгновенно закончить забег');
I('purity','Чистота','Purity','lunar','🕯️','−2 сек. кулдаунов, но меньше удачных проков');
I('essence','Эссенция ереси','Essence of Heresy','lunar','🧪','Превращает тебя в Еретика');

/* пустотные */
I('shrimp','Плазменная креветка','Plasma Shrimp','void','🦐','Ракеты при перезарядке щита');
I('polylute','Полилют','Polylute','void','🎶','Удары бьют молнией по площади');
I('safer','Безопасные пространства','Safer Spaces','void','🔵','Блокирует урон раз в 15 секунд');
I('weeping','Плачущий гриб','Weeping Fungus','void','💧','Лечение во время бега');
I('encrusted','Инкрустированный ключ','Encrusted Key','void','🗝️','Заменяет ключ, открывает пустотные кэши');
I('singularity','Кольцо сингулярности','Singularity Band','void','🌌','Чёрная дыра при крите');
I('lysate','Клетка лизата','Lysate Cell','void','🧫','+1 заряд спецспособности');
I('needletick','Иголка','Needletick','void','📍','Кровотечение превращается в разложение');
I('tenta','Тентабабл','Tentabauble','void','🐙','Шанс обездвижить врага');
I('voidflame','Пламя пустоты','Voidsent Flame','void','🕯️','Взрыв пустоты при убийстве');

/* ============ данные персонажей ============ */
const S = [];
function surv(o){ S.push(o); }
function B(name, tag, diff, style, skills, core, extra, sit){
  return {name, tag, diff, style, skills, core, extra, sit};
}
const DLC = { universal:'Универсальные', base:'База', sotv:'Survivors of the Void', sots:'Seekers of the Storm', ac:'Alloyed Collective', hc:'Hallowed Concepts', extra:'Особый' };

/* --- База --- */
surv({id:'commando', ru:'Коммандос', en:'Commando', dlc:'base', emoji:'🔫', color:'#7ea6ff', builds:[
  B('Крит-стрелок','Самый надёжный вариант: много выстрелов и много критов','Новичкам',
    'Держим среднюю дистанцию и не отпускаем ЛКМ. Криты кормят серп и инстинкты.',
    [['ЛКМ','Двойной выстрел','Double Tap'],['ПКМ','Фазовый заряд','Phase Round'],['Shift','Тактический нырок','Tactical Dive'],['R','Подавляющий огонь','Suppressive Fire']],
    [['glasses',10],['syringe',10],['atg',5],['ukulele',3]],
    [['scythe',2],['predatory',2],['mag',2],['dagger',5]],
    [['clover',1],['feather',1],['hoof',2]]),
  B('Кровотечение и огонь','Урон по площади через кровотечение, поджог и цепные молнии','Средне',
    'Играем от частых попаданий: каждый стак кинжала и бензина усиливает зачистку пачек.',
    [['ЛКМ','Двойной выстрел','Double Tap'],['ПКМ','Фазовый заряд','Phase Round'],['Shift','Тактический нырок','Tactical Dive'],['R','Подавляющий огонь','Suppressive Fire']],
    [['dagger',10],['gas',4],['wisp',3],['sticky',5]],
    [['predatory',3],['ukulele',3],['scythe',2],['ignition',2]],
    [['clover',1],['hook',1],['behemoth',1]])
]});

surv({id:'huntress', ru:'Охотница', en:'Huntress', dlc:'base', emoji:'🏹', color:'#a97bff', builds:[
  B('Стеклянная охотница','Максимальный урон в секунду, но здоровья почти нет','Опытным',
    'Стекло удваивает урон — убиваем раньше, чем нас увидят. Держим дистанцию и кайтим.',
    [['ЛКМ','Обстрел','Strafe'],['ПКМ','Лазерный глефа','Laser Glaive'],['Shift','Мерцание','Blink'],['R','Стрелопад','Arrow Rain']],
    [['glass',3],['glasses',10],['syringe',10],['ukulele',3]],
    [['scythe',2],['atg',4],['feather',1],['quail',2]],
    [['clover',1],['transcend',1],['afterburner',1]]),
  B('Стрелопад по площади','Ульта и укулеле вычищают целые пачки врагов','Новичкам',
    'Стрелопад + укулеле + огонёк: любая группа врагов тает за пару секунд.',
    [['ЛКМ','Обстрел','Strafe'],['ПКМ','Лазерный глефа','Laser Glaive'],['Shift','Мерцание','Blink'],['R','Стрелопад','Arrow Rain']],
    [['ukulele',5],['wisp',3],['gas',3],['atg',4]],
    [['afterburner',1],['fuel',2],['ignition',2],['mag',2]],
    [['clover',1],['behemoth',1],['transcend',1]])
]});

surv({id:'bandit', ru:'Бандит', en:'Bandit', dlc:'base', emoji:'🔪', color:'#ff9f5a', builds:[
  B('Казнь в спину','Криты, кровотечение и мгновенные убийства со спины','Средне',
    'Заходим за спину, бьём в упор, добиваем «Казнью». Криты продлевают невидимость и кормят серп.',
    [['ЛКМ','Взрывной выстрел','Blast'],['ПКМ','Кинжал-шип','Serrated Shiv'],['Shift','Дымовая шашка','Smoke Bomb'],['R','Казнь','Lights Out']],
    [['glasses',10],['dagger',8],['scythe',2],['shuriken',3]],
    [['predatory',2],['ceredagger',1],['catalyst',1],['feather',1]],
    [['afterburner',1],['clover',1],['behemoth',1]]),
  B('Дым и кровь','Живучесть через лечение и добивания в дыму','Новичкам',
    'Дым даёт окно на перезарядку и добивание. Насыщение и семя держат здоровье.',
    [['ЛКМ','Взрывной выстрел','Blast'],['ПКМ','Кинжал-шип','Serrated Shiv'],['Shift','Дымовая шашка','Smoke Bomb'],['R','Казнь','Lights Out']],
    [['dagger',10],['gas',4],['ukulele',3],['infusion',5]],
    [['wisp',2],['scythe',2],['leech',2],['predatory',2]],
    [['clover',1],['hook',1],['dio',1]])
]});

surv({id:'mult', ru:'МУЛ-Т', en:'MUL-T', dlc:'base', emoji:'🤖', color:'#ffb86b', builds:[
  B('Танк-гвоздемёт','Максимальная живучесть и постоянный урон с гвоздемёта','Новичкам',
    'Стоим в толпе и перемалываем её: броня, блоки и лечение делают МУЛ-Т почти неубиваемым.',
    [['ЛКМ','Авто-гвоздемёт','Auto-Nailgun'],['ПКМ','Рикошет','Rebar Puncher'],['Shift','Транспортный режим','Transport Mode'],['R','Переналадка','Retool']],
    [['teddy',10],['buckler',2],['razor',3],['leech',3]],
    [['scythe',2],['infusion',5],['topaz',5],['medkit',3]],
    [['aegis',1],['rack',1],['dio',1]]),
  B('Рикошет-снайпер','Дальний урон по одиночным целям и боссам','Средне',
    'Работаем «Рикошетом» на дистанции, копим заряды магазина и добиваем боссов.',
    [['ЛКМ','Авто-гвоздемёт','Auto-Nailgun'],['ПКМ','Рикошет','Rebar Puncher'],['Shift','Транспортный режим','Transport Mode'],['R','Переналадка','Retool']],
    [['aprounds',5],['glasses',10],['mag',3],['atg',5]],
    [['bandolier',2],['quail',2],['afterburner',1],['scythe',2]],
    [['clover',1],['behemoth',1],['glass',2]])
]});

surv({id:'engineer', ru:'Инженер', en:'Engineer', dlc:'base', emoji:'🔧', color:'#6fe3c4', builds:[
  B('Грибная крепость','Классика: грибы, мины и непробиваемый щит','Новичкам',
    'Ставим щит, мины и турели, стоим в грибах. Н\'кухана превращает лечение в урон.',
    [['ЛКМ','Отскок-гранаты','Bouncing Grenades'],['ПКМ','Мины давления','Pressure Mines'],['Shift','Пузырный щит','Bubble Shield'],['R','Пушка Гаусса TR12','TR12 Gauss Cannon']],
    [['fungus',8],['buckler',2],['teddy',6],['razor',3]],
    [['medkit',3],['plant',1],['nkuhana',1],['leech',2]],
    [['aegis',1],['rack',1],['clover',1]]),
  B('Ракетный щит','Урон с турелей и постоянный поток ракет','Средне',
    'Турели стреляют, пока ты держишь позицию. Ракеты и укулеле чистят всё вокруг.',
    [['ЛКМ','Отскок-гранаты','Bouncing Grenades'],['ПКМ','Мины давления','Pressure Mines'],['Shift','Пузырный щит','Bubble Shield'],['R','Пушка Гаусса TR12','TR12 Gauss Cannon']],
    [['atg',6],['ukulele',4],['wisp',2],['banner',3]],
    [['topaz',5],['catalyst',1],['fuel',2],['afterburner',1]],
    [['clover',1],['behemoth',1],['glass',2]])
]});

surv({id:'artificer', ru:'Артефактор', en:'Artificer', dlc:'base', emoji:'❄️', color:'#7fd4ff', builds:[
  B('Огненный шторм','Поджог и взрывы по площади с безопасной дистанции','Новичкам',
    'Нано-бомба и огнемёт поджигают всё. Бак воспламенения делает огонь основным уроном.',
    [['ЛКМ','Огненный снаряд','Flame Bolt'],['ПКМ','Нано-бомба','Charged Nano-Bomb'],['Shift','Мгновенная заморозка','Snapfreeze'],['R','Огнемёт','Flamethrower']],
    [['ignition',3],['gas',4],['wisp',3],['ukulele',3]],
    [['fuel',3],['afterburner',1],['mag',3],['glass',2]],
    [['clover',1],['behemoth',1],['transcend',1]]),
  B('Ледяной контроль','Заморозка, замедление и безопасные боссы','Средне',
    'Снежная буря и кольца держат врагов на месте. Криты запускают ледяные и огненные кольца.',
    [['ЛКМ','Огненный снаряд','Flame Bolt'],['ПКМ','Нано-бомба','Charged Nano-Bomb'],['Shift','Мгновенная заморозка','Snapfreeze'],['R','Огнемёт','Flamethrower']],
    [['chrono',3],['stun',3],['runald',3],['kjaro',3]],
    [['singularity',2],['ukulele',3],['mag',2],['glasses',10]],
    [['clover',1],['glass',2],['transcend',1]])
]});

surv({id:'mercenary', ru:'Наёмник', en:'Mercenary', dlc:'base', emoji:'⚔️', color:'#ff7b8a', builds:[
  B('Крит-клинок','Быстрые удары, криты и кровотечение','Опытным',
    'Живём в ближнем бою: уклонения дают неуязвимость, криты лечат и ускоряют атаку.',
    [['ЛКМ','Двойной разрез','Double Slash'],['ПКМ','Вихрь','Whirlwind'],['Shift','Ослепляющий рывок','Blinding Assault'],['R','Потрошение','Eviscerate']],
    [['glasses',10],['dagger',10],['scythe',2],['predatory',2]],
    [['shuriken',3],['catalyst',1],['afterburner',1],['feather',1]],
    [['clover',1],['behemoth',1],['glass',2]]),
  B('Неуязвимый танцор','Максимум выживаемости и лечения','Новичкам',
    'Блоки, лечение и второй шанс: можно позволить себе ошибку и вернуться в бой.',
    [['ЛКМ','Двойной разрез','Double Slash'],['ПКМ','Вихрь','Whirlwind'],['Shift','Ослепляющий рывок','Blinding Assault'],['R','Потрошение','Eviscerate']],
    [['teddy',8],['leech',3],['infusion',6],['scythe',2]],
    [['stealth',1],['dio',1],['topaz',5],['afterburner',1]],
    [['aegis',1],['rack',1],['clover',1]])
]});

surv({id:'rex', ru:'РЭКС', en:'REX', dlc:'base', emoji:'🌱', color:'#9dff9b', builds:[
  B('Токсичный жнец','Лечение от урона и постоянный самоурон во благо','Средне',
    'РЭКС платит здоровьем за урон — лечение и щиты превращают эту цену в преимущество.',
    [['ЛКМ','ДИРЕКТИВА: Инъекция','DIRECTIVE: Inject'],['ПКМ','ДИРЕКТИВА: Бур','DIRECTIVE: Drill'],['Shift','ДИРЕКТИВА: Разлёт','DIRECTIVE: Disperse'],['R','ДИРЕКТИВА: Урожай','DIRECTIVE: Harvest']],
    [['scythe',2],['leech',3],['infusion',6],['nkuhana',1]],
    [['rack',1],['aegis',1],['teddy',6],['plant',1]],
    [['clover',1],['dio',1],['glass',2]]),
  B('Снайпер-бур','Дальний урон и бурст по боссам','Средне',
    '«Бур» и «Инъекция» дают отличный бурст. Криты и бронебойные патроны решают.',
    [['ЛКМ','ДИРЕКТИВА: Инъекция','DIRECTIVE: Inject'],['ПКМ','ДИРЕКТИВА: Бур','DIRECTIVE: Drill'],['Shift','ДИРЕКТИВА: Разлёт','DIRECTIVE: Disperse'],['R','ДИРЕКТИВА: Урожай','DIRECTIVE: Harvest']],
    [['glasses',10],['aprounds',5],['atg',5],['mag',3]],
    [['ukulele',3],['scythe',2],['quail',2],['afterburner',1]],
    [['clover',1],['glass',2],['behemoth',1]])
]});

surv({id:'loader', ru:'Погрузчик', en:'Loader', dlc:'base', emoji:'🥊', color:'#ffd166', builds:[
  B('Кулак-молот','Живучесть и один удар, который решает всё','Новичкам',
    'Разгоняемся крюком и бьём. Броня, блок и лечение позволяют пережить сближение.',
    [['ЛКМ','Гвоздодёр','Knuckleboom'],['ПКМ','Крюк-кулак','Grapple Fist'],['Shift','Заряженная рукавица','Charged Gauntlet'],['R','Громовая рукавица','Thunder Gauntlet']],
    [['teddy',8],['buckler',2],['razor',3],['scythe',2]],
    [['leech',3],['infusion',5],['afterburner',1],['feather',1]],
    [['aegis',1],['glass',3],['clover',1]]),
  B('Электрический удар','Молнии, кольца и ульта по площади','Опытным',
    'Катушка и кольца превращают каждый крит и каждое убийство в цепную реакцию.',
    [['ЛКМ','Гвоздодёр','Knuckleboom'],['ПКМ','Крюк-кулак','Grapple Fist'],['Shift','Заряженная рукавица','Charged Gauntlet'],['R','Громовая рукавица','Thunder Gauntlet']],
    [['tesla',1],['runald',3],['kjaro',3],['capacitor',1]],
    [['ukulele',3],['atg',4],['fuel',2],['mag',2]],
    [['clover',1],['behemoth',1],['glass',2]])
]});

surv({id:'acrid', ru:'Акрид', en:'Acrid', dlc:'base', emoji:'🧪', color:'#9bff7a', builds:[
  B('Токсичный танк','Яд, лечение и почти неубиваемость','Новичкам',
    'Акрид живёт в яде и лечении: чем дольше бой, тем сильнее он становится.',
    [['ЛКМ','Гноящиеся раны','Festering Wounds'],['ПКМ','Нейротоксин','Neurotoxin'],['Shift','Едкий прыжок','Caustic Leap'],['R','Эпидемия','Epidemic']],
    [['leech',4],['infusion',8],['teddy',8],['scythe',2]],
    [['nkuhana',1],['rack',1],['aegis',1],['plant',1]],
    [['clover',1],['dio',1],['glass',2]]),
  B('Яд по площади','Поджог, молнии и зачистка пачек','Средне',
    'Каждый убитый враг поджигает остальных. Эпидемия разносит яд по всей пачке.',
    [['ЛКМ','Гноящиеся раны','Festering Wounds'],['ПКМ','Нейротоксин','Neurotoxin'],['Shift','Едкий прыжок','Caustic Leap'],['R','Эпидемия','Epidemic']],
    [['gas',4],['wisp',3],['ukulele',4],['ignition',3]],
    [['ceredagger',1],['dagger',8],['chrono',2],['ignition',2]],
    [['behemoth',1],['clover',1],['glass',2]])
]});

surv({id:'captain', ru:'Капитан', en:'Captain', dlc:'base', emoji:'🎖️', color:'#b9c6d6', builds:[
  B('Офицер поддержки','Баффы, знамёна и урон для всей команды','Новичкам',
    'Капитан силён в группе: знамёна и маяки усиливают всех, а дробовик бьёт больно в упор.',
    [['ЛКМ','Вулкан-дробовик','Vulcan Shotgun'],['ПКМ','Силовой тазер','Power Tazer'],['Shift','Орбитальный зонд','Orbital Probe'],['R','Маяк снабжения','Orbital Supply Beacon']],
    [['banner',3],['mag',3],['atg',5],['topaz',5]],
    [['ukulele',3],['brain',1],['fuel',2],['scythe',2]],
    [['clover',1],['behemoth',1],['glass',2]]),
  B('Орбитальный удар','Автоматические удары с орбиты через жест утонувшего','Опытным',
    '«Жест утонувшего» + конденсатор = молнии сами падают на врагов. Остаётся только выживать.',
    [['ЛКМ','Вулкан-дробовик','Vulcan Shotgun'],['ПКМ','Силовой тазер','Power Tazer'],['Shift','Орбитальный зонд','Orbital Probe'],['R','Маяк снабжения','Orbital Supply Beacon']],
    [['gesture',3],['capacitor',1],['fuel',4],['mag',3]],
    [['atg',5],['ukulele',3],['afterburner',1],['topaz',5]],
    [['clover',1],['brain',1],['glass',2]])
]});

/* --- Survivors of the Void --- */
surv({id:'railgunner', ru:'Рельсотронщица', en:'Railgunner', dlc:'sotv', emoji:'🎯', color:'#7fe3ff', builds:[
  B('Стеклянный снайпер','Один выстрел — один труп','Опытным',
    'Стекло и криты делают выстрел в слабую точку смертельным. Главное — не получать урон.',
    [['ЛКМ','Умные патроны XQR','XQR Smart Round System'],['ПКМ','Винтовка M99','M99 Sniper'],['Shift','Ударный дефлектор','Concussion Device'],['R','Сверхзаряд','Supercharge']],
    [['glass',4],['aprounds',5],['glasses',10],['mag',3]],
    [['bandolier',2],['quail',2],['afterburner',1],['scythe',2]],
    [['clover',1],['behemoth',1],['transcend',1]]),
  B('Крио-контроль','Заморозка и безопасная стрельба','Средне',
    'Замедляем и замораживаем, затем спокойно стреляем в слабые точки. Идеально против боссов.',
    [['ЛКМ','Умные патроны XQR','XQR Smart Round System'],['ПКМ','Винтовка M99','M99 Sniper'],['Shift','Полярное устройство','Polar Field Device'],['R','Криозаряд','Cryocharge']],
    [['runald',3],['kjaro',3],['chrono',3],['stun',3]],
    [['ukulele',3],['atg',4],['frost',1],['mag',2]],
    [['clover',1],['glass',2],['behemoth',1]])
]});

surv({id:'voidfiend', ru:'Пустотный демон', en:'Void Fiend', dlc:'sotv', emoji:'🌀', color:'#c98bff', builds:[
  B('Пустотный берсерк','Урон пустоты и переход в одержимую форму','Опытным',
    'Копим порчу и входим в форму: лазер и мощные удары сносят всё, пока хватает времени.',
    [['ЛКМ','Утопление','Drown'],['ПКМ','Потоп','Flood'],['Shift','Нарушение','Trespass'],['R','Подавление','Suppress']],
    [['shrimp',5],['polylute',2],['safer',1],['voidflame',1]],
    [['dagger',8],['scythe',2],['predatory',2],['glasses',10]],
    [['singularity',2],['clover',1],['glass',2]]),
  B('Живучий демон','Щиты, лечение и контроль порчи','Новичкам',
    'Играем от выживания: блоки и лечение дают время дождаться нужной формы.',
    [['ЛКМ','Утопление','Drown'],['ПКМ','Потоп','Flood'],['Shift','Нарушение','Trespass'],['R','Подавление','Suppress']],
    [['safer',2],['teddy',8],['leech',4],['scythe',2]],
    [['infusion',6],['weeping',2],['rack',1],['aegis',1]],
    [['clover',1],['glass',3],['dio',1]])
]});

/* --- Seekers of the Storm --- */
surv({id:'seeker', ru:'Искательница', en:'Seeker', dlc:'sots', emoji:'🙏', color:'#ffd1dc', builds:[
  B('Медитация и щит','Поддержка команды и почти бесконечное лечение','Новичкам',
    'Медитация даёт баффы, лечение и даже воскрешение союзников. Играем от выживания группы.',
    [['ЛКМ','Удар духа','Spirit Punch'],['ПКМ','Невидимая рука','Unseen Hand'],['Shift','Странствие','Sojourn'],['R','Медитация','Meditate']],
    [['teddy',8],['leech',3],['rack',1],['nkuhana',1]],
    [['scythe',2],['infusion',6],['aegis',1],['plant',1]],
    [['clover',1],['dio',1],['glass',2]]),
  B('Кулаки духа','Урон духами и взрывы каждый третий удар','Средне',
    'Третий удар духа взрывается. Скорость атаки и криты растят урон очень быстро.',
    [['ЛКМ','Удар духа','Spirit Punch'],['ПКМ','Духовная спираль','Soul Spiral'],['Shift','Странствие','Sojourn'],['R','Ладонный удар','Palm Blast']],
    [['glasses',10],['syringe',10],['atg',5],['ukulele',3]],
    [['dagger',8],['scythe',2],['predatory',2],['mag',2]],
    [['clover',1],['glass',2],['behemoth',1]])
]});

surv({id:'chef', ru:'ШЕФ', en:'CHEF', dlc:'sots', emoji:'👨‍🍳', color:'#ffcf6b', builds:[
  B('Огненный повар','Поджог, масло и взрывы на всю арену','Средне',
    'Масло + «Поджаривание» поджигает целые зоны. Убийства с двумя дебаффами дают еду.',
    [['ЛКМ','Кубик','Dice'],['ПКМ','Поджаривание','Sear'],['Shift','Рулет','Roll'],['R','Глазурь','Glaze']],
    [['ignition',4],['gas',4],['wisp',3],['ukulele',4]],
    [['dagger',8],['chrono',2],['mag',2],['scythe',2]],
    [['behemoth',1],['clover',1],['glass',2]]),
  B('Ледяной повар','Заморозка и контроль толпы','Новичкам',
    '«Ледяной ящик» замораживает пачки. Криты с кольцами добивают замороженных.',
    [['ЛКМ','Кубик','Dice'],['ПКМ','Ледяной ящик','Ice Box'],['Shift','Рулет','Roll'],['R','Да, ШЕФ!','Yes, CHEF!']],
    [['runald',3],['kjaro',3],['stun',3],['chrono',3]],
    [['glasses',10],['atg',5],['ukulele',3],['mag',2]],
    [['glass',2],['clover',1],['transcend',1]])
]});

surv({id:'falseson', ru:'Ложный сын', en:'The False Son', dlc:'sots', emoji:'🗿', color:'#d9c6ff', builds:[
  B('Лунный колосс','Гигантский запас здоровья и урон в упор','Новичкам',
    'Ложный сын — танк: чем больше здоровья и брони, тем дольше живёт и тем сильнее бьёт.',
    [['ЛКМ','Клуб отверженных','Club of the Forsaken'],['ПКМ','Лунные шипы','Lunar Spikes'],['Shift','Шаг братьев','Step of the Brothers'],['R','Лазер отца','Laser of the Father']],
    [['teddy',8],['razor',3],['scythe',2],['leech',3]],
    [['infusion',8],['aegis',1],['rack',1],['afterburner',1]],
    [['glass',3],['clover',1],['dio',1]]),
  B('Лазер отца','Бурст по площади и урон по боссам','Средне',
    '«Лазер отца» испаряет всё в линии. Криты и скорость атаки делают заряд быстрее.',
    [['ЛКМ','Клуб отверженных','Club of the Forsaken'],['ПКМ','Лунные колья','Lunar Stakes'],['Shift','Воля меридиана',"Meridian's Will"],['R','Лазер отца','Laser of the Father']],
    [['glasses',10],['aprounds',5],['atg',6],['ukulele',4]],
    [['mag',3],['afterburner',1],['fuel',2],['scythe',2]],
    [['clover',1],['behemoth',1],['glass',2]])
]});

/* --- Alloyed Collective --- */
surv({id:'drifter', ru:'Бродяга', en:'Drifter', dlc:'ac', emoji:'🎒', color:'#b5e6a8', builds:[
  B('Мусорный хлам','Живучесть и постоянный поток хлама','Новичкам',
    'Бродяга собирает хлам с врагов и обменивает его на временные предметы и урон.',
    [['ЛКМ','Грубая сила','Blunt Force'],['ПКМ','Уборка','Cleanup'],['Shift','Отобрать','Repossess'],['R','Спасение','Salvage']],
    [['teddy',8],['buckler',2],['leech',3],['scythe',2]],
    [['infusion',5],['topaz',5],['razor',3],['medkit',3]],
    [['aegis',1],['clover',1],['glass',2]]),
  B('Крит-мусорщица','Криты, кровотечение и хлам в каждом ударе','Средне',
    'Криты дают хлам и запускают кинжалы. Чем чаще бьём, тем больше ресурсов.',
    [['ЛКМ','Грубая сила','Blunt Force'],['ПКМ','Мусорный куб','Junk Cube'],['Shift','Торнадо-удар','Tornado Slam'],['R','Мастерская','Tinker']],
    [['glasses',10],['dagger',10],['atg',5],['ukulele',3]],
    [['scythe',2],['predatory',2],['mag',2],['feather',1]],
    [['clover',1],['behemoth',1],['glass',2]])
]});

surv({id:'operator', ru:'Оператор', en:'Operator', dlc:'ac', emoji:'🛰️', color:'#9fd8ff', builds:[
  B('Оператор дронов','Дроны делают работу, ты командуешь','Новичкам',
    'Дроны стреляют, лечат и летают. Накачиваем их урон и выживаемость.',
    [['ЛКМ','H3-11 OCR','H3-11 OCR Custom'],['ПКМ','ADMIN-OVERRIDE','ADMIN-OVERRIDE'],['Shift','Протокол подъёма','Ascent Protocol'],['R','Ядро выброса','Ejection Core']],
    [['banner',3],['topaz',6],['teddy',6],['ukulele',3]],
    [['mag',3],['atg',5],['catalyst',1],['fuel',2]],
    [['clover',1],['behemoth',1],['glass',2]]),
  B('Огневая поддержка','Максимальный урон с основного оружия','Средне',
    'Играем от «H3-11» и «ADMIN-OVERRIDE»: дроны добивают, ты держишь линию огня.',
    [['ЛКМ','H3-11 OCR','H3-11 OCR Custom'],['ПКМ','ADMIN-OVERRIDE','ADMIN-OVERRIDE'],['Shift','Протокол подъёма','Ascent Protocol'],['R','Ядро выброса','Ejection Core']],
    [['glasses',10],['aprounds',5],['atg',6],['scythe',2]],
    [['dagger',8],['ukulele',4],['quail',2],['mag',2]],
    [['clover',1],['glass',2],['behemoth',1]])
]});

/* --- Hallowed Concepts --- */
surv({id:'acolyte', ru:'Послушница', en:'Acolyte', dlc:'hc', emoji:'🩸', color:'#ff9fd0', builds:[
  B('Жатва душ','Кровавое лечение и накопление убеждений','Опытным',
    'Послушница лечится от нанесённого урона. Чем агрессивнее игра, тем больше здоровья.',
    [['ЛКМ','Разрез клинком','Blade Slice'],['ПКМ','Бросок бола','Bola Throw'],['Shift','Клинок-праща','Blade Sling'],['R','Жертва','Sacrifice']],
    [['scythe',2],['leech',3],['infusion',8],['nkuhana',1]],
    [['glass',2],['dagger',10],['predatory',2],['rack',1]],
    [['clover',1],['transcend',1],['behemoth',1]]),
  B('Кровавый вихрь','Скорость атаки и урон по площади','Средне',
    'Быстрые серии ударов кормят криты и кинжалы. Ульта добивает всё, что осталось.',
    [['ЛКМ','Разрез клинком','Blade Slice'],['ПКМ','Банка душ','Soul Jar'],['Shift','Дротик','Javelin'],['R','Жертва','Sacrifice']],
    [['glasses',10],['dagger',10],['atg',5],['ukulele',3]],
    [['shuriken',3],['scythe',2],['afterburner',1],['predatory',2]],
    [['clover',1],['behemoth',1],['glass',2]])
]});

surv({id:'enforcer', ru:'Правоприменитель', en:'Enforcer', dlc:'hc', emoji:'🛡️', color:'#8fa9c9', builds:[
  B('Стальная стена','Щит, блок и дробовик в упор','Новичкам',
    'Держим оборонительную стойку, отражаем снаряды и бьём в упор. Очень прощает ошибки.',
    [['ЛКМ','Швабра','Trenchbroom'],['ПКМ','Стальная защита','Steel Protection'],['Shift','Щитовой таран','Shield Tackle'],['R','Точка сбора','Rally Point']],
    [['teddy',10],['buckler',3],['razor',3],['leech',3]],
    [['topaz',6],['medkit',3],['aegis',1],['rack',1]],
    [['clover',1],['dio',1],['glass',2]]),
  B('Дробовик в упор','Урон с «Швабры» и контроль толпы','Средне',
    'Бьём плотно и часто. Таран и граната держат врагов на дистанции выстрела.',
    [['ЛКМ','Швабра','Trenchbroom'],['ПКМ','Шрапнельная граната','Shrapnel Grenade'],['Shift','Вытяжной трос','Ripcord'],['R','Точка сбора','Rally Point']],
    [['glasses',10],['aprounds',5],['atg',5],['mag',3]],
    [['dagger',8],['scythe',2],['quail',2],['afterburner',1]],
    [['clover',1],['glass',3],['behemoth',1]])
]});

/* --- особый --- */
surv({id:'heretic', ru:'Еретик', en:'Heretic', dlc:'extra', emoji:'🕯️', color:'#d7a8ff', builds:[
  B('Полное перерождение','Секретный персонаж из четырёх лунных предметов','Опытным',
    'Собери все четыре предмета ереси — и станешь Еретиком. Дальше всё решает лечение и урон.',
    [['ЛКМ','Голодный взгляд','Hungering Gaze'],['ПКМ','Режущий вихрь','Slicing Maelstrom'],['Shift','Растворение во тьме','Shadowfade'],['R','Никогда больше','Nevermore']],
    [['visions',1],['hooks',1],['steps',1],['essence',1]],
    [['glass',2],['transcend',1],['beads',1],['egocentrism',1]],
    [['clover',1],['aegis',1],['rack',1]])
]});

/* ============ универсальные билды ============ */
surv({id:'universal', ru:'Универсальные билды', en:'Universal', dlc:'universal', emoji:'✨', color:'#9fb8ff', builds:[
  B('Крит-процесс','Работает почти на любом оружии: больше критов — больше проков','Новичкам',
    'Универсальная база: скорость атаки и криты превращают каждое попадание в шанс запустить ракеты, молнии и кровотечение. Подходит всем, кто бьёт часто.',
    [],
    [['glasses',10],['syringe',10],['ukulele',3],['atg',5]],
    [['scythe',2],['predatory',2],['dagger',8],['mag',2]],
    [['clover',1],['behemoth',1],['watch',2]]),
  B('Живучий танк','Блок, лечение и запас здоровья — прощает почти любую ошибку','Новичкам',
    'Классическая «страховка» для любого выжившего: блоки, лечение и максимальное здоровье. Хорошо заходит на Монсуне и в незнакомых билдах.',
    [],
    [['teddy',10],['leech',4],['infusion',8],['buckler',2]],
    [['topaz',6],['medkit',3],['scythe',2],['razor',2]],
    [['aegis',1],['rack',1],['dio',1]]),
  B('Стеклянная пушка','Максимальный урон, но каждое попадание может стать последним','Опытным',
    'Стекло удваивает урон и режет здоровье. Играем от дистанции и уклонений: убиваем раньше, чем нас успевают задеть.',
    [],
    [['glass',3],['glasses',10],['aprounds',5],['atg',5]],
    [['scythe',2],['predatory',2],['mag',3],['bandolier',2]],
    [['clover',1],['transcend',1],['feather',1]]),
  B('Спидран и мобильность','Скорость, прыжки и уклонение: темп важнее урона','Средне',
    'Билд на перемещение: быстрее собираем лут, легче уходим от пачек и боссов. Работает на всех, кто умеет бегать и прыгать.',
    [],
    [['hoof',3],['drink',3],['feather',1],['quail',2]],
    [['mocha',3],['whip',1],['stealth',1],['mag',2]],
    [['afterburner',1],['purity',1],['clover',1]]),
  B('AoE-чистильщик','Одно убийство запускает цепную реакцию по всей пачке','Средне',
    'Поджог, взрывы и молнии на убийствах. Чем плотнее враги, тем быстрее они исчезают — идеально для телепортов и волн.',
    [],
    [['gas',4],['wisp',3],['ukulele',3],['ceredagger',1]],
    [['ignition',2],['dagger',8],['voidflame',1],['razor',3]],
    [['behemoth',1],['clover',1],['hook',1]]),
  B('Босс-киллер','Бурст по одной цели: боссы и элиты умирают за залп','Средне',
    'Концентрированный урон по одиночной цели: бронебойные патроны, криты и ракеты. Хорошо дополняет любой персонаж с сильным основным оружием.',
    [],
    [['aprounds',5],['glasses',10],['atg',6],['perforator',1]],
    [['mag',3],['bandolier',2],['scythe',2],['watch',2]],
    [['clover',1],['behemoth',1],['glass',2]])
]});

/* ============ состояние ============ */
let active = S[0].id;
let dlcFilter = 'all';
let query = '';
const byId = id => S.find(s => s.id === id);

/* ============ утилиты ============ */
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const diffClass = d => d === 'Новичкам' ? 'd-easy' : d === 'Средне' ? 'd-mid' : 'd-hard';
const plural = (n, one, few, many) => {
  const m10 = n % 10, m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
  return many;
};
const setAccent = c => document.documentElement.style.setProperty('--accent', c);
const fmtCount = n => '×' + n;
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const imgTag = (src, extra = '') =>
  `<img src="${esc(src)}" alt="" ${extra} onerror="this.parentElement.classList.add('noimg');this.remove()">`;

function itemHTML(id, count){
  const it = ITEMS[id];
  if(!it) return '';
  return `<div class="item" style="--rc:${RAR[it.r].c}" title="${esc(it.ru)} — ${esc(it.note)}" data-s="${esc((it.ru + ' ' + it.en).toLowerCase())}">
    <span class="ic">${imgTag('icons/items/' + id + '.png')}<span class="fb">${it.e}</span></span>
    <span class="nm"><b>${esc(it.ru)}</b><i>${esc(it.en)}</i></span>
    <span class="cnt">${fmtCount(count)}</span>
  </div>`;
}

function groupHTML(title, list){
  if(!list || !list.length) return '';
  return `<div class="group">
    <div class="gtitle">${esc(title)}</div>
    <div class="itgrid">${list.map(([id, n]) => itemHTML(id, n)).join('')}</div>
  </div>`;
}

function buildHTML(b, i){
  const skills = (b.skills || []).map(([k, ru, en]) =>
    `<div class="sk" title="${esc(en)}">
      <span class="skico">${imgTag('icons/skills/' + slug(en) + '.png')}<span class="fb">✦</span></span>
      <div class="sktx"><div class="key">${esc(k)}</div><div class="sn">${esc(ru)}</div></div>
    </div>`).join('');
  const skillsBlock = skills ? `<div class="skills">${skills}</div>` : '';
  const searchBlob = esc((b.name + ' ' + b.tag + ' ' + b.core.map(x=>ITEMS[x[0]]?.ru || '').join(' ')).toLowerCase());
  return `<article class="build" data-name="${searchBlob}">
    <div class="bhead">
      <span class="num">${i + 1}</span>
      <div><h3>${esc(b.name)}</h3><p>${esc(b.tag)}</p></div>
      <span class="diff ${diffClass(b.diff)}">${esc(b.diff)}</span>
    </div>
    <div class="style">${esc(b.style)}</div>
    ${skillsBlock}
    ${groupHTML('Ядро билда', b.core)}
    ${groupHTML('Хорошо заходит', b.extra)}
    ${groupHTML('По ситуации / риск', b.sit)}
  </article>`;
}

/* ============ рендер ============ */
function renderSide(){
  const side = document.getElementById('side');
  let html = '';
  const order = ['universal','base','sotv','sots','ac','hc','extra'];
  side.innerHTML = html;
  const chips = `<div class="dlc-chips">
    ${[['all','Все'],...order.map(k => [k, k === 'extra' ? 'Особый' : DLC[k]])]
      .map(([k, label]) => `<span class="chip ${dlcFilter === k ? 'on' : ''}" data-dlc="${k}">${esc(label)}</span>`).join('')}
  </div>`;
  html = chips;
  for(const k of order){
    if(dlcFilter !== 'all' && dlcFilter !== k) continue;
    const list = S.filter(s => s.dlc === k);
    if(!list.length) continue;
    html += `<div class="grp">${esc(k === 'extra' ? 'Особый' : DLC[k])}</div>`;
    html += list.map(s => `<button class="sv ${s.id === active ? 'on' : ''}" data-id="${s.id}" style="--sc:${s.color}">
        <span class="av">${imgTag('icons/survivors/' + s.id + '.png')}<span class="fb">${s.emoji}</span></span>
        <span class="nm">${esc(s.ru)}<small>${esc(s.en)}</small></span>
      </button>`).join('');
  }
  side.innerHTML = html;

  side.querySelectorAll('.chip').forEach(el => el.onclick = () => {
    dlcFilter = el.dataset.dlc;
    const visible = S.filter(s => dlcFilter === 'all' || s.dlc === dlcFilter);
    if(!visible.some(s => s.id === active)) active = visible[0].id;
    renderAll();
  });
  side.querySelectorAll('.sv').forEach(el => el.onclick = () => {
    active = el.dataset.id;
    history.replaceState(null, '', '#' + active);
    renderAll();
    window.scrollTo({top:0, behavior:'smooth'});
  });
}

function renderMain(){
  const s = byId(active);
  setAccent(s.color);
  const builds = s.builds.length;
  const meta = s.id === 'universal'
    ? `<b>Universal</b> · билды, которые работают почти на любом выжившем · <b>${builds}</b> ${plural(builds,'билд','билда','билдов')}`
    : `<b>${esc(s.en)}</b> · ${esc(s.dlc === 'extra' ? 'секретный персонаж' : DLC[s.dlc])} · <b>${builds}</b> ${plural(builds,'билд','билда','билдов')}`;

  document.getElementById('hero').innerHTML = `
    <div class="row">
      <div class="big">${imgTag('icons/survivors/' + s.id + '.png', 'loading="eager"')}<span class="fb">${s.emoji}</span></div>
      <div>
        <h2>${esc(s.ru)}</h2>
        <p class="sub">${meta}</p>
      </div>
    </div>
    <div class="legend">
      ${Object.entries(RAR).map(([k, v]) => `<span><i class="dot" style="background:${v.c};color:${v.c}"></i>${v.ru}</span>`).join('')}
    </div>`;

  const buildsEl = document.getElementById('buildlist');
  buildsEl.innerHTML = s.builds.map(buildHTML).join('') +
    `<div class="empty hide" id="empty">Ничего не найдено. Попробуй другое название предмета.</div>`;

  const uni = (S.find(x => x.id === 'universal') || {builds:[]}).builds.length;
  const count = document.getElementById('foot');
  count.innerHTML = `Фанатская страница. Названия предметов и способностей — любительский перевод, рядом указан оригинал.
    Иконки предметов, способностей и персонажей взяты с <a href="https://riskofrain2.wiki.gg/wiki/Category:Item_icons" target="_blank" rel="noreferrer" style="color:#8fb0e6">riskofrain2.wiki.gg</a> и принадлежат их правообладателям.
    Список персонажей: 11 базовых + Heretic, Survivors of the Void (2), Seekers of the Storm (3),
    Alloyed Collective (2), Hallowed Concepts (Acolyte, Enforcer) — всего 21 персонаж. Плюс ${uni} универсальных билдов,
    которые подходят большинству <a class="secret" href="pages/egor.html" aria-label="Секрет">выживших</a>.`;

  applySearch();
}

function applySearch(){
  const q = query.trim().toLowerCase();
  document.querySelectorAll('.build').forEach(build => {
    let visible = 0;
    build.querySelectorAll('.item').forEach(it => {
      const ok = !q || it.dataset.s.includes(q);
      it.classList.toggle('hide', !ok);
      if(ok) visible++;
    });
    build.querySelectorAll('.group').forEach(g => {
      const any = [...g.querySelectorAll('.item')].some(i => !i.classList.contains('hide'));
      g.classList.toggle('hide', !any);
    });
    const nameMatch = !q || build.dataset.name.includes(q);
    build.classList.toggle('hide', q ? (visible === 0 && !nameMatch) : false);
  });
  const empty = document.getElementById('empty');
  if(empty){
    const anyBuild = [...document.querySelectorAll('.build')].some(b => !b.classList.contains('hide'));
    empty.classList.toggle('hide', anyBuild);
  }
}

function renderAll(){ renderSide(); renderMain(); }

/* ================================================================
   СТРАНИЦЫ
   ================================================================ */
const PAGE = (document.body && document.body.dataset ? document.body.dataset.page : '') || 'builds';

const PAGE_URL = {
  builds: 'index.html',
  items: 'pages/items.html',
  chars: 'pages/characters.html'
};

function goToPage(kind){
  const url = PAGE_URL[kind];
  if(url) location.href = url;
}

/* ================================================================
   КАТАЛОГ ПРЕДМЕТОВ
   ================================================================ */
const CATMETA = [
  ['common',    'Обычные',                'var(--common)',    'Белые: основа любого билда, встречаются чаще всего.'],
  ['uncommon',  'Необычные',              'var(--uncommon)',  'Зелёные: сильные усилители, ради них стоит открывать сундуки.'],
  ['legendary', 'Легендарные',            'var(--legendary)', 'Красные: меняют игру целиком, но падают редко.'],
  ['boss',      'Босс-предметы',          'var(--boss)',      'Жёлтые: награда за боссов и лунные очищения.'],
  ['lunar',     'Лунные',                 'var(--lunar)',     'Синие: мощный эффект с серьёзным штрафом.'],
  ['void',      'Пустотные',              'var(--void)',      'Фиолетовые: заменяют обычные предметы, часто «порченные».'],
  ['meal',      'Еда',                    'var(--meal)',      'Meal: усиливают здоровье и регенерацию.'],
  ['hallowed',  'Святые',                 'var(--hallowed)',  'Hallowed: награда за очищение проклятий.'],
  ['hex',       'Проклятия (Hex)',        'var(--hex)',       'Hex: мешают и наказывают. Нужны для очищения и секретов.'],
  ['page',      'Страницы (Page)',        'var(--page)',      'Page: открывают ритуалы в Hallowed Concepts.'],
  ['equipment', 'Снаряжение',             'var(--equip)',     'Equipment: активная кнопка Q с кулдауном.'],
  ['lunar_eq',  'Лунное снаряжение',      'var(--lunar)',     'Лунное снаряжение: рискованные активные эффекты.'],
  ['elite_eq',  'Аспекты (элитное снаряжение)', '#ff9e7a',    'Elite Equipment: превращают вас в элиту.']
];

let itemFilterCat = 'all';

function itemCard(it){
  return `<article class="icard" style="--rc:${it.color}" data-q="${esc((it.ru + ' ' + it.en + ' ' + it.eff + ' ' + it.when).toLowerCase())}">
    <div class="chead">
      <span class="cic">${imgTag('icons/items/' + it.id + '.png')}<span class="fb">📦</span></span>
      <span class="cnm"><b>${esc(it.ru)}</b><i>${esc(it.en)}</i></span>
    </div>
    <p class="ceff">${esc(it.eff)}</p>
    <p class="cwhen"><b>Когда брать:</b> ${esc(it.when)}</p>
  </article>`;
}

function renderItems(){
  const filters = document.getElementById('catFilters');
  const body = document.getElementById('catBody');
  const q = query.trim().toLowerCase();

  if(!filters.dataset.ready){
    filters.dataset.ready = '1';
    const total = CATMETA.reduce((n, [k]) => n + (CATALOG[k] || []).length, 0);
    filters.innerHTML = `<span class="chip ${itemFilterCat === 'all' ? 'active' : ''}" data-cat="all" style="--c:var(--accent)"><span class="dot"></span>Все <b style="opacity:.7;font-weight:700">${total}</b></span>` +
      CATMETA.map(([k, ru, c]) => `<span class="chip ${itemFilterCat === k ? 'active' : ''}" data-cat="${k}" style="--c:${c}"><span class="dot"></span>${esc(ru)} <b style="opacity:.7;font-weight:700">${(CATALOG[k] || []).length}</b></span>`).join('');
    filters.querySelectorAll('[data-cat]').forEach(el => el.onclick = () => {
      itemFilterCat = el.dataset.cat;
      filters.querySelectorAll('[data-cat]').forEach(x => x.classList.toggle('active', x === el));
      renderItems();
    });
  }

  let shown = 0, html = '';
  for(const [k, ru, c] of CATMETA){
    if(itemFilterCat !== 'all' && itemFilterCat !== k) continue;
    const list = (CATALOG[k] || []).map(it => ({ ...it, color: c }));
    const visible = q ? list.filter(it => (it.ru + ' ' + it.en + ' ' + it.eff + ' ' + it.when).toLowerCase().includes(q)) : list;
    if(!visible.length) continue;
    shown += visible.length;
    html += `<section class="catsec">
      <div class="cathead" style="--rc:${c}"><i class="dot" style="background:${c};color:${c}"></i><h3>${esc(ru)}</h3><small>${esc(CATMETA.find(m => m[0] === k)[3] || '')}</small><span class="n">${visible.length}</span></div>
      <div class="catgrid">${visible.map(itemCard).join('')}</div>
    </section>`;
  }
  body.innerHTML = html || `<div class="pempty">Ничего не найдено. Попробуй другое название или сбрось фильтр редкости.</div>`;
  document.getElementById('itemsFound').textContent = `Показано: ${shown} предметов`;
}

/* ================================================================
   ПЕРСОНАЖИ · СКИЛЛЫ И ОБЛИКИ
   ================================================================ */
const PACK_COLOR = {
  base: 'var(--p-base)', sotv: 'var(--p-sotv)', sots: 'var(--p-sots)',
  ac: 'var(--p-ac)', hc: 'var(--p-hc)'
};
const cs = { pack: 'all', type: 'all' };
const SKIN_ID = { 'MUL-T': 'mult', 'Void Fiend': 'voidfiend', 'False Son': 'falseson' };
const survId = name => SKIN_ID[name] || slug(name);
const DEFAULT_SURV = new Set(['Commando','Huntress','MUL-T','Engineer','Artificer','Mercenary','REX','Loader','Acrid']);

/* ---------- профиль игрока ---------- */
const PROFILE_KEY = 'ror2profile.v1';
let profile = null;
let onlyLocked = false;

function parseProfileXml(text){
  if(!/<UserProfile[\s>]/i.test(text) || !/<achievementsList>/i.test(text)){
    throw new Error('Это не похоже на файл профиля Risk of Rain 2.');
  }
  const achRaw = (text.match(/<achievementsList>([\s\S]*?)<\/achievementsList>/i) || [,''])[1];
  const achList = achRaw.split(/\s+/).filter(Boolean).map(s => s.toUpperCase());
  const ach = new Set(achList);
  const unlocks = [...text.matchAll(/<unlock>([^<]+)<\/unlock>/gi)].map(m => m[1].trim());
  const unlockSet = new Set(unlocks);
  const eclipse = {};
  for(const u of unlocks){
    const m = u.match(/^Eclipse\.([^.]+)\.(\d+)$/i);
    if(m) eclipse[m[1]] = Math.max(eclipse[m[1]] || 0, Number(m[2]));
  }
  const coins = Number((text.match(/<coins>(\d+)<\/coins>/i) || [,'0'])[1]) || 0;
  return { ach, unlocks: unlockSet, eclipse, coins, achCount: ach.size, at: Date.now() };
}

function entryState(sv, e){
  if(!profile) return '';
  const keys = CMAP[sv.name + '|' + e[0]] || [];
  const owned = keys.some(k => profile.ach.has(k.toUpperCase()));
  return owned ? 'owned' : 'locked';
}

function profileStats(){
  let owned = 0, total = 0, maxEcl = 0, survivors = 0;
  const eclList = [];
  for(const sv of CSURV){
    if(profile && profile.unlocks.has('Characters.' + CBODY[sv.name])) survivors++;
    const e = profile ? (profile.eclipse[CBODY[sv.name]] || 0) : 0;
    if(e > 0) eclList.push({ name: sv.name, level: e });
    if(e > maxEcl) maxEcl = e;
    for(const entry of [...sv.skills, ...sv.skins]){
      total++;
      if(entryState(sv, entry) === 'owned') owned++;
    }
  }
  eclList.sort((a, b) => b.level - a.level);
  return { owned, total, maxEcl, survivors, eclList };
}

function profileStatus(){
  const el = document.getElementById('profileStatus');
  const bar = document.getElementById('profileBar');
  const clear = document.getElementById('profileClear');
  bar.classList.toggle('ok', !!profile);
  clear.classList.toggle('hide', !profile);
  const only = document.getElementById('onlyLocked');
  only.disabled = !profile;
  if(!profile){
    el.innerHTML = 'Профиль не загружен: скиллы и облики показаны без отметок.';
    return;
  }
  const st = profileStats();
  const nm = String(profile.name || 'Профиль');
  const short = /^[0-9a-f-]{18,}$/i.test(nm) ? nm.slice(0, 8) + '…' : nm;
  el.innerHTML = `<b>${esc(short)}</b> · достижений: <b>${profile.achCount}</b> · ` +
    `открыто <span class="em">${st.owned} из ${st.total}</span> скиллов и обликов` +
    (st.eclList.length
      ? ` · затмение: ${st.eclList.map(x => `<b>${esc(x.name)}</b> ${x.level}/8`).join(', ')}`
      : '') +
    (profile.coins ? ` · лунных монет: <b>${profile.coins}</b>` : '');
}

function saveProfile(){
  try{
    localStorage.setItem(PROFILE_KEY, JSON.stringify({
      name: profile.name, at: profile.at, ach: [...profile.ach],
      unlocks: [...profile.unlocks], eclipse: profile.eclipse,
      coins: profile.coins, achCount: profile.achCount
    }));
  }catch(e){ /* приватный режим — просто не сохраняем */ }
}

function restoreProfile(){
  let raw = null;
  try{ raw = localStorage.getItem(PROFILE_KEY); }catch(e){}
  if(!raw) return;
  try{
    const p = JSON.parse(raw);
    profile = {
      name: p.name, at: p.at, ach: new Set((p.ach || []).map(x => String(x).toUpperCase())),
      unlocks: new Set(p.unlocks || []), eclipse: p.eclipse || {},
      coins: p.coins || 0, achCount: p.achCount || (p.ach || []).length
    };
  }catch(e){ profile = null; }
}

async function loadProfileFile(file){
  const bar = document.getElementById('profileBar');
  bar.classList.remove('err');
  try{
    const text = await file.text();
    const p = parseProfileXml(text);
    p.name = file.name.replace(/\.xml$/i, '');
    profile = p;
    saveProfile();
    profileStatus();
    renderChars();
  }catch(err){
    bar.classList.add('err');
    document.getElementById('profileStatus').innerHTML =
      `<span class="war">Не удалось прочитать файл:</span> ${esc(err.message)}`;
  }
}

function initProfile(){
  restoreProfile();
  profileStatus();
  const input = document.getElementById('profileFile');
  input.addEventListener('change', () => {
    const f = input.files && input.files[0];
    if(f) loadProfileFile(f);
    input.value = '';
  });
  document.getElementById('profileClear').addEventListener('click', () => {
    profile = null;
    try{ localStorage.removeItem(PROFILE_KEY); }catch(e){}
    document.getElementById('profileBar').classList.remove('err');
    onlyLocked = false;
    document.getElementById('onlyLocked').checked = false;
    profileStatus();
    renderChars();
  });
  document.getElementById('onlyLocked').addEventListener('change', ev => {
    onlyLocked = ev.target.checked;
    renderChars();
  });
  const bar = document.getElementById('profileBar');
  ['dragenter', 'dragover'].forEach(ev => bar.addEventListener(ev, e => {
    e.preventDefault();
    bar.classList.add('drag');
  }));
  ['dragleave', 'drop'].forEach(ev => bar.addEventListener(ev, e => {
    e.preventDefault();
    bar.classList.remove('drag');
  }));
  bar.addEventListener('drop', e => {
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if(f) loadProfileFile(f);
  });
}

function packChip(p){
  const m = CPACK[p] || { short: p, title: p };
  return `<span class="packchip" style="--c:${PACK_COLOR[p] || 'var(--accent)'}">${esc(m.short)}</span>`;
}

function charEntry(sv, e, kind, c){
  const st = entryState(sv, e);
  const chip = st ? `<span class="estate ${st === 'owned' ? 'on' : 'off'}">${st === 'owned' ? '✓ есть' : '🔒 нет'}</span>` : '';
  return `<li class="${st}">
    <span class="pico">${imgTag('icons/' + kind + '/' + slug(e[0]) + '.png')}<span class="fb">${kind === 'skills' ? '✦' : '🎨'}</span></span>
    <div class="pentry">
      <div class="row"><b>${esc(e[0])}</b>${packChip(e[2])}<span class="tag">${esc(e[1])}</span>${chip}</div>
      <p>${esc(e[3])}</p>
    </div>
  </li>`;
}

function charBlock(title, list, kind, c, emptyText, sv){
  return `<div class="pblock"><h4>${title} <span class="n">${list.length}</span></h4>` +
    (list.length ? `<ul class="plist">${list.map(e => charEntry(sv, e, kind, c)).join('')}</ul>` : `<p class="pempty">${emptyText}</p>`) + `</div>`;
}

function renderChars(){
  const grid = document.getElementById('charGrid');
  const q = query.trim().toLowerCase();
  const match = e => !q || (e[0] + ' ' + e[1] + ' ' + e[3]).toLowerCase().includes(q);
  let cards = 0, records = 0, html = '';

  for(const s of CSURV){
    const col = PACK_COLOR[s.pack] || 'var(--accent)';
    let skills = (cs.type === 'skins' ? [] : s.skills.filter(e => (cs.pack === 'all' || e[2] === cs.pack) && match(e)));
    let skins = (cs.type === 'skills' ? [] : s.skins.filter(e => (cs.pack === 'all' || e[2] === cs.pack) && match(e)));
    if(onlyLocked && profile){
      skills = skills.filter(e => entryState(s, e) === 'locked');
      skins = skins.filter(e => entryState(s, e) === 'locked');
    }
    if(!skills.length && !skins.length) continue;
    cards++; records += skills.length + skins.length;

    const showSkills = cs.type !== 'skins' && !(onlyLocked && profile && !skills.length);
    const showSkins = cs.type !== 'skills' && !(onlyLocked && profile && !skins.length);

    const allEntries = [...s.skills, ...s.skins];
    const owned = allEntries.filter(e => entryState(s, e) === 'owned').length;
    const total = allEntries.length;
    const ecl = profile ? (profile.eclipse[CBODY[s.name]] || 0) : 0;
    const charOwned = profile ? (DEFAULT_SURV.has(s.name) || profile.unlocks.has('Characters.' + CBODY[s.name]) || owned > 0 || ecl > 0) : null;
    const badges = profile
      ? (charOwned ? `<span class="pbadge own">персонаж открыт</span>` : '') +
        (ecl ? `<span class="pbadge ecl" title="Пройденный уровень затмения: ${ecl} из 8">⚡ Затмение ${ecl}/8</span>` : '') +
        `<span class="pbadge own">✓ ${owned}/${total}</span>`
      : '';

    const blocks = [];
    if(showSkills) blocks.push(charBlock('Скиллы', skills, 'skills', col, s.skills.length ? 'В этом фильтре умений нет.' : 'Альтернативных умений нет.', s));
    if(showSkins) blocks.push(charBlock('Облики', skins, 'skins', col, s.skins.length ? 'В этом фильтре обликов нет.' : 'Обликов нет.', s));

    const counts = [];
    if(showSkills) counts.push(`${skills.length} ${plural(skills.length, 'скилл', 'скилла', 'скиллов')}`);
    if(showSkins) counts.push(`${skins.length} ${plural(skins.length, 'облик', 'облика', 'обликов')}`);

    html += `<article class="pcard" style="--c:${col}">
      <div class="phead">
        <div class="pavatar"><span>${esc(s.name.slice(0, 2).toUpperCase())}</span>${imgTag('icons/survivors/' + survId(s.name) + '.png')}</div>
        <div style="min-width:0">
          <h2>${esc(s.name)}</h2>
          <div class="pmeta">${packChip(s.pack)}<span>${esc((CPACK[s.pack] || {}).title || '')}</span><span>·</span><span>${esc(s.role)}</span>${badges}</div>
        </div>
        <div class="pcounts">${counts.join('<br>')}</div>
      </div>
      ${blocks.join('')}
    </article>`;
  }
  grid.innerHTML = html || `<div class="pempty">Ничего не найдено. Попробуй другое название или сбрось фильтры.</div>`;
  const st = profile ? profileStats() : null;
  document.getElementById('charsFound').textContent = st
    ? `Показано: ${records} · персонажей: ${cards} · открыто ${st.owned}/${st.total}`
    : `Найдено: ${records} · персонажей: ${cards}`;
}

function initCharsFilters(){
  const chips = document.getElementById('packChips');
  const packs = [['all', 'Все', 'var(--accent)'], ...Object.keys(CPACK).map(k => [k, CPACK[k].short, PACK_COLOR[k]])];
  chips.innerHTML = packs.map(([id, label, c]) =>
    `<button class="chip ${id === 'all' ? 'active' : ''}" data-pack="${id}" style="--c:${c}" title="${id === 'all' ? 'Все дополнения' : esc(CPACK[id].title)}">${esc(label)}</button>`).join('');
  chips.addEventListener('click', e => {
    const b = e.target.closest('[data-pack]');
    if(!b) return;
    cs.pack = b.dataset.pack;
    chips.querySelectorAll('.chip').forEach(x => x.classList.toggle('active', x === b));
    renderChars();
  });
  const seg = document.getElementById('typeSeg');
  seg.addEventListener('click', e => {
    const b = e.target.closest('[data-type]');
    if(!b) return;
    cs.type = b.dataset.type;
    seg.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
    renderChars();
  });
}

/* ================================================================
   ПОИСК И ИНИЦИАЛИЗАЦИЯ
   ================================================================ */
function runSearch(){
  if(PAGE === 'builds') applySearch();
  else if(PAGE === 'items') renderItems();
  else if(PAGE === 'chars') renderChars();
}

const qEl = document.getElementById('q');
if(qEl) qEl.addEventListener('input', e => {
  query = e.target.value;
  runSearch();
});

/* глубокая ссылка и запуск страницы */
(function init(){
  const h = decodeURIComponent(location.hash.replace('#', ''));

  if(PAGE === 'builds'){
    /* старые ссылки вида #items и #chars ведут на отдельные страницы */
    if(h === 'items' || h === 'chars'){ goToPage(h); return; }
    if(h && byId(h)) active = h;
    renderAll();
    return;
  }

  if(PAGE === 'items'){
    renderItems();
    return;
  }

  if(PAGE === 'chars'){
    initProfile();
    initCharsFilters();
    renderChars();
  }
})();
