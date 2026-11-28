import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "News & Updates",
  description: "The central place for BINZEO announcements, brand news, product launches, and ecosystem updates.",
  alternates: { canonical: "/news" },
  openGraph: {
    title: "News & Updates | BINZEO",
    description: "The central place for BINZEO announcements, brand news, product launches, and ecosystem updates.",
    url: "https://auth-binzeo.vercel.app/news",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO news & updates" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "News & Updates | BINZEO",
    description: "The central place for BINZEO announcements, brand news, product launches, and ecosystem updates.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function NewsPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="News & Updates"
      title="News & Updates"
      description="The central place for BINZEO announcements, brand news, product launches, and ecosystem updates."
      plannedFor="News posts, announcements, release notes, media assets, and publication categories."
      relatedLinks={[
    { href: "/news", label: "News" },
    { href: "/stories", label: "Stories" },
    { href: "/blog", label: "Blog" },
    { href: "/developers/guides", label: "Developer guides" },
    { href: "/projects", label: "Projects" },
      ]}
    />
  );
}
