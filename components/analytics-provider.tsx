"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID, pageview, trackEvent } from "@/lib/analytics";

/** Loads the GA script and tracks SPA route changes + scroll depth milestones */
export default function AnalyticsProvider() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const milestonesRef = useRef<Set<number>>(new Set());
  const isFirstLoadRef = useRef(true);

  // ─── Track route changes ───
  useEffect(() => {
    // The initial page_view is sent by gtag('config') in the inline script
    // below — skip it here so the first load isn't counted twice.
    if (isFirstLoadRef.current) {
      isFirstLoadRef.current = false;
      return;
    }
    const url = pathname + (searchParams?.toString() ? `?${searchParams}` : "");
    pageview(url);
    // Reset scroll milestones on route change
    milestonesRef.current = new Set();
  }, [pathname, searchParams]);

  // ─── Track scroll depth milestones (25 / 50 / 75 / 100%) ───
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const pct = Math.round((scrollTop / docHeight) * 100);
      const milestones = [25, 50, 75, 100];

      for (const m of milestones) {
        if (pct >= m && !milestonesRef.current.has(m)) {
          milestonesRef.current.add(m);
          trackEvent("scroll_depth", {
            depth_percentage: m,
            page: pathname,
          });
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {
            page_path: window.location.pathname,
            send_page_view: true
          });
        `}
      </Script>
    </>
  );
}
