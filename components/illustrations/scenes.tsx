/**
 * Original SVG illustrations for Concrete Calculator. Pure server components,
 * no external assets. Colors come from PALETTE so they match the site theme.
 */
import {
  CONCRETE,
  GROUND,
  Illustration,
  IsoBox,
  IsoCylinder,
  PALETTE as C,
  PAPER,
  WOOD,
  makeIso,
  type FaceColors,
  type Projector,
  type V3,
} from "./iso";

const PLYWOOD: FaceColors = { top: "#f2dfbf", left: "#e6cc9f", right: "#d4b582" };
const CARDBOARD = "#d9b382";
const TAPE = "#f2c14e";
const LEAF = "#8fae8b";

const Blob = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => <circle cx={cx} cy={cy} r={r} fill={C.accentSoft} />;

/** A stack of premix bags with an accent band, in isometric view. */
function IsoBag({ p, at, size }: { p: Projector; at: V3; size: V3 }) {
  const [x, y, z] = at;
  const [w, d, h] = size;
  return (
    <>
      <IsoBox p={p} at={at} size={size} colors={PAPER} />
      <IsoBox
        p={p}
        at={[x, y, z + h * 0.38]}
        size={[w, d, h * 0.28]}
        colors={{ top: C.accent, left: C.accent, right: "#c24700" }}
        faces={["left", "right"]}
      />
    </>
  );
}

/** Rectangular formwork frame with concrete inside. Inner area is x0..x1, y0..y1. */
function FormedSlab({ p, x0, y0, x1, y1, thickness = 15, board = 8, boardH = 22 }: {
  p: Projector; x0: number; y0: number; x1: number; y1: number; thickness?: number; board?: number; boardH?: number;
}) {
  return (
    <>
      <IsoBox p={p} at={[x0 - board, y0 - board, 0]} size={[x1 - x0 + 2 * board, board, boardH]} colors={WOOD} />
      <IsoBox p={p} at={[x0 - board, y0, 0]} size={[board, y1 - y0, boardH]} colors={WOOD} />
      <IsoBox p={p} at={[x0, y0, 0]} size={[x1 - x0, y1 - y0, thickness]} colors={CONCRETE} />
      <IsoBox p={p} at={[x1, y0, 0]} size={[board, y1 - y0, boardH]} colors={WOOD} />
      <IsoBox p={p} at={[x0 - board, y1, 0]} size={[x1 - x0 + 2 * board, board, boardH]} colors={WOOD} />
    </>
  );
}

function Wheelbarrow({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={C.ink} strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="78" cy="94" rx="70" ry="7" fill="#000" opacity="0.06" stroke="none" />
      <path d="M30 44 L-14 32" strokeWidth="5" stroke="#3b4660" />
      <path d="M44 70 L38 92" strokeWidth="3" stroke="#3b4660" />
      <path d="M44 70 L120 84" strokeWidth="3" stroke="#3b4660" />
      <path d="M14 30 Q76 -6 140 30 Z" fill={C.concreteTop} />
      <path d="M8 30 L146 30 L122 72 L40 72 Z" fill={C.accent} />
      <path d="M20 40 L134 40" stroke="#c24700" />
      <circle cx="120" cy="84" r="13" fill="#0f1c3a" />
      <circle cx="120" cy="84" r="4.5" fill={C.concreteRight} />
    </g>
  );
}

function ResultChip({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="3" y="5" width="176" height="78" rx="14" fill="#000" opacity="0.06" />
      <rect width="176" height="78" rx="14" fill={C.white} stroke="#e7e5e4" />
      <text x="16" y="24" fontSize="10.5" fill="#4b5468">10 × 10 ft × 4 in, +10% extra</text>
      <text x="16" y="50" fontSize="24" fontWeight="700" fill="#0f1c3a">1.36 cu yd</text>
      <text x="16" y="68" fontSize="12" fontWeight="600" fill={C.accent}>62 × 80 lb bags</text>
    </g>
  );
}

// ---------------------------------------------------------------- Hero

