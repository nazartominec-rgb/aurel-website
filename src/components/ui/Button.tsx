import Link from "next/link";
import type { ReactNode } from "react";
import { focusRing } from "./styles";

/** Button · 01 — контурна кнопка, єдиний стиль кнопок AUREL */
export function Button({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center border border-fg px-8 py-4 text-[11px] uppercase tracking-[0.2em] text-fg transition-colors duration-200 hover:bg-fg hover:text-bg ${focusRing}`}
    >
      {children}
    </Link>
  );
}
