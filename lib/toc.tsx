import { Children, Fragment, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import type { TocItem } from "@/types/content";

/** URL-safe id from heading text: "Who's behind this?" -> "whos-behind-this". */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/×/g, "x")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function textOf(node: ReactNode): string | null {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) {
    const parts = node.map(textOf);
    return parts.every((p) => p !== null) ? parts.join("") : null;
  }
  return null;
}

/**
 * Finds the H2 headings among `children` (looking inside fragments), gives each
 * one an id if it has none, and returns the updated children plus a table of contents.
 * Headings whose content is not plain text are left out of the list.
 */
export function withHeadingIds(children: ReactNode): { children: ReactNode; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();

  const walk = (nodes: ReactNode): ReactNode =>
    Children.map(nodes, (child) => {
      if (!isValidElement(child)) return child;
      const el = child as ReactElement<{ id?: string; children?: ReactNode }>;
      if (el.type === Fragment) {
        return <Fragment key={el.key}>{walk(el.props.children)}</Fragment>;
      }
      if (el.type !== "h2") return child;
      const label = textOf(el.props.children);
      if (label === null) return child;
      let id = el.props.id ?? slugify(label);
      if (!el.props.id) {
        let n = 2;
        while (used.has(id)) id = `${slugify(label)}-${n++}`;
      }
      used.add(id);
      toc.push({ id, label: label.trim() });
      return el.props.id ? child : cloneElement(el, { id });
    });

  return { children: walk(children), toc };
}
