"use client";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";

import { useId, useState } from "react";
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
  const locale = useLocale();
  const t = translator(locale);
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className={styles.showcase} data-active={active}>
      <div className={styles.visual}>
        <div className={styles.viewport}>
          {photographs.map((photo, index) => (
            <div
              className={styles.photoLayer}
              key={photo.subject}
              data-selected={active === index}
              aria-hidden={active !== index}
            >
              <TechnologyPhoto {...photo} alt={t(photo.alt)} />
            </div>
          ))}
          <div className={styles.beam} />
          <div className={styles.reticle} />
        </div>
        <div className={styles.indicator} aria-hidden="true">
          {principles.map(({ title }, index) => (
            <span key={t(title)} data-selected={active === index} />
          ))}
        </div>
      </div>
      <div className={styles.list}>
        {principles.map(({ title, description }, index) => {
          const Icon = icons[index];
          return (
            <article key={t(title)} className={styles.principle}>
              <button
                type="button"
                className={styles.select}
                aria-pressed={active === index}
                aria-labelledby={`${id}-title-${index}`}
                aria-describedby={`${id}-description-${index}`}
                onClick={() => setActive(index)}
              >
                <span className={styles.icon} aria-hidden="true">
                  <Icon size={28} strokeWidth={1.4} />
                </span>
                <span className={styles.copy}>
                  <span id={`${id}-title-${index}`} className={styles.title}>
                    {t(title)}
                  </span>
                  <span
                    id={`${id}-description-${index}`}
                    className={styles.description}
                  >
                    {t(description)}
                  </span>
                </span>
                <span className={styles.index} aria-hidden="true">
                  0{index + 1}
                </span>
              </button>
              {active === index && (
                <div className={styles.mobilePhoto}>
                  <TechnologyPhoto
                    {...photographs[index]}
                    alt={t(photographs[index].alt)}
                  />
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
