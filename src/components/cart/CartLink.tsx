"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { BagIcon } from "@/components/ui/icons";
import { focusRing } from "@/components/ui/styles";

/** Кнопка кошика в шапці з кількістю товарів */
export function CartLink() {
  const { count, ready } = useCart();
  const label = ready && count > 0 ? `Кошик, товарів: ${count}` : "Кошик";
  return (
    <Link
      href="/cart"
      aria-label={label}
      className={`relative inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-current px-3 text-[15px] font-medium sm:px-4 ${focusRing}`}
    >
      <BagIcon />
      <span aria-hidden className="hidden sm:inline">
        Кошик
      </span>
      {ready && count > 0 && (
        <span
          aria-hidden
          className="absolute -top-1 -right-1 inline-flex min-w-5 items-center justify-center rounded-full bg-deep px-1.5 text-[11px] leading-5 font-medium text-paper tabular-nums ring-2 ring-canvas sm:static sm:ring-0"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