export function HeroIllustration({ className }: { className?: string }) {
  const p = makeIso(270, 112, 0.8);
  const ticks = Array.from({ length: 10 }, (_, i) => 50 + i * 15);
  return (
    <Illustration viewBox="0 0 560 410" className={className}>
      <Blob cx={300} cy={215} r={195} />
      <IsoBox p={p} at={[0, 0, -8]} size={[340, 250, 8]} colors={GROUND} />
      <FormedSlab p={p} x0={30} y0={40} x1={240} y1={200} />
      <IsoBox p={p} at={[70, 52, 15]} size={[9, 136, 4]} colors={{ top: "#f0d3ae", left: WOOD.left, right: WOOD.right }} />
      {[0, 1, 2].map((i) => (
        <IsoBag key={i} p={p} at={[268, 34, i * 13]} size={[52, 40, 13]} />
      ))}
      <IsoBag p={p} at={[274, 90, 0]} size={[46, 36, 13]} />
      <IsoBox p={p} at={[26, 218, 0]} size={[18, 18, 15]} colors={{ top: C.accentLight, left: C.accent, right: "#c24700" }} />
      <IsoBox p={p} at={[44, 224, 0]} size={[160, 6, 1]} colors={{ top: TAPE, left: TAPE, right: TAPE }} faces={["top"]} />
      {ticks.map((t) => {
        const [ax, ay] = p([t, 224, 1]);
        const [bx, by] = p([t, 228, 1]);
        return <line key={t} x1={ax} y1={ay} x2={bx} y2={by} stroke={C.ink} strokeWidth="1" />;
      })}
      <Wheelbarrow x={44} y={300} />
      <g transform="translate(332 22) scale(1.22)">
        <ResultChip x={0} y={0} />
      </g>
    </Illustration>
  );
}

// ---------------------------------------------------------------- Projects

function HouseWall({ p, length, height, door, window: win }: {
  p: Projector; length: number; height: number; door?: [number, number, number, number]; window?: [number, number, number, number];
}) {
  const face = (x0: number, x1: number, z0: number, z1: number): string =>
    ([[x0, 10, z0], [x1, 10, z0], [x1, 10, z1], [x0, 10, z1]] as V3[]).map((v) => p(v).join(",")).join(" ");
  return (
    <>
      <IsoBox p={p} at={[0, 0, 0]} size={[length, 10, height]} colors={{ top: "#d6d3d1", left: "#f5f5f4", right: "#e7e5e4" }} />
      {door && <polygon points={face(...door)} fill={WOOD.left} stroke={C.ink} strokeWidth="1.2" />}
      {win && <polygon points={face(...win)} fill="#dfe7ec" stroke={C.ink} strokeWidth="1.2" />}
    </>
  );
}

function Plant({ p, at }: { p: Projector; at: V3 }) {
  const [x, y, z] = at;
  const [tx, ty] = p([x, y, z + 22]);
  return (
    <>
      <IsoCylinder p={p} center={at} radius={12} height={20} side={C.accent} top="#4b5468" scale={0.7} />
      <circle cx={tx - 6} cy={ty - 8} r="9" fill={LEAF} stroke={C.ink} strokeWidth="1" />
      <circle cx={tx + 6} cy={ty - 12} r="10" fill={LEAF} stroke={C.ink} strokeWidth="1" />
      <circle cx={tx} cy={ty - 20} r="8" fill={LEAF} stroke={C.ink} strokeWidth="1" />
    </>
  );
}

export function SlabIllustration({ className }: { className?: string }) {
  const p = makeIso(230, 112, 0.7);
  return (
    <Illustration viewBox="0 0 480 330" className={className}>
      <Blob cx={250} cy={180} r={150} />
      <IsoBox p={p} at={[0, 0, -8]} size={[320, 260, 8]} colors={GROUND} />
      <HouseWall p={p} length={320} height={90} door={[40, 76, 0, 70]} window={[170, 240, 35, 70]} />
      <FormedSlab p={p} x0={30} y0={50} x1={290} y1={210} />
      <IsoBag p={p} at={[250, 222, 0]} size={[40, 30, 12]} />
      <Plant p={p} at={[20, 236, 0]} />
    </Illustration>
  );
}

