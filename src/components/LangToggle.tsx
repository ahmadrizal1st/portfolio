import { useLang } from "../lib/i18n";

export function LangToggle() {
  const { lang, toggle, t } = useLang();

  return (
    <button
      onClick={toggle}
      className="size-8 rounded-full font-mono text-xs hover:bg-accent transition-colors"
      aria-label={t("Ganti ke Bahasa Indonesia", "Switch to English")}
      lang={lang === "en" ? "id" : "en"}
    >
      {lang === "en" ? "ID" : "EN"}
    </button>
  );
}
