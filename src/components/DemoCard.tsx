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
    <article className="group flex flex-col justify-between overflow-hidden rounded-[22px] glass-panel p-2.5 hover:border-[var(--accent-mocha)] t-surface">
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[15px] bg-[var(--bg-subtle)]">
          {demo.previewImage && (
            <img
              src={demo.previewImage}
              alt={`${demo.title} preview`}
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full border border-white/75 bg-[#F5F0EB]/92 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1E1B18] backdrop-blur-md">
            {demo.category} · {demo.tier}
          </span>
        </div>

        <div className="px-2 pt-3.5 pb-1">
          <HeadingTag className="font-display text-[22px] font-semibold leading-snug tracking-[-0.015em] text-[var(--ink-primary)]">
            {demo.title}
          </HeadingTag>

          <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
            {demo.tagline}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 px-2 pb-1.5 pt-3.5 border-t border-[var(--border-hairline)]">
        <button
          type="button"
          onClick={(event) => onOpenPreview(demo, event.currentTarget)}
          className="glass-sheen inline-flex h-10 flex-1 items-center justify-center rounded-full bg-[#1E1B18] px-4 text-xs font-semibold text-[#F5F0EB] hover:bg-[#342F2A] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
        >
          Live Preview
        </button>

        <a
          href={demo.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${demo.title} in a new tab`}
          onClick={() => trackSiteEvent('demo_click', `${demo.title} (external)`)}
          className="apple-glass-pill inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[#A89880] text-[#1E1B18] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
