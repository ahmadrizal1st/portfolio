const orbits = [
  { rx: 430, ry: 120, planet: 20, seconds: 14 },
  { rx: 560, ry: 175, planet: 34, seconds: 24 },
  { rx: 700, ry: 235, planet: 15, seconds: 38 },
];

/**
 * Render once behind the subject and once with `front` above it: the front copy
 * only shows the near half, so planets pass behind and then in front.
 */
export function Orbits({ front = false }: { front?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="-800 -450 1600 900"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <clipPath id="orbit-near-half">
        <rect x={-800} y={0} width={1600} height={450} />
      </clipPath>
      <g transform="rotate(-16)">
        <g clipPath={front ? "url(#orbit-near-half)" : undefined}>
          {orbits.map(({ rx, ry, planet, seconds }) => {
            const path = `M ${-rx} 0 A ${rx} ${ry} 0 1 1 ${rx} 0 A ${rx} ${ry} 0 1 1 ${-rx} 0`;
            return (
              <g key={rx}>
                <path
                  d={path}
                  pathLength={1}
                  className="intro-orbit"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity={0.55}
                  strokeWidth={2}
                />
                <g
                  className="orbiting"
                  style={{
                    offsetPath: `path("${path}")`,
                    offsetRotate: "0deg",
                    animationDuration: `${seconds}s`,
                    animationDelay: `${-seconds * 0.7}s`,
                  }}
                >
                  <circle r={planet + 7} fill="#ffffff" />
                  <circle
                    r={planet}
                    fill="url(#paper-dots)"
                    stroke="#0a0a0a"
                    strokeWidth={4}
                  />
                </g>
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}
