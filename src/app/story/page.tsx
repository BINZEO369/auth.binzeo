import type { Metadata } from "next";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";

export const metadata: Metadata = {
  title: "Our Story",
  description: "The future home of BINZEO's story, milestones, ideas, and the people behind its growing technology ecosystem.",
  alternates: { canonical: "/story" },
  openGraph: {
    title: "Our Story | BINZEO",
    description: "The future home of BINZEO's story, milestones, ideas, and the people behind its growing technology ecosystem.",
    url: "https://auth-binzeo.vercel.app/story",
    type: "website",
    siteName: "BINZEO",
    images: [{ url: "/images/hero-static.jpg", alt: "BINZEO our story" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Story | BINZEO",
    description: "The future home of BINZEO's story, milestones, ideas, and the people behind its growing technology ecosystem.",
    images: ["/images/hero-static.jpg"],
  },
};

export default function StoryPage() {
  return (
    <CorporatePlaceholderPage
      eyebrow="Our Story"
      title="Our Story"
      description="The future home of BINZEO's story, milestones, ideas, and the people behind its growing technology ecosystem."
      plannedFor="Company history, milestones, principles, and the evolution of BINZEO."
      relatedLinks={[
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
    { href: "/contact", label: "Contact" },
      ]}
    />
  );
}
