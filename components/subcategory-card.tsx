"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { trackEvent } from "@/lib/analytics";

export default function SubcategoryCard({
  href,
  image,
  title,
  count,
}: {
  href: string;
  image: string;
  title: string;
  count: number;
}) {
  const resourceLabel = `${count} ${count === 1 ? "Resource" : "Resources"}`;

  return (
    <Link
      href={href}
      onClick={() => trackEvent("subcategory_card_click", { title, href })}
      className="group relative w-full aspect-[2/1] rounded-2xl overflow-hidden cursor-pointer block border border-white/10 bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-main"
    >
      {/* Background image */}
      {image ? (
        <Image
          src={image}
          alt={`${title} — design resources`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-white/5 to-white/[0.02]" />
      )}

      {/* Label & count — bottom-left at rest, fades out on hover/focus */}
      <div className="absolute bottom-0 w-full flex flex-col gap-0.5 px-3 py-2 sm:px-4 sm:py-3 backdrop-blur-xs bg-gradient-to-t from-black/60 via-black/30 to-transparent transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0">
        <h3 className="text-white text-xl sm:text-2xl font-medium font-geist leading-tight">{title}</h3>
        <p className="text-white/80 text-xs sm:text-sm font-geist">
          {resourceLabel}
        </p>
      </div>

      {/* Hover/focus state — gradient fills the whole card, name + CTA centred.
          aria-hidden: the label above already names the link for screen readers,
          and the whole card is the link (no nested interactive elements). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center bg-gradient-to-t from-black/90 via-black/80 to-black/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <div className="flex flex-col items-center gap-0.5 translate-y-2 transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
          <span className="text-white text-xl sm:text-2xl font-medium font-geist leading-tight">{title}</span>
          <span className="text-white/70 text-xs sm:text-sm font-geist">{resourceLabel}</span>
        </div>
        <span className="flex items-center gap-2 px-4 py-2 rounded-lg bg-main text-white text-sm font-geist font-medium translate-y-2 transition-transform duration-300 delay-75 group-hover:translate-y-0 group-focus-visible:translate-y-0">
          Visit {title}
          <ArrowRightIcon size={14} weight="bold" />
        </span>
      </div>
    </Link>
  );
}
