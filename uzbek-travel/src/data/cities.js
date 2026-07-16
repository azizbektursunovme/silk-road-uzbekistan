// All city content in three languages.
// `dailyMin` is the minimum daily budget in UZS used by the cost model.
// `cover` is the card/hero image; `gallery` lists that city's monument images.
// Set `cover: null` for cities whose image is missing (renders a black frame).

const IMG = '/images/'

export const cities = [
  {
    slug: 'samarqand',
    dailyMin: 350000,
    cover: IMG + 'samarqand-registan.jpeg',
    gallery: [
      { src: IMG + 'samarqand-registan.jpeg', caption: { uz: 'Registon maydoni', ru: 'Площадь Регистан', en: 'The Registan' } },
      { src: IMG + 'samarqand-guriamir.jpeg', caption: { uz: 'Go‘ri Amir maqbarasi', ru: 'Мавзолей Гур-Эмир', en: 'Gur-e-Amir mausoleum' } },
    ],
    name: { uz: 'Samarqand', ru: 'Самарканд', en: 'Samarkand' },
    tagline: {
      uz: 'Ipak yo‘lining durdonasi',
      ru: 'Жемчужина Шёлкового пути',
      en: 'Jewel of the Silk Road',
    },
    badge: { uz: 'YuNESKO · Temuriylar poytaxti', ru: 'ЮНЕСКО · Столица Тимуридов', en: 'UNESCO · Timurid capital' },
    history: {
      uz: 'Samarqand — Markaziy Osiyodagi eng qadimiy shaharlardan biri, yoshi 2700 yildan oshgan. XIV asrda Amir Temur poytaxti sifatida Ipak yo‘lining durdonasiga aylangan. Registon maydonidagi uch madrasa va Go‘ri Amir maqbarasi bugungacha O‘zbekistonning eng mashhur ramzi bo‘lib qolmoqda.',
      ru: 'Самарканд — один из древнейших городов Центральной Азии, ему более 2700 лет. В XIV веке, будучи столицей Амира Тимура, он стал жемчужиной Великого шёлкового пути. Три медресе Регистана и мавзолей Гур-Эмир остаются главным символом Узбекистана.',
      en: 'Samarkand is one of the oldest inhabited cities in Central Asia, more than 2,700 years old. As Amir Timur’s 14th-century capital it became the jewel of the Silk Road. The three madrasahs of the Registan and the Gur-e-Amir mausoleum remain the most iconic sight in Uzbekistan.',
    },
    hotels: [
      { name: 'Registan Plaza', note: { uz: 'Markazga yaqin, 4★', ru: 'Рядом с центром, 4★', en: 'Near the centre, 4★' } },
      { name: 'Bibikhanum Hotel', note: { uz: 'Registonga 5 daqiqa', ru: '5 минут до Регистана', en: '5 min to the Registan' } },
      { name: 'Emirhan Hotel', note: { uz: 'Butik uslub', ru: 'Бутик-отель', en: 'Boutique stay' } },
    ],
    routes: {
      uz: [
        'Toshkentdan «Afrosiyob» tezyurar poyezdida ~2 soat.',
        'Kunlik aviyureyslar va taksi (avtomobilda ~4 soat).',
      ],
      ru: [
        'Из Ташкента на скоростном поезде «Афросиаб» ~2 часа.',
        'Ежедневные авиарейсы и такси (по трассе ~4 часа).',
      ],
      en: [
        'Afrosiyob high-speed train from Tashkent (~2h).',
        'Daily flights and taxis (~4h by road).',
      ],
    },
  },

  {
    slug: 'buxoro',
    dailyMin: 320000,
    cover: IMG + 'bukhara-kalonminaret.jpeg',
    gallery: [
      { src: IMG + 'bukhara-kalonminaret.jpeg', caption: { uz: 'Kalon minorasi', ru: 'Минарет Калян', en: 'Kalon Minaret' } },
      { src: IMG + 'bukhara-arkfortress.jpeg', caption: { uz: 'Ark qal’asi', ru: 'Крепость Арк', en: 'The Ark Fortress' } },
    ],
    name: { uz: 'Buxoro', ru: 'Бухара', en: 'Bukhara' },
    tagline: {
      uz: 'Muqaddas shahar',
      ru: 'Священный город',
      en: 'The holy city',
    },
    badge: { uz: 'YuNESKO · Ochiq osmon ostidagi muzey', ru: 'ЮНЕСКО · Музей под открытым небом', en: 'UNESCO · Open-air museum' },
    history: {
      uz: 'Buxoro ikki ming yildan ortiq vaqt davomida savdo, ilm va islom madaniyati markazi bo‘lib kelgan. Eski shahar — tirik muzey: Ark qal’asi asrlar davomida shaharni boshqargan, 47 metrli Kalon minorasi esa 1127-yildan beri karvonlarga yo‘l ko‘rsatib keladi.',
      ru: 'Бухара более двух тысячелетий была центром торговли, науки и исламской культуры. Старый город — живой музей: крепость Арк веками правила городом, а 47-метровый минарет Калян с 1127 года указывает путь караванам.',
      en: 'Bukhara has been a centre of trade, scholarship and Islamic culture for over two millennia. Its old town is a living museum — the Ark Fortress ruled the city for centuries and the 47-metre Kalon Minaret has guided caravans since 1127.',
    },
    hotels: [
      { name: 'Lyabi House Hotel', note: { uz: 'Labi Hovuz yonida', ru: 'У Ляби-Хауз', en: 'By Lyabi-Hauz' } },
      { name: 'Hotel Minzifa', note: { uz: 'Tomdan shahar manzarasi', ru: 'Вид на город с крыши', en: 'Rooftop city views' } },
      { name: 'Omar Khayyam', note: { uz: 'An’anaviy hovlili uy', ru: 'Традиционный дом с двором', en: 'Traditional courtyard house' } },
    ],
    routes: {
      uz: [
        'Toshkentdan «Afrosiyob» poyezdida ~4 soat, Samarqanddan ~1.5 soat.',
        'Buxoro xalqaro aeroporti shahar yaqinida.',
      ],
      ru: [
        'Поезд «Афросиаб» из Ташкента ~4 ч, из Самарканда ~1,5 ч.',
        'Международный аэропорт Бухары рядом с городом.',
      ],
      en: [
        'Afrosiyob train from Tashkent (~4h) or Samarkand (~1.5h).',
        'Bukhara international airport sits close to the city.',
      ],
    },
  },

  {
    slug: 'xiva',
    dailyMin: 300000,
    cover: IMG + 'khiva-kaltaminor.jpeg',
    gallery: [
      { src: IMG + 'khiva-kaltaminor.jpeg', caption: { uz: 'Kalta Minor minorasi', ru: 'Минарет Кальта-Минор', en: 'Kalta Minor minaret' } },
      { src: IMG + 'khiva-ichankala.jpeg', caption: { uz: 'Ichan Qal’a', ru: 'Ичан-Кала', en: 'Itchan Kala' } },
    ],
    name: { uz: 'Xiva', ru: 'Хива', en: 'Khiva' },
    tagline: {
      uz: 'Devor ichidagi shahar',
      ru: 'Город за стенами',
      en: 'The walled city',
    },
    badge: { uz: 'YuNESKO · Xorazm poytaxti', ru: 'ЮНЕСКО · Столица Хорезма', en: 'UNESCO · Khorezm capital' },
    history: {
      uz: 'Xivaning devor bilan o‘ralgan ichki shahri — Ichan Qal’a — O‘zbekistonda YuNESKO ro‘yxatiga birinchi bo‘lib kiritilgan yodgorlik. Bir vaqtlar Xorazm poytaxti va Ipak yo‘li chorrahasi bo‘lgan ushbu shaharning feruza rangli Kalta Minor minorasi islom olamidagi eng baland minora bo‘lishi rejalashtirilgan edi.',
      ru: 'Обнесённый стенами внутренний город Хивы — Ичан-Кала — стал первым в Узбекистане объектом ЮНЕСКО. Когда-то столица Хорезма и перекрёсток Шёлкового пути, город хранит бирюзовый минарет Кальта-Минор, который задумывался как самый высокий в исламском мире.',
      en: 'Khiva’s walled inner city, Itchan Kala, was the first site in Uzbekistan inscribed by UNESCO. Once a Khorezm capital and Silk Road crossroads, its turquoise Kalta Minor minaret was intended to be the tallest in the Islamic world.',
    },
    hotels: [
      { name: 'Orient Star Khiva', note: { uz: 'Sobiq madrasada', ru: 'В бывшем медресе', en: 'Inside a former madrasah' } },
      { name: 'Islambek Hotel', note: { uz: 'Ichan Qal’a ichida', ru: 'Внутри Ичан-Калы', en: 'Within Itchan Kala' } },
      { name: 'Malika Khiva', note: { uz: 'Qulay va markazda', ru: 'Удобно, в центре', en: 'Comfortable, central' } },
    ],
    routes: {
      uz: [
        'Urganchga aviyureys yoki poyezd, so‘ng ~30 daqiqa taksi.',
        'Toshkent va Buxorodan uzoq masofali poyezdlar.',
      ],
      ru: [
        'Самолётом или поездом до Ургенча, затем ~30 минут на такси.',
        'Поезда дальнего следования из Ташкента и Бухары.',
      ],
      en: [
        'Fly or take the train to Urgench, then a ~30-min taxi.',
        'Long-distance trains from Tashkent and Bukhara.',
      ],
    },
  },

  {
    slug: 'toshkent',
    dailyMin: 400000,
    cover: IMG + 'tashkent-amirtemursquare.jpeg',
    gallery: [
      { src: IMG + 'tashkent-amirtemursquare.jpeg', caption: { uz: 'Amir Temur xiyoboni', ru: 'Сквер Амира Темура', en: 'Amir Temur Square' } },
      { src: IMG + 'tashkent-chorsubazar.jpeg', caption: { uz: 'Chorsu bozori', ru: 'Базар Чорсу', en: 'Chorsu Bazaar' } },
      { src: IMG + 'tashkent-metro.jpeg', caption: { uz: 'Toshkent metrosi', ru: 'Ташкентское метро', en: 'Tashkent Metro' } },
    ],
    name: { uz: 'Toshkent', ru: 'Ташкент', en: 'Tashkent' },
    tagline: {
      uz: 'Poytaxt — qadim va zamon',
      ru: 'Столица прошлого и настоящего',
      en: 'Capital of old and new',
    },
    badge: { uz: 'Poytaxt · Asosiy darvoza', ru: 'Столица · Главные ворота', en: 'Capital · Main gateway' },
    history: {
      uz: 'Poytaxt Toshkent qadimiy bozorlarni sovet davri ulug‘vorligi va zamonaviy minoralar bilan uyg‘unlashtiradi. Chorsu bozori asrlar davomida ko‘k gumbazi ostida savdo qilib keladi, metro bekatlari esa saroylardek bezatilgan alohida diqqatga sazovor joylardir.',
      ru: 'Столичный Ташкент сочетает древние базары, советскую монументальность и современные башни. Базар Чорсу веками торгует под голубым куполом, а дворцовые станции метро сами по себе достопримечательность.',
      en: 'Tashkent, the capital, blends ancient bazaars with Soviet-era grandeur and modern towers. Chorsu Bazaar has traded under its blue dome for centuries, while the palatial metro stations are attractions in their own right.',
    },
    hotels: [
      { name: 'Hyatt Regency Tashkent', note: { uz: 'Zamonaviy 5★', ru: 'Современный 5★', en: 'Modern 5★' } },
      { name: 'Lotte City Palace', note: { uz: 'Tarixiy bino', ru: 'Историческое здание', en: 'Historic building' } },
      { name: 'Hotel Uzbekistan', note: { uz: 'Sovet davri belgisi', ru: 'Знаковое здание', en: 'Iconic landmark' } },
    ],
    routes: {
      uz: [
        'Islom Karimov nomidagi xalqaro aeroport — mamlakatning asosiy darvozasi.',
        'Milliy temir yo‘l va avtobus tarmog‘ining markazi.',
      ],
      ru: [
        'Международный аэропорт им. Ислама Каримова — главные ворота страны.',
        'Центр национальной сети поездов и автобусов.',
      ],
      en: [
        'Islam Karimov International Airport — the country’s main gateway.',
        'Hub of the national rail and bus network.',
      ],
    },
  },

  {
    slug: 'shahrisabz',
    dailyMin: 250000,
    cover: IMG + 'shahrisabz-aksaray.jpeg',
    gallery: [
      { src: IMG + 'shahrisabz-aksaray.jpeg', caption: { uz: 'Oq Saroy darvozasi', ru: 'Портал Ак-Сарая', en: 'The Ak-Saray gateway' } },
    ],
    name: { uz: 'Shahrisabz', ru: 'Шахрисабз', en: 'Shahrisabz' },
    tagline: {
      uz: 'Amir Temur vatani',
      ru: 'Родина Амира Тимура',
      en: 'Birthplace of Amir Timur',
    },
    badge: { uz: 'YuNESKO · «Yashil shahar»', ru: 'ЮНЕСКО · «Зелёный город»', en: 'UNESCO · The green city' },
    history: {
      uz: 'Shahrisabz — «yashil shahar» — Amir Temurning vatani. Uning ulkan Oq Saroy yozgi qarorgohi bir vaqtlar atrofdagi hamma narsadan baland turgan; osmono‘par darvozasi bugungacha YuNESKO yodgorligi sifatida saqlanib qolgan.',
      ru: 'Шахрисабз — «зелёный город» — родина Амира Тимура. Его грандиозный летний дворец Ак-Сарай когда-то возвышался над всем вокруг; величественный портал сохранился и поныне как памятник ЮНЕСКО.',
      en: 'Shahrisabz, the “green city”, is the birthplace of Amir Timur. His colossal Ak-Saray summer palace once towered over everything around it; its soaring gateway still survives as a UNESCO monument.',
    },
    hotels: [
      { name: 'Orient Star Shahrisabz', note: { uz: 'Markazda', ru: 'В центре', en: 'Central' } },
      { name: 'Shahrisabz Star', note: { uz: 'Qulay narx', ru: 'Доступная цена', en: 'Good value' } },
    ],
    routes: {
      uz: [
        'Samarqanddan Taxtaqoracha dovoni orqali ~1.5–2 soat taksida.',
        'Qashqadaryo yo‘nalishidagi poyezd va avtobuslar.',
      ],
      ru: [
        'Из Самарканда через перевал Тахтакарача ~1,5–2 ч на такси.',
        'Поезда и автобусы по направлению Кашкадарьи.',
      ],
      en: [
        'A scenic ~1.5–2h taxi from Samarkand over the Takhtakaracha pass.',
        'Trains and buses on the Kashkadarya route.',
      ],
    },
  },

  {
    slug: 'qoqon',
    dailyMin: 260000,
    cover: IMG + 'Khudoyar_Khan_Palace_Kokand.jpeg',
    gallery: [
      { src: IMG + 'Khudoyar_Khan_Palace_Kokand.jpeg', caption: { uz: 'Xudoyorxon o‘rdasi', ru: 'Дворец Худояр-хана', en: 'Khudayar Khan Palace' } },
    ],
    name: { uz: 'Qo‘qon', ru: 'Коканд', en: 'Kokand' },
    tagline: {
      uz: 'Xonlik poytaxti',
      ru: 'Столица ханства',
      en: 'Capital of the khanate',
    },
    badge: { uz: 'Farg‘ona vodiysi · Xonlik', ru: 'Ферганская долина · Ханство', en: 'Fergana Valley · Khanate' },
    history: {
      uz: 'Qo‘qon XVIII–XIX asrlarda Farg‘ona vodiysidagi qudratli xonlikning poytaxti bo‘lgan. 114 xonali va yorqin koshinli hashamatli Xudoyorxon o‘rdasi shaharning Ipak yo‘li chorrahasi sifatidagi davrini eslatib turadi.',
      ru: 'Коканд был столицей могущественного ханства в Ферганской долине в XVIII–XIX веках. Роскошный дворец Худояр-хана со 114 комнатами и яркой изразцовой отделкой напоминает об эпохе города как перекрёстка Шёлкового пути.',
      en: 'Kokand was the capital of a powerful 18th–19th-century khanate in the Fergana Valley. The lavish Khudayar Khan Palace, with its 114 rooms and brilliant tilework, recalls the city’s era as a Silk Road crossroads.',
    },
    hotels: [
      { name: 'Kokand Palace Hotel', note: { uz: 'Markazda', ru: 'В центре', en: 'Central' } },
      { name: 'Silk Road Kokand', note: { uz: 'An’anaviy uslub', ru: 'Традиционный стиль', en: 'Traditional style' } },
    ],
    routes: {
      uz: [
        'Toshkentdan Kamchiq dovoni orqali avtomobilda ~4 soat.',
        'Farg‘ona vodiysi bo‘ylab poyezd qatnovlari.',
      ],
      ru: [
        'Из Ташкента через перевал Камчик на машине ~4 часа.',
        'Поезда по Ферганской долине.',
      ],
      en: [
        'From Tashkent across the Kamchik Pass by road (~4h).',
        'Trains running through the Fergana Valley.',
      ],
    },
  },
]

