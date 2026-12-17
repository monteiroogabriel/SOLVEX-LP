"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  X,
  LayoutGrid,
  List,
  Maximize2,
  Check,
} from "lucide-react";
import type { Project } from "@/content/projects";
import { ProjectStage } from "./ProjectStage";
import styles from "./ProjectExplorer.module.css";

export function ProjectExplorer({
  projects,
  variant = "compact",
}: {
  projects: Project[];
  variant?: "compact" | "gallery";
}) {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [mode, setMode] = useState<"gallery" | "index">("gallery");
  const [screen, setScreen] = useState(0);
  const [modal, setModal] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const origin = useRef<HTMLElement | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const active = projects[selected];
  const compact = variant === "compact";
  useEffect(() => {
    if (!modal) return;
    const element = dialog.current;
    if (!element) return;
    const trigger = origin.current;
    const source =
      trigger?.closest<HTMLElement>(
        "[data-project-stage], [data-project-preview]",
      ) ||
      trigger
        ?.closest("[data-project-explorer]")
        ?.querySelector<HTMLElement>("[data-project-preview]");
    const bounds = source?.getBoundingClientRect();
    element.style.animation = "none";
    element.showModal();
    if (bounds) {
      const target = element.getBoundingClientRect();
      element.style.setProperty(
        "--focus-x",
        `${bounds.x + bounds.width / 2 - target.x - target.width / 2}px`,
      );
      element.style.setProperty(
        "--focus-y",
        `${bounds.y + bounds.height / 2 - target.y - target.height / 2}px`,
      );
      element.style.setProperty(
        "--focus-scale",
        String(Math.max(0.3, Math.min(0.95, bounds.width / target.width))),
      );
    }
    element.style.removeProperty("animation");
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
      if (element.open) element.close();
    };
  }, [modal]);
  useEffect(() => {
    const slug = location.hash.slice(1);
    const index = projects.findIndex((project) => project.slug === slug);
    if (index >= 0) {
      setSelected(index);
      setScreen(0);
    }
  }, [projects]);
  if (!active)
    return (
      <p className={styles.empty}>Pronto compartiremos nuevos proyectos.</p>
    );
  const choose = (index: number) => {
    if (index !== selected) {
      setSelected(index);
      setScreen(0);
    }
  };
  const open = (index = selected) => {
    origin.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    choose(index);
    setModal(true);
  };
  const close = () => {
    dialog.current?.close();
  };
  const closed = () => {
    setModal(false);
    origin.current?.focus({ preventScroll: true });
  };
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (
      event.pointerType === "touch" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !preview.current
    )
      return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    preview.current.style.setProperty("--preview-x", `${x * 12}px`);
    preview.current.style.setProperty("--preview-y", `${y * 10}px`);
    preview.current.style.setProperty("--preview-rotate", `${x * 3}deg`);
  };
  const reset = () => {
    if (preview.current) {
      preview.current.style.setProperty("--preview-x", "0px");
      preview.current.style.setProperty("--preview-y", "0px");
      preview.current.style.setProperty("--preview-rotate", "0deg");
    }
  };
  const index = (
    <div className={styles.projectIndex}>
      <div className={styles.indexLegend}>
        <span>PROYECTO</span>
        <span>ENFOQUE</span>
        <span>EXPLORAR</span>
      </div>
      {projects.map((project, i) => (
        <article
          className={`${styles.indexEntry} ${selected === i ? styles.selectedEntry : ""}`}
          key={project.slug}
          onPointerEnter={() => choose(i)}
        >
          <h3 className={styles.indexTitle}>
            <button
              className={styles.rowTrigger}
              aria-label={`Explorar ${project.name}`}
              aria-expanded={expanded === project.slug}
              aria-controls={`project-detail-${variant}-${project.slug}`}
              onFocus={() => choose(i)}
              onClick={() => {
                choose(i);
                setExpanded(expanded === project.slug ? null : project.slug);
              }}
            >
              <span className={styles.rowNumber}>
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
                <Plus size={23} />
              </span>
            </button>
          </h3>
          <div
            id={`project-detail-${variant}-${project.slug}`}
            className={styles.rowDetails}
            hidden={expanded !== project.slug}
          >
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
              <Link href={`/proyectos/${project.slug}`}>
                Ver case completo
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </article>
      ))}
      <div className={styles.indexFootnote}>
        <span className={styles.statusDot} />
        <span>
          {projects.length === 1
            ? "Un proyecto real. Una mirada al detalle."
            : "Proyectos reales. Diferentes formas de avanzar."}
        </span>
        <ArrowDownRight size={18} />
      </div>
    </div>
  );
  return (
    <div
      data-project-explorer=""
      className={`${styles.explorer} ${compact ? styles.compact : styles.archive}`}
    >
      {!compact && (
        <div className={styles.archiveToolbar}>
          <span className={styles.archiveCounter}>
            {String(projects.length).padStart(2, "0")} / PROYECTOS
          </span>
          <div
            className={styles.viewToggle}
            aria-label="Presentación de proyectos"
          >
            <button
              aria-label="Vista Galería"
              aria-pressed={mode === "gallery"}
              onClick={() => setMode("gallery")}
            >
              <LayoutGrid size={16} />
              Galería
            </button>
            <button
              aria-label="Vista Índice"
              aria-pressed={mode === "index"}
              onClick={() => setMode("index")}
            >
              <List size={17} />
              Índice
            </button>
          </div>
        </div>
      )}
      {compact || mode === "index" ? (
        <div
          className={styles.indexLayout}
          onPointerMove={follow}
          onPointerLeave={reset}
        >
          {index}
          {!compact && (
            <div className={styles.previewDock} ref={preview}>
              <div className={styles.previewLabel}>
                <span>EN EL PUNTO DE MIRA</span>
                <span>0{selected + 1}</span>
              </div>
              <button
                data-project-preview=""
                className={styles.floatingPreview}
                onClick={() => open()}
                aria-label={`Ampliar ${active.name}`}
              >
                <span className={styles.previewImage} key={active.slug}>
                  {active.cover && (
                    <Image
                      src={active.cover}
                      width={1440}
                      height={1000}
                      alt={`Vista previa real de ${active.name}`}
                      sizes="(max-width:760px) 90vw, 34vw"
                    />
                  )}
                </span>
                <span className={styles.previewOverlay}>
                  <span>ENTRAR AL PROYECTO</span>
                  <ArrowUpRight size={22} />
                </span>
              </button>
              <div className={styles.previewCaption}>
                <span>{active.category}</span>
                <span>
                  VISTA REAL
                  <Check size={12} />
                </span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className={styles.galleryLayout}>
          <aside
            className={styles.galleryRail}
            aria-label="Seleccionar proyecto"
          >
            <span className={styles.railLabel}>ELIGE UNA IDEA.</span>
            {projects.map((project, i) => (
              <button
                key={project.slug}
                className={selected === i ? styles.railSelected : ""}
                aria-pressed={selected === i}
                aria-label={`Seleccionar ${project.name}`}
                onClick={() => choose(i)}
              >
                <span>0{i + 1}</span>
                <strong>{project.name}</strong>
                <ArrowUpRight size={18} />
                <small>{project.category}</small>
              </button>
            ))}
            <p>
              Cada proyecto tiene una historia.
              <br />
              Acércate para descubrirla.
            </p>
          </aside>
          <div className={styles.galleryMain}>
            <ProjectStage
              project={active}
              screenIndex={screen}
              onScreenChange={setScreen}
              onExpand={() => open()}
            />
            <ProjectSummary project={active} onExpand={() => open()} />
          </div>
        </div>
      )}
      {compact && (
        <Link href="/proyectos" className={styles.archiveCta}>
          <span>Ver todos los proyectos</span>
          <ArrowUpRight size={18} />
        </Link>
      )}
      <dialog
        ref={dialog}
        onClose={closed}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
        className={styles.dialog}
        aria-labelledby={`project-dialog-title-${variant}`}
      >
        {modal && (
          <div className={styles.dialogContent}>
            <header className={styles.dialogHeader}>
              <div>
                <span className={styles.dialogEyebrow}>PROJECT IN FOCUS</span>
                <h2 id={`project-dialog-title-${variant}`}>
                  {active.name} — En detalle
                </h2>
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
function ProjectSummary({
  project,
  onExpand,
}: {
  project: Project;
  onExpand?: () => void;
}) {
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
          <Link href={`/proyectos/${project.slug}`} className="button">
            Ver case completo
            <ArrowUpRight size={17} />
          </Link>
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
          {onExpand && (
            <button
              className={styles.detailExpand}
              onClick={onExpand}
              aria-label={`Abrir detalles de ${project.name}`}
            >
              <Maximize2 size={17} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
