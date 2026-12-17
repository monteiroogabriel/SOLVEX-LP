import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
const display = localFont({
  src: "./fonts/SpaceGrotesk-latin.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "300 700",
});
const body = localFont({
  src: "./fonts/Inter-latin.woff2",
  variable: "--font-body",
  display: "swap",
  weight: "100 900",
});
const siteUrl = process.env.SITE_URL;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || "http://localhost:3010"),
  title: {
    default: "Solvex — Desarrollo Web y Soluciones Digitales en Madrid",
    template: "%s — Solvex",
  },
  description:
    "Creamos páginas web, landing pages y sistemas personalizados para empresas. Tecnología, creatividad y soluciones digitales que evolucionan contigo.",
  openGraph: {
    title: "Solvex — Technology. Creativity. Evolution.",
    description:
      "Transformamos ideas en experiencias digitales y soluciones tecnológicas diseñadas para tu negocio.",
    locale: "es_ES",
    type: "website",
    siteName: "Solvex",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0A0A0A" };
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
