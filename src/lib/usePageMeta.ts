import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { home, pages, SITE } from "./pages";

/** Keeps the head right while moving between pages without a reload. */
export function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/(.)\/$/, "$1");
    const page = pages.find((p) => p.path === path);
    document.title = page?.title ?? `Page not found | ${home.title}`;
    if (!page) return;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", SITE + page.path);
  }, [pathname]);
}
