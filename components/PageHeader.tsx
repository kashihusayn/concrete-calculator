import type { Crumb } from "@/lib/seo";
import { Breadcrumbs } from "./Breadcrumbs";

/** Standard header for inner pages: breadcrumbs, H1 and an optional lead paragraph. */
export function PageHeader({
  title,
  lead,
  crumbs,
  meta,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  meta?: React.ReactNode;
}) {
  return (
    <div className="border-b border-line bg-paper">
      <div className="container-page py-8 sm:py-10">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{title}</h1>
        {lead && <p className="mt-3 max-w-2xl text-lg text-stone-600">{lead}</p>}
        {meta && <div className="mt-3 text-sm text-stone-500">{meta}</div>}
      </div>
    </div>
  );
}
