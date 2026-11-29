"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getProduct, sizes, type SizeSlug } from "@/content/products";

export type CartItem = {
  slug: string;
  size: SizeSlug;
  color: string;
  qty: number;
};

type CartContextValue = {
  items: CartItem[];
  /** false, доки кошик не прочитано з localStorage (перший рендер) */
  ready: boolean;
  count: number;
  total: number;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const STORAGE_KEY = "aurel-cart";
export const MAX_QTY = 10;

export const itemKey = (i: Pick<CartItem, "slug" | "size" | "color">) => `${i.slug}|${i.size}|${i.color}`;

export function itemPrice(i: CartItem) {
  return getProduct(i.slug)?.prices[i.size] ?? 0;
}

/** Відкидає позиції, яких уже немає в каталозі (наприклад, після зміни асортименту) */
function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((r) => {
    const product = typeof r?.slug === "string" ? getProduct(r.slug) : undefined;
    if (!product) return [];
    if (!sizes.some((s) => s.slug === r.size)) return [];
    if (!product.colors.some((c) => c.name === r.color)) return [];
    const qty = Math.min(MAX_QTY, Math.max(1, Math.floor(Number(r.qty) || 1)));
    return [{ slug: r.slug, size: r.size, color: r.color, qty }];
  });
}

function read(): CartItem[] {
  try {
    return sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    return [];
  }
}

const CartContext = createContext<CartContextValue | null>(null);

/** Кошик живе в браузері (localStorage) — база даних для нього не потрібна */
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Читаємо збережений кошик після монтування, щоб серверний і клієнтський HTML збігалися
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(read());
    setReady(true);
    // Синхронізація між вкладками
    const onStorage = (e: StorageEvent) => e.key === STORAGE_KEY && setItems(read());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Приватний режим або заблоковане сховище — кошик працює до перезавантаження сторінки
    }
  }, [items, ready]);

  const add = useCallback((item: Omit<CartItem, "qty">, qty = 1) => {
    setItems((prev) => {
      const key = itemKey(item);
      const existing = prev.find((i) => itemKey(i) === key);
      if (existing) {
        return prev.map((i) => (itemKey(i) === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i));
      }
      return [...prev, { ...item, qty: Math.min(MAX_QTY, qty) }];
    });
  }, []);

  const setQty = useCallback((key: string, qty: number) => {
    setItems((prev) =>
      prev.map((i) => (itemKey(i) === key ? { ...i, qty: Math.min(MAX_QTY, Math.max(1, Math.floor(qty))) } : i)),
    );
  }, []);

  const remove = useCallback((key: string) => setItems((prev) => prev.filter((i) => itemKey(i) !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      ready,
      count: items.reduce((n, i) => n + i.qty, 0),
      total: items.reduce((n, i) => n + itemPrice(i) * i.qty, 0),
      add,
      setQty,
      remove,
      clear,
    }),
    [items, ready, add, setQty, remove, clear],
  );

  return <CartContext value={value}>{children}</CartContext>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
