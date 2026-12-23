import Link from "next/link";
import { CalculatorCards } from "@/components/CalculatorCards";
import { PageHeader } from "@/components/PageHeader";
import { FeatureStrip } from "@/components/sections/FeatureStrip";
import { SlabIllustration, TruckIllustration } from "@/components/illustrations/scenes";
import { DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { JsonLd } from "@/components/JsonLd";
import { PROJECTS } from "@/data/projects";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { SHAPES, SHAPE_ORDER } from "@/lib/shapes";

const DESCRIPTION =
  "Choose a concrete calculator for your project: slabs, footings, round columns and Sonotubes, walls, or steps. Each includes measuring tips and worked examples.";

export const metadata = pageMetadata({
  title: "Concrete Project Calculators",
  description: DESCRIPTION,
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

/** Calculators grouped by the kind of pour. Plain anchor links, no client JavaScript. */
const CATEGORIES = [
  {
    id: "flatwork",
    name: "Slabs & flatwork",
    text: "Patios, driveways, walkways, shed bases and other flat pours.",
    slugs: ["concrete-slab"],
  },
  {
    id: "foundations",
    name: "Footings & piers",
    text: "Strip footings, square pads, deck piers and Sonotube columns.",
    slugs: ["concrete-footing", "concrete-column"],
  },
  {
    id: "vertical",
    name: "Walls & steps",
    text: "Poured walls and solid steps, with or without a landing.",
    slugs: ["concrete-wall", "concrete-steps"],
  },
];

export default function CalculatorsIndexPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: "Concrete project calculators",
          description: DESCRIPTION,
          path: "/calculators",
          type: "CollectionPage",
          items: [
            { name: "Concrete Calculator", path: "/" },
            { name: "Concrete Cost Calculator", path: "/calculators/concrete-cost" },
            ...PROJECTS.map((p) => ({ name: p.h1, path: `/calculators/${p.slug}` })),
          ],
        })}
      />
      <PageHeader
        title="Concrete project calculators"
        lead="Pick the concrete project that matches your pour. Each page has the calculator set to that shape, plus measuring tips, worked examples and common mistakes."
        crumbs={[{ name: "Calculators", path: "/calculators" }]}
        eyebrow="Calculators"
        illustration={<SlabIllustration />}
      />
      <FeatureStrip />
      <div className="container-page py-12 sm:py-16">
        <nav aria-label="Calculator categories">
          <ul className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <a
                  href={`#${c.id}`}
                  className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-accent-strong"
                >
                  {c.name}
                </a>
              </li>
            ))}
            <li>
              <Link
                href="/#calculator"
                className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-accent-strong"
              >
                Circular slabs
              </Link>
            </li>
          </ul>
        </nav>
        {CATEGORIES.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="mt-12 scroll-mt-24">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2 border-b border-line pb-3">
              <h2 id={`${c.id}-title`} className="text-xl font-extrabold text-ink sm:text-2xl">
                {c.name}
              </h2>
              <p className="text-sm text-muted">{c.text}</p>
            </div>
            <CalculatorCards slugs={c.slugs} />
          </section>
        ))}
        <section aria-labelledby="cost-title" className="mt-12 grid items-center gap-6 rounded-2xl border border-line bg-cream p-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:p-8">
          <div>
            <h2 id="cost-title" className="text-xl font-extrabold text-ink sm:text-2xl">
              Concrete cost calculator
            </h2>
            <p className="mt-2 text-muted">
              Estimate the material cost of ready-mix or bagged concrete for any shape, using prices from your own
              supplier. Nothing is prefilled.
            </p>
            <Link href="/calculators/concrete-cost" className="btn-primary mt-4 inline-flex bg-accent hover:bg-accent-strong">
              Open the cost calculator
            </Link>
          </div>
          <TruckIllustration href="/calculators/concrete-cost" className="mx-auto h-auto w-full max-w-[14rem]" />
        </section>
        <p className="mt-10 max-w-2xl text-muted">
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
