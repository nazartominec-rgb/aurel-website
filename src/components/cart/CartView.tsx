"use client";

import Link from "next/link";
import { formatPrice, getProduct, sizes } from "@/content/products";
import { itemKey, itemPrice, MAX_QTY, useCart, type CartItem } from "@/lib/cart";
import { Button } from "@/components/ui/Button";
import { Scene, sceneForProduct } from "@/components/ui/Scene";
import { focusRing } from "@/components/ui/styles";

export function CartView() {
  const { items, ready, total } = useCart();

  if (!ready) {
    return <p className="py-16 text-[15px] text-muted">Завантажуємо кошик…</p>;
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-mist bg-paper px-6 py-16 text-center">
        <p className="display text-[32px]">Кошик порожній.</p>
        <p className="mt-3 text-[15px] text-muted">Оберіть комплект у каталозі — він з’явиться тут.</p>
        <div className="mt-8 flex justify-center">
          <Button href="/catalog">Перейти до каталогу</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
      <ul className="border-t border-mist">
        {items.map((item, index) => (
          <CartRow key={itemKey(item)} item={item} index={index} />
        ))}
      </ul>
      <aside className="card-shadow h-fit rounded-2xl border border-mist bg-paper p-6 lg:sticky lg:top-28">
        <h2 className="text-[15px] font-medium text-ink">Разом</h2>
        <dl className="mt-4 space-y-3 text-[15px]">
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Товари</dt>
            <dd className="text-ink tabular-nums">{formatPrice(total)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted">Доставка</dt>
            <dd className="text-right text-ink">за тарифами Нової Пошти</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-mist pt-3 text-lg">
            <dt className="font-medium text-ink">До сплати</dt>
            <dd className="font-medium text-ink tabular-nums">{formatPrice(total)}</dd>
          </div>
        </dl>
        <Link
          href="/checkout"
          className={`mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-deep bg-deep px-6 text-[15px] font-medium text-paper transition hover:opacity-90 ${focusRing}`}
        >
          Оформити замовлення
        </Link>
        <Link
          href="/catalog"
          className={`mt-3 inline-flex min-h-11 w-full items-center justify-center text-[15px] text-body hover:text-ink ${focusRing}`}
        >
          Продовжити покупки
        </Link>
      </aside>
    </div>
  );
}

function CartRow({ item, index }: { item: CartItem; index: number }) {
  const { setQty, remove } = useCart();
  const product = getProduct(item.slug);
  if (!product) return null;
  const key = itemKey(item);
  const sizeName = sizes.find((s) => s.slug === item.size)?.name;
  const stepper = `inline-flex size-11 items-center justify-center text-lg text-ink transition-colors hover:bg-linen disabled:cursor-not-allowed disabled:text-mist ${focusRing}`;

  return (
    <li className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-mist py-5 sm:grid-cols-[120px_minmax(0,1fr)_auto] sm:gap-6">
      <Link href={`/products/${product.slug}`} className={`block ${focusRing}`} tabIndex={-1} aria-hidden>
        <Scene
          id={`cart-${index}`} // лише латиниця й цифри: id використовується в url(#…) градієнтів SVG
          kind={sceneForProduct(product.slug, product.collection)}
          label={product.name}
          className="aspect-[4/5] rounded-lg"
        />
      </Link>
      <div className="min-w-0">
        <Link
          href={`/products/${product.slug}`}
          className={`font-display text-[22px] text-ink hover:opacity-80 ${focusRing}`}
        >
          {product.name}
        </Link>
        <p className="mt-1 text-[15px] text-muted">
          {sizeName} · {item.color}
        </p>
        <p className="mt-1 text-[15px] text-muted tabular-nums">{formatPrice(itemPrice(item))} за комплект</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center rounded-lg border border-mist bg-paper">
            <button
              type="button"
              aria-label={`Зменшити кількість: ${product.name}`}
              disabled={item.qty <= 1}
              onClick={() => setQty(key, item.qty - 1)}
              className={`${stepper} rounded-l-lg`}
            >
              −
            </button>
            <span
              className="w-8 text-center text-[15px] text-ink tabular-nums"
              aria-live="polite"
              aria-label={`Кількість: ${item.qty}`}
            >
              {item.qty}
            </span>
            <button
              type="button"
              aria-label={`Збільшити кількість: ${product.name}`}
              disabled={item.qty >= MAX_QTY}
              onClick={() => setQty(key, item.qty + 1)}
              className={`${stepper} rounded-r-lg`}
            >
              +
            </button>
          </div>
          <button
            type="button"
            onClick={() => remove(key)}
            className={`inline-flex min-h-11 items-center text-[15px] text-muted underline decoration-mist underline-offset-4 hover:text-ink ${focusRing}`}
          >
            Видалити
          </button>
        </div>
      </div>
      <p className="col-start-2 text-[17px] font-medium text-ink tabular-nums sm:col-start-3 sm:text-right">
        {formatPrice(itemPrice(item) * item.qty)}
      </p>
    </li>
  );
}
