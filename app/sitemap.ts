import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://stephsglowingcleans.com.au",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1
    }
  ];
}