export function FootingIllustration({ className }: { className?: string }) {
  const dots = Array.from({ length: 40 }, (_, i) => [(i * 53) % 470 + 5, 130 + ((i * 37) % 160)]);
  return (
    <Illustration viewBox="0 0 480 300" className={className}>
      <rect x="0" y="110" width="480" height="190" fill="#ece4d9" />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill="#c8b8a3" />
      ))}
      <line x1="0" y1="110" x2="480" y2="110" stroke={C.ink} strokeWidth="1.5" />
      <text x="12" y="102" fontSize="12" fontWeight="600" fill="#4b5468">Grade</text>
      {/* gravel bed */}
      <rect x="150" y="250" width="180" height="14" fill="#d6cfc6" stroke={C.ink} strokeWidth="1" />
      {Array.from({ length: 18 }, (_, i) => (
        <circle key={i} cx={158 + i * 10} cy={257} r="3" fill="#bfb6ab" stroke={C.ink} strokeWidth="0.6" />
      ))}
      {/* footing + wall stub */}
      <rect x="160" y="200" width="160" height="50" fill={C.concreteLeft} stroke={C.ink} strokeWidth="1.3" />
      <rect x="215" y="40" width="50" height="160" fill={C.concreteTop} stroke={C.ink} strokeWidth="1.3" />
      {[185, 240, 295].map((x) => (
        <circle key={x} cx={x} cy={234} r="3.5" fill={C.accent} stroke={C.ink} strokeWidth="0.8" />
      ))}
      {/* dimensions */}
      <g stroke={C.accent} strokeWidth="1.3" fill={C.accent}>
        <line x1="160" y1="282" x2="320" y2="282" />
        <line x1="160" y1="274" x2="160" y2="290" />
        <line x1="320" y1="274" x2="320" y2="290" />
        <line x1="344" y1="200" x2="344" y2="250" />
        <line x1="336" y1="200" x2="352" y2="200" />
        <line x1="336" y1="250" x2="352" y2="250" />
      </g>
      <rect x="216" y="274" width="48" height="16" rx="4" fill="#ece4d9" />
      <text x="240" y="286" fontSize="12" fontWeight="700" fill={C.accent} textAnchor="middle">Width</text>
      <text x="358" y="229" fontSize="12" fontWeight="700" fill={C.accent}>Depth</text>
      <text x="275" y="80" fontSize="11" fill="#4b5468">Wall</text>
      <text x="100" y="230" fontSize="11" fill="#4b5468">Footing</text>
    </Illustration>
  );
}

export function ColumnIllustration({ className }: { className?: string }) {
  const p = makeIso(240, 66, 0.75);
  return (
    <Illustration viewBox="0 0 480 290" className={className}>
      <Blob cx={250} cy={150} r={135} />
      <IsoBox p={p} at={[0, 0, -8]} size={[300, 240, 8]} colors={GROUND} />
      {[70, 150, 230].map((x) => (
        <IsoCylinder key={x} p={p} center={[x, 120, 0]} radius={17} height={62} side={CARDBOARD} top={C.concreteTop} scale={0.75} />
      ))}
      <IsoBox p={p} at={[40, 108, 62]} size={[224, 24, 18]} colors={WOOD} />
      <IsoCylinder p={p} center={[110, 200, 0]} radius={17} height={30} side={CARDBOARD} top="#b89568" scale={0.75} />
      <IsoBag p={p} at={[200, 190, 0]} size={[40, 30, 12]} />
    </Illustration>
  );
}

