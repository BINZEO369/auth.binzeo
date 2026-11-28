import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "The official BINZEO Privacy Policy page. Policy content will be connected and maintained here before publication.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | BINZEO",
    description: "The official BINZEO Privacy Policy page. Policy content will be connected and maintained here before publication.",
    url: "https://auth-binzeo.vercel.app/privacy",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO legal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | BINZEO",
    description: "The official BINZEO Privacy Policy page. Policy content will be connected and maintained here before publication.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function PrivacyPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="The official BINZEO Privacy Policy page. Policy content will be connected and maintained here before publication."
      plannedFor="Privacy practices, data categories, processing purposes, user rights, retention, and contact details."
      relatedLinks={[
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/contact", label: "Contact" },
      ]}
    />
  );
}
