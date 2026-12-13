import { withHeadingIds } from "@/lib/toc";
import type { TocItem } from "@/types/content";
import { TableOfContents } from "./TableOfContents";

/**
 * Article column with a table of contents: a sticky sidebar on wide screens and
 * a collapsible box above the text on small ones. The list is built from the
 * article's H2 headings (at least three) unless `toc` is given; `toc={false}` turns it off.
 * `aside` adds extra sidebar content under the list.
 */
export function TocLayout({
  toc,
  aside,
  className = "container-page py-10 sm:py-14",
  children,
}: {
  toc?: TocItem[] | false;
  aside?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  let body = children;
  let items: TocItem[] = [];
  if (Array.isArray(toc)) items = toc;
  else if (toc !== false) {
    const auto = withHeadingIds(children);
    body = auto.children;
    if (auto.toc.length >= 3) items = auto.toc;
  }

  if (!items.length && !aside) {
    return (
      <div className={className}>
        <article className="prose-content min-w-0">{body}</article>
      </div>
    );
  }

  return (
    <div className={`${className} grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14`}>
      <div className="min-w-0">
        {items.length > 0 && (
          <div className="mb-8 lg:hidden">
            <TableOfContents items={items} variant="inline" />
          </div>
        )}
        <article className="prose-content min-w-0">{body}</article>
      </div>
      <aside className={aside ? "" : "hidden lg:block"}>
        <div className="sticky top-24 grid gap-6">
          {items.length > 0 && (
            <div className="hidden lg:block">
              <TableOfContents items={items} />
            </div>
          )}
          {aside}
        </div>
      </aside>
    </div>
  );
}
