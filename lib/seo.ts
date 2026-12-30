import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";

// Public pages, in English paths; the Albanian copy of each lives under /sq.
export const PAGES = ["/", "/how-it-works", "/pricing", "/faq", "/about", "/start", "/start-free"];

export const sqPath = (path: string) => (path === "/" ? "/sq" : `/sq${path}`);

// Tells search engines the page's own address and its other-language copy (hreflang).
export function alternates(path: string, lang: Lang): Metadata["alternates"] {
  return {
    canonical: lang === "sq" ? sqPath(path) : path,
    languages: { en: path, sq: sqPath(path), "x-default": path },
  };
}
