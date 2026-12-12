import { describe, expect, it } from "vitest";
import { calculate } from "@/lib/calculate";
import { convertInputsToSystem } from "@/lib/convert-inputs";
import { parseNumber, validateInputs, type CalculatorInputs } from "@/lib/validation";

const bagsFor = (r: ReturnType<typeof calculate>, id: string) =>
  r.bags.find((b) => b.bag.id === id)?.bags;

describe("calculate", () => {
  it("10 ft × 10 ft × 4 in slab", () => {
    const r = calculate({
      shape: "slab",
      unitSystem: "us",
      dimensions: { length: 10, width: 10, thickness: 4 },
      quantity: 1,
      wastePercent: 0,
    });
    expect(r.baseCuFt).toBeCloseTo(33.33, 2);
    expect(r.baseCuYd).toBeCloseTo(1.23, 2);
    expect(r.baseCuM).toBeCloseTo(0.944, 3);
    expect(bagsFor(r, "80lb")).toBe(56);
    expect(bagsFor(r, "60lb")).toBe(75);
    expect(bagsFor(r, "40lb")).toBe(112);
  });

  it("applies waste and quantity", () => {
    const r = calculate({
      shape: "slab",
      unitSystem: "us",
      dimensions: { length: 10, width: 10, thickness: 4 },
      quantity: 2,
      wastePercent: 10,
    });
    expect(r.baseCuFt).toBeCloseTo(66.667, 3);
    expect(r.totalCuFt).toBeCloseTo(73.333, 3);
    expect(r.totalCuYd).toBeCloseTo(2.716, 3);
    expect(bagsFor(r, "80lb")).toBe(123);
  });

  it("metric slab gives the same physical volume", () => {
    const r = calculate({
      shape: "slab",
      unitSystem: "metric",
      dimensions: { length: 3, width: 4, thickness: 10 },
      quantity: 1,
      wastePercent: 0,
    });
    expect(r.baseCuM).toBeCloseTo(1.2, 10);
    expect(r.baseCuFt).toBeCloseTo(42.378, 3);
  });

  it("us and metric agree for the same measurements", () => {
    const us = calculate({
      shape: "wall",
      unitSystem: "us",
      dimensions: { length: 10, height: 4, thickness: 8 },
      quantity: 1,
      wastePercent: 5,
    });
    const metric = calculate({
      shape: "wall",
      unitSystem: "metric",
      dimensions: { length: 3.048, height: 1.2192, thickness: 20.32 },
      quantity: 1,
      wastePercent: 5,
    });
    expect(metric.totalCuFt).toBeCloseTo(us.totalCuFt, 8);
  });

  it("column, footing, steps and circular slab", () => {
    const column = calculate({
      shape: "column",
      unitSystem: "us",
      dimensions: { diameter: 12, height: 4 },
      quantity: 1,
      wastePercent: 0,
    });
    expect(column.baseCuFt).toBeCloseTo(Math.PI, 8);

    const footing = calculate({
      shape: "footing",
      unitSystem: "us",
      dimensions: { length: 40, width: 16, depth: 8 },
      quantity: 1,
      wastePercent: 0,
    });
    expect(footing.baseCuFt).toBeCloseTo(35.556, 3);

    const steps = calculate({
      shape: "steps",
      unitSystem: "us",
      dimensions: { count: 3, rise: 7, run: 11, width: 4, platform: 36 },
      quantity: 1,
      wastePercent: 0,
    });
    expect(steps.baseCuFt).toBeCloseTo(33.833, 3);

    const circle = calculate({
      shape: "circularSlab",
      unitSystem: "us",
      dimensions: { diameter: 10, thickness: 4 },
      quantity: 1,
      wastePercent: 0,
    });
    expect(circle.baseCuFt).toBeCloseTo(26.18, 2);
  });

  it("only shows costs when a price is entered", () => {
    const base = {
      shape: "slab" as const,
      unitSystem: "us" as const,
      dimensions: { length: 27, width: 1, thickness: 12 },
      quantity: 1,
      wastePercent: 0,
    };
    const none = calculate(base);
    expect(none.readyMixCost).toBeUndefined();
    expect(none.bags.every((b) => b.cost === undefined)).toBe(true);

    const priced = calculate({ ...base, pricePerVolume: 150, pricePerBag: 6, priceBagId: "80lb" });
    expect(priced.readyMixCost).toBeCloseTo(150, 8); // exactly 1 cu yd
    expect(priced.bags.find((b) => b.bag.id === "80lb")?.cost).toBeCloseTo(45 * 6, 8);
    expect(priced.bags.find((b) => b.bag.id === "60lb")?.cost).toBeUndefined();
  });

  it("produces an explanation", () => {
    const r = calculate({
      shape: "slab",
      unitSystem: "us",
      dimensions: { length: 10, width: 10, thickness: 4 },
      quantity: 1,
      wastePercent: 10,
    });
    expect(r.steps.join("\n")).toContain("÷ 27");
    expect(r.steps[0]).toContain("4 in ÷ 12");
  });
});

