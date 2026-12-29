/**
 * Signature Graphic Motif — layered Southern Oregon ridgelines.
 * Each ridge is a soft filled silhouette with a hairline crest, stacked from hazy (far) to
 * dark (near) so dividers and horizons read as real depth. Motion is a very slow drift
 * (transform only, switched off by prefers-reduced-motion in index.css).
 */
type RidgeVariant = 'hero' | 'divider' | 'footer';

interface MountainRidgeContoursProps {
  variant?: RidgeVariant;
  className?: string;
}

interface Ridge {
  line: string;
  area: string;
  crest: string;
  crestOpacity: number;
  fillOpacity: number;
}

/** Drawn wider than the viewBox so the drift never exposes an edge. */
const X_START = -60;
const X_END = 1500;
const STEP = 12;

function buildRidge(height: number, baseline: number, amplitude: number, seed: number) {
  const points: string[] = [];
  for (let x = X_START; x <= X_END; x += STEP) {
    const t = x / 1440;
    const broad = Math.sin(t * 5.1 + seed) * 0.5 + Math.sin(t * 9.7 + seed * 2.3) * 0.28;
    // Folding a sine gives peaks and saddles instead of a uniform wave
    const peaks = (1 - Math.abs(Math.sin(t * 13.3 + seed * 1.7))) * 0.42;
    const detail = Math.sin(t * 41 + seed * 3.1) * 0.045 + Math.sin(t * 73 + seed) * 0.025;
    const y = baseline - (broad + peaks + detail) * amplitude;
    points.push(`${x} ${y.toFixed(1)}`);
  }
  const line = `M${points.join('L')}`;
  return { line, area: `${line}L${X_END} ${height}L${X_START} ${height}Z` };
}

function buildRange(
  height: number,
  layers: ReadonlyArray<readonly [baseline: number, amplitude: number, seed: number]>,
): Ridge[] {
  const crests = ['#D4B483', '#9C9184', '#A68973'];
  return layers.map(([baseline, amplitude, seed], i) => ({
    ...buildRidge(height, baseline, amplitude, seed),
    crest: crests[i % crests.length],
    crestOpacity: 0.5 - i * 0.07,
    fillOpacity: 0.17 - i * 0.02,
  }));
}

const RANGES: Record<RidgeVariant, { height: number; ridges: Ridge[] }> = {
  hero: {
    height: 240,
    ridges: buildRange(240, [
      [112, 46, 0.6],
      [146, 40, 2.4],
      [178, 32, 4.1],
      [208, 22, 5.6],
    ]),
  },
  divider: {
    height: 84,
    ridges: buildRange(84, [
      [38, 22, 1.2],
      [54, 17, 3.4],
      [68, 11, 5.2],
    ]),
  },
  footer: {
    height: 140,
    ridges: buildRange(140, [
      [66, 34, 2.9],
      [90, 27, 0.4],
      [112, 18, 4.7],
    ]),
  },
};

export function MountainRidgeContours({
  variant = 'divider',
  className = '',
}: MountainRidgeContoursProps) {
  const { height, ridges } = RANGES[variant];

  return (
    <div
      aria-hidden="true"
      className={`ridge-range ridge-range-${variant} pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox={`0 0 1440 ${height}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        <defs>
          {ridges.map((ridge, i) => (
            <linearGradient key={i} id={`ridge-${variant}-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={ridge.crest} stopOpacity={ridge.fillOpacity} />
              <stop offset="0.8" stopColor={ridge.crest} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {ridges.map((ridge, i) => (
          <g key={i} className={`ridge-layer ridge-layer-${i}`}>
            <path d={ridge.area} fill={`url(#ridge-${variant}-${i})`} />
            <path
              d={ridge.line}
              stroke={ridge.crest}
              strokeOpacity={ridge.crestOpacity}
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
