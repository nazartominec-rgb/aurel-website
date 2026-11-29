"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { mainNav } from "@/content/site";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { focusRing } from "@/components/ui/styles";

const iconButton = `inline-flex size-11 items-center justify-center rounded-full transition-opacity hover:opacity-70 ${focusRing}`;

/**
 * Бічне меню для телефонів. Закривається кнопкою, Escape або кліком по фону.
 * Рендериться в <body> через портал: шапка має backdrop-filter, який інакше
 * обмежив би fixed-позиціювання розміром шапки.
 */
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

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-deep/40" onClick={() => setOpen(false)} aria-hidden />
            <nav
              id="site-menu"
              aria-label="Головне меню"
              className="absolute inset-y-0 left-0 flex w-[min(360px,85vw)] flex-col border-r border-mist bg-canvas px-6 py-5 text-ink"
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
                      className={`display text-[34px] hover:opacity-70 ${focusRing}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
