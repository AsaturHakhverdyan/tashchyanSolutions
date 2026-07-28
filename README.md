# Tashchyan Solutions — сайт-визитка

Одностраничный современный сайт-визитка для Tashchyan Solutions (видеонаблюдение, сети/интернет, СКС, контроль доступа, электрика, умный дом).

## Структура
```
index.html            — разметка и содержание
contact.vcf           — контакт-карта (скачивается по клику на QR-блок)
css/styles.css        — стили и анимации
js/script.js          — меню, анимации появления, отправка формы
images/
  ├─ logo.png         — полный логотип
  ├─ logo-mark.png    — значок для шапки и иконки вкладки
  └─ qr.png           — QR-код (vCard: сканирование сохраняет контакт)
```

## Как включить отправку заявок на почту (Formspree)

Форма отправляется через **Formspree** — бесплатный сервис, писем слать без бэкенда.

1. Зайдите на https://formspree.io и зарегистрируйтесь под почтой `hakob@tashchyan.net`.
2. Создайте новую форму (**New Form**) — сервис выдаст ссылку вида
   `https://formspree.io/f/abcdwxyz`.
3. Скопируйте ID формы (часть после `/f/`, например `abcdwxyz`).
4. В файле [index.html](index.html) найдите строку с формой и замените `YOUR_FORM_ID`:
   ```html
   <form ... action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
   на ваш ID:
   ```html
   <form ... action="https://formspree.io/f/abcdwxyz" method="POST">
   ```
5. Первую тестовую отправку Formspree попросит подтвердить по email — подтвердите один раз.

После этого все заявки (имя, адрес, телефон, описание) будут приходить на `hakob@tashchyan.net`.

> Бесплатный тариф Formspree — до 50 заявок в месяц. Больше — платный план.

## Локальный просмотр
Просто откройте `index.html` в браузере двойным щелчком.

## Публикация
Загрузите все файлы (`index.html`, `styles.css`, `script.js`, `logo.png`, `logo-mark.png`)
на любой статический хостинг: Netlify, Vercel, GitHub Pages, Cloudflare Pages
или на хостинг домена `tashchyan.net` через FTP.
