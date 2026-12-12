import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { MeasureIllustration } from "@/components/illustrations/scenes";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd, pageMetadata } from "@/lib/seo";
import { RelatedLinks } from "@/components/RelatedLinks";
import { pick } from "@/data/links";
import { siteConfig } from "@/lib/site-config";

const PATH = "/guides/how-to-measure-for-concrete";
const TITLE = "How to Measure for Concrete: Slabs, Footings, Columns and Steps";
const DESCRIPTION =
  "Step-by-step guide to measuring a concrete project before you order: forms, trenches, tube forms and steps, converting inches and fractions, and checking for square.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, ogType: "article", absoluteTitle: true });

export default function MeasureGuidePage() {
  return (
    <ContentPage
      eyebrow="Guide"
      illustration={<MeasureIllustration />}
      title="How to measure for concrete"
      lead="Accurate measurements are the biggest factor in a good estimate. Here is how to measure each type of pour, and how to turn what you measure into numbers for the calculator."
      crumbs={[
        { name: "Guides", path: "/guides" },
        { name: "How to measure for concrete", path: PATH },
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

      <h2>Before you start</h2>
      <p>
        Measure what will actually be filled with concrete: the inside of the forms, the trench you dug, or the
        hole you bored. Plan dimensions are a starting point, but the ground and the forms decide how much concrete
        goes in. A tape measure, a straight board or string line, and a notepad are enough for most small jobs.
      </p>
      <p>
        Write each measurement down with its unit. Most estimating mistakes come from mixing feet and inches, not
        from bad arithmetic.
      </p>

      <h2>Converting inches and fractions</h2>
      <p>
        The calculator accepts decimals. Convert fractions of an inch by dividing: ¼ = 0.25, ½ = 0.5, ¾ = 0.75. So 3½
        in is 3.5 in. If you measured a long side as 12 ft 6 in, enter 12.5 ft (6 in ÷ 12 = 0.5 ft).
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Inches</th>
              <th scope="col">Feet (decimal)</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 6, 8, 9, 10].map((inches) => (
              <tr key={inches}>
                <td>{inches} in</td>
                <td>{Number((inches / 12).toFixed(3))} ft</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Measuring a slab or pad</h2>
      <ol>
        <li>Measure the inside length of the forms along both long sides. Use the larger number.</li>
        <li>Measure the inside width at both ends. Use the larger number.</li>
        <li>
          Check that the forms are square by measuring both diagonals. If they match, the corners are square. If
          not, the slab is a parallelogram and its area is close to, but not exactly, length × width.
        </li>
        <li>
          Measure thickness from the compacted base to the top edge of the forms at the corners and in the middle.
          Use the average, or the largest value if the base dips.
        </li>
      </ol>
      <p>
        For an L-shaped or irregular slab, divide it into rectangles, calculate each one, and add them. Then use the{" "}
        <Link href="/calculators/concrete-slab">concrete slab calculator</Link>.
      </p>

      <h2>Measuring footings</h2>
      <ol>
        <li>
          For a continuous footing, measure each run along its centerline and add them together. Using the outside
          edges counts the corners twice.
        </li>
        <li>Measure trench width at the bottom and the top in several places. Use the typical width.</li>
        <li>Measure the depth of concrete to be placed — not the depth of the trench below the surrounding ground.</li>
      </ol>
      <p>
        Pad footings: measure one, then count how many there are. Enter those in the{" "}
        <Link href="/calculators/concrete-footing">footing calculator</Link>.
      </p>

      <h2>Measuring round columns, tubes and post holes</h2>
      <ol>
        <li>Use the inside diameter printed on the tube form, or measure across the hole at the top and near the bottom.</li>
        <li>Measure the full height that will be filled, including below grade.</li>
        <li>Count how many identical columns you are pouring.</li>
      </ol>
      <p>
        Diameter matters more than you might expect, because volume depends on the radius squared. The{" "}
        <Link href="/calculators/concrete-column">column calculator</Link> handles the math.
      </p>

      <h2>Measuring walls</h2>
      <ol>
        <li>Measure the wall&apos;s length along its centerline.</li>
        <li>Measure height from the top of the footing to the top of the wall.</li>
        <li>Measure the inside spacing of the forms at the bottom, middle and top.</li>
      </ol>
      <p>
        Then use the <Link href="/calculators/concrete-wall">wall calculator</Link>, and subtract any large
        openings.
      </p>

      <h2>Measuring steps</h2>
      <ol>
        <li>Measure the total height from the ground to the top landing, then divide by the number of steps for the rise.</li>
        <li>Measure the tread depth (run) of one step.</li>
        <li>Measure the width of the stairs.</li>
        <li>If there is a landing at the top, measure its depth from front to back.</li>
      </ol>
      <p>
        The <Link href="/calculators/concrete-steps">steps calculator</Link> treats the steps as solid blocks on
        the ground.
      </p>

      <h2>After measuring</h2>
      <p>
        Enter your numbers in the <Link href="/">concrete calculator</Link>, keep a margin for waste, and confirm
        the order with your supplier. Our <Link href="/methodology">methodology page</Link> explains exactly how the
        numbers are worked out. If you are unsure which units your supplier uses, read{" "}
        <Link href="/guides/cubic-yards-explained">cubic yards explained</Link>.
      </p>

      <RelatedLinks links={pick("home", "cubicYards", "bagsVsReadyMix", "methodology")} />
    </ContentPage>
  );
}
