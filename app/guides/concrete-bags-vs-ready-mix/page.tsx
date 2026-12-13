import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { TruckIllustration } from "@/components/illustrations/scenes";
import { JsonLd } from "@/components/JsonLd";
import { SourceLink } from "@/components/SourceLink";
import { bagsNeeded } from "@/lib/bags";
import { BAG_SIZES } from "@/lib/concrete-constants";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pick } from "@/data/links";
import { siteConfig } from "@/lib/site-config";

const PATH = "/guides/concrete-bags-vs-ready-mix";
const TITLE = "Concrete Bags vs. Ready-Mix: Which Should You Use?";
const DESCRIPTION =
  "Compare bagged concrete mix and ready-mix delivery: how many bags a pour takes, the work involved, site access, timing, and how to compare costs.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, ogType: "article", absoluteTitle: true });

const VOLUMES_CU_YD = [0.25, 0.5, 1, 2, 3];
const SIZES = BAG_SIZES.filter((b) => ["40lb", "60lb", "80lb"].includes(b.id));

/** Table of contents: ids match the H2s below. */
const TOC = [
  { id: "the-two-options", label: "The two options" },
  { id: "how-many-bags-a-pour-takes", label: "How many bags a pour takes" },
  { id: "when-bags-usually-make-sense", label: "When bags usually make sense" },
  { id: "when-ready-mix-usually-makes-sense", label: "When ready-mix usually makes sense" },
  { id: "questions-to-ask-a-ready-mix-supplier", label: "Questions to ask a ready-mix supplier" },
  { id: "comparing-costs-with-your-own-prices", label: "Comparing costs with your own prices" },
  { id: "safety-either-way", label: "Safety either way" },
];

export default function BagsVsReadyMixPage() {
  return (
    <ContentPage
      toc={TOC}
      eyebrow="Guide"
      illustration={<TruckIllustration />}
      title="Concrete bags vs. ready-mix"
      lead="Bagged mix and ready-mix delivery both make good concrete. The right choice usually comes down to volume, labor, access and timing."
      crumbs={[
        { name: "Guides", path: "/guides" },
        { name: "Bags vs. ready-mix", path: PATH },
      ]}
      byline
    >
      <JsonLd
        data={articleJsonLd({
          headline: TITLE,
          description: DESCRIPTION,
          path: PATH,
          dateModified: siteConfig.legalLastUpdatedIso,
        })}
      />

      <h2 id="the-two-options">The two options</h2>
      <p>
        <strong>Bagged (premix) concrete</strong> is a dry blend of cement and aggregate: you add water and mix it
        yourself, by hand or in a small mixer. <SourceLink id="quikrete-1101" />{" "}
        <strong>Ready-mix</strong> is batched at a plant and delivered in a truck, ready to place.
      </p>

      <h2 id="how-many-bags-a-pour-takes">How many bags a pour takes</h2>
      <p>The bag count rises quickly with volume. Using published yields, rounded up to whole bags:</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Volume</th>
              {SIZES.map((b) => (
                <th key={b.id} scope="col">
                  {b.label} bags
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {VOLUMES_CU_YD.map((yd) => (
              <tr key={yd}>
                <td>
                  {yd} cu yd ({yd * 27} cu ft)
                </td>
                {SIZES.map((b) => (
                  <td key={b.id}>{bagsNeeded(yd * 27, b)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Each 80 lb bag also has to be carried, opened, mixed with water and placed. Multiply the bag count by the
        bag weight to get a feel for the total load.
      </p>

      <h2 id="when-bags-usually-make-sense">When bags usually make sense</h2>
      <ul>
        <li>
          Small volumes: setting posts (see the <Link href="/calculators/concrete-column">post hole and Sonotube
          calculator</Link>), small pads, repairs, or a few <Link href="/calculators/concrete-steps">steps</Link>.
        </li>
        <li>Sites a truck cannot reach, or where a long wheelbarrow run would be needed anyway.</li>
        <li>Work done in stages, where you mix only what you can place at one time.</li>
        <li>Projects where you want to buy exactly the material you need from a local store.</li>
      </ul>

      <h2 id="when-ready-mix-usually-makes-sense">When ready-mix usually makes sense</h2>
      <ul>
        <li>
          Larger pours — a patio, driveway section or <Link href="/calculators/concrete-footing">continuous
          footing</Link> — where mixing dozens of bags would take too long.
        </li>
        <li>
          Pours that must be placed in one continuous operation. Manufacturer instructions warn that partial fills
          can lead to cold joints. <SourceLink id="quikrete-1101" />
        </li>
        <li>Jobs with enough helpers ready to place and finish the concrete when the truck arrives.</li>
      </ul>

      <h2 id="questions-to-ask-a-ready-mix-supplier">Questions to ask a ready-mix supplier</h2>
      <ul>
        <li>Is there a minimum order, or an extra charge for small loads?</li>
        <li>How do you round orders, and in what increments?</li>
        <li>How much time is included for unloading, and what happens if we need longer?</li>
        <li>Can the truck reach the forms, or will we need a wheelbarrow, chute extension or pump?</li>
        <li>What mix do you recommend for this application, and does my project have local requirements?</li>
      </ul>

      <h2 id="comparing-costs-with-your-own-prices">Comparing costs with your own prices</h2>
      <p>
        This site has no price data, because prices vary by location and change over time. To compare, get a price
        per cubic yard (plus any delivery or small-load charges) from a local supplier and a price per bag from a
        store. Enter both in the optional prices section of the <Link href="/">concrete calculator</Link> and it
        will show the material cost of each option for your volume.
      </p>
      <p>
        Remember the costs that are not in either number: mixer rental, tools, help, and your time.
      </p>

      <h2 id="safety-either-way">Safety either way</h2>
      <p>
        Manufacturer data sheets warn that cement-based mixes can cause severe skin burns and serious eye damage,
        and recommend impervious gloves (such as nitrile), a mask and eye protection. Read the safety information
        for the product you use. <SourceLink id="quikrete-1101" />
      </p>


      <RelatedLinks links={pick("home", "slab", "cubicYards", "measure")} />
    </ContentPage>
  );
}
