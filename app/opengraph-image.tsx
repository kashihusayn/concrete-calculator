import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const alt = `${siteConfig.name} — cubic yards and bag counts for slabs, footings, columns, walls and steps`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image, generated at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fafaf9",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, borderRadius: 14, background: "#1c1917", display: "flex" }} />
          <div style={{ fontSize: 36, fontWeight: 600, color: "#1c1917" }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 68, fontWeight: 700, color: "#1c1917", lineHeight: 1.1 }}>
            How much concrete do you need?
          </div>
          <div style={{ fontSize: 34, color: "#57534e" }}>
            Cubic yards, cubic meters and bag counts for slabs, footings, columns, walls and steps.
          </div>
        </div>
        <div style={{ height: 10, width: 180, background: "#b45309", borderRadius: 5 }} />
      </div>
    ),
    size,
  );
}
