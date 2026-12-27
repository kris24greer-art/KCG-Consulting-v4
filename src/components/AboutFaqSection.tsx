import { useState } from 'react';
import { ChevronDown, MapPin, ShieldCheck, Users } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/kcgSiteData';
import { GlassCard } from './GlassCard';
import { EditorialReveal, SectionIndexHeader } from './MotionPrimitives';

export function AboutFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--bg-surface)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Local Human Trust + Founder Intro */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <GlassCard variant="panel" className="p-6 sm:p-7">
              <div className="flex items-center gap-4">
                <img
                  src={SITE_CONFIG.founderPhotoSrc}
                  alt="Kris Greer, Founder of KCG Consulting in Central Point, Oregon"
                  width={76}
                  height={76}
                  loading="lazy"
                  className="h-[76px] w-[76px] rounded-full object-cover border border-white/80 shadow-sm shrink-0"
                />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                    Local Partner · Central Point, OR
                  </p>
                  <h3 className="mt-1 font-display text-[1.7rem] font-medium leading-tight text-[var(--ink-primary)]">
                    {SITE_CONFIG.founder}
                  </h3>
                  <p className="text-[13px] text-[var(--ink-secondary)]">
                    Founder, {SITE_CONFIG.name}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                Based in Central Point and serving Southern Oregon and small businesses statewide.
                Plain-English honesty, hands-on training in your actual office, and real support when
                you pick up the phone.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-[var(--border-hairline)] text-[12px] text-[var(--ink-secondary)]">
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-mocha)] shrink-0" aria-hidden="true" />
                  <span>Rogue Valley &amp; OR</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-[var(--accent-mocha)] shrink-0" aria-hidden="true" />
                  <span>2–20+ Active Seats</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-mocha)] shrink-0" aria-hidden="true" />
                  <span>100% Ownership</span>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Semantic HTML FAQ Accordion */}
          <div className="lg:col-span-7">
            <SectionIndexHeader label="Common Questions" className="mb-4" />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Straight answers before we ever sit down for coffee.
              </h2>
            </EditorialReveal>

            <div className="mt-7 space-y-3">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <GlassCard key={item.question} variant="panel" className="overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                    >
                      <span className="font-display text-[1.3rem] font-medium leading-snug text-[var(--ink-primary)]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[var(--accent-mocha)] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`px-5 sm:px-6 text-[14.5px] leading-relaxed text-[var(--ink-secondary)] ${
                        isOpen ? 'pb-5 sm:pb-6 block' : 'sr-only'
                      }`}
                    >
                      {item.answer}
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
