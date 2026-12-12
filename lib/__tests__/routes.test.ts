import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { BLOG_POSTS } from "@/content/blog";
import { PROJECTS } from "@/data/projects";
import { INDEXABLE_ROUTES } from "@/lib/routes";
import { calculatorLinks, footerLegalLinks, guideLinks, mainNav } from "@/lib/site-config";

const APP_DIR = join(process.cwd(), "app");

/** Static routes that have a page.tsx (dynamic segments excluded). */
function staticPageRoutes(dir = APP_DIR): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (!entry.startsWith("[")) out.push(...staticPageRoutes(full));
    } else if (entry === "page.tsx") {
      const rel = relative(APP_DIR, dir).split(sep).join("/");
      out.push(rel ? `/${rel}` : "/");
    }
  }
  return out;
}

function routeExists(path: string): boolean {
  if (staticPageRoutes().includes(path)) return true;
  const post = path.match(/^\/blog\/([^/]+)$/);
  if (post) return BLOG_POSTS.some((p) => p.slug === post[1]) && existsSync(join(APP_DIR, "blog", "[slug]", "page.tsx"));
  const match = path.match(/^\/calculators\/([^/]+)$/);
  return Boolean(match && PROJECTS.some((p) => p.slug === match[1]) && existsSync(join(APP_DIR, "calculators", "[slug]", "page.tsx")));
}

describe("routes", () => {
  it("every static page is in the sitemap", () => {
    const sitemapPaths = new Set(INDEXABLE_ROUTES.map((r) => r.path));
    for (const route of staticPageRoutes()) expect(sitemapPaths.has(route), route).toBe(true);
  });

  it("every sitemap entry has a page", () => {
    for (const r of INDEXABLE_ROUTES) expect(routeExists(r.path), r.path).toBe(true);
  });

  it("no duplicate sitemap entries", () => {
    const paths = INDEXABLE_ROUTES.map((r) => r.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("all navigation links resolve to pages", () => {
    for (const l of [...mainNav, ...calculatorLinks, ...guideLinks, ...footerLegalLinks]) {
      expect(routeExists(l.href), l.href).toBe(true);
    }
  });
});
