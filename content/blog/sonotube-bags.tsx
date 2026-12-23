import type { TocItem } from "@/types/content";
import Link from "next/link";
import { SourceLink } from "@/components/SourceLink";
import { formatNumber } from "@/lib/format";
import { DEFAULT_WASTE_PERCENT, bag, bagsNeeded, tube, withWaste } from "./math";

/** Common inside diameters for cardboard tube forms, in inches. */
export const TUBE_DIAMETERS = [6, 8, 10, 12] as const;
const LENGTHS = [2, 3, 4];
const EXAMPLE_TUBES = 8;

/** Table of contents: ids match the H2s below. */
export const toc: TocItem[] = [
  { id: "quick-answer-bags-per-4-foot-tube", label: "Quick answer: bags per 4-foot tube" },
  { id: "the-formula", label: "The formula" },
  { id: "worked-example-a-10-inch-tube-4-feet-long", label: "Worked example: a 10-inch tube, 4 feet long" },
  { id: "bags-per-sonotube-by-diameter-and-length", label: "Bags per Sonotube by diameter and length" },
  { id: "pouring-several-tubes-add-them-up-first", label: "Pouring several tubes? Add them up first" },
  { id: "what-changes-the-amount", label: "What changes the amount" },
  { id: "bags-or-ready-mix", label: "Bags or ready-mix?" },
];

