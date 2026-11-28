import type { Metadata } from "next";

export type SiteMapPage = { href: string; label: string };
export type SiteMapSection = {
  title: string;
  pages: SiteMapPage[];
  patterns?: string[];
};

export type DirectoryPage = {
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  plannedFor: string;
  relatedLinks: SiteMapPage[];
  indexable: boolean;
};

const page = (href: string, label: string): SiteMapPage => ({ href, label });

/** Public information architecture supplied for the BINZEO website. */
export const SITE_MAP_SECTIONS: SiteMapSection[] = [
  {
    title: "Main",
    pages: [
      page("/", "Home"),
      page("/products", "Products"),
      page("/services", "Services"),
      page("/solutions", "Solutions"),
      page("/discover", "Discover"),
      page("/support", "Support"),
      page("/about", "About BINZEO"),
    ],
  },
  {
    title: "Products",
    pages: [
      page("/products/categories", "Categories"),
      page("/products/features", "Features"),
      page("/products/specifications", "Specifications"),
      page("/products/compare", "Compare products"),
      page("/products/availability", "Availability"),
      page("/products/updates", "Product updates"),
    ],
    patterns: ["/products/[slug]"],
  },
  {
    title: "Services",
    pages: [
      page("/services/categories", "Categories"),
      page("/services/business", "Business services"),
      page("/services/enterprise", "Enterprise services"),
      page("/services/custom-solutions", "Custom solutions"),
    ],
    patterns: ["/services/[slug]"],
  },
  {
    title: "Solutions",
    pages: [
      page("/solutions/business", "Business"),
      page("/solutions/enterprise", "Enterprise"),
      page("/solutions/individual", "Individual"),
    ],
    patterns: ["/solutions/[slug]"],
  },
  {
    title: "Discover",
    pages: [
      page("/news", "News"),
      page("/stories", "Stories"),
      page("/blog", "Blog"),
      page("/innovation", "Innovation"),
      page("/projects", "Projects"),
      page("/events", "Events"),
    ],
    patterns: [
      "/news/[slug]",
      "/stories/[slug]",
      "/blog/[slug]",
      "/events/[slug]",
    ],
  },
  {
    title: "Company",
    pages: [
      page("/about/our-story", "Our story"),
      page("/about/mission-vision", "Mission and vision"),
      page("/about/leadership", "Leadership"),
      page("/about/team", "Team"),
      page("/careers", "Careers"),
      page("/press", "Press"),
      page("/partners", "Partners"),
      page("/contact", "Contact"),
      page("/company-profile", "Company profile"),
    ],
    patterns: ["/careers/[slug]", "/press/[slug]"],
  },
  {
    title: "Support",
    pages: [
      page("/support/contact", "Contact support"),
      page("/support/requests", "Support requests"),
      page("/support/faq", "Frequently asked questions"),
      page("/support/help", "Help center"),
      page("/support/documentation", "Documentation"),
      page("/support/downloads", "Downloads"),
      page("/support/warranty", "Warranty"),
      page("/support/feedback", "Feedback"),
      page("/support/report-problem", "Report a problem"),
      page("/status", "Service status"),
    ],
  },
  {
    title: "Developers",
    pages: [
      page("/developers", "Developer center"),
      page("/developers/documentation", "Documentation"),
      page("/developers/api", "API"),
      page("/developers/resources", "Resources"),
      page("/developers/guides", "Guides"),
      page("/developers/changelog", "Changelog"),
      page("/developers/security", "Security"),
    ],
  },
  {
    title: "Business",
    pages: [
      page("/business", "Business"),
      page("/business/solutions", "Business solutions"),
      page("/business/inquiry", "Business inquiry"),
      page("/business/partnership", "Partnership"),
      page("/business/affiliate", "Affiliate program"),
      page("/business/sponsorship", "Sponsorship"),
      page("/business/suppliers", "Suppliers"),
    ],
  },
  {
    title: "Legal",
    pages: [
      page("/legal", "Legal information"),
      page("/legal/privacy", "Privacy policy"),
      page("/legal/terms", "Terms of use"),
      page("/legal/cookies", "Cookie policy"),
      page("/legal/data-protection", "Data protection"),
      page("/legal/data-deletion", "Data deletion"),
      page("/legal/data-retention", "Data retention"),
      page("/legal/security", "Security"),
      page("/legal/acceptable-use", "Acceptable use"),
      page("/legal/copyright", "Copyright"),
      page("/legal/intellectual-property", "Intellectual property"),
      page("/legal/disclaimer", "Disclaimer"),
      page("/legal/sales-refunds", "Sales and refunds"),
      page("/legal/cancellation", "Cancellation"),
      page("/legal/third-party-services", "Third-party services"),
      page("/legal/ai-usage", "AI usage"),
      page("/legal/email-communications", "Email communications"),
      page("/legal/accessibility", "Accessibility"),
      page("/legal/responsible-disclosure", "Responsible disclosure"),
    ],
  },
  {
    title: "Website",
    pages: [
      page("/search", "Search"),
      page("/sitemap", "HTML sitemap"),
      page("/accessibility", "Accessibility"),
      page("/unsubscribe", "Email preferences"),
      page("/maintenance", "Maintenance"),
      page("/coming-soon", "Coming soon"),
    ],
  },
];

