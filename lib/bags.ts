import type { BagSize } from "@/types/concrete";

/** Tolerance so floating-point noise (e.g. 23.000000000000004) does not add a bag. */
const EPSILON = 1e-9;

/** Whole bags needed to supply `volumeCuFt`. Always rounds up. */
export function bagsNeeded(volumeCuFt: number, bag: BagSize): number {
  if (volumeCuFt <= 0) return 0;
  return Math.ceil(volumeCuFt / bag.yieldCuFt - EPSILON);
}

/** Apply a waste/extra percentage to a volume. */
export function withWaste(volume: number, wastePercent: number): number {
  return volume * (1 + wastePercent / 100);
}