export function WallIllustration({ className }: { className?: string }) {
  const p = makeIso(220, 92, 0.75);
  return (
    <Illustration viewBox="0 0 480 310" className={className}>
      <Blob cx={240} cy={170} r={140} />
      <IsoBox p={p} at={[0, 0, -8]} size={[320, 200, 8]} colors={GROUND} />
      <IsoBox p={p} at={[30, 76, 0]} size={[260, 48, 12]} colors={CONCRETE} />
      <IsoBox p={p} at={[40, 84, 12]} size={[240, 6, 92]} colors={PLYWOOD} />
      <IsoBox p={p} at={[40, 90, 12]} size={[240, 16, 86]} colors={CONCRETE} />
      <IsoBox p={p} at={[40, 106, 12]} size={[240, 6, 92]} colors={PLYWOOD} />
      {[70, 115, 160, 205, 250].flatMap((x) =>
        [42, 82].map((z) => {
          const [cx, cy] = p([x, 112, z]);
          return <circle key={`${x}-${z}`} cx={cx} cy={cy} r="2.6" fill={C.ink} />;
        }),
      )}
      {[80, 180, 260].map((x) => {
        const [ax, ay] = p([x, 112, 78]);
        const [bx, by] = p([x, 160, 0]);
        return <line key={x} x1={ax} y1={ay} x2={bx} y2={by} stroke={WOOD.right} strokeWidth="5" strokeLinecap="round" />;
      })}
    </Illustration>
  );
}

export function StepsIllustration({ className }: { className?: string }) {
  const p = makeIso(240, 104, 0.75);
  return (
    <Illustration viewBox="0 0 480 320" className={className}>
      <Blob cx={250} cy={175} r={145} />
      <IsoBox p={p} at={[0, 0, -8]} size={[300, 240, 8]} colors={GROUND} />
      <HouseWall p={p} length={300} height={130} door={[106, 170, 48, 122]} window={[214, 274, 66, 108]} />
      <IsoBox p={p} at={[90, 10, 0]} size={[96, 52, 48]} colors={CONCRETE} />
      <IsoBox p={p} at={[90, 62, 0]} size={[96, 30, 32]} colors={CONCRETE} />
      <IsoBox p={p} at={[90, 92, 0]} size={[96, 30, 16]} colors={CONCRETE} />
      <Plant p={p} at={[226, 150, 0]} />
    </Illustration>
  );
}

// ---------------------------------------------------------------- Guides & sections

export function CubicYardIllustration({ className }: { className?: string }) {
  const p = makeIso(200, 168, 0.75);
  const s = 150;
  const line = (a: V3, b: V3, key: string) => {
    const [x1, y1] = p(a);
    const [x2, y2] = p(b);
    return <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth="0.8" opacity="0.6" />;
  };
  const grid = [50, 100].flatMap((t) => [
    line([t, 0, s], [t, s, s], `tx${t}`),
    line([0, t, s], [s, t, s], `ty${t}`),
    line([t, s, 0], [t, s, s], `lx${t}`),
    line([0, s, t], [s, s, t], `lz${t}`),
    line([s, t, 0], [s, t, s], `ry${t}`),
    line([s, 0, t], [s, s, t], `rz${t}`),
  ]);
  const [lx, ly] = p([75, s, 0]);
  const [rx, ry] = p([s, 75, 0]);
  const [vx, vy] = p([s, s, 75]);
  return (
    <Illustration viewBox="0 0 400 300" className={className}>
      <Blob cx={200} cy={160} r={130} />
      <IsoBox p={p} at={[0, 0, 0]} size={[s, s, s]} colors={CONCRETE} strokeWidth={1.5} />
      {grid}
      <text x={lx - 34} y={ly + 22} fontSize="13" fontWeight="700" fill={C.accent}>3 ft</text>
      <text x={rx + 14} y={ry + 22} fontSize="13" fontWeight="700" fill={C.accent}>3 ft</text>
      <text x={vx + 10} y={vy + 40} fontSize="13" fontWeight="700" fill={C.accent}>3 ft</text>
      <g transform="translate(258 26)">
        <rect width="128" height="48" rx="12" fill={C.white} stroke="#e7e5e4" />
        <text x="14" y="21" fontSize="11" fill="#4b5468">27 small cubes</text>
        <text x="14" y="39" fontSize="14" fontWeight="700" fill="#0f1c3a">= 1 cubic yard</text>
      </g>
    </Illustration>
  );
}

