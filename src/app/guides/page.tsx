import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Guides & Insights",
  description: "Practical guides, documentation, guidelines, and insights from across the BINZEO ecosystem.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Guides & Insights | BINZEO",
    description: "Practical guides, documentation, guidelines, and insights from across the BINZEO ecosystem.",
    url: "https://auth-binzeo.vercel.app/guides",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO guides & insights" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guides & Insights | BINZEO",
    description: "Practical guides, documentation, guidelines, and insights from across the BINZEO ecosystem.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function GuidesPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Guides & Insights"
      title="Guides & Insights"
      description="Practical guides, documentation, guidelines, and insights from across the BINZEO ecosystem."
      plannedFor="User guides, brand guidelines, product documentation, explainers, and editorial content."
      relatedLinks={[
    { href: "/news", label: "News" },
    { href: "/guides", label: "Guides" },
    { href: "/technology", label: "Technology" },
    { href: "/initiatives", label: "Initiatives" },
      ]}
    />
  );
}
