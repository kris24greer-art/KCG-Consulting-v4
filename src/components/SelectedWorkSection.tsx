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
  KCG_EASE,
  SectionIndexHeader,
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
      className="bg-[var(--bg-surface)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28 t-surface"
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

          {/* Sliding Glass-Bubble Case Switcher */}
          <div
            role="tablist"
            aria-label="Choose transformation example"
            className="inline-flex flex-wrap sm:flex-nowrap rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1 gap-1 shadow-[inset_0_1px_2px_rgba(24,24,27,0.04)]"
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
                  className={`relative rounded-full px-4 py-2 text-[13.5px] font-semibold whitespace-nowrap t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                    isSelected
                      ? 'text-[var(--btn-contrast-text)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-case-bubble"
                      transition={BUBBLE_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[var(--btn-contrast-bg)] shadow-[0_8px_20px_-10px_rgba(24,24,27,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Framed Editorial Before/After Showcase */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.65, ease: KCG_EASE }}
          className="mt-10 overflow-hidden rounded-[26px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-[var(--card-shadow)]"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 items-center border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 sm:px-6 gap-2">
            <button
              type="button"
              onClick={() => setSliderPct(92)}
              className="inline-flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded"
            >
              <span className="inline-flex items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] group-hover:border-[var(--border-strong)] t-surface">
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
              className="inline-flex items-center justify-end gap-2.5 text-right group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded"
            >
              <span className="hidden sm:inline type-sm font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface">
                KCG redesign
              </span>
              <span className="inline-flex items-center rounded-full bg-[var(--btn-contrast-bg)] px-3 py-1 text-xs font-semibold text-[var(--btn-contrast-text)] group-hover:bg-[#A84E22] group-hover:text-white t-surface">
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
              className="pointer-events-none absolute inset-y-0 z-30 w-[2px] bg-[#18181B] shadow-[0_0_14px_rgba(24,24,27,0.45)]"
              style={{ left: `${sliderPct}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#C25E2C] bg-[#18181B]/95 text-[#F8F6F1] shadow-lg backdrop-blur-sm">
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
        </motion.div>

        <LiveDemoCatalogSection onOpenAllDemos={onOpenAllDemos} />
      </div>
    </section>
  );
}
