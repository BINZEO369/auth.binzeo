import type { MetadataRoute } from "next";

const publicRoutes = [
  "",
  "about",
  "story",
  "brands",
  "ecosystem",
  "products",
  "platforms",
  "services",
  "technology",
  "news",
  "guides",
  "ventures",
  "initiatives",
  "careers",
  "contact",
  "privacy",
  "terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://auth-binzeo.vercel.app";

  return publicRoutes.map((route) => ({
    url: route ? `${baseUrl}/${route}` : `${baseUrl}/`,
    lastModified: new Date(),
    changeFrequency: route === "news" || route === "guides" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "privacy" || route === "terms" ? 0.4 : 0.7,
  }));
}
