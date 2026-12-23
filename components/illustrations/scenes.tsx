import Link from "next/link";
import { SCENES, sceneSrc, type SceneName } from "./registry";

export type ArtProps = {
  className?: string;
  /** Wrap the picture in an internal link. */
  href?: string;
  /** Load immediately with high priority (for pictures at the top of a page). */
  priority?: boolean;
};

/** Shows one of the site illustrations as an optimized WebP image, optionally linked. */
export function SceneImage({ name, className = "h-auto w-full", href, priority = false }: ArtProps & { name: SceneName }) {
  const scene = SCENES[name];
  const img = (
    // eslint-disable-next-line @next/next/no-img-element -- pre-sized WebP files; next/image's optimizer is not needed
    <img
      src={sceneSrc(name)}
      width={scene.width}
      height={scene.height}
      alt={scene.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
    />
  );
  if (!href) return img;
  return (
    <Link href={href} className="block rounded-2xl transition-transform hover:scale-[1.02] motion-reduce:transition-none">
      {img}
    </Link>
  );
}

const art = (name: SceneName) => {
  const Art = (props: ArtProps) => <SceneImage name={name} {...props} />;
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
export const SonotubesIllustration = art("sonotubes");
export const CostCalculatorIllustration = art("cost-calculator");
export const CostCompareIllustration = art("cost-compare");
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

