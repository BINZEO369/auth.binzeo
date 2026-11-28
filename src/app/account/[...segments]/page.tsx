import type { Metadata } from "next";
import RouteDirectoryPage from "@/components/public/RouteDirectoryPage";
import { getDirectoryPageMetadata } from "@/lib/public-route-catalog";

type RouteProps = { params: Promise<{ segments: string[] }> };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { segments } = await params;
  return getDirectoryPageMetadata(["account", ...segments], true);
}

export default async function AccountDirectoryRoute({ params }: RouteProps) {
  const { segments } = await params;
  return <RouteDirectoryPage segments={["account", ...segments]} />;
}
