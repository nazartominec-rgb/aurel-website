import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Кошик — AUREL", robots: { index: false } };

export default function CartPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Container>
          <h1 className="display mb-10 text-[44px] sm:text-[60px]">Кошик.</h1>
          <CartView />
        </Container>
      </main>
      <Footer />
    </>
  );
}
