import type { MetadataRoute } from "next";
import {
  languageAlternates,
  languageTags,
  locales,
  projectsLanguageAlternates,
} from "@/lib/locale";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL?.replace(/\/$/, "");
  if (!base) return [];
  return [languageAlternates, projectsLanguageAlternates].flatMap((paths) => {
    const languages = Object.fromEntries(
      Object.entries(paths).map(([language, path]) => [language, base + path]),
    );
    return locales.map((locale) => ({
      url: languages[languageTags[locale]],
      changeFrequency: "monthly" as const,
      priority: paths === languageAlternates ? 1 : 0.8,
      alternates: { languages },
    }));
  });
}
