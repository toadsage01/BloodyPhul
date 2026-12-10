import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: BRAND.domain, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BRAND.domain}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BRAND.domain}/checkout`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];
}
