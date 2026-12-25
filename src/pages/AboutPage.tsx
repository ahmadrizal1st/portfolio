import { motion } from "motion/react";
import { CommitsGrid } from "@/components/ui/commits-grid";
import { SectionHeading } from "../components/SectionHeading";
import { useLang } from "../lib/i18n";

const skillGroups = [
  { title: "Languages", titleId: "Bahasa", items: "PHP, TypeScript, JavaScript, Python, Go, Kotlin" },
  { title: "Backend", items: "Laravel, Filament, FastAPI, Node.js, REST API" },
  { title: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS" },
  { title: "Data", items: "PostgreSQL, MySQL, MongoDB, Redis, Prisma, Eloquent" },
  {
    title: "AI",
    items:
      "Prompt Engineering, RAG, pgvector, ChromaDB, Agent Memory, MCP, Agent Skills, Agent Harness, Gemini, Groq, OCR, Whisper",
  },
  { title: "Mobile", items: "Kotlin, Jetpack Compose, Firebase, Room Database" },
  { title: "Tools", titleId: "Alat", items: "Git, Docker, Linux, Figma, Canva, CapCut" },
];

export function AboutPage() {
  const { t } = useLang();
  return (
    <section
      id="about"
      className="scroll-mt-4 py-20 md:py-28 border-t border-border"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          sticker="astronaut"
          title={t("About me", "Tentang saya")}
          description={t("An Informatics student who already builds software for real organizations.", "Mahasiswa Informatika yang sudah membangun perangkat lunak untuk organisasi nyata.")}
        />

        <div className="flex flex-col items-center gap-4 md:flex-row">
          <CommitsGrid text="Ahmad" />
          <CommitsGrid text="Rizal" />
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="max-w-prose space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="text-foreground">
              {t("I build the parts of an application people don't see: the databases, the integrations, and the logic that keeps everything running.", "Saya membangun bagian aplikasi yang tidak terlihat: database, integrasi, dan logika yang membuat semuanya berjalan.")}
            </p>
            <p>
              {t("I have contributed to a hospital information system and an HR system, and I now work on a library backoffice and an internship management platform.", "Saya pernah ikut mengembangkan sistem informasi rumah sakit dan HRIS, dan sekarang mengerjakan backoffice perpustakaan serta platform pengelolaan magang.")}
            </p>
            <p>
              {t("I also teach and do research. I have assisted 7 programming courses on campus, and I publish papers on web systems and AI databases.", "Saya juga mengajar dan meneliti. Saya menjadi asisten 7 mata kuliah pemrograman dan menulis publikasi tentang sistem web dan database AI.")}
            </p>
            <div className="border-t border-border pt-5">
              <h3 className="text-foreground">{t("Education", "Pendidikan")}</h3>
              <p>Universitas AKPRIND Indonesia</p>
              <p>{t("Bachelor of Informatics (Software Engineering), GPA 3.89", "S1 Informatika (Rekayasa Perangkat Lunak), IPK 3,89")}</p>
              <p className="font-mono text-sm">{t("September 2023 - Present, semester 7", "September 2023 - Sekarang, semester 7")}</p>
            </div>
          </div>

          <dl className="border-t border-border">
            {skillGroups.map(({ title, titleId, items }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="flex gap-6 border-b border-border py-4"
              >
                <dt className="w-24 flex-shrink-0">{t(title, titleId ?? title)}</dt>
                <dd className="text-muted-foreground">{items}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
