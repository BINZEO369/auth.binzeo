import { notFound } from "next/navigation";
import CorporatePlaceholderPage from "@/components/public/CorporatePlaceholderPage";
import { getDirectoryPage } from "@/lib/public-route-catalog";

export default function RouteDirectoryPage({ segments }: { segments: string[] }) {
  const route = getDirectoryPage(segments);
  if (!route) notFound();

  return (
    <CorporatePlaceholderPage
      eyebrow={route.eyebrow}
      title={route.title}
      description={route.description}
      plannedFor={route.plannedFor}
      relatedLinks={route.relatedLinks}
    />
  );
}
