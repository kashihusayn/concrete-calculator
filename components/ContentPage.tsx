import type { Crumb } from "@/lib/seo";
import type { TocItem } from "@/types/content";
import { Byline } from "./Byline";
import { PageHeader } from "./PageHeader";
import { TableOfContents } from "./TableOfContents";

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
  /** Optional table of contents: a sticky sidebar on wide screens, a collapsible box above the text on small ones. */
  toc?: TocItem[];
  children: React.ReactNode;
}) {
  const header = (
    <PageHeader
      title={title}
      lead={lead}
      crumbs={crumbs}
      eyebrow={eyebrow}
      illustration={illustration}
      meta={byline ? <Byline /> : meta}
    />
  );

  if (!toc?.length) {
    return (
      <>
        {header}
        <div className="container-page py-10 sm:py-14">
          <article className="prose-content min-w-0">{children}</article>
        </div>
      </>
    );
  }

  return (
    <>
      {header}
      <div className="container-page grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14">
        <div className="min-w-0">
          <div className="mb-8 lg:hidden">
            <TableOfContents items={toc} variant="inline" />
          </div>
          <article className="prose-content min-w-0">{children}</article>
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents items={toc} />
          </div>
        </aside>
      </div>
    </>
  );
}
