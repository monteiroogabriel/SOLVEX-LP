import { notFound, redirect } from "next/navigation";
import { publishedProjects } from "@/content/projects";
import { pageLocale } from "@/lib/page-locale";

type Props = { params: Promise<{ locale: string; slug: string }> };

export default async function ProjectPage({ params }: Props) {
  const locale = await pageLocale(params);
  const { slug } = await params;
  if (!publishedProjects.some((project) => project.slug === slug)) notFound();
  redirect(`/${locale}/proyectos?proyecto=${encodeURIComponent(slug)}`);
}
