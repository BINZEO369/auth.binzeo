import type { Metadata } from "next";
import RouteDirectoryPage from "@/components/public/RouteDirectoryPage";
import { getDirectoryPageMetadata } from "@/lib/public-route-catalog";

type RouteProps = { params: Promise<{ path: string[] }> };

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { path } = await params;
  return getDirectoryPageMetadata(path);
}

export default async function PublicDirectoryRoute({ params }: RouteProps) {
  const { path } = await params;
  return <RouteDirectoryPage segments={path} />;
}
