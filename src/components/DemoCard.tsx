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
    <article className="group flex flex-col justify-between overflow-hidden rounded-[24px] glass-panel hover:border-white/80 t-surface">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)]">
        {demo.previewImage && (
          <img
            src={demo.previewImage}
            alt={`${demo.title} preview`}
            width={960}
            height={600}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        )}
        <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/70 bg-[rgba(18,16,15,0.52)] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#F0ECE6] backdrop-blur-md">
          {demo.category} · {demo.tier}
        </span>
      </div>

      <div className="p-5 flex flex-1 flex-col justify-between">
        <div>
          <HeadingTag className="font-display text-[22px] font-semibold leading-snug tracking-[-0.015em] text-[var(--ink-primary)]">
            {demo.title}
          </HeadingTag>
          <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
            {demo.tagline}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2 pt-3.5 border-t border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={(event) => onOpenPreview(demo, event.currentTarget)}
            className="glass-sheen inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#D4B483] px-4 text-xs font-semibold text-[#0F0E0D] hover:bg-[#E3C79A] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
          >
            Live Preview
          </button>

          <a
            href={demo.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${demo.title} in a new tab`}
            onClick={() => trackSiteEvent('demo_click', `${demo.title} (external)`)}
            className="apple-glass-pill inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#F0ECE6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
