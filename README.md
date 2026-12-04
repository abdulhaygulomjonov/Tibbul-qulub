# Tibbul qulub — Professional Admin Panel 2.0

Maqola, bo‘lim, iqtibos va mualliflar **Firebase** orqali boshqariladi.  
Talaba interfeysi **o‘zgarmagan**. Tahrirlash endi alohida **Admin Panel** orqali amalga oshiriladi.

## Asosiy o‘zgarishlar

- Eski **10 soniyalik** tahrir usuli **olib tashlandi**
- Yangi professional **Admin Panel**: `admin.html`
- Rollar: Super Admin, Content Manager, Editor, Reviewer
- Firebase Security Rules server tomonida huquqlarni tekshiradi
- Audit log va maqola versiyalari qo‘llab-quvvatlanadi
- Mavjud barcha ma’lumotlar, ID lar va `meta/v` mexanizmi saqlangan

## Bir martalik sozlash

### 1. Firebase Security Rules

Firebase Console → **Realtime Database** → **Rules** →  
`firebase-rules.json` faylidagi matnni **to‘liq** qo‘ying → **Publish**.

### 2. Super Admin

Mavjud UID `NIMzNXyklMUbnIElTZB6rFELLH23` avtomatik Super Admin hisoblanadi  
(hech qanday qo‘shimcha yozuv shart emas).

### 3. Kodni joylashtirish

Repodagi barcha fayllarni (shu jumladan `admin.html`) joylashtiring.  
GitHub Actions avvalgidek APK yig‘adi.

### 4. Admin Panelga kirish

Brauzer yoki Android ilovada:

```
.../admin.html
```

Email + parol bilan kiring (Firebase Authentication dagi hisob).

## Har kungi ish

1. `admin.html` ni oching
2. Login qiling
3. **Maqolalarni boshqarish** — yaratish, tahrirlash, nashr
4. **Bo‘limlar** — daraxt ko‘rinishida boshqarish
5. **Iqtiboslar / Mualliflar**
6. **Qoralamalar** va **Kontent tekshiruvi**

## Rollar

| Rol | Huquqlar |
|-----|----------|
| **super** | Hammasi + adminlar + audit |
| **manager** | Maqola, bo‘lim, iqtibos, nashr |
| **editor** | Qoralama yaratish/tahrirlash |
| **reviewer** | Tekshirish, tasdiqlash/rad |

Yangi admin qo‘shish: Firebase Auth da foydalanuvchi yarating → Admin Panel → **Foydalanuvchilar va rollar**.

## Muhim eslatmalar

- Talaba ilovasi (`index.html`) vizual va funksional jihatdan **o‘zgarmagan**
- Eski maqola ID lari, bo‘limlar, iqtiboslar saqlangan
- `meta/v` har bir ommaviy o‘zgarishda yangilanadi
- Offline o‘qish ishlashda davom etadi
- Firebase Storage (rasm yuklash) keyingi bosqichda qo‘shilishi mumkin

## Backup

O‘zgarishlardan oldin to‘liq backup olingan:
`backups/Tibbul-qulub-main-ORIGINAL-...`

Firebase ma’lumotlarini eksport qilish:  
Firebase Console → Realtime Database → ⋮ → Export JSON.
