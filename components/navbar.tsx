"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  PlusIcon,
  ListIcon,
  XIcon,
  EnvelopeSimpleIcon,
  CaretDownIcon,
} from "@phosphor-icons/react";
import MegaMenu from "./mega-menu";
import SubmitModal from "./submitmodal";
import NewsletterModal from "./newslettermodal";
import { NAV_SECTIONS } from "@/lib/data";
import { trackEvent } from "@/lib/analytics";
import { getSubcategoryIcon } from "@/lib/icons";

export default function Navbar() {
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  // Close drawer on route change (adjusting state during render,
  // instead of in an effect, avoids an extra render pass)
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsDrawerOpen(false);
    setExpandedSection(null);
  }

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  const toggleDrawer = useCallback(() => {
    setIsDrawerOpen((prev) => {
      const next = !prev;
      if (next) trackEvent("mobile_menu_open");
      return next;
    });
  }, []);

  const toggleAccordion = useCallback((slug: string) => {
    setExpandedSection((prev) => (prev === slug ? null : slug));
  }, []);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 font-geist" role="banner">
        <div className="bg-card-surface">
          <div className="w-full h-auto py-3 flex items-center justify-between px-4 sm:px-6 lg:px-8">

            {/* Left — Logo */}
            <Link href="/" className="flex items-baseline" title="SitesforUX — Curated UI/UX Design Resources">
              <span className="text-2xl text-main font-bagel">Sites</span>
              <span className="text-2xl font-medium text-white leading-none">for</span>
              <span className="text-2xl text-main font-bagel">UX</span>
            </Link>

            {/* Center — Mega Menu (desktop only) */}
            <div className="hidden lg:flex">
              <MegaMenu />
            </div>

            {/* Right — Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => {
                  trackEvent("navbar_submit_click");
                  setIsSubmitOpen(true);
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-geist text-sm font-medium text-white border border-white/[0.08] hover:border-white/[0.14] hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                <PlusIcon size={14} weight="bold" />
                Submit
              </button>
              <button
                onClick={() => {
                  trackEvent("navbar_newsletter_click");
                  setIsNewsletterOpen(true);
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg font-geist text-sm font-medium text-white border border-white/[0.08] hover:border-white/[0.14] hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                <EnvelopeSimpleIcon size={14} weight="bold" />
                Newsletter
              </button>

              {/* Hamburger / Close — visible below lg */}
              <button
                onClick={toggleDrawer}
                className="lg:hidden flex items-center justify-center size-9 rounded-lg text-white hover:text-white hover:bg-white/[0.04] transition-colors"
                aria-label={isDrawerOpen ? "Close menu" : "Open menu"}
                aria-expanded={isDrawerOpen}
              >
                {isDrawerOpen ? (
                  <XIcon size={20} weight="bold" />
                ) : (
                  <ListIcon size={20} weight="bold" />
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ── Mobile Drawer Overlay ── */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* ── Mobile Drawer Panel ── */}
      <aside
        className={`fixed top-0 right-0 z-[45] h-full w-[85vw] max-w-[380px] bg-card-surface border-l border-white/10 flex flex-col transition-transform duration-300 ease-out lg:hidden ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <span className="text-sm font-semibold text-white uppercase tracking-wider">Menu</span>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="flex items-center justify-center size-8 rounded-lg text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
            aria-label="Close menu"
          >
            <XIcon size={18} weight="bold" />
          </button>
        </div>

        {/* Scrollable nav content */}
        <nav className="flex-1 overflow-y-auto py-4 px-3" aria-label="Mobile navigation">
          {NAV_SECTIONS.map((section) => {
            const isExpanded = expandedSection === section.slug;
            return (
              <div key={section.slug} className="mb-1">
                {/* Accordion trigger */}
                <button
                  onClick={() => toggleAccordion(section.slug)}
                  className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium text-white hover:bg-white/[0.06] transition-colors"
                  aria-expanded={isExpanded}
                >
                  <span>{section.label}</span>
                  <CaretDownIcon
                    size={14}
                    weight="bold"
                    className={`text-white/40 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                  />
                </button>

                {/* Accordion content */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-out ${
                    isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pl-2 pb-2">
                    {/* Section description */}
                    <p className="px-3 py-1.5 text-xs text-white/30">{section.description}</p>

                    {/* Subcategory links */}
                    {section.subcategories.map((sub) => {
                      const Icon = getSubcategoryIcon(sub.slug);
                      return (
                        <Link
                          key={sub.slug}
                          href={`/${section.slug}/${sub.slug}`}
                          onClick={() => {
                            trackEvent("mobile_menu_click", {
                              section: section.slug,
                              subcategory: sub.label,
                            });
                          }}
                          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/[0.06] transition-colors"
                        >
                          <Icon size={16} className="text-main shrink-0" />
                          <span>{sub.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Drawer footer — action buttons (visible on mobile where navbar buttons are hidden) */}
        <div className="border-t border-white/10 p-4 flex flex-col gap-2 sm:hidden">
          <button
            onClick={() => {
              trackEvent("mobile_drawer_submit_click");
              setIsDrawerOpen(false);
              setIsSubmitOpen(true);
            }}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-white border border-white/[0.1] hover:bg-white/[0.06] transition-colors"
          >
            <PlusIcon size={14} weight="bold" />
            Submit a Resource
          </button>
          <button
            onClick={() => {
              trackEvent("mobile_drawer_newsletter_click");
              setIsDrawerOpen(false);
              setIsNewsletterOpen(true);
            }}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg text-sm font-medium text-main border border-main/20 hover:bg-main/10 transition-colors"
          >
            <EnvelopeSimpleIcon size={14} weight="bold" />
            Newsletter
          </button>
        </div>
      </aside>

      {/* Modals — rendered outside header to avoid z-index/overflow issues */}
      <SubmitModal isOpen={isSubmitOpen} onClose={() => setIsSubmitOpen(false)} />
      <NewsletterModal isOpen={isNewsletterOpen} onClose={() => setIsNewsletterOpen(false)} />
    </>
  );
}
