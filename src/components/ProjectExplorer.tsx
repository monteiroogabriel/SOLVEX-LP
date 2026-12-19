"use client";
import { translator } from "@/content/translator";
import { useLocale } from "@/lib/locale-context";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus, X, Maximize2, Check } from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectStage } from "./ProjectStage";
import styles from "./ProjectExplorer.module.css";

export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const locale = useLocale();
  const t = translator(locale);
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const [screen, setScreen] = useState(0);
  const [modal, setModal] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLElement | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const scrollCount = useRef(0);
  const manualProjects = useRef(new Map<string, boolean>());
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
    const rows = Array.from(
      root.querySelectorAll<HTMLButtonElement>("[data-project-trigger]"),
    ).map((trigger) => {
      const panel = trigger
        .closest("article")
        ?.querySelector("[data-project-brief]");
      return {
        slug: trigger.dataset.projectTrigger!,
        trigger,
        panel,
        details: panel?.querySelector(`.${styles.rowDetails}`),
      };
    });
    const section = root.closest("section") ?? root;
    let frame = 0;
    let previousY = window.scrollY;
    let exitedAtBottom = false;
    let boundaryObserver: ResizeObserver | null = null;
    let boundaryTarget: number | null = null;
    const stopCompensating = () => {
      boundaryObserver?.disconnect();
      boundaryObserver = null;
      boundaryTarget = null;
    };
    const preserveSectionBoundary = (visibleHeight: number, target: number) => {
      stopCompensating();
      let previousHeight = Math.round(visibleHeight);
      const targetHeight = Math.round(target);
      const opening = targetHeight > previousHeight;
      boundaryTarget = targetHeight;
      boundaryObserver = new ResizeObserver(() => {
        const height = Math.round(
          rows.reduce(
            (total, { panel }) =>
              total + (panel?.getBoundingClientRect().height ?? 0),
            0,
          ),
        );
        if (height !== previousHeight) {
          // Keep the following section in place as the briefs change height.
          const before = window.scrollY;
          window.scrollBy({
            top: height - previousHeight,
            behavior: "instant",
          });
          previousY += window.scrollY - before;
        }
        previousHeight = height;
        if (opening ? height >= targetHeight : height <= targetHeight) {
          stopCompensating();
        }
      });
      boundaryObserver.observe(root);
    };
    const update = () => {
      frame = 0;
      const scrollingUp = window.scrollY < previousY;
      previousY = window.scrollY;
      if (reducedMotion.matches) return;

      const viewport = window.innerHeight;
      const firstReadingLine = viewport * 0.6;
      const nextReadingLine = firstReadingLine + Math.min(viewport * 0.15, 120);
      const measurements = rows.map(({ panel, details }) => ({
        visible: panel?.getBoundingClientRect().height ?? 0,
        full: details?.getBoundingClientRect().height ?? 0,
      }));
      const visibleHeight = measurements.reduce(
        (height, { visible }) => height + visible,
        0,
      );
      const fullHeight = measurements.reduce(
        (height, { full }) => height + full,
        0,
      );
      const bottom = section.getBoundingClientRect().bottom;
      // Use the fully open height so closing the briefs keeps the exit point stable.
      const openBottom = bottom + fullHeight - visibleHeight;
      const restoringAtBoundary =
        boundaryTarget !== null && boundaryTarget > visibleHeight;
      const exitLine = Math.max(180, viewport * 0.5);
      // Reenter at the visible boundary when scrolling back from below.
      const pastEnd = exitedAtBottom
        ? !scrollingUp || bottom <= exitLine + 24
        : bottom <= 0 ||
          (restoringAtBoundary ? bottom : openBottom) <= exitLine;
      const returningNearEnd =
        exitedAtBottom && !pastEnd && bottom <= nextReadingLine;
      if (exitedAtBottom && !pastEnd) stopCompensating();
      exitedAtBottom = pastEnd;
      const overrides = manualProjects.current;
      const previousCount = scrollCount.current;
      let nextCount = 0;
      let offset =
        returningNearEnd || restoringAtBoundary ? bottom - openBottom : 0;
      if (!pastEnd) {
        for (const [index, { slug, trigger }] of rows.entries()) {
          const readingLine = index === 0 ? firstReadingLine : nextReadingLine;
          if (trigger.getBoundingClientRect().top + offset > readingLine) break;
          nextCount++;
          const { full, visible } = measurements[index];
          const willOpen =
            index >= previousCount || overrides.get(slug) !== false;
          // Account for earlier briefs still transitioning to their new height.
          offset += (willOpen ? full : 0) - visible;
        }
      }
      const leaving = pastEnd || (scrollingUp && nextCount === 0);
      if (nextCount === previousCount && !(leaving && overrides.size)) return;
      if (pastEnd && visibleHeight > 0) {
        preserveSectionBoundary(visibleHeight, 0);
      } else if (returningNearEnd && nextCount === rows.length) {
        preserveSectionBoundary(visibleHeight, fullHeight);
      }
      scrollCount.current = nextCount;
      if (leaving) {
        overrides.clear();
      } else {
        for (const { slug } of rows.slice(
          Math.min(previousCount, nextCount),
          Math.max(previousCount, nextCount),
        )) {
          overrides.delete(slug);
        }
      }
      const next = new Set(
        rows
          .filter(({ slug }, index) => overrides.get(slug) ?? index < nextCount)
          .map(({ slug }) => slug),
      );
      const focusedCard = root
        .querySelector("[data-project-brief]:focus-within")
        ?.closest("article")
        ?.querySelector<HTMLButtonElement>("[data-project-trigger]");
      if (focusedCard && !next.has(focusedCard.dataset.projectTrigger ?? "")) {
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
      stopCompensating();
    };
  }, [modal, projects]);
  if (!active)
    return (
      <p className={styles.empty}>
        {t("Pronto compartiremos nuevos proyectos.")}
      </p>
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
        {projects.map((project, i) => {
          const isExpanded = expanded.has(project.slug);
          return (
            <article className={styles.indexEntry} key={project.slug}>
              <h3 className={styles.indexTitle}>
                <button
                  className={styles.rowTrigger}
                  aria-label={`${isExpanded ? t("Cerrar resumen de") : t("Ver resumen de")} ${project.name}`}
                  data-project-trigger={project.slug}
                  aria-expanded={isExpanded}
                  aria-controls={`project-detail-${project.slug}`}
                  onClick={() => {
                    manualProjects.current.set(project.slug, !isExpanded);
                    setExpanded((current) => {
                      const next = new Set(current);
                      if (isExpanded) next.delete(project.slug);
                      else next.add(project.slug);
                      return next;
                    });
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
                      {isExpanded ? t("Cerrar resumen") : t("Ver resumen")}
                    </span>
                    <Plus size={19} aria-hidden="true" />
                  </span>
                </button>
              </h3>
              <div
                id={`project-detail-${project.slug}`}
                className={styles.rowPanel}
                data-project-brief=""
                inert={!isExpanded}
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
                        {t("Ampliar proyecto")}
                        <Maximize2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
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
        {modal && (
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
