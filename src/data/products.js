export const categories = [
  { id: 'juzik', title: 'Кольца', kz: 'Жүзік', cover: 'juzik-otau' },
  { id: 'bilezik', title: 'Браслеты', kz: 'Білезік', cover: 'bilezik-topsaly' },
  { id: 'syrga', title: 'Серьги', kz: 'Сырға', cover: 'syrga-tumarsha' },
  { id: 'alqa', title: 'Ожерелья', kz: 'Алқа', cover: 'alqa-tamaqsha' },
  { id: 'tumar', title: 'Амулеты', kz: 'Тұмар', cover: 'tumar-kun' },
  { id: 'sholpy', title: 'Для кос', kz: 'Шолпы', cover: 'sholpy-saqina' }
]

export const metals = [
  { id: 'silver', title: 'Серебро 925' },
  { id: 'gilded', title: 'Серебро с позолотой' }
]

export const stones = [
  { id: 'carnelian', title: 'Сердолик', color: '#c4452a' },
  { id: 'turquoise', title: 'Бирюза', color: '#36a49f' },
  { id: 'lapis', title: 'Лазурит', color: '#28469c' },
  { id: 'onyx', title: 'Оникс', color: '#24272b' },
  { id: 'pearl', title: 'Перламутр', color: '#e6e6e2' }
]

// Мастерские вымышленные
export const brands = [
  { id: 'jezkiik', title: 'Жезкиік', city: 'Жезказган', cover: 'alqa-onirjiek', color: '#5b1b11', text: 'Крупное серебро с сердоликом и зернью.' },
  { id: 'aqtuiin', title: 'Ақ Түйін', city: 'Туркестан', cover: 'bilezik-topsaly', color: '#0f3d40', text: 'Бирюза и широкие браслеты на шарнире.' },
  { id: 'saryarna', title: 'Сары Арна', city: 'Атырау', cover: 'tumar-boi', color: '#4a3510', text: 'Позолота, витые жгуты и монеты.' },
  { id: 'koksai', title: 'Көксай', city: 'Семей', cover: 'tumar-kun', color: '#1b2748', text: 'Лазурит, оникс и звонкие подвески.' }
]

const RING = ['16', '17', '18', '19', '20']
const WRIST = ['S, до 16 см', 'M, 16–18 см', 'L, от 18 см']

