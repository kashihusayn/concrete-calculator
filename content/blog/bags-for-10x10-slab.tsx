import type { TocItem } from "@/types/content";
import Link from "next/link";
import { SourceLink } from "@/components/SourceLink";
import { formatNumber } from "@/lib/format";
import { DEFAULT_WASTE_PERCENT, slab10x10 } from "./math";

const THICKNESSES = [4, 5, 6];

/** Table of contents: ids match the H2s below. */
export const toc: TocItem[] = [
  { id: "the-short-answer", label: "The short answer" },
  { id: "the-math-step-by-step", label: "The math, step by step" },
  { id: "bags-for-a-10-x-10-slab-at-4-5-and-6-inches", label: "Bags for a 10 × 10 slab at 4, 5 and 6 inches" },
  { id: "is-that-too-many-bags-to-mix-by-hand", label: "Is that too many bags to mix by hand?" },
  { id: "before-you-buy", label: "Before you buy" },
];

export default function Body() {
  const four = slab10x10(4);
  const tons80 = (four.bags["80lb"] * 80) / 2000;
  return (
    <>
      <p>
        A 10x10 slab (10 × 10 ft) is one of the most common DIY pours: a shed base, a small patio, a hot-tub pad. Here is exactly
        how much concrete it takes, and how many premix bags that works out to.
      </p>

      <h2 id="the-short-answer">The short answer</h2>
      <p>
        At <strong>4 inches thick</strong>, a 10 × 10 ft slab needs <strong>{formatNumber(four.cuFt)} cubic feet</strong>{" "}
        ({formatNumber(four.cuYd)} cubic yards) of concrete. With {DEFAULT_WASTE_PERCENT}% extra for uneven ground and
        spillage, that is <strong>{formatNumber(four.withExtra)} cu ft</strong>, or:
      </p>
      <ul>
        <li>
          <strong>{four.bags["80lb"]} bags</strong> of 80 lb concrete mix
        </li>
        <li>
          <strong>{four.bags["60lb"]} bags</strong> of 60 lb mix
        </li>
        <li>
          <strong>{four.bags["40lb"]} bags</strong> of 40 lb mix
        </li>
      </ul>
      <p>
        Without any extra, the counts are {four.bagsNoExtra["80lb"]}, {four.bagsNoExtra["60lb"]} and{" "}
        {four.bagsNoExtra["40lb"]} bags. Most people are better off with the margin: running out halfway through a pour
        is a bigger problem than a few spare bags.
      </p>

      <h2 id="the-math-step-by-step">The math, step by step</h2>
      <ol>
        <li>
          Convert the thickness to feet: 4 in ÷ 12 = <code>0.333 ft</code>.
        </li>
        <li>
          Multiply length × width × thickness: 10 × 10 × 0.333 = <code>{formatNumber(four.cuFt)} cu ft</code>.
        </li>
        <li>
          Add {DEFAULT_WASTE_PERCENT}%: {formatNumber(four.cuFt)} × {formatNumber(1 + DEFAULT_WASTE_PERCENT / 100)} ={" "}
          <code>{formatNumber(four.withExtra)} cu ft</code>.
        </li>
        <li>
          Divide by the bag&apos;s yield and round up. An 80 lb bag yields about 0.6 cu ft, so{" "}
          {formatNumber(four.withExtra)} ÷ 0.6 = {formatNumber(four.withExtra / 0.6)} →{" "}
          <code>{four.bags["80lb"]} bags</code>. <SourceLink id="quikrete-1101" label="Yields" />
        </li>
      </ol>

      <h2 id="bags-for-a-10-x-10-slab-at-4-5-and-6-inches">Bags for a 10 × 10 slab at 4, 5 and 6 inches</h2>
      <p>All bag counts include {DEFAULT_WASTE_PERCENT}% extra and are rounded up to whole bags.</p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Thickness</th>
              <th scope="col">Volume</th>
              <th scope="col">80 lb bags</th>
              <th scope="col">60 lb bags</th>
              <th scope="col">40 lb bags</th>
            </tr>
          </thead>
          <tbody>
            {THICKNESSES.map((t) => {
              const r = slab10x10(t);
              return (
                <tr key={t}>
                  <td>{t} in</td>
                  <td>
                    {formatNumber(r.cuFt)} cu ft ({formatNumber(r.cuYd)} cu yd)
                  </td>
                  <td>{r.bags["80lb"]}</td>
                  <td>{r.bags["60lb"]}</td>
                  <td>{r.bags["40lb"]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p>
        This article doesn&apos;t tell you which thickness to pour. That depends on what the slab will carry, your soil
        and local rules, so check with your building department or a professional if you&apos;re unsure.
      </p>

      <h2 id="is-that-too-many-bags-to-mix-by-hand">Is that too many bags to mix by hand?</h2>
      <p>
        {four.bags["80lb"]} bags of 80 lb mix is about {formatNumber(tons80, 1)} tons of material to lift, mix and place,
        ideally in one continuous session so the slab doesn&apos;t end up with cold joints. Plenty of people do it with a
        rented mixer and a helper or two. If that sounds like too much, ask a local ready-mix supplier whether they
        deliver an order of about {formatNumber(four.withExtraCuYd)} cubic yards. Many have minimum orders or small-load
        fees, so get a quote first. Our <Link href="/guides/concrete-bags-vs-ready-mix">bags vs. ready-mix guide</Link>{" "}
        walks through the trade-offs.
      </p>

      <h2 id="before-you-buy">Before you buy</h2>
      <ul>
        <li>
          <strong>Measure the inside of your forms</strong>, not the plan. A 10 × 10 drawing often becomes 10 ft 2 in once
          the boards are set. See <Link href="/guides/how-to-measure-for-concrete">how to measure for concrete</Link>.
        </li>
        <li>
          <strong>Check the thickness in several places.</strong> A base that dips by half an inch in the middle adds
          concrete you won&apos;t see on paper.
        </li>
        <li>
          <strong>Read the yield on the bag you actually buy.</strong> The figures here come from one manufacturer&apos;s
          data sheet; other brands and specialty mixes can differ.
        </li>
      </ul>
      <p>
        If your slab isn&apos;t exactly 10 × 10, the <Link href="/calculators/concrete-slab">concrete slab calculator</Link>{" "}
        does this same math for any size, in US or metric units.
      </p>
    </>
  );
}
