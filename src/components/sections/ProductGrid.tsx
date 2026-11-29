import { products } from "@/content/products";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "./ProductCard";
import { SectionTitle } from "./SectionTitle";

export function ProductGrid() {
  return (
    <section id="products" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <SectionTitle eyebrow="Комплекти" title="Бестселери сезону." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
