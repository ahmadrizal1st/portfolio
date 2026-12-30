import { motion } from "motion/react";
import { useState } from "react";
import { ArrowRight } from "../components/icons";
import { Trajectory } from "../components/Trajectory";
import { SectionHeading } from "../components/SectionHeading";
import { Link } from "react-router-dom";
import { useLang } from "../lib/i18n";
import { useData } from "../lib/useData";

const filterLabels: Record<string, [string, string]> = {
  all: ["All", "Semua"],
  "full-time": ["Full time", "Penuh waktu"],
  "part-time": ["Part time", "Paruh waktu"],
  intern: ["Intern", "Magang"],
  organization: ["Organization", "Organisasi"],
  volunteer: ["Volunteer", "Relawan"],
  freelance: ["Freelance", "Freelance"],
};

export function ExperiencePage() {
  const { t } = useLang();
  const { experiences } = useData();
  const [filter, setFilter] = useState<
    | "all"
    | "full-time"
    | "part-time"
    | "intern"
    | "organization"
    | "volunteer"
    | "freelance"
  >("all");

  const filteredExperiences =
    filter === "all"
      ? experiences
      : experiences.filter((exp) => exp.type === filter);

  return (
    <section
      id="experience"
      className="scroll-mt-4 py-20 md:py-28 border-t border-border"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          sticker="rocket"
          title={t("The journey so far", "Perjalanan sejauh ini")}
          description={t("Companies I have worked with, courses I have taught, and organizations I have helped run.", "Perusahaan tempat saya bekerja, mata kuliah yang saya ajar, dan organisasi yang saya bantu jalankan.")}
        />

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {(
            [
              "all",
              "full-time",
              "part-time",
              "intern",
              "organization",
              "volunteer",
              "freelance",
            ] as const
          ).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`rounded-md border border-border px-3 py-1.5 text-sm transition-colors ${
                filter === type
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-card-foreground hover:bg-accent"
              }`}
            >
              {t(...filterLabels[type])}
            </button>
          ))}
        </motion.div>

        {filteredExperiences.length === 0 ? (
          <p className="border-y border-border py-10 text-center text-sm text-muted-foreground">
            {t("There are no experiences matching the selected filter.", "Tidak ada pengalaman yang cocok dengan filter ini.")}
          </p>
        ) : (
          <Trajectory>
            <ul className="border-t border-border">
              {filteredExperiences.map((exp) => (
                <motion.li
                  key={exp.id}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-border"
                >
                  <Link
                    to={`/experience/${exp.slug}`}
                    className="group flex items-center gap-4 py-6"
                  >
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-normal break-words group-hover:underline">
                        {exp.position}
                      </h3>
                      <p className="text-base text-muted-foreground">
                        {exp.company}
                      </p>
                      <p className="mt-1 font-mono text-xs text-muted-foreground sm:hidden">
                        {exp.duration}
                      </p>
                    </div>
                    <p className="hidden font-mono text-xs text-muted-foreground sm:block">
                      {exp.duration}
                    </p>
                    <ArrowRight
                      size={16}
                      className="flex-shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </Trajectory>
        )}
      </div>
    </section>
  );
}
