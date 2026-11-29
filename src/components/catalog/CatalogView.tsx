"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { collections, minPrice, products, type FabricSlug } from "@/content/products";
import { ProductCard } from "@/components/sections/ProductCard";
import { focusRing } from "@/components/ui/styles";

type Sort = "popular" | "price-asc" | "price-desc";

const sortOptions: { value: Sort; label: string }[] = [
  { value: "popular", label: "Популярні" },
  { value: "price-asc", label: "Спочатку дешевші" },
  { value: "price-desc", label: "Спочатку дорожчі" },
];

const isFabric = (v: string | null): v is FabricSlug => collections.some((c) => c.slug === v);
const isSort = (v: string | null): v is Sort => sortOptions.some((o) => o.value === v);

function buildHref(fabric: FabricSlug | null, sort: Sort) {
  const params = new URLSearchParams();
  if (fabric) params.set("fabric", fabric);
  if (sort !== "popular") params.set("sort", sort);
  const q = params.toString();
  return q ? `/catalog?${q}` : "/catalog";
}

/**
 * Фільтр за тканиною і сортування. Стан зберігається в URL (?fabric=…&sort=…),
 * тож посиланням на відфільтрований каталог можна поділитися.
 */
export function CatalogView() {
  const router = useRouter();
  const params = useSearchParams();
  const fabricParam = params.get("fabric");
  const sortParam = params.get("sort");
  const fabric = isFabric(fabricParam) ? fabricParam : null;
  const sort: Sort = isSort(sortParam) ? sortParam : "popular";

  const items = products
    .filter((p) => !fabric || p.collection === fabric)
    .toSorted((a, b) =>
      sort === "price-asc" ? minPrice(a) - minPrice(b) : sort === "price-desc" ? minPrice(b) - minPrice(a) : 0,
    );

  const chip = (active: boolean) =>
    `inline-flex min-h-11 items-center rounded-full border px-4 text-[15px] font-medium transition-colors ${focusRing} ${
      active ? "border-deep bg-deep text-paper" : "border-mist bg-paper text-body hover:border-edge"
    }`;

  return (
    <>
      <div className="flex flex-col gap-4 border-y border-mist py-4 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Фільтр за тканиною" className="flex flex-wrap gap-2">
          <Link
            href={buildHref(null, sort)}
            scroll={false}
            aria-current={!fabric ? "page" : undefined}
            className={chip(!fabric)}
          >
            Усі
          </Link>
          {collections.map((c) => (
            <Link
              key={c.slug}
              href={buildHref(c.slug, sort)}
              scroll={false}
              aria-current={fabric === c.slug ? "page" : undefined}
              className={chip(fabric === c.slug)}
            >
              {c.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <label htmlFor="catalog-sort" className="text-[15px] text-muted">
            Сортування
          </label>
          <select
            id="catalog-sort"
            value={sort}
            onChange={(e) => router.replace(buildHref(fabric, e.target.value as Sort), { scroll: false })}
            className={`min-h-11 rounded-lg border border-mist bg-paper px-3 text-[15px] text-ink ${focusRing}`}
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p role="status" className="mt-6 text-[15px] text-muted">
        {items.length} {plural(items.length)}
      </p>
      <ProductList items={items} />
    </>
  );
}

export function ProductList({ items = products }: { items?: typeof products }) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <ProductCard key={p.slug} product={p} />
      ))}
    </div>
  );
}

function plural(n: number) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return "комплект";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "комплекти";
  return "комплектів";
}
