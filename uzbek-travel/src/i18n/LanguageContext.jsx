import { createContext, useContext, useEffect, useState } from 'react'

const LanguageContext = createContext(null)

export const LANGS = [
  { code: 'uz', label: "O'z" },
  { code: 'ru', label: 'Ру' },
  { code: 'en', label: 'En' },
]

// UI chrome strings (city content lives in src/data/cities.js)
export const ui = {
  uz: {
    nav_cities: 'Shaharlar',
    nav_experiences: 'Sayohatlar',
    nav_about: 'Loyiha haqida',
    hero_eyebrow: 'Ipak yo‘li · Markaziy Osiyo',
    hero_title_1: 'O‘zbekiston',
    hero_title_2: 'obidalari',
    hero_sub:
      'Samarqand, Buxoro, Xiva va boshqa shaharlarning ming yillik gumbazlari — bir sayohatda. Chet ellik sayohatchilar uchun tarix, marshrut va byudjet bir joyda.',
    hero_cta: 'Shaharlarni ko‘rish',
    cities_eyebrow: 'Olti shahar, bir yo‘l',
    cities_title: 'Qaysi shahardan boshlaymiz?',
    cities_sub:
      'Har bir shahar — alohida davr. Kartani tanlab, tarixi, narxlari va yo‘llari bilan tanishing.',
    exp_eyebrow: 'Shahardan tashqarida',
    exp_title: 'Yana nimalarni ko‘rish mumkin',
    exp_sub:
      'Cho‘l, ko‘l va temir yo‘l — obidalararo sayohatning eng yodda qoladigan lahzalari.',
    section_history: 'Shahar tarixi',
    section_budget: 'Minimal byudjet',
    section_budget_note:
      'Turar joy, ovqat va shahar ichidagi transportni o‘z ichiga olgan taxminiy minimal xarajat. Narxlar yo‘nalishga qarab o‘zgaradi.',
    section_hotels: 'Yaqin mehmonxonalar',
    section_routes: 'Qanday borish mumkin',
    section_gallery: 'Obidalar',
    days_col: 'Muddat',
    from_col: 'Boshlang‘ich narx',
    unit_day: 'kun',
    per_day: 'kuniga',
    som: 'so‘m',
    back: 'Barcha shaharlar',
    explore: 'Batafsil',
    plan_title: 'Sayohatingizni rejalashtiring',
    plan_sub:
      'Shaharni tanlang, taxminiy byudjetni chamalang va Ipak yo‘li bo‘ylab o‘z marshrutingizni tuzing. Narxlar mavsumga qarab o‘zgarishi mumkin.',
    footer_tag: 'Ipak yo‘li bo‘ylab O‘zbekiston',
    footer_rights: '© 2026 Silk Road Uzbekistan. Rasmlar o‘z egalariga tegishli.',
    coming_soon: 'Rasm keyinroq qo‘shiladi',
    stats_cities: 'qadimiy shahar',
    stats_years: 'yillik tarix',
    stats_unesco: 'YuNESKO merosgohi',
    stats_budget: 'kunlik minimal byudjet',
    map_eyebrow: 'Karvon yo‘li',
    map_title: 'Bir yo‘l — olti bekat',
    map_sub:
      'G‘arbda Xivadan sharqda Qo‘qongacha — qadimiy karvon izi bo‘ylab yuring. Xaritadagi shaharni bosib, sayohatni boshlang.',
    lb_close: 'Yopish',
    lb_prev: 'Oldingi rasm',
    lb_next: 'Keyingi rasm',
    credit_label: 'Sayt dizayni va AI vizuallar',
    copied: 'Nusxalandi!',
  },
  ru: {
    nav_cities: 'Города',
    nav_experiences: 'Маршруты',
    nav_about: 'О проекте',
    hero_eyebrow: 'Шёлковый путь · Центральная Азия',
    hero_title_1: 'Памятники',
    hero_title_2: 'Узбекистана',
    hero_sub:
      'Тысячелетние купола Самарканда, Бухары, Хивы и других городов — в одном путешествии. История, маршруты и бюджет для иностранных туристов.',
    hero_cta: 'Смотреть города',
    cities_eyebrow: 'Шесть городов, один путь',
    cities_title: 'С какого города начнём?',
    cities_sub:
      'Каждый город — отдельная эпоха. Выберите карточку и узнайте историю, цены и маршруты.',
    exp_eyebrow: 'За пределами городов',
    exp_title: 'Что ещё стоит увидеть',
    exp_sub:
      'Пустыня, озеро и железная дорога — самые запоминающиеся моменты между памятниками.',
    section_history: 'История города',
    section_budget: 'Минимальный бюджет',
    section_budget_note:
      'Ориентировочный минимум с учётом жилья, питания и городского транспорта. Цены зависят от маршрута.',
    section_hotels: 'Отели поблизости',
    section_routes: 'Как добраться',
    section_gallery: 'Памятники',
    days_col: 'Срок',
    from_col: 'Цена от',
    unit_day: 'дн.',
    per_day: 'в день',
    som: 'сум',
    back: 'Все города',
    explore: 'Подробнее',
    plan_title: 'Спланируйте поездку',
    plan_sub:
      'Выберите город, прикиньте бюджет и составьте свой маршрут по Шёлковому пути. Цены могут меняться в зависимости от сезона.',
    footer_tag: 'Узбекистан вдоль Шёлкового пути',
    footer_rights: '© 2026 Silk Road Uzbekistan. Изображения принадлежат их владельцам.',
    coming_soon: 'Фото будет добавлено позже',
    stats_cities: 'древних городов',
    stats_years: 'лет истории',
    stats_unesco: 'объекта ЮНЕСКО',
    stats_budget: 'минимальный бюджет в день',
    map_eyebrow: 'Караванный путь',
    map_title: 'Один путь — шесть остановок',
    map_sub:
      'От Хивы на западе до Коканда на востоке — следуйте древней караванной тропой. Нажмите на город, чтобы начать путешествие.',
    lb_close: 'Закрыть',
    lb_prev: 'Предыдущее фото',
    lb_next: 'Следующее фото',
    credit_label: 'Дизайн сайта и AI-визуалы',
    copied: 'Скопировано!',
  },
  en: {
    nav_cities: 'Cities',
    nav_experiences: 'Journeys',
    nav_about: 'About',
    hero_eyebrow: 'The Silk Road · Central Asia',
    hero_title_1: 'Monuments of',
    hero_title_2: 'Uzbekistan',
    hero_sub:
      'The thousand-year domes of Samarkand, Bukhara, Khiva and beyond — in a single journey. History, routes and budgets, made for travellers from abroad.',
    hero_cta: 'Explore the cities',
    cities_eyebrow: 'Six cities, one road',
    cities_title: 'Where shall we begin?',
    cities_sub:
      'Each city is its own era. Pick a card to discover its history, prices and how to get there.',
    exp_eyebrow: 'Beyond the cities',
    exp_title: 'More to see',
    exp_sub:
      'Desert, lake and railway — the most memorable moments between the monuments.',
    section_history: 'The city’s story',
    section_budget: 'Minimum budget',
    section_budget_note:
      'An approximate minimum covering lodging, food and local transport. Prices vary with your route.',
    section_hotels: 'Hotels nearby',
    section_routes: 'How to get there',
    section_gallery: 'Monuments',
    days_col: 'Length',
    from_col: 'From',
    unit_day: 'days',
    per_day: 'per day',
    som: 'so‘m',
    back: 'All cities',
    explore: 'Discover',
    plan_title: 'Plan your journey',
    plan_sub:
      'Pick a city, estimate your budget and build your own route along the Silk Road. Prices may vary with the season.',
    footer_tag: 'Uzbekistan along the Silk Road',
    footer_rights: '© 2026 Silk Road Uzbekistan. Images belong to their respective owners.',
    coming_soon: 'Photo coming soon',
    stats_cities: 'ancient cities',
    stats_years: 'years of history',
    stats_unesco: 'UNESCO sites',
    stats_budget: 'minimum daily budget',
    map_eyebrow: 'The caravan route',
    map_title: 'One road, six stops',
    map_sub:
      'From Khiva in the west to Kokand in the east — follow the old caravan trail. Tap a city to begin the journey.',
    lb_close: 'Close',
    lb_prev: 'Previous photo',
    lb_next: 'Next photo',
    credit_label: 'Site design & AI visuals',
    copied: 'Copied!',
  },
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    return localStorage.getItem('lang') || 'en'
  })

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = (key) => ui[lang][key] ?? ui.uz[key] ?? key

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider')
  return ctx
}
