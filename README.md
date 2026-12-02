# Tibbul qulub — maqolalarni kodsiz boshqarish

Maqola, bo‘lim va iqtiboslar endi **Firebase bazasida** turadi. Yangi maqola qo‘shish uchun
GitHub'ga kod yuklash va APK'ni qayta yig‘ish **shart emas**.

## Bir martalik sozlash

1. **Qoidalar.** Firebase Console → Realtime Database → *Rules* → `firebase-rules.json`
   ichidagi matnni to‘liq qo‘yib, *Publish* bosing.
2. **Kod.** Shu repodagi fayllarni GitHub'ga yuklang (`index.html`, `firebase-rules.json`,
   `.github/workflows/build.yml`). Actions yangi APK yig‘adi, uni bir marta o‘rnating.
3. **Maqolalarni bazaga ko‘chirish.** Ilovada *Iqtiboslar* sahifasini oching, sarlavhani
   ketma-ket 7 marta bosing, email/parol bilan kiring → *Maqolalarni boshqarish* →
   *Mavjud maqolalarni bazaga ko‘chirish* (bir marta).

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
- Baza bo‘sh yoki ulanmagan bo‘lsa, ilovaga o‘rnatilgan maqolalar ko‘rsatiladi.
- Yozish bitta atomik so‘rov bilan bajariladi (maqola + versiya birga).
- Maqola HTML'i ilovada xavfsizlik filtridan o‘tadi (script, onclick, iframe va h.k. olib tashlanadi).
- Faqat `firebase-rules.json` dagi admin UID yozishi mumkin. Maqolalarni Firebase Console
  orqali qo‘lda o‘zgartirsangiz `meta/v` raqamini ham o‘zgartiring, aks holda ilovalar bilmaydi.

## Tavsiya

Firebase Console → Realtime Database → *Backups* bo‘limida kunlik zaxira nusxani yoqing.

## Bo‘lim ichida bo‘lim

*Maqolalarni boshqarish* → **Bo‘limlar** yorlig‘i: **+ Bo‘lim**, har bir bo‘limda **+ Ichki bo‘lim**,
↑ ↓, *Tahrirlash* (nomi va qaysi bo‘lim ichida turishi), *O‘chirish* (ichi bo‘sh bo‘lsagina).
Maqola shaklida bo‘lim ro‘yxatdan tanlanadi. O‘quvchiga bo‘limlar ichma-ich sarlavha bo‘lib ko‘rinadi.

## Birinchi ishga tushish (bir martalik avtomatik yuklash)

Egasi sifatida kirilgach ilova bazani tekshiradi: bo‘lim yo‘q bo‘lsa, ilovadagi mavjud maqolalar va
bo‘limlar bazaga o‘zi yuklanadi (`meta/seed` belgisi qo‘yiladi, qayta yuklamaydi).
Yuklangach `index.html` ichidagi `SEED-START … SEED-END` blokini o‘chirib tashlash mumkin.
**Qoidalarni yangilab Publish qiling** (`sections`, `sid`, `meta/seed` qo‘shilgan).

## Muslim lifestyle bo‘limlari (Iymon, Islom, Ehson, Qur’on, Sunnat, Mutolaa)

Bosh sahifada «Bo‘limlar» kartalari chiqadi. Karta → ichki bo‘lim → yozuv. Bu yozuvlar **kitob
maqolalaridan alohida** ko‘rinadi (kitob menyusiga aralashmaydi), lekin ular ham oddiy maqola:
*Maqolalarni boshqarish* orqali tahrirlanadi, ko‘chiriladi, o‘chiriladi. Maqolani o‘qiyotganda
ega uchun «Tahrirlash» tugmasi chiqadi.

**Bir martalik ko‘chirish**

1. Firebase Console → Realtime Database → *Rules* → yangi `firebase-rules.json` ni qo‘yib *Publish*
   (`meta/mlseed` qo‘shilgan).
2. Yangi `index.html` ni GitHub'ga yuklang, APK'ni yig‘ing va o‘rnating.
3. Ilovada ega sifatida kiring → *Ega paneli* → **Muslim lifestyle bo‘limlari → Ma’lumotlarni ko‘chirish**.

Ko‘chirish takror nusxa yaratmaydi: har yozuvning ID'si qat’iy (`ml-…`), bazada bor yozuvga tegilmaydi,
faqat yo‘qlari qo‘shiladi. Ikki marta bossangiz ham «Hammasi allaqachon bazada» deydi.
Yuklangach `index.html` oxiridagi `<script id="mlSeed">` blokini o‘chirib tashlash mumkin
(ilova hajmi ~470 KB kamayadi), ma’lumot bazada qoladi.

**Yozuv belgilari** (Muslim lifestyle bilan bir xil): `**qalin**`, `==belgilash==`, `__tagiga chizish__`,
`~~qiya~~`, `%%chizilgan%%`, `{{r|qizil}}` (`r g b o p` ranglari), `> iqtibos`, `## sarlavha`.

**Bilishingiz kerak:** qidiruv hozircha faqat kitob maqolalarida ishlaydi.
