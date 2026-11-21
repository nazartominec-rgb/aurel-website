/** Тимчасова заміна фото. Після фотозйомки замінити на next/image. */
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div role="img" aria-label={label} className={`linen relative flex items-start overflow-hidden ${className}`}>
      <span className="m-3 text-[10px] uppercase tracking-[0.2em] text-muted">Фото · {label}</span>
    </div>
  );
}
