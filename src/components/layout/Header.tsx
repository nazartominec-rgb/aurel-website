import Link from "next/link";
import { mainNav } from "@/content/site";
import { BagIcon, SunMark } from "@/components/ui/icons";
import { focusRing } from "@/components/ui/styles";
import { MobileMenu } from "./MobileMenu";

/**
 * Header · 01 — плаваюча «пігулка» по центру з розмиттям фону.
 * onDark — коли шапка лежить поверх темної сцени (головна сторінка).
 */
export function Header({ onDark = false }: { onDark?: boolean }) {
  const tone = onDark ? "border-white/40 text-white focus-visible:outline-white" : "border-edge/20 text-ink";
  return (
    <div className="absolute inset-x-0 top-4 z-20 flex justify-center px-4">
      <header
        className={`flex w-full max-w-[640px] items-center justify-between gap-2 rounded-full border bg-white/10 py-1.5 pr-1.5 pl-2 shadow-[0_2px_6px_rgb(0_0_0/0.15)] backdrop-blur-md sm:pl-5 ${tone}`}
      >
        <div className="flex items-center">
          <div className="sm:hidden">
            <MobileMenu />
          </div>
          <Link href="/" className={`flex min-h-11 items-center gap-2 font-display text-xl tracking-[0.18em] ${focusRing}`}>
            <SunMark />
            AUREL
          </Link>
        </div>
        <nav aria-label="Головне меню" className="hidden items-center sm:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`inline-flex min-h-11 items-center px-3 text-[15px] font-medium tracking-[-0.01em] transition-opacity hover:opacity-70 ${focusRing}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="#"
          className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-current px-3 text-[15px] font-medium sm:px-4 ${focusRing}`}
        >
          <BagIcon />
          <span className="sr-only sm:not-sr-only">Кошик</span>
        </Link>
      </header>
    </div>
  );
}
