import { describe, expect, it } from "vitest";
import { bagsNeeded, withWaste } from "@/lib/bags";
import { BAG_SIZES, SOURCES, getBagSize } from "@/lib/concrete-constants";
import { cylinderVolume, rectangularVolume, stepsVolume } from "@/lib/volume";

const bag = (id: string) => {
  const b = getBagSize(id);
  if (!b) throw new Error(id);
  return b;
};

describe("geometry", () => {
  it("rectangular volume", () => {
    expect(rectangularVolume(10, 10, 4 / 12)).toBeCloseTo(33.3333, 4);
  });

  it("cylinder volume", () => {
    expect(cylinderVolume(1, 4)).toBeCloseTo(Math.PI, 10);
    expect(cylinderVolume(2, 1)).toBeCloseTo(Math.PI, 10);
  });

  it("steps as stacked blocks", () => {
    // 3 steps, 7 in rise, 11 in run, 4 ft wide: 4 × 11/12 × 7/12 × 6
    expect(stepsVolume(3, 7 / 12, 11 / 12, 4)).toBeCloseTo(12.8333, 4);
    // One step equals a single block.
    expect(stepsVolume(1, 0.5, 1, 2)).toBeCloseTo(1, 10);
  });

  it("adds a top platform at full stair height", () => {
    const withPlatform = stepsVolume(3, 7 / 12, 11 / 12, 4, 3);
    // platform = 4 × 3 × (3 × 7/12) = 21
    expect(withPlatform - stepsVolume(3, 7 / 12, 11 / 12, 4)).toBeCloseTo(21, 10);
  });
});

describe("bags", () => {
  it("always rounds up to whole bags", () => {
    expect(bagsNeeded(0.61, bag("80lb"))).toBe(2);
    expect(bagsNeeded(0.6, bag("80lb"))).toBe(1);
    expect(bagsNeeded(36.6667, bag("80lb"))).toBe(62);
  });

  it("does not add a bag because of floating-point noise", () => {
    // 0.1 + 0.2 = 0.30000000000000004
    expect(bagsNeeded(0.1 + 0.2, bag("40lb"))).toBe(1);
    expect(bagsNeeded(0.6 * 3, bag("60lb"))).toBe(4);
  });

  it("returns zero for zero volume", () => {
    expect(bagsNeeded(0, bag("80lb"))).toBe(0);
  });

  it("applies the waste factor", () => {
    expect(withWaste(100, 10)).toBeCloseTo(110, 10);
    expect(withWaste(100, 0)).toBe(100);
  });

  it("every bag size cites an existing source", () => {
    const ids = new Set(SOURCES.map((s) => s.id));
    for (const b of BAG_SIZES) {
      expect(ids.has(b.sourceId)).toBe(true);
      expect(b.yieldCuFt).toBeGreaterThan(0);
    }
  });
});
