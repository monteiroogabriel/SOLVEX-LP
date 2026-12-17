import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.SITE_URL?.replace(/\/$/, "");
  if (!base) return [];
  return [{ url: base, changeFrequency: "monthly", priority: 1 }];
}
