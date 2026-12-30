import { motion } from "motion/react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, ExternalLink } from "../components/icons";
import { PaperAuthors } from "../components/PaperAuthors";
import { PdfActions } from "../components/PdfActions";
import { PdfPages } from "../components/PdfPages";
import { useLang } from "../lib/i18n";
import { useData } from "../lib/useData";

export function PaperDetailPage() {
  const { t } = useLang();
  const { papers } = useData();
  const { slug } = useParams<{ slug: string }>();
  const paper = papers.find((p) => p.slug === slug);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <Link
          to="/#paper"
          className="inline-flex items-center gap-2 mb-8 hover:underline"
        >
          <ArrowLeft size={20} />
          {t("Back to Papers", "Kembali ke Publikasi")}
        </Link>

        {!paper ? (
          <h1 className="text-2xl font-normal">{t("Paper Not Found", "Publikasi tidak ditemukan")}</h1>
        ) : (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <Calendar size={16} />
              {paper.date}
            </div>
            <h1 className="text-2xl font-normal mb-6 break-words">
              {paper.title}
            </h1>
            <p className="text-base text-muted-foreground mb-2">
              <PaperAuthors authors={paper.authors} />
            </p>
            <p className="text-sm italic text-muted-foreground mb-8">
              {paper.venue}
            </p>

            {paper.abstract && (
              <div className="border border-border p-5 mb-8 rounded-lg">
                <h2 className="text-lg font-normal mb-4">{t("Abstract", "Abstrak")}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {paper.abstract}
                </p>
              </div>
            )}

            {paper.doi && (
              <a
                href={`https://doi.org/${paper.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border px-6 py-3 hover:bg-accent hover:text-accent-foreground transition-colors rounded-md"
              >
                <ExternalLink size={18} />
                DOI: {paper.doi}
              </a>
            )}

            {paper.pdf && (
              <section className="mx-auto mt-16 max-w-4xl pb-16">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
                  <div>
                    <h2 className="font-display text-2xl font-normal tracking-tight">
                      {t("Full paper", "Paper lengkap")}
                    </h2>
                    {paper.license && (
                      <a
                        href={`https://creativecommons.org/licenses/${paper.license}/4.0/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 block text-sm text-muted-foreground hover:underline"
                      >
                        {t("Shared under", "Dibagikan dengan lisensi")} CC {paper.license.toUpperCase()} 4.0
                      </a>
                    )}
                  </div>
                  <PdfActions url={paper.pdf} />
                </div>
                <PdfPages url={paper.pdf} title={paper.title} />
              </section>
            )}
          </motion.article>
        )}
      </div>
    </div>
  );
}
