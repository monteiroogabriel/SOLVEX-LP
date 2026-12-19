import { LocaleProvider } from "@/lib/locale-context";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { translator } from "@/content/translator";
import { languageTags, locales } from "@/lib/locale";
import { pageLocale, type LocalePageProps } from "@/lib/page-locale";
import "../globals.css";

const display = localFont({
  src: "../fonts/SpaceGrotesk-latin.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "300 700",
});
const body = localFont({
  src: "../fonts/Inter-latin.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "100 900",
});

const seo = {
  es: [
    "Desarrollo web y soluciones digitales en Madrid",
    "Creamos sitios web y sistemas a medida para empresas. Tecnología, creatividad y soluciones digitales que evolucionan contigo.",
  ],
  pt: [
    "Desenvolvimento web e soluções digitais em Madri",
    "Criamos sites e sistemas sob medida para empresas. Tecnologia e criatividade com soluções digitais que acompanham seu crescimento.",
  ],
  en: [
    "Web development and digital solutions in Madrid",
    "We build websites and custom systems for businesses. Technology and creativity for digital products that grow with you.",
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await pageLocale(params);
  const [title, description] = seo[locale];
  return {
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3010"),
    title: { default: `Solvex — ${title}`, template: "%s — Solvex" },
    description,
    openGraph: {
      title: `Solvex — ${title}`,
      description,
      locale: { es: "es_ES", pt: "pt_BR", en: "en_GB" }[locale],
      type: "website",
      siteName: "Solvex",
    },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#0A0A0A" };

export default async function RootLayout({
  children,
  params,
}: LocalePageProps & { children: React.ReactNode }) {
  const locale = await pageLocale(params);
  const t = translator(locale);
  return (
    <html
      lang={languageTags[locale]}
      className={`${display.variable} ${body.variable}`}
    >
      <body>
        <a className="skip-link" href="#contenido">
          {t("Saltar al contenido")}
        </a>
        <LocaleProvider value={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
