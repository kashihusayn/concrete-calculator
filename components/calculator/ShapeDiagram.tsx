import { useId } from "react";
import { SHAPES } from "@/lib/shapes";
import { unitFor } from "@/lib/units";
import type { Shape, UnitSystem } from "@/types/concrete";

type Pt = [number, number];
const COS = 0.866;

const FACE_TOP = "#f4f3f1";
const FACE_SIDE = "#dcdad6";
const FACE_DARK = "#c4c2bd";
const STROKE = "#0f1c3a";
const LABEL = "#a63d00";

const pts = (list: Pt[]) => list.map((p) => p.join(",")).join(" ");
const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];

/** Isometric box: f is the front-top corner; length runs right-up, width left-up, height down. */
function IsoBox({ f, l, w, h }: { f: Pt; l: number; w: number; h: number }) {
  const L: Pt = [COS * l, -0.5 * l];
  const W: Pt = [-COS * w, -0.5 * w];
  const H: Pt = [0, h];
  const fl = add(f, L);
  const fw = add(f, W);
  return (
    <g stroke={STROKE} strokeWidth="1.25" strokeLinejoin="round">
      <polygon points={pts([f, fl, add(fl, W), fw])} fill={FACE_TOP} />
      <polygon points={pts([f, fl, add(fl, H), add(f, H)])} fill={FACE_SIDE} />
      <polygon points={pts([f, fw, add(fw, H), add(f, H)])} fill={FACE_DARK} />
    </g>
  );
}

/** Text label; each entry in `lines` is drawn on its own line. */
function Label({
  x,
  y,
  lines,
  anchor = "middle",
}: {
  x: number;
  y: number;
  lines: string[];
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} fill={LABEL} fontSize="11" fontWeight="600" textAnchor={anchor}>
      {lines.map((line, i) => (
        <tspan key={line} x={x} dy={i === 0 ? 0 : 13}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

function Arrow({ m, x1, y1, x2, y2 }: { m: string; x1: number; y1: number; x2: number; y2: number }) {
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={LABEL}
      strokeWidth="1"
      markerStart={`url(#${m})`}
      markerEnd={`url(#${m})`}
    />
  );
}

interface ShapeDiagramProps {
  shape: Shape;
  unitSystem: UnitSystem;
  /** Small, unlabeled, decorative version for link cards. */
  compact?: boolean;
}

/** Simple line drawing showing where each dimension is measured. */
export function ShapeDiagram({ shape, unitSystem, compact = false }: ShapeDiagramProps) {
  // Unique per instance: the diagram can appear twice on a page (mobile and desktop slots).
  const markerId = `dim-arrow-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const def = SHAPES[shape];

  /** [name, "(unit)"] for a field, e.g. ["Thickness", "(in)"]. */
  const lbl = (key: string): string[] => {
    const field = def.fields.find((f) => f.key === key);
    if (!field) return [key];
    const unit = unitFor(field.kind, unitSystem);
    return unit ? [field.label, `(${unit})`] : [field.label];
  };
  const one = (key: string) => [lbl(key).join(" ")];
  const show = !compact;

  let content: React.ReactNode;
  switch (shape) {
    case "slab":
      content = (
        <>
          <IsoBox f={[95, 112]} l={120} w={70} h={14} />
          {show && (
            <>
              <Label x={165} y={146} lines={one("length")} />
              <Label x={42} y={136} lines={one("width")} />
              <Label x={234} y={94} lines={lbl("thickness")} anchor="end" />
            </>
          )}
        </>
      );
      break;
    case "footing":
      content = (
        <>
          <IsoBox f={[60, 104]} l={150} w={30} h={22} />
          {show && (
            <>
              <Label x={140} y={130} lines={one("length")} />
              <Label x={30} y={142} lines={one("width")} />
              <Label x={234} y={70} lines={lbl("depth")} anchor="end" />
            </>
          )}
        </>
      );
      break;
    case "wall":
      content = (
        <>
          <IsoBox f={[80, 80]} l={110} w={16} h={64} />
          {show && (
            <>
              <Label x={140} y={146} lines={one("length")} />
              <Label x={184} y={66} lines={lbl("height")} anchor="start" />
              <Label x={60} y={14} lines={one("thickness")} />
            </>
          )}
        </>
      );
      break;
    case "column":
      content = (
        <>
          <g stroke={STROKE} strokeWidth="1.25">
            <path d="M86 34 V124 A34 10 0 0 0 154 124 V34" fill={FACE_SIDE} />
            <ellipse cx="120" cy="34" rx="34" ry="10" fill={FACE_TOP} />
          </g>
          {show && (
            <>
              <Arrow m={markerId} x1={86} y1={17} x2={154} y2={17} />
              <Label x={120} y={11} lines={one("diameter")} />
              <Arrow m={markerId} x1={166} y1={34} x2={166} y2={124} />
              <Label x={172} y={76} lines={lbl("height")} anchor="start" />
            </>
          )}
        </>
      );
      break;
    case "circularSlab":
      content = (
        <>
          <g stroke={STROKE} strokeWidth="1.25">
            <path d="M30 70 V86 A90 28 0 0 0 210 86 V70" fill={FACE_SIDE} />
            <ellipse cx="120" cy="70" rx="90" ry="28" fill={FACE_TOP} />
          </g>
          {show && (
            <>
              <Arrow m={markerId} x1={30} y1={70} x2={210} y2={70} />
              <Label x={120} y={63} lines={one("diameter")} />
              <Label x={120} y={135} lines={one("thickness")} />
            </>
          )}
        </>
      );
      break;
    case "steps":
      content = (
        <>
          <polygon
            points="54,128 54,104 90,104 90,80 126,80 126,56 200,56 200,128"
            fill={FACE_SIDE}
            stroke={STROKE}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <line x1="126" y1="56" x2="126" y2="128" stroke={STROKE} strokeWidth="0.75" strokeDasharray="3 3" />
          {show && (
            <>
              <Arrow m={markerId} x1={54} y1={96} x2={90} y2={96} />
              <Label x={72} y={90} lines={["Run"]} />
              <Arrow m={markerId} x1={46} y1={104} x2={46} y2={128} />
              <Label x={40} y={120} lines={["Rise"]} anchor="end" />
              <Label x={163} y={48} lines={["Platform (optional)"]} />
              <Label x={120} y={146} lines={[`Side view • width goes into the page (${unitSystem === "us" ? "ft" : "m"})`]} />
            </>
          )}
        </>
      );
      break;
  }

  if (compact) {
    return (
      <svg viewBox="0 0 240 155" className="h-20 w-auto self-start" aria-hidden="true" focusable="false">
        {content}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 155"
      className="h-auto w-full max-w-[300px]"
      role="img"
      aria-label={`Diagram of a ${def.name.toLowerCase()} showing where to measure the ${def.fields
        .map((f) => f.label.toLowerCase())
        .join(", ")}.`}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" fill={LABEL} />
        </marker>
      </defs>
      {content}
    </svg>
  );
}
