import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "About BINZEO",
  description: "Learn about BINZEO, the company building a connected ecosystem of technology, digital products, platforms, services, and business ventures.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About BINZEO | BINZEO",
    description: "Learn about BINZEO, the company building a connected ecosystem of technology, digital products, platforms, services, and business ventures.",
    url: "https://auth-binzeo.vercel.app/about",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO about" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About BINZEO | BINZEO",
    description: "Learn about BINZEO, the company building a connected ecosystem of technology, digital products, platforms, services, and business ventures.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function AboutPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="About"
      title="About BINZEO"
      description="Learn about BINZEO, the company building a connected ecosystem of technology, digital products, platforms, services, and business ventures."
      plannedFor="Company profile, mission, leadership, operating principles, and corporate information."
      relatedLinks={[
    { href: "/about/our-story", label: "Our Story" },
    { href: "/discover", label: "Discover" },
    { href: "/projects", label: "Projects" },
    { href: "/business", label: "Business" },
      ]}
    />
  );
}
