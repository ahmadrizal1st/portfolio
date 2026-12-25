const steps = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n);

// flat sheet in perspective, pulled down around the mass in the middle
function project(u: number, v: number) {
  const x = u * 2 - 1;
  const well = 95 * Math.exp(-((x * 2.6) ** 2 + ((v - 0.4) * 2.4) ** 2));
  return `${(400 + x * (330 + v * 330)).toFixed(1)},${(30 + v * 170 + well).toFixed(1)}`;
}

const lines = [
  ...steps(12).map((v) => steps(60).map((u) => project(u, v))),
  ...steps(28).map((u) => steps(30).map((v) => project(u, v))),
].map((points) => points.join(" "));

export function SpacetimeGrid() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 800 220"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <g fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={0.8}>
        {lines.map((points, i) => (
          <polyline key={i} points={points} />
        ))}
      </g>
      <circle cx={400} cy={150} r={26} fill="#000000" stroke="#eba8ff" strokeWidth={2} />
    </svg>
  );
}
