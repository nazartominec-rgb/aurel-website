# AUREL

Сайт бренду преміальної постільної білизни AUREL.

**Стек:** Next.js (App Router) · React · TypeScript · Tailwind CSS · Vercel.

## Запуск

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Замовлення

Замовлення з сайту надходять менеджеру в Telegram. Перед запуском:

1. Створіть бота через @BotFather і скопіюйте токен.
2. Напишіть боту будь-яке повідомлення, відкрийте `https://api.telegram.org/bot<TOKEN>/getUpdates` і візьміть `chat.id`.
3. Додайте `TELEGRAM_BOT_TOKEN` і `TELEGRAM_CHAT_ID` у Vercel → Settings → Environment Variables
   (локально — у `.env.local`, зразок у `.env.example`).

Без цих змінних форма оформлення в продакшені показує помилку замість того, щоб мовчки губити замовлення.

## Публікація

Імпортувати репозиторій у Vercel (Add New → Project). Налаштування за замовчуванням підходять — нічого міняти не потрібно.

Дизайн-система: [`docs/design-system.md`](docs/design-system.md). Правила проєкту: [`CLAUDE.md`](CLAUDE.md).
