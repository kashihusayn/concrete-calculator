/**
 * Tiny isometric drawing kit for the site's original SVG illustrations.
 * World axes: x runs right-down, y runs left-down, z runs up.
 */

export type V3 = [number, number, number];
export type Projector = (v: V3) => [number, number];

const COS30 = 0.866;
const SIN30 = 0.5;

export function makeIso(ox: number, oy: number, scale = 1): Projector {
  return ([x, y, z]) => [ox + (x - y) * COS30 * scale, oy + (x + y) * SIN30 * scale - z * scale];
}

export const PALETTE = {
  ink: "#0f1c3a",
  concreteTop: "#e7e5e4",
  concreteLeft: "#c9c5c1",
  concreteRight: "#a8a29e",
  woodTop: "#e3b98a",
  woodLeft: "#c99665",
  woodRight: "#b07d4f",
  groundTop: "#f1efed",
  groundLeft: "#dedad6",
  groundRight: "#cfcac5",
  paperTop: "#f3e6cf",
  paperLeft: "#e2cfac",
  paperRight: "#cdb58b",
  accent: "#f05a00",
  accentLight: "#ff8a3d",
  accentSoft: "#fff0e5",
  white: "#ffffff",
} as const;

export interface FaceColors {
  top: string;
  left: string;
  right: string;
}

export const CONCRETE: FaceColors = { top: PALETTE.concreteTop, left: PALETTE.concreteLeft, right: PALETTE.concreteRight };
export const WOOD: FaceColors = { top: PALETTE.woodTop, left: PALETTE.woodLeft, right: PALETTE.woodRight };
export const GROUND: FaceColors = { top: PALETTE.groundTop, left: PALETTE.groundLeft, right: PALETTE.groundRight };
export const PAPER: FaceColors = { top: PALETTE.paperTop, left: PALETTE.paperLeft, right: PALETTE.paperRight };

const pts = (p: Projector, list: V3[]) => list.map((v) => p(v).map((n) => n.toFixed(1)).join(",")).join(" ");

interface BoxProps {
  p: Projector;
  at: V3;
  size: V3;
  colors: FaceColors;
  /** Which faces to draw (default all three visible faces). */
  faces?: ("top" | "left" | "right")[];
  stroke?: string;
  strokeWidth?: number;
}

/** Axis-aligned box. Draw boxes back-to-front (smaller x + y + z first). */
export function IsoBox({ p, at, size, colors, faces = ["top", "left", "right"], stroke = PALETTE.ink, strokeWidth = 1.2 }: BoxProps) {
  const [x, y, z] = at;
  const [w, d, h] = size;
  const top: V3[] = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]];
  const right: V3[] = [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]];
  const left: V3[] = [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]];
  return (
    <g stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round">
      {faces.includes("left") && <polygon points={pts(p, left)} fill={colors.left} />}
      {faces.includes("right") && <polygon points={pts(p, right)} fill={colors.right} />}
      {faces.includes("top") && <polygon points={pts(p, top)} fill={colors.top} />}
    </g>
  );
}

/** Vertical cylinder standing on (cx, cy, z). */
export function IsoCylinder({
  p,
  center,
  radius,
  height,
  side,
  top,
  scale = 1,
  stroke = PALETTE.ink,
}: {
  p: Projector;
  center: V3;
  radius: number;
  height: number;
  side: string;
  top: string;
  scale?: number;
  stroke?: string;
}) {
  const [cx, cy, cz] = center;
  const [bx, by] = p([cx, cy, cz]);
  const [tx, ty] = p([cx, cy, cz + height]);
  const rx = radius * 1.2247 * scale;
  const ry = radius * 0.7071 * scale;
  return (
    <g stroke={stroke} strokeWidth="1.2">
      <path
        d={`M${bx - rx} ${by} A${rx} ${ry} 0 0 0 ${bx + rx} ${by} L${tx + rx} ${ty} A${rx} ${ry} 0 0 1 ${tx - rx} ${ty} Z`}
        fill={side}
      />
      <ellipse cx={tx} cy={ty} rx={rx} ry={ry} fill={top} />
    </g>
  );
}

/** Wrapper that keeps every illustration decorative-by-default and responsive. */
export function Illustration({
  viewBox,
  label,
  className = "h-auto w-full",
  children,
}: {
  viewBox: string;
  /** Provide a label only when the image adds information beyond the surrounding text. */
  label?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      fontFamily="inherit"
    >
      {children}
    </svg>
  );
}
