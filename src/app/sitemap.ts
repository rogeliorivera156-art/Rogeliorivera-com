import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-27");
  return [
    { url: "https://rogeliojrivera.com/", lastModified, changeFrequency: "monthly", priority: 1 },
    { url: "https://rogeliojrivera.com/privacy", lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: "https://rogeliojrivera.com/terms", lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