// added: дата появления в каталоге, от неё считаются новинки
export const products = [
  { id: 'juzik-otau', category: 'juzik', brand: 'jezkiik', title: 'Отау', type: 'Кольцо-купол', price: 38500, metal: 'silver', stone: 'carnelian', weight: 14, size: '24 × 30 мм', sizes: RING, stock: 6, added: '2026-11-28', tags: ['wedding'], text: 'Кольцо в форме юрты: высокий купол с пирамидками зерни и сердоликом на месте шаңырақа. Отау по-казахски значит дом молодой семьи.' },
  { id: 'juzik-kudagi', category: 'juzik', brand: 'aqtuiin', title: 'Құдағи', type: 'Кольцо на два пальца', price: 52000, metal: 'silver', stone: 'turquoise', weight: 22, size: '58 × 28 мм', sizes: RING, stock: 3, added: '2026-09-14', tags: ['wedding'], text: 'Кольцо сватьи: одна широкая пластина держится на двух шинках, как две семьи вместе. Его дарит мать невесты матери жениха.' },
  { id: 'juzik-mor', category: 'juzik', brand: 'saryarna', title: 'Мөр', type: 'Перстень-печатка', price: 46000, oldPrice: 57500, metal: 'gilded', stone: 'onyx', weight: 18, size: '22 × 24 мм', sizes: RING, stock: 5, added: '2026-08-02', tags: ['men'], text: 'Восьмигранная печатка с чёрным ониксом. По камню вырезан қошқар мүйіз, бараний рог.' },
  { id: 'juzik-qustumsyq', category: 'juzik', brand: 'jezkiik', title: 'Құстұмсық', type: 'Кольцо «птичий клюв»', price: 34900, metal: 'silver', stone: 'carnelian', weight: 12, size: '20 × 38 мм', sizes: RING, stock: 8, added: '2026-10-20', tags: ['daily'], text: 'Вытянутая пластина сужается кверху, как клюв. Овальный сердолик в касте с зернью, по бокам два маленьких камня.' },

  { id: 'bilezik-jumyr', category: 'bilezik', brand: 'jezkiik', title: 'Жұмыр', type: 'Разомкнутый браслет', price: 64000, metal: 'silver', stone: 'carnelian', weight: 46, size: 'толщина 9 мм', sizes: WRIST, stock: 4, added: '2026-10-05', tags: ['daily', 'men'], text: 'Круглый гладкий браслет с сердоликом на концах. Резные пояски делят его на части, между ними бараньи рога. Не застёгивается, надевается боком.' },
  { id: 'bilezik-topsaly', category: 'bilezik', brand: 'aqtuiin', title: 'Топсалы', type: 'Широкий браслет на шарнире', price: 98000, metal: 'silver', stone: 'turquoise', weight: 72, size: 'ширина 34 мм', sizes: WRIST, stock: 2, added: '2026-12-10', tags: ['wedding'], text: 'Широкая полоса из двух половин на шарнире. Три бирюзы, ряды зерни по краям и гравировка между камнями.' },
  { id: 'bilezik-bes', category: 'bilezik', brand: 'jezkiik', title: 'Бес білезік', type: 'Браслет с кольцами', price: 126000, metal: 'silver', stone: 'carnelian', weight: 88, size: 'длина 17 см', sizes: WRIST, stock: 1, added: '2026-12-16', tags: ['wedding'], text: 'Браслет соединён цепочками с тремя кольцами и закрывает тыльную сторону ладони. Праздничная вещь, раньше её надевали на свадьбу.' },
  { id: 'bilezik-burama', category: 'bilezik', brand: 'saryarna', title: 'Бұрама', type: 'Витой браслет', price: 71200, oldPrice: 89000, metal: 'gilded', stone: 'turquoise', weight: 51, size: 'толщина 11 мм', sizes: WRIST, stock: 3, added: '2026-07-18', tags: ['daily'], text: 'Жгут из толстой позолоченной проволоки. На концах овальная бирюза в кастах с зернью.' },

  { id: 'syrga-ai', category: 'syrga', brand: 'aqtuiin', title: 'Ай', type: 'Серьги-полумесяцы', price: 32000, metal: 'silver', stone: 'turquoise', weight: 15, size: 'длина 62 мм', stock: 7, added: '2026-11-12', tags: ['daily'], text: 'Полумесяц на трёх цепочках, в середине бирюза. Снизу пять лепестков, они тихо звенят при ходьбе.' },
  { id: 'syrga-salpynshaq', category: 'syrga', brand: 'jezkiik', title: 'Салпыншақ', type: 'Серьги с подвесками', price: 28800, oldPrice: 36000, metal: 'silver', stone: 'carnelian', weight: 17, size: 'длина 70 мм', stock: 9, added: '2026-06-25', tags: ['naive'], text: 'Круглый сердолик, под ним треугольник с горкой зерни и ряд подвесок: камешки вперемежку с бубенчиками.' },
  { id: 'syrga-kumbez', category: 'syrga', brand: 'saryarna', title: 'Күмбез', type: 'Серьги-купола', price: 44500, metal: 'gilded', stone: 'pearl', weight: 19, size: 'длина 56 мм', stock: 4, added: '2026-12-08', tags: ['wedding'], text: 'Позолоченные купола с пирамидками зерни по краю. Под каждым семь подвесок с перламутром на цепочках разной длины.' },
  { id: 'syrga-tumarsha', category: 'syrga', brand: 'koksai', title: 'Тұмарша', type: 'Серьги-треугольники', price: 35400, metal: 'silver', stone: 'lapis', weight: 16, size: 'длина 66 мм', stock: 6, added: '2026-10-30', tags: ['daily'], text: 'Треугольник тұмара в миниатюре: лазурит, тонкая гравировка по контуру и шесть подвесок.' },

  { id: 'alqa-onirjiek', category: 'alqa', brand: 'jezkiik', title: 'Өңіржиек', type: 'Нагрудное украшение', price: 245000, metal: 'silver', stone: 'carnelian', weight: 210, size: '180 × 220 мм', stock: 1, added: '2026-12-18', tags: ['wedding'], text: 'Три пластины на цепочках, каждая шире предыдущей, внизу бахрома из лепестков и бубенчиков. Главное украшение свадебного костюма, надевается поверх камзола.' },
  { id: 'alqa-tenge', category: 'alqa', brand: 'saryarna', title: 'Теңгелі алқа', type: 'Ожерелье с монетами', price: 87200, oldPrice: 109000, metal: 'gilded', stone: 'carnelian', weight: 64, size: 'длина 46 см', stock: 2, added: '2026-08-21', tags: ['naive'], text: 'Шесть монет с солнечным узором на цепочке и большой медальон с сердоликом. Под медальоном три подвески.' },
  { id: 'alqa-tamaqsha', category: 'alqa', brand: 'aqtuiin', title: 'Тамақша', type: 'Ожерелье под горло', price: 118000, metal: 'silver', stone: 'turquoise', weight: 82, size: 'длина 36–40 см', stock: 0, added: '2026-09-27', tags: ['wedding'], text: 'Девять подвижных пластин плотно лежат на шее. Бирюза чередуется с резным орнаментом, снизу лепестки.' },
  { id: 'alqa-monshaq', category: 'alqa', brand: 'jezkiik', title: 'Моншақ', type: 'Бусы с подвеской', price: 41600, metal: 'silver', stone: 'carnelian', weight: 58, size: 'длина 52 см', stock: 10, added: '2026-11-04', tags: ['naive', 'daily'], text: 'Бусины сердолика с серебряными вставками. Внизу маленький тұмар с пятью лепестками.' },

  { id: 'tumar-ushburysh', category: 'tumar', brand: 'jezkiik', title: 'Үшбұрыш', type: 'Треугольный тұмар', price: 48000, metal: 'silver', stone: 'carnelian', weight: 34, size: '64 × 58 мм', stock: 5, added: '2026-09-03', tags: ['daily'], text: 'Треугольник, привычная форма казахского амулета. Крупный сердолик, рога над ним и звенящая бахрома.' },
  { id: 'tumar-boi', category: 'tumar', brand: 'saryarna', title: 'Бойтұмар', type: 'Амулет-цилиндр', price: 76000, metal: 'gilded', stone: 'turquoise', weight: 48, size: '92 × 26 мм', stock: 3, added: '2026-12-05', tags: ['wedding'], text: 'Полый цилиндр, внутрь которого клали записку с пожеланием. Крышка справа снимается. Три бирюзы, монеты и лепестки.' },
  { id: 'tumar-kun', category: 'tumar', brand: 'koksai', title: 'Күн', type: 'Круглый амулет', price: 59900, metal: 'silver', stone: 'lapis', weight: 41, size: 'диаметр 62 мм', stock: 4, added: '2026-11-21', tags: ['men'], text: 'Солнце с шестнадцатью лучами. В центре лазурит, вокруг четыре пары бараньих рогов.' },
  { id: 'tumar-tamshy', category: 'tumar', brand: 'aqtuiin', title: 'Тамшы', type: 'Подвеска-капля', price: 43200, oldPrice: 54000, metal: 'silver', stone: 'turquoise', weight: 29, size: '46 × 60 мм', stock: 6, added: '2026-07-30', tags: ['daily'], text: 'Капля с большой овальной бирюзой и тремя бубенчиками. Носится на длинной цепочке, она идёт в комплекте.' },

  { id: 'sholpy-tenge', category: 'sholpy', brand: 'jezkiik', title: 'Теңгелі шолпы', type: 'Подвеска для кос', price: 56000, metal: 'silver', stone: 'carnelian', weight: 62, size: 'длина 19 см', stock: 4, added: '2026-10-11', tags: ['naive'], text: 'Три ряда монет на цепочках. Шолпы вплетают в косу, и при каждом шаге монеты звенят.' },
  { id: 'sholpy-shashbau', category: 'sholpy', brand: 'saryarna', title: 'Шашбау', type: 'Длинное украшение для косы', price: 92000, metal: 'gilded', stone: 'pearl', weight: 74, size: 'длина 28 см', stock: 2, added: '2026-12-12', tags: ['wedding'], text: 'Четыре ромба с перламутром идут вниз и постепенно расширяются. Крепится к концу косы за верхнюю пластину.' },
  { id: 'sholpy-saqina', category: 'sholpy', brand: 'aqtuiin', title: 'Сақина', type: 'Шолпы с кольцом', price: 49600, metal: 'silver', stone: 'turquoise', weight: 47, size: 'длина 20 см', stock: 5, added: '2026-11-16', tags: ['daily'], text: 'Кольцо с зернью и бирюзой, от него веером расходятся пять цепочек с лепестками.' },
  { id: 'sholpy-qonyrau', category: 'sholpy', brand: 'koksai', title: 'Қоңырау', type: 'Шолпы с колокольчиками', price: 50400, oldPrice: 63000, metal: 'silver', stone: 'onyx', weight: 53, size: 'длина 21 см', stock: 3, added: '2026-08-09', tags: ['naive'], text: 'Три купола с ониксом, под каждым бубенчики. Самые звонкие шолпы в каталоге.' }
]

export const collections = [
  { id: 'wedding', title: 'На свадьбу', text: 'Невесте, сватье и гостям', cover: 'alqa-tamaqsha', query: { tag: 'wedding' }, wide: 6 },
  { id: 'color', title: 'Добавьте цвета', text: 'Украшения с сердоликом', cover: 'juzik-qustumsyq', query: { stone: 'carnelian' }, wide: 6 },
  { id: 'naive', title: 'Наивные украшения', text: 'Монеты, бусы и бубенчики, ностальгия по детству', cover: 'alqa-monshaq', query: { tag: 'naive' }, wide: 12 },
  { id: 'daily', title: 'На каждый день', text: 'Лёгкие вещи', cover: 'syrga-ai', query: { tag: 'daily' }, wide: 4 },
  { id: 'gilded', title: 'С позолотой', text: 'Тёплый цвет', cover: 'bilezik-burama', query: { metal: 'gilded' }, wide: 4 },
  { id: 'men', title: 'Мужские', text: 'Перстни и браслеты', cover: 'juzik-mor', query: { tag: 'men' }, wide: 4 }
]

export const byId = (list, id) => list.find((item) => item.id === id)

const newest = [...products].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 8).map((p) => p.id)
export const isNew = (product) => newest.includes(product.id)
