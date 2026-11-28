import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The official BINZEO Terms of Use page. Terms content will be connected and maintained here before publication.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Use | BINZEO",
    description: "The official BINZEO Terms of Use page. Terms content will be connected and maintained here before publication.",
    url: "https://auth-binzeo.vercel.app/terms",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO legal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use | BINZEO",
    description: "The official BINZEO Terms of Use page. Terms content will be connected and maintained here before publication.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function TermsPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Legal"
      title="Terms of Use"
      description="The official BINZEO Terms of Use page. Terms content will be connected and maintained here before publication."
      plannedFor="Website terms, acceptable use, intellectual property, service conditions, liability, and updates."
      relatedLinks={[
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/contact", label: "Contact" },
      ]}
    />
  );
}
