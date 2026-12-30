const BLACK = "#0a0a0a";
const DOTS = "url(#paper-dots)";
const ink = { stroke: BLACK, strokeWidth: 3.5, strokeLinejoin: "round" } as const;

/** Two bones and a boot or glove, hanging down from 0,0. */
function Limb({ kind, far = false }: { kind: "leg" | "arm"; far?: boolean }) {
  const bone = (length: number) => (
    <>
      <path d={`M0 0 V${length}`} stroke={BLACK} strokeWidth="15" strokeLinecap="round" />
      <path d={`M0 0 V${length}`} stroke={far ? DOTS : "#fff"} strokeWidth="8.5" strokeLinecap="round" />
    </>
  );
  const upper = kind === "leg" ? 15 : 11;
  return (
    <g className={`run-${kind} ${far ? "run-far" : ""}`}>
      <g transform={`translate(0 ${upper})`}>
        <g className={`run-${kind}-lower ${far ? "run-far" : ""}`}>
          {bone(kind === "leg" ? 13 : 10)}
          {kind === "leg" ? (
            <path d="M-7 14 H5 Q14 15 14 23 H-7Z" fill={BLACK} {...ink} />
          ) : (
            <circle cy="14" r="6.5" fill={BLACK} />
          )}
        </g>
      </g>
      {bone(upper)}
    </g>
  );
}

/** Loading indicator; needs PaperDefs. The motion lives in index.css. */
export function RunningAstronaut({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 140 140" fill="none" className={`runner ${className ?? ""}`}>
      <g filter="url(#paper-cut)">
        <g className="run-body">
          <g transform="translate(76 66)"><Limb kind="arm" far /></g>
          <g transform="translate(69 90)"><Limb kind="leg" far /></g>
          <rect x="42" y="56" width="20" height="32" rx="7" fill={DOTS} {...ink} />
          <rect x="54" y="54" width="29" height="40" rx="13" fill="#fff" {...ink} />
          <g transform="translate(67 90)"><Limb kind="leg" /></g>
          <circle cx="75" cy="37" r="24" fill="#fff" {...ink} />
          <path d="M78 23 H90 Q99 27 99 38 Q99 48 90 51 H78 Q69 48 69 37 Q69 26 78 23Z" fill={BLACK} />
          <path d="M77 34 Q78 29 83 29" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          <rect x="52" y="30" width="8" height="15" rx="4" fill={BLACK} />
          <g transform="translate(68 66)"><Limb kind="arm" /></g>
        </g>
      </g>
      <path className="run-ground" d="M4 134 H136" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="22 14 6 14" />
    </svg>
  );
}
