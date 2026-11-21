import { formatPrice, type Product } from "@/content/products";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";

/** ProductCard · 03 — редакційна картка з номером і рамкою */
export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <article className="flex flex-col border border-line p-5">
      <div className="mb-4 flex justify-between gap-4 text-xs text-muted">
        <span>№ {String(index + 1).padStart(2, "0")}</span>
        <span className="text-right">{product.fabric}</span>
      </div>
      <Placeholder label={product.name} className="aspect-[3/4]" />
      <h3 className="mt-6 font-display text-3xl">{product.name}</h3>
      <p className="mt-1 text-sm text-muted">{formatPrice(product.price)}</p>
      <div className="mt-6">
        <Button href="#">Детальніше</Button>
      </div>
    </article>
  );
}
