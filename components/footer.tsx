import Link from "next/link";
import { CATEGORIES } from "@/lib/data";
import type { Section } from "@/lib/data";
import NewsletterForm from "./newsletter-form";

const SECTION_ORDER: Section[] = ["assets", "inspiration", "resources", "tools"];

const SECTION_LABELS: Record<Section, string> = {
  assets: "Assets",
  inspiration: "Inspiration",
  resources: "Resources",
  tools: "Tools",
};

export default function Footer() {
  const grouped = SECTION_ORDER.map((section) => ({
    section,
    label: SECTION_LABELS[section],
    categories: CATEGORIES.filter((c) => c.section === section),
  }));

  return (
    <footer className="w-full bg-card-surface border-t border-white/10 font-geist">
      <div className="w-full flex flex-col px-4 sm:px-8 lg:px-18 py-10 sm:py-16">
        {/* ── Brand + newsletter ── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-white/10">
          {/* Logo — same wordmark as the navbar */}
          <Link href="/" className="flex items-baseline w-fit" title="SitesforUX — Curated UI/UX Design Resources">
            <span className="text-3xl text-main font-bagel">Sites</span>
            <span className="text-3xl font-medium text-white leading-none">for</span>
            <span className="text-3xl text-main font-bagel">UX</span>
          </Link>

          <div className="flex flex-col gap-3 w-full md:max-w-md">
            <p className="text-sm font-semibold text-white uppercase tracking-wider">
              Subscribe to our newsletter
            </p>
            <NewsletterForm variant="dark" location="footer" />
          </div>
        </div>

        {/* ── Link columns ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 mb-10 sm:mb-16">
          {grouped.map(({ section, label, categories }) => (
            <nav key={section} aria-label={`${label} links`}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {label}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/${section}/${cat.slug}`}
                      className="text-sm text-white/50 hover:text-main transition-colors"
                    >
                      {cat.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="pt-8 border-t border-white/10">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} SitesforUX. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
