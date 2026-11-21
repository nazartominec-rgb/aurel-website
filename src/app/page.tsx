import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Collections } from "@/components/sections/Collections";
import { Hero } from "@/components/sections/Hero";
import { ProductGrid } from "@/components/sections/ProductGrid";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Collections />
        <ProductGrid />
      </main>
      <Footer />
    </>
  );
}
