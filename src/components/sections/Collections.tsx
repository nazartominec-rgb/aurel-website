import Link from "next/link";
import { collections } from "@/content/products";
import { Container } from "@/components/ui/Container";
import { Placeholder } from "@/components/ui/Placeholder";
import { focusRing } from "@/components/ui/styles";
import { SectionTitle } from "./SectionTitle";

/** Collections · 02 — асиметрична: одна велика картка та дві малі */
export function Collections() {
  const [first, ...rest] = collections;
  return (
    <section id="collections" className="scroll-mt-4 py-20">
      <Container>
        <SectionTitle eyebrow="Колекції" title="Три тканини — три настрої" />
        <div className="grid gap-6 lg:grid-cols-2">
          <Link href="#" className={`group relative block ${focusRing}`}>
            <Placeholder label={first.name} className="aspect-[4/5] lg:aspect-auto lg:h-full" />
            <div className="absolute inset-x-0 bottom-0 bg-bg/90 p-6">
              <h3 className="font-display text-3xl">{first.name}</h3>
              <p className="mt-1 text-sm text-muted">{first.note}</p>
            </div>
          </Link>
          <div className="grid gap-6">
            {rest.map((c) => (
              <Link key={c.slug} href="#" className={`group grid grid-cols-2 items-center gap-6 ${focusRing}`}>
                <Placeholder label={c.name} className="aspect-square" />
                <div className="min-w-0">
                  <h3 className="font-display text-2xl sm:text-3xl">{c.name}</h3>
                  <p className="mt-2 text-sm text-muted">{c.note}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
