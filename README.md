# Happy New Year 2027 — Next.js Website

Ye Next.js components system mein bani hui simple Happy New Year website hai.
Is mein sirf simple wish aur family ke liye duayein hain, kuch personal nahi.

## Computer par chalana

Pehle is folder mein terminal kholo, phir aik aik command chalao:

```bash
npm install
```

```bash
npm run dev
```

Phir browser mein ye kholo:

```text
http://localhost:3000
```

## Pages

1. Happy New Year wish + countdown
2. Chaar dua cards
3. Family ke liye dua
4. Dua Wheel
5. Aatishbazi wala button

Har page alag component mein hai:

```text
components/
  Background.js
  EnvelopeGate.js
  Countdown.js
  WishPage.js
  DuaCardsPage.js
  FamilyDuaPage.js
  DuaWheelPage.js
  FireworksCanvas.js
  FireworksPage.js
  PageNavigation.js
```

## Text badalna

Wish, dua ya koi lafz badalna ho to sirf ye file kholo:

```text
data/content.js
```

Wahan saara text aik jagah rakha hai.

## Family group mein share karna

Website ko internet par dalne ke liye is project ko Vercel ya Netlify par deploy karo.
Deploy honay ke baad jo link mile, wahi family group mein share kar do.
Har banda apne phone par akela kholega aur page usi ke liye lagega.