export function MeasureIllustration({ className }: { className?: string }) {
  return (
    <Illustration viewBox="0 0 480 260" className={className}>
      <Blob cx={250} cy={130} r={120} />
      <rect x="30" y="72" width="420" height="78" fill={C.concreteTop} stroke={C.ink} strokeWidth="1.2" />
      <rect x="30" y="150" width="420" height="24" fill={WOOD.left} stroke={C.ink} strokeWidth="1.2" />
      <rect x="18" y="60" width="12" height="114" fill={WOOD.right} stroke={C.ink} strokeWidth="1.2" />
      <rect x="450" y="60" width="12" height="114" fill={WOOD.right} stroke={C.ink} strokeWidth="1.2" />
      <rect x="92" y="122" width="350" height="16" fill={TAPE} stroke={C.ink} strokeWidth="1" />
      {Array.from({ length: 36 }, (_, i) => (
        <line key={i} x1={100 + i * 9.6} y1={122} x2={100 + i * 9.6} y2={i % 4 === 0 ? 132 : 127} stroke={C.ink} strokeWidth="0.9" />
      ))}
      {[1, 2, 3, 4, 5, 6, 7, 8].map((n, i) => (
        <text key={n} x={100 + (i + 1) * 38.4} y={146} fontSize="8" textAnchor="middle" fill={C.ink}>{n}</text>
      ))}
      <rect x="36" y="100" width="62" height="58" rx="12" fill={C.accent} stroke={C.ink} strokeWidth="1.2" />
      <circle cx="67" cy="129" r="13" fill={C.accentLight} stroke={C.ink} strokeWidth="1" />
      <g transform="rotate(-28 360 70)">
        <rect x="300" y="62" width="120" height="12" rx="2" fill={TAPE} stroke={C.ink} strokeWidth="1" />
        <path d="M420 62 L436 68 L420 74 Z" fill="#f3e6cf" stroke={C.ink} strokeWidth="1" />
      </g>
      <g transform="translate(160 200)">
        <rect width="170" height="36" rx="10" fill={C.white} stroke="#e7e5e4" />
        <text x="85" y="23" fontSize="12" fontWeight="600" textAnchor="middle" fill="#0f1c3a">Measure inside the forms</text>
      </g>
    </Illustration>
  );
}

export function BagsIllustration({ className }: { className?: string }) {
  const bag = (x: number, y: number, key: string) => (
    <g key={key} transform={`translate(${x} ${y})`} stroke={C.ink} strokeWidth="1.2">
      <rect width="74" height="40" rx="8" fill={C.paperTop} />
      <rect y="15" width="74" height="10" fill={C.accent} />
      <text x="37" y="12" fontSize="7" fontWeight="700" textAnchor="middle" fill="#3b4660" stroke="none">80 LB</text>
    </g>
  );
  return (
    <Illustration viewBox="0 0 240 170" className={className}>
      <Blob cx={120} cy={92} r={74} />
      <ellipse cx="120" cy="152" rx="96" ry="7" fill="#000" opacity="0.06" />
      {bag(42, 108, "a")}
      {bag(124, 108, "b")}
      {bag(83, 66, "c")}
      {bag(83, 24, "d")}
    </Illustration>
  );
}

export function TruckIllustration({ className }: { className?: string }) {
  return (
    <Illustration viewBox="0 0 260 170" className={className}>
      <Blob cx={130} cy={92} r={74} />
      <ellipse cx="130" cy="150" rx="112" ry="7" fill="#000" opacity="0.06" />
      <g stroke={C.ink} strokeWidth="1.2" strokeLinejoin="round">
        <rect x="24" y="112" width="190" height="14" fill="#3b4660" />
        <path d="M168 66 L206 66 L226 94 L226 126 L168 126 Z" fill="#0f1c3a" />
        <path d="M178 74 L202 74 L216 94 L178 94 Z" fill="#dfe7ec" />
        <g transform="rotate(-14 96 84)">
          <ellipse cx="96" cy="84" rx="70" ry="32" fill={C.concreteTop} />
          <path d="M60 58 L72 112 M92 53 L104 115 M124 56 L134 112" stroke={C.accent} strokeWidth="6" />
          <ellipse cx="96" cy="84" rx="70" ry="32" fill="none" />
        </g>
        {[56, 92, 196].map((x) => (
          <g key={x}>
            <circle cx={x} cy="130" r="14" fill="#0f1c3a" />
            <circle cx={x} cy="130" r="5" fill={C.concreteRight} />
          </g>
        ))}
      </g>
    </Illustration>
  );
}

