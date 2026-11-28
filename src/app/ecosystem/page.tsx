import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "BINZEO Ecosystem",
  description: "A central view of BINZEO's connected brands, ventures, products, platforms, services, and initiatives.",
  alternates: { canonical: "/ecosystem" },
  openGraph: {
    title: "BINZEO Ecosystem | BINZEO",
    description: "A central view of BINZEO's connected brands, ventures, products, platforms, services, and initiatives.",
    url: "https://auth-binzeo.vercel.app/ecosystem",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO ecosystem" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "BINZEO Ecosystem | BINZEO",
    description: "A central view of BINZEO's connected brands, ventures, products, platforms, services, and initiatives.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function EcosystemPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Ecosystem"
      title="BINZEO Ecosystem"
      description="A central view of BINZEO's connected brands, ventures, products, platforms, services, and initiatives."
      plannedFor="Relationships between BINZEO brands, shared capabilities, operating areas, and ecosystem updates."
      relatedLinks={[
    { href: "/story", label: "Our Story" },
    { href: "/brands", label: "Our Brands" },
    { href: "/ecosystem", label: "Ecosystem" },
    { href: "/ventures", label: "Business Ventures" },
      ]}
    />
  );
}
