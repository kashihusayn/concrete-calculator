import { BLOG_POSTS } from "@/content/blog";
import { PROJECTS } from "@/data/projects";

export interface SitemapRoute {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  /** ISO date; defaults to the site-wide review date. */
  lastModified?: string;
}

/**
 * Every canonical, indexable page. Used by app/sitemap.ts. When you add a
 * page, add it here too (a unit test checks the list against app/ routes).
 */
/** Date of the last substantive content change to the main pages (ISO). */
const CONTENT_UPDATED = "2026-12-24";

export const INDEXABLE_ROUTES: SitemapRoute[] = [
  { path: "/", priority: 1, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/calculators", priority: 0.7, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  ...PROJECTS.map((p) => ({ path: `/calculators/${p.slug}`, priority: 0.9, changeFrequency: "monthly" as const, lastModified: CONTENT_UPDATED })),
  { path: "/calculators/concrete-cost", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-24" },
  { path: "/guides", priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/guides/how-to-measure-for-concrete", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/cubic-yards-explained", priority: 0.7, changeFrequency: "monthly" },
  { path: "/guides/concrete-bags-vs-ready-mix", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly", lastModified: CONTENT_UPDATED },
  ...BLOG_POSTS.map((p) => ({
    path: `/blog/${p.slug}`,
    priority: 0.6,
    changeFrequency: "monthly" as const,
    lastModified: p.updated ?? p.published,
  })),
  { path: "/faq", priority: 0.6, changeFrequency: "monthly", lastModified: CONTENT_UPDATED },
  { path: "/methodology", priority: 0.5, changeFrequency: "yearly" },
  { path: "/about", priority: 0.4, changeFrequency: "yearly", lastModified: CONTENT_UPDATED },
  { path: "/authors/kashif-hussain", priority: 0.4, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.3, changeFrequency: "yearly" },
  { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.2, changeFrequency: "yearly" },
];
