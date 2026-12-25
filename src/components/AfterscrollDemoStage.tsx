import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { DEMO_CATALOG, type DemoItem } from '../data/demos';
import { trackSiteEvent } from '../utils/siteLogic';
import { DemoViewerModal } from './DemoViewerModal';

interface AfterscrollDemoStageProps {
  onOpenAllDemos: () => void;
}

type StageKey = 'cloud' | 'ring' | 'grid';

interface StageDef {
  key: StageKey;
  index: string;
  label: string;
  jumpProgress: number;
  subtitle: string;
}

const STAGES: StageDef[] = [
  {
    key: 'cloud',
    index: '01',
    label: 'Cloud',
    jumpProgress: 0.12,
    subtitle: 'Depth-layered orbital overview of all 12 live builds',
  },
  {
    key: 'ring',
    index: '02',
    label: 'Ring',
    jumpProgress: 0.5,
    subtitle: 'Scroll to rotate the 3D carousel and inspect each industry',
  },
  {
    key: 'grid',
    index: '03',
    label: 'Grid',
    jumpProgress: 0.88,
    subtitle: 'Architectural 4×3 layout — click any build to preview live',
  },
];

// Deterministic orbital scatter positions in normalized units (-1 .. 1)
// Carefully balanced so all 12 panels frame the viewport without piling up.
const CLOUD_SLOTS: ReadonlyArray<{
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
}> = [
  { x: -0.92, y: -0.68, z: 40, rx: 6, ry: 12, rz: -4, scale: 0.84 },
  { x: -0.26, y: -0.82, z: -150, rx: 9, ry: -6, rz: 2, scale: 0.72 },
  { x: 0.42, y: -0.74, z: 75, rx: -5, ry: -11, rz: 3, scale: 0.88 },
  { x: 0.96, y: -0.52, z: -90, rx: 7, ry: -16, rz: -2, scale: 0.76 },
  { x: -0.98, y: 0.04, z: -120, rx: -4, ry: 18, rz: 3, scale: 0.75 },
  { x: -0.34, y: -0.08, z: 125, rx: 2, ry: 5, rz: -1, scale: 0.95 },
  { x: 0.34, y: 0.1, z: 105, rx: -2, ry: -6, rz: 1.5, scale: 0.93 },
  { x: 0.98, y: 0.12, z: -70, rx: 4, ry: -14, rz: -3, scale: 0.78 },
  { x: -0.86, y: 0.7, z: 55, rx: -7, ry: 13, rz: 2.5, scale: 0.85 },
  { x: -0.18, y: 0.78, z: -135, rx: -8, ry: 4, rz: -2, scale: 0.73 },
  { x: 0.44, y: 0.72, z: 30, rx: 5, ry: -8, rz: 3, scale: 0.82 },
  { x: 0.92, y: 0.68, z: -105, rx: -6, ry: -12, rz: -3.5, scale: 0.74 },
];

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

interface CardTransform {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  opacity: number;
  zIndex: number;
}

