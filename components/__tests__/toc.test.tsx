import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { slugify, withHeadingIds } from "@/lib/toc";

describe("automatic table of contents", () => {
  it("slugifies headings", () => {
    expect(slugify("Who's behind this?")).toBe("whos-behind-this");
    expect(slugify("Bags for a 10 × 10 slab")).toBe("bags-for-a-10-x-10-slab");
  });

  it("adds ids to H2s, keeps existing ids, looks inside fragments and skips non-text headings", () => {
    const { children, toc } = withHeadingIds(
      <>
        <h2>First part</h2>
        <p>Text</p>
        <h2 id="custom">Second part</h2>
        <>
          <h2>First part</h2>
        </>
        <h2>
          <span>Not plain text</span>
        </h2>
      </>,
    );
    expect(toc).toEqual([
      { id: "first-part", label: "First part" },
      { id: "custom", label: "Second part" },
      { id: "first-part-2", label: "First part" },
    ]);
    const html = renderToStaticMarkup(<>{children}</>);
    expect(html).toContain('<h2 id="first-part">');
    expect(html).toContain('<h2 id="custom">');
    expect(html).toContain('<h2 id="first-part-2">');
  });
});
