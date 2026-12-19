import type { MetadataRoute } from "next";
import { languageAlternates, locales } from "@/lib/locale";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL?.replace(/\/$/, "");
  if (!base) return [];
  const languages = Object.fromEntries(
    Object.entries(languageAlternates).map(([language, path]) => [language, base + path]),
  );
  return locales.map((locale) => ({
    url: `${base}/${locale}`,
    changeFrequency: "monthly",
    priority: 1,
    alternates: { languages },
  }));
}
