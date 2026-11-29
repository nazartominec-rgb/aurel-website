import { Container } from "@/components/ui/Container";
import { eyebrow } from "@/components/ui/styles";

/** Схема переплетення: сатин — довгі перекриття (4/1), перкаль — «нитка через нитку» (1/1) */
function WeaveDiagram({ kind }: { kind: "satin" | "percale" }) {
  const cells = Array.from({ length: 64 }, (_, i) => {
    const x = i % 8;
    const y = Math.floor(i / 8);
    const over = kind === "percale" ? (x + y) % 2 === 0 : (x * 3 + y) % 5 !== 0;
    return { x, y, over };
  });
  return (
    <svg viewBox="0 0 160 160" className="w-full" aria-hidden>
      {cells.map((c) => (
        <rect
          key={`${c.x}-${c.y}`}
          x={c.x * 20 + 2}
          y={c.y * 20 + 2}
          width="16"
          height="16"
          rx="3"
          fill={c.over ? "var(--ink)" : "none"}
          stroke="var(--ink)"
          strokeWidth="1"
          opacity={c.over ? 0.85 : 0.35}
        />
      ))}
    </svg>
  );
}

const facts = [
  { label: "Щільність", value: "600 TC" },
  { label: "Волокно", value: "100%" },
  { label: "Пошиття", value: "Україна" },
];

/** Fabric · 01 — текст ліворуч, схема переплетення в картці праворуч */
export function Fabric() {
  return (
    <section id="fabric" className="scroll-mt-24 bg-paper py-16 sm:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className={eyebrow}>Тканини</p>
          <h2 className="display mt-3 text-[34px] sm:text-[48px]">Різниця — у переплетенні нитки.</h2>
          <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-muted">
            Сатин переплітає нитки з довгими перекриттями — звідси м’який блиск і прохолода. Перкаль — щільне
            переплетення «нитка через нитку»: матова поверхня і свіжий хрускіт бавовни.
          </p>
          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-mist pt-6 text-sm">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-muted">{f.label}</dt>
                <dd className="mt-1 font-display text-2xl text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure
          aria-label="Схема переплетення сатину і перкалю"
          className="grid grid-cols-2 gap-4 rounded-2xl border border-mist bg-paper p-4 shadow-[0_1px_8px_rgb(0_0_0/0.05)] sm:p-6"
        >
          <div>
            <WeaveDiagram kind="satin" />
            <p className="mt-3 text-[13px] text-muted">Сатин · 4/1</p>
          </div>
          <div>
            <WeaveDiagram kind="percale" />
            <p className="mt-3 text-[13px] text-muted">Перкаль · 1/1</p>
          </div>
        </figure>
      </Container>
    </section>
  );
}
