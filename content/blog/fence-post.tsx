import type { TocItem } from "@/types/content";
import Link from "next/link";
import { SourceLink } from "@/components/SourceLink";
import { formatNumber } from "@/lib/format";
import { DEFAULT_WASTE_PERCENT, POST_ACTUAL_IN, bag, bagsNeeded, postHole, withWaste } from "./math";

const DIAMETERS = [8, 10, 12];
const DEPTHS = [2, 3];
const EXAMPLE_POSTS = 10;

/** Table of contents: ids match the H2s below. */
export const toc: TocItem[] = [
  { id: "the-formula", label: "The formula" },
  { id: "worked-example-a-4x4-post-in-a-10-inch-hole-3-feet-deep", label: "Worked example: a 4×4 post in a 10-inch hole, 3 feet deep" },
  { id: "add-up-the-whole-fence-before-rounding", label: "Add up the whole fence before rounding" },
  { id: "concrete-per-fence-post-quick-table-for-a-4x4", label: "Concrete per fence post: quick table for a 4×4" },
  { id: "how-deep-and-how-wide-should-the-hole-be", label: "How deep and how wide should the hole be?" },
  { id: "using-the-calculator-for-post-holes", label: "Using the calculator for post holes" },
];

export default function Body() {
  const ex = postHole(10, 3, POST_ACTUAL_IN["4x4"]);
  const perHole80 = bagsNeeded(ex.concrete, bag("80lb"));
  const total = ex.concrete * EXAMPLE_POSTS;
  const totalWithExtra = withWaste(total, DEFAULT_WASTE_PERCENT);
  const total80 = bagsNeeded(totalWithExtra, bag("80lb"));
  const total60 = bagsNeeded(totalWithExtra, bag("60lb"));
  return (
    <>
      <p>
        Setting fence or deck posts in concrete is a classic weekend job, and the usual question is how many bags to
        bring home. The answer depends on three numbers: the hole diameter, the hole depth, and the size of the post.
      </p>

      <h2 id="the-formula">The formula</h2>
      <p>
        A post hole is a cylinder. The concrete fills the cylinder minus the space the post takes up:
      </p>
      <p>
        <code>concrete = π × (hole diameter ÷ 2)² × depth − post width × post thickness × depth</code>
      </p>
      <p>
        Use the post&apos;s <em>actual</em> size, not its name. A dressed 4×4 measures about {POST_ACTUAL_IN["4x4"]} ×{" "}
        {POST_ACTUAL_IN["4x4"]} in, and a 6×6 about {POST_ACTUAL_IN["6x6"]} × {POST_ACTUAL_IN["6x6"]} in. Measure yours to
        be sure, especially for rough-sawn or treated lumber.
      </p>

      <h2 id="worked-example-a-4x4-post-in-a-10-inch-hole-3-feet-deep">Worked example: a 4×4 post in a 10-inch hole, 3 feet deep</h2>
      <p>These dimensions are only an example; use your own.</p>
      <ol>
        <li>
          Hole: π × (10 ÷ 2 ÷ 12 ft)² × 3 ft = <code>{formatNumber(ex.hole)} cu ft</code>
        </li>
        <li>
          Post: ({POST_ACTUAL_IN["4x4"]} ÷ 12)² × 3 = <code>{formatNumber(ex.post)} cu ft</code>
        </li>
        <li>
          Concrete per hole: {formatNumber(ex.hole)} − {formatNumber(ex.post)} ={" "}
          <code>{formatNumber(ex.concrete)} cu ft</code>
        </li>
        <li>
          In 80 lb bags (about 0.6 cu ft each): {formatNumber(ex.concrete)} ÷ 0.6 = {formatNumber(ex.concrete / 0.6)}, so{" "}
          <strong>{perHole80} bags</strong> if you are setting just one post.{" "}
          <SourceLink id="quikrete-1101" label="Yields" />
        </li>
      </ol>

      <h2 id="add-up-the-whole-fence-before-rounding">Add up the whole fence before rounding</h2>
      <p>
        Rounding up hole by hole buys more than you need. Work out the total first, add your margin, then round once.
        For {EXAMPLE_POSTS} posts like the one above:
      </p>
      <ul>
        <li>
          {EXAMPLE_POSTS} × {formatNumber(ex.concrete)} = <strong>{formatNumber(total)} cu ft</strong>
        </li>
        <li>
          Plus {DEFAULT_WASTE_PERCENT}% for holes that end up wider than planned = {formatNumber(totalWithExtra)} cu ft
        </li>
        <li>
          = <strong>{total80} bags of 80 lb mix</strong>, or {total60} bags of 60 lb mix
        </li>
      </ul>
      <p>
        That&apos;s {EXAMPLE_POSTS * perHole80 - total80} bags fewer than rounding each hole up to {perHole80} bags.
      </p>

      <h2 id="concrete-per-fence-post-quick-table-for-a-4x4">Concrete per fence post: quick table for a 4×4</h2>
      <p>Volume per hole, with the post subtracted, before any extra.</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Hole diameter</th>
              {DEPTHS.map((d) => (
                <th key={d} scope="col">
                  {d} ft deep
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DIAMETERS.map((dia) => (
              <tr key={dia}>
                <td>{dia} in</td>
                {DEPTHS.map((d) => {
                  const v = postHole(dia, d, POST_ACTUAL_IN["4x4"]).concrete;
                  return (
                    <td key={d}>
                      {formatNumber(v)} cu ft
                      <span className="block text-xs text-stone-500">
                        {formatNumber(v / bag("80lb").yieldCuFt, 1)} × 80 lb bags
                      </span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="how-deep-and-how-wide-should-the-hole-be">How deep and how wide should the hole be?</h2>
      <p>
        That isn&apos;t something a volume calculation can answer. Depth usually depends on the post height, your soil,
        the local frost depth and any building-code or manufacturer requirements, so check those before you dig. Once
        you know the hole size, the math above tells you how much concrete to buy.
      </p>
      <p>
        If you put gravel in the bottom of each hole for drainage, measure the depth from the top of the gravel, since
        that part won&apos;t be filled with concrete.
      </p>

      <h2 id="using-the-calculator-for-post-holes">Using the calculator for post holes</h2>
      <p>
        The <Link href="/calculators/concrete-column">column and Sonotube calculator</Link> handles round holes: enter the
        hole diameter, the depth and the number of posts. It doesn&apos;t subtract the post, so its answer will be slightly
        higher than the figures here, which you can treat as part of your margin. Fast-setting post mixes can have
        different yields from standard mix, so check the bag before you convert to bag counts.
      </p>
      <p>
        Pouring piers in cardboard tube forms instead? See{" "}
        <Link href="/blog/how-many-bags-of-concrete-for-a-sonotube">how many bags of concrete a Sonotube takes</Link>.
      </p>
    </>
  );
}
