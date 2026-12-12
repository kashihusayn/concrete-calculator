/** Shared types for the concrete calculator. */

export type Shape =
  | "slab"
  | "footing"
  | "column"
  | "wall"
  | "steps"
  | "circularSlab";

export type UnitSystem = "us" | "metric";

/** Length units the calculator accepts. "count" is used for whole-number fields such as number of steps. */
export type LengthUnit = "ft" | "in" | "m" | "cm";

/** Kinds of dimension a field represents. Each kind maps to a unit per unit system. */
export type FieldKind = "long" | "short" | "count";

export interface FieldDefinition {
  /** Key used in the input state, e.g. "length". */
  key: string;
  label: string;
  kind: FieldKind;
  /** Short hint shown under the field, e.g. where to measure. */
  hint?: string;
  /** Optional fields may be left empty or set to 0 (treated as 0). */
  optional?: boolean;
  /** Soft limits (in feet, or a raw count for count fields) that trigger a warning, not an error. */
  warnBelow?: number;
  warnAbove?: number;
  warnBelowText?: string;
  warnAboveText?: string;
}

export interface ShapeDefinition {
  shape: Shape;
  name: string;
  /** Lowercase plural for running text, e.g. "slabs". */
  pluralName: string;
  /** Slug of the dedicated project page, if one exists. */
  pageSlug?: string;
  fields: FieldDefinition[];
  formula: string;
}

/** Dimensions already converted to feet (counts left as plain numbers). */
export type DimensionsFt = Record<string, number>;

export interface BagSize {
  id: string;
  label: string;
  /** Approximate yield per bag in cubic feet, from the cited source. */
  yieldCuFt: number;
  /** Original yield as printed by the manufacturer, for display. */
  publishedYield: string;
  note?: string;
  sourceId: string;
}

export interface Source {
  id: string;
  title: string;
  publisher: string;
  url: string;
  /** What the source is used to support. */
  supports: string;
}

export interface BagResult {
  bag: BagSize;
  bags: number;
  bagsBeforeWaste: number;
  cost?: number;
}

export interface CalculationResult {
  shape: Shape;
  unitSystem: UnitSystem;
  quantity: number;
  wastePercent: number;
  /** Volume of one piece in cubic feet. */
  pieceCuFt: number;
  baseCuFt: number;
  totalCuFt: number;
  baseCuYd: number;
  totalCuYd: number;
  baseCuM: number;
  totalCuM: number;
  bags: BagResult[];
  readyMixCost?: number;
  /** Human-readable working steps. */
  steps: string[];
}

export interface FieldMessage {
  type: "error" | "warning";
  text: string;
}

export interface ValidationResult {
  valid: boolean;
  /** Parsed values in the field's displayed unit (not yet converted to feet). */
  values: Record<string, number>;
  messages: Record<string, FieldMessage | undefined>;
}
