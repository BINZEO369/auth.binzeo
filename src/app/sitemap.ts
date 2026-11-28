import type { MetadataRoute } from "next";
import { PUBLIC_XML_SITEMAP_PATHS } from "@/lib/public-route-catalog";

const baseUrl = "https://auth-binzeo.vercel.app";
const updatedAt = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return PUBLIC_XML_SITEMAP_PATHS.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: updatedAt,
    changeFrequency: ["/news", "/stories", "/blog", "/events"].includes(path)
      ? "weekly"
      : "monthly",
    priority: path === "/" ? 1 : path.split("/").filter(Boolean).length === 1 ? 0.7 : 0.55,
  }));
}
