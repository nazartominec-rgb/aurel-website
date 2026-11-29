import Link from "next/link";
import type { ReactNode } from "react";
import { focusRing } from "./styles";

/**
 * Button · 01 — контурна кнопка зі стрілкою в колі.
 * tone="accent" — на світлому фоні; tone="light" — поверх темної сцени.
 */
export function Button({
  href,
  children,
  tone = "accent",
}: {
  href: string;
  children: ReactNode;
  tone?: "accent" | "light";
}) {
  const colors =
    tone === "light"
      ? "border-white text-white hover:bg-white/10 focus-visible:outline-white"
      : "border-accent text-accent hover:bg-accent/5";
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-3 rounded-lg border px-4 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-200 ${focusRing} ${colors}`}
    >
      {children}
      <span aria-hidden className="inline-flex size-5 items-center justify-center rounded-full border border-current text-[11px]">
        →
      </span>
    </Link>
  );
}
