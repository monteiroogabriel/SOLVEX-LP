import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProjectCaseGallery } from "@/components/ProjectCaseGallery";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { publishedProjects } from "@/content/projects";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = publishedProjects.find((p) => p.slug === slug);
  return project
    ? { title: project.name, description: project.description }
    : {};
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = publishedProjects.find((p) => p.slug === slug);
  if (!project) notFound();
  return (
    <>
      <Header />
      <main id="contenido" className="inner-page container">
        <Link href="/proyectos" className="text-link">
          <ArrowLeft size={16} />
          Volver a proyectos
        </Link>
        <p className="eyebrow">
          {project.category} / {project.credit}
        </p>
        <h1>
          {project.name}
          <span className="accent">.</span>
        </h1>
        <p className="lead">{project.description}</p>
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="button"
          >
            Visitar proyecto
            <ArrowUpRight size={18} />
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        )}
        <ProjectCaseGallery project={project} />
        <section className="case-context">
          <h2>{project.summary || project.name}</h2>
          <div>
            <h3>El reto</h3>
            <p>{project.challenge || project.description}</p>
            <h3>La solución</h3>
            <p>{project.solution || project.description}</p>
            <p>{project.credit}. Las pantallas muestran la aplicación real.</p>
            <div className="case-tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </section>
        <a className="text-link" href="/#contacto">
          ¿Construimos tu próxima idea?
          <ArrowUpRight size={18} />
        </a>
      </main>
      <Footer />
    </>
  );
}
