import Link from "next/link";
import { formatPrice, minPrice, type Product } from "@/content/products";
import { Scene, sceneForProduct } from "@/components/ui/Scene";
import { focusRing } from "@/components/ui/styles";

/** ProductCard · 01 — біла картка з тонкою лінією і м’якою тінню */
export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className={`card-shadow group block rounded-xl border border-mist bg-paper p-2 transition-transform duration-200 hover:-translate-y-0.5 ${focusRing}`}
    >
      <Scene
        id={`card-${product.slug}`}
        kind={sceneForProduct(product.slug, product.collection)}
        label={product.name}
        className="aspect-[4/5] rounded-lg"
      />
      <div className="px-2 pt-4 pb-2">
        <p className="text-[13px] text-muted">{product.fabric}</p>
        <div className="mt-1 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[22px] text-ink">{product.name}</h3>
          <p className="shrink-0 text-[15px] font-medium text-ink">від {formatPrice(minPrice(product))}</p>
        </div>
        <ul className="mt-3 flex gap-1.5" aria-label="Кольори">
          {product.colors.map((c) => (
            <li
              key={c.hex}
              title={c.name}
              className="size-3.5 rounded-full border border-mist"
              style={{ background: c.hex }}
            >
              <span className="sr-only">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
