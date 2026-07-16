# Silk Road · O‘zbekiston

Ipak yo‘li bo‘ylab O‘zbekiston — animatsiyali, uch tilli (UZ / RU / EN) travel sayt.
Har bir shahar uchun alohida sahifa: tarixi, 1/3/5/7 kunlik minimal byudjet,
yaqin mehmonxonalar va borish yo‘llari.

An animated, trilingual travel site for Uzbekistan along the Silk Road.

---

## Ishga tushirish / Run

Node.js 18+ kerak.

```bash
npm install
npm run dev       # http://localhost:5173
```

Production build:

```bash
npm run build
npm run preview
```

---

## Loyiha tuzilmasi / Structure

```
public/images/            barcha rasmlar (JPEG)
src/
  data/cities.js          shaharlar ma'lumoti — 3 tilda (tarix, narx, hotel, yo'l)
  i18n/LanguageContext.jsx til tizimi va UI matnlari
  components/             Nav, Footer, ArchCard, CostTable, Reveal, ...
  pages/Home.jsx          bosh sahifa
  pages/City.jsx          shahar sahifasi (/shahar/:slug)
```

## Shaharlar / Cities

Samarqand · Buxoro · Xiva · Toshkent · Shahrisabz · Qo‘qon

> **Qo‘qon** uchun rasm hozircha yo‘q — karta **qora fon** bilan chiqadi.
> Rasmni `public/images/` ga qo‘shib, `src/data/cities.js` da `cover: null`
> o‘rniga rasm yo‘lini yozing.

## Tahrirlash / Editing

- **Matn, narx, hotel, yo‘llar:** `src/data/cities.js`
- **Interfeys matnlari (menyu, tugmalar):** `src/i18n/LanguageContext.jsx`
- **Ranglar / shriftlar:** `tailwind.config.js`
- **Narx modeli:** `budgetFor()` funksiyasi — `src/data/cities.js`

> Narxlar taxminiy (minimal byudjet: turar joy + ovqat + shahar transporti).
> `dailyMin` qiymatini har shahar uchun o‘zgartirib, jadval avtomatik yangilanadi.

## Deploy

`BrowserRouter` ishlatiladi — statik hostda barcha yo‘llarni `index.html` ga
yo‘naltiring (SPA fallback). Vercel/Netlify buni avtomatik qiladi.
