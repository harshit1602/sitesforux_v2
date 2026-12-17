import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="flex flex-col items-center justify-center min-h-screen gap-6 bg-background font-geist px-8">
      <p className="text-sm font-semibold text-main uppercase tracking-wider">
        404
      </p>
      <h1 className="text-4xl font-bold text-white text-center">
        Page not found
      </h1>
      <p className="text-base text-white/60 text-center max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Head back
        to the homepage to explore our curated design resources.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-main text-white text-sm font-semibold hover:bg-main/80 transition-colors"
      >
        Back to Home
      </Link>
    </main>
  );
}
