"use client";
import type { Locale } from "@/lib/locale";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, Pause, Play } from "lucide-react";
import type { Project, ProjectScreen } from "@/content/projects";
import styles from "./ProjectExplorer.module.css";
export function screensFor(
  project: Project,
  locale: Locale = "es",
): ProjectScreen[] {
  const t = translator(locale);
  return project.screens?.length
    ? project.screens
    : project.cover
      ? [
          {
            id: "inicio",
            label: t("Inicio"),
            src: project.cover,
            alt: `${t("Vista real de")} ${project.name}`,
            caption: project.description,
          },
        ]
      : [];
}
export function ProjectStage({
  project,
  screenIndex,
  onScreenChange,
  onExpand,
  compact = false,
}: {
  project: Project;
  screenIndex: number;
  onScreenChange: (index: number) => void;
  onExpand?: () => void;
  compact?: boolean;
}) {
  const locale = useLocale();
  const t = translator(locale);
  const [changing, setChanging] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const screens = screensFor(project, locale);
  const screenCount = screens.length;
  const rotating = !paused && !reducedMotion && screenCount > 1;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setChanging(true);
      onScreenChange((screenIndex + 1) % screenCount);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [rotating, screenIndex, screenCount, onScreenChange]);
  const changeScreen = (index: number) => {
    setChanging(true);
    onScreenChange(index);
  };
  const active = screens[screenIndex] || screens[0];
  const step = (direction: number) =>
    screens.length > 1 &&
    changeScreen((screenIndex + direction + screens.length) % screens.length);
  return (
    <div
      className={`${styles.stage} ${compact ? styles.stageCompact : ""}`}
      data-project-stage=""
      role="region"
      aria-label={`${t("Vistas de")} ${project.name}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        }
        if (event.key === "Enter") onExpand?.();
      }}
    >
      <div className={styles.stageTop}>
        <span>
          <i />
          {project.name}
        </span>
        {!active?.videoSrc && (
          <span>
            {String(screenIndex + 1).padStart(2, "0")} /{" "}
            {String(screens.length).padStart(2, "0")}
          </span>
        )}
      </div>
      {active && (
        <div className={styles.screenBed}>
          <div className={styles.screenFrame} data-project-screen={active.id}>
            <div className={styles.screenChrome}>
              <span>
                <i />
                <i />
                <i />
              </span>
              <span>
                {project.url ? new URL(project.url).hostname : project.name}
              </span>
              <span>{active.label}</span>
            </div>
            <div
              className={`${styles.screenImage} ${changing ? styles.screenChanging : ""}`}
              key={`${project.slug}-${active.id}`}
            >
              {active.videoSrc ? (
                <video
                  src={active.videoSrc}
                  poster={active.src}
                  aria-label={active.alt}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              ) : (
                <Image
                  src={active.src}
                  alt={active.alt}
                  width={1440}
                  height={1000}
                  sizes={
                    compact
                      ? "(max-width:760px) 90vw, 36vw"
                      : "(max-width:760px) 92vw, 75vw"
                  }
                  priority={!compact}
                />
              )}
            </div>
          </div>
          {onExpand && (
            <button
              className={styles.expandControl}
              onClick={onExpand}
              aria-label={`${t("Ampliar")} ${project.name}`}
            >
              <Maximize2 size={17} />
              <span>{t("Ampliar proyecto")}</span>
            </button>
          )}
        </div>
      )}
      <div className={styles.stageFooter}>
        <p aria-live={rotating ? "off" : "polite"}>{active?.caption}</p>
        {screens.length > 1 && (
          <div className={styles.screenArrows}>
            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                aria-label={
                  paused
                    ? t("Reanudar rotación automática")
                    : t("Pausar rotación automática")
                }
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
            <button
              onClick={() => step(-1)}
              aria-label={t("Pantalla anterior")}
            >
              <ArrowLeft size={17} />
            </button>
            <button
              onClick={() => step(1)}
              aria-label={t("Pantalla siguiente")}
            >
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
      {screens.length > 1 && (
        <div
          className={styles.screenTabs}
          aria-label={t("Pantallas del proyecto")}
        >
          {screens.map((screen, i) => (
            <button
              key={screen.id}
              aria-label={`${t("Ver pantalla:")} ${screen.label}`}
              aria-pressed={i === screenIndex}
              onClick={() => changeScreen(i)}
            >
              <span className={styles.tabIndex}>0{i + 1}</span>
              {screen.label}
              <span className={styles.tabLine} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
