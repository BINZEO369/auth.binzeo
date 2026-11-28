import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Business Initiatives",
  description: "A future directory for BINZEO programs, strategic initiatives, and ecosystem projects.",
  alternates: { canonical: "/initiatives" },
  openGraph: {
    title: "Business Initiatives | BINZEO",
    description: "A future directory for BINZEO programs, strategic initiatives, and ecosystem projects.",
    url: "https://auth-binzeo.vercel.app/initiatives",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO initiatives" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Initiatives | BINZEO",
    description: "A future directory for BINZEO programs, strategic initiatives, and ecosystem projects.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function InitiativesPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Initiatives"
      title="Business Initiatives"
      description="A future directory for BINZEO programs, strategic initiatives, and ecosystem projects."
      plannedFor="Initiative goals, owners, timelines, progress, public updates, and participation information."
      relatedLinks={[
    { href: "/news", label: "News" },
    { href: "/guides", label: "Guides" },
    { href: "/technology", label: "Technology" },
    { href: "/initiatives", label: "Initiatives" },
      ]}
    />
  );
}
