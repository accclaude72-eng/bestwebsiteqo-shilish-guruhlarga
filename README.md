# Best Academy — sayt, admin panel va CEO panel

Kimyo o'quv markazi sayti (UZ / RU / EN), admin panel (`/admin`) va CEO panel (`/ceo`).
Ma'lumotlar **Supabase**da saqlanadi. Saytda email yoki parol bilan ro'yxatdan o'tish **yo'q**: admin va CEO panellari faqat maxsus **kod** bilan ochiladi.

---

## Supabase'ga ulash — qadamma-qadam

### 1. Supabase loyihasini yarating
1. https://supabase.com saytiga kiring → **Start your project** (GitHub hisobingiz bilan kirish mumkin).
2. **New project** tugmasini bosing:
   - **Name:** `best-academy`
   - **Database Password:** kuchli parol o'ylab toping va saqlab qo'ying (bu Supabase bazasining paroli, saytga kirish uchun emas).
   - **Region:** sizga eng yaqini (masalan, *Central EU (Frankfurt)*).
3. Loyiha tayyor bo'lishini 1–2 daqiqa kuting.

### 2. Jadvallarni yarating
1. Chap menyuda **SQL Editor** → **New query**.
2. `supabase/schema.sql` faylini oching, **hammasini** nusxalab joylashtiring.
3. **Run** tugmasini bosing. "Success" chiqsa, tayyor.
   Bu barcha jadvallarni va rasmlar uchun `uploads` papkasini (bucket) yaratadi, hamda bazani tashqaridan kirishdan yopadi.

