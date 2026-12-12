import type { Shape, ShapeDefinition } from "@/types/concrete";

const lengthWarn = {
  warnBelow: 0.5,
  warnBelowText: "This is very short. Check that you entered it in the unit shown.",
  warnAbove: 500,
  warnAboveText: "This is unusually long. Check the unit, or split the pour into sections.",
};

const slabThicknessWarn = {
  warnBelow: 2 / 12,
  warnBelowText:
    "Thinner than 2 in (5 cm). Premix concrete data sheets list 2 in as the minimum placement thickness.",
  warnAbove: 2,
  warnAboveText: "Over 24 in (61 cm) is unusually thick for a slab. Check that this is in the unit shown.",
};

/**
 * Field definitions for every project shape. Soft limits are in feet and only
 * produce warnings; they never block a calculation.
 */
export const SHAPES: Record<Shape, ShapeDefinition> = {
  slab: {
    shape: "slab",
    name: "Slab / pad",
    pluralName: "slabs",
    pageSlug: "concrete-slab",
    formula: "Volume = length × width × thickness",
    fields: [
      { key: "length", label: "Length", kind: "long", ...lengthWarn },
      { key: "width", label: "Width", kind: "long", ...lengthWarn },
      {
        key: "thickness",
        label: "Thickness",
        kind: "short",
        hint: "Depth of the concrete, measured inside the forms.",
        ...slabThicknessWarn,
      },
    ],
  },
  footing: {
    shape: "footing",
    name: "Footing",
    pluralName: "footings",
    pageSlug: "concrete-footing",
    formula: "Volume = length × width × depth",
    fields: [
      {
        key: "length",
        label: "Length",
        kind: "long",
        hint: "Total run of a continuous footing, or the length of one pad.",
        ...lengthWarn,
      },
      {
        key: "width",
        label: "Width",
        kind: "short",
        warnBelow: 4 / 12,
        warnBelowText: "Under 4 in (10 cm) is narrow for a footing. Check the unit.",
        warnAbove: 8,
        warnAboveText: "Over 8 ft (2.4 m) wide is unusual for a footing. Check the unit.",
      },
      {
        key: "depth",
        label: "Depth",
        kind: "short",
        hint: "Thickness of the concrete, not the depth of the trench below grade.",
        warnBelow: 4 / 12,
        warnBelowText: "Under 4 in (10 cm) is shallow for a footing. Check the unit.",
        warnAbove: 6,
        warnAboveText: "Over 6 ft (1.8 m) deep is unusual. Check the unit.",
      },
    ],
  },
  column: {
    shape: "column",
    name: "Round column",
    pluralName: "round columns",
    pageSlug: "concrete-column",
    formula: "Volume = π × (diameter ÷ 2)² × height",
    fields: [
      {
        key: "diameter",
        label: "Diameter",
        kind: "short",
        hint: "Inside diameter of the tube form or hole.",
        warnBelow: 3 / 12,
        warnBelowText: "Under 3 in (7.6 cm) is very narrow. Check the unit.",
        warnAbove: 6,
        warnAboveText: "Over 6 ft (1.8 m) in diameter is unusual for a column. Check the unit.",
      },
      {
        key: "height",
        label: "Height",
        kind: "long",
        hint: "Include any length buried below grade.",
        warnBelow: 0.25,
        warnBelowText: "This is very short. Check that you entered it in the unit shown.",
        warnAbove: 40,
        warnAboveText: "Over 40 ft (12 m) is unusually tall. Check the unit.",
      },
    ],
  },
  wall: {
    shape: "wall",
    name: "Wall",
    pluralName: "walls",
    pageSlug: "concrete-wall",
    formula: "Volume = length × height × thickness",
    fields: [
      { key: "length", label: "Length", kind: "long", ...lengthWarn },
      {
        key: "height",
        label: "Height",
        kind: "long",
        warnBelow: 0.25,
        warnBelowText: "This is very short. Check that you entered it in the unit shown.",
        warnAbove: 20,
        warnAboveText: "Over 20 ft (6 m) is unusually tall. Check the unit.",
      },
      {
        key: "thickness",
        label: "Thickness",
        kind: "short",
        warnBelow: 3 / 12,
        warnBelowText: "Under 3 in (7.6 cm) is very thin for a cast wall. Check the unit.",
        warnAbove: 3,
        warnAboveText: "Over 3 ft (0.9 m) thick is unusual. Check the unit.",
      },
    ],
  },
  steps: {
    shape: "steps",
    name: "Steps",
    pluralName: "steps",
    pageSlug: "concrete-steps",
    formula:
      "Volume = width × run × rise × n(n + 1) ÷ 2, plus an optional top platform of width × platform depth × (n × rise)",
    fields: [
      {
        key: "count",
        label: "Number of steps",
        kind: "count",
        hint: "Count the risers, not including the top platform.",
        warnAbove: 20,
        warnAboveText: "More than 20 steps is unusual for a single concrete stair. Check the count.",
      },
      {
        key: "rise",
        label: "Rise per step",
        kind: "short",
        warnBelow: 3 / 12,
        warnBelowText: "Under 3 in (7.6 cm) is a very low rise. Check the unit.",
        warnAbove: 1,
        warnAboveText: "Over 12 in (30 cm) is a very tall step. Check the unit.",
      },
      {
        key: "run",
        label: "Run (tread depth)",
        kind: "short",
        warnBelow: 6 / 12,
        warnBelowText: "Under 6 in (15 cm) is a very shallow tread. Check the unit.",
        warnAbove: 3,
        warnAboveText: "Over 36 in (91 cm) is a very deep tread. Check the unit.",
      },
      {
        key: "width",
        label: "Width",
        kind: "long",
        warnBelow: 1,
        warnBelowText: "Under 1 ft (30 cm) is very narrow for steps. Check the unit.",
        warnAbove: 30,
        warnAboveText: "Over 30 ft (9 m) wide is unusual. Check the unit.",
      },
      {
        key: "platform",
        label: "Top platform depth",
        kind: "short",
        optional: true,
        hint: "Optional. Leave empty or 0 if there is no landing at the top.",
        warnAbove: 20,
        warnAboveText: "Over 20 ft (6 m) is a very deep platform. Consider calculating it as a slab.",
      },
    ],
  },
  circularSlab: {
    shape: "circularSlab",
    name: "Circular slab",
    pluralName: "circular slabs",
    formula: "Volume = π × (diameter ÷ 2)² × thickness",
    fields: [
      {
        key: "diameter",
        label: "Diameter",
        kind: "long",
        ...lengthWarn,
        warnAbove: 200,
      },
      { key: "thickness", label: "Thickness", kind: "short", ...slabThicknessWarn },
    ],
  },
};

export const SHAPE_ORDER: Shape[] = ["slab", "footing", "column", "wall", "steps", "circularSlab"];