// Extra "beyond the cities" experiences shown on the home page.
export const experiences = [
  {
    src: IMG + 'AydarkulLake.jpeg',
    title: { uz: 'Aydarko‘l', ru: 'Озеро Айдаркуль', en: 'Aydarkul Lake' },
    note: { uz: 'Cho‘l qo‘ynidagi ko‘l', ru: 'Озеро посреди пустыни', en: 'A lake amid the desert' },
  },
  {
    src: IMG + 'DesertYurtCamp.jpeg',
    title: { uz: 'Cho‘l o‘tovlari', ru: 'Юрточный лагерь', en: 'Desert yurt camp' },
    note: { uz: 'Yulduzlar ostida tun', ru: 'Ночь под звёздами', en: 'A night under the stars' },
  },
  {
    src: IMG + 'FerganaValley-SilkandCeramics.jpeg',
    title: { uz: 'Farg‘ona hunarmandligi', ru: 'Ремёсла Ферганы', en: 'Fergana crafts' },
    note: { uz: 'Ipak va sopol', ru: 'Шёлк и керамика', en: 'Silk and ceramics' },
  },
  {
    src: IMG + 'UzbekistanTrainJourney.jpeg',
    title: { uz: 'Poyezd sayohati', ru: 'Путешествие поездом', en: 'Train journey' },
    note: { uz: 'Shaharlararo eng qulay yo‘l', ru: 'Удобный путь между городами', en: 'The easy way city to city' },
  },
]

export function getCity(slug) {
  return cities.find((c) => c.slug === slug)
}

// Minimum budget for a given number of days, with a light multi-day discount.
export function budgetFor(dailyMin, days) {
  const discount = days >= 7 ? 0.85 : days >= 5 ? 0.9 : days >= 3 ? 0.95 : 1
  const raw = dailyMin * days * discount
  return Math.round(raw / 10000) * 10000
}

export const DAY_OPTIONS = [1, 3, 5, 7]
