"use client";

import { CaretRightIcon, GradientIcon } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { trackEvent } from "@/lib/analytics";
import TrackedSection from "./tracked-section";

// Map pill labels to their actual category page URLs for internal linking
const HERO_PILLS_ROW1 = [
  { label: "Backgrounds", href: "/assets/background" },
  { label: "Mockups", href: "/assets/mockups" },
  { label: "Icons", href: "/assets/icons" },
  { label: "Web Design", href: "/inspiration/web-design" },
];
const HERO_PILLS_ROW2 = [
  { label: "Typography", href: "/assets/typography" },
  { label: "Illustrations", href: "/assets/illustrations" },
  { label: "Case Studies", href: "/resources/case-studies" },
];

// Image used for floating background cards
const HERO_CARD_IMAGE = "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978703/Screenshot_2024-12-01_191812_cetmqk.png";
const HERO_CARD_IMAGE2 = "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978702/Screenshot_2024-12-01_185628_gkyk7y.png";
const HERO_CARD_IMAGE3 = "https://res.cloudinary.com/dp3ie9obh/image/upload/v1735195226/Screenshot_2024-12-26_120451_ixjopn.png";
const HERO_CARD_IMAGE4 = "https://res.cloudinary.com/dp3ie9obh/image/upload/v1735139837/Screenshot_2024-12-25_204448_wwl8bx.png";
const HERO_CARD_IMAGE5 = "https://res.cloudinary.com/dp3ie9obh/image/upload/v1734978703/Screenshot_2024-12-02_202243_nmnc8j.png";
const HERO_CARD_IMAGE6 = "https://res.cloudinary.com/dp3ie9obh/image/upload/v1736968045/Screenshot_2025-01-16_001939_hnhmcj.png";

// A decoupled local component specifically for Hero floating cards to avoid layout regressions
function HeroCard({ imageSrc, alt, className }: { imageSrc: string; alt: string; className?: string }) {
  return (
    <div className={`relative rounded-xl bg-[#2c2c2a]/90 flex flex-col border border-grayborder overflow-hidden flex-shrink-0 ${className || "w-[335px]"}`}>
      {/* traffic lights mockup */}
      <div className="px-3 py-3 flex items-center gap-4">
        <div className="flex gap-1.5">
          <div className="h-2 w-2 rounded-full bg-[#DB5644]" />
          <div className="h-2 w-2 rounded-full bg-[#F1C755]" />
          <div className="h-2 w-2 rounded-full bg-[#7CB663]" />
        </div>
      </div>

      {/* image screenshot */}
      <div className="relative w-full aspect-[2/1] overflow-hidden">
        <Image
          src={imageSrc}
          alt={alt}
          className="object-cover"
          fill
          sizes="(max-width: 640px) 260px, 335px"
          priority
        />
      </div>
    </div>
  );
}

const HERO_CARDS = [
  { imageSrc: HERO_CARD_IMAGE, alt: "Free SVG background design tool for UI designers" },
  { imageSrc: HERO_CARD_IMAGE2, alt: "Free SVG background design tool for UI designers" },
  { imageSrc: HERO_CARD_IMAGE3, alt: "Free SVG background design tool for UI designers" },
  { imageSrc: HERO_CARD_IMAGE4, alt: "Free SVG background design tool for UI designers" },
  { imageSrc: HERO_CARD_IMAGE5, alt: "Free SVG background design tool for UI designers" },
  { imageSrc: HERO_CARD_IMAGE6, alt: "Free SVG background design tool for UI designers" },
];

const TRIPLICATED_CARDS = [...HERO_CARDS, ...HERO_CARDS, ...HERO_CARDS];

