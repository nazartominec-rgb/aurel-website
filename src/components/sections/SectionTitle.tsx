import { eyebrow as eyebrowClass } from "@/components/ui/styles";

export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 flex flex-col gap-3 sm:mb-14">
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 className="font-display text-3xl text-balance sm:text-5xl">{title}</h2>
    </div>
  );
}
