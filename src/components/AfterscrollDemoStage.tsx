import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { DEMO_CATALOG, type DemoItem } from '../data/demos';
import { trackSiteEvent } from '../utils/siteLogic';
import { DemoViewerModal } from './DemoViewerModal';
import { SectionIndexHeader } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

interface AfterscrollDemoStageProps {
  onOpenAllDemos: () => void;
}

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Frameless, full-width scroll-pinned 3D cylindrical arc of large full-bleed demo cards.
 * Showcases all 12 fictional live builds directly over the dimmed warm linen canvas
 * with Apple frosted-glass bottom caption bars and generous spacing between cards.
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

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [stageSize, setStageSize] = useState({ width: 1440, height: 520 });

  const stageSizeRef = useRef(stageSize);
  stageSizeRef.current = stageSize;

  const activeDemo = useMemo(
    () => DEMO_CATALOG.find((item) => item.id === activeDemoId) ?? null,
    [activeDemoId],
  );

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

  useEffect(() => {
    if (isCompact || reducedMotion) return;
    const node = stageRef.current;
    if (!node) return;
    const measure = () => {
      setStageSize({
        width: Math.max(320, node.clientWidth),
        height: Math.max(320, node.clientHeight),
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

  const applyCylinderTransforms = useCallback((progress: number) => {
    const { width } = stageSizeRef.current;
    const total = DEMO_CATALOG.length;

    // Large full-bleed cards spinning along a wide frameless arc with generous open space
    const cardW = clamp(width * 0.30, 280, 420);
    const radius = Math.max(cardW * 2.52, width * 0.68);
    const maxRotationDeg = ((total - 1) / total) * 360;
    const rotationDeg = clamp(progress, 0, 1) * maxRotationDeg;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, progress).toFixed(4)})`;
    }

    let closestIdx = 0;
    let maxCos = -2;

    for (let i = 0; i < total; i += 1) {
      const el = cardRefs.current[i];
      if (!el) continue;

      const angleDeg = (i / total) * 360 - rotationDeg;
      const rad = (angleDeg * Math.PI) / 180;
      const cosVal = Math.cos(rad);
      const sinVal = Math.sin(rad);

      if (cosVal > maxCos) {
        maxCos = cosVal;
        closestIdx = i;
      }

      const x = sinVal * radius;
      const z = cosVal * radius - radius * 0.90;
      const y = Math.abs(sinVal) * 14;
      const ry = angleDeg;

      const frontNorm = clamp((cosVal + 0.1) / 1.1, 0, 1);
      const isInteractive = cosVal > 0.25;
      const scale = lerp(0.76, 1.0, frontNorm);
      const opacity = isInteractive
        ? lerp(0.74, 1, clamp((cosVal - 0.25) / 0.75, 0, 1))
        : lerp(0.08, 0.28, clamp((cosVal + 1) / 1.25, 0, 1));
      const zIndex = Math.round((cosVal + 1) * 100);

      el.style.width = `${cardW.toFixed(1)}px`;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
      el.style.pointerEvents = isInteractive ? 'auto' : 'none';
    }

    setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
  }, []);

  useEffect(() => {
    if (isCompact || reducedMotion) return;

    const tick = () => {
      const cur = progressRef.current;
      const target = targetProgressRef.current;
      const next = cur + (target - cur) * 0.14;
      const settled = Math.abs(target - next) < 0.0005;
      progressRef.current = settled ? target : next;

      applyCylinderTransforms(progressRef.current);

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
      const stickyTop = stickyBox ? parseFloat(getComputedStyle(stickyBox).top) || 0 : 0;
      const stickyHeight = stickyBox ? stickyBox.offsetHeight : window.innerHeight;
      const scrollable = Math.max(1, rect.height - stickyHeight);
      targetProgressRef.current = clamp((stickyTop - rect.top) / scrollable, 0, 1);
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    applyCylinderTransforms(progressRef.current);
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
  }, [isCompact, reducedMotion, applyCylinderTransforms, stageSize]);

  const jumpToIndex = (nextIdx: number) => {
    const total = DEMO_CATALOG.length;
    const clampedIdx = clamp(nextIdx, 0, total - 1);
    const targetProgress = clampedIdx / (total - 1);
    setActiveIndex(clampedIdx);

    const runway = runwayRef.current;
    if (!runway || isCompact || reducedMotion) return;
    const rect = runway.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const stickyBox = stickyBoxRef.current;
    const stickyTop = stickyBox ? parseFloat(getComputedStyle(stickyBox).top) || 0 : 0;
    const stickyHeight = stickyBox ? stickyBox.offsetHeight : window.innerHeight;
    const scrollable = Math.max(1, runway.offsetHeight - stickyHeight);
    window.scrollTo({
      top: runwayTop - stickyTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const openPreview = (demo: DemoItem, triggerEl: HTMLElement | null) => {
    triggerElRef.current = triggerEl;
    setActiveDemoId(demo.id);
    trackSiteEvent('demo_click', demo.title);
  };

  const activeDemoItem = DEMO_CATALOG[activeIndex] ?? DEMO_CATALOG[0];

  return (
    <div id="demos" className="scroll-mt-24">
      {/* Intro Header (centered container) */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <SectionIndexHeader label="Optional Website Multiplier" className="mb-4" />
          <h2 className="type-heading text-[var(--ink-primary)]">
            Example Website &amp; Conversion Hubs.
          </h2>
          <p className="mt-3 type-body text-[var(--ink-secondary)]">
            See how the optional Website &amp; Conversion Hub ($750 build + $149/mo flat) looks when
            plugged directly into your Core AI workflows. Scroll to spin the twelve fictional
            examples, or click any card for an interactive desktop and mobile preview.
          </p>
        </div>

        <a
          href="#/demos"
          onClick={(event) => {
            event.preventDefault();
            onOpenAllDemos();
          }}
          className="apple-glass-pill inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-[var(--ink-primary)] whitespace-nowrap shrink-0 self-start sm:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
        >
          <span>All {DEMO_CATALOG.length} examples</span>
          <ArrowUpRight className="h-4 w-4 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
        </a>
      </div>

      {/* Frameless Full-Width Scroll-Pinned 3D Cylindrical Arc */}
      {!isCompact && !reducedMotion ? (
        <div
          ref={runwayRef}
          className="relative mt-6 min-h-[340vh]"
          data-testid="afterscroll-demo-runway"
        >
          <div
            ref={stickyBoxRef}
            data-testid="afterscroll-demo-sticky"
            className="sticky top-0 flex h-[100dvh] w-full flex-col justify-between pt-[98px] pb-7 overflow-x-clip"
          >
            {/* Subtle mountain contour waves floating behind the open carousel */}
            <MountainRidgeContours
              variant="hero"
              className="pointer-events-none absolute inset-x-0 bottom-0 z-0 opacity-75"
            />

            {/* Top Active Readout & Prev/Next Frosted Controls */}
            <div className="relative z-20 mx-auto w-full max-w-6xl px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4">
              <div className="glass-panel rounded-full px-5 py-2.5 flex items-center gap-3 min-w-0 max-w-full">
                <span className="font-mono-num text-[11px] font-medium text-[var(--accent-mocha-deep)] shrink-0">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(DEMO_CATALOG.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="h-3.5 w-[1px] bg-[var(--border-strong)] shrink-0" />
                <span className="truncate font-display text-[20px] font-semibold leading-none text-[var(--ink-primary)]">
                  {activeDemoItem.title.replace(/\s*[—–-]\s*Tier\s*\d+.*$/i, '')}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => jumpToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous example"
                  className="apple-glass-pill flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                >
                  <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToIndex(activeIndex + 1)}
                  disabled={activeIndex === DEMO_CATALOG.length - 1}
                  aria-label="Next example"
                  className="apple-glass-pill flex h-11 w-11 items-center justify-center rounded-full text-[var(--ink-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                >
                  <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Open Full-Width 3D Perspective Arc (NO outer box, NO frame) */}
            <div
              ref={stageRef}
              className="relative z-10 flex-1 w-full flex items-center justify-center"
              style={{
                perspective: '1950px',
                perspectiveOrigin: '50% 48%',
              }}
            >
              <div
                className="relative flex h-full w-full items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {DEMO_CATALOG.map((demo, index) => {
                  const cleanTitle = demo.title.replace(/\s*[—–-]\s*Tier\s*\d+.*$/i, '');
                  return (
                    <button
                      key={demo.id}
                      ref={(el) => {
                        cardRefs.current[index] = el;
                      }}
                      type="button"
                      onClick={(event) => openPreview(demo, event.currentTarget)}
                      aria-label={`Open live preview for ${cleanTitle}`}
                      data-demo-index={index}
                      style={{
                        position: 'absolute',
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'hidden',
                      }}
                      className="group aspect-[16/10] overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.78)] bg-[#F0EEE9] text-left shadow-[0_28px_60px_-22px_rgba(30,27,24,0.22)] hover:border-white cursor-pointer transition-[border-color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                    >
                      {demo.previewImage && (
                        <img
                          src={demo.previewImage}
                          alt={`${cleanTitle} website conversion hub example`}
                          width={960}
                          height={600}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      )}

                      {/* Subtle top-left frosted category pill */}
                      <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/75 bg-[#F5F0EB]/86 px-3 py-1 text-[10.5px] font-semibold text-[#1E1B18] [-webkit-backdrop-filter:blur(12px)] [backdrop-filter:blur(12px)]">
                        {demo.category}
                      </span>

                      {/* Full-bleed frosted bottom caption bar */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-white/65 bg-[#F5F0EB]/86 px-4 py-3 [-webkit-backdrop-filter:blur(20px)] [backdrop-filter:blur(20px)]">
                        <p className="truncate font-display text-[20px] font-semibold leading-tight text-[#1E1B18]">
                          {cleanTitle}
                        </p>
                        <p className="mt-0.5 truncate text-[11.5px] font-medium text-[#7D746A]">
                          Website &amp; Conversion Hub Example
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Frosted Pill Progress Dock */}
            <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8 w-full flex justify-center">
              <div className="glass-panel rounded-full px-5 py-2.5 flex items-center gap-4">
                <div className="h-[2px] w-36 sm:w-52 overflow-hidden rounded-full bg-[var(--border-hairline)]">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full origin-left bg-[var(--accent-mocha-deep)]"
                    style={{ transform: 'scaleX(0.04)' }}
                  />
                </div>
                <span className="font-mono-num text-[11px] text-[var(--ink-secondary)] whitespace-nowrap">
                  Scroll to spin · Click to preview
                </span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Accessible Full-Bleed Mobile / Reduced-Motion Grid */
        <div
          className="mx-auto max-w-6xl px-5 sm:px-8 mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-testid="afterscroll-demo-grid-fallback"
        >
          {DEMO_CATALOG.map((demo) => {
            const cleanTitle = demo.title.replace(/\s*[—–-]\s*Tier\s*\d+.*$/i, '');
            return (
              <button
                key={demo.id}
                type="button"
                onClick={(event) => openPreview(demo, event.currentTarget)}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[rgba(255,255,255,0.76)] bg-[#F0EEE9] text-left shadow-[var(--glass-shadow)] hover:border-white cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
              >
                {demo.previewImage && (
                  <img
                    src={demo.previewImage}
                    alt={`${cleanTitle} website conversion hub example`}
                    width={960}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                )}
                <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/75 bg-[#F5F0EB]/86 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1E1B18] [-webkit-backdrop-filter:blur(12px)] [backdrop-filter:blur(12px)]">
                  {demo.category}
                </span>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 border-t border-white/65 bg-[#F5F0EB]/86 px-4 py-2.5 [-webkit-backdrop-filter:blur(20px)] [backdrop-filter:blur(20px)]">
                  <p className="truncate font-display text-[19px] font-semibold leading-tight text-[#1E1B18]">
                    {cleanTitle}
                  </p>
                  <p className="mt-0.5 truncate text-[11.5px] font-medium text-[#7D746A]">
                    Website &amp; Conversion Hub Example
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Catalog Link */}
      <div className="mt-10 flex justify-center px-5">
        <a
          href="#/demos"
          onClick={(event) => {
            event.preventDefault();
            onOpenAllDemos();
          }}
          className="apple-glass-pill inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[#1E1B18] hover:text-[#F5F0EB] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
        >
          <span>View All {DEMO_CATALOG.length} Website Hub Examples</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Interactive Live Preview Modal with Desktop/Mobile Toggle */}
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
