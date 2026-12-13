import { Fragment, isValidElement, type ReactElement, type ReactNode } from "react";

/** SVG attributes React writes in camelCase that must stay camelCase in markup. */
const KEEP_CAMEL = new Set([
  "viewBox",
  "preserveAspectRatio",
  "gradientUnits",
  "gradientTransform",
  "patternUnits",
  "patternContentUnits",
  "patternTransform",
  "markerWidth",
  "markerHeight",
  "markerUnits",
  "refX",
  "refY",
  "textLength",
  "lengthAdjust",
  "stdDeviation",
  "clipPathUnits",
  "pathLength",
  "spreadMethod",
  "startOffset",
]);

const escapeText = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

function attrName(name: string): string {
  if (name === "className") return "class";
  if (KEEP_CAMEL.has(name) || name.startsWith("aria-") || name.startsWith("data-")) return name;
  if (name === "xlinkHref") return "xlink:href";
  return name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}

/**
 * Serializes a tree of SVG elements and plain function components (no hooks,
 * no context) to markup, matching react-dom/server's output for that subset.
 * Used to publish the site's illustrations as static .svg files.
 */
export function svgMarkup(node: ReactNode): string {
  if (node === null || node === undefined || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return escapeText(String(node));
  if (Array.isArray(node)) {
    // React separates adjacent text nodes with a comment; the illustrations never have any.
    return node.map(svgMarkup).join("");
  }
  if (!isValidElement(node)) throw new Error("Unsupported node in illustration");
  const el = node as ReactElement<Record<string, unknown> & { children?: ReactNode }>;
  if (el.type === Fragment) return svgMarkup(el.props.children);
  if (typeof el.type === "function") {
    return svgMarkup((el.type as (p: unknown) => ReactNode)(el.props));
  }
  if (typeof el.type !== "string") throw new Error("Unsupported element type in illustration");
  let attrs = "";
  for (const [key, value] of Object.entries(el.props)) {
    if (key === "children" || value === undefined || value === null) continue;
    if (value === false && !key.startsWith("aria-")) continue;
    if (typeof value === "function" || typeof value === "object") throw new Error(`Unsupported prop ${key}`);
    attrs += ` ${attrName(key)}="${escapeText(String(value))}"`;
  }
  return `<${el.type}${attrs}>${svgMarkup(el.props.children)}</${el.type}>`;
}
