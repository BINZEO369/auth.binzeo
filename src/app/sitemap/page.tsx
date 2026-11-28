import type { Metadata } from "next";
import Link from "next/link";
import { SITE_MAP_SECTIONS } from "@/lib/public-route-catalog";

export const metadata: Metadata = {
  title: "Website Sitemap | BINZEO",
  description: "Browse the BINZEO website pages by section.",
  alternates: { canonical: "/sitemap" },
};

export default function HtmlSitemapPage() {
  return (
    <main className="relative flex-1 overflow-hidden bg-[#f7f7f5]">
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <header className="max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-black/45">
            BINZEO website
          </p>
          <h1 className="text-5xl font-semibold tracking-[-0.06em] text-black sm:text-7xl">
            Sitemap
          </h1>
          <p className="mt-6 text-base leading-8 text-black/60 sm:text-lg">
            Browse the current site structure. Detail-page patterns are shown as patterns;
            their records can be connected later.
          </p>
        </header>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SITE_MAP_SECTIONS.map((section) => (
            <section
              key={section.title}
              className="rounded-3xl border border-black/[0.07] bg-white/75 p-6 shadow-[0_18px_60px_-40px_rgba(0,0,0,0.25)]"
            >
              <h2 className="text-lg font-semibold tracking-tight text-black">
                {section.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {section.pages.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-black/65 underline decoration-black/15 underline-offset-4 transition hover:text-black hover:decoration-black/50"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {section.patterns && (
                <div className="mt-5 border-t border-black/[0.06] pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-black/40">
                    Detail URL patterns
                  </p>
                  <ul className="mt-3 space-y-2">
                    {section.patterns.map((pattern) => (
                      <li key={pattern} className="font-mono text-xs text-black/55">
                        {pattern}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
