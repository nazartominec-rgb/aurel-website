import Link from "next/link";
import { collections } from "@/content/products";
import { Container } from "@/components/ui/Container";
import { Scene, type SceneKind } from "@/components/ui/Scene";
import { focusRing } from "@/components/ui/styles";
import { SectionTitle } from "./SectionTitle";

const sceneFor: Record<string, SceneKind> = { satin: "night", linen: "linen", percale: "dawn" };

/** Collections · 03 — редакційний список із мініатюрами */
export function Collections() {
  return (
    <section id="collections" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <SectionTitle eyebrow="Колекції" title="Каталог тканин." />
        <ul className="border-t border-mist">
          {collections.map((c) => (
            <li key={c.slug} className="border-b border-mist">
              <Link
                href="#"
                className={`group grid grid-cols-[88px_1fr_auto] items-center gap-5 py-5 sm:grid-cols-[120px_1fr_1fr_auto] sm:gap-8 ${focusRing}`}
              >
                <Scene id={`col-${c.slug}`} kind={sceneFor[c.slug] ?? "linen"} label={c.name} className="aspect-square rounded-lg" />
                <div className="min-w-0">
                  <h3 className="display text-[32px] sm:text-[40px]">{c.name}</h3>
                  <p className="mt-1 text-[15px] text-muted sm:hidden">{c.note}</p>
                </div>
                <p className="hidden text-base text-muted sm:block">{c.note}</p>
                <span aria-hidden className="text-muted transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
