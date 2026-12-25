import { Download, ExternalLink } from "./icons";
import { useLang } from "../lib/i18n";

export function PdfActions({ url }: { url: string }) {
  const { t } = useLang();
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={url}
        download
        className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Download size={18} />
        {t("Download PDF", "Unduh PDF")}
      </a>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 transition-colors hover:bg-accent hover:text-accent-foreground"
      >
        <ExternalLink size={18} />
        {t("Open in new tab", "Buka di tab baru")}
      </a>
    </div>
  );
}
