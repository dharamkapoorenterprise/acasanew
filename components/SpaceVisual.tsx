// Generates a deterministic abstract "shopfront" graphic for each listing.
// Self contained SVG, no external images, so the site deploys with zero assets.
// Replace with real photography per listing when image uploads are wired in.

interface Props {
  hue: number;
  seed: number;
  label?: string;
  className?: string;
}

function rng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export default function SpaceVisual({ hue, seed, label, className }: Props) {
  const rand = rng(seed);
  const bg = `hsl(${hue}, 12%, 14%)`;
  const mid = `hsl(${hue}, 14%, 26%)`;
  const deep = `hsl(${hue}, 18%, 48%)`;
  const glass = `hsl(${hue}, 30%, 60%)`;

  const cols = 6;
  const rows = 3;
  const panes: { x: number; y: number; w: number; h: number; fill: string; o: number }[] = [];
  const cw = 400 / cols;
  const ch = 190 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = rand();
      panes.push({
        x: c * cw + 6,
        y: 34 + r * ch + 6,
        w: cw - 12,
        h: ch - 12,
        fill: v > 0.72 ? "#DFA33B" : v > 0.4 ? glass : mid,
        o: v > 0.72 ? 0.9 : 0.55 + v * 0.4
      });
    }
  }

  return (
    <svg
      viewBox="0 0 400 260"
      className={className}
      role="img"
      aria-label={label || "Illustration of a commercial unit"}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="400" height="260" fill={bg} />
      <rect x="0" y="0" width="400" height="30" fill={deep} />
      <rect x="14" y="9" width={90 + rand() * 60} height="12" rx="2" fill="#F5F4EE" opacity="0.85" />
      {panes.map((p, i) => (
        <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx="2" fill={p.fill} opacity={p.o} />
      ))}
      <rect x="0" y="228" width="400" height="32" fill={deep} opacity="0.16" />
      <rect x={280 + rand() * 60} y="120" width="34" height="108" rx="2" fill={deep} opacity="0.85" />
    </svg>
  );
}
