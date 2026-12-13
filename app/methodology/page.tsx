import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { BAG_SIZES, DEFAULT_WASTE_PERCENT, SOURCES, getSource } from "@/lib/concrete-constants";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pick } from "@/data/links";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "How the concrete calculator works: volume formulas, exact unit conversions, bag yields from manufacturer data sheets, rounding and known limitations.";

export const metadata = pageMetadata({
  title: "Concrete Calculator Methodology & Sources",
  absoluteTitle: true,
  description: DESCRIPTION,
  path: "/methodology",
});

export default function MethodologyPage() {
  return (
    <ContentPage
      title="How Our Concrete Calculator Works"
      eyebrow="Methodology and sources"
      lead="Exactly how the concrete calculator turns your measurements into volumes and bag counts, and where every number comes from."
      crumbs={[{ name: "Methodology & Sources", path: "/methodology" }]}
      byline
    >
      <JsonLd data={webPageJsonLd({ name: "Methodology and sources", description: DESCRIPTION, path: "/methodology" })} />

      <h2 id="process">Calculation steps</h2>
      <ol>
        <li>Each measurement is checked: it must be a positive number. Unusual values produce a warning.</li>
        <li>
          All lengths are converted to one unit — feet in US mode, meters in metric mode — so inches and
          centimeters are never multiplied directly by feet or meters.
        </li>
        <li>The volume of one piece is calculated with the formula for the chosen shape.</li>
        <li>That volume is multiplied by the number of identical pieces.</li>
        <li>
          The extra margin is applied: <code>total = volume × (1 + extra% ÷ 100)</code>. The default is{" "}
          {DEFAULT_WASTE_PERCENT}%, which you can change.
        </li>
        <li>The total is shown in cubic feet, cubic yards and cubic meters.</li>
        <li>
          Bag counts are <code>total cubic feet ÷ yield per bag</code>, always rounded <strong>up</strong> to a whole
          bag.
        </li>
        <li>If you enter prices, cost is your price × the ordered quantity. No prices are built in.</li>
      </ol>

      <h2 id="formulas">Formulas</h2>
      <ul>
        <li>
          <strong>Slab, footing, wall (rectangular):</strong> <code>length × width × thickness</code>
        </li>
        <li>
          <strong>Round column, circular slab (cylinder):</strong> <code>π × (diameter ÷ 2)² × height</code>
        </li>
        <li>
          <strong>Steps:</strong> each step is modeled as a solid block resting on the ground. Step <em>i</em> is{" "}
          <em>i</em> rises tall, so the stairs total{" "}
          <code>width × run × rise × n(n + 1) ÷ 2</code>. An optional top platform adds{" "}
          <code>width × platform depth × (n × rise)</code>. This suits solid steps on grade; hollow, fill-core or
          sloped-slab stairs use less concrete.
        </li>
      </ul>

      <h2 id="conversions">Conversion factors</h2>
      <ul>
        <li>1 foot = 12 inches</li>
        <li>1 inch = 2.54 centimeters exactly, so 1 foot = 0.3048 meters exactly</li>
        <li>1 cubic yard = 27 cubic feet</li>
        <li>1 cubic meter = 1 ÷ 0.3048³ ≈ 35.3147 cubic feet</li>
      </ul>
      <p>
        Sources: <a href={getSource("nist-b8").url}>{getSource("nist-b8").title}</a> and{" "}
        <a href={getSource("nist-length").url}>NIST, SI Units – Length</a>.
      </p>

      <h2 id="bag-yields">Bag yields</h2>
      <p>
        Bag yields are the approximate volume one bag makes once mixed, as printed by the manufacturer. We list
        only sizes for which we found a published yield; we did not estimate any.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Bag size</th>
              <th scope="col">Yield used</th>
              <th scope="col">Published as</th>
              <th scope="col">Source</th>
            </tr>
          </thead>
          <tbody>
            {BAG_SIZES.map((bag) => {
              const source = getSource(bag.sourceId);
              return (
                <tr key={bag.id}>
                  <td>
                    {bag.label}
                    {bag.note && <span className="block text-xs text-muted">{bag.note}</span>}
                  </td>
                  <td>{bag.yieldCuFt} cu ft</td>
                  <td>{bag.publishedYield}</td>
                  <td>
                    <a href={source.url}>{source.title}</a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>
        Yields differ between brands and between products from the same brand (for example, fast-setting or
        high-strength mixes). Always check the yield printed on the bag you buy. We did not find a published yield
        for 20 kg bags from a source we could verify, so that size is not included.
      </p>

      <h2 id="rounding">Rounding</h2>
      <p>
        Calculations use full precision. Displayed volumes are rounded to two decimals (three for cubic meters).
        Bag counts are rounded up, with a tiny tolerance so floating-point noise (such as 45.000000001) does not
        add a bag. Worked examples on our project pages are checked against the calculator by automated tests.
      </p>

      <h2 id="limitations">What the calculator does not do</h2>
      <p>
        It estimates material volume only. It does not choose slab thickness, mix strength (PSI), reinforcement,
        base preparation, frost depth or anything related to building codes. See the{" "}
        <Link href="/disclaimer">disclaimer</Link>.
      </p>

      <h2 id="all-sources">All sources</h2>
      <ul>
        {SOURCES.map((s) => (
          <li key={s.id}>
            <a href={s.url}>{s.title}</a> — {s.publisher}. Used for: {s.supports}
          </li>
        ))}
      </ul>
      <p>
        Spotted an error? Please let us know through the <Link href="/contact">contact page</Link>.
      </p>

      <RelatedLinks links={pick("home", "slab", "measure", "cubicYards")} />
    </ContentPage>
  );
}
