"use client";

import { useEffect, useRef } from "react";
import { Blocks, Gauge, ShieldCheck, Sparkles } from "lucide-react";
import { principles } from "@/content/es";
import styles from "./TechnologyShowcase.module.css";

const icons = [Gauge, Blocks, ShieldCheck, Sparkles];
const photographs = [
  {
    subject: "performance",
    alt: "Diagrama de carga de Solvex: la imagen de portada tiene prioridad y las imágenes de las secciones inferiores se cargan al acercarse a la pantalla.",
  },
  {
    subject: "scalability",
    alt: "Diagrama de Solvex: el catálogo y las fichas de proyectos se generan a partir de una fuente de datos común.",
  },
  {
    subject: "security",
    alt: "Código TypeScript que valida los datos y el consentimiento antes del envío del formulario.",
  },
  {
    subject: "innovation",
    alt: "Captura de la landing con el símbolo de Solvex renderizado en 3D con Three.js.",
  },
];

function TechnologyPhoto({
  subject,
  alt = "",
}: {
  subject: string;
  alt?: string;
}) {
  const image = `/brand/technology-${subject}`;
  return (
    <img
      src={`${image}.webp`}
      srcSet={`${image}-640.webp 640w, ${image}.webp 1120w`}
      sizes="(max-width: 760px) 90vw, 48vw"
      width={1120}
      height={747}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}

export function TechnologyShowcase() {
  const showcase = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = showcase.current;
    if (!root) return;
    const rows = Array.from(root.querySelectorAll<HTMLElement>("article"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const focus = window.innerHeight * 0.6;
      let closest = Infinity;
      let active = 0;
      rows.forEach((row, index) => {
        const { top, height } = row.getBoundingClientRect();
        const distance = Math.abs(top + height / 2 - focus);
        const proximity = Math.max(0, 1 - distance / (height * 1.15));
        row.style.setProperty("--proximity", proximity.toFixed(3));
        if (distance < closest) {
          closest = distance;
          active = index;
        }
      });
      root.dataset.active = String(active);
    };

    const schedule = () => {
      if (visible && !reduced.matches && !frame)
        frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div ref={showcase} className={styles.showcase} data-active="0">
      <div className={styles.visual} aria-hidden="true">
        <div className={styles.viewport}>
          {photographs.map(({ subject }) => (
            <div className={styles.photoLayer} key={subject}>
              <TechnologyPhoto subject={subject} />
            </div>
          ))}
          <div className={styles.beam} />
          <div className={styles.reticle} />
        </div>
        <div className={styles.indicator}>
          {principles.map(({ title }) => (
            <span key={title} />
          ))}
        </div>
      </div>
      <div className={styles.list}>
        {principles.map(({ title, description }, index) => {
          const Icon = icons[index];
          return (
            <article key={title} className={styles.principle}>
              <span className={styles.icon} aria-hidden="true">
                <Icon size={28} strokeWidth={1.4} />
              </span>
              <div className={styles.copy}>
                <h3 lang="en">{title}</h3>
                <p>{description}</p>
              </div>
              <span className={styles.index} aria-hidden="true">
                0{index + 1}
              </span>
              <div className={styles.mobilePhoto}>
                <TechnologyPhoto {...photographs[index]} />
                <div className={styles.beam} aria-hidden="true" />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
