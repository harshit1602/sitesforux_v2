// Works out the site's own address, so a fresh Vercel deploy needs no URL config.

/** Production domain, set by Vercel at build and run time (no protocol). */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

/**
 * Base URL that server components use to call this app's own /api routes.
 * NEXT_PUBLIC_BASE_URL wins, except a localhost value copied into Vercel
 * from .env.local, which could never work there.
 */
export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_BASE_URL;
  const unusable = Boolean(vercelUrl && configured?.includes("localhost"));
  if (configured && !unusable) return configured.replace(/\/+$/, "");
  return vercelUrl ?? "http://localhost:3000";
}

/** Public URL for canonical links, the sitemap and social previews. */
export const PUBLIC_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? vercelUrl ?? "https://sitesforux.com";
