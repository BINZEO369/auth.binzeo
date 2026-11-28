import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Contact BINZEO",
  description: "Find the future contact points for BINZEO, its brands, services, partnerships, and media enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact BINZEO | BINZEO",
    description: "Find the future contact points for BINZEO, its brands, services, partnerships, and media enquiries.",
    url: "https://auth-binzeo.vercel.app/contact",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO contact" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact BINZEO | BINZEO",
    description: "Find the future contact points for BINZEO, its brands, services, partnerships, and media enquiries.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function ContactPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Contact"
      title="Contact BINZEO"
      description="Find the future contact points for BINZEO, its brands, services, partnerships, and media enquiries."
      plannedFor="Contact forms, department routing, partnership enquiries, support routes, and office information."
      relatedLinks={[
    { href: "/about", label: "About BINZEO" },
    { href: "/careers", label: "Careers" },
    { href: "/contact", label: "Contact" },
    { href: "/legal/privacy", label: "Privacy" },
      ]}
    />
  );
}
