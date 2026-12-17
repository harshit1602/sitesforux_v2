import { cache } from "react";
import { CATEGORIES, getCategoryConfig } from "./sections";
import type { Section } from "./sections";
import { getApiBaseUrl, PUBLIC_SITE_URL } from "./site-url";

export { CATEGORIES, getCategoryConfig };
export type { Section };

// ─── Resource type (matches your Google Sheet columns A–M) ───
export type Resource = {
  id: number;
  image: string;
  name: string;
  link: string;
  isEditorsChoice: boolean;
  isCategoryAvailable: boolean;
  category: string;
  tags: string;
  pricing: string;
  submittedBy: string;
  goToWebsiteFor: string;
  description: string;
  parentCategory: string;
};

// ─── Fetch resources from your existing API route ────────────
export async function getResources(sheetKey: string): Promise<Resource[]> {
  const res = await fetch(`${getApiBaseUrl()}/api/sheets/${sheetKey}`, {
    cache: "no-store",
  });

  if (!res.ok)
    throw new Error(`Failed to fetch "${sheetKey}" — ${res.status}`);

  return res.json();
}

// ─── Fetch resource counts (live — re-fetched on every request by design) ───
// Wrapped in React's cache() so the homepage sections that need counts
// (Problems cards + All Subcategories) share one fetch per request.
export const getResourceCounts = cache(
  async (): Promise<Record<string, number>> => {
    const res = await fetch(`${getApiBaseUrl()}/api/sheets/counts`, {
      cache: "no-store",
    });

    if (!res.ok)
      throw new Error(`Failed to fetch resource counts — ${res.status}`);

    return res.json();
  }
);

// ─── Nav structure derived from CATEGORIES ───────────────────
export type NavSection = {
  label: string;
  slug: Section;
  description: string;
  columns: number;
  subcategories: { label: string; slug: string; description?: string }[];
};

export const SECTION_META: Record<
  Section,
  { label: string; description: string; columns: number }
> = {
  assets: {
    label: "Assets",
    description: "The raw material every designer needs.",
    columns: 2,
  },
  inspiration: {
    label: "Inspiration",
    description: "Fuel your next project with real design examples.",
    columns: 1,
  },
  resources: {
    label: "Resources",
    description: "Sharpen your craft with structured learning.",
    columns: 1,
  },
  tools: {
    label: "Tools",
    description: "The software and utilities designers rely on.",
    columns: 2,
  },
};

export const SECTIONS: Section[] = ["assets", "inspiration", "resources", "tools"];

export const NAV_SECTIONS: NavSection[] = SECTIONS.map((section) => ({
  ...SECTION_META[section],
  slug: section,
  subcategories: CATEGORIES.filter((c) => c.section === section).map((c) => ({
    label: c.label,
    slug: c.slug,
    description: c.description,
  })),
}));

export const SITE_CONFIG = {
  name: "SitesforUX",
  tagline: "Curated UI/UX Design Resources, Tools & Assets",
  description:
    "Discover the best free and premium UI/UX design resources, tools, assets, and inspiration. SitesforUX is a handpicked library for designers and developers.",
  url: PUBLIC_SITE_URL,
  locale: "en_US",
  twitterHandle: "@sitesforux",
  ogImage: "/og-default.jpg",
  keywords: [
    // Primary keywords
    "design resources",
    "UI design resources",
    "UX design resources",
    "free design resources",
    "curated design resources",
    "design tools for designers",
    "web design resources",
    // Secondary keywords
    "design inspiration websites",
    "UI inspiration sites",
    "best design tools 2026",
    "free UI resources",
    "design assets free download",
    "UX tools for designers",
    "design resources for developers",
    "frontend design resources",
    "product design resources",
    "design resource library",
    // Content gap keywords
    "free design resources for beginners",
    "design resources for freelancers",
    "best resources for UX designers 2026",
    "design tools for frontend developers",
    "curated design inspiration 2026",
  ],
} as const;