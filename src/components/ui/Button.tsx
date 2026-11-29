import Link from "next/link";
import type { ReactNode } from "react";
import { focusRing } from "./styles";

/**
 * Button · 03 — заповнена темна кнопка, єдиний стиль кнопок AUREL.
 * tone="dark" — на світлому фоні; tone="light" — поверх темної сцени (інверсія).
 */
export function Button({
  href,
  children,
  tone = "dark",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  const colors =
    tone === "light"
      ? "border-white bg-white text-deep hover:bg-white/90 focus-visible:outline-white"
      : "border-deep bg-deep text-paper hover:opacity-90";
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-3 rounded-lg border px-4 text-[15px] font-medium tracking-[-0.01em] transition duration-200 ${focusRing} ${colors}`}
    >
      {children}
    </Link>
  );
}
