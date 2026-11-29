import { eyebrow as eyebrowClass } from "@/components/ui/styles";

export function SectionTitle({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="mb-10 max-w-[760px] sm:mb-14">
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 className="display mt-3 text-[34px] sm:text-[48px]">{title}</h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-muted">{lead}</p>}
    </div>
  );
}
