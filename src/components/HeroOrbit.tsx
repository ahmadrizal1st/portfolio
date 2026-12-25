import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { GrainFrame } from "./GrainFrame";
import { Orbits } from "./Orbits";
import { useLang } from "../lib/i18n";

export function HeroOrbit() {
  const { t } = useLang();
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  // scrolling flies the viewer through the orbits
  const zoom = useTransform(scrollY, [0, 700], [1, reducedMotion ? 1 : 2.4]);
  const avatar = useTransform(scrollY, [0, 700], [1, reducedMotion ? 1 : 1.25]);

  return (
    <GrainFrame
      shape="corners"
      className="flex h-[44svh] min-h-72 items-center justify-center"
    >
      <motion.div style={{ scale: zoom }} className="absolute inset-y-0 -inset-x-2/5 sm:inset-x-0">
        <Orbits />
      </motion.div>
      <motion.img
        src="/images/avatar/avatar.gif"
        alt={t("Illustrated portrait of Ahmad Rizal", "Ilustrasi potret Ahmad Rizal")}
        style={{ scale: avatar }}
        className="intro-avatar relative aspect-square h-3/5"
      />
      <motion.div
        style={{ scale: zoom }}
        className="pointer-events-none absolute inset-y-0 -inset-x-2/5 sm:inset-x-0"
      >
        <Orbits front />
      </motion.div>
    </GrainFrame>
  );
}
