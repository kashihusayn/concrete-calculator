import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { formatMoney, formatNumber } from "@/lib/format";
import { SHAPES } from "@/lib/shapes";
import type { CalculationResult } from "@/types/concrete";

const n2 = (v: number) => formatNumber(v, 2);

export function ResultPanel({ result, currentSlug }: { result: CalculationResult; currentSlug?: string }) {
  const def = SHAPES[result.shape];
  const isUs = result.unitSystem === "us";
  const hasExtra = result.wastePercent > 0;
  const hasBagCost = result.bags.some((b) => b.cost !== undefined);
  const extraLabel = hasExtra ? `including ${formatNumber(result.wastePercent, 2)}% extra` : "no extra added";

  return (
    <div className="grid gap-6">
      {/* Headline figure */}
      <div className="relative overflow-hidden rounded-2xl bg-navy p-5 text-white sm:p-6">
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
        <p className="text-sm text-slate-300">Concrete needed ({extraLabel})</p>
        <p className="mt-1 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
          {isUs ? `${n2(result.totalCuYd)} cu yd` : `${n2(result.totalCuM)} m³`}
        </p>
        <p className="mt-1 text-sm text-slate-300 tabular-nums">
          {isUs
            ? `${n2(result.totalCuFt)} cu ft • ${n2(result.totalCuM)} m³`
            : `${n2(result.totalCuYd)} cu yd • ${n2(result.totalCuFt)} cu ft`}
        </p>
        {result.readyMixCost !== undefined && (
          <p className="mt-3 border-t border-white/15 pt-3 text-sm">
            Estimated ready-mix material cost:{" "}
            <strong className="text-base">{formatMoney(result.readyMixCost, result.unitSystem)}</strong>
            <span className="block text-xs text-slate-400">
              Your price × {isUs ? `${n2(result.totalCuYd)} cu yd` : `${n2(result.totalCuM)} m³`}. Excludes delivery,
              fees and tax.
            </span>
          </p>
        )}
      </div>

      {/* Volume table */}
      <div>
        <h3 className="text-sm font-bold text-ink">Volume</h3>
        <div className="mt-2 overflow-x-auto rounded-xl border border-line bg-white px-3">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Concrete volume before and after extra material</caption>
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-2 pr-3 font-medium">Unit</th>
                <th scope="col" className="py-2 pr-3 font-medium">Before extra</th>
                <th scope="col" className="py-2 font-medium">{hasExtra ? `With ${formatNumber(result.wastePercent, 2)}% extra` : "Total"}</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              <tr className="border-b border-line">
                <th scope="row" className="py-2 pr-3 font-medium">Cubic yards</th>
                <td className="py-2 pr-3">{n2(result.baseCuYd)}</td>
                <td className="py-2 font-semibold">{n2(result.totalCuYd)}</td>
              </tr>
              <tr className="border-b border-line">
                <th scope="row" className="py-2 pr-3 font-medium">Cubic feet</th>
                <td className="py-2 pr-3">{n2(result.baseCuFt)}</td>
                <td className="py-2 font-semibold">{n2(result.totalCuFt)}</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 pr-3 font-medium">Cubic meters</th>
                <td className="py-2 pr-3">{formatNumber(result.baseCuM, 3)}</td>
                <td className="py-2 font-semibold">{formatNumber(result.totalCuM, 3)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Bags table */}
      <div>
        <h3 className="text-sm font-bold text-ink">Premix bags (rounded up)</h3>
        <div className="mt-2 overflow-x-auto rounded-xl border border-line bg-white px-3">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Number of premix concrete bags needed by bag size</caption>
            <thead>
              <tr className="border-b border-line text-muted">
                <th scope="col" className="py-2 pr-3 font-medium">Bag</th>
                <th scope="col" className="py-2 pr-3 font-medium">Approx. yield</th>
                <th scope="col" className="py-2 pr-3 font-medium">Bags</th>
                {hasExtra && <th scope="col" className="py-2 pr-3 font-medium">No extra</th>}
                {hasBagCost && <th scope="col" className="py-2 font-medium">Cost</th>}
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {result.bags.map(({ bag, bags, bagsBeforeWaste, cost }) => (
                <tr key={bag.id} className="border-b border-line last:border-0">
                  <th scope="row" className="py-2 pr-3 font-medium">
                    {bag.label}
                    {bag.note && <span className="block text-xs font-normal text-muted">{bag.note}</span>}
                  </th>
                  <td className="py-2 pr-3 text-muted">{bag.publishedYield}</td>
                  <td className="py-2 pr-3 font-semibold">{bags.toLocaleString("en-US")}</td>
                  {hasExtra && <td className="py-2 pr-3 text-muted">{bagsBeforeWaste.toLocaleString("en-US")}</td>}
                  {hasBagCost && (
                    <td className="py-2">{cost !== undefined ? formatMoney(cost, result.unitSystem) : "—"}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted">
          Yields are from manufacturer data sheets (
          <Link href="/methodology#bag-yields" className="underline underline-offset-2">
            sources
          </Link>
          ) and vary by brand and product. Check the yield printed on the bag you buy.
        </p>
      </div>

      {/* Working */}
      <details className="rounded-2xl border border-line bg-white p-4">
        <summary className="cursor-pointer text-sm font-semibold text-ink">How this was calculated</summary>
        <p className="mt-3 text-sm text-muted">
          Formula: <span className="formula">{def.formula}</span>
        </p>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 font-mono text-[0.8rem] leading-relaxed text-muted">
          {result.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-muted">
          Conversion factors: 1 ft = 12 in; 1 in = 2.54 cm (exact); 1 cu yd = 27 cu ft; 1 m³ ≈ 35.3147 cu ft.
        </p>
      </details>

      {def.pageSlug && def.pageSlug !== currentSlug && (
        <Link
          href={`/calculators/${def.pageSlug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong hover:text-accent"
        >
          Measuring tips and worked examples for {def.pluralName}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
