import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} — cubic yards and bag counts for slabs, footings, columns, walls and steps`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image, generated at build time: the navy artwork with the title written on the left. */
export default async function OpengraphImage() {
  const [art, mark] = await Promise.all([
    readFile(join(process.cwd(), "public/images/og-base.jpg")),
    readFile(join(process.cwd(), "public/images/logo-mark.png")),
  ]);
  const artSrc = `data:image/jpeg;base64,${art.toString("base64")}`;
  const markSrc = `data:image/png;base64,${mark.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
        <img src={artSrc} width={1200} height={630} alt="" style={{ position: "absolute", inset: 0 }} />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 540,
            height: "100%",
            padding: "64px 0 64px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
            <img src={markSrc} width={64} height={64} alt="" />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 34, fontWeight: 800, color: "#ff8a3d", letterSpacing: -0.5 }}>CONCRETE</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#cbd5e1", letterSpacing: 6 }}>CALCULATOR</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 62, fontWeight: 800, color: "#ffffff", lineHeight: 1.08 }}>
              How much concrete do you need?
            </div>
            <div style={{ fontSize: 26, color: "#cbd5e1", lineHeight: 1.35, maxWidth: 420 }}>
              Cubic yards, cubic meters and bag counts for slabs, footings, columns, walls and steps.
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 700, color: "#ff8a3d" }}>{new URL(siteConfig.url).host}</div>
        </div>
      </div>
    ),
    size,
  );
}
