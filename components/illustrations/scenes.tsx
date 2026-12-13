import { SCENES, type SceneName } from "./registry";

type ArtProps = { className?: string };

/**
 * Shows an illustration as a static, cacheable SVG file instead of inline markup.
 * This keeps hundreds of decorative SVG nodes out of the page's HTML and React
 * payload. Images are decorative (empty alt) unless the drawing carries information.
 */
export function SceneImage({ name, className = "h-auto w-full" }: ArtProps & { name: SceneName }) {
  const scene: { width: number; height: number; alt?: string } = SCENES[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static SVG; next/image adds nothing for vector files
    <img
      src={`/illustrations/${name}.svg`}
      width={scene.width}
      height={scene.height}
      alt={scene.alt ?? ""}
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}

const art = (name: SceneName) => {
  const Art = ({ className }: ArtProps) => <SceneImage name={name} className={className} />;
  Art.displayName = `Scene(${name})`;
  return Art;
};

export const HeroIllustration = art("hero");
export const SlabIllustration = art("slab");
export const FootingIllustration = art("footing");
export const ColumnIllustration = art("column");
export const WallIllustration = art("wall");
export const StepsIllustration = art("steps");
export const CubicYardIllustration = art("cubic-yard");
export const MeasureIllustration = art("measure");
export const BagsIllustration = art("bags");
export const TruckIllustration = art("truck");
export const SubgradeIllustration = art("subgrade");
export const ConeIllustration = art("cone");
export const ProcessMeasureArt = art("process-measure");
export const ProcessCalcArt = art("process-calc");
export const ProcessMaterialsArt = art("process-materials");

export const PROJECT_ILLUSTRATIONS: Record<string, (props: ArtProps) => React.ReactElement> = {
  "concrete-slab": SlabIllustration,
  "concrete-footing": FootingIllustration,
  "concrete-column": ColumnIllustration,
  "concrete-wall": WallIllustration,
  "concrete-steps": StepsIllustration,
};
