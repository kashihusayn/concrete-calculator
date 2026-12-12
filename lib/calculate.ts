import { bagsNeeded, withWaste } from "@/lib/bags";
import { BAG_SIZES, CUBIC_FEET_PER_CUBIC_METER } from "@/lib/concrete-constants";
import { formatNumber, plural } from "@/lib/format";
import { SHAPES } from "@/lib/shapes";
import {
  UNIT_LABELS,
  convertLength,
  cubicFeetToCubicMeters,
  cubicFeetToCubicYards,
  unitFor,
} from "@/lib/units";
import { cylinderVolume, rectangularVolume, stepsVolume } from "@/lib/volume";
import type { BagResult, CalculationResult, Shape, UnitSystem } from "@/types/concrete";

export interface CalculationInput {
  shape: Shape;
  unitSystem: UnitSystem;
  /** Dimension values in the unit shown beside each field (ft/in or m/cm; counts as-is). */
  dimensions: Record<string, number>;
  quantity: number;
  wastePercent: number;
  /** Price per cubic yard (US) or per cubic meter (metric). Optional. */
  pricePerVolume?: number;
  pricePerBag?: number;
  priceBagId?: string;
}

/** Volume of one piece, with all lengths already in the same unit. */
export function pieceVolume(shape: Shape, d: Record<string, number>): number {
  switch (shape) {
    case "slab":
      return rectangularVolume(d.length, d.width, d.thickness);
    case "footing":
      return rectangularVolume(d.length, d.width, d.depth);
    case "wall":
      return rectangularVolume(d.length, d.height, d.thickness);
    case "column":
      return cylinderVolume(d.diameter, d.height);
    case "circularSlab":
      return cylinderVolume(d.diameter, d.thickness);
    case "steps":
      return stepsVolume(d.count, d.rise, d.run, d.width, d.platform ?? 0);
  }
}

const n4 = (v: number) => formatNumber(v, 4);
const n2 = (v: number) => formatNumber(v, 2);

function formulaLine(shape: Shape, d: Record<string, number>, u: string, volume: string): string[] {
  const x = (v: number) => `${n4(v)} ${u}`;
  switch (shape) {
    case "slab":
      return [`Volume of one slab = ${x(d.length)} × ${x(d.width)} × ${x(d.thickness)} = ${volume}`];
    case "footing":
      return [`Volume of one footing = ${x(d.length)} × ${x(d.width)} × ${x(d.depth)} = ${volume}`];
    case "wall":
      return [`Volume of one wall = ${x(d.length)} × ${x(d.height)} × ${x(d.thickness)} = ${volume}`];
    case "column":
      return [`Volume of one column = π × (${x(d.diameter)} ÷ 2)² × ${x(d.height)} = ${volume}`];
    case "circularSlab":
      return [`Volume of one circular slab = π × (${x(d.diameter)} ÷ 2)² × ${x(d.thickness)} = ${volume}`];
    case "steps": {
      const n = d.count;
      const lines = [
        `Stairs = ${x(d.width)} × ${x(d.run)} × ${x(d.rise)} × ${n} × (${n} + 1) ÷ 2`,
      ];
      if (d.platform) {
        lines.push(`Top platform = ${x(d.width)} × ${x(d.platform)} × (${n} × ${x(d.rise)})`);
      }
      lines.push(`Volume of one set of steps = ${volume}`);
      return lines;
    }
  }
}

/**
 * Turn validated inputs into volumes, bag counts, optional costs and a
 * step-by-step explanation. Pure function: no side effects.
 */
