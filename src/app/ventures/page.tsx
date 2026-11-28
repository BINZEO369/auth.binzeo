import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Business Ventures",
  description: "An overview of BINZEO business initiatives, ventures, and opportunities being developed for the future.",
  alternates: { canonical: "/ventures" },
  openGraph: {
    title: "Business Ventures | BINZEO",
    description: "An overview of BINZEO business initiatives, ventures, and opportunities being developed for the future.",
    url: "https://auth-binzeo.vercel.app/ventures",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO business ventures" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Ventures | BINZEO",
    description: "An overview of BINZEO business initiatives, ventures, and opportunities being developed for the future.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function VenturesPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Business Ventures"
      title="Business Ventures"
      description="An overview of BINZEO business initiatives, ventures, and opportunities being developed for the future."
      plannedFor="Venture profiles, business areas, partnerships, operating status, and initiative updates."
      relatedLinks={[
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/contact", label: "Contact" },
      ]}
    />
  );
}
