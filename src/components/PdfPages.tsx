import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { RunningAstronaut } from "./RunningAstronaut";

/** Draws every page of a PDF; phones often can't show one in an iframe. */
export function PdfPages({ url, title }: { url: string; title: string }) {
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let cancelled = false;
    let close: (() => void) | undefined;

    (async () => {
      // legacy build: the default one needs very recent browsers
      const [pdfjs, worker] = await Promise.all([
        import("pdfjs-dist/legacy/build/pdf.min.mjs"),
        import("pdfjs-dist/legacy/build/pdf.worker.min.mjs?url"),
      ]);
      if (cancelled) return;
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      const task = pdfjs.getDocument({ url });
      close = () => void task.destroy();
      const pdf = await task.promise;

      ref.current?.replaceChildren();
      // one by one, so page 1 shows early and long papers stay light on phones
      for (let n = 1; n <= pdf.numPages && !cancelled; n++) {
        const page = await pdf.getPage(n);
        const width = (ref.current?.clientWidth ?? 800) * devicePixelRatio;
        const viewport = page.getViewport({
          scale: Math.min(3, width / page.getViewport({ scale: 1 }).width),
        });
        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.className = "h-auto w-full rounded-lg bg-white shadow-2xl";
        canvas.setAttribute("role", "img");
        canvas.setAttribute(
          "aria-label",
          `${title}, page ${n} of ${pdf.numPages}`,
        );
        await page.render({ canvas, viewport }).promise;
        if (cancelled) return;
        ref.current?.append(canvas);
        setStatus("ready");
      }
    })().catch((error) => {
      if (cancelled) return;
      console.warn("PDF preview failed", error);
      setStatus("error");
    });

    return () => {
      cancelled = true;
      close?.();
    };
  }, [url, title]);

  return (
    <>
      {status !== "ready" && (
        <div
          role="status"
          className="aspect-[1/1.3] rounded-lg border border-border bg-card px-6 pt-24 text-center text-muted-foreground"
        >
          {status === "loading" && (
            <RunningAstronaut className="mx-auto mb-6 size-36" />
          )}
          {status === "loading"
            ? t("Loading preview...", "Memuat pratinjau...")
            : t("The preview could not be loaded. Use the buttons above to open or download the PDF.", "Pratinjau gagal dimuat. Gunakan tombol di atas untuk membuka atau mengunduh PDF.")}
        </div>
      )}
      <div ref={ref} className="space-y-6" />
    </>
  );
}
