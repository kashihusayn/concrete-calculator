/**
 * Every illustration on the site, keyed by name. Files live in
 * public/images/illustrations/<name>.webp. Width and height are the file's real
 * pixel size, so the browser reserves the right space before it loads.
 * Alt text describes the picture itself, for screen readers and image search.
 */
export const SCENES = {
  hero: {
    width: 1000,
    height: 618,
    alt: "Concrete slab poured in wooden forms, with cement bags, a wheelbarrow of concrete and a tape measure",
  },
  "process-measure": { width: 440, height: 323, alt: "Empty wooden slab form with length and width dimension arrows" },
  "process-calc": { width: 436, height: 317, alt: "Calculator next to a small orange concrete mixer" },
  "process-materials": {
    width: 468,
    height: 316,
    alt: "Cement bags, a sand pile, a gravel pile and concrete blocks",
  },
  slab: { width: 660, height: 385, alt: "Concrete patio slab poured in wooden forms next to a house" },
  footing: {
    width: 635,
    height: 375,
    alt: "Cross-section of a concrete strip footing in a trench with a block wall on top, showing width and depth",
  },
  column: { width: 700, height: 345, alt: "Three round concrete piers in cardboard tube forms supporting a wooden beam" },
  wall: { width: 716, height: 314, alt: "Poured concrete wall between braced wooden forms" },
  steps: { width: 760, height: 308, alt: "Three solid concrete entry steps leading up to a front door" },
  "cubic-yard": {
    width: 442,
    height: 408,
    alt: "One cubic yard shown as a cube made of 27 smaller cubes, three on each side",
  },
  measure: { width: 760, height: 351, alt: "Tape measure stretched across the inside of a wooden concrete form" },
  bags: { width: 495, height: 305, alt: "Stacked bags of premix concrete" },
  truck: { width: 523, height: 308, alt: "Ready-mix concrete truck with an orange drum" },
  subgrade: {
    width: 989,
    height: 285,
    alt: "Cross-section of a slab where a low spot in the gravel base and a bowed form board both hold extra concrete",
  },
  cone: { width: 510, height: 395, alt: "Concrete slump test cone next to a pile of wet concrete" },
  sonotubes: {
    width: 760,
    height: 487,
    alt: "Three Sonotube tube forms of different diameters filled with concrete, a tape measure and a stack of concrete mix bags",
  },
} satisfies Record<string, { width: number; height: number; alt: string }>;

export type SceneName = keyof typeof SCENES;

export const sceneSrc = (name: SceneName) => `/images/illustrations/${name}.webp`;

/** The illustration for each project calculator page, by slug. */
export const PROJECT_SCENES: Record<string, SceneName> = {
  "concrete-slab": "slab",
  "concrete-footing": "footing",
  "concrete-column": "column",
  "concrete-wall": "wall",
  "concrete-steps": "steps",
};
