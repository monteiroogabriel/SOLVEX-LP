"use client";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Layers3, Workflow, LifeBuoy } from "lucide-react";
import { services } from "@/content/es";
import styles from "./ServicesShowcase.module.css";
const icons = [Layers3, Workflow, LifeBuoy];
const labels = ["PRESENCIA DIGITAL", "SISTEMAS A MEDIDA", "EVOLUCIÓN CONTINUA"];
export function ServicesShowcase() {
  const locale = useLocale();
  const t = translator(locale);
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  useEffect(() => {
    const nodes = Array.from(
      root.current?.querySelectorAll<HTMLElement>("[data-service-index]") || [],
    );
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const draw = () => {
      frame = 0;
      const element = root.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const focal =
        window.innerHeight * (window.innerWidth <= 760 ? 0.62 : 0.55);
      let index = -1;
      nodes.forEach((node, i) => {
        if (node.getBoundingClientRect().top <= focal) index = i;
      });
      if (
        index < 0 &&
        !preference.matches &&
        nodes[0].getBoundingClientRect().top <=
          focal + Math.min(320, window.innerHeight * 0.34) / 2
      )
        index = 0;
      setActive(index);
      if (!preference.matches) {
        const clamp = (value: number) => Math.max(0, Math.min(1, value));
        const smooth = (value: number) => {
          const t = clamp(value);
          return t * t * (3 - 2 * t);
        };
        const transition = Math.min(320, window.innerHeight * 0.34);
        const first = nodes[0].getBoundingClientRect();
        const entry = smooth((focal + transition / 2 - first.top) / transition);
        element.style.setProperty("--card-entry", String(entry));
        let blend = 0;
        nodes.forEach((node, i) => {
          const box = node.getBoundingClientRect();
          const next = nodes[i + 1]?.getBoundingClientRect();
          const enter =
            i === 0
              ? entry
              : smooth((focal + transition / 2 - box.top) / transition);
          const exit = next
            ? smooth((next.top - focal + transition / 2) / transition)
            : 1;
          const weight = Math.min(enter, exit);
          const progress = clamp((focal - box.top) / box.height);
          element.style.setProperty(`--layer-${i}`, String(weight));
          element.style.setProperty(`--motion-${i}`, String(progress));
          node.style.setProperty("--topic-focus", String(weight));
          if (i > 0) blend = Math.max(blend, 4 * enter * (1 - enter));
        });
        element.style.setProperty("--card-blend", String(blend));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    preference.addEventListener("change", schedule);
    schedule();
    return () => {
      preference.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={root} className={styles.showcase} data-active={active}>
      <div className={styles.visual} aria-hidden="true">
        <div className={styles.visualTop}>
          <span>{t("THE SOLVEX APPROACH")}</span>
          <span>{active < 0 ? "—" : `0${active + 1} / 03`}</span>
        </div>
        <div className={styles.art}>
          <div className={`${styles.layer} ${styles.layer0}`}>
            <ServiceArtwork index={0} />
          </div>
          <div className={`${styles.layer} ${styles.layer1}`}>
            <ServiceArtwork index={1} />
          </div>
          <div className={`${styles.layer} ${styles.layer2}`}>
            <ServiceArtwork index={2} />
          </div>
        </div>
        <div className={styles.visualBottom}>
          <strong>{active < 0 ? "" : t(labels[active])}</strong>
          <span>{t("BUILT TO EVOLVE ↗")}</span>
        </div>
      </div>
      <div className={styles.items}>
        {services.map((service, i) => {
          const Icon = icons[i];
          return (
            <article
              className={`${styles.item} ${active === i ? styles.active : ""}`}
              data-service-index={i}
              key={service.id}
            >
              <div className={styles.itemHeader}>
                <span>0{i + 1} / 03</span>
                <Icon size={28} strokeWidth={1.3} />
              </div>
              <h3>{t(service.name)}</h3>
              <div
                className={styles.mobileIllustration}
                aria-hidden="true"
                style={
                  {
                    "--service-motion": `var(--motion-${i}, 0)`,
                  } as CSSProperties
                }
              >
                <div className={styles.mobileVisualTop}>
                  <span>{t(labels[i])}</span>
                  <span>0{i + 1} / 03</span>
                </div>
                <ServiceArtwork index={i} />
              </div>
              <div className={styles.itemContent}>
                <p>{t(service.description)}</p>
                <ul>
                  {service.specialties.map((text) => (
                    <li key={t(text)}>{t(text)}</li>
                  ))}
                </ul>
                <a
                  href={`/${locale}?servicio=${encodeURIComponent(service.inquiry)}#contacto`}
                >
                  {t("Hablemos de tu proyecto")} <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function ServiceArtwork({ index }: { index: number }) {
  const locale = useLocale();
  const t = translator(locale);
  if (index === 0)
    return (
      <div className={styles.webArt}>
        <div className={styles.webWindow}>
          <div className={styles.webBar}>
            <i />
            <i />
            <i />
          </div>
          <div className={styles.webLayout}>
            <span />
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className={styles.webAccent}>
          <Layers3 size={22} strokeWidth={1.2} />
        </div>
        <div className={styles.webCaption}>
          {t("DIGITAL")}
          <br />
          {t("EXPERIENCES")}
        </div>
      </div>
    );
  if (index === 1)
    return (
      <div className={styles.systemArt}>
        <div className={styles.systemCore}>
          <Workflow size={46} strokeWidth={1} />
          <span>
            {t("BUSINESS")}
            <br />
            {t("SYSTEMS")}
          </span>
        </div>
        <i />
        <i />
        <i />
        <i />
      </div>
    );
  return (
    <div className={styles.careArt}>
      <div className={styles.orbit} />
      <div className={styles.orbit} />
      <div className={styles.orbit} />
      <img src="/brand/solvex-symbol.svg" alt="" />
    </div>
  );
}
