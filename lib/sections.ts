export type Section = "assets" | "inspiration" | "resources" | "tools";

export type CategoryConfig = {
  section: Section;   // top-level: assets / inspiration / resources / tools
  slug: string;       // URL: /{section}/{slug}
  label: string;      // Display name
  sheetKey: string;  // /api/sheets/{sheetKey} + Google Sheet tab name
  description?: string;
  seoTitle?: string;       // Page <title> tag
  seoDescription?: string; // Page meta description
  seoIntro?: string;       // Keyword-rich intro paragraph rendered on the page
};

export const CATEGORIES: CategoryConfig[] = [
  // ---------- ASSETS ----------
  {
    section: "assets",
    slug: "background",
    label: "Backgrounds",
    sheetKey: "backgrounds",
    description: "Free background images, gradients, and textures for web design.",
    seoTitle: "Best Free Background Images & Textures for Web Design",
    seoDescription: "Discover the best free background images for web design — gradient backgrounds, texture backgrounds, and SVG patterns for UI designers. Handpicked and curated by SitesforUX.",
    seoIntro: "Finding the right background can make or break a design. We've curated the best free background images, gradient backgrounds for UI design, and texture backgrounds for designers — from SVG pattern generators to high-resolution photo backgrounds, every resource here has been hand-reviewed.",
  },
  {
    section: "assets",
    slug: "colors",
    label: "Colors",
    sheetKey: "colors",
    description: "Color palette generators, schemes, and inspiration tools.",
    seoTitle: "Best Color Palette Tools & Generators for UI Design",
    seoDescription: "Discover the best color palette tools and generators for UI/UX designers. Curated color scheme resources, gradient generators, and contrast checkers — all free.",
    seoIntro: "Color is the foundation of visual design. Browse our curated collection of the best color palette tools, gradient generators, and contrast checkers — handpicked resources that help UI/UX designers create harmonious, accessible color schemes faster.",
  },
  {
    section: "assets",
    slug: "icons",
    label: "Icons",
    sheetKey: "icons",
    description: "Free SVG icon sets, libraries, and icon design systems.",
    seoTitle: "Best Free Icon Libraries for UI Design",
    seoDescription: "Discover the best free icon libraries for UI design — free SVG icon sets, open source icon libraries 2026, Figma icon libraries, and minimal icon sets for web design.",
    seoIntro: "Icons are the visual language of interfaces. We've curated the best free icon libraries for UI design — from open source SVG icon sets to Figma-ready icon libraries and minimal icon sets for web design. Every library here is production-ready and free to use.",
  },
  {
    section: "assets",
    slug: "illustrations",
    label: "Illustrations",
    sheetKey: "illustrations",
    description: "Free illustration libraries for websites and apps.",
    seoTitle: "Best Free Illustration Libraries for UI Design",
    seoDescription: "Discover the best free illustration libraries for UI — free vector illustrations for websites, illustration resources for designers, and customizable illustration packs.",
    seoIntro: "Great illustrations bring interfaces to life. Browse the best free illustration libraries for UI — from vector illustrations for websites to customizable illustration packs that integrate seamlessly with Figma, Sketch, and your design workflow.",
  },
  {
    section: "assets",
    slug: "images",
    label: "Images",
    sheetKey: "images",
    description: "Free stock photos and image resources for design projects.",
    seoTitle: "Best Free Stock Photo Resources for Designers",
    seoDescription: "Discover the best free stock photo resources for UI/UX designers — high-quality, royalty-free images for web design, app design, and creative projects.",
    seoIntro: "Stock photos don't have to look like stock photos. We've curated the best free image resources — high-quality, royalty-free photos and image libraries that actually look good in real design projects.",
  },
  {
    section: "assets",
    slug: "mockups",
    label: "Mockups",
    sheetKey: "mockups",
    description: "Free device mockups and presentation templates.",
    seoTitle: "Best Free Mockups for Designers",
    seoDescription: "Discover the best free mockups for designers — device mockups, presentation templates, and mockup generators for showcasing UI/UX design work professionally.",
    seoIntro: "Present your work like a professional. Browse our curated collection of free mockups for designers — from device mockups and browser frames to packaging mockups and scene generators, all handpicked for quality and ease of use.",
  },
  {
    section: "assets",
    slug: "typography",
    label: "Typography",
    sheetKey: "typography",
    description: "Best free fonts, font pairings, and typography tools.",
    seoTitle: "Best Free Fonts & Typography Resources for UI Design",
    seoDescription: "Discover the best free fonts for UI design — Google Fonts for designers, font pairing tools, typography resources, and free web fonts for 2026.",
    seoIntro: "Typography sets the tone of every interface. We've curated the best free fonts for UI design, font pairing tools, and typography resources — from Google Fonts recommendations to variable font libraries and type scale generators.",
  },

  // ---------- INSPIRATION ----------
  {
    section: "inspiration",
    slug: "app-design",
    label: "App Design",
    sheetKey: "app-design",
    description: "Mobile app design inspiration and UI examples.",
    seoTitle: "Best Mobile App Design Inspiration",
    seoDescription: "Discover the best mobile app design inspiration — iOS app design examples, app UI design resources, and curated mobile interface patterns for designers.",
    seoIntro: "Designing a mobile app? Get inspired by the best. We've curated top-tier mobile app design inspiration — from iOS and Android app design examples to innovative UI patterns and interaction design references.",
  },
  {
    section: "inspiration",
    slug: "visual-frameworks",
    label: "Visual Frameworks",
    sheetKey: "visual-frameworks",
    description: "Design systems, visual frameworks, and UI kits for reference.",
    seoTitle: "Best Visual Design Frameworks & Design Systems",
    seoDescription: "Discover the best visual design frameworks, design systems, and UI kits. Curated references for building consistent, scalable design systems.",
    seoIntro: "Great products are built on great systems. Browse our curated collection of visual design frameworks, open-source design systems, and UI kits — reference material for building consistent, scalable interfaces.",
  },
  {
    section: "inspiration",
    slug: "web-design",
    label: "Web Design",
    sheetKey: "web-design",
    description: "Best website design examples and landing page inspiration.",
    seoTitle: "Best Web Design Inspiration Sites & Examples 2026",
    seoDescription: "Discover the best web design inspiration sites — landing page inspiration, best designed websites 2026, and UI inspiration websites curated for designers.",
    seoIntro: "Looking for web design inspiration? Browse our curated collection of the best designed websites — from landing page inspiration and portfolio sites to SaaS interfaces and creative agency websites. Updated weekly with fresh examples.",
  },

  // ---------- RESOURCES ----------
  {
    section: "resources",
    slug: "books",
    label: "Books",
    sheetKey: "books",
    description: "Best UX design books and reading lists for designers.",
    seoTitle: "Best UX Design Books for Designers 2026",
    seoDescription: "Discover the best UX design books 2026 — UI design books for beginners, UX design learning resources, and essential reading lists for product designers.",
    seoIntro: "The best designers never stop learning. We've curated the best UX design books — from essential reads for beginners to advanced product design thinking and research methodology books that will level up your craft.",
  },
  {
    section: "resources",
    slug: "case-studies",
    label: "Case Studies",
    sheetKey: "case-studies",
    description: "UX case study examples and design process breakdowns.",
    seoTitle: "Best UX Case Studies & Design Process Examples",
    seoDescription: "Discover the best UX case studies — real design process breakdowns, portfolio case study examples, and UX research case studies from top designers and companies.",
    seoIntro: "Learn from real design work. Browse our curated collection of UX case studies — from portfolio-ready case study examples to design process breakdowns from top companies. See how real designers solve real problems.",
  },
  {
    section: "resources",
    slug: "fundamentals",
    label: "Fundamentals",
    sheetKey: "fundamentals",
    description: "Core UI/UX design principles and learning resources.",
    seoTitle: "UX Design Fundamentals & Learning Resources",
    seoDescription: "Master the fundamentals of UI/UX design — curated learning resources, design principles, UX design courses, and foundational knowledge for designers.",
    seoIntro: "Master the fundamentals before chasing trends. We've curated the best UX design learning resources — from core design principles and accessibility guidelines to interaction design patterns and information architecture basics.",
  },

  // ---------- TOOLS ----------
  {
    section: "tools",
    slug: "design",
    label: "Design Tools",
    sheetKey: "design-tools",
    description: "Best design tools and software for UI/UX designers.",
    seoTitle: "Best Design Tools for UI/UX Designers 2026",
    seoDescription: "Discover the best design tools 2026 — free design tools for UI designers, Figma alternatives, prototyping tools, and design software curated for professionals.",
    seoIntro: "The right tools make all the difference. Browse our curated collection of the best design tools for UI/UX designers — from industry-standard platforms to emerging Figma alternatives, prototyping tools, and design plugins.",
  },
  {
    section: "tools",
    slug: "development",
    label: "Development Tools",
    sheetKey: "development-tools",
    description: "Frontend development tools and design-to-code resources.",
    seoTitle: "Best Development Tools for Frontend Designers",
    seoDescription: "Discover the best development tools for frontend designers — design-to-code tools, CSS generators, and developer resources curated for design-minded developers.",
    seoIntro: "Bridge the gap between design and code. We've curated the best development tools for frontend designers — from design-to-code converters and CSS generators to animation libraries and component frameworks.",
  },
  {
    section: "tools",
    slug: "productivity",
    label: "Productivity",
    sheetKey: "productivity-tools",
    description: "Design productivity tools and workflow optimization.",
    seoTitle: "Best Productivity Tools for Designers 2026",
    seoDescription: "Discover the best design productivity tools — workflow optimization, project management for designers, file organization, and time-saving tools curated for creatives.",
    seoIntro: "Work smarter, not harder. Browse our curated collection of design productivity tools — from project management platforms and file organization tools to automation workflows and time-saving utilities built for creative professionals.",
  },
];

export function getCategoryConfig(section: string, slug: string) {
  return CATEGORIES.find(
    (c) => c.section === section && c.slug === slug
  );
}
