import type { Crumb } from "@/lib/seo";
import { PageHeader } from "./PageHeader";

/** Layout for text pages: header with breadcrumbs, then a readable article column. */
export function ContentPage({
  title,
  lead,
  crumbs,
  meta,
  children,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  meta?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} lead={lead} crumbs={crumbs} meta={meta} />
      <div className="container-page py-10">
        <article className="prose-content">{children}</article>
      </div>
    </>
  );
}
