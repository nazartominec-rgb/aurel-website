import Link from "next/link";
import { footerColumns } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { focusRing } from "@/components/ui/styles";
import { NewsletterForm } from "./NewsletterForm";

/** Footer · 02 — колонки з підпискою */
export function Footer() {
  return (
    <footer id="contacts" className="border-t border-line bg-surface pt-16 pb-8">
      <Container>
        <div className="grid gap-12 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="sm:col-span-3 lg:col-span-1">
            <p className="font-display text-3xl tracking-[0.3em]">AUREL</p>
            <NewsletterForm />
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="text-[11px] uppercase tracking-[0.25em] text-muted">{col.title}</p>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((label) => (
                  <li key={label}>
                    <Link href="#" className={`transition-opacity hover:opacity-60 ${focusRing}`}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-16 text-xs text-muted">© AUREL. Усі права захищені.</p>
      </Container>
    </footer>
  );
}
