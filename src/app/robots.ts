import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = "https://auth-binzeo.vercel.app";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/signin",
        "/login",
        "/signup",
        "/logout",
        "/forgot-password",
        "/account",
        "/authorize",
        "/dashboard",
        "/payment",
        "/u/",
      ],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
