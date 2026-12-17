import type { MetadataRoute } from "next";
import { publishedProjects } from "@/content/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL?.replace(/\/$/, "");
  if (!base) return [];
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/proyectos`, changeFrequency: "monthly", priority: 0.8 },
    ...publishedProjects.map((project) => ({
      url: `${base}/proyectos/${project.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
