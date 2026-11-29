/**
 * Атмосферна «мальована» сцена — тимчасова заміна фото, поки немає фотозйомки.
 * SVG-градієнти + шум feTurbulence дають фактуру мазка без зображень.
 */
export type SceneKind = "night" | "dawn" | "linen" | "meadow";

const palettes: Record<SceneKind, { sky: [string, string, string]; hills: string[]; glow: string }> = {
  night: { sky: ["#0f2238", "#1d3f5e", "#4b6f8c"], hills: ["#1a2f45", "#12243a", "#0b1828"], glow: "#f3ead2" },
  dawn: { sky: ["#f4d9c6", "#e9c3c0", "#b9b4cf"], hills: ["#b7b2a1", "#8f927c", "#66705c"], glow: "#fff4dc" },
  linen: { sky: ["#f3efe7", "#e8e1d4", "#d9d0c0"], hills: ["#e2d9ca", "#d3c8b6", "#c4b8a4"], glow: "#ffffff" },
  meadow: { sky: ["#23354a", "#3e5a5f", "#71806a"], hills: ["#3b4d3a", "#2c3c2d", "#1d2a20"], glow: "#e9d9a8" },
};

export function Scene({
  kind,
  label,
  className = "",
  id,
}: {
  kind: SceneKind;
  label: string;
  className?: string;
  /** Унікальний на сторінці; лише латиниця, цифри й дефіс — використовується в url(#…) */
  id: string;
}) {
  const p = palettes[kind];
  const isFabric = kind === "linen";
  return (
    <div role="img" aria-label={label} className={`overflow-hidden ${/\babsolute\b/.test(className) ? "" : "relative"} ${className}`}>
      <svg className="absolute inset-0 size-full" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={p.sky[0]} />
            <stop offset="0.55" stopColor={p.sky[1]} />
            <stop offset="1" stopColor={p.sky[2]} />
          </linearGradient>
          <radialGradient id={`${id}-glow`} cx="0.72" cy="0.28" r="0.35">
            <stop offset="0" stopColor={p.glow} stopOpacity="0.9" />
            <stop offset="1" stopColor={p.glow} stopOpacity="0" />
          </radialGradient>
          <filter id={`${id}-brush`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9 0.06" numOctaves="3" seed="7" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.16 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <rect width="1200" height="800" fill={`url(#${id}-sky)`} />
        <rect width="1200" height="800" fill={`url(#${id}-glow)`} />
        {kind === "night" && (
          <>
            <circle cx="864" cy="210" r="46" fill="#f3ead2" opacity="0.95" />
            {[
              [120, 90], [260, 160], [410, 70], [560, 140], [700, 60], [1010, 120], [1110, 210], [330, 240], [960, 300],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#f3ead2" opacity="0.8" />
            ))}
          </>
        )}
        {isFabric ? (
          <>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path
                key={i}
                d={`M-50 ${260 + i * 95} C 250 ${180 + i * 95}, 520 ${360 + i * 95}, 820 ${250 + i * 95} S 1150 ${200 + i * 95}, 1260 ${300 + i * 95} L1260 820 L-50 820 Z`}
                fill={p.hills[i % 3]}
                opacity={0.55}
              />
            ))}
          </>
        ) : (
          <>
            <path d="M0 520 C 200 430, 380 470, 560 500 S 930 420, 1200 470 L1200 800 L0 800 Z" fill={p.hills[0]} />
            <path d="M0 600 C 240 540, 420 590, 640 580 S 1000 540, 1200 590 L1200 800 L0 800 Z" fill={p.hills[1]} />
            <path d="M0 690 C 300 650, 520 700, 760 680 S 1050 660, 1200 690 L1200 800 L0 800 Z" fill={p.hills[2]} />
          </>
        )}
        {kind === "meadow" &&
          Array.from({ length: 40 }, (_, i) => (
            <circle key={i} cx={(i * 97) % 1200} cy={700 + ((i * 37) % 90)} r={3 + (i % 3)} fill={i % 4 ? "#e0b84f" : "#9a86c2"} opacity="0.85" />
          ))}
        <rect width="1200" height="800" filter={`url(#${id}-brush)`} fill="#000" />
      </svg>
    </div>
  );
}

/** Яку сцену показувати для кожної тканини, поки немає фото */
export const sceneForFabric: Record<string, SceneKind> = { satin: "night", linen: "linen", percale: "dawn" };

/** Окрема сцена для кожного товару, щоб комплекти однієї тканини відрізнялися */
const sceneForProductSlug: Record<string, SceneKind> = {
  "satin-ivory": "night",
  "satin-noir": "meadow",
  "linen-stone": "linen",
  "linen-sage": "dawn",
  "percale-blanc": "linen",
  "percale-mist": "dawn",
};

export function sceneForProduct(slug: string, fabric: string): SceneKind {
  return sceneForProductSlug[slug] ?? sceneForFabric[fabric] ?? "linen";
}
