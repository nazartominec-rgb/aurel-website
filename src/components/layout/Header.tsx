import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { BagIcon } from "@/components/ui/icons";
import { focusRing, iconButton } from "@/components/ui/styles";
import { MobileMenu } from "./MobileMenu";

/** Header · 03 — мінімальний: меню, логотип по центру, кошик */
export function Header() {
  return (
    <header className="relative z-20">
      <Container className="grid h-20 grid-cols-[1fr_auto_1fr] items-center">
        <div className="-ml-3 justify-self-start">
          <MobileMenu />
        </div>
        <Link href="/" className={`font-display text-2xl tracking-[0.4em] sm:text-3xl ${focusRing}`}>
          AUREL
        </Link>
        <Link href="#" aria-label="Кошик" className={`${iconButton} -mr-3 justify-self-end`}>
          <BagIcon />
        </Link>
      </Container>
    </header>
  );
}
