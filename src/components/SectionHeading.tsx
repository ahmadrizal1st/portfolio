import { motion } from "motion/react";
import type { ReactNode } from "react";
import { PaperSticker, type StickerName } from "./PaperSticker";

interface SectionHeadingProps {
  title: string;
  description: string;
  sticker?: StickerName;
  /** takes the place of the sticker */
  figure?: ReactNode;
}

export function SectionHeading({
  title,
  description,
  sticker,
  figure,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="mb-10 flex items-start justify-between gap-4 md:mb-14"
    >
      <div>
        <h2 className="font-display text-3xl font-normal leading-tight tracking-tight text-balance sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {description}
        </p>
      </div>
      {figure}
      {/* lands like a sticker being pressed onto the page */}
      {sticker && <motion.div
        initial={{ opacity: 0, scale: 1.8, rotate: -30 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 8 }}
        whileHover={{ rotate: -8, scale: 1.08 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className="flex-shrink-0"
      >
        <PaperSticker name={sticker} className="size-20 sm:size-32" />
      </motion.div>}
    </motion.div>
  );
}
