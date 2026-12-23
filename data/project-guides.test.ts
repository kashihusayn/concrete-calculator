import { describe, expect, it } from "vitest";
import { SCENES } from "@/components/illustrations/registry";
import { PROJECT_GUIDES } from "./project-guides";
import { PROJECTS } from "./projects";

describe("keyword sections for calculator pages", () => {
  it("exist for every project calculator", () => {
    for (const p of PROJECTS) expect(PROJECT_GUIDES[p.slug], p.slug).toBeDefined();
  });

  it("are unique to each page", () => {
    const titles = Object.values(PROJECT_GUIDES).map((g) => g.stepsTitle);
    expect(new Set(titles).size).toBe(titles.length);
    const highlights = Object.values(PROJECT_GUIDES).flatMap((g) => g.highlights.map((h) => h.title));
    expect(new Set(highlights).size).toBe(highlights.length);
  });

  it("use the page keyword in the steps heading", () => {
    for (const p of PROJECTS) expect(PROJECT_GUIDES[p.slug].stepsTitle.toLowerCase()).toContain(p.keyword);
  });

  it("only show known pictures, each with a link, and no picture twice on a page", () => {
    for (const [slug, g] of Object.entries(PROJECT_GUIDES)) {
      const scenes = g.gallery.map((i) => i.scene);
      expect(new Set(scenes).size, slug).toBe(scenes.length);
      for (const item of g.gallery) {
        expect(SCENES[item.scene], item.scene).toBeDefined();
        expect(item.href.startsWith("/"), item.href).toBe(true);
      }
    }
  });

  it("have charts with a value in every cell", () => {
    for (const g of Object.values(PROJECT_GUIDES))
      for (const c of g.charts)
        for (const row of c.rows) {
          expect(row.length, c.title).toBe(c.columns.length);
          for (const cell of row) expect(cell).not.toMatch(/NaN|undefined|^0$/);
        }
  });

  it("slab chart matches the 10x10 worked example", () => {
    const row = PROJECT_GUIDES["concrete-slab"].charts[0].rows[0];
    expect(row).toEqual(["10 × 10 ft", "1.36", "62", "2.04", "92"]);
  });
});
