"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { placeOrder, type CheckoutState } from "@/app/checkout/actions";
import { formatPrice, getProduct, sizes } from "@/content/products";
import { itemKey, itemPrice, useCart } from "@/lib/cart";
import { Button } from "@/components/ui/Button";
import { focusRing } from "@/components/ui/styles";

const initial: CheckoutState = { status: "idle" };

const inputClass = `mt-1.5 block min-h-11 w-full rounded-lg border border-mist bg-paper px-3 text-base text-ink placeholder:text-muted aria-invalid:border-danger ${focusRing}`;

export function CheckoutForm() {
  const { items, ready, total, clear } = useCart();
  const [state, action, pending] = useActionState(placeOrder, initial);
  const errorSummary = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") clear();
    if (state.status === "invalid" || state.status === "failed") errorSummary.current?.focus();
  }, [state, clear]);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-mist bg-paper px-6 py-14 text-center">
        <p className="text-[13px] font-medium text-muted">Замовлення {state.orderId}</p>
        <p className="display mt-3 text-[36px] sm:text-[44px]">Дякуємо за замовлення.</p>
        <p className="mx-auto mt-4 max-w-[48ch] text-base leading-relaxed text-muted">
          Ми отримали замовлення на суму {formatPrice(state.total)}. Менеджер зателефонує вам протягом робочого дня, щоб
          підтвердити деталі доставки й оплати.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/catalog">Повернутися до каталогу</Button>
        </div>
      </div>
    );
  }

  if (!ready) return <p className="py-16 text-[15px] text-muted">Завантажуємо кошик…</p>;

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-mist bg-paper px-6 py-16 text-center">
        <p className="display text-[32px]">Кошик порожній.</p>
        <p className="mt-3 text-[15px] text-muted">Додайте комплект, щоб оформити замовлення.</p>
        <div className="mt-8 flex justify-center">
          <Button href="/catalog">Перейти до каталогу</Button>
        </div>
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "failed" ? state.values : {};
  const field = (name: keyof typeof errors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form action={action} noValidate className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
      <div className="space-y-10">
        {(state.status === "invalid" || state.status === "failed") && (
          <div
            ref={errorSummary}
            tabIndex={-1}
            role="alert"
            className="rounded-xl border border-danger/30 bg-danger-wash p-4 text-[15px] text-danger-ink outline-none"
          >
            {state.status === "failed"
              ? "Не вдалося надіслати замовлення. Спробуйте ще раз за хвилину або зателефонуйте нам."
              : "Перевірте поля, позначені нижче."}
            {errors.items && <p className="mt-2">{errors.items}</p>}
          </div>
        )}

        <fieldset>
          <legend className="display text-[28px]">Контактні дані</legend>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Ім’я та прізвище" error={errors.name} className="sm:col-span-2">
              <input
                id="name"
                name="name"
                defaultValue={values.name}
                autoComplete="name"
                required
                className={inputClass}
                {...field("name")}
              />
            </Field>
            <Field id="phone" label="Телефон" error={errors.phone}>
              <input
                id="phone"
                name="phone"
                defaultValue={values.phone}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+380 XX XXX XX XX"
                required
                className={inputClass}
                {...field("phone")}
              />
            </Field>
            <Field id="email" label="E-mail (необов’язково)" error={errors.email}>
              <input
                id="email"
                name="email"
                defaultValue={values.email}
                type="email"
                autoComplete="email"
                className={inputClass}
                {...field("email")}
              />
            </Field>
          </div>
        </fieldset>

        <fieldset>
          <legend className="display text-[28px]">Доставка Новою Поштою</legend>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field id="city" label="Місто" error={errors.city}>
              <input
                id="city"
                name="city"
                defaultValue={values.city}
                autoComplete="address-level2"
                required
                className={inputClass}
                {...field("city")}
              />
            </Field>
            <Field id="branch" label="Відділення або поштомат" error={errors.branch}>
              <input
                id="branch"
                name="branch"
                defaultValue={values.branch}
                placeholder="Напр., відділення № 12"
                required
                className={inputClass}
                {...field("branch")}
              />
            </Field>
          </div>
        </fieldset>

        <fieldset aria-describedby={errors.payment ? "payment-error" : undefined}>
          <legend className="display text-[28px]">Оплата</legend>
          <div className="mt-5 grid gap-3">
            {[
              { value: "cod", title: "Накладений платіж", note: "Оплата при отриманні у відділенні" },
              { value: "card", title: "Оплата карткою", note: "Менеджер надішле реквізити після підтвердження" },
            ].map((p, i) => (
              <label
                key={p.value}
                className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border border-mist bg-paper p-4 has-checked:border-deep has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
              >
                <input
                  type="radio"
                  name="payment"
                  value={p.value}
                  defaultChecked={values.payment ? values.payment === p.value : i === 0}
                  className="mt-1 accent-[var(--deep)]"
                />
                <span>
                  <span className="block text-[15px] font-medium text-ink">{p.title}</span>
                  <span className="block text-[13px] text-muted">{p.note}</span>
                </span>
              </label>
            ))}
          </div>
          {errors.payment && (
            <p id="payment-error" className="mt-2 text-[13px] text-danger">
              {errors.payment}
            </p>
          )}
        </fieldset>

        <Field id="comment" label="Коментар до замовлення (необов’язково)">
          <textarea
            id="comment"
            name="comment"
            rows={3}
            defaultValue={values.comment}
            className={`${inputClass} py-2`}
          />
        </Field>

        {/* Пастка для ботів: люди це поле не бачать */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Не заповнюйте це поле</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <input
          type="hidden"
          name="items"
          value={JSON.stringify(items.map(({ slug, size, color, qty }) => ({ slug, size, color, qty })))}
        />
      </div>

      <aside className="card-shadow h-fit rounded-2xl border border-mist bg-paper p-6 lg:sticky lg:top-28">
        <h2 className="text-[15px] font-medium text-ink">Ваше замовлення</h2>
        <ul className="mt-4 divide-y divide-mist text-[15px]">
          {items.map((item) => {
            const product = getProduct(item.slug);
            return (
              <li key={itemKey(item)} className="flex justify-between gap-4 py-3">
                <span className="min-w-0">
                  <span className="block text-ink">
                    {product?.name} × {item.qty}
                  </span>
                  <span className="block text-[13px] text-muted">
                    {sizes.find((s) => s.slug === item.size)?.name} · {item.color}
                  </span>
                </span>
                <span className="shrink-0 text-ink tabular-nums">{formatPrice(itemPrice(item) * item.qty)}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 flex justify-between gap-4 border-t border-mist pt-4 text-lg font-medium text-ink">
          <span>До сплати</span>
          <span className="tabular-nums">{formatPrice(total)}</span>
        </div>
        <p className="mt-1 text-[13px] text-muted">Доставка — за тарифами Нової Пошти.</p>
        <button
          type="submit"
          disabled={pending}
          className={`mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-deep bg-deep px-6 text-[15px] font-medium text-paper transition hover:opacity-90 disabled:cursor-wait disabled:opacity-70 ${focusRing}`}
        >
          {pending ? "Надсилаємо…" : "Підтвердити замовлення"}
        </button>
        <p className="mt-3 text-[13px] leading-relaxed text-muted">
          Натискаючи кнопку, ви погоджуєтеся на обробку персональних даних для виконання замовлення.
        </p>
        <Link
          href="/cart"
          className={`mt-2 inline-flex min-h-11 items-center text-[15px] text-body hover:text-ink ${focusRing}`}
        >
          ← Змінити кошик
        </Link>
      </aside>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[15px] font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
