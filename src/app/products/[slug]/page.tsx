import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ProductOptions } from "@/components/product/ProductOptions";
import { ProductCard } from "@/components/sections/ProductCard";
import { Container } from "@/components/ui/Container";
import { Scene, sceneForProduct, type SceneKind } from "@/components/ui/Scene";
import { focusRing } from "@/components/ui/styles";
import { getCollection, getProduct, products, sizes } from "@/content/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — ${product.fabric} | AUREL`,
    description: product.description,
  };
}

/** Сцени галереї — тимчасово замість фото: головна сцена товару + дві інші */
const allScenes: SceneKind[] = ["night", "linen", "dawn", "meadow"];
const galleryLabels = ["Комплект у спальні", "Фактура тканини", "Деталь: наволочка"];

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  // Шапка і футер не залежать від адреси — їх показуємо одразу; дані товару підвантажуються в <Suspense>
  return (
    <>
      <Header />
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
      <Footer />
    </>
  );
}

async function ProductDetails({ params }: { params: PageProps<"/products/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collection = getCollection(product.collection);
  const main = sceneForProduct(product.slug, product.collection);
  const scenes = [main, ...allScenes.filter((k) => k !== main)].slice(0, 3);
  const related = products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => Number(b.collection === product.collection) - Number(a.collection === product.collection))
    .slice(0, 3);

  return (
    <main className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <Container>
        <nav aria-label="Навігаційний ланцюжок" className="mb-4 text-[13px] text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className={`inline-flex min-h-11 items-center hover:text-ink ${focusRing}`}>
                Головна
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/catalog" className={`inline-flex min-h-11 items-center hover:text-ink ${focusRing}`}>
                Каталог
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link
                href={`/catalog?fabric=${product.collection}`}
                className={`inline-flex min-h-11 items-center hover:text-ink ${focusRing}`}
              >
                {collection?.name}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
          {/* Галерея */}
          <div className="grid grid-cols-2 gap-3">
            {scenes.map((kind, i) => (
              <Scene
                key={kind}
                id={`gal-${product.slug}-${i}`}
                kind={kind}
                label={`${product.name}: ${galleryLabels[i].toLowerCase()}`}
                className={`rounded-xl ${i === 0 ? "col-span-2 aspect-[4/3]" : "aspect-square"}`}
              />
            ))}
          </div>

          {/* Інформація */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[13px] font-medium text-muted">{product.fabric}</p>
            <h1 className="display mt-2 text-[44px] sm:text-[54px]">{product.name}</h1>
            <p className="mt-4 text-base leading-relaxed text-muted">{product.description}</p>

            <div className="mt-8">
              <ProductOptions product={product} />
            </div>

            <div className="mt-6 border-t border-mist">
              <Details title="Склад і особливості">
                <p>{product.composition}</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {product.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Details>
              <Details title="Догляд">
                <ul className="list-disc space-y-1 pl-5">
                  {collection?.care.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </Details>
              <Details title="Доставка та повернення">
                <p>
                  Доставка Новою Поштою по всій Україні за 1–3 дні. Повернення протягом 14 днів, якщо комплект не був у
                  використанні.
                </p>
              </Details>
            </div>
          </div>
        </div>

        {/* Таблиця розмірів */}
        <section aria-labelledby="sizes-title" className="mt-20 sm:mt-28">
          <h2 id="sizes-title" className="display text-[34px] sm:text-[44px]">
            Таблиця розмірів
          </h2>
          <p className="mt-3 text-[15px] text-muted">Розміри вказано в сантиметрах.</p>
          <div className="mt-6 overflow-x-auto rounded-xl border border-mist bg-paper">
            <table className="w-full min-w-[560px] text-left text-[15px] tabular-nums">
              <thead className="border-b border-mist text-muted">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Розмір
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Підковдра
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Простирадло
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Наволочки
                  </th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((s) => (
                  <tr key={s.slug} className="border-b border-mist last:border-0">
                    <th scope="row" className="px-4 py-3 font-medium text-ink">
                      {s.name}
                    </th>
                    <td className="px-4 py-3 text-body">{s.duvet}</td>
                    <td className="px-4 py-3 text-body">{s.sheet}</td>
                    <td className="px-4 py-3 text-body">{s.pillows}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Схожі товари */}
        <section aria-labelledby="related-title" className="mt-20 sm:mt-28">
          <h2 id="related-title" className="display text-[34px] sm:text-[44px]">
            Вам також сподобається
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}

function ProductSkeleton() {
  return (
    <main aria-busy="true" className="pt-28 pb-16 sm:pt-32 sm:pb-24">
      <Container>
        <div className="mb-4 h-11" />
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
          <div className="aspect-[4/3] animate-pulse rounded-xl bg-linen" />
          <div className="space-y-4">
            <div className="h-4 w-40 rounded bg-linen" />
            <div className="h-14 w-3/4 rounded bg-linen" />
            <div className="h-20 rounded bg-linen" />
          </div>
        </div>
      </Container>
    </main>
  );
}

function Details({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-b border-mist">
      <summary
        className={`flex min-h-12 cursor-pointer list-none items-center justify-between text-[15px] font-medium text-ink [&::-webkit-details-marker]:hidden ${focusRing}`}
      >
        {title}
        <span aria-hidden className="text-xl leading-none text-muted transition-transform group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-5 text-[15px] leading-relaxed text-body">{children}</div>
    </details>
  );
}
