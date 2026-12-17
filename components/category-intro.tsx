"use client";

import { useId, useState } from "react";
import { CaretDownIcon } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

/**
 * SEO copy for a subcategory page, collapsed to two lines behind "Read more".
 * All paragraphs are always rendered into the HTML (only visually hidden
 * while collapsed) so search engines still index the full text.
 */
export default function CategoryIntro({
  paragraphs,
  category,
}: {
  paragraphs: string[];
  category: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();

  if (paragraphs.length === 0) return null;

  return (
    // Right-aligned from md up (header's right column); left-aligned when stacked on mobile
    <div className="flex flex-col items-start md:items-end md:text-right gap-2 max-w-3xl">
      <div id={contentId} className="flex flex-col gap-3">
        {paragraphs.map((text, i) => (
          <p
            key={i}
            className={cn(
              "text-sm sm:text-base text-white/60 leading-relaxed",
              !expanded && (i === 0 ? "line-clamp-2" : "hidden")
            )}
          >
            {text}
          </p>
        ))}
      </div>
      <button
        type="button"
        onClick={() => {
          const next = !expanded;
          setExpanded(next);
          if (next) trackEvent("category_intro_expand", { category });
        }}
        aria-expanded={expanded}
        aria-controls={contentId}
        className="flex items-center gap-1 text-sm font-medium text-main hover:text-white transition-colors cursor-pointer"
      >
        {expanded ? "Show less" : "Read more"}
        <CaretDownIcon
          size={12}
          weight="bold"
          className={cn("transition-transform duration-200", expanded && "rotate-180")}
        />
      </button>
    </div>
  );
}
