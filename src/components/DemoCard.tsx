import { ExternalLink } from 'lucide-react';
import type { DemoItem } from '../data/demos';
import { trackSiteEvent } from '../utils/siteLogic';
import { GlassTiltCard } from './MotionPrimitives';

interface DemoCardProps {
  demo: DemoItem;
  headingLevel?: 'h2' | 'h4';
  onOpenPreview: (demo: DemoItem, triggerEl: HTMLElement | null) => void;
}

export function DemoCard({
  demo,
  headingLevel = 'h4',
  onOpenPreview,
}: DemoCardProps) {
  const HeadingTag = headingLevel;

  return (
    <GlassTiltCard
      accent={demo.tier === 'Tier 2 Growth' ? 'copper' : 'alpine'}
      maxTilt={3.5}
      className="group flex min-h-[305px] flex-col justify-between rounded-[24px] p-2 hover:border-[var(--border-glass-hover)]"
    >
      <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-[18px] bg-[#0E1318]">
        {demo.previewImage && (
          <img
            src={demo.previewImage}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full object-contain object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0E12]/12 via-[#0A0E12]/72 via-[48%] to-[#0A0E12] to-[82%]"
        />

        <div className="relative z-10 p-4 pb-0">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-[#0A0E12]/72 px-3 py-1 text-[11px] font-medium text-[#F4F7FA] backdrop-blur-md">
            {demo.category} · {demo.tier}
          </span>
        </div>

        <div className="relative z-10 mt-24 flex flex-col p-5 pt-6">
          <HeadingTag className="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#F4F7FA]">
            {demo.title}
          </HeadingTag>

          <p className="mt-1.5 type-sm text-[#DCE5EE] line-clamp-2">
            {demo.tagline}
          </p>

          <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-white/15">
            <button
              type="button"
              onClick={(event) => onOpenPreview(demo, event.currentTarget)}
              className="apple-bubble-btn glass-sheen inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#C45328] px-4 text-xs font-semibold text-white hover:bg-[#A84520] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
            >
              Live Preview
            </button>

            <a
              href={demo.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${demo.title} in a new tab`}
              onClick={() => trackSiteEvent('demo_click', `${demo.title} (external)`)}
              className="apple-glass-pill inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#F4F7FA] !bg-[#0A0E12]/65 !border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </GlassTiltCard>
  );
}
