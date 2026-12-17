// Server component — section totals come from the live counts API
import Image, { type StaticImageData } from "next/image";
import { connection } from "next/server";
import {
  BookmarkSimpleIcon,
  HourglassIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react/dist/ssr";
import { CATEGORIES, getResourceCounts } from "@/lib/data";
import type { Section } from "@/lib/data";
import TrackedSection from "./tracked-section";
import uicolors from "@/public/uicolors.jpg";
import httpster from "@/public/httpster.jpg";
import growth from "@/public/growth.jpg";
import spline from "@/public/spline.jpg";

type CategoryCardData = {
  id: Section;
  eyebrow: string;
  title: string;
  description: string;
  image: StaticImageData;
};

const CATEGORIES_DATA: CategoryCardData[] = [
  {
    id: "assets",
    eyebrow: "Raw Materials",
    title: "Assets",
    description:
      "Icons, fonts, mockups and everything you need to build stunning interfaces.",
    image: uicolors,
  },
  {
    id: "inspiration",
    eyebrow: "Get Inspired",
    title: "Inspiration",
    description:
      "The best web and app designs, curated to spark your next big idea.",
    image: httpster,
  },
  {
    id: "resources",
    eyebrow: "Level Up",
    title: "Resources",
    description:
      "Books, case studies and fundamentals to sharpen your design thinking.",
    image: growth,
  },
  {
    id: "tools",
    eyebrow: "Work Smarter",
    title: "Tools",
    description:
      "Handpicked design and development tools to make your workflow faster.",
    image: spline,
  },
];

/** Sum the per-category counts (keyed by sheetKey) for one section. */
function sectionTotal(section: Section, counts: Record<string, number>): number {
  return CATEGORIES.filter((c) => c.section === section).reduce(
    (sum, c) => sum + (counts[c.sheetKey] ?? 0),
    0
  );
}

function CategoryCard({
  eyebrow,
  title,
  description,
  count,
  image,
  index,
}: CategoryCardData & { count: number; index: number }) {
  const isOddCard = index % 2 === 0; // 1st and 3rd cards (index 0 and 2)

  return (
    <div className="group relative w-full flex flex-col border border-white/10 rounded-2xl overflow-hidden bg-card-surface font-geist">
      {/* Text section */}
      <div className="flex flex-col px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 items-center justify-center gap-4 sm:gap-5">
        <p className="text-xs font-medium text-main uppercase tracking-widest">
          {eyebrow}
        </p>
        <h3 className="text-xl sm:text-2xl font-bold text-white font-geist">{title}</h3>
        <p className="text-xs sm:text-sm text-white/60 font-geist text-center">
          {description}
        </p>
        {/* Hidden when counts are unavailable rather than showing "0 Curated" */}
        {count > 0 && (
          <p className="text-xs border border-white/40 p-2 sm:p-3 font-regular text-white/60 font-geist">
            {count} Curated
          </p>
        )}
      </div>

      {/* Image — natural size, centered, does not stretch */}
      <div
        className={`w-full flex mt-auto ${isOddCard ? "items-start justify-start pr-4 sm:pr-6 lg:pr-10" : "items-end justify-end pl-4 sm:pl-6 lg:pl-10"}`}
      >
        <Image
          src={image}
          alt={`${title} design resources preview`}
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className={`block max-w-full h-auto ${isOddCard ? "rounded-tr-xl" : "rounded-tl-xl"}`}
        />
      </div>
    </div>
  );
}

export default async function ProblemsComined() {
  // Live counts, rendered per request. connection() sits outside the
  // try/catch so Next.js's prerender bail-out signal isn't swallowed.
  await connection();

  let counts: Record<string, number> = {};
  try {
    counts = await getResourceCounts();
  } catch (error) {
    console.error("ProblemsCombined: failed to load counts", error);
  }

  return (
    <TrackedSection name="problems">
    <section className="w-full flex flex-col py-12 px-4 sm:py-16 sm:px-8 lg:py-25 lg:px-18 gap-16 sm:gap-24 lg:gap-40 bg-background items-center">
      <div className="w-full flex flex-col gap-8 sm:gap-10 lg:gap-30 items-center font-geist">
        <div className="w-full flex flex-col gap-4 sm:gap-6 items-center text-center">
          <p className="font-semibold text-sm text-main uppercase">problems</p>
          <h2 className="text-xl sm:text-2xl font-medium text-white">
            Are you facing these issues ?
          </h2>
        </div>
        {/* One column on phones, three equal columns from md; text wraps naturally */}
        <div className="grid grid-cols-1 md:grid-cols-3 w-full items-start gap-10 md:gap-8 lg:gap-16 px-0 sm:px-6 lg:px-12 max-w-[1200px]">
          <div className="flex flex-col gap-4 items-start">
            <div className="bg-white/10 border border-white/25 p-4 rounded-xl w-fit">
              <BookmarkSimpleIcon size={32} color="#4A90A4" weight="fill" />
            </div>
            <h3 className="text-lg lg:text-xl text-left text-white/60 text-pretty">
              200 bookmarks, still can&apos;t find what you need.
            </h3>
          </div>
          <div className="flex flex-col gap-4 items-start">
            <div className="bg-white/10 border border-white/25 p-4 rounded-xl w-fit">
              <HourglassIcon size={32} color="#4A90A4" weight="fill" />
            </div>
            <h3 className="text-lg lg:text-xl text-left text-white/60 text-pretty">
              The hunt for the right resource never ends. Until now.
            </h3>
          </div>
          <div className="flex flex-col gap-4 items-start">
            <div className="bg-white/10 border border-white/25 p-4 rounded-xl w-fit">
              <MagnifyingGlassIcon size={32} color="#4A90A4" weight="fill" />
            </div>
            <h3 className="text-lg lg:text-xl text-left text-white/60 text-pretty">
              Googled it. Still not sure which one&apos;s actually good.
            </h3>
          </div>
        </div>
      </div>            
      <p className="font-geist font-medium text-lg sm:text-2xl text-white text-center px-4">
        Not anymore. Here&apos;s everything you need, in one place
      </p>
      <div className="w-full flex flex-col gap-12 sm:gap-16 lg:gap-25 items-center font-geist">
        {/* 2×2 until xl — four columns are too narrow on laptop widths */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {CATEGORIES_DATA.map((cat, index) => (
            <CategoryCard
              key={cat.id}
              {...cat}
              count={sectionTotal(cat.id, counts)}
              index={index}
            />
          ))}
        </div>
        {/* Header */}
        <div className="flex flex-col gap-4 items-center text-center max-w-2xl px-4 mt-8">
          <p className="font-semibold text-sm text-main uppercase tracking-wider">
            Browse by Category
          </p>
          <h2 className="text-lg sm:text-xl md:text-2xl font-medium text-white leading-relaxed">
            Four categories. Hundreds of resources. Find exactly what you need
            without the noise.
          </h2>
        </div>
      </div>
    </section>
    </TrackedSection>
  );
}