function computeCardTransform(
  index: number,
  total: number,
  progress: number,
  stageWidth: number,
  stageHeight: number,
  cardWidth: number,
  cardHeight: number,
): CardTransform {
  const p = clamp(progress, 0, 1);

  // Morph weights: Cloud (0..0.33) -> Ring (0.33..0.66) -> Isometric Grid (0.66..1.0)
  const wCloudToRing = smoothstep(0.24, 0.38, p);
  const wRingToGrid = smoothstep(0.60, 0.74, p);
  const wCloud = 1 - wCloudToRing;
  const wRing = wCloudToRing * (1 - wRingToGrid);
  const wGrid = wRingToGrid;

  // Stage 1: Scattered 3D Cloud (gentle vertical parallax drift across 0..0.35)
  const cloud = CLOUD_SLOTS[index % CLOUD_SLOTS.length];
  const cloudDrift = (p - 0.14) * 38;
  const cloudSpreadX = stageWidth < 820 ? Math.max(160, stageWidth * 0.38) : Math.max(180, stageWidth * 0.42);
  const cloudSpreadY = Math.max(115, stageHeight * 0.32);
  const cX = cloud.x * cloudSpreadX;
  const cY = cloud.y * cloudSpreadY + cloudDrift * (index % 2 === 0 ? -0.6 : 0.6);
  const cZ = cloud.z;
  const cRx = cloud.rx;
  const cRy = cloud.ry;
  const cRz = cloud.rz;
  const cScale = cloud.scale;
  const cOpacity = clamp(0.76 + (cloud.z + 150) / 420, 0.68, 1);

  // Stage 2: 3D Cylindrical Ring rotating smoothly around Y axis
  const ringProgress = clamp((p - 0.3) / 0.38, 0, 1);
  const ringRotationDeg = ringProgress * 300;
  const baseAngleDeg = (index / total) * 360 + ringRotationDeg;
  const rad = (baseAngleDeg * Math.PI) / 180;
  const radius = clamp(stageWidth * 0.36, 250, 460);
  const rX = Math.sin(rad) * radius;
  const rZ = Math.cos(rad) * radius - radius * 0.45;
  const rY = Math.sin(rad * 2) * 10;
  const rRx = 0;
  const rRy = baseAngleDeg;
  const rRz = 0;
  const depthNorm = (Math.cos(rad) + 1) * 0.5; // 1 = front, 0 = back
  const rScale = lerp(0.68, 1.0, depthNorm);
  const rOpacity = lerp(0.42, 1.0, depthNorm);

  // Stage 3: Clean 4x3 Architectural Isometric Grid settling upright
  const cols = 4;
  const rows = 3;
  const col = index % cols;
  const row = Math.floor(index / cols);
  const gapX = clamp(stageWidth * 0.02, 12, 22);
  const gapY = clamp(stageHeight * 0.024, 12, 20);
  const maxGridW = stageWidth - 36;
  const maxGridH = stageHeight - 28;
  const fitScaleW = maxGridW / (cols * cardWidth + (cols - 1) * gapX);
  const fitScaleH = maxGridH / (rows * cardHeight + (rows - 1) * gapY);
  const gridScale = clamp(Math.min(fitScaleW, fitScaleH, 1.02), 0.56, 1.02);

  const cellW = cardWidth * gridScale + gapX;
  const cellH = cardHeight * gridScale + gapY;
  const gX = (col - (cols - 1) / 2) * cellW;
  const gY = (row - (rows - 1) / 2) * cellH;
  const settle = smoothstep(0.74, 0.94, p);
  const gZ = 0;
  const gRx = lerp(16, 4, settle);
  const gRy = lerp(-8, 0, settle);
  const gRz = lerp(-2.5, 0, settle);
  const gOpacity = 1;

  // Blend cleanly across all 3 stages
  const x = cX * wCloud + rX * wRing + gX * wGrid;
  const y = cY * wCloud + rY * wRing + gY * wGrid;
  const z = cZ * wCloud + rZ * wRing + gZ * wGrid;
  const rx = cRx * wCloud + rRx * wRing + gRx * wGrid;
  const ry = cRy * wCloud + rRy * wRing + gRy * wGrid;
  const rz = cRz * wCloud + rRz * wRing + gRz * wGrid;
  const scale = cScale * wCloud + rScale * wRing + gridScale * wGrid;
  const opacity = cOpacity * wCloud + rOpacity * wRing + gOpacity * wGrid;
  const zIndex = Math.round(
    (wCloud * (cloud.z + 200) + wRing * (depthNorm * 240 + 60) + wGrid * (20 + index)) * 1,
  );

  return { x, y, z, rx, ry, rz, scale, opacity, zIndex };
}

