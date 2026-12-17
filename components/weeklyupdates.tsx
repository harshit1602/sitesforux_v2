// Server component — no "use client" needed
import { connection } from "next/server";
import { getResources } from "@/lib/data";
import type { Resource } from "@/lib/data";
import WebsiteCard from "./websitecard";
import TrackedSection from "./tracked-section";

// Google Sheet tab holding this week's picks (filled manually each week)
const WEEKLY_DROP_TAB = "weekly-drop";

export default async function WeeklyDrop() {
  // Render per request (live Sheet data). Must sit outside the try/catch so
  // Next.js's prerender bail-out signal isn't swallowed.
  await connection();

  // Graceful fallback — show the empty state instead of crashing the homepage
  let picks: Resource[] = [];
  try {
    picks = await getResources(WEEKLY_DROP_TAB);
  } catch (error) {
    console.error("WeeklyDrop: failed to load picks", error);
  }

  // Take only the first 5
  const top5 = picks.slice(0, 5);

  return (
    <TrackedSection name="weekly_drop">
    <section className="w-full flex flex-col py-12 px-4 sm:py-16 sm:px-8 lg:py-25 gap-16 sm:gap-24 lg:gap-30 bg-background font-geist items-center">
      <div className="w-full flex flex-col gap-4 sm:gap-6 items-center text-center">
        <p className="font-semibold text-sm text-main uppercase">Weekly Drop</p>
        <h2 className="text-xl sm:text-2xl font-medium text-white">Fresh every Wednesday</h2>
        <p className="text-sm sm:text-base lg:text-xl font-regular text-white/40 px-4">Five new design resources, curated and added to the library every week. No noise, no filler — just the good stuff, delivered consistently.</p>
      </div>
      {top5.length === 0 ? (
        <p className="font-geist text-base text-white/40">
          This week&apos;s drop is on its way.
        </p>
      ) : (
        <div className="relative w-full overflow-hidden">
          <div className="flex gap-5 w-full" style={{ width: "max-content", animation: "marqueeLeft 35s linear infinite" }}>
            {[...top5, ...top5, ...top5].map((resource, idx) => (
              <WebsiteCard
                key={`${resource.id}-${idx}`}
                href={resource.link}
                imageSrc={resource.image}
                alt={resource.name}
                resource={resource}
                className="w-[280px] sm:w-[380px] md:w-[480px]"
              />
            ))}
          </div>
        </div>
      )}
    </section>
    </TrackedSection>
  );
}