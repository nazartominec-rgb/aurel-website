"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatPrice, sizes, type Product, type SizeSlug } from "@/content/products";
import { focusRing } from "@/components/ui/styles";

/**
 * Вибір розміру та кольору, ціна за обраний розмір і кнопка «Додати в кошик».
 */
export function ProductOptions({ product }: { product: Product }) {
  const [size, setSize] = useState<SizeSlug>("double");
  const [color, setColor] = useState(product.colors[0].name);
  const [added, setAdded] = useState("");
  const { add } = useCart();

  const sizeName = sizes.find((s) => s.slug === size)?.name;

  return (
    <div>
      <p className="text-[28px] font-medium tracking-[-0.01em] text-ink" aria-live="polite">
        {formatPrice(product.prices[size])}
      </p>

      <fieldset className="mt-8">
        <legend className="text-[15px] font-medium text-ink">Розмір</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {sizes.map((s) => (
            <label
              key={s.slug}
              className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 text-[15px] transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${
                size === s.slug ? "border-deep bg-deep text-paper" : "border-mist bg-paper text-body hover:border-edge"
              }`}
            >
              <input
                type="radio"
                name="size"
                value={s.slug}
                checked={size === s.slug}
                onChange={() => setSize(s.slug)}
                className="sr-only"
              />
              <span>{s.name}</span>
              <span className={size === s.slug ? "text-paper/80" : "text-muted"}>
                {formatPrice(product.prices[s.slug])}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="text-[15px] font-medium text-ink">
          Колір: <span className="font-normal text-muted">{color}</span>
        </legend>
        <div className="mt-3 flex gap-3">
          {product.colors.map((c) => (
            <label
              key={c.hex}
              title={c.name}
              className={`relative flex size-11 cursor-pointer items-center justify-center rounded-full border-2 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent ${
                color === c.name ? "border-deep" : "border-transparent hover:border-mist"
              }`}
            >
              <input
                type="radio"
                name="color"
                value={c.name}
                checked={color === c.name}
                onChange={() => setColor(c.name)}
                className="sr-only"
              />
              <span className="size-8 rounded-full border border-mist" style={{ background: c.hex }} />
              <span className="sr-only">{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={() => {
          add({ slug: product.slug, size, color });
          setAdded(`${sizeName}, ${color.toLowerCase()}`);
        }}
        className={`mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-deep bg-deep px-6 text-[15px] font-medium text-paper transition hover:opacity-90 ${focusRing}`}
      >
        Додати в кошик
      </button>
      <p role="status" className="mt-3 min-h-6 text-[15px] text-body">
        {added && (
          <>
            Додано в кошик: {added}.{" "}
            <Link href="/cart" className={`font-medium text-ink underline underline-offset-4 ${focusRing}`}>
              Перейти до кошика
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
