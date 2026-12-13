import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { CubicYardIllustration } from "@/components/illustrations/scenes";
import { JsonLd } from "@/components/JsonLd";
import { SourceLink } from "@/components/SourceLink";
import { formatNumber } from "@/lib/format";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pick } from "@/data/links";
import { siteConfig } from "@/lib/site-config";

const PATH = "/guides/cubic-yards-explained";
const TITLE = "Cubic Yards Explained: Converting Concrete Volume";
const DESCRIPTION =
  "What a cubic yard of concrete is, how to convert cubic feet and cubic meters to yards, and how much area one yard covers at common slab thicknesses.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, ogType: "article", absoluteTitle: true });

const THICKNESSES_IN = [3, 4, 5, 6, 8];

/** Table of contents: ids match the H2s below. */
const TOC = [
  { id: "what-is-a-cubic-yard", label: "What is a cubic yard?" },
  { id: "converting-to-cubic-yards", label: "Converting to cubic yards" },
  { id: "how-much-area-does-one-cubic-yard-cover", label: "How much area does one cubic yard cover?" },
  { id: "cubic-yards-and-bags", label: "Cubic yards and bags" },
  { id: "ordering-in-yards", label: "Ordering in yards" },
];

export default function CubicYardsGuidePage() {
  return (
    <ContentPage
      toc={TOC}
      eyebrow="Guide"
      illustration={<CubicYardIllustration />}
      title="Cubic yards explained"
      lead="In the US, ready-mix concrete is ordered by the cubic yard. Here is what that unit means and how to convert to and from it."
      crumbs={[
        { name: "Guides", path: "/guides" },
        { name: "Cubic yards explained", path: PATH },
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

      <h2 id="what-is-a-cubic-yard">What is a cubic yard?</h2>
      <p>
        A cubic yard is the volume of a cube that measures 1 yard (3 ft) on every side. Because 3 × 3 × 3 = 27, one
        cubic yard holds exactly <strong>27 cubic feet</strong>. People often shorten it to “a yard” of concrete.
      </p>
      <p>
        It is easy to confuse with a square yard, which is an area (9 square feet). Concrete is a volume, so it
        always needs a thickness as well as a length and width.
      </p>

      <h2 id="converting-to-cubic-yards">Converting to cubic yards</h2>
      <ul>
        <li>
          <strong>From cubic feet:</strong> divide by 27. Example: 54 cu ft ÷ 27 = 2 cu yd.
        </li>
        <li>
          <strong>From dimensions in feet:</strong> length × width × thickness (ft) ÷ 27.
        </li>
        <li>
          <strong>With thickness in inches:</strong> length × width × inches ÷ 12 ÷ 27, which is the same as
          length × width × inches ÷ 324.
        </li>
        <li>
          <strong>From cubic meters:</strong> multiply by about 1.308. One cubic yard is about 0.7646 m³.
        </li>
      </ul>
      <p>
        The metric figures follow from the exact definition of the inch as 2.54 cm, which makes a foot exactly
        0.3048 m. <SourceLink id="nist-b8" />
      </p>

      <h2 id="how-much-area-does-one-cubic-yard-cover">How much area does one cubic yard cover?</h2>
      <p>
        Spread over a flat area, one cubic yard covers 27 ÷ thickness-in-feet square feet. That is useful for a
        quick sense of scale:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Thickness</th>
              <th scope="col">Area covered by 1 cu yd</th>
            </tr>
          </thead>
          <tbody>
            {THICKNESSES_IN.map((t) => (
              <tr key={t}>
                <td>{t} in</td>
                <td>{formatNumber(27 / (t / 12), 1)} sq ft</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        These are exact geometric figures with no waste allowance; the{" "}
        <Link href="/calculators/concrete-slab">concrete slab calculator</Link> adds your chosen margin for you. In metric, one cubic meter spread 10 cm thick
        covers 10 m².
      </p>

      <h2 id="cubic-yards-and-bags">Cubic yards and bags</h2>
      <p>
        Bagged mix is labeled by weight, but the data sheet also lists a yield in cubic feet. Divide 27 by that
        yield to see how many bags make a yard — for example, about 45 bags of 80 lb mix at roughly 0.60 cu ft each.{" "}
        <SourceLink id="quikrete-1101" /> The <Link href="/">concrete calculator</Link> shows bag counts for every
        size it supports.
      </p>

      <h2 id="ordering-in-yards">Ordering in yards</h2>
      <p>
        Ready-mix suppliers usually sell in set increments and may round your order. Give them your calculated
        volume, including your chosen margin, and ask how they handle partial yards. Our guide to{" "}
        <Link href="/guides/concrete-bags-vs-ready-mix">bags versus ready-mix</Link> covers what else to ask.
      </p>

      <RelatedLinks links={pick("slab", "footing", "bagsVsReadyMix", "measure")} />
    </ContentPage>
  );
}
