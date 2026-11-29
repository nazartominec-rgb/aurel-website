import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogView, ProductList } from "@/components/catalog/CatalogView";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { eyebrow } from "@/components/ui/styles";

export const metadata: Metadata = {
  title: "Каталог — AUREL",
  description: "Постільна білизна AUREL: сатин, льон і перкаль. Оберіть комплект за тканиною, розміром і кольором.",
};

export default function CatalogPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Container>
          <p className={eyebrow}>Каталог</p>
          <h1 className="display mt-3 text-[44px] sm:text-[60px]">Постільна білизна.</h1>
          <p className="mt-4 mb-10 max-w-[56ch] text-base leading-relaxed text-muted">
            Три тканини — сатин, льон і перкаль. Кожен комплект доступний у чотирьох розмірах: від 1.5-спального до
            сімейного.
          </p>
          {/* Фільтр читає параметри URL, тому рендериться в браузері; до того показуємо весь каталог */}
          <Suspense fallback={<ProductList />}>
            <CatalogView />
          </Suspense>
        </Container>
      </main>
      <Footer />
    </>
  );
}
