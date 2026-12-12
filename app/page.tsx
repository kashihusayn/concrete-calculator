import Link from "next/link";
import { Byline } from "@/components/Byline";
import { Calculator } from "@/components/calculator/Calculator";
import { CalculatorCards } from "@/components/CalculatorCards";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { SourceLink } from "@/components/SourceLink";
import { HOME_FAQS } from "@/data/faqs";
import { bagsNeeded } from "@/lib/bags";
import { BAG_SIZES, CUBIC_FEET_PER_CUBIC_YARD, DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { formatNumber } from "@/lib/format";
import { pageMetadata, webApplicationJsonLd, websiteJsonLd } from "@/lib/seo";
import { guideLinks, siteConfig } from "@/lib/site-config";

const TITLE = "Concrete Calculator: Cubic Yards & Bags for Any Project";
const DESCRIPTION =
  "Free concrete calculator for slabs, footings, columns, walls and steps. Get cubic yards, cubic meters and how many 40, 60 or 80 lb bags you need, with the math shown.";

const bag80 = BAG_SIZES.find((b) => b.id === "80lb");
const BAGS_80_PER_YARD = bag80 ? bagsNeeded(CUBIC_FEET_PER_CUBIC_YARD, bag80) : 0;

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/", absoluteTitle: true });

const sections = [
  { id: "what-it-does", label: "What it does" },
  { id: "how-to-use", label: "How to use it" },
  { id: "measurements", label: "Measurements" },
  { id: "formulas", label: "Formulas" },
  { id: "conversions", label: "Unit conversions" },
  { id: "bags", label: "Bags" },
  { id: "bags-vs-ready-mix", label: "Bags vs. ready-mix" },
  { id: "waste", label: "Waste factor" },
  { id: "limitations", label: "Limitations" },
  { id: "faq", label: "FAQ" },
  { id: "who", label: "Who's behind this" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          websiteJsonLd(),
          webApplicationJsonLd({ name: "Concrete Calculator", description: DESCRIPTION, path: "/" }),
        ]}
      />

      {/* ---------- Hero + calculator ---------- */}
      <section className="border-b border-line bg-paper">
        <div className="container-page py-8 sm:py-12">
          <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Concrete Calculator</h1>
          <p className="mt-3 max-w-2xl text-lg text-stone-600">
            Use this free concrete calculator to find out how much concrete your project needs — in cubic yards,
            cubic meters and premix bags — for slabs, footings, round columns, walls and steps.
          </p>
          <div className="mt-3">
            <Byline />
          </div>
          <div className="mt-6">
            <Calculator />
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-12 lg:grid-cols-[13rem_1fr]">
        {/* On-page navigation */}
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">On this page</p>
            <ul className="mt-3 grid gap-1.5 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-stone-600 hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <article className="prose-content">
          <h2 id="what-it-does">What this concrete calculator does</h2>
          <p>
            The calculator turns your project measurements into the amount of concrete to buy. It works out the
            volume of the shape you choose, multiplies by the number of identical pieces, adds the extra margin you
            set, and then shows the total three ways: <strong>cubic yards</strong> (how ready-mix is ordered in the
            US), <strong>cubic feet</strong> (how premix bag yields are printed) and <strong>cubic meters</strong>.
          </p>
          <p>
            It also converts the volume into a count of premix bags for each common bag size, rounded up to whole
            bags, and — only if you type in your own prices — an estimated material cost. Every result comes with
            the arithmetic, so you can check it.
          </p>

          <h2 id="how-to-use">How to use the concrete calculator</h2>
          <ol>
            <li>
              <strong>Choose a shape</strong> — slab, footing, round column, wall, steps or circular slab.
            </li>
            <li>
              <strong>Pick units.</strong> US units use feet for long dimensions and inches for thickness; metric uses
              meters and centimeters. Switching converts anything you have already typed.
            </li>
            <li>
              <strong>Enter your measurements</strong> in the units shown beside each field.
            </li>
            <li>
              <strong>Set the quantity</strong> if you are pouring several identical pieces, such as eight deck piers.
            </li>
            <li>
              <strong>Adjust the extra</strong> if you like. It starts at {DEFAULT_WASTE_PERCENT}%.
            </li>
            <li>
              <strong>Press Calculate.</strong> Change any value afterward and the estimate updates. Reset clears
              everything.
            </li>
          </ol>

          <h2 id="measurements">Measurements you need for each shape</h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col">Shape</th>
                  <th scope="col">Measurements</th>
                  <th scope="col">Typical units (US)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-slab">Slab or pad</Link>
                  </td>
                  <td>Length, width, thickness</td>
                  <td>ft, ft, in</td>
                </tr>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-footing">Footing</Link>
                  </td>
                  <td>Length, width, depth</td>
                  <td>ft, in, in</td>
                </tr>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-column">Round column or tube</Link>
                  </td>
                  <td>Diameter, height</td>
                  <td>in, ft</td>
                </tr>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-wall">Wall</Link>
                  </td>
                  <td>Length, height, thickness</td>
                  <td>ft, ft, in</td>
                </tr>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-steps">Steps</Link>
                  </td>
                  <td>Number of steps, rise, run, width, optional platform depth</td>
                  <td>count, in, in, ft, in</td>
                </tr>
                <tr>
                  <td>Circular slab</td>
                  <td>Diameter, thickness</td>
                  <td>ft, in</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Measure the inside of your forms or the actual excavation rather than the plan dimensions, and measure
            thickness in several places. Our guide on{" "}
            <Link href="/guides/how-to-measure-for-concrete">how to measure for concrete</Link> walks through each
            shape.
          </p>

          <h2 id="formulas">How concrete volume is calculated</h2>
          <p>Every shape reduces to standard geometry, with all lengths converted to the same unit first:</p>
          <ul>
            <li>
              <strong>Slab, footing, wall:</strong> <code>volume = length × width × thickness</code>
            </li>
            <li>
              <strong>Round column, circular slab:</strong> <code>volume = π × (diameter ÷ 2)² × height</code>
            </li>
            <li>
              <strong>Steps:</strong> each step is a solid block resting on the ground, so{" "}
              <code>volume = width × run × rise × n(n + 1) ÷ 2</code>, plus any top platform.
            </li>
          </ul>
          <p>
            For example, a 10 ft × 10 ft slab 4 in thick is 10 × 10 × (4 ÷ 12) = <strong>33.33 cu ft</strong>, which
            is 33.33 ÷ 27 = <strong>1.23 cu yd</strong> before any extra. The full method is on our{" "}
            <Link href="/methodology">methodology and sources</Link> page.
          </p>

          <h2 id="conversions">Converting cubic feet to cubic yards and cubic meters</h2>
          <p>
            A cubic yard is a cube 3 ft on each side, so it holds 3 × 3 × 3 = <strong>27 cubic feet</strong>. Divide
            cubic feet by 27 to get cubic yards. Because an inch is defined as exactly 2.54 cm, one foot is exactly
            0.3048 m and one cubic meter is about <strong>35.3147 cubic feet</strong> (about 1.308 cubic yards).{" "}
            <SourceLink id="nist-b8" />
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col">To convert</th>
                  <th scope="col">Do this</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cubic feet → cubic yards</td>
                  <td>÷ 27</td>
                </tr>
                <tr>
                  <td>Cubic yards → cubic feet</td>
                  <td>× 27</td>
                </tr>
                <tr>
                  <td>Cubic feet → cubic meters</td>
                  <td>÷ 35.3147</td>
                </tr>
                <tr>
                  <td>Cubic yards → cubic meters</td>
                  <td>× 0.7646</td>
                </tr>
                <tr>
                  <td>Inches → feet</td>
                  <td>÷ 12</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            More on this in <Link href="/guides/cubic-yards-explained">cubic yards explained</Link>.
          </p>

          <h2 id="bags">How many premix bags you need</h2>
          <p>
            Bagged concrete mix is sold by weight, but what matters is the volume it makes once mixed — its{" "}
            <strong>yield</strong>. Divide the volume you need (in cubic feet) by the yield per bag, then round up.
            The calculator uses yields published on manufacturer data sheets:
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col">Bag size</th>
                  <th scope="col">Approx. yield</th>
                  <th scope="col">Bags per cubic yard</th>
                </tr>
              </thead>
              <tbody>
                {BAG_SIZES.map((bag) => (
                  <tr key={bag.id}>
                    <td>
                      {bag.label}
                      {bag.note && <span className="block text-xs text-stone-500">{bag.note}</span>}
                    </td>
                    <td>{bag.publishedYield}</td>
                    <td>{bagsNeeded(CUBIC_FEET_PER_CUBIC_YARD, bag)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Yields for 40–90 lb bags: <SourceLink id="quikrete-1101" label="Data sheet" />. 25 kg and 30 kg bags:{" "}
            <SourceLink id="quikrete-1004" label="Data sheet" />. Other brands and specialty mixes can yield
            differently, so check the bag you buy.
          </p>

          <h2 id="bags-vs-ready-mix">Bags or ready-mix delivery?</h2>
          <p>
            For a small job — setting a few posts, a landing pad, a short walkway — bags are convenient: you can buy
            exactly what you need and mix it in a wheelbarrow or a small mixer. As the volume grows, so does the
            work. One cubic yard is {BAGS_80_PER_YARD} bags of 80 lb mix — about{" "}
            {formatNumber((BAGS_80_PER_YARD * 80) / 2000, 1)} tons of material to lift, mix and place before it
            starts to set.
          </p>
          <p>
            Ready-mix trucks deliver concrete already mixed, which suits larger pours that need to be placed in one
            continuous operation. Suppliers often have minimum order sizes or charge extra for small loads, so ask
            locally. Our <Link href="/guides/concrete-bags-vs-ready-mix">bags versus ready-mix guide</Link> covers the
            trade-offs.
          </p>

          <h2 id="waste">Waste factor: why order a little extra</h2>
          <p>
            Real pours almost always take more concrete than the drawing. The calculator adds a margin — by default{" "}
            {DEFAULT_WASTE_PERCENT}% — on top of the measured volume. Adding 5–10% is a common estimating practice,
            not a rule or requirement; you can set it to any value from 0% to 100%.
          </p>
          <p>Things that push the real amount up include:</p>
          <ul>
            <li>
              <strong>Uneven subgrade</strong> — low spots in the base fill with concrete.
            </li>
            <li>
              <strong>Form bowing</strong> — wet concrete pushes forms outward, especially on tall walls.
            </li>
            <li>
              <strong>Over-excavation</strong> — trenches and holes are usually dug a little wider or deeper than
              planned.
            </li>
            <li>
              <strong>Spillage</strong> and concrete left in the mixer, wheelbarrow or chute.
            </li>
          </ul>
          <p>
            Running short mid-pour can leave a cold joint where fresh concrete meets concrete that has already
            started to set, so a small surplus is usually the safer error.
          </p>

          <h2 id="limitations">Limitations of this concrete calculator</h2>
          <p>
            This tool estimates <strong>material volume only</strong>. It does not determine slab thickness,
            concrete strength (PSI), reinforcement, base preparation, frost depth or building-code compliance —
            those depend on your project, soil, climate and local rules. For footings, retaining walls, foundations
            and other structural work, consult your building department or a qualified professional. Bag yields are
            approximate, and your supplier&apos;s figure for an order is the one to rely on. See the full{" "}
            <Link href="/disclaimer">disclaimer</Link>.
          </p>
          <p>
            Working with concrete is also hazardous: manufacturer data sheets warn that the mix can cause severe
            skin burns and serious eye damage, and recommend impervious gloves, a mask and eye protection.{" "}
            <SourceLink id="quikrete-1101" />
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <FaqList faqs={HOME_FAQS} />
          <p>
            More answers on the <Link href="/faq">FAQ page</Link>.
          </p>

          <h2 id="who">Who&apos;s behind this concrete calculator</h2>
          <p>
            {siteConfig.name} is created and maintained by{" "}
            <Link href={siteConfig.author.path} rel="author">
              {siteConfig.author.name}
            </Link>
            . Every bag yield and conversion factor is taken from a published source — manufacturer data sheets and
            NIST — and listed on the <Link href="/methodology">methodology and sources</Link> page. The worked
            examples on our project pages are checked against this calculator by automated tests, so the guides and
            the tool always agree. Found an error? <Link href="/contact">Tell us</Link> and it will be corrected.
            Read more <Link href="/about">about the site</Link>.
          </p>
        </article>
      </div>

      {/* ---------- Project calculators ---------- */}
      <section aria-labelledby="project-calculators" className="border-t border-line bg-paper">
        <div className="container-page py-12">
          <h2 id="project-calculators" className="text-2xl font-semibold tracking-tight text-ink">
            Calculators for specific projects
          </h2>
          <p className="mt-2 max-w-2xl text-stone-600">
            Each project page uses the same calculator, set to that shape, with measuring tips, worked examples and
            common mistakes.
          </p>
          <div className="mt-6">
            <CalculatorCards />
          </div>
          <h3 className="mt-10 text-lg font-semibold text-ink">Guides</h3>
          <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
            {guideLinks.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="font-medium text-accent-strong underline underline-offset-2">
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="card max-w-3xl p-6">
          <h2 className="text-xl font-semibold text-ink">Next step</h2>
          <p className="mt-2 text-stone-700">
            Once you have an estimate, take the numbers to your supplier. Confirm the yield of the exact bag you plan
            to buy, or tell the ready-mix dispatcher the volume and ask how they round orders. If you are unsure
            about measurements, start with our{" "}
            <Link href="/guides/how-to-measure-for-concrete" className="font-medium text-accent-strong underline">
              measuring guide
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
