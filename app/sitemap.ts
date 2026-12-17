import type { MetadataRoute } from "next";
import { SITE_CONFIG, CATEGORIES } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  const routes: MetadataRoute.Sitemap = [
    // Homepage — highest priority
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
  ];

  // Group categories by section for priority differentiation
  const sectionPriority: Record<string, number> = {
    assets: 0.9,       // Most popular section
    inspiration: 0.85,
    tools: 0.85,
    resources: 0.8,
  };

  // All subcategory pages: /assets/backgrounds, /tools/design, etc.
  for (const cat of CATEGORIES) {
    routes.push({
      url: `${baseUrl}/${cat.section}/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: sectionPriority[cat.section] ?? 0.8,
    });
  }

  return routes;
}
