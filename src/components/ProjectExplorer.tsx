"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus, X, Maximize2, Check } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectStage } from "./ProjectStage";
import styles from "./ProjectExplorer.module.css";

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [screen, setScreen] = useState(0);
  const [modal, setModal] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLElement | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const scrollProject = useRef<string | null>(null);
  const manualProject = useRef<string | null>(null);
  const active = projects[selected];
  useEffect(() => {
    if (!modal) return;
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
      if (element.open) element.close();
    };
  }, [modal]);
  useEffect(() => {
    const root = list.current;
    if (!root || modal) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const triggers = Array.from(
      root.querySelectorAll<HTMLButtonElement>("[data-project-trigger]"),
    );
    const section = root.closest("section") ?? root;
    const panels = Array.from(root.querySelectorAll("[data-project-brief]"));
    const lastBrief = panels.at(-1)?.querySelector(`.${styles.rowDetails}`);
    let frame = 0;
    let previousY = window.scrollY;
    const update = () => {
      frame = 0;
      const scrollingUp = window.scrollY < previousY;
      previousY = window.scrollY;
      if (reducedMotion.matches) return;

      const readingLine = window.innerHeight * 0.6;
      // Measure the section as if only the last brief were open so closing it
      // doesn't move the boundary used to reopen it.
      const visibleBriefHeight = panels.reduce(
        (height, panel) => height + panel.getBoundingClientRect().height,
        0,
      );
      const sectionEnd =
        section.getBoundingClientRect().bottom -
        visibleBriefHeight +
        (lastBrief?.getBoundingClientRect().height ?? 0);
      const pastEnd = sectionEnd <= Math.max(180, window.innerHeight * 0.5);
      let next: string | null = null;
      if (!pastEnd) {
        for (const trigger of triggers) {
          if (trigger.getBoundingClientRect().top > readingLine) break;
          next = trigger.dataset.projectTrigger ?? null;
        }
      }
      const leavingManualProject =
        next === null &&
        manualProject.current !== null &&
        (scrollingUp || pastEnd);
      if (next === scrollProject.current && !leavingManualProject) return;
      scrollProject.current = next;
      if (next !== null && next === manualProject.current) return;
      manualProject.current = null;
      const focusedCard = root
        .querySelector("[data-project-brief]:focus-within")
        ?.closest("article")
        ?.querySelector<HTMLButtonElement>("[data-project-trigger]");
      if (focusedCard && focusedCard.dataset.projectTrigger !== next) {
        focusedCard.focus({ preventScroll: true });
      }
      setExpanded(next);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [modal, projects]);
  if (!active)
    return (
      <p className={styles.empty}>Pronto compartiremos nuevos proyectos.</p>
    );
  const open = (index: number) => {
    origin.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelected(index);
    setScreen(0);
    setModal(true);
  };
  const close = () => {
    dialog.current?.close();
  };
  const closed = () => {
    setModal(false);
    origin.current?.focus({ preventScroll: true });
  };
  return (
    <div className={styles.explorer}>
      <div className={styles.projectIndex} ref={list}>
        {projects.map((project, i) => (
          <article className={styles.indexEntry} key={project.slug}>
            <h3 className={styles.indexTitle}>
              <button
                className={styles.rowTrigger}
                aria-label={`${expanded === project.slug ? "Cerrar resumen de" : "Ver resumen de"} ${project.name}`}
                data-project-trigger={project.slug}
                aria-expanded={expanded === project.slug}
                aria-controls={`project-detail-${project.slug}`}
                onClick={() => {
                  manualProject.current = project.slug;
                  setExpanded(expanded === project.slug ? null : project.slug);
                }}
              >
                <span className={`${styles.rowNumber} marker-number`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={styles.rowName}>
                  {project.name}
                  <span>{project.credit}</span>
                </span>
                <span className={styles.rowCategory}>
                  {project.tags[0] || project.category}
                </span>
                <span className={styles.rowExpand}>
                  <span aria-hidden="true">
                    {expanded === project.slug
                      ? "Cerrar resumen"
                      : "Ver resumen"}
                  </span>
                  <Plus size={19} aria-hidden="true" />
                </span>
              </button>
            </h3>
            <div
              id={`project-detail-${project.slug}`}
              className={styles.rowPanel}
              data-project-brief=""
              inert={expanded !== project.slug}
            >
              <div className={styles.rowPanelClip}>
                <div className={styles.rowDetails}>
                  <p>{project.description}</p>
                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className={styles.rowActions}>
                    <button onClick={() => open(i)}>
                      Ampliar proyecto
                      <Maximize2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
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
        {modal && (
          <div className={styles.dialogContent}>
            <header className={styles.dialogHeader}>
              <div>
                <span className={styles.dialogEyebrow}>PROJECT IN FOCUS</span>
                <h2 id="project-dialog-title">{active.name} — En detalle</h2>
              </div>
              <button
                onClick={close}
                className={styles.closeDialog}
                aria-label="Cerrar proyecto"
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
  return (
    <div className={styles.projectSummary}>
      <div className={styles.summaryIntro}>
        <span className={styles.summaryCredit}>{project.credit}</span>
        <h2>{project.summary || project.name}</h2>
        <p>{project.description}</p>
        <div className={styles.tags}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
      <div className={styles.summaryDetails}>
        <div>
          <span>EL RETO</span>
          <p>{project.challenge || project.description}</p>
        </div>
        <div>
          <span>LA SOLUCIÓN</span>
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
              Visitar web
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
