"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import type { Project, ProjectScreen } from "@/content/projects";
import styles from "./ProjectExplorer.module.css";
export function screensFor(project: Project): ProjectScreen[] {
  return project.screens?.length
    ? project.screens
    : project.cover
      ? [
          {
            id: "inicio",
            label: "Inicio",
            src: project.cover,
            alt: `Vista real de ${project.name}`,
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
  const [changing, setChanging] = useState(false);
  const changeScreen = (index: number) => {
    setChanging(true);
    onScreenChange(index);
  };
  const screens = screensFor(project);
  const active = screens[screenIndex] || screens[0];
  const step = (direction: number) =>
    screens.length > 1 &&
    changeScreen((screenIndex + direction + screens.length) % screens.length);
  return (
    <div
      className={`${styles.stage} ${compact ? styles.stageCompact : ""}`}
      data-project-stage=""
      role="region"
      aria-label={`Vistas de ${project.name}`}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          step(1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(-1);
        }
        if (event.key === "Enter" && event.target === event.currentTarget)
          onExpand?.();
      }}
    >
      <div className={styles.stageTop}>
        <span>
          <i />
          {project.name}
        </span>
        <span>
          {String(screenIndex + 1).padStart(2, "0")} /{" "}
          {String(screens.length).padStart(2, "0")}
        </span>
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
            </div>
          </div>
          {onExpand && (
            <button
              className={styles.expandControl}
              onClick={onExpand}
              aria-label={`Ampliar ${project.name}`}
            >
              <Maximize2 size={17} />
              <span>Ampliar proyecto</span>
            </button>
          )}
        </div>
      )}
      <div className={styles.stageFooter}>
        <p aria-live="polite">{active?.caption}</p>
        {screens.length > 1 && (
          <div className={styles.screenArrows}>
            <button onClick={() => step(-1)} aria-label="Pantalla anterior">
              <ArrowLeft size={17} />
            </button>
            <button onClick={() => step(1)} aria-label="Pantalla siguiente">
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </div>
      {screens.length > 1 && (
        <div className={styles.screenTabs} aria-label="Pantallas del proyecto">
          {screens.map((screen, i) => (
            <button
              key={screen.id}
              aria-label={`Ver pantalla: ${screen.label}`}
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
