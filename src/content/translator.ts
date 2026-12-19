import type { Locale } from "@/lib/locale";
import messages from "./messages.json";

const columns = { es: 0, pt: 1, en: 2 };
const catalog: Readonly<Record<string, readonly string[]>> = messages;

export function translator(locale: Locale) {
  return (key: string) =>
    Object.hasOwn(catalog, key) ? catalog[key][columns[locale]] : key;
}