describe("parseNumber", () => {
  it("accepts plain decimals", () => {
    expect(parseNumber("4")).toEqual({ ok: true, value: 4 });
    expect(parseNumber(" 4.5 ")).toEqual({ ok: true, value: 4.5 });
    expect(parseNumber(".5")).toEqual({ ok: true, value: 0.5 });
  });

  it("rejects empty, negative and non-numeric input", () => {
    expect(parseNumber("")).toEqual({ ok: false, reason: "empty" });
    expect(parseNumber("-3")).toEqual({ ok: false, reason: "negative" });
    expect(parseNumber("abc")).toEqual({ ok: false, reason: "invalid" });
    expect(parseNumber("4,5")).toEqual({ ok: false, reason: "invalid" });
    expect(parseNumber("1e3")).toEqual({ ok: false, reason: "invalid" });
    expect(parseNumber("Infinity")).toEqual({ ok: false, reason: "invalid" });
  });
});

const baseInputs: CalculatorInputs = {
  shape: "slab",
  unitSystem: "us",
  values: { length: "10", width: "10", thickness: "4" },
  quantity: "1",
  waste: "10",
  pricePerVolume: "",
  pricePerBag: "",
  priceBagId: "80lb",
};

describe("validateInputs", () => {
  it("accepts valid inputs", () => {
    const v = validateInputs(baseInputs);
    expect(v.valid).toBe(true);
    expect(v.values).toMatchObject({ length: 10, width: 10, thickness: 4, quantity: 1, waste: 10 });
  });

  it("rejects empty, zero, negative and text values", () => {
    const v = validateInputs({ ...baseInputs, values: { length: "", width: "0", thickness: "-2" } });
    expect(v.valid).toBe(false);
    expect(v.messages.length?.type).toBe("error");
    expect(v.messages.width?.text).toMatch(/greater than zero/);
    expect(v.messages.thickness?.text).toMatch(/negative/);
    const t = validateInputs({ ...baseInputs, values: { ...baseInputs.values, length: "ten" } });
    expect(t.messages.length?.type).toBe("error");
  });

  it("warns, without blocking, on unusual values", () => {
    const thick = validateInputs({ ...baseInputs, values: { ...baseInputs.values, thickness: "480" } });
    expect(thick.valid).toBe(true);
    expect(thick.messages.thickness?.type).toBe("warning");

    const thin = validateInputs({ ...baseInputs, values: { ...baseInputs.values, thickness: "0.01" } });
    expect(thin.valid).toBe(true);
    expect(thin.messages.thickness?.type).toBe("warning");
  });

  it("rejects absurdly large dimensions", () => {
    const v = validateInputs({ ...baseInputs, values: { ...baseInputs.values, length: "999999" } });
    expect(v.valid).toBe(false);
  });

  it("validates quantity, waste and steps count", () => {
    expect(validateInputs({ ...baseInputs, quantity: "1.5" }).messages.quantity?.type).toBe("error");
    expect(validateInputs({ ...baseInputs, quantity: "0" }).valid).toBe(false);
    expect(validateInputs({ ...baseInputs, waste: "" }).values.waste).toBe(0);
    expect(validateInputs({ ...baseInputs, waste: "150" }).valid).toBe(false);
    expect(validateInputs({ ...baseInputs, waste: "30" }).messages.waste?.type).toBe("warning");

    const steps = validateInputs({
      ...baseInputs,
      shape: "steps",
      values: { count: "2.5", rise: "7", run: "11", width: "4", platform: "" },
    });
    expect(steps.messages.count?.type).toBe("error");
    expect(steps.messages.platform).toBeUndefined();
  });

  it("treats optional prices as optional but rejects bad ones", () => {
    expect(validateInputs({ ...baseInputs, pricePerBag: "" }).valid).toBe(true);
    expect(validateInputs({ ...baseInputs, pricePerBag: "-5" }).valid).toBe(false);
  });
});

describe("convertInputsToSystem", () => {
  it("converts values instead of reinterpreting them", () => {
    const metric = convertInputsToSystem({ ...baseInputs, pricePerVolume: "150" }, "metric");
    expect(metric.values).toEqual({ length: "3.048", width: "3.048", thickness: "10.16" });
    expect(Number(metric.pricePerVolume)).toBeCloseTo(196.19, 2);

    const back = convertInputsToSystem(metric, "us");
    expect(back.values).toEqual({ length: "10", width: "10", thickness: "4" });
  });

  it("leaves invalid text untouched", () => {
    const r = convertInputsToSystem({ ...baseInputs, values: { length: "abc", width: "", thickness: "4" } }, "metric");
    expect(r.values.length).toBe("abc");
    expect(r.values.width).toBe("");
  });

  it("keeps totals the same after switching", () => {
    const toResult = (inp: CalculatorInputs) => {
      const v = validateInputs(inp);
      return calculate({
        shape: inp.shape,
        unitSystem: inp.unitSystem,
        dimensions: v.values,
        quantity: v.values.quantity,
        wastePercent: v.values.waste,
      });
    };
    const us = toResult(baseInputs);
    const metric = toResult(convertInputsToSystem(baseInputs, "metric"));
    expect(metric.totalCuFt).toBeCloseTo(us.totalCuFt, 6);
  });
});