### 3. Kalitlarni oling
1. **Project Settings** (pastdagi tishli g'ildirak) → **API Keys**.
2. Ikkita qiymat kerak:
   - **Project URL** (masalan, `https://abcd1234.supabase.co`). U **Project Settings → Data API** bo'limida.
   - **Secret keys** bo'limidagi `sb_secret_...` kaliti (nusxalash tugmasi bilan oling). Bu eski `service_role` kalitining yangi nomi.

> ⚠️ Secret key (`sb_secret_...`) — bazangizning bosh kaliti. Uni hech kimga yubormang, chatga yozmang, GitHub'ga yuklamang. U faqat `.env` faylida va hosting sozlamalarida turadi.

### 4. Kompyuteringizda sinab ko'ring
`best-academy` papkasidagi `.env` faylini Bloknot bilan oching va to'ldiring:
```
SUPABASE_URL=https://abcd1234.supabase.co
SUPABASE_SERVICE_KEY=<sb_secret_... kalitingiz>
ADMIN_CODE=<admin kodingiz>
CEO_PASSWORD=<CEO parolingiz>
```
Keyin ishga tushiring:
```powershell
node server.js
```
Ekranda `Ma'lumotlar bazasi: Supabase` yozuvi chiqishi kerak. Birinchi ishga tushishda kurslar, guruh, ustoz va 23 ta natija Supabase'ga avtomatik yuklanadi. Uni **Table Editor** bo'limida ko'rasiz.

`ADMIN_CODE` va `CEO_PASSWORD` faqat birinchi marta ishlatiladi. Keyin ular Supabase'da shifrlangan (hash) holda saqlanadi, ularni CEO paneldagi **"Kirish kodlari"** bo'limida almashtirasiz.

### 5. Internetga joylash (Vercel — bepul)
Supabase faqat ma'lumotlar bazasi, sayt esa Vercel'da ishlaydi:
1. https://vercel.com → **Sign Up / Log In** → **Continue with GitHub** (repo egasi bo'lgan **accclaude72-eng** hisobi bilan).
2. **Add New…** → **Project** → `bestwebsiteqo-shilish-guruhlarga` reposi yonidagi **Import** tugmasi.
3. **Framework Preset:** `Other`. Build va Output sozlamalariga tegmang (ular `vercel.json` faylida yozilgan).
4. **Environment Variables** bo'limini oching va 4 ta qiymat qo'shing:
   | Key | Value |
   |---|---|
   | `SUPABASE_URL` | Supabase Project URL |
   | `SUPABASE_SERVICE_KEY` | Supabase **Secret key** (`sb_secret_...`) |
   | `ADMIN_CODE` | admin panel kodi |
   | `CEO_PASSWORD` | CEO paneli paroli (kamida 6 belgi) |
5. **Deploy** tugmasini bosing. 1–2 daqiqadan keyin sayt `https://nom.vercel.app` manzilida ochiladi.

GitHub'ga har yangi yuklashda Vercel saytni avtomatik yangilaydi.

Bilish kerak bo'lganlar:
- Supabase bepul loyihasi 7 kun umuman ishlatilmasa pauza qilinadi. Supabase panelidan bir tugma bilan qayta yoqiladi.
- Vercel'da rasm hajmi 4 MB gacha bo'lishi kerak (sayt rasmlarni yuklashdan oldin o'zi kichraytiradi).

---

## Qanday ishlaydi
- `server.js` barcha so'rovlarni tekshiradi, `store.js` ma'lumotlarni Supabase'ga yozadi. Vercel'da ular `api/index.js` orqali ishlaydi; kompyuterda `node server.js` bilan.
- Supabase kalitlari kiritilmagan bo'lsa, sayt ma'lumotlarni `data/db.json` faylida saqlaydi (sinov uchun qulay).
- Yuklangan rasmlar Supabase Storage'dagi `uploads` papkasiga tushadi.
- Admin va CEO kodlari faqat shifrlangan (hash) holda saqlanadi; noto'g'ri kodni 15 daqiqada 10 martadan ko'p kiritib bo'lmaydi.

---

## Yangi ariza haqida Telegram xabari (ixtiyoriy)
Har bir yangi ariza kelganda Telegram'ga xabar keladi:
1. Telegram'da **@BotFather** ga yozing → `/newbot` → bot nomini kiriting. U bergan **token**ni saqlang.
2. Yangi botingizga (yoki bot qo'shilgan guruhga) istalgan xabar yozing.
3. Brauzerda `https://api.telegram.org/bot<TOKEN>/getUpdates` ni oching va `"chat":{"id": ...}` raqamini toping.
4. Vercel → **Settings → Environment Variables** ga qo'shing: `TELEGRAM_BOT_TOKEN` (token) va `TELEGRAM_CHAT_ID` (raqam), keyin **Redeploy**.

## Sertifikat rasmlari
- Asl sertifikatlar `public/natijalar/` papkasida (to'liq) va `public/natijalar/thumb/` da (kichik nusxa) turadi.
- Yangi natijalarni admin paneldagi **Natijalar** bo'limidan rasm bilan qo'shasiz; ular Supabase Storage'ga yuklanadi.
- Saytda sertifikat ustiga bosilsa, to'liq ko'rinishda ochiladi (← → tugmalari bilan almashtiriladi).

## Dizaynlar (CEO panel)
CEO panelida 12 ta dizayn bor: 5 ta rang mavzusi va 7 ta butunlay boshqa uslub (Neon laboratoriya, Kimyo daftari, Brutalizm, Shisha, Davriy jadval, Oltin premium, Quvnoq).
- **Ko'rish:** dizayn yangi oynada faqat sizga ko'rsatiladi (sayt o'zgarmaydi).
- **Qo'llash:** butun sayt shu zahoti yangi dizaynga o'tadi.

## 2026-12 yangilanishi: bir martalik SQL (MAJBURIY)
Supabase → **SQL Editor** → `supabase/migrations/2026-12-18_upgrade.sql` faylining hammasini joylab **Run** bosing.
U faqat yangi ustun va jadvallar qo'shadi (kampaniyalar, statistika, faollik jurnali, kurs rasmi/faol/tavsiya, ichki izoh, bog'lanish usuli). Mavjud ma'lumotlar o'chirilmaydi va o'zgarmaydi. SQL bajarilmaguncha admin panel «Umumiy» sahifasida ogohlantirish ko'rsatadi.

## Arizalar holati
Yangi → Bog'lanildi → Konsultatsiya belgilandi → O'qishga qabul qilindi, yoki Qiziqmadi / Bekor qilindi.
Eski holatlar avtomatik moslashadi: «Ko'rib chiqilmoqda» → Bog'lanildi, «Qabul qilindi» → O'qishga qabul qilindi, «Rad etildi» → Qiziqmadi.
- **Ichki izoh** faqat adminlarga ko'rinadi; **O'quvchiga izoh** o'quvchi kabinetida chiqadi.
- Bir xil telefondan kelgan arizalar «takroriy» deb belgilanadi; CSV yuklab olish filtrlarga mos ishlaydi.

## Reklama va kampaniyalar (Admin → Reklama va kampaniyalar)
- 8 ta joy: e'lon qatori, bosh ekran kartochkasi, bo'limlar orasi, kurslar ichida, o'rta banner, footer, telefon pastki paneli, popup.
- Holat: qoralama / faol / to'xtatilgan; boshlanish va tugash vaqti bo'yicha avtomatik «rejalashtirilgan» yoki «muddati o'tgan» bo'ladi.
- Har bir joyda faqat eng ustuvor bitta kampaniya chiqadi. Ko'rishlar bir tashrifda bir marta hisoblanadi; CTR = bosish ÷ ko'rish.
- Popup: 25 soniyadan keyin yoki sahifaning 60% o'qilganda, bir tashrifda bir marta, yopilsa 3 kun ko'rinmaydi; ro'yxatdan o'tish sahifasida chiqmaydi.
- Tayyor shablonlar har doim **qoralama** bo'lib yaratiladi. «Bepul sinov darsi», «Do'stni taklif qilish», «Qabul muddati» faqat haqiqatan shunday taklif bo'lsa yoqilsin.
- Meta Pixel / Google Analytics sukut bo'yicha o'chiq; ID kiritilgandagina ishlaydi. Begona reklama tarmoqlari ulanmagan.

## Bildirishnomalar va jurnal
- Admin panel tepasidagi qo'ng'iroqcha: yangi arizalar, javobsiz qolgan arizalar, boshlanayotgan yoki tugayotgan kampaniyalar, bajarilmagan SQL haqida ogohlantirish. Noto'g'ri kod urinishlari faollik jurnaliga yoziladi.
- **Faollik jurnali:** kirishlar, arizalar, holat o'zgarishlari, kurs/kampaniya/kontent o'zgarishlari.
- Telegram xabari ixtiyoriy (yuqoridagi bo'lim); Telegram ishlamasa ham ariza saqlanadi.

## Tekshiruv
`npm test` — 57 ta avtomatik tekshiruv (ariza, xavfsizlik, kampaniyalar, statistika, yuklash, sirlar skaneri). `npm run check` — barcha fayllar sintaksisi.

## Dark mode va animatsiyalar
- **Dark mode:** sarlavhadagi oy/quyosh tugmasi. Tanlov eslab qolinadi; birinchi marta qurilma sozlamasiga qarab ochiladi. Barcha yorug' dizaynlarda ishlaydi (Neon va Oltin o'zi to'q bo'lgani uchun ularda tugma chiqmaydi).
- **Interaktiv qor:** tugmalar va logotip ustida qor uyumlari; sichqoncha yoki barmoq tegsa qor tushadi, ~9 soniyadan keyin qayta yog'adi. Fonda yengil qor yog'adi. Tashrif buyuruvchi ❄ tugmasi bilan o'chira oladi.
- **Kolba maskot** (kompyuterda), **kirish animatsiyasi**, tugmalarda to'lqin effekti, ariza yuborilganda uchqunlar, bosh sahifada aurora nurlar.
- Admin → Kontent → **Sayt effektlari**: qor, maskot va kirish animatsiyasini butun sayt uchun yoqish/o'chirish.
- Telefon yoki kompyuterda «Harakatni kamaytirish» (reduce motion) yoqilgan bo'lsa, animatsiyalar o'z-o'zidan to'xtatiladi.
