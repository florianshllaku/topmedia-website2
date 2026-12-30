import type { MetadataRoute } from "next";
import { PAGES, sqPath } from "@/lib/seo";

const site = "https://topmedia.wtf";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((path) => {
    const languages = { en: site + path, sq: site + sqPath(path) };
    return [languages.en, languages.sq].map((url) => ({ url, alternates: { languages } }));
  });
}
