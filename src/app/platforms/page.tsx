import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Platforms & Websites",
  description: "Find BINZEO's online platforms, websites, and digital experiences in one central place.",
  alternates: { canonical: "/platforms" },
  openGraph: {
    title: "Platforms & Websites | BINZEO",
    description: "Find BINZEO's online platforms, websites, and digital experiences in one central place.",
    url: "https://auth-binzeo.vercel.app/platforms",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO platforms" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Platforms & Websites | BINZEO",
    description: "Find BINZEO's online platforms, websites, and digital experiences in one central place.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function PlatformsPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Platforms"
      title="Platforms & Websites"
      description="Find BINZEO's online platforms, websites, and digital experiences in one central place."
      plannedFor="Platform directory, website descriptions, access links, status, and platform documentation."
      relatedLinks={[
    { href: "/products", label: "Products" },
    { href: "/platforms", label: "Platforms" },
    { href: "/services", label: "Services" },
    { href: "/technology", label: "Technology" },
    { href: "/guides", label: "Guides" },
      ]}
    />
  );
}
