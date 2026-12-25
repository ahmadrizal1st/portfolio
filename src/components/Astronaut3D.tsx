import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PaperSticker, type StickerName } from "./PaperSticker";

// not in the DOM typings: Chromium only
const device = navigator as Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};
const isLowEnd =
  (device.deviceMemory ?? 8) < 4 || device.connection?.saveData === true;

interface Astronaut3DProps {
  className?: string;
  /** flat stand-in while 3D is loading or unavailable */
  sticker?: StickerName;
  /** tumbles through space instead of waving */
  lost?: boolean;
}

/** Three.js loads only when this gets close; until then (or if it can't run) it is a flat sticker. */
export function Astronaut3D({
  className,
  sticker = "satellite",
  lost = false,
}: Astronaut3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "800px" });
  const reducedMotion = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!near || reducedMotion || isLowEnd) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;

    import("../lib/astronautScene")
      .then(({ mountAstronaut }) => {
        if (cancelled || !ref.current) return;
        dispose = mountAstronaut(ref.current, lost, () =>
          setReady(false),
        );
        setReady(true);
      })
      .catch((error) => console.warn("3D astronaut unavailable", error));

    return () => {
      cancelled = true;
      dispose?.();
      setReady(false);
    };
  }, [near, reducedMotion, lost]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`relative flex items-center justify-center ${className ?? ""}`}
    >
      {!ready && (
        <PaperSticker name={sticker} className="size-20 rotate-[8deg] sm:size-32" />
      )}
    </div>
  );
}
