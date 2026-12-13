import { createElement } from "react";
import { SCENES, type SceneName } from "@/components/illustrations/registry";
import { svgMarkup } from "@/lib/svg-markup";

/** Each illustration is published once, at build time, as a static .svg file. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(SCENES).map((name) => ({ file: `${name}.svg` }));
}

/** Inside an <img> the page's fonts are not available, so labels use the system UI font. */
const SYSTEM_FONT = "system-ui, -apple-system, &quot;Segoe UI&quot;, Roboto, sans-serif";

export async function GET(_request: Request, { params }: RouteContext<"/illustrations/[file]">) {
  const { file } = await params;
  const name = file.replace(/\.svg$/, "") as SceneName;
  const scene = SCENES[name];
  if (!scene || !file.endsWith(".svg")) return new Response("Not found", { status: 404 });
  const markup = svgMarkup(createElement(scene.Drawing)).replace('font-family="inherit"', `font-family="${SYSTEM_FONT}"`);
  return new Response(markup, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
