import {
  CM_PER_METER,
  CUBIC_FEET_PER_CUBIC_YARD,
  CUBIC_METERS_PER_CUBIC_FOOT,
  INCHES_PER_FOOT,
  METERS_PER_FOOT,
} from "@/lib/concrete-constants";
import type { FieldKind, LengthUnit, UnitSystem } from "@/types/concrete";

/** The unit shown beside a field of a given kind in a given unit system. */
export function unitFor(kind: FieldKind, system: UnitSystem): LengthUnit | null {
  if (kind === "count") return null;
  if (system === "us") return kind === "long" ? "ft" : "in";
  return kind === "long" ? "m" : "cm";
}

export const UNIT_LABELS: Record<LengthUnit, { short: string; long: string }> = {
  ft: { short: "ft", long: "feet" },
  in: { short: "in", long: "inches" },
  m: { short: "m", long: "meters" },
  cm: { short: "cm", long: "centimeters" },
};

/** Convert a length in the given unit to feet. */
export function toFeet(value: number, unit: LengthUnit): number {
  switch (unit) {
    case "ft":
      return value;
    case "in":
      return value / INCHES_PER_FOOT;
    case "m":
      return value / METERS_PER_FOOT;
    case "cm":
      return value / CM_PER_METER / METERS_PER_FOOT;
  }
}

/** Convert a length in feet to the given unit. */
export function fromFeet(feet: number, unit: LengthUnit): number {
  switch (unit) {
    case "ft":
      return feet;
    case "in":
      return feet * INCHES_PER_FOOT;
    case "m":
      return feet * METERS_PER_FOOT;
    case "cm":
      return feet * METERS_PER_FOOT * CM_PER_METER;
  }
}

export function convertLength(value: number, from: LengthUnit, to: LengthUnit): number {
  return fromFeet(toFeet(value, from), to);
}

export function cubicFeetToCubicYards(cuFt: number): number {
  return cuFt / CUBIC_FEET_PER_CUBIC_YARD;
}

export function cubicYardsToCubicFeet(cuYd: number): number {
  return cuYd * CUBIC_FEET_PER_CUBIC_YARD;
}

export function cubicFeetToCubicMeters(cuFt: number): number {
  return cuFt * CUBIC_METERS_PER_CUBIC_FOOT;
}

export function cubicMetersToCubicFeet(cuM: number): number {
  return cuM / CUBIC_METERS_PER_CUBIC_FOOT;
}

/** Cubic meters in one cubic yard (≈ 0.764555). */
export const CUBIC_METERS_PER_CUBIC_YARD = CUBIC_FEET_PER_CUBIC_YARD * CUBIC_METERS_PER_CUBIC_FOOT;

/** Convert a price per cubic yard to a price per cubic meter, and back. */
export function pricePerCuYdToPerCuM(price: number): number {
  return price / CUBIC_METERS_PER_CUBIC_YARD;
}

export function pricePerCuMToPerCuYd(price: number): number {
  return price * CUBIC_METERS_PER_CUBIC_YARD;
}

/** Round to a fixed number of decimals, avoiding binary artifacts like 3.0480000000000005. */
export function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}