const ACCOUNT_PATHS = [
  "/account/settings",
  "/account/profile",
  "/account/security",
  "/account/privacy",
  "/account/notifications",
  "/account/devices",
  "/account/sessions",
  "/account/delete",
];

const STATIC_ROUTE_PATHS = new Set([
  ...SITE_MAP_SECTIONS.flatMap((section) => section.pages.map((item) => item.href)),
  "/account",
  ...ACCOUNT_PATHS,
  "/logout",
]);

const DYNAMIC_ROUTE_SECTIONS: Record<string, { label: string; section: string }> = {
  products: { label: "Product", section: "Products" },
  services: { label: "Service", section: "Services" },
  solutions: { label: "Solution", section: "Solutions" },
  news: { label: "News article", section: "Discover" },
  stories: { label: "Story", section: "Discover" },
  blog: { label: "Blog article", section: "Discover" },
  events: { label: "Event", section: "Discover" },
  careers: { label: "Career opportunity", section: "Company" },
  press: { label: "Press release", section: "Company" },
};

const SECTION_LABELS: Record<string, string> = {
  about: "Company",
  accessibility: "Website",
  account: "Account",
  business: "Business",
  blog: "Discover",
  careers: "Company",
  "coming-soon": "Website",
  "company-profile": "Company",
  contact: "Company",
  developers: "Developers",
  discover: "Discover",
  events: "Discover",
  innovation: "Discover",
  legal: "Legal",
  logout: "Account",
  maintenance: "Website",
  news: "Discover",
  partners: "Company",
  press: "Company",
  products: "Products",
  projects: "Discover",
  search: "Website",
  services: "Services",
  sitemap: "Website",
  solutions: "Solutions",
  status: "Support",
  stories: "Discover",
  support: "Support",
  unsubscribe: "Website",
};

const SECTION_LINKS: Record<string, SiteMapPage> = {
  about: page("/about", "About BINZEO"),
  account: page("/account", "Account"),
  business: page("/business", "Business"),
  blog: page("/blog", "Blog"),
  careers: page("/careers", "Careers"),
  "company-profile": page("/about", "About BINZEO"),
  contact: page("/about", "About BINZEO"),
  developers: page("/developers", "Developers"),
  discover: page("/discover", "Discover"),
  events: page("/events", "Events"),
  legal: page("/legal", "Legal"),
  news: page("/news", "News"),
  partners: page("/about", "About BINZEO"),
  press: page("/press", "Press"),
  products: page("/products", "Products"),
  projects: page("/projects", "Projects"),
  services: page("/services", "Services"),
  solutions: page("/solutions", "Solutions"),
  status: page("/support", "Support"),
  stories: page("/stories", "Stories"),
  support: page("/support", "Support"),
};

