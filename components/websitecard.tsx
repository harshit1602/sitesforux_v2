"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Resource } from "@/lib/data";
import { CATEGORIES } from "@/lib/sections";
import { trackEvent } from "@/lib/analytics";
import WebsiteDetails from "./websitedetails";
import type { WebsiteTag } from "./websitedetails";

// ─── Tag color cycling using your CSS variables ───
const TAG_COLORS: { bgColor: string; textColor: string }[] = [
  { bgColor: "var(--tag1)", textColor: "var(--tag1text)" },
  { bgColor: "var(--tag2)", textColor: "var(--tag2text)" },
  { bgColor: "var(--tag3)", textColor: "var(--tag3text)" },
];

function parseTags(raw: string): WebsiteTag[] {
  if (!raw || !raw.trim()) return [];
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .map((label, i) => ({
      label,
      bgColor: TAG_COLORS[i % TAG_COLORS.length].bgColor,
      textColor: TAG_COLORS[i % TAG_COLORS.length].textColor,
    }));
}

function getAvatar(submitterName: string): string {
  if (!submitterName) return "/avatar.png";
  if (submitterName.toLowerCase().trim() === "harshit goyal") {
    return "/384 (1).jpg";
  }
  return "/avatar.png";
}

// Look up the display label from CATEGORIES using the sheetKey stored in parentCategory
function getCategoryLabel(parentCategory: string): string {
  if (!parentCategory) return "";
  const match = CATEGORIES.find(
    (c) => c.sheetKey.toLowerCase() === parentCategory.toLowerCase().trim()
  );
  return match?.label ?? parentCategory;
}

/**
 * Returns an absolute http(s) URL, or null for anything else
 * (javascript:, data:, mailto:, garbage). Bare domains like
 * "example.com" from the sheet are treated as https.
 */
function toSafeUrl(raw?: string): string | null {
  const value = raw?.trim();
  if (!value) return null;
  const candidate = /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(candidate);
    return url.protocol === "http:" || url.protocol === "https:" ? candidate : null;
  } catch {
    return null;
  }
}

// ─── Modal rendered via Portal at document.body ───
// Exported so other entry points (e.g. the mega-menu's featured pick) open
// the exact same details view as a card click.
export function DetailsModal({
  resource,
  onClose,
}: {
  resource: Resource;
  onClose: () => void;
}) {
  // Lock body scroll while modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        trackEvent("modal_close", { resource_name: resource.name, method: "escape" });
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, resource.name]);

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={() => {
        trackEvent("modal_close", { resource_name: resource.name, method: "backdrop" });
        onClose();
      }}
    >
      <div onClick={(e) => e.stopPropagation()}>
        <WebsiteDetails
          imageSrc={resource.image}
          category={getCategoryLabel(resource.parentCategory)}
          title={resource.name}
          description={resource.description}
          tags={parseTags(resource.tags)}
          pricing={resource.pricing}
          submitterName={resource.submittedBy}
          submitterAvatar={getAvatar(resource.submittedBy)}
          websiteInfo={resource.goToWebsiteFor}
          isEditorsChoice={resource.isEditorsChoice}
          onVisit={() => {
            trackEvent("visit_website_click", {
              resource_name: resource.name,
              destination_url: resource.link,
              category: getCategoryLabel(resource.parentCategory),
            });
            const url = toSafeUrl(resource.link);
            if (url) window.open(url, "_blank", "noopener,noreferrer");
          }}
          onClose={() => {
            trackEvent("modal_close", { resource_name: resource.name, method: "button" });
            onClose();
          }}
        />
      </div>
    </div>,
    document.body
  );
}

// ─── WebsiteCard ───
interface WebsiteCardProps {
  href?: string;
  imageSrc: string;
  alt: string;
  className?: string;
  resource?: Resource;
}

export default function WebsiteCard({ href, imageSrc, alt, className, resource }: WebsiteCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Security: only render URL bar for http(s) URLs — blocks javascript:/data: links
  // (shows the link exactly as written in the sheet)
  const safeHref = toSafeUrl(href) ? href!.trim() : null;

  const handleCardClick = () => {
    if (resource) {
      trackEvent("card_click", {
        resource_name: resource.name,
        category: getCategoryLabel(resource.parentCategory),
      });
      trackEvent("modal_open", {
        resource_name: resource.name,
        category: getCategoryLabel(resource.parentCategory),
      });
      setIsModalOpen(true);
    }
  };

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  return (
    <>
      <div
        onClick={handleCardClick}
        className={cn(
          "relative rounded-xl bg-[#2c2c2a]/90 flex flex-col border border-grayborder overflow-hidden w-full max-w-[480px] flex-shrink-0",
          resource && "cursor-pointer",
          className
        )}
      >
        {/* ── Browser chrome bar ── */}
        <div className="px-3 py-3 flex items-center gap-4">
          {/* Traffic lights */}
          <div className="flex gap-1.5">
            <div className="h-2 w-2 rounded-full bg-[#DB5644]" />
            <div className="h-2 w-2 rounded-full bg-[#F1C755]" />
            <div className="h-2 w-2 rounded-full bg-[#7CB663]" />
          </div>

          {/* URL bar */}
          {safeHref && (
            <div className="flex items-center justify-center p-1 bg-light w-full rounded-sm text-sm font-geist text-textprimary font-medium">
              {safeHref}
            </div>
          )}
        </div>

        {/* ── Screenshot ── */}
        <div className="relative w-full aspect-[2/1] overflow-hidden">
          <Image
            src={imageSrc}
            alt={alt}
            className="object-cover"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            loading="lazy"
          />
        </div>
      </div>

      {/* Modal portaled to document.body — breaks out of marquee transforms */}
      {isModalOpen && resource && (
        <DetailsModal resource={resource} onClose={handleCloseModal} />
      )}
    </>
  );
}
