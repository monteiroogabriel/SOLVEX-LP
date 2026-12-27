import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import {
  featuredProjectsFor,
  homeProjects,
  projectsFor,
  publishedProjects,
} from "@/content/projects";
import { translator } from "@/content/translator";
import { projectWhatsAppHref } from "@/lib/contact";
import { projectsLanguageAlternates } from "@/lib/locale";
import { pageLocale, type LocalePageProps } from "@/lib/page-locale";
import styles from "./projects.module.css";

const introduction =
  "Entra en cada proyecto, recorre sus pantallas y descubre qué resuelve.";

export async function generateMetadata({
  params,
}: LocalePageProps): Promise<Metadata> {
  const locale = await pageLocale(params);
  const t = translator(locale);
  return {
    title: t("Proyectos"),
    description: t(introduction),
    alternates: {
      canonical: `/${locale}/proyectos`,
      languages: projectsLanguageAlternates,
    },
  };
}

type Props = LocalePageProps & {
  searchParams: Promise<{ proyecto?: string | string[] }>;
};

export default async function ProjectsPage({ params, searchParams }: Props) {
  const locale = await pageLocale(params);
  const { proyecto } = await searchParams;
  const t = translator(locale);
  const projects = [
    ...featuredProjectsFor(locale),
    ...projectsFor(
      locale,
      publishedProjects.filter(
        (project) => !homeProjects.includes(project.slug),
      ),
    ),
  ];
  return (
    <div className={styles.page}>
      <Header portfolio />
      <main id="contenido">
        <div className={styles.container}>
          <div className={styles.intro}>
            <h1>
              {t("Proyectos.")}
              <span>{t("Por dentro.")}</span>
            </h1>
            <p>{t(introduction)}</p>
          </div>
          <ProjectExplorer
            projects={projects}
            layout="portfolio"
            initialProject={typeof proyecto === "string" ? proyecto : undefined}
          />
        </div>
        <section
          className={styles.contact}
          aria-labelledby="project-contact-title"
        >
          <div className={`${styles.container} ${styles.contactInner}`}>
            <h2 id="project-contact-title">
              {t("¿Tienes una idea?")}
              <span>{t("Hablemos.")}</span>
            </h2>
            <div>
              <p>
                {t(
                  "Cuéntanos qué necesitas y exploremos juntos cómo hacerlo realidad.",
                )}
              </p>
              <div className={styles.contactActions}>
                <a className="button" href={`/${locale}#contacto`}>
                  {t("Ir al formulario")}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a
                  className="button"
                  href={projectWhatsAppHref(
                    t(
                      "Hola, he visto la web de Solvex y quiero hablar sobre un proyecto.",
                    ),
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Falar pelo WhatsApp")}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} portfolio />
    </div>
  );
}
