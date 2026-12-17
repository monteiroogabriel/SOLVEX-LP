import { permanentRedirect } from "next/navigation";
import { publishedProjects } from "@/content/projects";

export function generateStaticParams() {
  return publishedProjects.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export default function ProjectPage() {
  permanentRedirect("/#proyectos");
}
