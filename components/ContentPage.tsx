import type { Crumb } from "@/lib/seo";
import { Byline } from "./Byline";
import { PageHeader } from "./PageHeader";

/** Layout for text pages: header with breadcrumbs, optional author byline, then a readable article column. */
export function ContentPage({
  title,
  lead,
  crumbs,
  meta,
  byline = false,
  children,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  meta?: React.ReactNode;
  /** Show the author byline under the title (editorial content, not legal pages). */
  byline?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} lead={lead} crumbs={crumbs} meta={byline ? <Byline /> : meta} />
      <div className="container-page py-10">
        <article className="prose-content">{children}</article>
      </div>
    </>
  );
}
