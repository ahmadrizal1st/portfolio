import { motion } from "motion/react";
import { Github, Linkedin, FileText } from "../components/icons";
import { Link, useNavigate } from "react-router-dom";
import { papers, personalInfo, projects, skills } from "../lib/data";
import { Button } from "../components/Button";
import { HeroOrbit } from "../components/HeroOrbit";
import { LocalTime } from "../components/LocalTime";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import { AboutPage } from "./AboutPage";
import { CertificationPage } from "./CertificationPage";
import { ContactPage } from "./ContactPage";
import { ExperiencePage } from "./ExperiencePage";
import { PaperPage } from "./PaperPage";
import { ProjectPage } from "./ProjectPage";
import { useLang } from "../lib/i18n";

export function HomePage() {
  const { t } = useLang();
  const facts = [
    { value: 3, label: t("tech companies worked with", "perusahaan teknologi") },
    { value: projects.filter((p) => !p.inDevelopment).length, label: t("applications built", "aplikasi dibuat") },
    { value: papers.length, label: t("research papers", "publikasi ilmiah") },
    { value: 7, label: t("programming courses taught", "mata kuliah pemrograman diajar") },
  ];
  const navigate = useNavigate();

  return (
    <div className="min-h-screen overflow-x-clip">
      <section>
        <div className="intro-rise container mx-auto px-4 pt-6">
          <div className="flex items-center justify-between">
            <p>
              {personalInfo.name}
              <span className="hidden text-muted-foreground sm:inline">
                , {personalInfo.title}
              </span>
            </p>
            <div className="flex items-center gap-4">
              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70 transition-opacity"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
              )}
              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70 transition-opacity"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
              )}
              <Link
                to="/resume"
                className="flex items-center gap-2 hover:underline"
              >
                <FileText size={20} />
                Resume
              </Link>
            </div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 max-w-5xl font-display text-[clamp(1.75rem,4.6vw,3.75rem)] font-normal leading-[1.12] tracking-tight text-balance"
          >
            {t("I help build software for hospitals, libraries, and schools.", "Saya ikut membangun perangkat lunak untuk rumah sakit, perpustakaan, dan sekolah.")}
          </motion.h1>

          <div className="mt-6 mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
              {t("I'm Ahmad Rizal, a software engineer in Yogyakarta. I turn daily paperwork into web applications that are fast and easy to use.", "Saya Ahmad Rizal, software engineer di Yogyakarta. Saya mengubah urusan administrasi harian menjadi aplikasi web yang cepat dan mudah dipakai.")}
            </p>
            <div className="flex flex-shrink-0 flex-wrap gap-3">
              <Button onClick={() => navigate("/#project")}>{t("View My Work", "Lihat Karya Saya")}</Button>
              <Button onClick={() => navigate("/#contact")} variant="outline">
                {t("Get In Touch", "Hubungi Saya")}
              </Button>
            </div>
          </div>
        </div>

        <HeroOrbit />

        <div className="intro-rise container mx-auto px-4">
          <p className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
            <span>{personalInfo.location} · 7.80° S, 110.36° E</span>
            <LocalTime />
          </p>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 py-16 md:grid-cols-4">
            {facts.map(({ value, label }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="flex flex-col-reverse justify-end gap-2"
              >
                <dt className="text-base text-muted-foreground">{label}</dt>
                <dd className="font-display text-4xl sm:text-5xl">{value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-2 bg-card">
        <InfiniteSlider duration={10} durationOnHover={20}>
          {skills.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center justify-center mx-4 group">
              <img
                src={skill.logoUrl}
                alt={skill.name}
                className={`h-12 w-12 mb-2 mt-2 grayscale group-hover:grayscale-0 transition-all duration-300 ${skill.isBlack ? "dark:invert" : ""}`}
              />
              <span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {skill.name}
              </span>
            </div>
          ))}
        </InfiniteSlider>
      </section>

      <AboutPage />
      <ExperiencePage />
      <ProjectPage />
      <PaperPage />
      <CertificationPage />

      {/* CTA Section */}
      <section className="border-t border-border py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl sm:text-5xl font-normal leading-tight tracking-tight text-balance mb-6">
              {t("Open for Software Engineer Opportunities", "Terbuka untuk Peluang Software Engineer")}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("Currently seeking full-time roles at innovative tech companies. I'm always open to discussing new opportunities and creative ideas.", "Sedang mencari posisi full-time di perusahaan teknologi yang inovatif. Saya selalu terbuka membahas peluang dan ide baru.")}
            </p>
          </motion.div>
        </div>
      </section>

      <ContactPage />
    </div>
  );
}
