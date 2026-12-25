import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { PaperSticker } from "./PaperSticker";

/** Flight path beside its children; the rocket travels down it with the scroll. */
export function Trajectory({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.6"],
  });
  const spring = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const progress = reducedMotion ? scrollYProgress : spring;
  const top = useTransform(progress, (p) => `${p * 100}%`);

  return (
    <div ref={ref} className="relative pl-10 sm:pl-16">
      <div
        aria-hidden
        className="absolute inset-y-0 left-3 w-px bg-border sm:left-5"
      >
        <motion.div
          style={{ scaleY: progress }}
          className="h-full w-0.5 origin-top bg-gradient-to-b from-[#7300ff] via-[#eba8ff] to-[#00bfff]"
        />
        <motion.div
          style={{ top, rotate: 180, x: "-50%", y: "-50%" }}
          className="absolute left-0"
        >
          <PaperSticker name="rocket" className="size-11 sm:size-14" />
        </motion.div>
      </div>
      {children}
    </div>
  );
}
