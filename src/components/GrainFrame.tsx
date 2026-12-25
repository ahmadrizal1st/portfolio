import { GrainGradient } from "@paper-design/shaders-react";
import { useReducedMotion } from "motion/react";
import { useTheme } from "next-themes";
import type { ReactNode } from "react";
import { cn } from "../lib/utils";

interface GrainFrameProps {
  shape: "corners" | "wave";
  className?: string;
  children?: ReactNode;
}

export function GrainFrame({ shape, className, children }: GrainFrameProps) {
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      <GrainGradient
        aria-hidden
        className="intro-ignite"
        style={{ position: "absolute", inset: 0, zIndex: -1 }}
        colors={["#7300ff", "#eba8ff", "#00bfff", "#2a00ff"]}
        colorBack={resolvedTheme === "light" ? "#ffffff" : "#000000"}
        shape={shape}
        softness={0.5}
        intensity={0.5}
        noise={0.25}
        speed={reducedMotion ? 0 : 1}
        minPixelRatio={1}
      />
      {children}
    </div>
  );
}
