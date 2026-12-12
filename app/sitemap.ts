import type { MetadataRoute } from "next";
import { INDEXABLE_ROUTES } from "@/lib/routes";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ROUTES.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: route.lastModified ?? siteConfig.legalLastUpdatedIso,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
