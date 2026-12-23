import type { RelatedLink } from "@/components/RelatedLinks";

/**
 * Central list of internal link targets with descriptive anchor text, so
 * related-link blocks stay consistent and varied across the site.
 */
export const LINKS = {
  home: {
    href: "/",
    title: "Concrete calculator (all shapes)",
    description: "Slabs, footings, columns, walls, steps and circular slabs in one tool, in US or metric units.",
  },
  cost: {
    href: "/calculators/concrete-cost",
    title: "Concrete cost calculator",
    description: "Material cost of ready-mix or bags for your pour, using your own prices.",
  },
  slab: {
    href: "/calculators/concrete-slab",
    title: "Concrete slab calculator",
    description: "Patios, shed pads, walkways and other flat pours, with worked examples.",
  },
  footing: {
    href: "/calculators/concrete-footing",
    title: "Concrete footing calculator",
    description: "Continuous strip footings and square pad footings.",
  },
  column: {
    href: "/calculators/concrete-column",
    title: "Sonotube and column calculator",
    description: "Round tube forms, piers and post holes, one or many.",
  },
  wall: {
    href: "/calculators/concrete-wall",
    title: "Concrete wall calculator",
    description: "Poured walls from length, height and thickness.",
  },
  steps: {
    href: "/calculators/concrete-steps",
    title: "Concrete steps calculator",
    description: "Solid steps with an optional top landing.",
  },
  sonotubeBags: {
    href: "/blog/how-many-bags-of-concrete-for-a-sonotube",
    title: "How many bags for a Sonotube?",
    description: "Bag counts for 6, 8, 10 and 12 inch tube forms, with the math.",
  },
  fencePost: {
    href: "/blog/how-much-concrete-for-a-fence-post",
    title: "How much concrete for a fence post?",
    description: "Concrete per post hole, with the post subtracted.",
  },
  measure: {
    href: "/guides/how-to-measure-for-concrete",
    title: "How to measure for concrete",
    description: "Measuring forms, trenches, tubes and steps before you order.",
  },
  cubicYards: {
    href: "/guides/cubic-yards-explained",
    title: "Cubic yards explained",
    description: "What a yard of concrete is and how to convert to and from it.",
  },
  bagsVsReadyMix: {
    href: "/guides/concrete-bags-vs-ready-mix",
    title: "Bags vs. ready-mix",
    description: "Bag counts by volume and when delivery makes more sense.",
  },
  blog: {
    href: "/blog",
    title: "Concrete Calculator blog",
    description: "Worked answers to common concrete questions, with the math shown.",
  },
  methodology: {
    href: "/methodology",
    title: "Methodology and sources",
    description: "The formulas, conversion factors and bag yields behind every result.",
  },
} satisfies Record<string, RelatedLink>;

export type LinkKey = keyof typeof LINKS;

export const pick = (...keys: LinkKey[]): RelatedLink[] => keys.map((k) => LINKS[k]);
