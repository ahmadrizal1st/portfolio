import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

// golden-ratio sequences: evenly scattered and identical on every render
const stars = Array.from({ length: 260 }, (_, i) => ({
  x: ((i * 0.7548776662) % 1) * 100,
  y: ((i * 0.5698402909) % 1) * 100,
  r: 0.4 + ((i * 0.618034) % 1) ** 4 * 1.2,
  twinkles: i % 4 === 0,
}));

export function Starfield() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <motion.svg
      style={reducedMotion ? undefined : { y }}
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[200vh] w-full fill-foreground"
    >
      {stars.map(({ x, y, r, twinkles }, i) => (
        <circle
          key={i}
          cx={`${x}%`}
          cy={`${y}%`}
          r={r}
          opacity={0.45}
          className={twinkles ? "twinkle" : undefined}
          style={twinkles ? { animationDelay: `${-(i % 7)}s` } : undefined}
        />
      ))}
    </motion.svg>
  );
}
