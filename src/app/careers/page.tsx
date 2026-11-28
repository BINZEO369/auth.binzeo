import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Careers at BINZEO",
  description: "The future home for BINZEO opportunities, teams, culture, and ways to build the next generation of digital experiences.",
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers at BINZEO | BINZEO",
    description: "The future home for BINZEO opportunities, teams, culture, and ways to build the next generation of digital experiences.",
    url: "https://auth-binzeo.vercel.app/careers",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO careers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at BINZEO | BINZEO",
    description: "The future home for BINZEO opportunities, teams, culture, and ways to build the next generation of digital experiences.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function CareersPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Careers"
      title="Careers at BINZEO"
      description="The future home for BINZEO opportunities, teams, culture, and ways to build the next generation of digital experiences."
      plannedFor="Open roles, teams, hiring process, workplace principles, and candidate information."
      relatedLinks={[
    { href: "/about", label: "About BINZEO" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
    { href: "/legal/privacy", label: "Privacy" },
      ]}
    />
  );
}
