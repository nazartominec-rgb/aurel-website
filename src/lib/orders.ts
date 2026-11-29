import { formatPrice, getProduct, sizes, type SizeSlug } from "@/content/products";

/**
 * Перевірка й відправлення замовлення. Імпортується лише з серверних дій (app/checkout/actions.ts).
 * Ціни завжди перераховуються з каталогу — значенням із браузера не довіряємо.
 */

export type OrderLine = { slug: string; name: string; size: string; color: string; qty: number; price: number };

export type Order = {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  branch: string;
  payment: string;
  comment: string;
  lines: OrderLine[];
  total: number;
};

export type FieldErrors = Partial<Record<"name" | "phone" | "email" | "city" | "branch" | "payment" | "items", string>>;

export const paymentMethods = {
  cod: "Накладений платіж (оплата при отриманні)",
  card: "Оплата карткою після підтвердження менеджером",
} as const;

const MAX_LINES = 20;
const MAX_QTY = 10;

const text = (v: FormDataEntryValue | null, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Український номер: +380XXXXXXXXX, 380…, 0XXXXXXXXX — пробіли, дужки й дефіси допускаються */
export function normalizePhone(raw: string) {
  const digits = raw.replace(/[\s()-]/g, "");
  const m = digits.match(/^(?:\+?38)?(0\d{9})$/);
  return m ? `+38${m[1]}` : null;
}

function parseLines(raw: string): OrderLine[] | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!Array.isArray(data) || data.length === 0 || data.length > MAX_LINES) return null;
  const lines: OrderLine[] = [];
  for (const r of data) {
    const product = typeof r?.slug === "string" ? getProduct(r.slug) : undefined;
    const size = sizes.find((s) => s.slug === r?.size);
    const qty = Number(r?.qty);
    if (!product || !size || !product.colors.some((c) => c.name === r?.color)) return null;
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null;
    lines.push({
      slug: product.slug,
      name: product.name,
      size: size.name,
      color: r.color,
      qty,
      price: product.prices[size.slug as SizeSlug],
    });
  }
  return lines;
}

export function validateOrder(form: FormData): { order: Order } | { errors: FieldErrors } {
  const errors: FieldErrors = {};
  const name = text(form.get("name"), 120);
  const phoneRaw = text(form.get("phone"), 40);
  const email = text(form.get("email"), 160);
  const city = text(form.get("city"), 120);
  const branch = text(form.get("branch"), 160);
  const paymentKey = text(form.get("payment"), 20);
  const comment = text(form.get("comment"), 1000);

  if (name.length < 2) errors.name = "Вкажіть ім’я та прізвище.";
  const phone = normalizePhone(phoneRaw);
  if (!phone) errors.phone = "Вкажіть номер у форматі +380 XX XXX XX XX.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Перевірте адресу e-mail.";
  if (city.length < 2) errors.city = "Вкажіть місто.";
  if (branch.length < 1) errors.branch = "Вкажіть номер відділення або поштомату Нової Пошти.";
  if (!(paymentKey in paymentMethods)) errors.payment = "Оберіть спосіб оплати.";

  const lines = parseLines(text(form.get("items"), 10_000));
  if (!lines) errors.items = "Кошик порожній або застарів. Оновіть сторінку кошика й спробуйте ще раз.";

  if (Object.keys(errors).length > 0 || !lines || !phone) return { errors };

  return {
    order: {
      id: orderId(),
      name,
      phone,
      email,
      city,
      branch,
      payment: paymentMethods[paymentKey as keyof typeof paymentMethods],
      comment,
      lines,
      total: lines.reduce((n, l) => n + l.price * l.qty, 0),
    },
  };
}

function orderId() {
  const d = new Date();
  const date = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `AUR-${date}-${rand}`;
}

function formatOrder(o: Order) {
  const lines = o.lines.map((l) => `• ${l.name} — ${l.size}, ${l.color} × ${l.qty} = ${formatPrice(l.price * l.qty)}`);
  return [
    `Нове замовлення ${o.id}`,
    "",
    ...lines,
    `Разом: ${formatPrice(o.total)}`,
    "",
    `Клієнт: ${o.name}`,
    `Телефон: ${o.phone}`,
    ...(o.email ? [`E-mail: ${o.email}`] : []),
    `Доставка: ${o.city}, Нова Пошта — ${o.branch}`,
    `Оплата: ${o.payment}`,
    ...(o.comment ? [`Коментар: ${o.comment}`] : []),
  ].join("\n");
}

/**
 * Надсилає замовлення менеджеру в Telegram, якщо задано TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID.
 * Без цих змінних замовлення лише записується в серверний лог — його ніхто не отримає.
 */
export async function deliverOrder(order: Order): Promise<boolean> {
  const message = formatOrder(order);
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.warn(
      `[orders] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID не задано — замовлення ${order.id} лише в лозі:\n${message}`,
    );
    return process.env.NODE_ENV !== "production";
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`[orders] Telegram відповів ${res.status} для ${order.id}`);
    return res.ok;
  } catch (err) {
    console.error(`[orders] Не вдалося надіслати ${order.id}:`, err);
    return false;
  }
}
