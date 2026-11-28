import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Our Brands",
  description: "Explore the brands owned, operated, and developed within the BINZEO ecosystem.",
  alternates: { canonical: "/brands" },
  openGraph: {
    title: "Our Brands | BINZEO",
    description: "Explore the brands owned, operated, and developed within the BINZEO ecosystem.",
    url: "https://auth-binzeo.vercel.app/brands",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO brands & ecosystem" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Brands | BINZEO",
    description: "Explore the brands owned, operated, and developed within the BINZEO ecosystem.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function BrandsPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Brands & Ecosystem"
      title="Our Brands"
      description="Explore the brands owned, operated, and developed within the BINZEO ecosystem."
      plannedFor="Brand identities, ownership context, operations, websites, products, and brand guidelines."
      relatedLinks={[
    { href: "/story", label: "Our Story" },
    { href: "/brands", label: "Our Brands" },
    { href: "/ecosystem", label: "Ecosystem" },
    { href: "/ventures", label: "Business Ventures" },
      ]}
    />
  );
}
