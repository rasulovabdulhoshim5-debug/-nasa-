ORBITA — KENGAYTIRILGAN TA’LIM PORTALI
======================================

YANGI DIZAYN VA KENGAYGAN SAHIFALAR
- Yuqoridagi menyu sahifa aylantirilganda tepada qoladi (sticky).
- Menyu va tugmalar shaffof, oynasimon Glassmorphism ko‘rinishida.
- Telefon ekranida menyu ixcham ochilib-yopiladi.
- Kutubxonaga yana 3 ta mavzu qo‘shildi.
- Yangi “Bilim sari uchta qadam” bo‘limi qo‘shildi.
- Kartalar va menyu tugmalari bir sahifada ishlaydi; resurs kartasi bosilganda modal oyna ochiladi.
- Sayyoralar ensiklopediyasi: Merkuriy, Venera, Yupiter va Saturn.
- Kosmik laboratoriya: Oy fazalari, bulutlarni kuzatish va robototexnika mashqlari.
- Kosmik tadqiqotlar tarixining vaqt jadvali.
- Kelajak kasblari: astronom, muhandis, planetolog va dasturchi.
- Menyuga Sayyoralar, Laboratoriya va Kasblar havolalari qo‘shildi.

TELEGRAM BOTNI YARATISH
1. Telegram ilovasida @BotFather ni oching.
2. /newbot yuboring.
3. Bot nomini kiriting, so‘ng username tanlang (oxiri bot bilan tugashi kerak).
4. BotFather bergan TOKEN ni xavfsiz joyga saqlang. Uni hech kimga yubormang.
5. Yangi botingizni ochib /start yuboring.
6. Chat ID ni olish uchun brauzerda quyidagi manzilni oching:
   https://api.telegram.org/botTOKEN/getUpdates
   TOKEN so‘zini BotFather bergan token bilan almashtiring.
7. Javob ichidagi message.chat.id qiymati — TELEGRAM_CHAT_ID.
   Agar natija bo‘sh bo‘lsa, botga yana /start yuborib, manzilni yangilang.

VERCELGA JOYLASH — BOSQICHMA-BOSQICH
A. GitHub'ga yuklash
1. https://github.com saytiga kiring va hisobingizga kiring.
2. New repository tugmasini bosing.
3. Repository nomini masalan orbita-learning deb yozing.
4. Public yoki Private tanlab Create repository bosing.
5. Shu ZIP faylni kompyuterda oching.
6. Ichidagi fayl va papkalarni (index.html, style.css, script.js, api papkasi,
   vercel.json va boshqalar) GitHub repository'ga yuklang.
   Eslatma: ZIP faylning o‘zini emas, ichidagi fayl/papkalarni yuklang.
7. GitHub'da fayllar repository bosh sahifasida ko‘rinayotganini tekshiring.

B. Vercel'ga ulash
1. https://vercel.com saytiga kiring.
2. Continue with GitHub orqali kiring.
3. Add New → Project ni tanlang.
4. GitHub repository ro‘yxatidan orbita-learning loyihasini topib Import bosing.
5. Framework Preset: Other bo‘lib qolishi mumkin.
6. Build Command va Output Directory talab qilinmasa, bo‘sh qoldiring.
7. Deploy tugmasini bosing.
8. Deploy tugagach, Vercel sizga sayt manzilini beradi.

C. Telegram sozlamalarini Vercel'ga kiritish
1. Vercel'da loyiha sahifasini oching.
2. Settings → Environment Variables bo‘limiga kiring.
3. Quyidagi birinchi o‘zgaruvchini qo‘shing:
   Name: TELEGRAM_BOT_TOKEN
   Value: BotFather bergan bot tokeni
4. Ikkinchi o‘zgaruvchini qo‘shing:
   Name: TELEGRAM_CHAT_ID
   Value: 6-qadamda olgan chat ID
5. Environment sifatida Production ni belgilang (xohlasangiz Preview va Development'ni ham).
6. Save bosing.
7. Deployments bo‘limiga o‘ting.
8. Eng oxirgi deployment yonidagi menyudan Redeploy bosing.
   Muhim: Environment Variables qo‘shilgandan keyin qayta deploy qilish shart.

D. Tekshirish
1. Vercel bergan sayt manzilini oching.
2. “Murojaat yuborish” yoki resurs kartasidagi “Batafsil ko‘rish” tugmasini bosing.
3. Formaga ism va xabar yozing, rozilik katagiga belgi qo‘ying.
4. Yuborish tugmasini bosing.
5. Xabar Telegram'dagi bot chatiga emas, sozlangan CHAT_ID egasining Telegram chatiga keladi.
   Botni oldin ochib /start yuborish shart.

MUHIM XAVFSIZLIK
- TELEGRAM_BOT_TOKEN ni index.html, script.js yoki GitHub kodiga yozmang.
- Tokenni chatga, skrinshotga yoki ommaviy joyga yubormang.
- Token tasodifan oshkor bo‘lsa, @BotFather orqali yangisini oling.
- Telegram xabari faqat foydalanuvchi rozilik belgisini qo‘yganda yuboriladi.
- Bot tokeni va chat ID ni Vercel Environment Variables ichida saqlang.

RASMLAR
- NASA Image and Video Library API orqali qidiriladi.
- Rasmlar internet bo‘lganda yuklanadi. NASA tasvirlaridan foydalanish ORBITA rasmiy NASA sayti degani emas.
