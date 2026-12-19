import { useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DEMO_CATALOG, type DemoItem } from '../data/demos';
import { getFeaturedDemos } from '../utils/demoCatalog';
import { trackSiteEvent } from '../utils/siteLogic';
import { DemoCard } from './DemoCard';
import { DemoViewerModal } from './DemoViewerModal';

interface LiveDemoCatalogSectionProps {
  onOpenAllDemos: () => void;
}

export function LiveDemoCatalogSection({
  onOpenAllDemos,
}: LiveDemoCatalogSectionProps) {
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const featuredDemos = useMemo(() => getFeaturedDemos(DEMO_CATALOG, 3), []);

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
    <div
      id="demos"
      className="mt-20 pt-14 border-t border-[var(--border-hairline)] scroll-mt-24"
    >
      <div className="max-w-xl">
        <div className="flex items-center gap-3 mb-3">
          <span
            aria-hidden="true"
            className="h-[2px] w-6 bg-[#C25E2C] shrink-0"
          />
          <p className="type-sm font-medium text-[var(--ink-secondary)]">
            Interactive Previews
          </p>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          Live Local Demos
        </h3>
        <p className="mt-2.5 type-body text-[var(--ink-secondary)]">
          Click any build below to explore a live site on desktop or mobile—ready to tailor for your business.
        </p>
      </div>

      {/* 3 Featured Cards in One Clean Row */}
      <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
        {featuredDemos.map((demo) => (
          <DemoCard
            key={demo.id}
            demo={demo}
            headingLevel="h4"
            onOpenPreview={openPreview}
          />
        ))}
      </div>

      {/* One Primary CTA Button to Dedicated /demos View */}
      <div className="mt-10 flex justify-center">
        <a
          href="#/demos"
          onClick={(event) => {
            event.preventDefault();
            onOpenAllDemos();
          }}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-md bg-[var(--btn-contrast-bg)] px-7 type-sm font-semibold text-[var(--btn-contrast-text)] hover:bg-[#A84E22] hover:text-white t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
        >
          <span>Explore All {DEMO_CATALOG.length} Demos</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <DemoViewerModal
        demo={activeDemo}
        demos={featuredDemos}
        onSelectDemo={(nextId) => setActiveDemoId(nextId)}
        onClose={() => setActiveDemoId(null)}
        returnFocusTo={triggerElementRef.current}
      />
    </div>
  );
}
