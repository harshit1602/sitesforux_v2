"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id="main-content" className="flex flex-col items-center justify-center min-h-screen gap-6 bg-background font-geist px-8">
      <p className="text-sm font-semibold text-main uppercase tracking-wider">
        Something went wrong
      </p>
      <h1 className="text-4xl font-bold text-white text-center">
        We hit a snag
      </h1>
      <p className="text-base text-white/60 text-center max-w-md">
        Something unexpected happened while loading this page. Try refreshing,
        or head back to the homepage.
      </p>
      <div className="flex gap-4">
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white text-sm font-semibold hover:bg-white/5 transition-colors"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-main text-white text-sm font-semibold hover:bg-main/80 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
