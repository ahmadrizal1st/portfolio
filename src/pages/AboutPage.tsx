import { motion } from "motion/react";
import { CommitsGrid } from "@/components/ui/commits-grid";
import { SectionHeading } from "../components/SectionHeading";

const skillGroups = [
  { title: "Backend", items: "Laravel, Filament, FastAPI, Node.js, REST API" },
  { title: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS" },
  { title: "Data", items: "PostgreSQL, MySQL, MongoDB, pgvector" },
  { title: "AI", items: "Gemini, Groq, OCR, Whisper" },
  { title: "Mobile", items: "Kotlin, Jetpack Compose, Firebase, Room Database" },
  { title: "Tools", items: "Git, Docker, Linux, Figma" },
];

export function AboutPage() {
  return (
    <section
      id="about"
      className="scroll-mt-4 py-20 md:py-28 border-t border-border"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          sticker="astronaut"
          title="About me"
          description="An Informatics student who already builds software for real organizations."
        />

        <div className="flex flex-col items-center gap-4 md:flex-row">
          <CommitsGrid text="Ahmad" />
          <CommitsGrid text="Rizal" />
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="max-w-prose space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="text-foreground">
              I build the parts of an application people don't see: the
              databases, the integrations, and the logic that keeps everything
              running.
            </p>
            <p>
              I have contributed to a hospital information system and an HR
              system, and I now work on a library backoffice and an internship
              management platform.
            </p>
            <p>
              I also teach and do research. I have assisted 7 programming courses on
              campus, and I publish papers on web systems and AI databases.
            </p>
          </div>

          <dl className="border-t border-border">
            {skillGroups.map(({ title, items }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="flex gap-6 border-b border-border py-4"
              >
                <dt className="w-24 flex-shrink-0">{title}</dt>
                <dd className="text-muted-foreground">{items}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
