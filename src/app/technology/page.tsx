import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Technology & Innovation",
  description: "Follow BINZEO's technology direction, research, product thinking, and innovation initiatives.",
  alternates: { canonical: "/technology" },
  openGraph: {
    title: "Technology & Innovation | BINZEO",
    description: "Follow BINZEO's technology direction, research, product thinking, and innovation initiatives.",
    url: "https://auth-binzeo.vercel.app/technology",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO technology & innovation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Technology & Innovation | BINZEO",
    description: "Follow BINZEO's technology direction, research, product thinking, and innovation initiatives.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function TechnologyPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Technology & Innovation"
      title="Technology & Innovation"
      description="Follow BINZEO's technology direction, research, product thinking, and innovation initiatives."
      plannedFor="Technology areas, research notes, innovation projects, engineering principles, and announcements."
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
