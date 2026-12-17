import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProjectExplorer } from "@/components/ProjectExplorer";
import { publishedProjects } from "@/content/projects";
import styles from "@/components/ProjectExplorer.module.css";
export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Descubre los proyectos de Solvex: plataformas digitales y soluciones web diseñadas para necesidades reales.",
};
export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="contenido" className="inner-page container">
        <Link href="/#proyectos" className="text-link">
          <ArrowLeft size={16} />
          Volver al inicio
        </Link>
        <div className={styles.archiveHeader}>
          <div>
            <p className="eyebrow">SELECTED WORK / SOLVEX</p>
            <h1>
              Proyectos.
              <br />
              <span className="accent">Por dentro.</span>
            </h1>
          </div>
          <p>
            Entra en cada proyecto. Navega por sus pantallas, descubre qué
            resuelve y acércate a los detalles que marcan la diferencia.
          </p>
        </div>
        <ProjectExplorer projects={publishedProjects} variant="gallery" />
      </main>
      <Footer />
    </>
  );
}
