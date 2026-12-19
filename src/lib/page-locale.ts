import { notFound } from "next/navigation";
import { isLocale } from "./locale";

export type LocalePageProps = { params: Promise<{ locale: string }> };

export async function pageLocale(params: LocalePageProps["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
