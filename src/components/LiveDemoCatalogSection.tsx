import { useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { DEMO_CATALOG, type DemoItem } from '../data/demos';
import { LIVE_DEMO_BUILDS } from '../data/kcgSiteData';
import { trackSiteEvent } from '../utils/siteLogic';
import { DemoViewerModal } from './DemoViewerModal';
import {
  EditorialReveal,
  GlassTiltCard,
  LIFT_SPRING,
  OpticalReveal,
} from './MotionPrimitives';

interface LiveDemoCatalogSectionProps {
  onOpenAllDemos: () => void;
}

export function LiveDemoCatalogSection({
  onOpenAllDemos,
}: LiveDemoCatalogSectionProps) {
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);
  const triggerElementRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const showcaseDemos: DemoItem[] = useMemo(
    () =>
      LIVE_DEMO_BUILDS.map((build) => ({
        id: build.id,
        title: build.title,
        category: build.niche,
        tier: build.tier,
        url: build.url,
        tagline: build.description,
        highlights: [build.niche, build.tier, 'Interactive live preview'],
        previewImage: build.imageSrc,
        featured: true,
      })),
    [],
  );

  const activeDemo = useMemo(
    () => showcaseDemos.find((item) => item.id === activeDemoId) ?? null,
    [activeDemoId, showcaseDemos],
  );

  const openPreview = (demo: DemoItem, triggerEl: HTMLElement | null) => {
    triggerElementRef.current = triggerEl;
    setActiveDemoId(demo.id);
    trackSiteEvent('demo_click', demo.title);
  };

  return (
    <div
      id="demos"
      className="mt-20 pt-16 border-t border-[var(--border-hairline)] scroll-mt-24"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="font-mono-num text-xs font-semibold text-[var(--accent-alpine-soft)]">
            Interactive Showcases
          </p>
          <EditorialReveal>
            <h3 className="mt-2 font-display text-3xl sm:text-[36px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] leading-tight">
              Tap through live builds
            </h3>
          </EditorialReveal>
          <p className="mt-2.5 type-body text-[var(--ink-secondary)]">
            Every build below is a working fictional demo crafted by KCG. Preview desktop or
            mobile layouts right here.
          </p>
        </div>

        <p className="text-xs font-mono-num text-[var(--ink-muted)] shrink-0">
          {DEMO_CATALOG.length} builds in full catalog
        </p>
      </div>

      {/* 3 Orbital Frosted Apple-Glass Showcase Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 items-stretch">
        {showcaseDemos.map((demo, idx) => (
          <OpticalReveal key={demo.id} delay={idx * 0.08} className="flex">
            <GlassTiltCard
              accent={idx % 2 === 0 ? 'copper' : 'alpine'}
              className="group rounded-[26px] p-2.5 flex flex-col justify-between w-full hover:border-[var(--border-glass-hover)]"
            >
              <div>
                <button
                  type="button"
                  onClick={(event) => openPreview(demo, event.currentTarget)}
                  aria-label={`Open live preview for ${demo.title}`}
                  className="block w-full aspect-[4/3] overflow-hidden rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
                >
                  {demo.previewImage && (
                    <img
                      src={demo.previewImage}
                      alt={`${demo.title} live website showcase`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  )}
                </button>

                <div className="px-2.5 pt-4 pb-2">
                  <p className="text-xs font-medium text-[var(--ink-muted)]">
                    <span>{demo.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="text-[var(--accent-ink)] font-semibold">{demo.tier}</span>
                  </p>

                  <h4 className="mt-1.5 font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] leading-snug">
                    {demo.title}
                  </h4>

                  <p className="mt-2 type-sm text-[var(--ink-secondary)]">
                    {demo.tagline}
                  </p>
                </div>
              </div>

              <div className="mt-4 px-2.5 pb-2 pt-3 border-t border-[var(--border-hairline)] flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={(event) => openPreview(demo, event.currentTarget)}
                  className="apple-bubble-btn glass-sheen inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[var(--accent-copper-btn)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-copper-hover)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
                >
                  Live Preview
                </button>

                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${demo.title} in a new tab`}
                  onClick={() => trackSiteEvent('demo_click', `${demo.title} (external)`)}
                  className="apple-glass-pill inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--ink-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </GlassTiltCard>
          </OpticalReveal>
        ))}
      </div>

      {/* Frosted Glass-Pill CTA to Full #/demos Catalog Viewer */}
      <div className="mt-11 flex justify-center">
        <motion.a
          href="#/demos"
          onClick={(event) => {
            event.preventDefault();
            onOpenAllDemos();
          }}
          whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
          whileTap={prefersReduced ? undefined : { scale: 0.98 }}
          transition={LIFT_SPRING}
          className="apple-glass-pill glass-sheen inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-sm font-semibold text-[var(--ink-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
        >
          <span>Explore All {DEMO_CATALOG.length} Live Builds</span>
          <ArrowRight className="h-4 w-4 text-[var(--accent-alpine-bright)]" aria-hidden="true" />
        </motion.a>
      </div>

      <DemoViewerModal
        demo={activeDemo}
        demos={showcaseDemos}
        onSelectDemo={(nextId) => setActiveDemoId(nextId)}
        onClose={() => setActiveDemoId(null)}
        returnFocusTo={triggerElementRef.current}
      />
    </div>
  );
}
