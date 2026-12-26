import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { DEMO_CATALOG, type DemoItem } from '../data/demos';
import { trackSiteEvent } from '../utils/siteLogic';
import { DemoViewerModal } from './DemoViewerModal';
import { SectionIndexHeader } from './MotionPrimitives';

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
 * Pure Scroll-Pinned 3D Cylindrical Carousel showcasing the 12 fictional live demos.
 * Cards are generously spaced around a wide cylinder (`radius >= cardW * 2.75`)
 * so adjacent front cards have ~100px+ of open breathing room and never touch.
 * Includes click arrows & counter so visitors of any age can step easily.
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
  const [stageSize, setStageSize] = useState({ width: 1080, height: 500 });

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
        height: Math.max(340, node.clientHeight),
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

    // Sized so adjacent cards on the front arc ALWAYS have generous open air (>100px on desktop)
    const cardW = clamp(width * 0.19, 175, 228);
    const radius = Math.max(cardW * 2.75, width * 0.56);
    const maxRotationDeg = ((total - 1) / total) * 360; // 330° across 12 demos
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
      const z = cosVal * radius - radius * 0.84;
      const y = Math.abs(sinVal) * 10; // Whisper-subtle horizon curve
      const ry = angleDeg;

      // Front arc stays crisp and interactive; back half gently fades so nothing crowds
      const frontNorm = clamp((cosVal + 0.15) / 1.15, 0, 1);
      const isInteractive = cosVal > 0.25;
      const scale = lerp(0.76, 1.04, frontNorm);
      const opacity = isInteractive
        ? lerp(0.68, 1, clamp((cosVal - 0.25) / 0.75, 0, 1))
        : lerp(0.08, 0.34, clamp((cosVal + 1) / 1.25, 0, 1));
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
      const stickyTop = stickyBox ? parseFloat(getComputedStyle(stickyBox).top) || 84 : 84;
      const stickyHeight = stickyBox ? stickyBox.offsetHeight : window.innerHeight - stickyTop;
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
    const stickyTop = stickyBox ? parseFloat(getComputedStyle(stickyBox).top) || 84 : 84;
    const stickyHeight = stickyBox ? stickyBox.offsetHeight : window.innerHeight - stickyTop;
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
      {/* Calm Header Row */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <SectionIndexHeader
            index="02"
            label={`Interactive Portfolio · ${DEMO_CATALOG.length} Fictional Demos`}
            className="mb-4"
          />
          <h2 className="type-heading text-[var(--ink-primary)]">
            Scroll the wheel to explore every live demo.
          </h2>
          <p className="mt-3 type-body text-[var(--ink-secondary)]">
            Browse all {DEMO_CATALOG.length} sample builds made for Southern Oregon industries.
            Scroll gently or use the arrows below, then click any site to preview both desktop and
            mobile views.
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
          <span>Full catalog</span>
          <ArrowUpRight className="h-4 w-4 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
        </a>
      </div>

      {/* Desktop Scroll-Pinned 3D Cylindrical Carousel */}
      {!isCompact && !reducedMotion ? (
        <div
          ref={runwayRef}
          className="relative mt-10 min-h-[340vh]"
          data-testid="afterscroll-demo-runway"
        >
          <div
            ref={stickyBoxRef}
            data-testid="afterscroll-demo-sticky"
            className="sticky top-[84px] flex h-[calc(100dvh-104px)] min-h-[min(520px,calc(100dvh-104px))] max-h-[820px] flex-col justify-between rounded-[30px] glass-panel viewfinder-corner p-5 sm:p-7 overflow-clip"
          >
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-tl" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-tr" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-bl" />
            <span aria-hidden="true" className="viewfinder-bracket viewfinder-bracket-br" />

            {/* Top Bar: Active Demo Readout + Previous / Next Click Arrows */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono-num text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--accent-mocha-deep)]">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(DEMO_CATALOG.length).padStart(2, '0')} · {activeDemoItem.category}
                </p>
                <p className="mt-0.5 truncate font-display text-2xl font-semibold leading-tight text-[var(--ink-primary)]">
                  {activeDemoItem.title}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => jumpToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous demo"
                  className="apple-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                >
                  <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToIndex(activeIndex + 1)}
                  disabled={activeIndex === DEMO_CATALOG.length - 1}
                  aria-label="Next demo"
                  className="apple-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-primary)] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                >
                  <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Pinned 3D Cylindrical Wheel Stage (NO overflow:hidden on preserve-3d layer) */}
            <div
              ref={stageRef}
              className="relative flex-1 w-full flex items-center justify-center my-4"
              style={{
                perspective: '1650px',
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
                    data-demo-index={index}
                    style={{
                      position: 'absolute',
                      transformStyle: 'preserve-3d',
                      backfaceVisibility: 'hidden',
                      willChange: 'transform, opacity',
                    }}
                    className="group rounded-[20px] border border-[var(--border-hairline)] bg-white/92 p-2.5 text-left shadow-[0_20px_44px_-22px_rgba(30,27,24,0.22),inset_0_1px_0_rgba(255,255,255,0.95)] hover:border-[var(--accent-mocha)] cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[var(--bg-subtle)]">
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
                      <span className="pointer-events-none absolute left-2 top-2 rounded-full border border-white/70 bg-[#F5F0EB]/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#1E1B18] backdrop-blur-md">
                        {demo.tier.replace(' Essential', '').replace(' Growth', '')}
                      </span>
                    </div>

                    <div className="px-1.5 pt-3 pb-1">
                      <p className="truncate font-display text-[17px] font-semibold leading-tight text-[var(--ink-primary)] group-hover:text-[var(--accent-mocha-deep)] t-surface">
                        {demo.title}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[var(--ink-muted)]">
                        {demo.category}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Scroll Progress Hairline */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-4">
              <div className="h-[1.5px] flex-1 max-w-[320px] overflow-hidden rounded-full bg-[var(--border-hairline)]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-[var(--accent-mocha)]"
                  style={{ transform: 'scaleX(0.04)' }}
                />
              </div>

              <span className="font-mono-num text-[11.5px] text-[var(--ink-muted)]">
                Scroll gently or use arrows · Click any card for Desktop / Mobile preview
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
              className="group glass-panel rounded-[20px] p-2.5 text-left hover:border-[var(--accent-mocha)] cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[13px] bg-[var(--bg-subtle)]">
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
                <span className="pointer-events-none absolute left-2 top-2 rounded-full border border-white/70 bg-[#F5F0EB]/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1E1B18] backdrop-blur-md">
                  {demo.tier.replace(' Essential', '').replace(' Growth', '')}
                </span>
              </div>
              <div className="px-1.5 pt-3 pb-1">
                <p className="font-display text-[19px] font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-mocha-deep)] t-surface">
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
          className="apple-glass-pill inline-flex h-12 items-center justify-center gap-2.5 rounded-full border-[#A89880] px-7 text-sm font-semibold text-[var(--ink-primary)] hover:bg-[#1E1B18] hover:text-[#F5F0EB] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
        >
          <span>View All {DEMO_CATALOG.length} Fictional Demos</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Live Preview Modal with Desktop/Mobile Toggle */}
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
