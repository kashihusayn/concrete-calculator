import Link from "next/link";
import { CalculatorCards } from "@/components/CalculatorCards";
import { PageHeader } from "@/components/PageHeader";
import { SlabIllustration } from "@/components/illustrations/scenes";
import { DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { pageMetadata } from "@/lib/seo";
import { SHAPES, SHAPE_ORDER } from "@/lib/shapes";

export const metadata = pageMetadata({
  title: "Concrete Project Calculators",
  description:
    "Choose a concrete calculator for your project: slabs, footings, round columns and Sonotubes, walls, or steps. Each includes measuring tips and worked examples.",
  path: "/calculators",
});

/** Everyday projects for each shape, shown in the comparison table. */
const TYPICAL: Record<(typeof SHAPE_ORDER)[number], string> = {
  slab: "Patios, shed bases, walkways, equipment pads",
  footing: "Strip footings under walls, square pads under posts",
  column: "Deck piers, Sonotube forms, round post holes",
  wall: "Garden walls, knee walls, foundation wall sections",
  steps: "Entry steps, garden steps, steps with a landing",
  circularSlab: "Round pads, hot-tub bases, circular patios",
};

export default function CalculatorsIndexPage() {
  return (
    <>
      <PageHeader
        title="Concrete project calculators"
        lead="Pick the concrete project that matches your pour. Each page has the calculator set to that shape, plus measuring tips, worked examples and common mistakes."
        crumbs={[{ name: "Calculators", path: "/calculators" }]}
        eyebrow="Calculators"
        illustration={<SlabIllustration />}
      />
      <div className="container-page py-12 sm:py-16">
        <CalculatorCards />
        <p className="mt-8 max-w-2xl text-muted">
          Pouring a circle, or want to switch between shapes?{" "}
          <Link href="/" className="font-medium text-accent-strong underline underline-offset-2">
            The main concrete calculator
          </Link>{" "}
          includes every shape, including circular slabs.
        </p>

        <div className="prose-content mt-16">
          <h2>Which concrete calculator do I need?</h2>
          <p>
            Match the calculator to the shape of the concrete, not the name of the project. A patio, a shed base and
            a garage pad are all slabs; a trench under a wall is a footing; a deck pier poured in a cardboard tube is a
            round column. This table lists what each calculator asks you to measure.
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col">Shape</th>
                  <th scope="col">What you measure</th>
                  <th scope="col">Typical projects</th>
                </tr>
              </thead>
              <tbody>
                {SHAPE_ORDER.map((s) => {
                  const def = SHAPES[s];
                  const href = def.pageSlug ? `/calculators/${def.pageSlug}` : "/#calculator";
                  return (
                    <tr key={s}>
                      <td>
                        <Link href={href}>{def.name}</Link>
                      </td>
                      <td>{def.fields.map((f) => f.label).join(", ")}</td>
                      <td>{TYPICAL[s]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <h2>How every concrete calculator here works</h2>
          <p>
            All of them use the same engine. Each one converts your measurements to a single unit, works out the
            volume with standard geometry, multiplies by the number of identical pieces, and adds the extra margin you
            choose ({DEFAULT_WASTE_PERCENT}% by default). You get the result in cubic yards, cubic feet and cubic
            meters, plus a bag count for each common premix bag size, rounded up to whole bags.
          </p>
          <p>
            The formulas, conversion factors and bag yields are listed with their sources on our{" "}
            <Link href="/methodology">methodology page</Link>. If you&apos;re not sure how to take the measurements,
            start with <Link href="/guides/how-to-measure-for-concrete">how to measure for concrete</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
