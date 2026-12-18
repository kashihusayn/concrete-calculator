import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { ShapeDiagram } from "@/components/calculator/ShapeDiagram";
import { PROJECT_ILLUSTRATIONS } from "@/components/illustrations/scenes";

/** Grid of links to the dedicated project calculators. */
export function CalculatorCards({ exclude, slugs }: { exclude?: string; slugs?: string[] }) {
  const items = PROJECTS.filter((p) => p.slug !== exclude && (!slugs || slugs.includes(p.slug)));
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => {
        const Art = PROJECT_ILLUSTRATIONS[p.slug];
        return (
        <li key={p.slug}>
          <Link
            href={`/calculators/${p.slug}`}
            className="card card-hover group flex h-full flex-col gap-3 overflow-hidden p-5"
          >
            <span className="-mx-5 -mt-5 mb-1 block border-b border-line bg-cream px-6 pt-3">
              {Art ? <Art className="h-36 w-full object-contain" /> : <ShapeDiagram shape={p.shape} unitSystem="us" compact />}
            </span>
            <span className="flex items-center justify-between gap-2 text-lg font-bold text-ink">
              {p.h1}
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </span>
            <span className="text-sm leading-relaxed text-muted">{p.lead}</span>
          </Link>
        </li>
        );
      })}
    </ul>
  );
}
