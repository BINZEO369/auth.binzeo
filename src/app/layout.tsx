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
  title: {
    default: "Binzeo Account — Your Secure Account",
    template: "%s | Binzeo Account",
  },
  description:
    "Create, manage, and secure your BINZEO account.",
  keywords: ["BINZEO", "Account", "Digital Account", "Security"],
  authors: [{ name: "Binzeo Labs" }],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "Binzeo Account — Your Secure Account",
    description: "Create, manage, and secure your BINZEO account.",
    type: "website",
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
