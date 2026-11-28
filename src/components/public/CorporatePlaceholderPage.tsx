import Link from "next/link";

type CorporatePlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  plannedFor: string;
  relatedLinks?: Array<{ href: string; label: string }>;
};

export default function CorporatePlaceholderPage({
  eyebrow,
  title,
  description,
  plannedFor,
  relatedLinks = [],
}: CorporatePlaceholderPageProps) {
  return (
    <main className="relative flex-1 overflow-hidden bg-[#f7f7f5]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-12 h-80 w-80 rounded-full bg-blue-200/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-12 h-96 w-96 rounded-full bg-orange-200/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/[0.08] bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-black/55 shadow-sm">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-black" />
            {eyebrow}
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold tracking-[-0.06em] text-black sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-black/60 sm:text-lg">
            {description}
          </p>
        </div>

        <section className="mt-16 max-w-4xl rounded-[2rem] border border-black/[0.07] bg-white/75 p-7 shadow-[0_24px_80px_-40px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-black/40">
            Content space reserved
          </p>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-black sm:text-3xl">
            This page is ready for BINZEO content.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-black/55 sm:text-base">
            The page and URL are now available. Official content, database-backed
            records, brand information, and future configuration can be connected
            here later without changing the public information architecture.
          </p>
          <div className="mt-8 rounded-2xl border border-dashed border-black/15 bg-black/[0.025] p-5 text-sm leading-7 text-black/55">
            <span className="font-semibold text-black/75">Planned scope:</span>{" "}
            {plannedFor}
          </div>
        </section>

        {relatedLinks.length > 0 && (
          <nav aria-label="Related BINZEO pages" className="mt-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-black/40">
              Explore BINZEO
            </p>
            <div className="flex flex-wrap gap-3">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-black/[0.08] bg-white/70 px-4 py-2.5 text-sm font-medium text-black/65 transition hover:-translate-y-0.5 hover:bg-white hover:text-black"
                >
                  {link.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </main>
  );
}
