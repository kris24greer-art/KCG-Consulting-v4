import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { BEFORE_AFTER_CASES } from '../data/kcgSiteData';
import { LiveDemoCatalogSection } from './LiveDemoCatalogSection';
import {
  BUBBLE_SPRING,
  EditorialReveal,
  OpticalReveal,
  SectionIndexHeader,
  ViewfinderCorners,
} from './MotionPrimitives';

interface SelectedWorkSectionProps {
  onOpenAllDemos: () => void;
}

export function SelectedWorkSection({
  onOpenAllDemos,
}: SelectedWorkSectionProps) {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [sliderPct, setSliderPct] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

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
      className="relative overflow-hidden bg-[var(--bg-canvas)] text-[var(--ink-primary)] py-20 sm:py-28 t-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <SectionIndexHeader
              index="03"
              label="Selected Work"
              className="mb-4"
            />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Drag across to see the difference.
              </h2>
            </EditorialReveal>
          </div>

          {/* Bubbly Frosted-Glass Case Switcher */}
          <div
            role="tablist"
            aria-label="Choose transformation example"
            className="apple-glass-track inline-flex flex-wrap sm:flex-nowrap rounded-full p-1 gap-1"
          >
            {BEFORE_AFTER_CASES.map((item, idx) => {
              const isSelected = activeCaseIdx === idx;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCaseIdx(idx);
                    setSliderPct(50);
                  }}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0] ${
                    isSelected
                      ? 'text-[var(--btn-contrast-text)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-case-bubble"
                      transition={prefersReduced ? { duration: 0 } : BUBBLE_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--btn-contrast-bg)] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cubo Translucent Frosted Glass Before/After Bezel */}
        <OpticalReveal className="mt-10">
          <div className="apple-glass-card relative overflow-hidden rounded-[30px] p-2 sm:p-2.5 shadow-[var(--card-shadow)]">
            <ViewfinderCorners className="hidden sm:block opacity-50 z-20" />

            <div className="overflow-hidden rounded-[22px] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <div className="grid grid-cols-2 sm:grid-cols-3 items-center border-b border-[var(--border-hairline)] bg-[var(--bg-glass-track)] px-4 py-3 sm:px-6 gap-2">
                <button
                  type="button"
                  onClick={() => setSliderPct(92)}
                  className="inline-flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0] rounded-full"
                >
                  <span className="apple-glass-pill inline-flex items-center rounded-full px-3.5 py-1 text-xs font-semibold text-[var(--ink-primary)]">
                    Before
                  </span>
                  <span className="hidden sm:inline type-sm text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] t-surface">
                    Original site
                  </span>
                </button>

                <span className="hidden sm:block text-center text-xs font-medium text-[var(--ink-muted)]">
                  Drag handle to compare
                </span>

                <button
                  type="button"
                  onClick={() => setSliderPct(8)}
                  className="inline-flex items-center justify-end gap-2.5 text-right group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0] rounded-full"
                >
                  <span className="hidden sm:inline type-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface">
                    KCG redesign
                  </span>
                  <span className="apple-bubble-btn inline-flex items-center rounded-full bg-[var(--accent-copper-btn)] px-3.5 py-1 text-xs font-semibold text-white">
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
                className="relative aspect-[16/9] w-full overflow-hidden select-none touch-none cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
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
                  className="pointer-events-none absolute inset-y-0 z-30 w-[2px] bg-gradient-to-b from-[#E0633C] via-[#F4F7FA] to-[#3AA7D6] shadow-[0_0_16px_rgba(100,200,240,0.45)]"
                  style={{ left: `${sliderPct}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#0A0E12]/80 text-[#F4F7FA] shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_28px_rgba(0,0,0,0.5)] backdrop-blur-md">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[var(--border-hairline)] bg-[var(--bg-glass-track)] px-5 py-4 sm:px-6">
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
                    className="w-full accent-[#E0633C] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </OpticalReveal>

        <LiveDemoCatalogSection onOpenAllDemos={onOpenAllDemos} />
      </div>
    </section>
  );
}
