import type { TocItem } from "@/types/content";
import Link from "next/link";
import { SourceLink } from "@/components/SourceLink";
import { BAG_SIZES } from "@/lib/concrete-constants";
import { bag, bagsPerCubicMeter, bagsPerCubicYard } from "./math";

/** Table of contents: ids match the H2s below. */
export const toc: TocItem[] = [
  { id: "the-short-answer", label: "The short answer" },
  { id: "cubic-feet-in-every-common-bag-size", label: "Cubic feet in every common bag size" },
  { id: "why-weight-doesnt-tell-you-volume", label: "Why weight doesn't tell you volume" },
  { id: "how-to-use-these-numbers", label: "How to use these numbers" },
];

export default function Body() {
  const b80 = bag("80lb");
  const b60 = bag("60lb");
  const b40 = bag("40lb");
  return (
    <>
      <p>
        Bags of concrete mix are sold by weight, but you pour them by volume. To turn &quot;how much concrete do I
        need&quot; into a number of bags, you need each bag&apos;s <strong>yield</strong>: the volume of concrete it makes
        once mixed with water.
      </p>

      <h2 id="the-short-answer">The short answer</h2>
      <ul>
        <li>
          An <strong>80 lb bag</strong> makes about <strong>{b80.yieldCuFt} cubic feet</strong>, so it takes{" "}
          {bagsPerCubicYard(b80)} bags to make a cubic yard.
        </li>
        <li>
          A <strong>60 lb bag</strong> makes about <strong>{b60.yieldCuFt} cubic feet</strong> ({bagsPerCubicYard(b60)}{" "}
          bags per yard).
        </li>
        <li>
          A <strong>40 lb bag</strong> makes about <strong>{b40.yieldCuFt} cubic feet</strong> ({bagsPerCubicYard(b40)}{" "}
          bags per yard).
        </li>
      </ul>
      <p>
        These are the yields printed on the manufacturer&apos;s data sheet for standard concrete mix.{" "}
        <SourceLink id="quikrete-1101" label="Data sheet" />
      </p>

      <h2 id="cubic-feet-in-every-common-bag-size">Cubic feet in every common bag size</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Bag size</th>
              <th scope="col">Approx. yield</th>
              <th scope="col">Bags per cubic yard</th>
              <th scope="col">Bags per cubic meter</th>
            </tr>
          </thead>
          <tbody>
            {BAG_SIZES.map((b) => (
              <tr key={b.id}>
                <td>
                  {b.label}
                  {b.note && <span className="block text-xs text-stone-500">{b.note}</span>}
                </td>
                <td>{b.publishedYield}</td>
                <td>{bagsPerCubicYard(b)}</td>
                <td>{bagsPerCubicMeter(b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Bag counts are rounded up to whole bags. Yields for the 25 kg and 30 kg fast-setting bags come from a separate
        data sheet. <SourceLink id="quikrete-1004" label="Data sheet" />
      </p>

      <h2 id="why-weight-doesnt-tell-you-volume">Why weight doesn&apos;t tell you volume</h2>
      <p>
        Two bags that weigh the same can yield different volumes, because yield depends on the mix: the proportions of
        cement, sand and stone, and how much water it takes. Fast-setting, high-strength and specialty mixes often
        differ from standard mix. The table above is a good planning figure, but the yield printed on the bag you buy is
        the one to trust.
      </p>

      <h2 id="how-to-use-these-numbers">How to use these numbers</h2>
      <ol>
        <li>
          Work out the volume of your pour in cubic feet. A cubic yard is 27 cubic feet; see{" "}
          <Link href="/guides/cubic-yards-explained">cubic yards explained</Link> if you need to convert.
        </li>
        <li>Add a margin for waste and uneven ground. 5–10% is common practice.</li>
        <li>Divide by the bag&apos;s yield and round up to a whole bag.</li>
      </ol>
      <p>
        For example, 10 cu ft of concrete in 80 lb bags is 10 ÷ {b80.yieldCuFt} = 16.7, so you&apos;d buy 17 bags before
        adding any margin. The <Link href="/">concrete calculator</Link> does all three steps for slabs, footings,
        columns, walls and steps, and shows the bag count for every size at once.
      </p>
    </>
  );
}
