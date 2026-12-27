import { translator } from "@/content/translator";
import type { Locale } from "@/lib/locale";
import Image from "next/image";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { navigation } from "@/content/es";
export function Footer({ locale, portfolio = false }: { locale: Locale; portfolio?: boolean }) {
  const t = translator(locale);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a href={`/${locale}`} aria-label={t("Solvex — Inicio")}>
              <Image
                src="/brand/solvex-logo.svg"
                width={560}
                height={168}
                alt="Solvex"
                className="footer-logo"
              />
            </a>
            <p>{t("Independent Digital Solutions Company.")}</p>
            <p className="footer-tagline">
              {t("Technology. Creativity. Evolution.")}
            </p>
          </div>
          <div className="footer-nav">
            <a href={`/${locale}#inicio`}>{t("Inicio")}</a>
            {navigation.map((item) => (
              <a href={`/${locale}${item.href}`} key={item.href}>
                {t(item.label)}
                {!portfolio && <ArrowUpRight size={13} />}
              </a>
            ))}
          </div>
          <div className="footer-location">
            {!portfolio && <span className="location-dot" />}
            {t("Based in Madrid, Spain.")}
            <p>{t("Built with purpose.")}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()}{" "}
            {t("Solvex. Todos los derechos reservados.")}
          </span>
          <nav aria-label={t("Información legal")}>
            <a href={`/${locale}/informacion/aviso-legal`}>
              {t("Aviso legal")}
            </a>
            <a href={`/${locale}/informacion/privacidad`}>{t("Privacidad")}</a>
            <a href={`/${locale}/informacion/cookies`}>{t("Cookies")}</a>
          </nav>
          {!portfolio && (
            <a
              href={`/${locale}#inicio`}
              className="back-top"
              aria-label={t("Volver al inicio")}
            >
              <ArrowUp size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
