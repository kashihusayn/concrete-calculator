import type { MetadataRoute } from "next";
import { PROJECT_SCENES, sceneSrc, type SceneName } from "@/components/illustrations/registry";
import { PROJECT_GUIDES } from "@/data/project-guides";
import { INDEXABLE_ROUTES } from "@/lib/routes";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const PROCESS: SceneName[] = ["process-measure", "process-calc", "process-materials"];

/** Illustrations shown on each page, listed in the sitemap so image search can find them. */
const PAGE_IMAGES: Record<string, SceneName[]> = {
  "/": ["hero", ...PROCESS, "bags", "cubic-yard", "truck", "subgrade", "sonotubes", "slab", "column"],
  "/calculators": Object.values(PROJECT_SCENES),
  ...Object.fromEntries(
    Object.entries(PROJECT_SCENES).map(([slug, scene]) => [
      `/calculators/${slug}`,
      [scene, ...(PROJECT_GUIDES[slug]?.gallery.map((g) => g.scene) ?? [])],
    ]),
  ),
  "/calculators/concrete-cost": ["truck", "cost-calculator", "cost-compare"],
  "/guides": ["measure", "cubic-yard", "truck"],
  "/guides/how-to-measure-for-concrete": ["measure"],
  "/guides/cubic-yards-explained": ["cubic-yard"],
  "/guides/concrete-bags-vs-ready-mix": ["truck"],
  "/blog": ["sonotubes", "slab", "column", "bags"],
  "/blog/how-many-bags-of-concrete-for-a-10x10-slab": ["slab"],
  "/blog/how-many-bags-of-concrete-for-a-sonotube": ["sonotubes"],
  "/blog/how-much-concrete-for-a-fence-post": ["column"],
  "/blog/how-many-cubic-feet-in-a-bag-of-concrete": ["bags"],
  "/about": ["hero"],
};

export default function sitemap(): MetadataRoute.Sitemap {
  return INDEXABLE_ROUTES.map((route) => {
    const images = PAGE_IMAGES[route.path];
    return {
      url: absoluteUrl(route.path),
      lastModified: route.lastModified ?? siteConfig.legalLastUpdatedIso,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(images && { images: images.map((name) => absoluteUrl(sceneSrc(name))) }),
    };
  });
}
