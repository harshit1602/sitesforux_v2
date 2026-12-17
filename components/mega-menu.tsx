"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { NAV_SECTIONS, CATEGORIES } from "@/lib/data";
import type { Resource } from "@/lib/data";
import type { Section } from "@/lib/sections";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { getSubcategoryIcon } from "@/lib/icons";
import { CaretDownIcon } from "@phosphor-icons/react";
import { DetailsModal } from "./websitecard";

/** How many resources each section keeps in its featured rotation. */
const FEATURED_POOL_SIZE = 5;

type FeaturedPick = { resource: Resource; categoryLabel: string };
type PoolState = FeaturedPick[] | "loading" | "error";

/** Fisher–Yates shuffle (returns a new array). */
function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MegaMenu() {
  const [active, setActive] = useState<Section | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Featured rotation: per section, a pool of 5 random resources drawn from
  // the whole section (picked once per page load), and how many times the
  // panel has been opened — each open shows the next pick in the pool.
  const [pools, setPools] = useState<Partial<Record<Section, PoolState>>>({});
  const [openCounts, setOpenCounts] = useState<Partial<Record<Section, number>>>({});
  const requested = useRef(new Set<Section>());

  // Resource whose details modal is open (clicked from the featured pick)
  const [selected, setSelected] = useState<Resource | null>(null);

  const loadPool = useCallback((section: Section) => {
    if (requested.current.has(section)) return;
    requested.current.add(section);
    setPools((p) => ({ ...p, [section]: "loading" }));

    fetch(`/api/sheets/section/${section}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Record<string, Resource[]>>;
      })
      .then((bySheet) => {
        const all: FeaturedPick[] = CATEGORIES.filter((c) => c.section === section).flatMap(
          (c) => (bySheet[c.sheetKey] ?? []).map((resource) => ({ resource, categoryLabel: c.label }))
        );
        setPools((p) => ({ ...p, [section]: shuffle(all).slice(0, FEATURED_POOL_SIZE) }));
      })
      .catch((error) => {
        console.error(`MegaMenu: failed to load featured picks for "${section}"`, error);
        requested.current.delete(section); // allow a retry on the next open
        setPools((p) => ({ ...p, [section]: "error" }));
      });
  }, []);

  const toggle = useCallback(
    (s: Section) => {
      if (active === s) {
        setActive(null);
        return;
      }
      trackEvent("mega_menu_open", { section: s });
      loadPool(s);
      setOpenCounts((c) => ({ ...c, [s]: (c[s] ?? -1) + 1 }));
      setActive(s);
    },
    [active, loadPool]
  );

  /* Close on Escape or click outside */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const handleCloseModal = useCallback(() => setSelected(null), []);

  const panel = NAV_SECTIONS.find((s) => s.slug === active);

  const pool = active ? pools[active] : undefined;
  const featured =
    active && Array.isArray(pool) && pool.length > 0
      ? pool[(openCounts[active] ?? 0) % pool.length]
      : null;

  return (
    <nav ref={navRef} className="relative" aria-label="Main">
      {/* ── Trigger buttons ── */}
      <ul className="flex items-center gap-2">
        {NAV_SECTIONS.map((section) => {
          const isActive = active === section.slug;
          return (
            <li key={section.slug}>
              <button
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-regular transition-colors hover:bg-main/5",
                  isActive ? "text-white bg-main/10" : "text-white"
                )}
                onClick={() => toggle(section.slug)}
                // Start loading on hover so the pick is usually ready on click
                onMouseEnter={() => loadPool(section.slug)}
                onFocus={() => loadPool(section.slug)}
                aria-expanded={isActive}
                aria-haspopup="true"
              >
                {section.label}
                <CaretDownIcon
                  size={12}
                  weight="bold"
                  className={cn("transition-transform duration-200", isActive && "rotate-180")}
                />
              </button>
            </li>
          );
        })}
      </ul>

      {/* ── Dropdown panel ── */}
      <div
        className={cn(
          "absolute top-full left-1/2 -translate-x-1/2 pt-6 transition-all duration-200 w-[880px] flex justify-center",
          panel ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-1 pointer-events-none"
        )}
      >
        {panel && active && (
          <div className="w-full p-1 grid grid-cols-2 border border-grayborder rounded-xl bg-white shadow-2xl shadow-main/50">
            <div className="flex flex-col">
                <div className="flex flex-col gap-1 py-3 px-5">
                    <p className="text-sm font-geist font-medium text-textprimary tracking-[-0.01rem]">Browse {panel.label}</p>
                    <p className="font-geist text-xs text-graytext tracking-[-0.01rem]">{panel.description}</p>
                </div>
                <div className="p-3">
                    <div className={cn("grid gap-0", panel.columns === 2 ? "grid-cols-2" : "grid-cols-1")}>
                      {panel.subcategories.map((sub) => {
                        const Icon = getSubcategoryIcon(sub.slug);
                        return (
                          <Link
                            key={sub.slug}
                            href={`/${active}/${sub.slug}`}
                            onClick={() => {
                            trackEvent("mega_menu_click", {
                              section: active,
                              subcategory: sub.label,
                            });
                            setActive(null);
                          }}
                            className="flex gap-3 px-2 py-3 items-center w-full hover:bg-main/20 rounded-md transition-colors"
                          >
                            <Icon size={20} className="text-graytext" />
                            <p className="font-geist text-sm text-graytext">{sub.label}</p>
                          </Link>
                        );
                      })}
                    </div>
                </div>

            </div>
            <div className="flex w-full h-auto flex-col gap-1 bg-main/20 rounded-md">
                <p className="py-3 px-5 text-sm font-geist font-medium text-textprimary tracking-[-0.01rem]">Featured Resource</p>
                {featured ? (
                  <button
                    type="button"
                    onClick={() => {
                      trackEvent("mega_menu_featured_click", {
                        section: active,
                        resource_name: featured.resource.name,
                        category: featured.categoryLabel,
                      });
                      setActive(null);
                      setSelected(featured.resource);
                    }}
                    className="group relative flex-1 min-h-40 mx-3 mb-3 rounded-md overflow-hidden cursor-pointer text-left"
                    aria-label={`View details for ${featured.resource.name}`}
                  >
                    <Image
                      key={featured.resource.image}
                      src={featured.resource.image}
                      alt={featured.resource.name}
                      fill
                      sizes="440px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex flex-col px-3 py-2 bg-gradient-to-t from-black/70 to-transparent font-geist">
                      <span className="text-sm font-medium text-white leading-tight">{featured.resource.name}</span>
                      <span className="text-xs text-white/70">{featured.categoryLabel}</span>
                    </span>
                  </button>
                ) : (
                  <div
                    className={cn(
                      "flex-1 min-h-40 mx-3 mb-3 rounded-md flex items-center justify-center bg-black/5",
                      (pool === undefined || pool === "loading") && "animate-pulse"
                    )}
                  >
                    {pool === "error" || (Array.isArray(pool) && pool.length === 0) ? (
                      <p className="font-geist text-xs text-graytext">No featured pick right now.</p>
                    ) : null}
                  </div>
                )}
            </div>
          </div>
        )}
      </div>

      {/* Details modal for the featured pick — portaled to document.body */}
      {selected && <DetailsModal resource={selected} onClose={handleCloseModal} />}
    </nav>
  );
}
