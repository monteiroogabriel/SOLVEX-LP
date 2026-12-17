"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navigation } from "@/content/es";
export function Header({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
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
  const href = (value: string) => (home ? value : `/${value}`);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" aria-label="Solvex — Inicio" className="brand">
          <Image
            src="/brand/solvex-logo.svg"
            width={560}
            height={168}
            alt="Solvex"
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item) => (
            <a href={href(item.href)} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="button button-small header-cta" href={href("#contacto")}>
          Hablemos <ArrowUpRight size={17} />
        </a>
        <button
          ref={button}
          className="menu-toggle"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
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
        aria-label="Navegación móvil"
        hidden={!open}
      >
        {navigation.map((item) => (
          <a
            href={href(item.href)}
            key={item.href}
            onClick={() => setOpen(false)}
          >
            {item.label}
            <ArrowUpRight size={24} />
          </a>
        ))}
      </nav>
    </header>
  );
}
