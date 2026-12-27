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

type Props = {
  projects: Project[];
  layout?: "home" | "portfolio";
  initialProject?: string;
};

function updateProjectLink(slug?: string) {
  const url = new URL(window.location.href);
  if (slug) url.searchParams.set("proyecto", slug);
  else url.searchParams.delete("proyecto");
  window.history.replaceState(null, "", url);
}

export function ProjectExplorer({ projects, layout = "home", initialProject }: Props) {
  const locale = useLocale();
  const t = translator(locale);
  const [active, setActive] = useState<Project | null>(
    () => projects.find((project) => project.slug === initialProject) ?? null,
  );
  const [screen, setScreen] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const portfolio = layout === "portfolio";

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
  const open = (project: Project) => {
    if (portfolio) updateProjectLink(project.slug);
    setScreen(0);
    setActive(project);
  };
  const close = () => {
    dialog.current?.close();
  };
  const closed = () => {
    if (!active || dialog.current?.open) return;
    if (portfolio) updateProjectLink();
    setActive(null);
    document.getElementById(`expand-${active.slug}`)?.focus({
      preventScroll: !initialProject || active.slug !== initialProject,
    });
  };
  return (
    <div className={styles.explorer}>
      <div className={portfolio ? styles.portfolioGrid : styles.projectGrid}>
        {projects.map((project, index) => {
          const preview = project.screens?.[0];
          const image = project.cover ?? preview?.src;
          const feature = portfolio && index === 0;
          const closing = portfolio && index === 3 && projects.length === 4;
          const titleId = `case-${project.slug}`;
          return (
            <article
              className={portfolio ? styles.portfolioCard : styles.projectCard}
              data-placement={feature ? "lead" : closing ? "wide" : undefined}
              key={project.slug}
              aria-labelledby={titleId}
            >
              {portfolio ? <h2 id={titleId}>{project.name}</h2> : <h3 id={titleId}>{project.name}</h3>}
              {portfolio && <p className={styles.cardSummary}>{project.summary || project.description}</p>}
              <p className={portfolio ? styles.cardCredits : styles.projectClassification}>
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
                      sizes={feature || closing
                        ? "(max-width: 760px) 90vw, (max-width: 1440px) 60vw, 870px"
                        : "(max-width: 760px) 90vw, (max-width: 1600px) 45vw, 710px"}
                    />
                  )}
                </div>
              )}
              {!portfolio && <p>{project.description}</p>}
              {!portfolio && project.outcome && (
                <p className={styles.projectOutcome}>{project.outcome}</p>
              )}
              <button
                type="button"
                id={`expand-${project.slug}`}
                className={styles.projectExpand}
                aria-label={`${t("Ampliar proyecto")}: ${project.name}`}
                aria-haspopup="dialog"
                onClick={() => open(project)}
              >
                <span>{t("Ampliar proyecto")}</span>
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
