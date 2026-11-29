import Link from "next/link";
import { collections } from "@/content/products";
import { Container } from "@/components/ui/Container";
import { Scene, type SceneKind } from "@/components/ui/Scene";
import { focusRing } from "@/components/ui/styles";
import { SectionTitle } from "./SectionTitle";

const sceneFor: Record<string, SceneKind> = { satin: "night", linen: "linen", percale: "dawn" };

/** Collections · 01 — три білі картки зі сценою */
export function Collections() {
  return (
    <section id="collections" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <SectionTitle eyebrow="Колекції" title="Оберіть тканину під свій сон." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((c) => (
            <Link
              key={c.slug}
              href="#"
              className={`card-shadow group block overflow-hidden rounded-xl border border-mist bg-paper ${focusRing}`}
            >
              <Scene id={`col-${c.slug}`} kind={sceneFor[c.slug] ?? "linen"} label={c.name} className="aspect-[4/3]" />
              <div className="flex items-end justify-between gap-4 p-4">
                <div>
                  <h3 className="font-display text-[27px] leading-tight text-ink">{c.name}</h3>
                  <p className="mt-1 text-[15px] text-muted">{c.note}</p>
                </div>
                <span aria-hidden className="mb-1 text-muted transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
