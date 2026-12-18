import Link from "next/link";
import { BagsIllustration } from "@/components/illustrations/scenes";
import { SourceLink } from "@/components/SourceLink";
import { bagsNeeded } from "@/lib/bags";
import { BAG_SIZES, CUBIC_FEET_PER_CUBIC_YARD } from "@/lib/concrete-constants";

/** Bag sizes shown. Yields come from BAG_SIZES (sourced from manufacturer data sheets). */
const COMMON_BAGS = BAG_SIZES.filter((b) => ["80lb", "60lb", "40lb"].includes(b.id));

/** Bags-per-cubic-yard cards with their source. Content only; the caller supplies the section and heading. */
export function MaterialEstimates() {
  return (
    <>
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <ul className="grid gap-4 sm:grid-cols-3">
          {COMMON_BAGS.map((bag) => (
            <li key={bag.id} className="card relative overflow-hidden p-6">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
              <p className="text-sm font-semibold text-muted">{bag.label} bags</p>
              <p className="mt-2 text-4xl font-extrabold tracking-tight text-ink">
                {bagsNeeded(CUBIC_FEET_PER_CUBIC_YARD, bag)}
              </p>
              <p className="text-sm text-muted">per cubic yard (27 cu ft)</p>
              <p className="mt-4 border-t border-line pt-3 text-sm text-ink">
                Yield: <strong>{bag.publishedYield}</strong> per bag
              </p>
            </li>
          ))}
        </ul>
        <div className="hidden lg:block">
          <BagsIllustration href="/blog/how-many-cubic-feet-in-a-bag-of-concrete" className="mx-auto h-auto w-full max-w-xs" />
        </div>
      </div>
      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
        Yields from the <SourceLink id="quikrete-1101" label="manufacturer data sheet" />. Other brands can differ, so
        check your bag. This calculator estimates concrete volume and premix bags; it does not split a mix into cement,
        sand and aggregate. See{" "}
        <Link href="/methodology#bag-yields" className="font-semibold text-accent hover:text-accent-strong">
          all bag sizes and sources
        </Link>
        .
      </p>
    </>
  );
}
