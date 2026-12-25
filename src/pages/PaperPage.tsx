import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "../components/icons";
import { PaperSticker } from "../components/PaperSticker";
import { SectionHeading } from "../components/SectionHeading";
import { papers } from "../lib/data";
import { PaperAuthors } from "../components/PaperAuthors";

export function PaperPage() {
  return (
    <section
      id="paper"
      className="scroll-mt-4 py-20 md:py-28 border-t border-border"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          sticker="telescope"
          title="Research"
          description="Papers published in journals and presented at conferences."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {papers.map((paper, index) => (
            <motion.div
              key={paper.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/paper/${paper.id}`}
                className="group flex h-full flex-col border border-border p-5 bg-card hover:border-ring transition-all rounded-lg"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <PaperSticker
                    name="papers"
                    className="-ml-1 size-14 flex-shrink-0"
                  />
                  <h3 className="mr-auto text-base font-normal group-hover:underline">
                    {paper.title}
                  </h3>
                  <ArrowRight
                    size={20}
                    className="flex-shrink-0 mt-1 group-hover:translate-x-1 transition-transform"
                  />
                </div>
                <p className="text-muted-foreground mb-4">
                  <PaperAuthors authors={paper.authors} />
                </p>
                <p className="mt-auto text-sm text-muted-foreground">
                  {paper.venue}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                  <Calendar size={16} />
                  {paper.date}
                  {paper.pdf && (
                    <span className="ml-auto text-foreground">Read preview</span>
                  )}
                </p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