/**
 * Pinned pure-GPU 3D scroll morph showcase for ALL 12 DEMO_CATALOG builds:
 *   Stage 1 (0.00-0.33): Scattered 3D Cloud
 *   Stage 2 (0.33-0.66): 3D Cylindrical Ring
 *   Stage 3 (0.66-1.00): Tilted Isometric 4x3 Grid
 *
 * Uses strictly compositor-friendly transforms (`transform`, `opacity`).
 * Ancestors MUST use `overflow-x: clip` (never `overflow: hidden`) so
 * `position: sticky` pins cleanly across the runway.
 */
export function AfterscrollDemoStage({
  onOpenAllDemos,
}: AfterscrollDemoStageProps) {
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stickyBoxRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const triggerElRef = useRef<HTMLElement | null>(null);

  const [activeStage, setActiveStage] = useState<StageKey>('cloud');
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [stageSize, setStageSize] = useState({ width: 1080, height: 560 });

  const stageSizeRef = useRef(stageSize);
  stageSizeRef.current = stageSize;

  const activeDemo = useMemo(
    () => DEMO_CATALOG.find((item) => item.id === activeDemoId) ?? null,
    [activeDemoId],
  );

  // Track viewport & reduced-motion state
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mqCompact = window.matchMedia('(max-width: 767px)');
    const sync = () => {
      setReducedMotion(mqMotion.matches);
      setIsCompact(mqCompact.matches);
    };
    sync();
    mqMotion.addEventListener('change', sync);
    mqCompact.addEventListener('change', sync);
    return () => {
      mqMotion.removeEventListener('change', sync);
      mqCompact.removeEventListener('change', sync);
    };
  }, []);

  // Measure pinned stage box
  useEffect(() => {
    if (isCompact || reducedMotion) return;
    const node = stageRef.current;
    if (!node) return;
    const measure = () => {
      setStageSize({
        width: Math.max(320, node.clientWidth),
        height: Math.max(360, node.clientHeight),
      });
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(node);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', measure, { passive: true });
    return () => window.removeEventListener('resize', measure);
  }, [isCompact, reducedMotion]);

  const applyTransforms = useCallback((progress: number) => {
    const { width, height } = stageSizeRef.current;
    const cardW = clamp(width * 0.215, 190, 250);
    const cardH = cardW * 0.84;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, progress).toFixed(4)})`;
    }

    const total = DEMO_CATALOG.length;
    for (let i = 0; i < total; i += 1) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const t = computeCardTransform(i, total, progress, width, height, cardW, cardH);
      el.style.width = `${cardW.toFixed(1)}px`;
      el.style.transform = `translate3d(${t.x.toFixed(1)}px, ${t.y.toFixed(1)}px, ${t.z.toFixed(1)}px) rotateX(${t.rx.toFixed(2)}deg) rotateY(${t.ry.toFixed(2)}deg) rotateZ(${t.rz.toFixed(2)}deg) scale(${t.scale.toFixed(3)})`;
      el.style.opacity = t.opacity.toFixed(3);
      el.style.zIndex = String(t.zIndex);
    }
  }, []);

  // Scroll-linked rAF smoother for 60fps pure GPU morph
  useEffect(() => {
    if (isCompact || reducedMotion) return;

    const tick = () => {
      const cur = progressRef.current;
      const target = targetProgressRef.current;
      const next = cur + (target - cur) * 0.14;
      const settled = Math.abs(target - next) < 0.0008;
      progressRef.current = settled ? target : next;

      applyTransforms(progressRef.current);

      const nextStage: StageKey =
        progressRef.current < 0.33
          ? 'cloud'
          : progressRef.current < 0.66
            ? 'ring'
            : 'grid';
      setActiveStage((prev) => (prev === nextStage ? prev : nextStage));

      if (settled) {
        rafRef.current = null;
        return;
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const syncScroll = () => {
      const runway = runwayRef.current;
      if (!runway) return;
      const rect = runway.getBoundingClientRect();
      const stickyBox = stickyBoxRef.current;
      const stickyTop = stickyBox ? parseFloat(getComputedStyle(stickyBox).top) || 84 : 84;
      const stickyHeight = stickyBox ? stickyBox.offsetHeight : window.innerHeight - stickyTop;
      const scrollable = Math.max(1, rect.height - stickyHeight);
      targetProgressRef.current = clamp((stickyTop - rect.top) / scrollable, 0, 1);
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    applyTransforms(progressRef.current);
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isCompact, reducedMotion, applyTransforms, stageSize]);

  const jumpToStage = (stage: StageDef) => {
    const runway = runwayRef.current;
    setActiveStage(stage.key);
    if (!runway || isCompact || reducedMotion) return;
    const rect = runway.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const stickyBox = stickyBoxRef.current;
    const stickyTop = stickyBox ? parseFloat(getComputedStyle(stickyBox).top) || 84 : 84;
    const stickyHeight = stickyBox ? stickyBox.offsetHeight : window.innerHeight - stickyTop;
    const scrollable = Math.max(1, runway.offsetHeight - stickyHeight);
    window.scrollTo({
      top: runwayTop - stickyTop + scrollable * stage.jumpProgress,
      behavior: 'smooth',
    });
  };

  const openPreview = (demo: DemoItem, triggerEl: HTMLElement | null) => {
    triggerElRef.current = triggerEl;
    setActiveDemoId(demo.id);
    trackSiteEvent('demo_click', demo.title);
  };

  const activeStageMeta = STAGES.find((s) => s.key === activeStage) ?? STAGES[0];

  return (
    <div id="demos" className="mt-20 pt-16 border-t border-[var(--border-hairline)] scroll-mt-24">
      {/* Header Row */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="font-mono-num text-xs font-semibold tracking-[0.06em] text-[var(--accent-ink)]">
            All {DEMO_CATALOG.length} Live Builds · Interactive 3D Stage
          </p>
          <h3 className="mt-2 font-display text-3xl sm:text-[38px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] leading-[1.08]">
            Cloud to carousel to architectural grid.
          </h3>
          <p className="mt-3 type-sm text-[var(--ink-secondary)]">
            Scroll through every live industry build across three choreographed 3D formations, or
            jump straight to a stage. Click any panel to open the full desktop/mobile preview.
          </p>
        </div>

        <a
          href="#/demos"
          onClick={(event) => {
            event.preventDefault();
            onOpenAllDemos();
          }}
          className="apple-glass-pill inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-[var(--ink-primary)] whitespace-nowrap shrink-0 self-start sm:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
        >
          <span>Full catalog</span>
          <ArrowUpRight className="h-4 w-4 text-[var(--accent-ink)]" aria-hidden="true" />
        </a>
      </div>

      {/* Desktop Pinned GPU 3D Morph Runway */}
      {!isCompact && !reducedMotion ? (
        <div
          ref={runwayRef}
          className="relative mt-10 min-h-[280vh]"
          data-testid="afterscroll-demo-runway"
        >
          <div
            ref={stickyBoxRef}
            data-testid="afterscroll-demo-sticky"
            className="sticky top-[84px] flex h-[calc(100dvh-104px)] min-h-[min(500px,calc(100dvh-104px))] max-h-[820px] flex-col justify-between rounded-[28px] glass-panel viewfinder-corner p-4 sm:p-6 overflow-clip"
          >
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-tl" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-tr" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-bl" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-br" />

            {/* Top Stage Selector Controls */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="3D demo showcase formation"
                className="apple-glass-track inline-flex items-center gap-1 rounded-full p-1"
              >
                {STAGES.map((stage) => {
                  const selected = activeStage === stage.key;
                  return (
                    <button
                      key={stage.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => jumpToStage(stage)}
                      className={`rounded-full px-4 py-1.5 text-[12.5px] font-semibold whitespace-nowrap cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)] ${
                        selected
                          ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span className="font-mono-num mr-1.5 opacity-75">{stage.index}</span>
                      {stage.label}
                    </button>
                  );
                })}
              </div>

              <p className="hidden md:block text-[12.5px] text-[var(--ink-secondary)]">
                {activeStageMeta.subtitle}
              </p>
            </div>

            {/* Pinned 3D Perspective Stage */}
            <div
              ref={stageRef}
              className="relative flex-1 w-full flex items-center justify-center my-3"
              style={{
                perspective: '1320px',
                perspectiveOrigin: '50% 48%',
              }}
            >
              <div
                className="relative flex h-full w-full items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {DEMO_CATALOG.map((demo, index) => (
                  <button
                    key={demo.id}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    type="button"
                    onClick={(event) => openPreview(demo, event.currentTarget)}
                    aria-label={`Open live preview for ${demo.title}`}
                    style={{
                      position: 'absolute',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'visible',
                      willChange: 'transform, opacity',
                    }}
                    className="group rounded-[16px] border border-[var(--border-hairline)] bg-[var(--bg-glass-strong)] p-1.5 text-left shadow-[var(--glass-shadow)] hover:border-[var(--accent-bronze)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[11px] bg-[var(--bg-subtle)]">
                      {demo.previewImage && (
                        <img
                          src={demo.previewImage}
                          alt={`${demo.title} preview`}
                          width={960}
                          height={720}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                      />
                      <span className="pointer-events-none absolute left-2 top-2 rounded-full border border-white/20 bg-black/55 px-2 py-0.5 text-[10px] font-medium text-[#F4F6F8] backdrop-blur-md">
                        {demo.tier.replace(' Essential', '').replace(' Growth', '')}
                      </span>
                    </div>

                    <div className="px-1.5 pt-2 pb-1">
                      <p className="truncate text-[11.5px] font-semibold leading-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface">
                        {demo.title}
                      </p>
                      <p className="mt-0.5 truncate text-[10.5px] text-[var(--ink-muted)]">
                        {demo.category}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Progress Hairline */}
            <div className="relative z-20 flex items-center justify-between gap-4">
              <div className="h-[1.5px] flex-1 max-w-[320px] overflow-hidden rounded-full bg-[var(--border-hairline)]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-[var(--accent-bronze)]"
                  style={{ transform: 'scaleX(0.12)' }}
                />
              </div>

              <span className="font-mono-num text-[11.5px] text-[var(--ink-muted)]">
                {DEMO_CATALOG.length} live builds · Click any frame
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* Accessible Static / Reduced-Motion / Mobile 12-Build Grid */
        <div
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          data-testid="afterscroll-demo-grid-fallback"
        >
          {DEMO_CATALOG.map((demo) => (
            <button
              key={demo.id}
              type="button"
              onClick={(event) => openPreview(demo, event.currentTarget)}
              className="group glass-panel rounded-[18px] p-2 text-left hover:border-[var(--accent-bronze)] cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-[var(--bg-subtle)]">
                {demo.previewImage && (
                  <img
                    src={demo.previewImage}
                    alt={`${demo.title} preview`}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                )}
                <span className="pointer-events-none absolute left-2 top-2 rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 text-[10.5px] font-medium text-[#F4F6F8] backdrop-blur-md">
                  {demo.tier.replace(' Essential', '').replace(' Growth', '')}
                </span>
              </div>
              <div className="px-1.5 pt-2.5 pb-1">
                <p className="text-[13px] font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface">
                  {demo.title}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[var(--ink-muted)]">{demo.category}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Bottom Catalog Link */}
      <div className="mt-10 flex justify-center">
        <a
          href="#/demos"
          onClick={(event) => {
            event.preventDefault();
            onOpenAllDemos();
          }}
          className="glass-sheen glass-panel inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-bronze)] hover:bg-[var(--accent-copper-btn)] hover:text-white t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
        >
          <span>Explore All {DEMO_CATALOG.length} Fictional Builds</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Shared Live Preview Modal with Full 12-Demo Array for Prev/Next Wrapping */}
      <DemoViewerModal
        demo={activeDemo}
        demos={DEMO_CATALOG}
        onSelectDemo={(nextId) => setActiveDemoId(nextId)}
        onClose={() => setActiveDemoId(null)}
        returnFocusTo={triggerElRef.current}
      />
    </div>
  );
}
