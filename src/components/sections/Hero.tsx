import { Button } from "@/components/ui/Button";
import { Scene } from "@/components/ui/Scene";

/** Hero · 01 — повноекранна нічна сцена + «скляна» картка внизу ліворуч */
export function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[640px] max-h-[900px]">
      <Scene id="hero" kind="night" label="Нічний пейзаж з місяцем" className="absolute inset-0" />
      <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 lg:inset-x-8 lg:bottom-8">
        <div className="max-w-[560px] rounded-3xl border border-white/25 bg-white/10 p-6 text-white backdrop-blur-xl sm:p-8">
          <p className="text-[13px] font-medium text-white/85">Постільна білизна AUREL</p>
          <h1 className="mt-4 font-display text-[40px] leading-[1.1] font-normal tracking-[-0.02em] text-balance sm:text-[54px]">
            Сон, про який пишуть повільно.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/90">
            Єгипетський сатин, праний льон і перкаль — тканини, що стають кращими з кожною ніччю.
          </p>
          <div className="mt-6">
            <Button href="#collections" tone="light">
              Переглянути колекції
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
