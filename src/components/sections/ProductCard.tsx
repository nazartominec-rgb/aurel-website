import Link from "next/link";
import { formatPrice, type Product } from "@/content/products";
import { Scene, type SceneKind } from "@/components/ui/Scene";
import { focusRing } from "@/components/ui/styles";

const scenes: SceneKind[] = ["night", "linen", "dawn"];

/** ProductCard · 01 — біла картка з тонкою лінією і м’якою тінню */
export function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <Link href="#" className={`card-shadow group block rounded-xl border border-mist bg-paper p-2 ${focusRing}`}>
      <Scene id={`prod-${product.slug}`} kind={scenes[index % scenes.length]} label={product.name} className="aspect-[4/5] rounded-lg" />
      <div className="px-2 pt-4 pb-2">
        <p className="text-[13px] text-muted">{product.fabric}</p>
        <div className="mt-1 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[22px] text-ink">{product.name}</h3>
          <p className="shrink-0 text-[15px] font-medium text-ink">{formatPrice(product.price)}</p>
        </div>
      </div>
    </Link>
  );
}
