// Server component — fetches live resource counts on every request
import { connection } from "next/server";
import { getResourceCounts } from "@/lib/data";
import { CATEGORIES } from "@/lib/sections";
import TrackedSection from "./tracked-section";
import SubcategoryCard from "./subcategory-card";

// ─── Static image map (keyed by section/slug) ────────────────────────────────
const SUBCATEGORY_IMAGES: Record<string, string> = {
  "assets/background":            "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978703/Screenshot_2024-12-01_191812_cetmqk.png",
  "assets/colors":                "https://res.cloudinary.com/dp3ie9obh/image/upload/v1735140091/Screenshot_2024-12-25_204945_ur4pbv.png",
  "assets/icons":                 "https://res.cloudinary.com/dp3ie9obh/image/upload/v1735139836/Screenshot_2024-12-25_204431_jcdlv3.png",
  "assets/illustrations":         "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978702/Screenshot_2024-12-01_185628_gkyk7y.png",
  "assets/images":                "https://res.cloudinary.com/dp3ie9obh/image/upload/v1735195227/Screenshot_2024-12-26_120734_xp5q4a.png",
  "assets/mockups":               "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978703/Screenshot_2024-12-01_191812_cetmqk.png",
  "assets/typography":            "https://res.cloudinary.com/dp3ie9obh/image/upload/v1736717368/Screenshot_2024-12-27_005853_mmdiis.png",
  "inspiration/app-design":       "https://res.cloudinary.com/dp3ie9obh/image/upload/v1735239711/Screenshot_2024-12-27_002953_wsau8m.png",
  "inspiration/visual-frameworks": "https://res.cloudinary.com/dp3ie9obh/image/upload/v1736717368/Screenshot_2024-12-27_202202_hf7kt1.png",
  "inspiration/web-design":       "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978704/Screenshot_2024-12-03_112919_gal15p.png",
  "resources/books":              "https://res.cloudinary.com/dp3ie9obh/image/upload/v1735057925/Frame_19_p6tslk.jpg",
  "resources/case-studies":       "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978707/Screenshot_2024-12-03_205159_hsnm8s.png",
  "resources/fundamentals":       "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978706/Screenshot_2024-12-03_203149_abq0vg.png",
  "tools/design":                 "https://res.cloudinary.com/dp3ie9obh/image/upload/v1736968220/Screenshot_2025-01-16_004008_phzw0z.png",
  "tools/development":            "https://res.cloudinary.com/dp3ie9obh/image/upload/v1736969916/Screenshot_2025-01-16_004951_cy63zi.png",
  "tools/productivity":           "https://res.cloudinary.com/dp3ie9obh/image/upload/v1736970140/Screenshot_2025-01-16_011211_arikly.png",
};

// ─── Section ──────────────────────────────────────────────────────────────────

export default async function Subcategories() {
  // Live counts, rendered per request. connection() sits outside the
  // try/catch so Next.js's prerender bail-out signal isn't swallowed.
  await connection();

  let counts: Record<string, number> = {};
  try {
    counts = await getResourceCounts();
  } catch {
    // Graceful fallback — shows 0 if the API is unreachable
  }

  return (
    <TrackedSection name="subcategories">
      <section className="w-full flex flex-col items-center py-16 px-4 sm:py-20 sm:px-8 lg:py-24 lg:px-30 gap-8 sm:gap-10 lg:gap-12 bg-background font-geist">
        <div className="w-full flex flex-col gap-4 items-center text-center">
          <p className="font-semibold text-sm text-main uppercase tracking-wider">Explore</p>
          <h2 className="text-2xl sm:text-3xl font-medium text-white">All Subcategories</h2>
          <p className="text-sm sm:text-base lg:text-lg text-white/40 px-4">
            Browse through our curated collection of design assets, inspiration, and tools — neatly organised for your workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 w-full">
          {CATEGORIES.map((cat) => {
            const key = `${cat.section}/${cat.slug}`;
            return (
              <SubcategoryCard
                key={cat.slug}
                href={`/${cat.section}/${cat.slug}`}
                image={SUBCATEGORY_IMAGES[key] || ""}
                title={cat.label}
                count={counts[cat.sheetKey] || 0}
              />
            );
          })}
        </div>
      </section>
    </TrackedSection>
  );
}
