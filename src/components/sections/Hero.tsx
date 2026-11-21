import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Placeholder } from "@/components/ui/Placeholder";
import { eyebrow } from "@/components/ui/styles";

/** Hero · 03 — повноекранне фото з підписом унизу */
export function Hero() {
  return (
    <section className="relative">
      <Placeholder label="спальня з білизною AUREL" className="h-[80vh] min-h-[520px] w-full" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg via-bg/85 to-transparent pt-32 pb-12">
        <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={eyebrow}>Мистецтво сну</p>
            <h1 className="mt-4 font-display text-5xl text-balance sm:text-7xl">Тиха розкіш.</h1>
            <p className="mt-4 max-w-md leading-relaxed text-muted">
              Постільна білизна з натуральних тканин. Створена, щоб служити роками.
            </p>
          </div>
          <div>
            <Button href="#collections">Переглянути колекцію</Button>
          </div>
        </Container>
      </div>
    </section>
  );
}
