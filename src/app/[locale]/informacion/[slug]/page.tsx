import { legalDocuments } from "@/content/legal";
import { translator } from "@/content/translator";
import { pageLocale } from "@/lib/page-locale";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
const titles: Record<string, string> = {
  "aviso-legal": "Aviso legal",
  privacidad: "Política de privacidad",
  cookies: "Política de cookies",
};
type Props = { params: Promise<{ slug: string; locale: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(titles).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = translator(locale);
  const { slug } = await params;
  return {
    title: t(titles[slug] || "Información"),
    robots: { index: false, follow: true },
  };
}
export default async function InformationPage({ params }: Props) {
  const locale = await pageLocale(params);
  const t = translator(locale);
  const { slug } = await params;
  const title = titles[slug];
  if (!title) notFound();
  const document = legalDocuments[locale][slug as keyof typeof legalDocuments.es];
  return (
    <>
      <Header />
      <main id="contenido" className="container inner-page legal-page">
        <Link href={`/${locale}`} className="text-link">
          <ArrowLeft size={16} />
          {t("Volver al inicio")}
        </Link>
        <p className="eyebrow">{t("INFORMACIÓN")}</p>
        <h1>
          {t(title)}
          <span className="accent">.</span>
        </h1>
        <p className="legal-status">{document.notice}</p>
        <div className="legal-content">
          {document.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
