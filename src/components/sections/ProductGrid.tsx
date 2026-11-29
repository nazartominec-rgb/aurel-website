import { products } from "@/content/products";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "./ProductCard";
import { SectionTitle } from "./SectionTitle";

const featured = ["satin-ivory", "linen-stone", "percale-blanc"];

/** Бестселери на головній: три комплекти + перехід у каталог */
export function ProductGrid() {
  const items = products.filter((p) => featured.includes(p.slug));
  return (
    <section id="products" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle eyebrow="Комплекти" title="Бестселери сезону." />
          <div className="mb-10 sm:mb-14">
            <Button href="/catalog">Увесь каталог</Button>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
