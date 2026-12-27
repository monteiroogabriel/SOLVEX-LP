"use client";
import { LanguageSelectorDropdown } from "@/components/ui/language-selector-dropdown";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/content/es";
export function Header({ home = false, portfolio = false }: { home?: boolean; portfolio?: boolean }) {
  const locale = useLocale();
  const t = translator(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [compact, setCompact] = useState(!home);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);
      const hero = document.getElementById("inicio");
      setCompact(!home || !hero || hero.getBoundingClientRect().bottom <= 140);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);
  const href = (value: string) => (home ? value : `/${locale}${value}`);
  return (
    <header
      className="site-header"
      data-scrolled={scrolled}
      data-compact={compact}
    >
      <div className="header-inner">
        <a
          href={href("#inicio")}
          aria-label={t("Solvex — Inicio")}
          className="brand"
        >
          <Image
            src="/brand/solvex-logo.svg"
            width={560}
            height={168}
            alt="Solvex"
            priority
          />
        </a>
        <nav className="desktop-nav" aria-label={t("Navegación principal")}>
          {navigation.map((item) => (
            <a href={href(item.href)} key={item.href}>
              {t(item.label)}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <LanguageSelectorDropdown locale={locale} label={t("Idioma")} />
          <a className="button button-small header-cta" href={href("#contacto")}>
            {t("Hablemos")} <ArrowUpRight size={17} />
          </a>
        </div>
        <button
          ref={button}
          className="menu-toggle"
          aria-label={open ? t("Cerrar menú") : t("Abrir menú")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav
        id="mobile-menu"
        className="mobile-nav"
        aria-label={t("Navegación móvil")}
        hidden={!open}
      >
        {navigation.map((item) => (
          <a
            href={href(item.href)}
            key={item.href}
            onClick={() => setOpen(false)}
          >
            {t(item.label)}
            <ArrowUpRight size={24} />
          </a>
        ))}
        {portfolio && <LanguageSelectorDropdown locale={locale} label={t("Idioma")} />}
      </nav>
    </header>
  );
}