export function SubgradeIllustration({ className }: { className?: string }) {
  const soil =
    "M60 128 C120 128 140 152 200 152 C260 152 280 124 340 124 C400 124 420 132 460 130 L460 210 L60 210 Z";
  return (
    <Illustration
      viewBox="0 0 520 220"
      className={className}
      label="Cross-section of a slab: a low spot in the base and a bowed form both hold extra concrete."
    >
      <rect x="60" y="70" width="400" height="84" fill={C.concreteLeft} stroke={C.ink} strokeWidth="1.2" />
      <path d="M460 70 Q484 112 460 154 Z" fill={C.concreteLeft} stroke={C.ink} strokeWidth="1.2" />
      <path d={soil} fill="#ece4d9" stroke={C.ink} strokeWidth="1.2" />
      {Array.from({ length: 30 }, (_, i) => (
        <circle key={i} cx={70 + ((i * 61) % 380)} cy={168 + ((i * 23) % 36)} r="2" fill="#c8b8a3" />
      ))}
      <rect x="46" y="58" width="14" height="98" fill={WOOD.left} stroke={C.ink} strokeWidth="1.2" />
      <path d="M460 58 Q486 107 460 156 L474 156 Q500 107 474 58 Z" fill={WOOD.left} stroke={C.ink} strokeWidth="1.2" />
      <g stroke={C.accent} strokeWidth="1.3" fill="none">
        <line x1="100" y1="70" x2="100" y2="128" />
        <line x1="93" y1="70" x2="107" y2="70" />
        <line x1="93" y1="128" x2="107" y2="128" />
        <path d="M200 146 L230 36" />
        <path d="M486 106 L500 36" />
      </g>
      <text x="112" y="104" fontSize="12" fontWeight="600" fill={C.accent}>Planned thickness</text>
      <text x="236" y="32" fontSize="12" fontWeight="600" fill={C.accent}>Low spot: extra concrete</text>
      <text x="508" y="30" fontSize="12" fontWeight="600" fill={C.accent} textAnchor="end">Form bowing</text>
    </Illustration>
  );
}

export function ConeIllustration({ className }: { className?: string }) {
  return (
    <Illustration viewBox="0 0 200 200" className={className}>
      <Blob cx={100} cy={104} r={80} />
      <g stroke={C.ink} strokeWidth="1.3" strokeLinejoin="round">
        <rect x="40" y="160" width="120" height="14" rx="3" fill="#3b4660" />
        <path d="M86 30 L114 30 L146 160 L54 160 Z" fill={C.accentLight} />
        <path d="M78 66 L122 66 L128 92 L72 92 Z" fill={C.white} />
        <path d="M66 118 L134 118 L139 140 L61 140 Z" fill={C.white} />
      </g>
    </Illustration>
  );
}

/** Illustration for each project page, keyed by project slug. */
export const PROJECT_ILLUSTRATIONS: Record<string, (props: { className?: string }) => React.ReactElement> = {
  "concrete-slab": SlabIllustration,
  "concrete-footing": FootingIllustration,
  "concrete-column": ColumnIllustration,
  "concrete-wall": WallIllustration,
  "concrete-steps": StepsIllustration,
};

// ---------------------------------------------------------------- Hero process cards

/** 01: a slab in its forms with length and width dimension lines. */
export function ProcessMeasureArt({ className }: { className?: string }) {
  const p = makeIso(120, 40, 0.62);
  const dim = (a: V3, b: V3, key: string) => {
    const [x1, y1] = p(a);
    const [x2, y2] = p(b);
    return <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.accent} strokeWidth="1.6" strokeLinecap="round" />;
  };
  const [lx, ly] = p([80, 178, 0]);
  const [wx, wy] = p([178, 70, 0]);
  return (
    <Illustration viewBox="0 0 240 160" className={className}>
      <Blob cx={120} cy={84} r={70} />
      <FormedSlab p={p} x0={20} y0={20} x1={150} y1={130} thickness={14} board={7} boardH={20} />
      {dim([20, 160, 0], [150, 160, 0], "l")}
      {dim([20, 152, 0], [20, 168, 0], "l1")}
      {dim([150, 152, 0], [150, 168, 0], "l2")}
      {dim([175, 20, 0], [175, 130, 0], "w")}
      {dim([167, 20, 0], [183, 20, 0], "w1")}
      {dim([167, 130, 0], [183, 130, 0], "w2")}
      <text x={lx - 34} y={ly + 16} fontSize="11" fontWeight="700" fill={C.accent}>Length</text>
      <text x={wx + 6} y={wy + 14} fontSize="11" fontWeight="700" fill={C.accent}>Width</text>
    </Illustration>
  );
}

