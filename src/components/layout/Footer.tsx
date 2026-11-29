import Link from "next/link";
import { footerLinks } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { focusRing } from "@/components/ui/styles";

/** Footer · 01 — біла смуга з великою редакційною фразою */
export function Footer() {
  return (
    <footer id="contacts" className="border-t border-mist bg-paper pt-20 pb-10">
      <Container>
        <p className="display max-w-[18ch] text-[40px] sm:text-[54px]">Добраніч — і до зустрічі вранці.</p>
        <div className="mt-16 flex flex-col gap-6 border-t border-mist pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl tracking-[0.18em] text-ink">AUREL</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {footerLinks.map((label) => (
              <li key={label}>
                <Link href="#" className={`inline-flex min-h-11 items-center text-body hover:text-ink sm:min-h-0 ${focusRing}`}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-10 text-[13px] text-muted">© AUREL · Постільна білизна з натуральних тканин</p>
      </Container>
    </footer>
  );
}