export function calculate(input: CalculationInput): CalculationResult {
  const { shape, unitSystem, dimensions, quantity, wastePercent } = input;
  const def = SHAPES[shape];
  const baseUnit = unitSystem === "us" ? "ft" : "m";
  const steps: string[] = [];

  // 1. Convert every length to the base unit (ft or m) so the formula uses one unit.
  const base: Record<string, number> = {};
  for (const field of def.fields) {
    const raw = dimensions[field.key] ?? 0;
    const unit = unitFor(field.kind, unitSystem);
    if (!unit) {
      base[field.key] = raw;
      continue;
    }
    base[field.key] = convertLength(raw, unit, baseUnit);
    if (unit !== baseUnit && raw > 0) {
      const divisor = unit === "in" ? "÷ 12" : "÷ 100";
      steps.push(
        `${field.label}: ${n4(raw)} ${UNIT_LABELS[unit].short} ${divisor} = ${n4(base[field.key])} ${baseUnit}`,
      );
    }
  }

  // 2. Volume of one piece in the base unit cubed.
  const pieceBase = pieceVolume(shape, base);
  const cubic = unitSystem === "us" ? "cu ft" : "m³";
  steps.push(...formulaLine(shape, base, baseUnit, `${n4(pieceBase)} ${cubic}`));

  const pieceCuFt = unitSystem === "us" ? pieceBase : pieceBase * CUBIC_FEET_PER_CUBIC_METER;
  const baseCuFt = pieceCuFt * quantity;
  const totalCuFt = withWaste(baseCuFt, wastePercent);

  if (quantity > 1) {
    steps.push(
      `× ${quantity} pieces = ${n2(pieceBase * quantity)} ${cubic}`,
    );
  }

  // 3. Unit conversions.
  if (unitSystem === "metric") {
    steps.push(`Cubic feet = ${n4(pieceBase * quantity)} m³ × 35.3147 = ${n2(baseCuFt)} cu ft`);
  }
  steps.push(`Cubic yards = ${n2(baseCuFt)} cu ft ÷ 27 = ${n2(cubicFeetToCubicYards(baseCuFt))} cu yd`);

  if (wastePercent > 0) {
    steps.push(
      `With ${n2(wastePercent)}% extra: ${n2(baseCuFt)} cu ft × ${formatNumber(1 + wastePercent / 100, 4)} = ${n2(totalCuFt)} cu ft (${n2(cubicFeetToCubicYards(totalCuFt))} cu yd, ${n2(cubicFeetToCubicMeters(totalCuFt))} m³)`,
    );
  }

  // 4. Bags.
  const bags: BagResult[] = BAG_SIZES.map((bag) => {
    const count = bagsNeeded(totalCuFt, bag);
    const result: BagResult = { bag, bags: count, bagsBeforeWaste: bagsNeeded(baseCuFt, bag) };
    if (input.pricePerBag && input.priceBagId === bag.id) result.cost = count * input.pricePerBag;
    return result;
  });

  const example = bags.find((b) => b.bag.id === "80lb") ?? bags[0];
  steps.push(
    `Bags = volume ÷ yield per bag, rounded up. For ${example.bag.label} bags: ${n2(totalCuFt)} cu ft ÷ ${example.bag.yieldCuFt} cu ft = ${n2(totalCuFt / example.bag.yieldCuFt)} → ${example.bags} ${plural(example.bags, "bag", "bags")}`,
  );

  // 5. Optional ready-mix cost.
  let readyMixCost: number | undefined;
  if (input.pricePerVolume) {
    const orderedVolume =
      unitSystem === "us" ? cubicFeetToCubicYards(totalCuFt) : cubicFeetToCubicMeters(totalCuFt);
    readyMixCost = orderedVolume * input.pricePerVolume;
  }

  return {
    shape,
    unitSystem,
    quantity,
    wastePercent,
    pieceCuFt,
    baseCuFt,
    totalCuFt,
    baseCuYd: cubicFeetToCubicYards(baseCuFt),
    totalCuYd: cubicFeetToCubicYards(totalCuFt),
    baseCuM: cubicFeetToCubicMeters(baseCuFt),
    totalCuM: cubicFeetToCubicMeters(totalCuFt),
    bags,
    readyMixCost,
    steps,
  };
}
