"use server";

import { deliverOrder, validateOrder, type FieldErrors } from "@/lib/orders";

/** Введені значення повертаємо у формі, щоб після помилки їх не довелося вводити знову */
export type FormValues = Partial<
  Record<"name" | "phone" | "email" | "city" | "branch" | "payment" | "comment", string>
>;

export type CheckoutState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: FormValues }
  | { status: "failed"; values: FormValues }
  | { status: "success"; orderId: string; total: number };

const fields = ["name", "phone", "email", "city", "branch", "payment", "comment"] as const;

function valuesOf(form: FormData): FormValues {
  return Object.fromEntries(
    fields.map((f) => [f, typeof form.get(f) === "string" ? String(form.get(f)).slice(0, 1000) : ""]),
  );
}

/**
 * Оформлення замовлення. Дані з форми перевіряються тут, ціни беруться з каталогу.
 * Функція доступна через прямий POST, тому нічому з браузера не довіряємо.
 */
export async function placeOrder(_prev: CheckoutState, form: FormData): Promise<CheckoutState> {
  // Пастка для ботів: приховане поле має лишатися порожнім
  if (typeof form.get("website") === "string" && form.get("website") !== "") {
    return { status: "failed", values: {} };
  }

  const result = validateOrder(form);
  if ("errors" in result) return { status: "invalid", errors: result.errors, values: valuesOf(form) };

  const delivered = await deliverOrder(result.order);
  if (!delivered) return { status: "failed", values: valuesOf(form) };

  return { status: "success", orderId: result.order.id, total: result.order.total };
}
