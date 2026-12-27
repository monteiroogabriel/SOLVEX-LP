import type { MetadataRoute } from "next";
import {
  languageAlternates,
  languageTags,
  locales,
  projectsLanguageAlternates,
} from "@/lib/locale";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [languageAlternates, projectsLanguageAlternates].flatMap((paths) => {
    const languages = Object.fromEntries(
      Object.entries(paths).map(([language, path]) => [language, siteUrl + path]),
    );
    return locales.map((locale) => ({
      url: languages[languageTags[locale]],
      changeFrequency: "monthly" as const,
      priority: paths === languageAlternates ? 1 : 0.8,
      alternates: { languages },
    }));
  });
}
