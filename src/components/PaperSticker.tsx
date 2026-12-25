import type { ReactNode } from "react";

const ink = { stroke: "#0a0a0a", strokeWidth: 3.5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const BLACK = "#0a0a0a";
const DOTS = "url(#paper-dots)";

const drawings = {
  rocket: (
    <>
      <path d="M41 72 Q43 86 50 95 Q57 86 59 72Z" fill={DOTS} {...ink} />
      <path d="M36 48 Q22 58 20 76 L38 71Z M64 48 Q78 58 80 76 L62 71Z" fill={BLACK} {...ink} />
      <path d="M50 7 C67 23 69 47 63 73 H37 C31 47 33 23 50 7Z" fill="#fff" {...ink} />
      <path d="M50 7 C57 14 62 22 64 31 H36 C38 22 43 14 50 7Z" fill={BLACK} {...ink} />
      <circle cx="50" cy="46" r="8" fill={BLACK} />
      <path d="M46 44 Q47 41 50 41" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M42 64 H58" {...ink} />
    </>
  ),
  planet: (
    <g transform="rotate(-18 50 50)">
      <ellipse cx="50" cy="50" rx="43" ry="13" fill="none" stroke={BLACK} strokeWidth="8" />
      <circle cx="50" cy="50" r="26" fill="#fff" {...ink} />
      <path d="M59 26 A26 26 0 0 1 59 74 Q71 50 59 26Z" fill={DOTS} />
      <circle cx="41" cy="37" r="5" fill={BLACK} />
      <circle cx="52" cy="32" r="2.5" fill={BLACK} />
      <circle cx="44" cy="67" r="3" fill={BLACK} />
      <path d="M7 50 A43 13 0 0 0 93 50" fill="none" stroke="#fff" strokeWidth="14" />
      <path d="M7 50 A43 13 0 0 0 93 50" fill="none" stroke={BLACK} strokeWidth="8" />
    </g>
  ),
  astronaut: (
    <>
      <path d="M24 92 Q26 74 50 74 Q74 74 76 92Z" fill={DOTS} {...ink} />
      <rect x="9" y="34" width="14" height="24" rx="6" fill={BLACK} />
      <rect x="77" y="34" width="14" height="24" rx="6" fill={BLACK} />
      <circle cx="50" cy="45" r="35" fill="#fff" {...ink} />
      <rect x="25" y="27" width="50" height="37" rx="17" fill={BLACK} />
      <path d="M33 43 Q35 34 44 34" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
      <circle cx="64" cy="54" r="2.5" fill="#fff" />
    </>
  ),
  telescope: (
    <>
      <path d="M50 56 L30 93 M50 56 L52 94 M50 56 L73 91" fill="none" {...ink} strokeWidth={5} />
      <g transform="rotate(-24 50 46)">
        <rect x="8" y="41" width="12" height="13" rx="2" fill={BLACK} />
        <rect x="18" y="37" width="28" height="21" rx="2" fill={DOTS} {...ink} />
        <rect x="44" y="33" width="32" height="29" rx="2" fill="#fff" {...ink} />
        <rect x="74" y="28" width="13" height="39" rx="3" fill={BLACK} />
      </g>
      <circle cx="50" cy="55" r="6" fill="#fff" {...ink} />
    </>
  ),
  medal: (
    <>
      <path d="M34 54 L26 92 L41 83 L49 94 L50 60Z M66 54 L74 92 L59 83 L51 94 L50 60Z" fill={DOTS} {...ink} />
      <circle cx="50" cy="38" r="31" fill={BLACK} />
      <circle cx="50" cy="38" r="24" fill="#fff" />
      <path d="M50 20 L55.3 31 L67 32.5 L58.4 40.7 L60.6 52.5 L50 46.8 L39.4 52.5 L41.6 40.7 L33 32.5 L44.7 31Z" fill={BLACK} {...ink} strokeWidth={2} />
    </>
  ),
  satellite: (
    <g transform="rotate(-24 50 50)">
      <path d="M28 46 H72" {...ink} strokeWidth={5} />
      <rect x="2" y="32" width="28" height="28" rx="2" fill={BLACK} />
      <rect x="70" y="32" width="28" height="28" rx="2" fill={BLACK} />
      <path d="M16 33 V59 M3 46 H29 M84 33 V59 M71 46 H97" stroke="#fff" strokeWidth="2" />
      <rect x="37" y="26" width="26" height="40" rx="4" fill="#fff" {...ink} />
      <rect x="42" y="33" width="16" height="13" fill={DOTS} {...ink} strokeWidth={2.5} />
      <path d="M36 70 Q50 86 64 70Z" fill={BLACK} {...ink} />
      <path d="M50 78 V89" {...ink} />
      <circle cx="50" cy="90" r="3.5" fill={BLACK} />
    </g>
  ),
  papers: (
    <>
      <g className="origin-bottom transition-transform duration-300 [transform-box:fill-box] group-hover:translate-x-1 group-hover:rotate-6">
        <path d="M37 9 L88 16 L79 82 L28 75Z" fill={DOTS} {...ink} />
      </g>
      <path d="M14 22 H50 L66 38 V93 H14Z" fill="#fff" {...ink} />
      <path d="M50 22 V38 H66Z" fill={BLACK} {...ink} />
      <path d="M24 38 H40" {...ink} strokeWidth={6} />
      <path d="M24 52 H56 M24 64 H56 M24 76 H46" {...ink} />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type StickerName = keyof typeof drawings;

/** Shared halftone fill and die-cut edge; mounted once in App. */
export function PaperDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <pattern id="paper-dots" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <rect width="5" height="5" fill="#fff" />
        <circle cx="2.5" cy="2.5" r="1.4" fill={BLACK} />
      </pattern>
      <filter id="paper-cut" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="3" result="drawn" />
        {/* blur + hard threshold grows the shape into a rounded white border */}
        <feGaussianBlur in="drawn" stdDeviation="3" />
        <feComponentTransfer result="grown">
          <feFuncA type="linear" slope="30" intercept="-1.5" />
        </feComponentTransfer>
        <feFlood floodColor="#fff" />
        <feComposite in2="grown" operator="in" result="border" />
        <feMerge>
          <feMergeNode in="border" />
          <feMergeNode in="drawn" />
        </feMerge>
      </filter>
    </svg>
  );
}

export function PaperSticker({ name, className }: { name: StickerName; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="-8 -8 116 116"
      className={className}
      style={{ filter: "drop-shadow(0 2px 3px rgb(0 0 0 / 0.35))" }}
    >
      <g filter="url(#paper-cut)">{drawings[name]}</g>
    </svg>
  );
}
