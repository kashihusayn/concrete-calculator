import type { SceneName } from "@/components/illustrations/registry";
import { calculate } from "@/lib/calculate";
import { DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { formatNumber } from "@/lib/format";
import type { Shape } from "@/types/concrete";

/**
 * Keyword-specific sections for each calculator page, so no two calculator
 * pages share the same "how it works", highlights, charts or pictures.
 * Every chart figure is computed with the calculator's own `calculate()`.
 */

export interface KeywordPoint {
  title: string;
  text: string;
}

export interface KeywordStep extends KeywordPoint {
  href: string;
  linkText: string;
}

export interface ReferenceTable {
  title: string;
  intro: string;
  columns: string[];
  rows: string[][];
  note?: string;
}

export interface GalleryItem {
  scene: SceneName;
  href: string;
  caption: string;
  linkText: string;
}

export interface ProjectGuide {
  highlights: KeywordPoint[];
  stepsTitle: string;
  steps: KeywordStep[];
  chartsTitle: string;
  charts: ReferenceTable[];
  galleryTitle: string;
  gallery: GalleryItem[];
}

const W = DEFAULT_WASTE_PERCENT;

/** Volume and 80 lb bags for one estimate, with the default extra. */
function est(shape: Shape, dimensions: Record<string, number>, wastePercent = W) {
  const r = calculate({ shape, unitSystem: "us", dimensions, quantity: 1, wastePercent });
  const bags80 = r.bags.find((b) => b.bag.id === "80lb")!.bags;
  return { cuFt: r.totalCuFt, cuYd: r.totalCuYd, bags80 };
}

const yd = (n: number) => formatNumber(n);
const ft3 = (n: number) => formatNumber(n, 1);

// ---------------------------------------------------------------- charts

const SLAB_SIZES: [number, number][] = [
  [10, 10],
  [10, 12],
  [12, 12],
  [12, 16],
  [16, 20],
  [20, 20],
  [24, 24],
];

const slabChart: ReferenceTable = {
  title: "Concrete slab chart by size",
  intro: `Cubic yards and 80 lb bags for common slab sizes at 4 and 6 inches thick, including ${W}% extra. For any other size, enter it in the concrete slab calculator above.`,
  columns: ["Slab size", "4 in: cu yd", "4 in: 80 lb bags", "6 in: cu yd", "6 in: 80 lb bags"],
  rows: SLAB_SIZES.map(([l, w]) => {
    const four = est("slab", { length: l, width: w, thickness: 4 });
    const six = est("slab", { length: l, width: w, thickness: 6 });
    return [`${l} × ${w} ft`, yd(four.cuYd), String(four.bags80), yd(six.cuYd), String(six.bags80)];
  }),
  note: "Large slabs need a lot of bags; above about a cubic yard, compare the cost of ready-mix delivery.",
};

const STRIP_SIZES: [number, number][] = [
  [12, 8],
  [16, 8],
  [20, 8],
  [20, 10],
  [24, 12],
];

const footingStripChart: ReferenceTable = {
  title: "Continuous footing chart: per 10 feet",
  intro: `Concrete for every 10 feet of strip footing, by width and depth, including ${W}% extra. Enter your full trench length in the concrete footing calculator above for an exact total.`,
  columns: ["Width × depth", "Cu ft per 10 ft", "Cu yd per 10 ft", "80 lb bags per 10 ft"],
  rows: STRIP_SIZES.map(([w, d]) => {
    const r = est("footing", { length: 10, width: w, depth: d });
    return [`${w} × ${d} in`, ft3(r.cuFt), yd(r.cuYd), String(r.bags80)];
  }),
};

const PAD_SIZES: [number, number][] = [
  [16, 8],
  [20, 10],
  [24, 12],
  [30, 12],
  [36, 12],
];

const footingPadChart: ReferenceTable = {
  title: "Square pad footing chart: per pad",
  intro: `Concrete for one square pad footing, including ${W}% extra. Multiply by the number of pads.`,
  columns: ["Pad size × depth", "Cu ft per pad", "80 lb bags per pad"],
  rows: PAD_SIZES.map(([s, d]) => {
    const r = est("footing", { length: s / 12, width: s, depth: d });
    return [`${s} × ${s} × ${d} in`, ft3(r.cuFt), String(r.bags80)];
  }),
};

const COLUMN_DIAMETERS = [6, 8, 10, 12, 14, 16, 18, 24];

const columnChart: ReferenceTable = {
  title: "Round column chart by diameter",
  intro: `Concrete per foot of height, and for a 4-foot column including ${W}% extra. The concrete column calculator above handles any height and number of columns.`,
  columns: ["Diameter", "Cu ft per foot", "4 ft column: cu ft", "4 ft column: 80 lb bags"],
  rows: COLUMN_DIAMETERS.map((d) => {
    const perFoot = est("column", { diameter: d, height: 1 }, 0);
    const four = est("column", { diameter: d, height: 4 });
    return [`${d} in`, formatNumber(perFoot.cuFt), ft3(four.cuFt), String(four.bags80)];
  }),
  note: "Above about 18 inches, a round column takes enough concrete that ready-mix is often easier than bags.",
};

const WALL_HEIGHTS = [2, 3, 4, 6, 8];
const WALL_THICKNESSES = [6, 8, 10];

const wallChart: ReferenceTable = {
  title: "Concrete wall chart: cubic yards per 10 feet",
  intro: `Cubic yards for every 10 feet of wall, by height and thickness, including ${W}% extra. For your exact wall, use the concrete wall calculator above.`,
  columns: ["Wall height", ...WALL_THICKNESSES.map((t) => `${t} in thick`)],
  rows: WALL_HEIGHTS.map((h) => [
    `${h} ft`,
    ...WALL_THICKNESSES.map((t) => `${yd(est("wall", { length: 10, height: h, thickness: t }).cuYd)} cu yd`),
  ]),
  note: "Subtract large openings such as windows or doors by calculating them as separate wall sections.",
};

const STEP_COUNTS = [2, 3, 4, 5];

const stepsChart: ReferenceTable = {
  title: "Concrete steps chart: 4 ft wide steps",
  intro: `Solid steps 4 ft wide with a 7 in rise and 11 in run, with and without a 36 in top landing, including ${W}% extra. For other sizes, use the concrete steps calculator above.`,
  columns: ["Steps", "No landing: cu ft", "No landing: 80 lb bags", "36 in landing: cu ft", "36 in landing: 80 lb bags"],
  rows: STEP_COUNTS.map((n) => {
    const plain = est("steps", { count: n, rise: 7, run: 11, width: 4, platform: 0 });
    const landing = est("steps", { count: n, rise: 7, run: 11, width: 4, platform: 36 });
    return [String(n), ft3(plain.cuFt), String(plain.bags80), ft3(landing.cuFt), String(landing.bags80)];
  }),
  note: "These are solid steps on grade. Steps filled with gravel or built over a void take less concrete.",
};

// ---------------------------------------------------------------- pages

const MEASURE = "/guides/how-to-measure-for-concrete";
const BAGS_VS = "/guides/concrete-bags-vs-ready-mix";
const BAG_YIELD = "/blog/how-many-cubic-feet-in-a-bag-of-concrete";
const COST = "/calculators/concrete-cost";

export const PROJECT_GUIDES: Record<string, ProjectGuide> = {
  "concrete-slab": {
    highlights: [
      { title: "Patios, pads and walks", text: "Any rectangular slab, from an AC pad to a garage floor" },
      { title: "Slab thickness in inches", text: "Enter 4, 5 or 6 in directly; the converting is done for you" },
      { title: "Yards and bags", text: "Cubic yards for ready-mix, 40–80 lb bag counts for DIY" },
      { title: "L-shaped slabs", text: "Split them into rectangles and add the results" },
    ],
    stepsTitle: "How to use the concrete slab calculator",
    steps: [
      {
        title: "Measure the slab forms",
        text: "Measure length and width inside the forms, and the thickness from the compacted base at several points.",
        href: MEASURE,
        linkText: "How to measure a slab",
      },
      {
        title: "Enter the slab size",
        text: "Type the length and width in feet and the thickness in inches, then set your extra margin.",
        href: "#calculator",
        linkText: "Go to the slab calculator",
      },
      {
        title: "Order the slab concrete",
        text: "Order ready-mix in cubic yards, or buy the number of premix bags shown for your bag size.",
        href: "/blog/how-many-bags-of-concrete-for-a-10x10-slab",
        linkText: "Bags for a 10×10 slab",
      },
    ],
    chartsTitle: "Concrete slab charts",
    charts: [slabChart],
    galleryTitle: "Planning a concrete slab",
    gallery: [
      {
        scene: "slab-screed",
        href: MEASURE,
        caption: "Screeding levels the concrete with the top of the forms, so the form height sets the slab thickness.",
        linkText: "How to measure a slab",
      },
      {
        scene: "slab-patio",
        href: "/blog/how-many-bags-of-concrete-for-a-10x10-slab",
        caption: "A 10×10 patio 4 inches thick takes 62 bags of 80 lb mix with 10% extra.",
        linkText: "How many bags for a 10×10 slab",
      },
    ],
  },

  "concrete-footing": {
    highlights: [
      { title: "Strip and pad footings", text: "Continuous footings under walls and square pads under posts" },
      { title: "Width and depth in inches", text: "Enter footing sizes as they appear on plans" },
      { title: "Long runs in feet", text: "Add up the full trench length around the building" },
      { title: "Many pads at once", text: "Calculate one pad and enter how many you need" },
    ],
    stepsTitle: "How to use the concrete footing calculator",
    steps: [
      {
        title: "Measure the footing trench",
        text: "Measure the total length along the center of the trench, plus its width and depth in inches.",
        href: MEASURE,
        linkText: "How to measure a footing",
      },
      {
        title: "Enter the footing size",
        text: "Type the length in feet and the width and depth in inches. For pads, enter the number of pads.",
        href: "#calculator",
        linkText: "Go to the footing calculator",
      },
      {
        title: "Order the footing concrete",
        text: "Footings often add up to several yards, so compare ready-mix delivery with bags before you buy.",
        href: BAGS_VS,
        linkText: "Bags or ready-mix for footings",
      },
    ],
    chartsTitle: "Concrete footing charts",
    charts: [footingStripChart, footingPadChart],
    galleryTitle: "Ordering concrete for footings",
    gallery: [
      {
        scene: "footing-rebar",
        href: BAGS_VS,
        caption: "Long strip footings are usually poured from a ready-mix truck in one go.",
        linkText: "When ready-mix makes sense",
      },
      {
        scene: "footing-pads",
        href: "/calculators/concrete-column",
        caption: "Pouring round piers instead of square pads? Use the round column calculator.",
        linkText: "Column and Sonotube calculator",
      },
    ],
  },

  "concrete-column": {
    highlights: [
      { title: "Sonotubes and piers", text: "Round tube forms for decks, porches and posts" },
      { title: "Diameter in inches", text: "Enter the tube's inside diameter as sold" },
      { title: "Many piers at once", text: "Set the quantity for a whole row of deck piers" },
      { title: "Round post holes", text: "Works for drilled holes poured full of concrete" },
    ],
    stepsTitle: "How to use the concrete column calculator",
    steps: [
      {
        title: "Measure the tube or hole",
        text: "Use the tube's inside diameter, or measure a drilled hole across its widest point, and the height to fill.",
        href: MEASURE,
        linkText: "How to measure a column",
      },
      {
        title: "Enter diameter and height",
        text: "Type the diameter in inches and the height in feet, then the number of identical columns.",
        href: "#calculator",
        linkText: "Go to the column calculator",
      },
      {
        title: "Buy bags for the piers",
        text: "Most pier jobs are bagged pours; add the tubes up before rounding to avoid extra bags.",
        href: "/blog/how-many-bags-of-concrete-for-a-sonotube",
        linkText: "Bags per Sonotube",
      },
    ],
    chartsTitle: "Round column and Sonotube charts",
    charts: [columnChart],
    galleryTitle: "Sonotubes and round piers",
    gallery: [
      {
        scene: "column-deck",
        href: "/blog/how-many-bags-of-concrete-for-a-sonotube",
        caption: "Deck piers are usually poured in tube forms; add them up before rounding the bag count.",
        linkText: "How many bags for a Sonotube",
      },
      {
        scene: "column-hole",
        href: "/blog/how-much-concrete-for-a-fence-post",
        caption: "A post hole poured full of concrete is a short round column; subtract the post for an exact figure.",
        linkText: "Concrete for a fence post",
      },
    ],
  },

  "concrete-wall": {
    highlights: [
      { title: "Poured concrete walls", text: "Garden, retaining-style, knee and foundation walls" },
      { title: "Wall thickness in inches", text: "Enter 6, 8 or 10 in walls as specified" },
      { title: "Length and height in feet", text: "Measure inside the wall forms" },
      { title: "Several sections", text: "Calculate each section and add them together" },
    ],
    stepsTitle: "How to use the concrete wall calculator",
    steps: [
      {
        title: "Measure the wall forms",
        text: "Measure the length and height inside the forms, and the thickness between the form faces.",
        href: MEASURE,
        linkText: "How to measure a wall",
      },
      {
        title: "Enter the wall size",
        text: "Type the length and height in feet and the thickness in inches. Treat each wall section separately.",
        href: "#calculator",
        linkText: "Go to the wall calculator",
      },
      {
        title: "Plan the wall pour",
        text: "Walls are usually poured from ready-mix in one session; check truck access and pump needs.",
        href: BAGS_VS,
        linkText: "Bags or ready-mix for walls",
      },
    ],
    chartsTitle: "Concrete wall charts",
    charts: [wallChart],
    galleryTitle: "Ordering concrete for a wall",
    gallery: [
      {
        scene: "wall-forms",
        href: MEASURE,
        caption: "Measure inside the forms: the length, the height and the gap between the form faces.",
        linkText: "How to measure a wall",
      },
      {
        scene: "wall-garden",
        href: COST,
        caption: "Price the wall with your supplier's rate per cubic yard.",
        linkText: "Concrete cost calculator",
      },
    ],
  },

  "concrete-steps": {
    highlights: [
      { title: "Solid concrete steps", text: "Front entries, porches and garden steps" },
      { title: "Rise and run in inches", text: "Enter each step's height and tread depth" },
      { title: "Optional top landing", text: "Add the landing depth for a platform at the top" },
      { title: "Every step counted", text: "Each step is stacked on the ones below it" },
    ],
    stepsTitle: "How to use the concrete steps calculator",
    steps: [
      {
        title: "Measure the steps",
        text: "Count the steps and measure the rise, the run (tread depth), the width and any top landing.",
        href: MEASURE,
        linkText: "How to measure steps",
      },
      {
        title: "Enter rise, run and width",
        text: "Type the number of steps, the rise and run in inches, the width in feet and the landing depth.",
        href: "#calculator",
        linkText: "Go to the steps calculator",
      },
      {
        title: "Buy bags for the steps",
        text: "Most steps are a bagged pour; check the yield of the bag size you plan to use.",
        href: BAG_YIELD,
        linkText: "Cubic feet in a bag",
      },
    ],
    chartsTitle: "Concrete steps charts",
    charts: [stepsChart],
    galleryTitle: "Pouring concrete steps",
    gallery: [
      {
        scene: "steps-forms",
        href: BAG_YIELD,
        caption: "Most steps are a bagged pour; check the yield printed on your bag.",
        linkText: "Cubic feet in a bag of concrete",
      },
      {
        scene: "steps-entry",
        href: "/calculators/concrete-slab",
        caption: "Adding a walkway to the new steps? The slab calculator handles it.",
        linkText: "Concrete slab calculator",
      },
    ],
  },
};

/** Keyword sections for the concrete cost calculator page. */
export const COST_GUIDE: Pick<ProjectGuide, "highlights" | "stepsTitle" | "steps"> = {
  highlights: [
    { title: "Your prices only", text: "Nothing is prefilled; enter your supplier's prices" },
    { title: "Ready-mix and bags", text: "See both material costs for the same volume" },
    { title: "Every shape", text: "Slabs, footings, columns, walls, steps and circles" },
    { title: "Private", text: "Prices and sizes stay in your browser" },
  ],
  stepsTitle: "How to use the concrete cost calculator",
  steps: [
    {
      title: "Measure the pour",
      text: "Pick the shape and enter its measurements, so the cost is based on the right volume.",
      href: MEASURE,
      linkText: "How to measure for concrete",
    },
    {
      title: "Enter your prices",
      text: "Add the price per cubic yard from a ready-mix supplier and the price of one bag from a store.",
      href: "#calculator",
      linkText: "Go to the cost calculator",
    },
    {
      title: "Compare the costs",
      text: "Compare the ready-mix and bagged material cost, then add delivery, tools and labor.",
      href: BAGS_VS,
      linkText: "Bags vs. ready-mix",
    },
  ],
};
