import { motion } from "motion/react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin } from "../components/icons";
import { useLang } from "../lib/i18n";
import { useData } from "../lib/useData";

export function ExperienceDetailPage() {
  const { t } = useLang();
  const { experiences } = useData();
  const { slug } = useParams<{ slug: string }>();
  const exp = experiences.find((e) => e.slug === slug);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Link
          to="/#experience"
          className="inline-flex items-center gap-2 mb-8 hover:underline"
        >
          <ArrowLeft size={20} />
          {t("Back to Experience", "Kembali ke Pengalaman")}
        </Link>

        {!exp ? (
          <h1 className="text-2xl font-normal">{t("Experience Not Found", "Pengalaman tidak ditemukan")}</h1>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-3 py-1 text-xs mb-4 rounded bg-muted text-foreground font-mono">
              {exp.type.toUpperCase()}
            </span>
            <h1 className="text-2xl font-normal mb-4 break-words">
              {exp.position}
            </h1>
            <p className="text-base text-muted-foreground mb-4">
              {exp.company}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground mb-8">
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {exp.duration}
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={16} />
                {exp.location}
              </span>
            </div>

            {exp.imageUrl && (
              <img
                src={exp.imageUrl}
                alt={`${exp.position} at ${exp.company}`}
                className="w-full h-auto border border-border mb-8 rounded-md"
              />
            )}

            <div className="border border-border p-5 rounded-lg">
              <p className="text-sm text-muted-foreground whitespace-pre-wrap break-words mb-8">
                {exp.description}
              </p>
              <h2 className="text-lg font-normal mb-4">{t("Key Achievements", "Pencapaian Utama")}</h2>
              <ul className="list-disc pl-5 space-y-2 text-muted-foreground mb-8">
                {exp.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
              <h2 className="text-lg font-normal mb-4">{t("Skills", "Keahlian")}</h2>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-border px-3 py-1 text-sm rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.article>
        )}
      </div>
    </div>
  );
}
