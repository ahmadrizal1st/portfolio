import { useMemo } from "react";
import { certifications, experiences, papers, projects } from "./data";
import { certificationsId, experiencesId, projectsId } from "./data/id";
import { useLang } from "./i18n";

const months: Record<string, string> = {
  January: "Januari",
  February: "Februari",
  March: "Maret",
  May: "Mei",
  June: "Juni",
  July: "Juli",
  August: "Agustus",
  October: "Oktober",
  December: "Desember",
  Present: "Sekarang",
};

const idDate = (date: string) => date.replace(/[A-Z][a-z]+/g, (word) => months[word] ?? word);

const categories: Record<string, string> = {
  "Website Application": "Aplikasi Web",
  "Mobile Application": "Aplikasi Mobile",
  "Desktop Application": "Aplikasi Desktop",
  "UX Design": "Desain UX",
};

const localized = {
  experiences: experiences.map((e) => ({
    ...e,
    ...experiencesId[e.id],
    duration: idDate(e.duration),
  })),
  projects: projects.map((p) => ({
    ...p,
    ...projectsId[p.id],
    category: categories[p.category] ?? p.category,
  })),
  certifications: certifications.map((c) => ({ ...c, ...certificationsId[c.id] })),
  // titles and abstracts stay in the language they were published in
  papers: papers.map((p) => ({ ...p, date: idDate(p.date) })),
};

export function useData() {
  const { lang } = useLang();
  return useMemo(
    () => (lang === "id" ? localized : { experiences, projects, certifications, papers }),
    [lang],
  );
}
