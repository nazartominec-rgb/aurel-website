"use client";

import { useState } from "react";

/**
 * Форма підписки (зараз не використовується на сторінці). Поки що нікуди не надсилає дані:
 * підключити сервіс розсилки або Supabase перед запуском магазину.
 */
export function NewsletterForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <p role="status" className="mt-6 max-w-sm text-sm text-muted">
        Дякуємо! Підписка запрацює разом із запуском магазину.
      </p>
    );
  }

  return (
    <form
      className="mt-6 max-w-sm"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <label htmlFor="newsletter" className="text-sm text-muted">
        Новинки та закриті продажі — раз на місяць
      </label>
      <div className="mt-3 flex border-b border-body bg-linen px-3 focus-within:border-accent">
        <input
          id="newsletter"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Ваш e-mail"
          className="min-h-11 w-full min-w-0 bg-transparent text-sm placeholder:text-muted focus:outline-none"
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 px-2 text-[15px] font-medium text-edge transition-opacity hover:opacity-70"
        >
          Підписатися
        </button>
      </div>
    </form>
  );
}
