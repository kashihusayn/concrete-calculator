import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { formatNumber } from "@/lib/format";
import { BLOG_POSTS } from "./index";
import { bag, bagsPerCubicYard, postHole, POST_ACTUAL_IN, slab10x10, tube } from "./math";

describe("blog posts", () => {
  it("have a table of contents that matches every H2 in the body", () => {
    for (const p of BLOG_POSTS) {
      const html = renderToStaticMarkup(createElement(p.Body));
      const ids = [...html.matchAll(/<h2 id="([^"]+)"/g)].map((m) => m[1]);
      expect(html.match(/<h2/g)?.length, p.slug).toBe(ids.length);
      expect(p.toc.map((t) => t.id), p.slug).toEqual(ids);
    }
  });

  it("have unique, URL-safe slugs", () => {
    const slugs = BLOG_POSTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("have search-friendly titles and descriptions", () => {
    for (const p of BLOG_POSTS) {
      expect(p.metaTitle.length, p.slug).toBeLessThanOrEqual(60);
      expect(p.description.length, p.slug).toBeGreaterThanOrEqual(70);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(160);
      expect(p.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("are listed newest first", () => {
    const dates = BLOG_POSTS.map((p) => p.published);
    expect([...dates].sort().reverse()).toEqual(dates);
  });
});

describe("figures quoted in post metadata match the calculator", () => {
  it("10x10 slab", () => {
    const r = slab10x10(4);
    expect(formatNumber(r.cuFt)).toBe("33.33");
    expect(r.bags["80lb"]).toBe(62);
    const desc = BLOG_POSTS.find((p) => p.slug === "how-many-bags-of-concrete-for-a-10x10-slab")!.description;
    expect(desc).toContain("33.33 cu ft");
    expect(desc).toContain("62 bags of 80 lb");
  });

  it("sonotube bag counts", () => {
    expect(tube(8, 4).bags["80lb"]).toBe(3);
    expect(tube(10, 4).bags["80lb"]).toBe(4);
    expect(tube(12, 4).bags["80lb"]).toBe(6);
    expect(tube(10, 4).cuFt).toBeCloseTo(Math.PI * (5 / 12) ** 2 * 4, 10);
    const desc = BLOG_POSTS.find((p) => p.slug === "how-many-bags-of-concrete-for-a-sonotube")!.description;
    expect(desc).toContain("3 bags of 80 lb concrete at 8 in, 4 bags at 10 in and 6 at 12 in");
  });

  it("bag yields", () => {
    expect(bag("80lb").yieldCuFt).toBe(0.6);
    expect(bag("60lb").yieldCuFt).toBe(0.45);
    expect(bag("40lb").yieldCuFt).toBe(0.3);
    expect(bagsPerCubicYard(bag("80lb"))).toBe(45);
  });

  it("post hole subtracts the post", () => {
    const r = postHole(10, 3, POST_ACTUAL_IN["4x4"]);
    expect(r.hole).toBeCloseTo(Math.PI * (5 / 12) ** 2 * 3, 10);
    expect(r.concrete).toBeCloseTo(r.hole - (3.5 / 12) ** 2 * 3, 10);
  });
});
