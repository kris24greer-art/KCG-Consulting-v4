import { useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { DEMO_CATALOG, type DemoItem } from '../data/demos';
import { SITE_CONFIG, type ThemeMode } from '../data/kcgSiteData';
import { filterDemos, getCategoryPills } from '../utils/demoCatalog';
import { trackSiteEvent } from '../utils/siteLogic';
import { BrandMark } from './BrandMark';
import { DemoCard } from './DemoCard';
import { DemoViewerModal } from './DemoViewerModal';
import { MountainRidgeContours } from './MountainRidgeContours';

interface DemosPageViewProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBackHome: (scrollToContact?: boolean) => void;
}

export function DemosPageView({ onBackHome }: DemosPageViewProps) {
  const [selectedField, setSelectedField] = useState<string>('All');
  const [hoveredField, setHoveredField] = useState<string | null>(null);
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const fieldPills = useMemo(() => getCategoryPills(DEMO_CATALOG), []);
  const highlightedField = hoveredField ?? selectedField;

  const visibleDemos = useMemo(
    () => filterDemos(DEMO_CATALOG, selectedField, 'all'),
    [selectedField],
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

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-canvas)] topo-surface text-[var(--ink-primary)] t-surface">
      {/* Floating Translucent Frosted-Glass Top Navigation Bar */}
      <div className="sticky top-0 z-30 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <header className="pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full glass-nav px-3.5 sm:px-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onBackHome(false)}
              className="apple-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sand)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to KCG</span>
            </button>

            <div className="hidden sm:block h-4 w-[1px] bg-[var(--border-hairline)]" />

            <button
              type="button"
              onClick={() => onBackHome(false)}
              aria-label="KCG Consulting Home"
              className="hidden sm:inline-flex items-center gap-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sand)] rounded-full"
            >
              <BrandMark />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.phoneHref}
              className="hidden md:inline tabular text-[13px] font-medium text-[#B9AFA3] hover:text-[#F0ECE6] t-surface"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onBackHome(true)}
              className="glass-sheen inline-flex h-9 items-center justify-center rounded-full bg-[#D4B483] px-4 text-xs font-semibold text-[#0F0E0D] hover:bg-[#E3C79A] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0ECE6]"
            >
              Discovery Coffee
            </button>
          </div>
        </header>
      </div>

      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-5 py-14 sm:px-8 sm:py-20">
        {/* Clean Editorial Header — Zero Tier Labels */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.025em] text-[var(--ink-primary)]">
            Example Website &amp; Conversion Hubs.
          </h1>
          <p className="mt-3 type-body text-[var(--ink-secondary)]">
            Explore {DEMO_CATALOG.length} distinct fictional live sites built to plug directly into
            your Core AI workflows ($750 one-time build + $149/mo flat).
          </p>
        </div>

        {/* Interactive Category Menu with Bouncy Frosted Glass Bubble */}
        <div className="mt-9 flex flex-col items-center gap-3">
          <div
            role="tablist"
            aria-label="Filter examples by industry"
            onMouseLeave={() => setHoveredField(null)}
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full apple-glass-track p-1.5"
          >
            {fieldPills.map((pill) => {
              const isSelected = selectedField === pill.label;
              const isBubbleTarget = highlightedField === pill.label;
              return (
                <button
                  key={pill.label}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHoveredField(pill.label)}
                  onFocus={() => setHoveredField(pill.label)}
                  onBlur={() => setHoveredField(null)}
                  onClick={() => setSelectedField(pill.label)}
                  className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium whitespace-nowrap cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sand)] ${
                    isBubbleTarget
                      ? 'text-[#F0ECE6]'
                      : 'text-[#B9AFA3] hover:text-[#F0ECE6]'
                  }`}
                >
                  {isBubbleTarget && (
                    <motion.span
                      layoutId="demos-category-bubble"
                      transition={{ type: 'spring', stiffness: 360, damping: 22, mass: 0.75 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[rgba(240,236,230,0.14)] border border-[rgba(212,180,131,0.42)] [-webkit-backdrop-filter:blur(14px)_saturate(170%)] [backdrop-filter:blur(14px)_saturate(170%)] shadow-[inset_0_1px_1px_rgba(255,252,246,0.34),0_6px_18px_-6px_rgba(212,180,131,0.28)]"
                    />
                  )}
                  <span>
                    {pill.label}{' '}
                    <span className="tabular opacity-70">({pill.count})</span>
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-[13px] text-[var(--ink-muted)] tabular">
            Showing {visibleDemos.length} {visibleDemos.length === 1 ? 'example' : 'examples'}
            {selectedField !== 'All' ? ` in ${selectedField}` : ''}
          </span>
        </div>

        {/* Example Cards Grid */}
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
      </main>

      <footer className="relative overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--footer-bg)] py-8">
        <MountainRidgeContours
          variant="footer"
          className="absolute inset-x-0 bottom-0 z-0 h-12 opacity-60"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[var(--footer-muted)]">
          <p>© 2026 {SITE_CONFIG.name} · Central Point, OR</p>
          <p>All examples are fictional concept builds showcasing Website &amp; Conversion Hubs.</p>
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
