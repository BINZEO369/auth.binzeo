import Link from "next/link";

export const metadata = {
  title: "Page not found | BINZEO",
  description: "The requested BINZEO page could not be found.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="relative flex flex-1 items-center overflow-hidden bg-[#f7f7f5]">
      <div className="relative mx-auto w-full max-w-5xl px-5 py-24 sm:px-8 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
          BINZEO · 404
        </p>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.06em] text-black sm:text-7xl">
          This page isn’t here.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-8 text-black/60">
          The address may have changed, or the page may not exist. Use the site map to find
          the current route.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-black/80">
            Go to home
          </Link>
          <Link href="/sitemap" className="rounded-full border border-black/15 bg-white px-5 py-3 text-sm font-medium text-black/70 transition hover:border-black/30 hover:text-black">
            Browse sitemap
          </Link>
        </div>
      </div>
    </main>
  );
}
