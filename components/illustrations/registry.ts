import * as D from "./drawings";

type Drawing = (props: { className?: string }) => React.ReactElement;

/**
 * Every illustration, keyed by the file name it is served under
 * (/illustrations/<name>.svg). Width and height match each drawing's viewBox
 * so the browser reserves the right space before the file loads.
 */
export const SCENES = {
  hero: { Drawing: D.HeroIllustration, width: 560, height: 410 },
  slab: { Drawing: D.SlabIllustration, width: 480, height: 330 },
  footing: { Drawing: D.FootingIllustration, width: 480, height: 300 },
  column: { Drawing: D.ColumnIllustration, width: 480, height: 290 },
  wall: { Drawing: D.WallIllustration, width: 480, height: 310 },
  steps: { Drawing: D.StepsIllustration, width: 480, height: 320 },
  "cubic-yard": { Drawing: D.CubicYardIllustration, width: 400, height: 300 },
  measure: { Drawing: D.MeasureIllustration, width: 480, height: 260 },
  bags: { Drawing: D.BagsIllustration, width: 240, height: 170 },
  truck: { Drawing: D.TruckIllustration, width: 260, height: 170 },
  subgrade: {
    Drawing: D.SubgradeIllustration,
    width: 520,
    height: 220,
    alt: "Cross-section of a slab: a low spot in the base and a bowed form both hold extra concrete.",
  },
  cone: { Drawing: D.ConeIllustration, width: 200, height: 200 },
  "process-measure": { Drawing: D.ProcessMeasureArt, width: 240, height: 160 },
  "process-calc": { Drawing: D.ProcessCalcArt, width: 240, height: 160 },
  "process-materials": { Drawing: D.ProcessMaterialsArt, width: 240, height: 160 },
} satisfies Record<string, { Drawing: Drawing; width: number; height: number; alt?: string }>;

export type SceneName = keyof typeof SCENES;
