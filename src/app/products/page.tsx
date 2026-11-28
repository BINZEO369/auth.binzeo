import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Products & Digital Solutions",
  description: "Discover the digital products and technology solutions being developed across the BINZEO ecosystem.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Products & Digital Solutions | BINZEO",
    description: "Discover the digital products and technology solutions being developed across the BINZEO ecosystem.",
    url: "https://auth-binzeo.vercel.app/products",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO products" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Products & Digital Solutions | BINZEO",
    description: "Discover the digital products and technology solutions being developed across the BINZEO ecosystem.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function ProductsPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Products"
      title="Products & Digital Solutions"
      description="Discover the digital products and technology solutions being developed across the BINZEO ecosystem."
      plannedFor="Product catalog, product detail, availability, specifications, and future product updates."
      relatedLinks={[
    { href: "/products", label: "Products" },
    { href: "/products/categories", label: "Categories" },
    { href: "/products/features", label: "Features" },
    { href: "/products/specifications", label: "Specifications" },
    { href: "/services", label: "Services" },
      ]}
    />
  );
}