/** 02: a calculator next to a small drum mixer. */
export function ProcessCalcArt({ className }: { className?: string }) {
  return (
    <Illustration viewBox="0 0 240 160" className={className}>
      <Blob cx={120} cy={84} r={70} />
      <ellipse cx="120" cy="140" rx="92" ry="6" fill="#000" opacity="0.06" />
      <g stroke={C.ink} strokeWidth="1.3" strokeLinejoin="round">
        {/* calculator */}
        <rect x="36" y="30" width="74" height="104" rx="10" fill={C.ink} />
        <rect x="45" y="40" width="56" height="24" rx="4" fill="#e9f0ea" stroke="none" />
        <text x="96" y="57" fontSize="13" fontWeight="700" textAnchor="end" fill={C.ink} stroke="none">
          1.36
        </text>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={46 + c * 19}
              y={72 + r * 18}
              width="15"
              height="13"
              rx="3"
              fill={r === 2 && c === 2 ? C.accent : "#3b4660"}
              stroke="none"
            />
          )),
        )}
        {/* mixer */}
        <path d="M150 134 L162 98 M196 134 L184 98" stroke="#3b4660" strokeWidth="3" />
        <circle cx="198" cy="134" r="7" fill={C.ink} />
        <g transform="rotate(-24 172 82)">
          <path d="M138 70 Q172 44 206 70 L198 104 Q172 118 146 104 Z" fill={C.accent} />
          <ellipse cx="172" cy="68" rx="30" ry="9" fill={C.concreteLeft} />
          <path d="M150 84 Q172 96 194 84" fill="none" stroke="#c24700" strokeWidth="2" />
        </g>
      </g>
    </Illustration>
  );
}

/** 03: cement bags, a sand pile, a gravel pile and concrete blocks. */
export function ProcessMaterialsArt({ className }: { className?: string }) {
  const blocks = makeIso(206, 118, 0.6);
  const bags = makeIso(40, 104, 0.7);
  const gravel = Array.from({ length: 14 }, (_, i) => [146 + ((i * 37) % 32), 124 + ((i * 23) % 13)]);
  return (
    <Illustration viewBox="0 0 240 160" className={className}>
      <Blob cx={120} cy={84} r={70} />
      <ellipse cx="122" cy="141" rx="108" ry="6" fill="#000" opacity="0.06" />
      {/* concrete blocks */}
      <IsoBox p={blocks} at={[0, 0, 0]} size={[36, 18, 18]} colors={CONCRETE} />
      <IsoBox p={blocks} at={[0, 20, 0]} size={[36, 18, 18]} colors={CONCRETE} />
      <IsoBox p={blocks} at={[0, 10, 18]} size={[36, 18, 18]} colors={CONCRETE} />
      {/* sand */}
      <path d="M78 140 Q107 86 136 140 Z" fill="#e8c98f" stroke={C.ink} strokeWidth="1.3" strokeLinejoin="round" />
      {/* gravel */}
      <path d="M130 140 Q160 92 192 140 Z" fill={C.concreteRight} stroke={C.ink} strokeWidth="1.3" strokeLinejoin="round" />
      {gravel.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.3" fill={C.concreteLeft} stroke={C.ink} strokeWidth="0.6" />
      ))}
      {/* cement / premix bags */}
      {[0, 1, 2].map((i) => (
        <IsoBag key={i} p={bags} at={[0, 0, i * 13]} size={[50, 36, 13]} />
      ))}
    </Illustration>
  );
}
