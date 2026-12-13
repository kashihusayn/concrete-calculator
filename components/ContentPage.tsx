import type { Crumb } from "@/lib/seo";
import type { TocItem } from "@/types/content";
import { Byline } from "./Byline";
import { PageHeader } from "./PageHeader";
import { TocLayout } from "./TocLayout";

/** Layout for text pages: header with breadcrumbs, optional author byline, then a readable article column. */
export function ContentPage({
  title,
  lead,
  crumbs,
  meta,
  eyebrow,
  illustration,
  byline = false,
  toc,
  children,
}: {
  title: string;
  lead?: string;
  crumbs: Crumb[];
  meta?: React.ReactNode;
  eyebrow?: string;
  /** Decorative illustration shown beside the title on wide screens. */
  illustration?: React.ReactNode;
  /** Show the author byline under the title (editorial content, not legal pages). */
  byline?: boolean;
  /**
   * Table of contents. By default it is built from the page's H2 headings when there are
   * at least three. Pass a list to set it explicitly, or false to turn it off.
   */
  toc?: TocItem[] | false;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader
        title={title}
        lead={lead}
        crumbs={crumbs}
        eyebrow={eyebrow}
        illustration={illustration}
        meta={byline ? <Byline /> : meta}
      />
      <TocLayout toc={toc}>{children}</TocLayout>
    </>
  );
}
