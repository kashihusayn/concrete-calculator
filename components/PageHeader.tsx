import type { Crumb } from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";

/**
 * Standard header for inner pages: breadcrumbs, H1, optional lead and meta line,
 * and an optional decorative illustration shown beside the text on wide screens.
 */
export function PageHeader({
  title,
  lead,
  crumbs,
  meta,
  eyebrow,
  illustration,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  meta?: React.ReactNode;
  eyebrow?: string;
  illustration?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-line bg-paper">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
      <div
        className={`container-page relative py-8 sm:py-12 ${
          illustration ? "grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]" : ""
        }`}
      >
        <div>
          <Breadcrumbs items={crumbs} />
          {eyebrow && <p className="eyebrow mt-5">{eyebrow}</p>}
          <h1
            className={`${eyebrow ? "mt-2" : "mt-4"} max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl lg:text-[2.6rem] lg:leading-tight`}
          >
            {title}
          </h1>
          {lead && <p className="mt-4 max-w-2xl text-lg text-stone-600">{lead}</p>}
          {meta && <div className="mt-4 text-sm text-stone-500">{meta}</div>}
        </div>
        {illustration && <div className="hidden max-w-md justify-self-end lg:block lg:w-full">{illustration}</div>}
      </div>
    </div>
  );
}
