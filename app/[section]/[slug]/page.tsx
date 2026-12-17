import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { CATEGORIES, getCategoryConfig, getResources, SITE_CONFIG, SECTION_META } from "@/lib/data";
import type { Resource, Section } from "@/lib/data";
import WebsiteCard from "@/components/websitecard";
import TrackPageView from "@/components/track-page-view";
import CategoryIntro from "@/components/category-intro";
import Footer from "@/components/footer";

// ── Generate all valid [section]/[slug] combos at build time ──
export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    section: cat.section,
    slug: cat.slug,
  }));
}

// ── Dynamic metadata per subcategory page ──
export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}): Promise<Metadata> {
  const { section, slug } = await params;
  const config = getCategoryConfig(section, slug);
  if (!config) return {};

  const sectionLabel = SECTION_META[section as Section]?.label ?? section;

  const title = config.seoTitle
    ?? `Best Free ${config.label} for UI/UX Designers 2026`;
  const description = config.seoDescription
    ?? `Discover the best ${config.label.toLowerCase()} for UI/UX designers and developers. Handpicked and curated by ${SITE_CONFIG.name}.`;

  const pageKeywords = [
    config.label.toLowerCase(),
    `free ${config.label.toLowerCase()}`,
    `${config.label.toLowerCase()} for designers`,
    `best ${config.label.toLowerCase()} 2026`,
    `UI ${config.label.toLowerCase()}`,
    `UX ${config.label.toLowerCase()}`,
    `${sectionLabel.toLowerCase()} for designers`,
    ...SITE_CONFIG.keywords.slice(0, 5),
  ];

  return {
    title,
    description,
    keywords: pageKeywords,
    alternates: { canonical: `${SITE_CONFIG.url}/${section}/${slug}` },
    openGraph: {
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      url: `${SITE_CONFIG.url}/${section}/${slug}`,
      type: "website",
      siteName: SITE_CONFIG.name,
      images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_CONFIG.name}`,
      description,
      site: SITE_CONFIG.twitterHandle,
      creator: SITE_CONFIG.twitterHandle,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
  };
}

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}) {
  const { section, slug } = await params;
  const config = getCategoryConfig(section, slug);
  if (!config) notFound();

  // Render per request (live Sheet data); outside the try/catch on purpose
  await connection();

  let resources: Resource[] = [];
  try {
    resources = await getResources(config.sheetKey);
  } catch (error) {
    console.error(`SubcategoryPage: failed to load "${config.sheetKey}"`, error);
  }

  const pageTitle = config.seoTitle
    ?? `Best Free ${config.label} for UI/UX Designers`;
  const pageDescription = config.seoDescription
    ?? `Discover the best ${config.label.toLowerCase()} for UI/UX designers and developers. Handpicked and curated by ${SITE_CONFIG.name}.`;

  // JSON-LD — CollectionPage + ItemList
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${pageTitle} | ${SITE_CONFIG.name}`,
    description: pageDescription,
    url: `${SITE_CONFIG.url}/${section}/${slug}`,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    numberOfItems: resources.length,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: resources.length,
      itemListElement: resources.slice(0, 30).map((resource, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: resource.name,
        url: resource.link,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main-content" className="min-h-screen bg-background flex flex-col items-center font-geist">
        <TrackPageView
          eventName="category_page_view"
          params={{
            section,
            slug,
            category_label: config.label,
            resource_count: resources.length,
          }}
        />
        {/* ── Header ──
            The keyword-rich SEO title stays the <h1> (small line on top);
            the subcategory name is the big visual title under it. */}
        <section className="w-full flex flex-col gap-6 md:grid md:grid-cols-2 md:items-end md:gap-12 px-4 pt-24 pb-10 sm:px-8 sm:pt-28 sm:pb-12 lg:px-18 lg:pt-32">
          {/* Left — SEO line + big name */}
          <div className="flex flex-col items-start gap-3 sm:gap-4">
            <h1 className="text-xs sm:text-sm font-semibold text-main uppercase tracking-wider">
              {pageTitle}
            </h1>
            <p className="text-4xl sm:text-5xl lg:text-6xl text-white font-bold leading-none tracking-tight">
              {config.label}
            </p>
          </div>

          {/* Right — SEO copy, two lines with "Read more"; full text stays in the HTML */}
          <div className="md:justify-self-end md:max-w-md lg:max-w-lg">
            <CategoryIntro
              category={config.label}
              paragraphs={[config.seoIntro, pageDescription].filter(
                (text): text is string => Boolean(text)
              )}
            />
          </div>
        </section>

        {/* ── Resources grid ── */}
        <section className="w-full px-4 sm:px-8 lg:px-18 pb-16 sm:pb-24">
          {resources.length === 0 ? (
            <p className="text-base text-white/40 text-center py-16">
              No resources found in this category yet. Check back soon!
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
              {resources.map((resource) => (
                <WebsiteCard
                  key={resource.id}
                  href={resource.link}
                  imageSrc={resource.image}
                  alt={`${resource.name} — free ${config.label.toLowerCase()} resource for UI/UX designers`}
                  resource={resource}
                />
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
