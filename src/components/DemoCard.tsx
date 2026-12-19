import { ExternalLink } from 'lucide-react';
import type { DemoItem } from '../data/demos';
import { trackSiteEvent } from '../utils/siteLogic';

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
    <article className="group relative flex min-h-[305px] flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#18181B] shadow-[var(--card-shadow-sm)] hover:border-[#C25E2C] t-surface">
      {/* Edge-to-edge 4:3 WebP landing page background (full width fits cleanly with zero horizontal zoom/crop) */}
      {demo.previewImage && (
        <img
          src={demo.previewImage}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full object-contain object-top transition-opacity duration-300 group-hover:opacity-95"
        />
      )}

      {/* Smooth Deep Graphite Charcoal scrim: clear landing page above, high-contrast dark fade behind text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#18181B]/15 via-[#18181B]/72 via-[48%] to-[#18181B] to-[80%] transition-colors duration-300 group-hover:from-[#18181B]/5"
      />

      {/* Subtle category & tier label in top corner */}
      <div className="relative z-10 p-4 pb-0">
        <span className="inline-flex items-center rounded-full border border-white/15 bg-[#18181B]/85 px-2.5 py-1 text-[11px] font-medium tracking-[0.01em] text-[#F8F6F1] backdrop-blur-sm">
          {demo.category} · {demo.tier}
        </span>
      </div>

      {/* Text & actions sitting cleanly over the lower half of the landing page */}
      <div className="relative z-10 mt-24 flex flex-col p-5 pt-6 sm:p-6 sm:pt-7">
        <HeadingTag className="font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#F8F6F1] drop-shadow-[0_1px_2px_rgba(0,0,0,0.55)]">
          {demo.title}
        </HeadingTag>

        <p className="mt-1.5 type-sm text-[#E5E0D8] line-clamp-2">
          {demo.tagline}
        </p>

        <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-white/15">
          <button
            type="button"
            onClick={(event) => onOpenPreview(demo, event.currentTarget)}
            className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-[#C25E2C] px-4 text-xs font-semibold text-white hover:bg-[#A84E22] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F6F1]"
          >
            Live Preview
          </button>

          <a
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${demo.title} in a new tab`}
            onClick={() => trackSiteEvent('demo_click', `${demo.title} (external)`)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/25 bg-[#18181B]/75 text-[#F8F6F1] hover:border-white/60 hover:bg-[#18181B] t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F6F1]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
