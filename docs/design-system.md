# Дизайн-система AUREL

Обрано з дизайн-лабораторії: **Тема 01 «Тиша» · Header 03 · Hero 03 · Collections 02 · ProductCard 03 · Button 01 · Footer 02**.

Джерела рекомендацій: UI/UX Pro Max (пари шрифтів «Luxury Serif», правила доступності та чекліст перед здачею).

## Кольори

| Токен | Значення | Tailwind | Призначення |
|---|---|---|---|
| `--bg` | `#f5f3ef` | `bg-bg` | фон сторінки |
| `--surface` | `#ebe7df` | `bg-surface` | футер, заглушки фото |
| `--fg` | `#292923` | `text-fg`, `border-fg` | основний текст, кнопки |
| `--muted` | `#6b665c` | `text-muted` | другорядний текст (контраст 5.15:1 на `bg`) |
| `--line` | `#ddd8ce` | `border-line` | розділювачі, рамки карток |

Контраст: `fg` на `bg` — 13.2:1, `muted` на `bg` — 5.15:1, `muted` на `surface` — 4.63:1 (усе ≥ WCAG AA 4.5:1).

## Типографіка

- **Заголовки:** Cormorant (`font-display`), 400, без жирності. H1 `text-5xl → sm:text-7xl`, H2 `text-3xl → sm:text-5xl`.
- **Текст:** Montserrat (`font-sans`), 300–500.
- **Надзаголовки (eyebrow):** 11px, uppercase, `tracking-[0.35em]`, `text-muted`.
- **Логотип:** Cormorant, `tracking-[0.4em]`.
- Шрифти підключені через `next/font` з кирилицею — без зовнішніх запитів.

## Компоненти

| Компонент | Файл | Варіант |
|---|---|---|
| Header | `components/layout/Header.tsx` + `MobileMenu.tsx` | 03 — мінімальний: меню · логотип · кошик |
| Hero | `components/sections/Hero.tsx` | 03 — повноекранне фото, текст унизу |
| Collections | `components/sections/Collections.tsx` | 02 — асиметрична сітка |
| ProductCard | `components/sections/ProductCard.tsx` | 03 — редакційна з номером і рамкою |
| Button | `components/ui/Button.tsx` | 01 — контурна, інверсія при наведенні |
| Footer | `components/layout/Footer.tsx` + `NewsletterForm.tsx` | 02 — колонки з підпискою |

## Правила

- Кути без заокруглень, без тіней — розділення лише лініями `border-line` і фоном `surface`.
- Мінімальна висота інтерактивних елементів — 44px (`min-h-11`, `size-11`).
- Фокус: `focusRing` з `ui/styles.ts` (обвідка 2px кольору `fg`).
- Переходи 200 мс, лише колір/прозорість; вимикаються при `prefers-reduced-motion`.
- Фото: поки `Placeholder`; після зйомки — `next/image` зі співвідношенням 4:5 (герой/колекції) і 3:4 (товари).
