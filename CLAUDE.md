@AGENTS.md

# AUREL — правила проєкту

Інтернет-магазин преміальної постільної білизни AUREL. Мова сайту — українська (`lang="uk"`).

## Стек (стандарт для всіх проєктів)

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Supabase — тільки коли потрібні база даних, авторизація або файли
- Vercel — хостинг, GitHub — код

## Правила

1. Не додавати нові технології без реальної потреби. Якщо потрібна — спочатку пояснити причину і запропонувати найпростіший варіант.
2. Не додавати базу даних, адмінку чи складні бібліотеки, якщо проєкт цього не вимагає.
3. Тримати повторювану структуру папок (нижче).
4. Адаптивність: телефон (375px), планшет (768px), комп'ютер (1440px). Жодної горизонтальної прокрутки.
5. Чистий, зрозумілий код; спільні класи — у `src/components/ui/styles.ts`.
6. Перед завершенням: `npm run lint`, `npm run build`, перевірка адаптивності.
7. Без складних анімацій і 3D без реальної потреби. Поважати `prefers-reduced-motion`.

## Структура

```
src/
├── app/                  # маршрути: / , /catalog , /products/[slug] , not-found
├── components/
│   ├── ui/               # Button, Container, Scene, іконки, styles — без бізнес-логіки
│   ├── layout/           # Header, MobileMenu, Footer, NewsletterForm
│   ├── sections/         # Hero, Collections, Fabric, ProductGrid, ProductCard
│   ├── catalog/          # CatalogView — фільтр і сортування (стан у URL)
│   └── product/          # ProductOptions — вибір розміру й кольору
├── content/              # статичні дані: products.ts (товари, розміри, тканини), site.ts
└── lib/                  # утиліти (з'явиться, коли знадобиться)
docs/design-system.md     # дизайн-система AUREL
```

## Дизайн-система

«Нічна галерея», описана в `docs/design-system.md`. Кольори — лише через токени (`canvas`, `paper`, `linen`, `ink`,
`body`, `muted`, `mist`, `edge`, `deep`, `accent`), шрифти — `font-display` / `.display` (Noto Serif Display) і `font-sans` (Geist).
Нові компоненти будувати з наявних.
