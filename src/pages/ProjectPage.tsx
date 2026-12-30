import { motion } from "motion/react";
import { Code, ArrowRight } from "../components/icons";
import { ProjectImage } from "../components/ProjectImage";
import { SectionHeading } from "../components/SectionHeading";
import { TechLogos } from "../components/TechLogos";
import { Link } from "react-router-dom";
import { useLang } from "../lib/i18n";
import { useData } from "../lib/useData";

export function ProjectPage() {
  const { t } = useLang();
  const { projects } = useData();
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section
      id="project"
      className="scroll-mt-4 py-20 md:py-28 border-t border-border"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          sticker="planet"
          title={t("Things I built", "Yang saya bangun")}
          description={t("Real applications, from AI-powered finance to campus organizations. Open one to see how it works.", "Aplikasi nyata, dari keuangan berbasis AI sampai organisasi kampus. Buka salah satu untuk melihat cara kerjanya.")}
        />

        <p className="mb-8 text-sm text-muted-foreground">
          {t("Disclaimer: data shown in the project screenshots is dummy data.", "Disclaimer: data yang tampil di tangkapan layar proyek adalah data dummy.")}
        </p>

        {/* each card sticks and the next one slides over it */}
        <div className="mb-20 space-y-6">
          {featuredProjects.map((project, index) => (
            <Link
              key={project.id}
              to={`/project/${project.slug}`}
              viewTransition
              style={{ top: `${1 + index * 0.75}rem` }}
              className="group grid overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-ring md:sticky md:min-h-[28rem] md:grid-cols-5"
            >
              <div className="overflow-hidden md:col-span-3">
                <ProjectImage
                  project={project}
                  alt={`${t("Screenshot of", "Tangkapan layar")} ${project.title}`}
                  className="aspect-[16/9] h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col p-6 md:col-span-2 md:p-8">
                <p className="font-mono text-sm text-muted-foreground">
                  {project.category}, {project.year}
                </p>
                <h3 className="mt-3 font-display text-2xl font-normal leading-snug tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-4 text-sm text-muted-foreground">
                  {project.technologies.join(", ")}
                </p>
                <span className="mt-auto flex items-center gap-2 pt-6 group-hover:underline">
                  {t("See the project", "Lihat proyek")}
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
                <TechLogos
                  technologies={project.technologies}
                  className="mt-5 border-t border-border pt-5"
                />
              </div>
            </Link>
          ))}
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div>
            <h3 className="mb-6 text-2xl font-normal">
              {t("More projects", "Proyek lainnya")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.08,
                  }}
                >
                  <Link
                    to={`/project/${project.slug}`}
                    viewTransition
                    className="group flex flex-col border border-border p-4 bg-card hover:border-ring transition-all h-full rounded-lg">
                    {/* Project Image */}
                    <div className="mb-3">
                      {project.imageUrl ? (
                        <ProjectImage
                          project={project}
                          alt={project.title}
                          className="w-full aspect-[16/9] object-cover border border-border rounded-md"
                        />
                      ) : (
                        <div className="w-full aspect-[16/9] border border-border bg-muted flex items-center justify-center rounded-md">
                          <Code
                            size={24}
                            className="text-muted-foreground"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-lg font-normal group-hover:underline truncate">
                        {project.title}
                      </h4>
                      <ArrowRight
                        className="group-hover:translate-x-1 transition-transform flex-shrink-0"
                        size={16}
                      />
                    </div>

                    <p className="text-xs text-muted-foreground mb-2">
                      {project.year} • {project.category}
                    </p>
                    <p className="text-base text-muted-foreground mb-3 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border border-border px-2 py-1 text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-xs px-2 py-1 text-muted-foreground">
                          +{project.technologies.length - 3} {t("more", "lagi")}
                        </span>
                      )}
                    </div>
                    <TechLogos technologies={project.technologies} className="mt-auto pt-4" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
