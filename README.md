# Tibbul qulub — maqolalarni kodsiz boshqarish

Maqola, bo‘lim va iqtiboslar endi **Firebase bazasida** turadi. Yangi maqola qo‘shish uchun
GitHub'ga kod yuklash va APK'ni qayta yig‘ish **shart emas**.

## Bir martalik sozlash

1. **Qoidalar.** Firebase Console → Realtime Database → *Rules* → `firebase-rules.json`
   ichidagi matnni to‘liq qo‘yib, *Publish* bosing.
2. **Kod.** Shu repodagi fayllarni GitHub'ga yuklang (`index.html`, `firebase-rules.json`,
   `.github/workflows/build.yml`). Actions yangi APK yig‘adi, uni bir marta o‘rnating.
3. **Ega sifatida kirish.** Bosh sahifadagi katta bosh rasmning o‘ng tomonini 5 soniya bosib
   turing, email/parol bilan kiring → *Ega paneli*.

## Har kungi ish

*Iqtiboslar* → (kirgan bo‘lsangiz) *Maqolalarni boshqarish* → **+ Yangi**.

- **Ko‘rish** — o‘quvchi qanday ko‘rishini oldindan ko‘rsatadi.
- **Qoralama** — faqat sizga ko‘rinadi.
- **E’lon qilish** — hamma foydalanuvchida yangilanadi (bosh sahifada darhol,
  o‘qiyotgan bo‘lsa *Yangilash* tugmasi chiqadi).
- ↑ ↓ — tartibni o‘zgartirish, *Tahrirlash*, *O‘chirish*.

Yozish qoidalari: `## Sarlavha`, `> iqtibos`, `> — manba`, `- ro‘yxat`, `1. raqamli`,
`**qalin**`, `*kursiv*`. Arabcha qatorlar avtomatik o‘ngdan chapga yoziladi.

## Qanday ishlaydi

- `meta/v` — kichik versiya raqami. Ilova avval faqat shuni tekshiradi, o‘zgargan bo‘lsagina
  maqolalarni yuklaydi va telefonda keshlaydi (internetsiz ham ishlaydi).
- Ilovaning ichida maqola yo‘q: hammasi bazadan olinadi va telefonda keshlanadi. Birinchi marta internetsiz ochilsa, kitob menyusi bo‘sh bo‘ladi.
- Yozish bitta atomik so‘rov bilan bajariladi (maqola + versiya birga).
- Maqola HTML'i ilovada xavfsizlik filtridan o‘tadi (script, onclick, iframe va h.k. olib tashlanadi).
- Faqat `firebase-rules.json` dagi admin UID yozishi mumkin. Maqolalarni Firebase Console
  orqali qo‘lda o‘zgartirsangiz `meta/v` raqamini ham o‘zgartiring, aks holda ilovalar bilmaydi.

## Tavsiya

Muhim o‘zgarishlardan oldin Firebase Console → Realtime Database → ⋮ → *Export JSON* bilan zaxira oling.

## Bo‘lim ichida bo‘lim

*Maqolalarni boshqarish* → **Bo‘limlar** yorlig‘i: **+ Bo‘lim**, har bir bo‘limda **+ Ichki bo‘lim**,
↑ ↓, *Tahrirlash* (nomi va qaysi bo‘lim ichida turishi), *O‘chirish* (ichi bo‘sh bo‘lsagina).
Maqola shaklida bo‘lim ro‘yxatdan tanlanadi. O‘quvchiga bo‘limlar ichma-ich sarlavha bo‘lib ko‘rinadi.

## Muslim lifestyle bo‘limlari (Iymon, Islom, Ehson, Qur’on, Sunnat, Mutolaa)

Bosh sahifada «Bo‘limlar» kartalari chiqadi. Karta → ichki bo‘lim → yozuv. Bu yozuvlar **kitob
maqolalaridan alohida** ko‘rinadi (kitob menyusiga aralashmaydi), lekin ular ham oddiy maqola:
*Maqolalarni boshqarish* orqali tahrirlanadi, ko‘chiriladi, o‘chiriladi. Maqolani o‘qiyotganda
ega uchun «Tahrirlash» tugmasi chiqadi.

Bo‘limlar va yozuvlar bazada (`sections`, `articles`). Ilova ichida default ma’lumot yo‘q: bir martalik
ko‘chirish bajarilgan va tegishli kod (SEED bloki, `mlSeed`, «Ma’lumotlarni ko‘chirish» tugmasi) olib tashlangan.

**Yozuv belgilari** (Muslim lifestyle bilan bir xil): `**qalin**`, `==belgilash==`, `__tagiga chizish__`,
`~~qiya~~`, `%%chizilgan%%`, `{{r|qizil}}` (`r g b o p` ranglari), `> iqtibos`, `## sarlavha`.

**Bilishingiz kerak:** qidiruv hozircha faqat kitob maqolalarida ishlaydi.
