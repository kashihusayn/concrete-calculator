import { ListOrdered } from "lucide-react";
import type { TocItem } from "@/types/content";

/**
 * On-page table of contents. Plain anchor links, no client JavaScript.
 * `variant="inline"` is a collapsible box for small screens (native <details>);
 * `variant="sidebar"` is the always-open list for the sticky sidebar.
 */
export function TableOfContents({ items, variant = "sidebar" }: { items: TocItem[]; variant?: "sidebar" | "inline" }) {
  const list = (
    <ol className="grid gap-0.5 border-l border-line text-sm">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 leading-snug text-muted transition-colors hover:border-brand hover:text-ink"
          >
            {item.label}
          </a>
        </li>
      ))}
    </ol>
  );

  if (variant === "inline") {
    return (
      <details className="group rounded-2xl border border-line bg-cream/60 p-4">
        <summary className="flex min-h-8 cursor-pointer list-none items-center gap-2 text-sm font-bold text-ink [&::-webkit-details-marker]:hidden">
          <ListOrdered className="size-4 text-brand" aria-hidden="true" />
          On this page
          <span className="ml-auto text-xs font-semibold text-muted group-open:hidden">Show</span>
          <span className="ml-auto hidden text-xs font-semibold text-muted group-open:inline">Hide</span>
        </summary>
        <nav aria-label="On this page" className="mt-3">
          {list}
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="Table of contents">
      <p className="eyebrow">On this page</p>
      <div className="mt-4">{list}</div>
    </nav>
  );
}
