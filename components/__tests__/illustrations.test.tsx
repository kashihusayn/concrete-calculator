import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SCENES, sceneSrc, type SceneName } from "@/components/illustrations/registry";

/** Reads width and height from a lossless or lossy WebP header. */
function webpSize(buf: Buffer): { width: number; height: number } {
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
  if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  const b = buf.readUInt32LE(21);
  return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
}

describe("illustration files", () => {
  it.each(Object.keys(SCENES) as SceneName[])("%s exists, matches its declared size and has alt text", (name) => {
    const file = join(process.cwd(), "public", sceneSrc(name));
    expect(existsSync(file)).toBe(true);
    expect(webpSize(readFileSync(file))).toEqual({ width: SCENES[name].width, height: SCENES[name].height });
    expect(SCENES[name].alt.length).toBeGreaterThan(15);
  });
});
