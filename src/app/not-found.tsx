import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { eyebrow } from "@/components/ui/styles";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-36 pb-24 sm:pt-44">
        <Container className="max-w-[720px]">
          <p className={eyebrow}>Помилка 404</p>
          <h1 className="display mt-3 text-[44px] sm:text-[60px]">Цієї сторінки немає.</h1>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Можливо, посилання застаріло або товар більше не продається. Подивіться наш каталог — там усе актуальне.
          </p>
          <div className="mt-8">
            <Button href="/catalog">Перейти до каталогу</Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
