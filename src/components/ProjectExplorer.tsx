"use client";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, X, Maximize2, Check } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectPreviewVideo } from "./ProjectPreviewVideo";
import { ProjectStage } from "./ProjectStage";
import styles from "./ProjectExplorer.module.css";

const maxVisibleProjects = 6;

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const locale = useLocale();
  const t = translator(locale);
  const [active, setActive] = useState<Project | null>(null);
  const [screen, setScreen] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!active || !dialog.current) return;
    const element = dialog.current;
    element.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
      if (element.open) element.close();
    };
  }, [active]);
  if (!projects.length)
    return (
      <p className={styles.empty}>
        {t("Pronto compartiremos nuevos proyectos.")}
      </p>
    );
  const open = (project: Project, trigger: HTMLButtonElement) => {
    origin.current = trigger;
    setScreen(0);
    setActive(project);
  };
  const close = () => {
    dialog.current?.close();
  };
  const closed = () => {
    setActive(null);
    origin.current?.focus({ preventScroll: true });
  };
  return (
    <div className={styles.explorer}>
      <div className={styles.projectGrid}>
        {projects.slice(0, maxVisibleProjects).map((project) => {
          const preview = project.screens?.[0];
          const image = project.cover ?? preview?.src;
          return (
            <article
              className={styles.projectCard}
              key={project.slug}
              aria-labelledby={`case-${project.slug}`}
            >
              <h3 id={`case-${project.slug}`}>{project.name}</h3>
              <p className={styles.projectClassification}>
                <span>{project.category}</span>
                <span>{project.credit}</span>
              </p>
              {image && (
                <div className={styles.projectCover}>
                  {project.previewVideo ? (
                    <ProjectPreviewVideo
                      src={project.previewVideo}
                      poster={image}
                      disabled={active !== null}
                    />
                  ) : (
                    <Image
                      src={image}
                      alt={
                        project.screens?.find((screen) => screen.src === image)
                          ?.alt ?? project.name
                      }
                      fill
                      sizes="(max-width: 760px) 90vw, (max-width: 1600px) 45vw, 710px"
                    />
                  )}
                </div>
              )}
              <p>{project.description}</p>
              {project.outcome && (
                <p className={styles.projectOutcome}>{project.outcome}</p>
              )}
              <button
                type="button"
                className={styles.projectExpand}
                aria-label={`${t("Ampliar proyecto")}: ${project.name}`}
                aria-haspopup="dialog"
                onClick={(event) => open(project, event.currentTarget)}
              >
                {t("Ampliar proyecto")}
                <Maximize2 size={16} aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
      <dialog
        ref={dialog}
        onClose={closed}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className={styles.dialog}
        aria-labelledby="project-dialog-title"
      >
        {active && (
          <div className={styles.dialogContent}>
            <header className={styles.dialogHeader}>
              <div>
                <span className={styles.dialogEyebrow}>
                  {t("PROJECT IN FOCUS")}
                </span>
                <h2 id="project-dialog-title">
                  {active.name} {t("— En detalle")}
                </h2>
              </div>
              <button
                onClick={close}
                className={styles.closeDialog}
                aria-label={t("Cerrar proyecto")}
              >
                <X size={25} />
              </button>
            </header>
            <div className={styles.dialogStage}>
              <ProjectStage
                project={active}
                screenIndex={screen}
                onScreenChange={setScreen}
              />
            </div>
            <ProjectSummary project={active} />
          </div>
        )}
      </dialog>
    </div>
  );
}
function ProjectSummary({ project }: { project: Project }) {
  const locale = useLocale();
  const t = translator(locale);
  return (
    <div className={styles.projectSummary}>
      <div className={styles.summaryIntro}>
        <span className={styles.summaryCredit}>{project.credit}</span>
        <h2>{project.summary || project.name}</h2>
        <p>{project.description}</p>
        {project.outcome && (
          <p className={styles.summaryOutcome}>{project.outcome}</p>
        )}
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className={styles.summaryDetails}>
        <div>
          <span>{t("EL RETO")}</span>
          <p>{project.challenge || project.description}</p>
        </div>
        <div>
          <span>{t("LA SOLUCIÓN")}</span>
          <p>{project.solution || project.description}</p>
        </div>
        {Boolean(project.features?.length) && (
          <ul>
            {project.features?.map((feature) => (
              <li key={feature}>
                <Check size={15} />
                {feature}
              </li>
            ))}
          </ul>
        )}
        <div className={styles.summaryActions}>
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              {t("Visitar web")}
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
