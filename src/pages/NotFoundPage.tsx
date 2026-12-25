import { useNavigate } from "react-router-dom";
import { Astronaut3D } from "../components/Astronaut3D";
import { Button } from "../components/Button";
import { useLang } from "../lib/i18n";

export function NotFoundPage() {
  const { t } = useLang();
  const navigate = useNavigate();

  return (
    <div className="container mx-auto flex min-h-svh flex-col items-center justify-center overflow-x-clip px-4 pt-8 pb-28 text-center">
      {/* the lost astronaut is the zero */}
      <div
        role="img"
        aria-label="404"
        className="flex items-center justify-center font-display text-[clamp(6rem,22vw,17rem)] leading-none"
      >
        <span>4</span>
        <Astronaut3D
          lost
          sticker="astronaut"
          className="-mx-[0.12em] size-[1.35em] flex-shrink-0"
        />
        <span>4</span>
      </div>
      <h1 className="mt-4 font-display text-3xl font-normal leading-tight tracking-tight text-balance sm:text-5xl">
        {t("Lost in space", "Tersesat di luar angkasa")}
      </h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
        {t("This page drifted away or never existed. Let's get you back on course.", "Halaman ini hanyut atau memang tidak pernah ada. Ayo kembali ke jalur.")}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={() => navigate("/")}>{t("Back to Home", "Kembali ke Beranda")}</Button>
        <Button onClick={() => navigate("/#project")} variant="outline">
          {t("View My Work", "Lihat Karya Saya")}
        </Button>
      </div>
    </div>
  );
}
