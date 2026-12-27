export const locales = ["es", "pt", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

/** Choose the first supported language according to the browser's priorities. */
export function preferredLocale(header: string | null): Locale {
  const preferences = (header ?? "")
    .split(",")
    .map((item, index) => {
      const [tag, ...parameters] = item.trim().split(";");
      const quality = parameters.find((part) => part.trim().startsWith("q="));
      const weight = quality ? Number(quality.trim().slice(2)) : 1;
      return { language: tag.toLowerCase().split("-")[0], weight, index };
    })
    .filter(
      ({ weight }) => Number.isFinite(weight) && weight > 0 && weight <= 1,
    )
    .sort((a, b) => b.weight - a.weight || a.index - b.index);

  const language = preferences.find((item) =>
    isLocale(item.language),
  )?.language;
  return isLocale(language) ? language : "es";
}

export const localeCookie = "solvex-language";
export const languageTags = { es: "es-ES", pt: "pt-BR", en: "en" } as const;

export const languageAlternates = {
  "es-ES": "/es",
  "pt-BR": "/pt",
  en: "/en",
  "x-default": "/es",
};

export const projectsLanguageAlternates = Object.fromEntries(
  Object.entries(languageAlternates).map(([language, path]) => [
    language,
    `${path}/proyectos`,
  ]),
);
