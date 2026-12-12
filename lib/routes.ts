import { PROJECTS } from "@/data/projects";

export interface SitemapRoute {
  path: string;
  priority: number;
  changeFrequency: "monthly" | "yearly";
}

/**
 * Every canonical, indexable page. Used by app/sitemap.ts. When you add a
 * page, add it here too (a unit test checks the list against app/ routes).
 */
export const INDEXABLE_ROUTES: SitemapRoute[] = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/calculators", priority: 0.7, changeFrequency: "monthly" },
  ...PROJECTS.map((p) => ({ path: `/calculators/${p.slug}`, priority: 0.9, changeFrequency: "monthly" as const })),
  { path: "/guides", priority: 0.6, changeFrequency: "monthly" },
  { path: "/guides/how-to-measure-for-concrete", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/cubic-yards-explained", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/concrete-bags-vs-ready-mix", priority: 0.7, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
  { path: "/methodology", priority: 0.5, changeFrequency: "yearly" },
  { path: "/about", priority: 0.4, changeFrequency: "yearly" },
  { path: "/authors/kashif-hussain", priority: 0.4, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.2, changeFrequency: "yearly" },
];