export default function Body() {
  const ex = tube(10, 4);
  const one8 = tube(8, 4);
  const total = one8.cuFt * EXAMPLE_TUBES;
  const totalWithExtra = withWaste(total, DEFAULT_WASTE_PERCENT);
  const total80 = bagsNeeded(totalWithExtra, bag("80lb"));
  return (
    <>
      <p>
        Cardboard tube forms, often called by the brand name Sonotube, are the usual way to pour round piers for decks,
        porches, posts and pergolas. They are sold by inside diameter, so once you know the tube size and how long a
        piece you will fill, the number of bags is simple arithmetic.
      </p>

      <h2 id="quick-answer-bags-per-4-foot-tube">Quick answer: bags per 4-foot tube</h2>
      <p>
        For one tube filled to 4 feet, with {DEFAULT_WASTE_PERCENT}% extra for spillage and a slightly uneven bottom:
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Tube diameter</th>
              <th scope="col">Concrete per foot</th>
              <th scope="col">80 lb bags</th>
              <th scope="col">60 lb bags</th>
              <th scope="col">40 lb bags</th>
            </tr>
          </thead>
          <tbody>
            {TUBE_DIAMETERS.map((d) => {
              const t = tube(d, 4);
              return (
                <tr key={d}>
                  <td>{d} in</td>
                  <td>{formatNumber(tube(d, 1).cuFt)} cu ft</td>
                  <td>{t.bags["80lb"]}</td>
                  <td>{t.bags["60lb"]}</td>
                  <td>{t.bags["40lb"]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>
        Bag counts use the published yields of about 0.6 cu ft for an 80 lb bag, 0.45 cu ft for 60 lb and 0.3 cu ft
        for 40 lb. <SourceLink id="quikrete-1101" label="Yields" />
      </p>

      <h2 id="the-formula">The formula</h2>
      <p>A tube form is a cylinder, so the concrete it holds is:</p>
      <p>
        <code>volume = π × (inside diameter ÷ 2)² × length</code>
      </p>
      <p>
        Convert the diameter from inches to feet first (divide by 12), so the answer comes out in cubic feet. Then
        divide by the yield of the bag you are buying and round up.
      </p>
      <p>
        Because the radius is squared, diameter matters more than you might expect. A 12-inch tube holds about{" "}
        {formatNumber(tube(12, 1).cuFt / tube(8, 1).cuFt)} times as much concrete as an 8-inch tube of the same
        length, not 1.5 times.
      </p>

      <h2 id="worked-example-a-10-inch-tube-4-feet-long">Worked example: a 10-inch tube, 4 feet long</h2>
      <p>These dimensions are only an example; use the sizes from your own plans.</p>
      <ol>
        <li>
          Radius in feet: 10 ÷ 2 ÷ 12 = <code>{formatNumber(10 / 2 / 12, 4)} ft</code>
        </li>
        <li>
          Volume: π × {formatNumber(10 / 2 / 12, 4)}² × 4 = <code>{formatNumber(ex.cuFt)} cu ft</code>
        </li>
        <li>
          Plus {DEFAULT_WASTE_PERCENT}%: {formatNumber(ex.cuFt)} × {1 + DEFAULT_WASTE_PERCENT / 100} ={" "}
          <code>{formatNumber(ex.withExtra)} cu ft</code>
        </li>
        <li>
          In 80 lb bags: {formatNumber(ex.withExtra)} ÷ 0.6 = {formatNumber(ex.withExtra / 0.6)}, so{" "}
          <strong>{ex.bags["80lb"]} bags</strong> (or {ex.bags["60lb"]} bags of 60 lb mix).
        </li>
      </ol>

      <h2 id="bags-per-sonotube-by-diameter-and-length">Bags per Sonotube by diameter and length</h2>
      <p>
        Bags of 80 lb mix for one tube, including {DEFAULT_WASTE_PERCENT}% extra. Use the length you will actually fill,
        including any part of the tube that sticks up above the ground.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Tube diameter</th>
              {LENGTHS.map((l) => (
                <th key={l} scope="col">
                  {l} ft long
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TUBE_DIAMETERS.map((d) => (
              <tr key={d}>
                <td>{d} in</td>
                {LENGTHS.map((l) => {
                  const t = tube(d, l);
                  return (
                    <td key={l}>
                      {t.bags["80lb"]} × 80 lb
                      <span className="block text-xs text-stone-500">{formatNumber(t.cuFt)} cu ft before extra</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="pouring-several-tubes-add-them-up-first">Pouring several tubes? Add them up first</h2>
      <p>
        Rounding up tube by tube buys bags you won&apos;t use. Add the volumes, add your margin once, then round. For{" "}
        {EXAMPLE_TUBES} deck piers using 8-inch tubes, 4 feet long:
      </p>
      <ul>
        <li>
          {EXAMPLE_TUBES} × {formatNumber(one8.cuFt)} = <strong>{formatNumber(total)} cu ft</strong>
        </li>
        <li>
          Plus {DEFAULT_WASTE_PERCENT}% = {formatNumber(totalWithExtra)} cu ft
        </li>
        <li>
          = <strong>{total80} bags of 80 lb mix</strong>, instead of {EXAMPLE_TUBES * one8.bags["80lb"]} if you rounded
          each tube up to {one8.bags["80lb"]} bags
        </li>
      </ul>
      <p>
        Keep a bag or two spare on the day anyway; it is easier to return an unopened bag than to stop halfway through a
        pour.
      </p>

      <h2 id="what-changes-the-amount">What changes the amount</h2>
      <ul>
        <li>
          <strong>Tube above ground.</strong> Tubes are often left a few inches proud of the soil. Measure the full
          length you will fill, not just the hole depth.
        </li>
        <li>
          <strong>A wider footing at the bottom.</strong> If your plans call for a spread footing or a flared base under
          the tube, that concrete is extra. Work it out separately with the{" "}
          <Link href="/calculators/concrete-footing">footing calculator</Link> and add it on.
        </li>
        <li>
          <strong>Concrete outside the tube.</strong> The gap between the tube and the hole is normally backfilled with
          soil, not concrete. If you pour concrete around the tube as well, measure the hole and treat it as a{" "}
          <Link href="/blog/how-much-concrete-for-a-fence-post">post hole</Link>.
        </li>
        <li>
          <strong>Different mixes.</strong> Fast-setting and high-strength mixes can have different yields. Check the
          bag before you convert.
        </li>
      </ul>
      <p>
        The tube diameter and depth themselves aren&apos;t something a volume calculation can tell you. They depend on
        the load, your soil, the local frost depth and building-code or manufacturer requirements, so take them from
        your plans or local building department.
      </p>

      <h2 id="bags-or-ready-mix">Bags or ready-mix?</h2>
      <p>
        One cubic yard is about {bagsNeeded(27, bag("80lb"))} bags of 80 lb mix, so a handful of piers is a comfortable
        bagged job. For a large deck with many big tubes, compare the bag count with a small ready-mix delivery; our{" "}
        <Link href="/guides/concrete-bags-vs-ready-mix">bags vs. ready-mix guide</Link> covers what to weigh up.
      </p>
      <p>
        To run your own numbers, use the <Link href="/calculators/concrete-column">column and Sonotube calculator</Link>:
        enter the tube diameter, the length and the number of tubes, and it gives cubic feet, cubic yards and bag counts
        with your chosen margin.
      </p>
    </>
  );
}
