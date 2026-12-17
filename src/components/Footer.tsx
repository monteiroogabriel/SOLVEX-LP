import Image from "next/image";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { navigation } from "@/content/es";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <a href="/" aria-label="Solvex — Inicio">
              <Image
                src="/brand/solvex-logo.svg"
                width={560}
                height={168}
                alt="Solvex"
                className="footer-logo"
              />
            </a>
            <p>Independent Digital Solutions Company.</p>
            <p className="footer-tagline">Technology. Creativity. Evolution.</p>
          </div>
          <div className="footer-nav">
            <a href="/#inicio">Inicio</a>
            {navigation.map((item) => (
              <a href={`/${item.href}`} key={item.href}>
                {item.label}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>
          <div className="footer-location">
            <span className="location-dot" />
            Based in Madrid, Spain.<p>Built with purpose.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Solvex. Todos los derechos reservados.
          </span>
          <nav aria-label="Información legal">
            <a href="/informacion/aviso-legal">Aviso legal</a>
            <a href="/informacion/privacidad">Privacidad</a>
            <a href="/informacion/cookies">Cookies</a>
          </nav>
          <a href="/#inicio" className="back-top" aria-label="Volver al inicio">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
