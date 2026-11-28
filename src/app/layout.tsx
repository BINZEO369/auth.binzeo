import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PrivacyControls from "@/components/privacy/PrivacyControls";
import { getCentralSession } from "@/lib/central-session";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://auth-binzeo.vercel.app"),
  manifest: "/manifest.json",
  title: {
    default: "BINZEO | Technology, Digital Products & Business Solutions",
    template: "%s | BINZEO",
  },
  description:
    "Discover BINZEO, a technology-driven company developing digital products, online platforms, and business solutions across industries.",
  keywords: [
    "BINZEO",
    "BINZEO Company",
    "BINZEO Technology",
    "Digital Products",
    "Digital Platforms",
    "Technology Services",
    "Business Ventures",
    "Digital Innovation",
  ],
  authors: [{ name: "Binzeo Labs" }],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "BINZEO | Technology, Digital Products & Business Solutions",
    description:
      "Discover BINZEO, a technology-driven company developing digital products, online platforms, and business solutions across industries.",
    type: "website",
    url: "https://auth-binzeo.vercel.app/",
    siteName: "BINZEO",
    images: [
      {
        url: "/images/hero-static.jpg",
        width: 570,
        height: 855,
        alt: "BINZEO technology and digital products ecosystem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BINZEO | Technology, Digital Products & Business Solutions",
    description:
      "Discover BINZEO, a technology-driven company developing digital products, online platforms, and business solutions across industries.",
    images: ["/images/hero-static.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCentralSession();

  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-dvh flex-col antialiased">
        <Header isLoggedIn={Boolean(user)} />
        <div className="flex min-h-[calc(100dvh-72px)] min-w-0 flex-none flex-col pt-[72px]">{children}</div>
        <Footer isLoggedIn={Boolean(user)} />
        <PrivacyControls />
      </body>
    </html>
  );
}
