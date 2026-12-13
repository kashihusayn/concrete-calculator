import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SCENES } from "@/components/illustrations/registry";
import { svgMarkup } from "@/lib/svg-markup";

describe("static illustration files", () => {
  it.each(Object.keys(SCENES))("%s serializes exactly like React renders it", (name) => {
    const el = createElement(SCENES[name as keyof typeof SCENES].Drawing);
    expect(svgMarkup(el)).toBe(renderToStaticMarkup(el));
  });

  it.each(Object.entries(SCENES))("%s declares the size of its viewBox", (_name, scene) => {
    const markup = svgMarkup(createElement(scene.Drawing));
    expect(markup).toContain(`viewBox="0 0 ${scene.width} ${scene.height}"`);
    expect(markup.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
  });
});
