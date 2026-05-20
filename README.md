# Форсаж — лендинг автосервиса и автомойки

Одностраничный сайт для автосервиса и автомойки «Форсаж» в Подольске: лендинг, форма заявки, backend, SQLite через Prisma, уведомления в Telegram/SMTP, закрытая админка заявок, SEO, `robots.txt`, `sitemap.xml`, JSON-LD, страницы `/privacy` и `/consent`.

## Стек

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- React Hook Form + Zod
- Prisma + SQLite
- Telegram Bot API
- SMTP email
- Lucide React

## Быстрый запуск

```bash
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm run dev
```

Сайт откроется на `http://localhost:3000`.

Перед production-проверкой:

```bash
npm run build
```

## Переменные окружения

Файл `.env.example` уже содержит все нужные ключи:

```env
DATABASE_URL="file:./dev.db"
TELEGRAM_BOT_TOKEN=""
TELEGRAM_CHAT_ID=""
SMTP_HOST=""
SMTP_PORT=""
SMTP_USER=""
SMTP_PASS=""
LEADS_NOTIFY_EMAIL=""
NEXT_PUBLIC_SITE_URL=""
ADMIN_PASSWORD=""
```

Минимум для локального запуска:

```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
ADMIN_PASSWORD="your-secure-password"
```

## Telegram-уведомления

1. Создайте бота через `@BotFather`.
2. Скопируйте токен в `TELEGRAM_BOT_TOKEN`.
3. Добавьте бота в нужный чат или напишите ему лично.
4. Узнайте `chat_id` через `getUpdates` или специального бота для определения ID.
5. Заполните `TELEGRAM_CHAT_ID`.

Если Telegram не настроен или временно недоступен, заявка все равно сохраняется в базу.

## SMTP-уведомления

Заполните:

```env
SMTP_HOST=""
SMTP_PORT=""
SMTP_USER=""
SMTP_PASS=""
LEADS_NOTIFY_EMAIL=""
```

Для SSL обычно используется порт `465`, для STARTTLS часто `587`. Если SMTP не настроен, заявка все равно сохраняется в базу.

## Админка заявок

Страница: `/lead-admin`.

Доступ закрыт паролем из `ADMIN_PASSWORD`. После входа можно смотреть заявки и менять статусы:

- новая
- в работе
- обработана
- отказ

Админка не выводится в меню, закрыта от индексации через metadata и `robots.txt`.

## Где менять данные бизнеса

Основные данные лежат в `lib/business.ts`:

- название
- адрес
- телефон
- ссылка на Яндекс.Карты
- рейтинг и количество оценок
- список услуг формы
- SEO-ключи

Тексты главной страницы находятся в `app/page.tsx`.

## Как заменить карту

Сейчас в контактах стоит аккуратный блок-заглушка и кнопка на карточку Яндекс.Карт.

Чтобы встроить карту, замените блок в секции `contacts` файла `app/page.tsx` на iframe-код Яндекс.Карт. Важно сохранить кнопку «Открыть в Яндекс Картах» как быстрый fallback для мобильных.

## Как заменить изображение hero

Текущий визуал лежит в `public/images/workshop-hero.svg`.

Для реального запуска лучше заменить его на фотографию сервиса или бокса:

1. Положите оптимизированный `.webp` или `.jpg` в `public/images/`.
2. Обновите `src` изображения в `app/page.tsx`.
3. Проверьте `alt`-текст.
4. Обновите `image` в JSON-LD при необходимости.

## База данных и PostgreSQL

По умолчанию используется SQLite:

```env
DATABASE_URL="file:./dev.db"
```

В Prisma 7 строка подключения читается через `prisma.config.ts`, а runtime-подключение выбирается в `lib/prisma.ts`. Для SQLite используется `@prisma/adapter-better-sqlite3`.

Для PostgreSQL:

1. Поменяйте `provider` в `prisma/schema.prisma` на `postgresql`.
2. Укажите PostgreSQL URL в `DATABASE_URL`.
3. `lib/prisma.ts` уже умеет выбрать `@prisma/adapter-pg`, если URL начинается с `postgresql://` или `postgres://`.
4. Выполните миграцию:

```bash
npx prisma migrate dev
```

## Деплой на VPS

Примерный порядок:

```bash
git pull
npm ci
npx prisma generate
npx prisma migrate deploy
npm run build
npm run start
```

Для production обычно запускают приложение через `systemd` или `pm2`, а перед ним ставят Nginx как reverse proxy с HTTPS-сертификатом.

Проверьте, что в production `.env` заполнены:

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL`
- `ADMIN_PASSWORD`
- Telegram и/или SMTP, если нужны уведомления

## Юридические страницы

Страницы `/privacy` и `/consent` подготовлены как рабочие шаблоны под форму заявки без рекламной рассылки. Перед публикацией владелец должен заполнить точные реквизиты оператора персональных данных вместо placeholder: «Реквизиты организации уточняются владельцем сайта».

## Проверка качества

После запуска проверьте:

- форму заявки на мобильном и desktop;
- сохранение заявки в базе;
- уведомления Telegram/SMTP;
- вход в `/lead-admin`;
- статусы заявок;
- `/robots.txt`;
- `/sitemap.xml`;
- отсутствие горизонтального скролла на 360px;
- Lighthouse Performance/SEO/Accessibility.
