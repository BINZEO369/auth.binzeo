"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SITE_MAP_SECTIONS } from "@/lib/public-route-catalog";

type HeaderProps = {
  isLoggedIn?: boolean;
  onMenu?: () => void;
};

/* ================================================================== */
/*  Navigation data — with icons                                      */
/* ================================================================== */
const siteNavigation = [
  { href: "/", label: "Home", sub: "Back to homepage", icon: "/icons/home.svg" },
  { href: "/about", label: "About", sub: "The BINZEO company", icon: "/icons/check.svg" },
  { href: "/products", label: "Products", sub: "Digital products and solutions", icon: "/icons/shield.svg" },
  { href: "/services", label: "Services", sub: "Services for people and businesses", icon: "/icons/check.svg" },
  { href: "/solutions", label: "Solutions", sub: "Solutions for every account", icon: "/icons/shield.svg" },
  { href: "/discover", label: "Discover", sub: "News, stories, projects, and events", icon: "/icons/grid.svg" },
  { href: "/support", label: "Support", sub: "Help and support resources", icon: "/icons/message.svg" },
] as const;

const accountNavigation = [
  { href: "/account", label: "Account", sub: "Personal information and settings", icon: "/icons/user.svg" },
] as const;

const menuRouteCount = new Set(
  SITE_MAP_SECTIONS.flatMap((section) => section.pages.map((item) => item.href)),
).size;
const dynamicRoutePatternCount = SITE_MAP_SECTIONS.reduce(
  (count, section) => count + (section.patterns?.length ?? 0),
  0,
);

/* ================================================================== */
/*  Icons                                                              */
/* ================================================================== */
function MenuIcon({ open = false }: { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[19px] w-[19px]"
      aria-hidden="true"
    >
      {open ? (
        <>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </>
      ) : (
        <>
          <line x1="3.5" y1="6.5" x2="20.5" y2="6.5" />
          <line x1="3.5" y1="12" x2="20.5" y2="12" />
          <line x1="3.5" y1="17.5" x2="20.5" y2="17.5" />
        </>
      )}
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/* ================================================================== */
/*  Menu tile — reusable                                              */
/* ================================================================== */
function MenuTile({
  href,
  label,
  sub,
  icon,
  isActive,
  delay = 0,
  onClick,
  variant = "light",
}: {
  href: string;
  label: string;
  sub: string;
  icon: string;
  isActive?: boolean;
  delay?: number;
  onClick?: () => void;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark" || isActive;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 transition-all duration-500 hover:-translate-y-0.5 ${
        isDark
          ? "border-black bg-black text-white hover:bg-black/90 hover:shadow-[0_16px_40px_-14px_rgba(0,0,0,0.5)]"
          : "border-black/[0.06] bg-white/70 text-black hover:border-black/[0.14] hover:bg-white hover:shadow-[0_16px_40px_-18px_rgba(0,0,0,0.18)]"
      }`}
      style={{
        animation: `hdr-item-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both`,
      }}
    >
      {/* Sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: isDark
            ? "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.15), transparent 60%)"
            : "radial-gradient(circle at 20% 20%, rgba(0,0,0,0.05), transparent 60%)",
        }}
      />

      {/* Icon in glass circle */}
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all duration-500 ${
          isDark
            ? "border-white/15 bg-white/10"
            : "border-black/[0.06] bg-white group-hover:border-black/[0.10] group-hover:bg-white"
        }`}
      >
        <Image
          src={icon}
          alt=""
          width={18}
          height={18}
          className={`h-[18px] w-[18px] transition-all duration-500 group-hover:scale-110 ${
            isDark ? "invert" : ""
          }`}
        />
      </span>

      {/* Text */}
      <span className="relative flex min-w-0 flex-1 flex-col">
        <span className="truncate text-[14px] font-medium leading-tight">
          {label}
        </span>
        <span
          className={`mt-0.5 truncate text-[11.5px] leading-tight ${
            isDark ? "text-white/55" : "text-black/45"
          }`}
        >
          {sub}
        </span>
      </span>

      {/* Arrow */}
      <span
        className={`relative shrink-0 transition-all duration-500 group-hover:translate-x-0.5 ${
          isDark ? "text-white/50 group-hover:text-white" : "text-black/25 group-hover:text-black/70"
        }`}
      >
        <ArrowIcon />
      </span>
    </Link>
  );
}

