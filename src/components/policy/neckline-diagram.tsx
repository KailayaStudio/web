import { cx } from "@/lib/format";

export interface NecklineLength {
  /** Label printed inside the loop, e.g. "45 cm". */
  label: string;
  /** How far below the base of the neck the chain falls, in diagram units (0–1, shortest to longest). */
  depth: number;
}

/* Geometry, in viewBox units (320 × 280). The figure is drawn once; chains are computed. */
const CX = 160;
const BOTTOM_MIN = 98;
const BOTTOM_MAX = 250;

/** The left shoulder line, neck to arm: a cubic Bézier, as [x, y] control points. */
const SHOULDER: Array<[number, number]> = [
  [130, 64],
  [118, 82],
  [64, 86],
  [22, 98],
];

function cubic(t: number, a: number, b: number, c: number, d: number) {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
}

/** Height of the shoulder line at `x` (left side), found by sampling the curve. */
function shoulderY(x: number): number {
  let best = { dx: Infinity, y: SHOULDER[0][1] };
  for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    const px = cubic(t, SHOULDER[0][0], SHOULDER[1][0], SHOULDER[2][0], SHOULDER[3][0]);
    const dx = Math.abs(px - x);
    if (dx < best.dx) best = { dx, y: cubic(t, SHOULDER[0][1], SHOULDER[1][1], SHOULDER[2][1], SHOULDER[3][1]) };
  }
  return Math.round(best.y * 10) / 10;
}

/**
 * Where each length sits: a hairline drawing of the neck and shoulders with one chain per
 * length, a gold bead at its lowest point and the length set inside the loop. Lines only,
 * in the weight of the symbol icons; the outline in a soft ink, the chains in gold.
 */
export function NecklineDiagram({
  lengths,
  title,
  className,
}: {
  lengths: NecklineLength[];
  /** Accessible description of the whole drawing. */
  title: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      aria-label={title}
      className={cx("h-auto w-full", className)}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Neck, shoulders and collarbones */}
      <g className="text-ink/35" stroke="currentColor" strokeWidth={1.1}>
        <path
          vectorEffect="non-scaling-stroke"
          d="M136 0C137 30 135 50 130 64C118 82 64 86 22 98C8 102 2 116 2 140"
        />
        <path
          vectorEffect="non-scaling-stroke"
          d="M184 0C183 30 185 50 190 64C202 82 256 86 298 98C312 102 318 116 318 140"
        />
      </g>
      <g className="text-ink/20" stroke="currentColor" strokeWidth={1}>
        <path vectorEffect="non-scaling-stroke" d="M84 100C104 94 128 98 150 106" />
        <path vectorEffect="non-scaling-stroke" d="M236 100C216 94 192 98 170 106" />
      </g>

      {/* One chain per length */}
      {lengths.map((length) => {
        const bottom = BOTTOM_MIN + (BOTTOM_MAX - BOTTOM_MIN) * length.depth;
        // Longer chains rest further out along the shoulder line.
        const spread = 31 + 50 * length.depth;
        // Each chain disappears over the shoulder exactly where it meets the outline.
        const startY = shoulderY(CX - spread);
        const left = CX - spread;
        const right = CX + spread;
        // A cubic whose two control points share one height reaches 3/4 of the way to it.
        const controlY = startY + (bottom - startY) / 0.75;
        const pull = spread * 0.3;
        return (
          <g key={length.label}>
            <path
              vectorEffect="non-scaling-stroke"
              d={`M${left} ${startY}C${left + pull} ${controlY} ${right - pull} ${controlY} ${right} ${startY}`}
              className="text-gold-600"
              stroke="currentColor"
              strokeWidth={1.25}
            />
            <circle cx={CX} cy={bottom} r={2.6} className="fill-gold-600" />
            <text
              x={CX}
              y={bottom - 8}
              textAnchor="middle"
              className="fill-ink-soft font-sans text-[9.5px] font-bold tracking-[0.06em]"
            >
              {length.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
