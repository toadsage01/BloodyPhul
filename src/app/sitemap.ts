import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";
import { BRAND } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: MetadataRoute.Sitemap = [
    { url: BRAND.domain, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BRAND.domain}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BRAND.domain}/phool-dei`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BRAND.domain}/craft`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
  ];
  for (const p of PRODUCTS) {
    routes.push({
      url: `${BRAND.domain}/shop/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }
  return routes;
}