/* ================================================================== */
/*  Main Header                                                        */
/* ================================================================== */
export default function Header({ isLoggedIn = false, onMenu }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [menuSearch, setMenuSearch] = useState("");
  const [expandedSections, setExpandedSections] = useState<string[]>(["Main"]);
  const normalizedMenuSearch = menuSearch.trim().toLowerCase();
  const visibleMenuSections = SITE_MAP_SECTIONS.map((section) => ({
    ...section,
    pages: section.pages.filter((item) =>
      !normalizedMenuSearch ||
      `${item.label} ${item.href}`.toLowerCase().includes(normalizedMenuSearch),
    ),
  })).filter((section) => section.pages.length > 0);
  const visibleMenuRouteCount = visibleMenuSections.reduce(
    (count, section) => count + section.pages.length,
    0,
  );

  /* -------- Scroll detection -------- */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* -------- Outside click + ESC -------- */
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  /* -------- Lock body scroll -------- */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* -------- Handlers -------- */
  const handleMenuClick = () => {
    if (onMenu) {
      onMenu();
      return;
    }
    setOpen((v) => !v);
  };

  const closeMenu = () => {
    setOpen(false);
    setMenuSearch("");
  };

  const toggleNavigationSection = (title: string) => {
    setExpandedSections((current) =>
      current.includes(title)
        ? current.filter((section) => section !== title)
        : [...current, title],
    );
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" });
    closeMenu();
    router.push("/signin");
    router.refresh();
  };

  /* ================================================================== */
  /*  RENDER                                                            */
  /* ================================================================== */
  return (
    <div ref={wrapperRef}>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* ============================================================ */}
        {/*  LIQUID GLASS HEADER — সম্পূর্ণ স্বচ্ছ                        */}
        {/* ============================================================ */}
        <div
          aria-hidden="true"
          className="absolute inset-0 border-b transition-all duration-500"
          style={{
            background: scrolled
              ? "rgba(255,255,255,0.42)"
              : "rgba(255,255,255,0.14)",
            backdropFilter: scrolled
              ? "blur(22px) saturate(160%)"
              : "blur(14px) saturate(140%)",
            WebkitBackdropFilter: scrolled
              ? "blur(22px) saturate(160%)"
              : "blur(14px) saturate(140%)",
            borderBottomColor: scrolled
              ? "rgba(0,0,0,0.05)"
              : "rgba(0,0,0,0.015)",
            boxShadow: scrolled
              ? "inset 0 -1px 0 0 rgba(255,255,255,0.5), 0 8px 32px -20px rgba(0,0,0,0.10)"
              : "inset 0 -1px 0 0 rgba(255,255,255,0.35)",
          }}
        />

        {/* Top sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)",
          }}
        />

        {/* ============================================================ */}
        {/*  NAV                                                          */}
        {/* ============================================================ */}
        <nav
          className="relative mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 lg:px-10"
          style={{ height: scrolled ? "60px" : "68px" }}
        >
          {/* ---------- LEFT: Logo ---------- */}
          <Link
            href="/"
            onClick={closeMenu}
            className="group flex items-center transition-all duration-300 hover:opacity-70"
            aria-label="BINZEO home"
          >
            <Image
              src="/logo.svg"
              alt="BINZEO"
              width={140}
              height={34}
              priority
              className="h-7 w-auto sm:h-8"
              style={{ filter: "brightness(0) saturate(100%)" }}
            />
          </Link>

          {/* ---------- CENTER: Nav links (desktop) ---------- */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-9 md:flex">
            {siteNavigation.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="group relative text-[13.5px] font-medium text-black/60 transition-colors duration-300 hover:text-black"
              >
                {item.label}
                <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-black transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* ---------- RIGHT: Menu button only ---------- */}
          <button
            type="button"
            onClick={handleMenuClick}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-navigation-menu"
            title={open ? "Close" : "Menu"}
            className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full transition-all duration-500 hover:-translate-y-px active:translate-y-0"
            style={{
              background: open
                ? "rgba(0,0,0,0.92)"
                : "rgba(255,255,255,0.38)",
              backdropFilter: "blur(18px) saturate(180%)",
              WebkitBackdropFilter: "blur(18px) saturate(180%)",
              border: open
                ? "1px solid rgba(0,0,0,0.92)"
                : "1px solid rgba(0,0,0,0.08)",
              color: open ? "#ffffff" : "#0a0a0a",
              boxShadow: open
                ? "inset 0 1px 0 0 rgba(255,255,255,0.18), 0 12px 32px -10px rgba(0,0,0,0.35)"
                : "inset 0 1px 0 0 rgba(255,255,255,0.85), 0 2px 6px rgba(0,0,0,0.05)",
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: open
                  ? "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.25), transparent 60%)"
                  : "radial-gradient(circle at 30% 30%, rgba(0,0,0,0.08), transparent 60%)",
              }}
            />
            <span className="relative">
              <MenuIcon open={open} />
            </span>
          </button>
        </nav>

        {/* ============================================================ */}
        {/*  DROPDOWN MENU — শুধু Home + Account + Auth                   */}
        {/* ============================================================ */}
        {open && (
          <>
            {/* Mobile backdrop */}
            <div
              aria-hidden="true"
              className="fixed inset-0 top-[68px] bg-black/10 backdrop-blur-sm md:hidden"
              onClick={closeMenu}
            />

            <div
              id="site-navigation-menu"
              className="relative border-b"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.90) 100%)",
                backdropFilter: "blur(28px) saturate(180%)",
                WebkitBackdropFilter: "blur(28px) saturate(180%)",
                borderBottomColor: "rgba(0,0,0,0.06)",
                boxShadow:
                  "inset 0 1px 0 0 rgba(255,255,255,1), 0 32px 80px -24px rgba(0,0,0,0.18)",
                animation:
                  "hdr-drop-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
                maxHeight: "calc(100vh - 68px)",
                overflowY: "auto",
              }}
            >
              <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 lg:px-10">
                {/* ---------- ALL STATIC PUBLIC PAGES ---------- */}
                <section aria-labelledby="all-pages-heading" className="mb-8">
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/40">
                        BINZEO directory
                      </p>
                      <h2 id="all-pages-heading" className="mt-1 text-xl font-semibold tracking-tight text-black">
                        Explore all pages
                      </h2>
                      <p className="mt-1 text-xs text-black/50">
                        {menuRouteCount} public pages, organized by section
                      </p>
                    </div>
                    <Link
                      href="/sitemap"
                      onClick={closeMenu}
                      className="rounded-full border border-black/10 bg-white/70 px-3.5 py-2 text-xs font-medium text-black/65 transition hover:border-black/20 hover:bg-white hover:text-black"
                    >
                      View sitemap
                    </Link>
                  </div>

                  <label className="flex items-center gap-3 rounded-2xl border border-black/[0.08] bg-white/80 px-4 py-3 shadow-[0_8px_24px_-20px_rgba(0,0,0,0.35)] focus-within:border-black/25 focus-within:bg-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 shrink-0 text-black/40" aria-hidden="true">
                      <circle cx="10.8" cy="10.8" r="6.3" />
                      <path d="m15.5 15.5 4.2 4.2" />
                    </svg>
                    <input
                      type="search"
                      value={menuSearch}
                      onChange={(event) => setMenuSearch(event.target.value)}
                      placeholder="Search by page name or URL"
                      aria-label="Search all public pages"
                      className="min-w-0 flex-1 bg-transparent text-sm text-black outline-none placeholder:text-black/35"
                    />
                    {menuSearch && (
                      <button
                        type="button"
                        onClick={() => setMenuSearch("")}
                        className="shrink-0 rounded-full px-2 py-1 text-xs font-medium text-black/50 transition hover:bg-black/5 hover:text-black"
                      >
                        Clear
                      </button>
                    )}
                  </label>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-black/45" aria-live="polite">
                      Showing {visibleMenuRouteCount} of {menuRouteCount} pages
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedSections(SITE_MAP_SECTIONS.map((section) => section.title))}
                        className="rounded-full px-2.5 py-1.5 text-xs font-medium text-black/55 transition hover:bg-black/5 hover:text-black"
                      >
                        Expand all
                      </button>
                      <button
                        type="button"
                        onClick={() => setExpandedSections([])}
                        className="rounded-full px-2.5 py-1.5 text-xs font-medium text-black/55 transition hover:bg-black/5 hover:text-black"
                      >
                        Collapse all
                      </button>
                    </div>
                  </div>

                  <p className="mt-2 text-[11px] leading-relaxed text-black/40">
                    Dynamic detail pages open from their parent sections{dynamicRoutePatternCount > 0 ? ` (${dynamicRoutePatternCount} route patterns)` : ""}; account-only pages stay in your account menu.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleMenuSections.map((section) => {
                      const expanded = normalizedMenuSearch.length > 0 || expandedSections.includes(section.title);
                      const sectionId = `navigation-section-${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

                      return (
                        <section key={section.title} className="overflow-hidden rounded-2xl border border-black/[0.07] bg-white/55">
                          <button
                            type="button"
                            aria-expanded={expanded}
                            aria-controls={sectionId}
                            disabled={normalizedMenuSearch.length > 0}
                            onClick={() => toggleNavigationSection(section.title)}
                            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white/80 disabled:cursor-default"
                          >
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-semibold text-black/80">{section.title}</span>
                              <span className="mt-0.5 block text-[11px] text-black/40">{section.pages.length} {section.pages.length === 1 ? "page" : "pages"}</span>
                            </span>
                            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-black/[0.07] bg-white text-black/45 transition-transform ${expanded ? "rotate-90" : ""}`} aria-hidden="true">
                              <ArrowIcon />
                            </span>
                          </button>
                          <ul id={sectionId} hidden={!expanded} className="border-t border-black/[0.06] px-2 py-2">
                              {section.pages.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                  <li key={`${section.title}:${item.href}`}>
                                    <Link
                                      href={item.href}
                                      onClick={closeMenu}
                                      aria-current={isActive ? "page" : undefined}
                                      className={`group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition ${isActive ? "bg-black text-white" : "text-black/70 hover:bg-white hover:text-black"}`}
                                    >
                                      <span className="min-w-0">
                                        <span className="block truncate text-[13px] font-medium">{item.label}</span>
                                        <span className={`mt-0.5 block truncate font-mono text-[10px] ${isActive ? "text-white/55" : "text-black/35"}`}>{item.href}</span>
                                      </span>
                                      <span className={`shrink-0 transition-transform group-hover:translate-x-0.5 ${isActive ? "text-white/55" : "text-black/25"}`} aria-hidden="true">
                                        <ArrowIcon />
                                      </span>
                                    </Link>
                                  </li>
                                );
                              })}
                          </ul>
                        </section>
                      );
                    })}
                  </div>

                  {visibleMenuRouteCount === 0 && (
                    <p className="mt-4 rounded-2xl border border-dashed border-black/15 px-4 py-8 text-center text-sm text-black/50">
                      No pages match “{menuSearch}”. Try another page name or URL.
                    </p>
                  )}
                </section>

                {/* ---------- YOUR ACCOUNT (logged in) ---------- */}
                {isLoggedIn && (
                  <>
                    <div className="mt-8 mb-3 flex items-center gap-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/40 whitespace-nowrap">
                        Your Account
                      </span>
                      <div className="h-px flex-1 bg-black/[0.06]" />
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      {accountNavigation.map((item, i) => (
                        <MenuTile
                          key={item.href}
                          href={item.href}
                          label={item.label}
                          sub={item.sub}
                          icon={item.icon}
                          isActive={pathname === item.href}
                          delay={0.12 + i * 0.03}
                          onClick={closeMenu}
                        />
                      ))}

                      {/* Logout tile */}
                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-red-200/70 bg-red-50/50 px-4 py-3.5 text-left transition-all duration-500 hover:-translate-y-0.5 hover:border-red-300 hover:bg-red-50 hover:shadow-[0_16px_40px_-18px_rgba(220,38,38,0.25)] disabled:opacity-50"
                        style={{
                          animation: `hdr-item-in 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${
                            0.12 + accountNavigation.length * 0.03
                          }s both`,
                        }}
                      >
                        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-red-200/70 bg-white transition-all duration-500 group-hover:scale-105">
                          <Image
                            src="/icons/logout.svg"
                            alt=""
                            width={18}
                            height={18}
                            className="h-[18px] w-[18px] transition-all duration-500"
                            style={{
                              filter:
                                "invert(18%) sepia(94%) saturate(2033%) hue-rotate(340deg) brightness(95%) contrast(92%)",
                            }}
                          />
                        </span>
                        <span className="relative flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-[14px] font-medium leading-tight text-red-600">
                            {loggingOut ? "Logging out..." : "Logout"}
                          </span>
                          <span className="mt-0.5 truncate text-[11.5px] leading-tight text-red-400/80">
                            End this session
                          </span>
                        </span>
                        <span className="relative shrink-0 text-red-300 transition-all duration-500 group-hover:translate-x-0.5 group-hover:text-red-500">
                          <ArrowIcon />
                        </span>
                      </button>
                    </div>
                  </>
                )}

                {/* ---------- GET STARTED (logged out) ---------- */}
                {!isLoggedIn && (
                  <>
                    <div className="mt-8 mb-3 flex items-center gap-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/40 whitespace-nowrap">
                        Get Started
                      </span>
                      <div className="h-px flex-1 bg-black/[0.06]" />
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <MenuTile
                        href="/signin"
                        label="Sign in"
                        sub="Welcome back"
                        icon="/icons/user.svg"
                        delay={0.15}
                        onClick={closeMenu}
                      />
                      <MenuTile
                        href="/signup"
                        label="Create your account"
                        sub="It's free"
                        icon="/icons/id-card.svg"
                        delay={0.19}
                        onClick={closeMenu}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          </>
        )}

        {/* ============================================================ */}
        {/*  KEYFRAMES                                                    */}
        {/* ============================================================ */}
        
      </header>
    </div>
  );
}
