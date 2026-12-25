import { Link } from "react-router-dom";
import { ArrowLeft } from "../components/icons";
import { PdfActions } from "../components/PdfActions";
import { PdfPages } from "../components/PdfPages";
import { personalInfo } from "../lib/data";
import { useState } from "react";
import { useLang } from "../lib/i18n";

const RESUMES = {
  en: { label: "English", url: "/resume/Ahmad_Rizal_Resume.pdf" },
  id: { label: "Indonesia", url: "/resume/Ahmad_Rizal_Resume_ID.pdf" },
};

export function ResumePage() {
  const { lang, t } = useLang();
  // follows the site language until one is picked here
  const [picked, setPicked] = useState<"en" | "id" | null>(null);
  const cv = picked ?? lang;
  const { url } = RESUMES[cv];

  return (
    <div className="min-h-screen pt-12 pb-28">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 hover:underline"
          >
            <ArrowLeft size={20} />
            {t("Back to Home", "Kembali ke Beranda")}
          </Link>

          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <h1 className="font-display text-3xl font-normal leading-tight tracking-tight sm:text-5xl">
              Resume
            </h1>
            <PdfActions url={url} />
          </div>

          <div role="group" aria-label={t("CV language", "Bahasa CV")} className="mb-6 flex gap-2">
            {(["en", "id"] as const).map((key) => (
              <button
                key={key}
                onClick={() => setPicked(key)}
                aria-pressed={cv === key}
                className={`rounded-md border border-border px-3 py-1.5 text-sm transition-colors ${
                  cv === key ? "bg-primary text-primary-foreground" : "bg-card hover:bg-accent"
                }`}
              >
                CV {RESUMES[key].label}
              </button>
            ))}
          </div>

          <PdfPages key={url} url={url} title={`CV ${RESUMES[cv].label} ${personalInfo.name}`} />
        </div>
      </div>
    </div>
  );
}