export default function Hero() {
  return (
    <TrackedSection name="hero">
    <section className="relative w-full min-h-screen lg:h-screen flex flex-col items-center justify-center overflow-hidden bg-card-surface py-16 lg:py-0">
      {/* Background Floating Cards (Hidden on screens < 1024px to preserve reading space) */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block">
        {/* LEFT SIDE */}
        <div className="absolute left-8 top-[9%] -rotate-2 scale-90">
          <HeroCard imageSrc={HERO_CARD_IMAGE} alt="Free SVG background design tool for UI designers" />
        </div>
        <div className="absolute -left-8 top-[52%] -translate-y-1/2 scale-90">
          <HeroCard imageSrc={HERO_CARD_IMAGE2} alt="Free SVG background design tool for UI designers" />
        </div>
        <div className="absolute left-8 bottom-[4%] -rotate-4 scale-90">
          <HeroCard imageSrc={HERO_CARD_IMAGE3} alt="Free SVG background design tool for UI designers" />
        </div>

        {/* RIGHT SIDE */}
        <div className="absolute right-8 top-[9%] rotate-2 scale-90">
          <HeroCard imageSrc={HERO_CARD_IMAGE4} alt="Free SVG background design tool for UI designers" />
        </div>
        <div className="absolute -right-8 top-[52%] -translate-y-1/2 scale-90">
          <HeroCard imageSrc={HERO_CARD_IMAGE5} alt="Free SVG background design tool for UI designers" />
        </div>
        <div className="absolute right-8 bottom-[4%] rotate-4 scale-90">
          <HeroCard imageSrc={HERO_CARD_IMAGE6} alt="Free SVG background design tool for UI designers" />
        </div>
      </div>

      {/* Top Content container */}
      <div className="relative z-10 flex flex-col text-center w-full h-auto items-center justify-center gap-6 sm:gap-8 lg:gap-10 px-4 sm:px-6">
        {/* Announcement pill */}
        <div className="px-3 sm:px-4 py-2 sm:py-3 flex gap-1.5 sm:gap-2 items-center justify-center rounded-full border border-main border-2 max-w-[95%] sm:max-w-none">
          <p className="font-geist text-xs sm:text-sm font-regular text-white leading-none tracking-[-0.01rem]">
            <span className="text-main font-semibold">
              Introducing v2.0
            </span>
            &nbsp;|&nbsp;Redesigned, Expanded, Curated
          </p>
          <CaretRightIcon size={14} className="sm:w-4 sm:h-4" color="#fff" />
        </div>

        {/* Headline */}
        <div className="w-full max-w-3xl flex flex-col items-center justify-center gap-4">
          <h1 className="font-geist text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight sm:leading-tight lg:leading-[70px] tracking-[-0.01rem]">
            Your search for
            <span className="font-bagel text-4xl sm:text-5xl lg:text-7xl text-main leading-tight sm:leading-tight lg:leading-[70px] tracking-[-0.01rem]"> design</span>
            <br className="hidden sm:inline" />
            <span className="font-bagel text-4xl sm:text-5xl lg:text-7xl text-main leading-tight sm:leading-tight lg:leading-[70px] tracking-[-0.01rem]"> resources </span>
            ends here.
          </h1>

          {/* Sub-copy */}
          <p className="font-geist text-sm sm:text-base lg:text-lg text-white tracking-[-0.01rem] max-w-2xl px-2">
            SitesforUX is a curated library of the best free and premium UI/UX design <br className="hidden sm:inline" /> resources, tools, assets, and inspiration, handpicked for designers and developers.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-col gap-3 w-full items-center">
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {HERO_PILLS_ROW1.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => trackEvent("hero_pill_click", { label })}
                className="bg-card-surface text-xs sm:text-sm font-geist border border-white/25 px-2.5 sm:px-3 py-1 sm:py-1.5 flex gap-[6px] sm:gap-[10px] w-fit rounded-lg items-center cursor-pointer hover:border-white/40 hover:bg-white/5 transition-colors">
                <GradientIcon size={16} className="sm:w-[18px] sm:h-[18px]" color="#fff" />
                <p>{label}</p>
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
            {HERO_PILLS_ROW2.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => trackEvent("hero_pill_click", { label })}
                className="bg-card-surface text-xs sm:text-sm font-geist border border-white/25 px-2.5 sm:px-3 py-1 sm:py-1.5 flex gap-[6px] sm:gap-[10px] w-fit rounded-lg items-center cursor-pointer hover:border-white/40 hover:bg-white/5 transition-colors"
              >
                <GradientIcon size={16} className="sm:w-[18px] sm:h-[18px]" color="#fff" />
                <p>{label}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Marquee (Hidden on lg, shown on mobile/tablet) */}
      <div className="relative z-10 w-full overflow-hidden mt-12 lg:hidden">
        {/* Left/Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-r from-[#141414] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-20 bg-gradient-to-l from-[#141414] to-transparent z-10 pointer-events-none" />
        
        <div className="flex gap-4 w-full" style={{ width: "max-content", animation: "marqueeLeft 40s linear infinite" }}>
          {TRIPLICATED_CARDS.map((card, idx) => (
            <HeroCard key={idx} imageSrc={card.imageSrc} alt={card.alt} className="w-[260px]" />
          ))}
        </div>
      </div>
    </section>
    </TrackedSection>
  );
}
