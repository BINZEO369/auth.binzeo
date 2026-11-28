import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Services",
  description: "Learn about the technology, digital, and business services provided through BINZEO and its owned ventures.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | BINZEO",
    description: "Learn about the technology, digital, and business services provided through BINZEO and its owned ventures.",
    url: "https://auth-binzeo.vercel.app/services",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | BINZEO",
    description: "Learn about the technology, digital, and business services provided through BINZEO and its owned ventures.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function ServicesPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Services"
      title="Services"
      description="Learn about the technology, digital, and business services provided through BINZEO and its owned ventures."
      plannedFor="Service categories, capabilities, delivery information, support, and service updates."
      relatedLinks={[
    { href: "/products", label: "Products" },
    { href: "/services", label: "Services" },
    { href: "/services/categories", label: "Categories" },
    { href: "/services/business", label: "Business services" },
    { href: "/services/enterprise", label: "Enterprise services" },
    { href: "/services/custom-solutions", label: "Custom solutions" },
      ]}
    />
  );
}
