import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_CASES, LIVE_DEMO_BUILDS } from '../data/kcgSiteData';
import { trackSiteEvent } from '../utils/siteLogic';

export function SelectedWorkSection() {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [sliderPct, setSliderPct] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const activeCase = BEFORE_AFTER_CASES[activeCaseIdx];

  const updatePosition = useCallback((clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPct(Math.max(4, Math.min(96, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updatePosition(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      updatePosition(event.clientX);
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      event.currentTarget.releasePointerCapture(event.pointerId);
      setIsDragging(false);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSliderPct((prev) => Math.max(4, prev - 4));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSliderPct((prev) => Math.min(96, prev + 4));
    }
  };

  return (
    <section
      id="work"
      className="bg-[var(--bg-surface)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28 t-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 bg-[#C25E2C] shrink-0"
              />
              <p className="type-sm font-medium text-[var(--ink-secondary)]">
                Selected Work
              </p>
            </div>
            <h2 className="type-heading text-[var(--ink-primary)]">
              Drag across to see the difference.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose transformation example"
            className="grid grid-cols-1 sm:inline-flex rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1 gap-1"
          >
            {BEFORE_AFTER_CASES.map((item, idx) => (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={activeCaseIdx === idx}
                onClick={() => {
                  setActiveCaseIdx(idx);
                  setSliderPct(50);
                }}
                className={`rounded px-4 py-2 type-sm font-medium text-left sm:text-center whitespace-nowrap t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                  activeCaseIdx === idx
                    ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 items-center border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6 gap-2">
            <button
              type="button"
              onClick={() => setSliderPct(92)}
              className="inline-flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded"
            >
              <span className="inline-flex items-center rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)] group-hover:border-[var(--border-strong)] t-surface">
                Before
              </span>
              <span className="hidden sm:inline type-sm text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] t-surface">
                Original site
              </span>
            </button>

            <span className="hidden sm:block text-center text-xs font-medium text-[var(--ink-muted)]">
              Drag to compare
            </span>

            <button
              type="button"
              onClick={() => setSliderPct(8)}
              className="inline-flex items-center justify-end gap-2.5 text-right group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded"
            >
              <span className="hidden sm:inline type-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface">
                KCG redesign
              </span>
              <span className="inline-flex items-center rounded bg-[var(--btn-contrast-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--btn-contrast-text)] group-hover:bg-[#C25E2C] group-hover:text-white t-surface">
                After
              </span>
            </button>
          </div>

          <div
            ref={stageRef}
            role="slider"
            tabIndex={0}
            aria-label={`Before and after comparison for ${activeCase.title}`}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPct)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative aspect-[16/9] w-full overflow-hidden select-none touch-none cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
          >
            {BEFORE_AFTER_CASES.map((item, idx) => {
              const isActive = idx === activeCaseIdx;
              return (
                <div
                  key={item.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 t-surface ${
                    isActive
                      ? 'opacity-100 z-10'
                      : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={item.afterSrc}
                    alt={item.afterAlt}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
                  >
                    <img
                      src={item.beforeSrc}
                      alt={item.beforeAlt}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-30 w-[2px] bg-[#18181B] shadow-[0_0_12px_rgba(24,24,27,0.45)]"
              style={{ left: `${sliderPct}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#C25E2C] bg-[#18181B] text-[#F8F6F1] shadow-lg">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-4 sm:px-6">
            <p className="type-sm text-[var(--ink-secondary)]">{activeCase.caption}</p>
            <div className="flex items-center gap-3 sm:w-48 shrink-0">
              <label
                htmlFor="ba-range"
                className="text-xs font-medium text-[var(--ink-secondary)]"
              >
                Slide
              </label>
              <input
                id="ba-range"
                type="range"
                min={4}
                max={96}
                value={Math.round(sliderPct)}
                onChange={(event) => setSliderPct(Number(event.target.value))}
                className="w-full accent-[#C25E2C] cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="mt-20 pt-14 border-t border-[var(--border-hairline)]">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
              Explore live builds
            </h3>
            <span className="type-sm text-[var(--ink-secondary)]">
              Tailored aesthetics built for each industry
            </span>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {LIVE_DEMO_BUILDS.map((build) => (
              <a
                key={build.id}
                href={build.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSiteEvent('demo_click', build.title)}
                className="group flex flex-col rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden hover:border-[var(--border-strong)] t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)] border-b border-[var(--border-hairline)]">
                  <img
                    src={build.imageSrc}
                    alt={build.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top group-hover:scale-[1.03] t-transform"
                  />
                </div>
                <div className="p-5 flex flex-1 flex-col bg-[var(--bg-surface)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      {build.niche}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--ink-secondary)] group-hover:text-[var(--accent-ink)] t-surface"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface">
                    {build.title}
                  </h4>
                  <p className="mt-1.5 type-sm text-[var(--ink-secondary)]">
                    {build.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
