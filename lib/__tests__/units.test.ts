import { describe, expect, it } from "vitest";
import { CUBIC_FEET_PER_CUBIC_METER } from "@/lib/concrete-constants";
import {
  convertLength,
  cubicFeetToCubicMeters,
  cubicFeetToCubicYards,
  cubicMetersToCubicFeet,
  cubicYardsToCubicFeet,
  fromFeet,
  pricePerCuMToPerCuYd,
  pricePerCuYdToPerCuM,
  roundTo,
  toFeet,
} from "@/lib/units";

describe("length conversions", () => {
  it("uses exact definitions", () => {
    expect(toFeet(12, "in")).toBe(1);
    expect(fromFeet(1, "m")).toBeCloseTo(0.3048, 12);
    expect(convertLength(1, "in", "cm")).toBeCloseTo(2.54, 12);
    expect(convertLength(100, "cm", "m")).toBeCloseTo(1, 12);
  });

  it("round-trips in both directions", () => {
    for (const unit of ["ft", "in", "m", "cm"] as const) {
      expect(fromFeet(toFeet(7.25, unit), unit)).toBeCloseTo(7.25, 10);
    }
    expect(convertLength(convertLength(10, "ft", "m"), "m", "ft")).toBeCloseTo(10, 10);
  });
});

describe("volume conversions", () => {
  it("27 cubic feet is one cubic yard", () => {
    expect(cubicFeetToCubicYards(27)).toBe(1);
    expect(cubicYardsToCubicFeet(1)).toBe(27);
  });

  it("1 cubic meter is about 35.3147 cubic feet", () => {
    expect(CUBIC_FEET_PER_CUBIC_METER).toBeCloseTo(35.3147, 4);
    expect(cubicMetersToCubicFeet(1)).toBeCloseTo(35.3147, 4);
    expect(cubicFeetToCubicMeters(35.3147)).toBeCloseTo(1, 5);
  });

  it("converts prices per volume both ways", () => {
    expect(pricePerCuYdToPerCuM(100)).toBeCloseTo(130.795, 3);
    expect(pricePerCuMToPerCuYd(pricePerCuYdToPerCuM(150))).toBeCloseTo(150, 10);
  });
});

describe("roundTo", () => {
  it("removes floating-point noise", () => {
    expect(roundTo(3.0480000000000005, 3)).toBe(3.048);
    expect(roundTo(1.005, 2)).toBe(1.01);
  });
});
