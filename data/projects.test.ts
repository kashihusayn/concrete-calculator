import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/data/projects";
import { calculate } from "@/lib/calculate";
import { SHAPES } from "@/lib/shapes";
import { validateInputs } from "@/lib/validation";

/**
 * Every worked example printed on a project page must match what the
 * calculator actually produces.
 */
describe("project page worked examples", () => {
  for (const project of PROJECTS) {
    for (const example of project.examples) {
      it(`${project.slug}: ${example.title}`, () => {
        const { unitSystem, dimensions, quantity, wastePercent } = example.input;

        // The example inputs must pass the same validation users face.
        const values: Record<string, string> = {};
        for (const field of SHAPES[project.shape].fields) {
          const v = dimensions[field.key];
          values[field.key] = v === undefined || v === 0 ? "" : String(v);
        }
        const validation = validateInputs({
          shape: project.shape,
          unitSystem,
          values,
          quantity: String(quantity),
          waste: String(wastePercent),
          pricePerVolume: "",
          pricePerBag: "",
          priceBagId: "80lb",
        });
        expect(validation.valid).toBe(true);

        const r = calculate({ shape: project.shape, unitSystem, dimensions, quantity, wastePercent });
        expect(Math.abs(r.baseCuFt - example.expected.cuFt)).toBeLessThan(0.006);
        expect(Math.abs(r.baseCuYd - example.expected.cuYd)).toBeLessThan(0.006);
        expect(Math.abs(r.totalCuFt - example.expected.cuFtWithWaste)).toBeLessThan(0.006);
        expect(r.bags.find((b) => b.bag.id === "80lb")?.bags).toBe(example.expected.bags80);
      });
    }
  }

  it("related links point to existing pages", () => {
    const slugs = new Set(PROJECTS.map((p) => p.slug));
    for (const p of PROJECTS) for (const r of p.related) expect(slugs.has(r)).toBe(true);
  });

  it("every project has unique metadata", () => {
    const titles = PROJECTS.map((p) => p.metaTitle);
    const descriptions = PROJECTS.map((p) => p.metaDescription);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });
});
