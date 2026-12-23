import Link from "next/link";
import { Byline } from "@/components/Byline";
import { Calculator } from "@/components/calculator/Calculator";
import { CalculatorCards } from "@/components/CalculatorCards";
import { FaqList } from "@/components/FaqList";
import { CostCalculatorIllustration, CostCompareIllustration, TruckIllustration } from "@/components/illustrations/scenes";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Section } from "@/components/Section";
import { KeywordStrip, KeywordSteps } from "@/components/sections/KeywordSections";
import { SourceLink } from "@/components/SourceLink";
import { TocLayout } from "@/components/TocLayout";
import { bag, bagsPerCubicYard, slab10x10 } from "@/content/blog/math";
import { pick } from "@/data/links";
import { COST_GUIDE } from "@/data/project-guides";
import { DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { formatNumber } from "@/lib/format";
import { pageMetadata, webApplicationJsonLd } from "@/lib/seo";
import type { Faq } from "@/types/content";

const PATH = "/calculators/concrete-cost";
const H1 = "Concrete Cost Calculator";
const DESCRIPTION =
  "Free concrete cost calculator: enter your measurements and your supplier's prices to estimate the material cost of bagged mix or ready-mix for any pour.";

export const metadata = pageMetadata({
  title: "Concrete Cost Calculator: Estimate Bag & Ready-Mix Cost",
  description: DESCRIPTION,
  path: PATH,
  absoluteTitle: true,
});

const FAQS: Faq[] = [
  {
    question: "Does the concrete cost calculator include current concrete prices?",
    answer:
      "No. Concrete prices vary by location, supplier, mix and season, and this site has no price data. Nothing is prefilled: the cost appears only after you type in a price from your own supplier, and it is simply your price multiplied by the quantity.",
  },
  {
    question: "Does the cost include the extra margin?",
    answer:
      "Yes. The cost uses the volume after your extra percentage, because that is the amount you would buy. Set the extra to 0% if you want the cost of the exact volume only.",
  },
  {
    question: "Can I estimate the cost in metric units?",
    answer:
      "Yes. Switch the calculator to metric and enter your ready-mix price per cubic meter. Bag prices work the same way in either unit system.",
  },
  {
    question: "Why is my supplier's quote different from the estimate?",
    answer:
      "The estimate covers material only. A quote may add delivery, small-load or waiting-time charges, pumping, taxes, or round the order to the supplier's own increments. Your supplier's written quote is the figure to follow.",
  },
  {
    question: "Are my prices saved or sent anywhere?",
    answer:
      "No. The calculation runs in your browser. Your measurements and prices are not sent to a server or stored, and reloading the page clears them.",
  },
];

export default function ConcreteCostPage() {
  const ex = slab10x10(4);
  const exYd = ex.withExtraCuYd;
  return (
    <>
      <JsonLd data={webApplicationJsonLd({ name: H1, description: DESCRIPTION, path: PATH })} />
      <PageHeader
        title={H1}
        lead="Use this concrete cost calculator to estimate what the concrete for your project will cost. Measure the pour, enter the price per yard or per bag from your own supplier, and see the material cost of ready-mix and bagged concrete side by side."
        crumbs={[
          { name: "Calculators", path: "/calculators" },
          { name: "Concrete Cost", path: PATH },
        ]}
        meta={<Byline />}
        eyebrow="Cost calculator"
        illustration={<TruckIllustration href="/guides/concrete-bags-vs-ready-mix" priority />}
      />

      <div id="calculator" className="container-page scroll-mt-24 py-8">
        <Calculator showPrices />
        <p className="mt-3 text-sm text-muted">
          Prices are optional and never prefilled. Enter the price per cubic yard from a ready-mix supplier, the price
          of one bag from a store, or both.
        </p>
      </div>

      <KeywordStrip items={COST_GUIDE.highlights} label="Concrete cost calculator features" />

      <Section id="how-it-works" tone="paper" eyebrow="How it works" title={COST_GUIDE.stepsTitle}>
        <div className="mt-10">
          <KeywordSteps steps={COST_GUIDE.steps} />
        </div>
      </Section>

      <TocLayout className="container-page pb-4 pt-12 sm:pt-16">
        <h2>How the concrete cost calculator works</h2>
        <ol>
          <li>Pick the shape of your pour (slab, footing, column, wall, steps or circular slab) and enter its measurements.</li>
          <li>Set how many identical pieces you have and the extra margin. The default is {DEFAULT_WASTE_PERCENT}%.</li>
          <li>
            Under <strong>Add your prices for a cost estimate</strong>, enter your ready-mix price per cubic yard (or per
            cubic meter in metric), and the price of one bag with its size.
          </li>
          <li>Calculate. The result shows the volume, the bag counts, and the material cost for each price you entered.</li>
        </ol>

        <figure className="not-prose my-6 grid gap-5 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center">
          <CostCalculatorIllustration href="/methodology" className="mx-auto h-auto w-full max-w-[12rem]" />
          <figcaption className="text-left text-[0.98rem] leading-relaxed text-muted">
            The estimate is your price multiplied by the volume or bag count. See the{" "}
            <Link href="/methodology" className="font-semibold text-accent-strong underline underline-offset-2">
              methodology and sources
            </Link>{" "}
            for how the volume and bag yields are worked out.
          </figcaption>
        </figure>

        <h2>The concrete cost formula</h2>
        <p>The calculator uses two simple formulas, one for each way of buying concrete:</p>
        <p>
          <code>ready-mix cost = volume in cubic yards (with extra) × your price per cubic yard</code>
        </p>
        <p>
          <code>bagged cost = number of bags × your price per bag</code>
        </p>
        <p>
          The volume comes from the shape&apos;s geometry, and the bag count from published manufacturer yields, such as
          about {bag("80lb").yieldCuFt} cu ft for an 80 lb bag. <SourceLink id="quikrete-1101" label="Yields" />
        </p>

        <h2>Worked example: what a 10×10 slab costs</h2>
        <p>
          A 10 × 10 ft slab, 4 inches thick, is {formatNumber(ex.cuFt)} cu ft of concrete. With {DEFAULT_WASTE_PERCENT}%
          extra that becomes {formatNumber(ex.withExtra)} cu ft, or {formatNumber(exYd)} cu yd. Using your own prices:
        </p>
        <ul>
          <li>
            <strong>Ready-mix:</strong> {formatNumber(exYd)} × your price per cubic yard, plus any delivery or small-load
            charges.
          </li>
          <li>
            <strong>80 lb bags:</strong> {ex.bags["80lb"]} bags × your price per bag.
          </li>
          <li>
            <strong>60 lb bags:</strong> {ex.bags["60lb"]} bags × your price per bag.
          </li>
        </ul>
        <p>
          The full bag math for this slab is in{" "}
          <Link href="/blog/how-many-bags-of-concrete-for-a-10x10-slab">how many bags of concrete for a 10×10 slab</Link>
          , and the <Link href="/calculators/concrete-slab">concrete slab calculator</Link> works it out for any size.
        </p>

        <h2>What the cost estimate does not include</h2>
        <p>The calculator prices the concrete itself. Ask about, and add, anything else your project needs:</p>
        <ul>
          <li>Delivery fees, small-load charges and extra unloading time for ready-mix</li>
          <li>A concrete pump, chute extensions or wheelbarrow access</li>
          <li>Gravel base, rebar or wire mesh, forms and stakes</li>
          <li>Mixer or tool rental for bagged concrete</li>
          <li>Labor, finishing, permits and sales tax</li>
        </ul>

        <h2>Bags or ready-mix: comparing the cost</h2>
        <div className="not-prose my-6 grid gap-5 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center">
          <CostCompareIllustration
            href="/guides/concrete-bags-vs-ready-mix"
            className="mx-auto h-auto w-full max-w-[12rem]"
          />
          <p className="text-[0.98rem] leading-relaxed text-muted">
            One cubic yard takes about {bagsPerCubicYard(bag("80lb"))} bags of 80 lb mix. Enter both prices and the
            calculator shows the two costs for the same volume, so you can see which is cheaper for your pour before
            adding labor and delivery.
          </p>
        </div>
        <p>
          Small jobs are usually easiest with bags, while large pours often favor a truck. Our{" "}
          <Link href="/guides/concrete-bags-vs-ready-mix">bags vs. ready-mix guide</Link> covers the work, access and
          timing behind that choice, and <Link href="/guides/cubic-yards-explained">cubic yards explained</Link> shows
          how ready-mix is measured and ordered.
        </p>

        <h2>Where to get concrete prices</h2>
        <ul>
          <li>Call two or three local ready-mix suppliers for a price per cubic yard and their delivery and minimum-order charges.</li>
          <li>Check the shelf price of the bag size you plan to use at a local store.</li>
          <li>Ask what strength of mix the price is for, since stronger or specialty mixes usually cost more.</li>
          <li>Get the final quote in writing and confirm the quantity before you order.</li>
        </ul>

        <h2>Concrete cost calculator FAQ</h2>
        <FaqList faqs={FAQS} />
        <p>
          More answers are on our <Link href="/faq">concrete estimating FAQ</Link>, and every formula and source is
          listed on the <Link href="/methodology">methodology page</Link>.
        </p>

        <RelatedLinks title="Guides for pricing your project" links={pick("bagsVsReadyMix", "cubicYards", "measure", "methodology")} />
      </TocLayout>

      <section aria-labelledby="project-calculators" className="border-t border-line bg-cream">
        <div className="container-page py-14">
          <h2 id="project-calculators" className="text-2xl font-semibold tracking-tight text-ink">
            Cost calculators for each project
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Every project calculator has the same optional prices section, set up for that shape.
          </p>
          <div className="mt-6">
            <CalculatorCards />
          </div>
        </div>
      </section>
    </>
  );
}
