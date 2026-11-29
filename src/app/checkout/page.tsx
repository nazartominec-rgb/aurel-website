import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/CheckoutForm";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = { title: "Оформлення замовлення — AUREL", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main className="pt-28 pb-16 sm:pt-36 sm:pb-24">
        <Container>
          <h1 className="display mb-10 text-[44px] sm:text-[60px]">Оформлення замовлення.</h1>
          <CheckoutForm />
        </Container>
      </main>
      <Footer />
    </>
  );
}