const TITLE_OVERRIDES: Record<string, string> = {
  "/about/mission-vision": "Mission and Vision",
  "/account/delete": "Delete Account",
  "/business/affiliate": "Affiliate Program",
  "/business/inquiry": "Business Inquiry",
  "/business/partnership": "Partnership Opportunities",
  "/business/sponsorship": "Sponsorship",
  "/company-profile": "Company Profile",
  "/developers/api": "Developer API",
  "/developers/changelog": "Developer Changelog",
  "/legal/ai-usage": "AI Usage",
  "/legal/data-deletion": "Data Deletion",
  "/legal/data-protection": "Data Protection",
  "/legal/data-retention": "Data Retention",
  "/legal/email-communications": "Email Communications",
  "/legal/intellectual-property": "Intellectual Property",
  "/legal/responsible-disclosure": "Responsible Disclosure",
  "/legal/sales-refunds": "Sales and Refunds",
  "/legal/third-party-services": "Third-Party Services",
  "/products/compare": "Compare Products",
  "/products/specifications": "Product Specifications",
  "/products/updates": "Product Updates",
  "/services/custom-solutions": "Custom Solutions",
  "/solutions/individual": "Individual Solutions",
  "/support/faq": "Frequently Asked Questions",
  "/support/report-problem": "Report a Problem",
};

const NON_INDEXABLE_PATHS = new Set([
  "/search",
  "/sitemap",
  "/status",
  "/unsubscribe",
  "/maintenance",
  "/coming-soon",
  "/logout",
]);

const SITE_ORIGIN = "https://auth-binzeo.vercel.app";
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function titleFromPath(path: string, segments: string[], dynamicLabel?: string): string {
  if (TITLE_OVERRIDES[path]) return TITLE_OVERRIDES[path];
  const finalSegment = segments.at(-1) ?? "BINZEO";
  const formatted = finalSegment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
  return dynamicLabel ? `${dynamicLabel}: ${formatted}` : formatted;
}

function createDirectoryPage(
  path: string,
  segments: string[],
  dynamicLabel?: string,
  dynamicSection?: string,
): DirectoryPage {
  const rootSegment = segments[0] ?? "discover";
  const section = dynamicSection ?? SECTION_LABELS[rootSegment] ?? "BINZEO";
  const title = titleFromPath(path, segments, dynamicLabel);
  const sectionLink = SECTION_LINKS[rootSegment];
  const relatedLinks = sectionLink && sectionLink.href !== path
    ? [sectionLink, page("/", "Home")]
    : [page("/", "Home")];

  return {
    path,
    title,
    eyebrow: section,
    description: `${title} is part of BINZEO's ${section.toLowerCase()} information architecture. This URL is active and ready for its approved page content and future data connection.`,
    plannedFor: "Page content and any required records can be connected later. This placeholder does not create, modify, or expose database, account, or payment records.",
    relatedLinks,
    indexable: !dynamicLabel && !NON_INDEXABLE_PATHS.has(path) && !path.startsWith("/account/"),
  };
}

export function getDirectoryPage(segments: string[]): DirectoryPage | null {
  if (segments.length === 0 || segments.some((segment) => !segment)) return null;
  const path = `/${segments.join("/")}`;

  if (STATIC_ROUTE_PATHS.has(path)) {
    return createDirectoryPage(path, segments);
  }

  if (segments.length === 2 && SLUG_PATTERN.test(segments[1])) {
    const dynamicRoute = DYNAMIC_ROUTE_SECTIONS[segments[0]];
    if (dynamicRoute) {
      return createDirectoryPage(path, segments, dynamicRoute.label, dynamicRoute.section);
    }
  }

  return null;
}

export function getDirectoryPageMetadata(segments: string[], forceNoIndex = false): Metadata {
  const route = getDirectoryPage(segments);
  if (!route) {
    return {
      title: "Page not found | BINZEO",
      robots: { index: false, follow: false },
    };
  }

  const title = `${route.title} | BINZEO`;
  const url = `${SITE_ORIGIN}${route.path}`;
  return {
    title,
    description: route.description,
    alternates: { canonical: route.path },
    robots: forceNoIndex || !route.indexable
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: "BINZEO",
      title,
      description: route.description,
      url,
    },
    twitter: {
      card: "summary",
      title,
      description: route.description,
    },
  };
}

/** Canonical static public routes included in the XML sitemap. */
export const PUBLIC_XML_SITEMAP_PATHS = Array.from(
  new Set(SITE_MAP_SECTIONS.flatMap((section) => section.pages.map((item) => item.href))),
).filter((path) => !NON_INDEXABLE_PATHS.has(path));
