/**
 * Figures quoted in blog posts, computed from the same sourced constants and
 * functions the calculator uses, so posts and tool never disagree.
 */
import { bagsNeeded, withWaste } from "@/lib/bags";
import { BAG_SIZES, CUBIC_FEET_PER_CUBIC_METER, CUBIC_FEET_PER_CUBIC_YARD, DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { cubicFeetToCubicYards } from "@/lib/units";
import { cylinderVolume, rectangularVolume } from "@/lib/volume";
import type { BagSize } from "@/types/concrete";

export function bag(id: string): BagSize {
  const b = BAG_SIZES.find((x) => x.id === id);
  if (!b) throw new Error(`Unknown bag size ${id}`);
  return b;
}

/** 10 × 10 ft slab at a given thickness in inches. */
export function slab10x10(thicknessIn: number, wastePercent = DEFAULT_WASTE_PERCENT) {
  const cuFt = rectangularVolume(10, 10, thicknessIn / 12);
  const withExtra = withWaste(cuFt, wastePercent);
  return {
    thicknessIn,
    cuFt,
    cuYd: cubicFeetToCubicYards(cuFt),
    withExtra,
    withExtraCuYd: cubicFeetToCubicYards(withExtra),
    bags: {
      "80lb": bagsNeeded(withExtra, bag("80lb")),
      "60lb": bagsNeeded(withExtra, bag("60lb")),
      "40lb": bagsNeeded(withExtra, bag("40lb")),
    },
    bagsNoExtra: {
      "80lb": bagsNeeded(cuFt, bag("80lb")),
      "60lb": bagsNeeded(cuFt, bag("60lb")),
      "40lb": bagsNeeded(cuFt, bag("40lb")),
    },
  };
}

/** Actual cross-section of common dressed (surfaced) square posts, in inches. */
export const POST_ACTUAL_IN = { "4x4": 3.5, "6x6": 5.5 } as const;

/** Concrete around one square post set in a round hole, all inputs in inches / feet. */
export function postHole(holeDiameterIn: number, depthFt: number, postSideIn: number) {
  const hole = cylinderVolume(holeDiameterIn / 12, depthFt);
  const post = rectangularVolume(postSideIn / 12, postSideIn / 12, depthFt);
  return { hole, post, concrete: hole - post };
}

export function bagsPerCubicYard(b: BagSize): number {
  return bagsNeeded(CUBIC_FEET_PER_CUBIC_YARD, b);
}

export function bagsPerCubicMeter(b: BagSize): number {
  return bagsNeeded(CUBIC_FEET_PER_CUBIC_METER, b);
}

export { bagsNeeded, withWaste, DEFAULT_WASTE_PERCENT };

/** Concrete inside one round tube form (inside diameter in inches, poured length in feet). */
export function tube(diameterIn: number, lengthFt: number, wastePercent = DEFAULT_WASTE_PERCENT) {
  const cuFt = cylinderVolume(diameterIn / 12, lengthFt);
  const withExtra = withWaste(cuFt, wastePercent);
  return {
    cuFt,
    withExtra,
    bags: {
      "80lb": bagsNeeded(withExtra, bag("80lb")),
      "60lb": bagsNeeded(withExtra, bag("60lb")),
      "40lb": bagsNeeded(withExtra, bag("40lb")),
    },
  };
}
