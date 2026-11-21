"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/content/site";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { focusRing, iconButton } from "@/components/ui/styles";

/** Бічне меню для Header · 03. Закривається кнопкою, Escape або кліком по фону. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = openRef.current;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={openRef}
        type="button"
        aria-label="Відкрити меню"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(true)}
        className={iconButton}
      >
        <MenuIcon />
      </button>

      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-fg/30" onClick={() => setOpen(false)} aria-hidden />
          <nav
            id="site-menu"
            aria-label="Головне меню"
            className="absolute inset-y-0 left-0 flex w-[min(360px,85vw)] flex-col bg-bg px-6 py-5"
          >
            <button
              ref={closeRef}
              type="button"
              aria-label="Закрити меню"
              onClick={() => setOpen(false)}
              className={`${iconButton} -ml-3`}
            >
              <CloseIcon />
            </button>
            <ul className="mt-10 space-y-6">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`font-display text-3xl transition-opacity hover:opacity-60 ${focusRing}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
