"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Fires a single analytics event when the component mounts.
 * Use inside server components to track page-level events client-side.
 */
export default function TrackPageView({
  eventName,
  params,
}: {
  eventName: string;
  params: Record<string, string | number | boolean>;
}) {
  useEffect(() => {
    trackEvent(eventName, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}
