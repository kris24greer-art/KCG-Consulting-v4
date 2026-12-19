import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, Moon, SlidersHorizontal, Sun } from 'lucide-react';
import { DEMO_CATALOG, type DemoItem } from '../data/demos';
import { SITE_CONFIG, type ThemeMode } from '../data/kcgSiteData';
import {
  filterDemos,
  getCategoryPills,
  TIER_FILTER_OPTIONS,
  type DemoTierFilter,
} from '../utils/demoCatalog';
import { trackSiteEvent } from '../utils/siteLogic';
import { BrandMark } from './BrandMark';
import { DemoCard } from './DemoCard';
import { DemoViewerModal } from './DemoViewerModal';

interface DemosPageViewProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBackHome: (scrollToContact?: boolean) => void;
}

export function DemosPageView({
  theme,
  onToggleTheme,
  onBackHome,
}: DemosPageViewProps) {
  const [selectedField, setSelectedField] = useState<string>('All');
  const [selectedTier, setSelectedTier] = useState<DemoTierFilter>('all');
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const fieldPills = useMemo(() => getCategoryPills(DEMO_CATALOG), []);

  const visibleDemos = useMemo(
    () => filterDemos(DEMO_CATALOG, selectedField, selectedTier),
    [selectedField, selectedTier],
  );

  const activeDemo = useMemo(
    () => DEMO_CATALOG.find((item) => item.id === activeDemoId) ?? null,
    [activeDemoId],
  );

  const openPreview = (demo: DemoItem, triggerEl: HTMLElement | null) => {
    triggerElementRef.current = triggerEl;
    setActiveDemoId(demo.id);
    trackSiteEvent('demo_click', demo.title);
  };

  const resetToAll = () => {
    setSelectedField('All');
    setSelectedTier('all');
  };

  const hasActiveFilters = selectedField !== 'All' || selectedTier !== 'all';
  const activeTierLabel =
    TIER_FILTER_OPTIONS.find((opt) => opt.value === selectedTier)?.label ?? 'All Tiers';
  const activeFilterSummary = [
    selectedField !== 'All' ? selectedField : null,
    selectedTier !== 'all' ? activeTierLabel : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)] t-surface">
      {/* Calm Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onBackHome(false)}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to KCG</span>
            </button>

            <div className="hidden sm:block h-5 w-[1px] bg-[var(--border-hairline)]" />

            <button
              type="button"
              onClick={() => onBackHome(false)}
              aria-label="KCG Consulting Home"
              className="hidden sm:inline-flex items-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded"
            >
              <BrandMark
                className="h-7 w-7"
                variant={theme === 'dark' ? 'dark' : 'light'}
              />
              <span className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                {SITE_CONFIG.name}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onBackHome(true)}
              className="inline-flex h-9 items-center justify-center rounded-md bg-[#A84E22] px-4 text-xs font-semibold text-white hover:bg-[#8C3F1B] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
            >
              Get Free Concept
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        {/* Centered Calm Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            KCG Consulting · Demo Library
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
            Live Local Demos
          </h1>
          <p className="mt-3 type-body text-[var(--ink-secondary)]">
            Browse every live site, or pick a business type and tier below to jump straight to what you need.
          </p>
        </div>

        {/* Calm Collapsed Filter Toggle + Collapsible Settings Panel */}
        <div className="mt-8 flex flex-col items-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="demo-filters-panel"
              onClick={() => setFiltersOpen((prev) => !prev)}
              className={`inline-flex h-10 items-center gap-2 rounded-full border px-5 text-xs font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                filtersOpen || hasActiveFilters
                  ? 'border-[var(--border-strong)] bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Filter &amp; Tier</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  filtersOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <span className="text-xs text-[var(--ink-muted)] tabular">
              Showing {visibleDemos.length}{' '}
              {visibleDemos.length === 1 ? 'demo' : 'demos'}
              {activeFilterSummary ? ` · ${activeFilterSummary}` : ''}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetToAll}
                className="text-xs font-semibold text-[var(--accent-ink)] underline underline-offset-4 hover:opacity-80 t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded"
              >
                Reset
              </button>
            )}
          </div>

          {filtersOpen && (
            <div
              id="demo-filters-panel"
              className="mt-4 flex w-full max-w-4xl flex-col items-center gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-[var(--card-shadow-sm)]"
            >
              <div className="flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Business Type
                </span>
                <div
                  role="group"
                  aria-label="Filter demos by field"
                  className="flex flex-wrap items-center justify-center gap-2"
                >
                  {fieldPills.map((pill) => {
                    const isActive = selectedField === pill.label;
                    return (
                      <button
                        key={pill.label}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setSelectedField(pill.label)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                          isActive
                            ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                            : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {pill.label} ({pill.count})
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="h-[1px] w-full max-w-md bg-[var(--border-hairline)]" />

              <div className="flex flex-col items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Plan Tier
                </span>
                <div
                  role="group"
                  aria-label="Filter demos by tier"
                  className="inline-flex flex-wrap items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1 gap-0.5"
                >
                  {TIER_FILTER_OPTIONS.map((option) => {
                    const isActive = selectedTier === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setSelectedTier(option.value)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                          isActive
                            ? 'bg-[#A84E22] text-white'
                            : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Clean Card Grid or Friendly Empty State */}
        {visibleDemos.length === 0 ? (
          <div className="mx-auto mt-10 max-w-lg rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-12 text-center">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              {selectedTier === '3'
                ? 'Tier 3 builds are custom-quoted'
                : 'No demos match that selection yet'}
            </h2>
            <p className="mt-2 type-sm text-[var(--ink-secondary)]">
              {selectedTier === '3'
                ? 'Every Tier 3 project is custom-built for multi-location or high-volume teams. You can browse Tier 1 and Tier 2 demos, or ask for a free custom concept.'
                : 'Try switching back to All Tiers or All fields to view every live demo.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetToAll}
                className="inline-flex h-10 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--btn-contrast-bg)] hover:text-[var(--btn-contrast-text)] t-surface cursor-pointer"
              >
                Show All Demos
              </button>
              {selectedTier === '3' && (
                <button
                  type="button"
                  onClick={() => onBackHome(true)}
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[#A84E22] px-5 text-xs font-semibold text-white hover:bg-[#8C3F1B] t-surface cursor-pointer"
                >
                  Request Custom Concept
                </button>
              )}
            </div>
          </div>
        ) : (
          <div
            className={`mt-10 grid grid-cols-1 gap-6 items-stretch ${
              visibleDemos.length === 1
                ? 'mx-auto max-w-md'
                : visibleDemos.length === 2
                  ? 'mx-auto max-w-3xl md:grid-cols-2'
                  : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {visibleDemos.map((demo) => (
              <DemoCard
                key={demo.id}
                demo={demo}
                headingLevel="h2"
                onOpenPreview={openPreview}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onBackHome(false)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-ink)] t-surface cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to KCG Consulting</span>
          </button>
          <p className="text-xs text-[var(--ink-muted)]">
            Every demo is tailored to your colors, copy, and local service area.
          </p>
        </div>
      </footer>

      <DemoViewerModal
        demo={activeDemo}
        demos={visibleDemos}
        onSelectDemo={(nextId) => setActiveDemoId(nextId)}
        onClose={() => setActiveDemoId(null)}
        returnFocusTo={triggerElementRef.current}
      />
    </div>
  );
}
