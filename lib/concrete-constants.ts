import type { BagSize, Source } from "@/types/concrete";

/**
 * Calculator constants. Review and update these in one place.
 * Every bag yield MUST point to a source in SOURCES. If you cannot find a
 * published yield for a bag size, leave that size out rather than guessing.
 */

// ---- Exact unit definitions (NIST) ----
/** 1 inch = 2.54 cm exactly, so 1 foot = 0.3048 m exactly. */
export const METERS_PER_FOOT = 0.3048;
export const INCHES_PER_FOOT = 12;
export const CM_PER_METER = 100;
export const CUBIC_FEET_PER_CUBIC_YARD = 27;
/** 0.3048^3, exact. */
export const CUBIC_METERS_PER_CUBIC_FOOT = METERS_PER_FOOT ** 3; // 0.028316846592
/** ≈ 35.3147 cubic feet per cubic meter. */
export const CUBIC_FEET_PER_CUBIC_METER = 1 / CUBIC_METERS_PER_CUBIC_FOOT;
export const LITERS_PER_CUBIC_FOOT = CUBIC_METERS_PER_CUBIC_FOOT * 1000;

// ---- Estimating defaults ----
/**
 * Default extra material, in percent. Ordering 5–10% extra is a common
 * estimating practice, not a code requirement. Users can change it.
 */
export const DEFAULT_WASTE_PERCENT = 10;
export const MAX_WASTE_PERCENT = 100;
export const WARN_WASTE_PERCENT = 25;
export const MAX_QUANTITY = 1000;
export const MAX_STEPS = 50;
/** Any single dimension above this (in feet) is rejected as an input error. */
export const MAX_DIMENSION_FT = 5000;

// ---- Sources ----
export const SOURCES: Source[] = [
  {
    id: "quikrete-1101",
    title: "QUIKRETE® Concrete Mix, Product No. 1101 — Data Sheet (revised October 2022)",
    publisher: "The Quikrete Companies, LLC",
    url: "https://www.quikrete.com/PDFs/DATA_SHEET-Concrete%20Mix%201101.pdf",
    supports:
      "Yields for 40, 50, 60, 80 and 90 lb bags; minimum placement thickness of 2 in; safety warnings (skin burns, gloves).",
  },
  {
    id: "quikrete-1004",
    title: "QUIKRETE® Fast-Setting Concrete Mix, Product No. 1004 — Data Sheet (revised November 2025)",
    publisher: "The Quikrete Companies, LLC",
    url: "https://www.quikrete.com/PDFs/DATA_SHEET-Fast%20Setting%20Concrete%20Mix%201004-50.pdf",
    supports: "Yields for 25 kg and 30 kg bags (sold in Canada).",
  },
  {
    id: "nist-b8",
    title: "NIST Guide to the SI, Appendix B.8: Factors for Units Listed Alphabetically",
    publisher: "National Institute of Standards and Technology (NIST)",
    url: "https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8",
    supports: "Exact conversion factors: 1 in = 2.54 cm and 1 ft = 0.3048 m.",
  },
  {
    id: "nist-length",
    title: "SI Units – Length",
    publisher: "National Institute of Standards and Technology (NIST)",
    url: "https://www.nist.gov/pml/owm/si-units-length",
    supports: "The inch is defined as exactly 25.4 mm.",
  },
];

export function getSource(id: string): Source {
  const source = SOURCES.find((s) => s.id === id);
  if (!source) throw new Error(`Unknown source: ${id}`);
  return source;
}

// ---- Premix bag sizes ----
/**
 * Approximate yields as printed on manufacturer data sheets. Other brands
 * and products (for example, high-strength or fiber mixes) can differ.
 */
export const BAG_SIZES: BagSize[] = [
  { id: "40lb", label: "40 lb", yieldCuFt: 0.3, publishedYield: "≈0.30 cu ft (8.5 L)", sourceId: "quikrete-1101" },
  { id: "50lb", label: "50 lb", yieldCuFt: 0.375, publishedYield: "≈0.375 cu ft (10.6 L)", sourceId: "quikrete-1101" },
  { id: "60lb", label: "60 lb", yieldCuFt: 0.45, publishedYield: "≈0.45 cu ft (12.7 L)", sourceId: "quikrete-1101" },
  { id: "80lb", label: "80 lb", yieldCuFt: 0.6, publishedYield: "≈0.60 cu ft (17 L)", sourceId: "quikrete-1101" },
  {
    id: "90lb",
    label: "90 lb",
    yieldCuFt: 0.675,
    publishedYield: "≈0.675 cu ft (19.1 L)",
    note: "Regional availability",
    sourceId: "quikrete-1101",
  },
  {
    id: "25kg",
    label: "25 kg",
    yieldCuFt: 0.41,
    publishedYield: "≈0.41 cu ft (11.6 L)",
    note: "Fast-setting mix; sold in Canada",
    sourceId: "quikrete-1004",
  },
  {
    id: "30kg",
    label: "30 kg",
    yieldCuFt: 0.5,
    publishedYield: "≈0.5 cu ft (14 L)",
    note: "Fast-setting mix; sold in Canada",
    sourceId: "quikrete-1004",
  },
];

export function getBagSize(id: string): BagSize | undefined {
  return BAG_SIZES.find((b) => b.id === id);
}
