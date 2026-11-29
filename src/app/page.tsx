import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Collections } from "@/components/sections/Collections";
import { Fabric } from "@/components/sections/Fabric";
import { Hero } from "@/components/sections/Hero";
import { ProductGrid } from "@/components/sections/ProductGrid";

export default function Home() {
  return (
    <>
      <div className="relative">
        <Header onDark />
        <Hero />
      </div>
      <main>
        <Collections />
        <Fabric />
        <ProductGrid />
      </main>
      <Footer />
    </>
  );
}
