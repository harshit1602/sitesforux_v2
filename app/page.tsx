import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/data";
import Hero from "@/components/hero";
import Subcategories from "@/components/subcategories";
import EditorsChoice from "@/components/editorschoice";
import WeeklyDrop from "@/components/weeklyupdates";
import ProblemsCombined from "@/components/problemscomined";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Curated UI/UX Design Resources, Tools & Assets`,
  description:
    "Discover the best free and premium UI/UX design resources, tools, assets, and inspiration. SitesforUX is a handpicked library for designers and developers — backgrounds, icons, mockups, typography, and more.",
  keywords: [...SITE_CONFIG.keywords],
  alternates: { canonical: SITE_CONFIG.url },
  openGraph: {
    title: `${SITE_CONFIG.name} — Curated UI/UX Design Resources, Tools & Assets`,
    description:
      "Discover the best free and premium UI/UX design resources, tools, assets, and inspiration. SitesforUX is a handpicked library for designers and developers.",
    url: SITE_CONFIG.url,
    type: "website",
    siteName: SITE_CONFIG.name,
    images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — Curated UI/UX Design Resources, Tools & Assets`,
    description:
      "Discover the best free and premium UI/UX design resources, tools, assets, and inspiration.",
    site: SITE_CONFIG.twitterHandle,
    creator: SITE_CONFIG.twitterHandle,
  },
};

// Homepage-specific JSON-LD: Organization + WebSite + ItemList
const homepageJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/favicon.ico`,
    description: SITE_CONFIG.description,
    sameAs: [
      `https://twitter.com/${SITE_CONFIG.twitterHandle.replace("@", "")}`,
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Design Resource Categories",
    description: "Browse curated UI/UX design resources by category",
    numberOfItems: 4,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Design Assets",
        url: `${SITE_CONFIG.url}/assets/background`,
        description: "Icons, fonts, mockups and everything you need to build stunning interfaces.",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Design Inspiration",
        url: `${SITE_CONFIG.url}/inspiration/web-design`,
        description: "The best web and app designs, curated to spark your next big idea.",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Design Resources",
        url: `${SITE_CONFIG.url}/resources/books`,
        description: "Books, case studies and fundamentals to sharpen your design thinking.",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Design Tools",
        url: `${SITE_CONFIG.url}/tools/design`,
        description: "Handpicked design and development tools to make your workflow faster.",
      },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      {homepageJsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <main id="main-content" className="flex flex-col">
        <Hero />
        <ProblemsCombined />
        <EditorsChoice />
        <WeeklyDrop />
        <Subcategories />
        <Footer />
      </main>
    </>
  );
}