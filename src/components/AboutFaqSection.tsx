import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AtSign, ChevronDown, MapPin, Phone } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/kcgSiteData';
import { GlassCard } from './GlassCard';
import {
  AmbientGlassBubbles,
  EditorialReveal,
  HairlineDraw,
  KCG_EASE,
  SectionIndexHeader,
} from './MotionPrimitives';

export function AboutFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-20 sm:py-28 scroll-mt-20"
    >
      <AmbientGlassBubbles variant="about" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Meet Kris & Charlie's KCG Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <motion.figure
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: KCG_EASE }}
              className="glass-panel rounded-[28px] p-3"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[var(--bg-subtle)]">
                <img
                  src={SITE_CONFIG.founderPhotoSrc}
                  alt={`${SITE_CONFIG.founder}, Founder of ${SITE_CONFIG.name} in ${SITE_CONFIG.city}, Oregon`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_14%]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-3 pt-3.5 pb-1.5 text-xs">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {SITE_CONFIG.founder} · Founder
                </span>
                <span className="font-mono-num text-[var(--ink-muted)]">
                  Central Point, OR
                </span>
              </figcaption>
            </motion.figure>
          </div>

          <div className="lg:col-span-7">
            <SectionIndexHeader label="Who You Work With" className="mb-4" />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Plain-English honesty. Handshake trust.
              </h2>
            </EditorialReveal>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.72] text-[var(--ink-secondary)]">
              <p>
                <span className="font-semibold text-[var(--ink-primary)]">KCG Consulting</span>{' '}
                stands for <span className="font-semibold text-[var(--ink-primary)]">Kris &amp; Charlie Greer</span>.
                Founded in Central Point, Oregon — serving Southern Oregon and the Rogue Valley
                while expanding statewide — KCG reflects Mississippi roots, straight talk, and
                treating every local business owner like a neighbor.
              </p>
              <p>
                Whether we are training your team to save hours each week with practical AI or
                building a fast website that catches missed calls, you work directly with Kris from
                the first conversation onward.
              </p>
            </div>

            {/* 3 Frosted-Glass Local Info Cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <GlassCard variant="panel" className="p-4 sm:p-5">
                <MapPin className="h-4 w-4 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                <p className="mt-2.5 font-display text-[21px] font-semibold leading-tight text-[var(--ink-primary)]">
                  Central Point, OR
                </p>
                <p className="mt-1 text-[12.5px] text-[var(--ink-secondary)]">
                  Rogue Valley &amp; statewide.
                </p>
              </GlassCard>

              <GlassCard variant="panel" className="p-4 sm:p-5">
                <AtSign className="h-4 w-4 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                <p className="mt-2.5 font-display text-[21px] font-semibold leading-tight text-[var(--ink-primary)]">
                  @kcgconsultingor
                </p>
                <p className="mt-1 text-[12.5px] text-[var(--ink-secondary)]">
                  Practical tips for owners.
                </p>
              </GlassCard>

              <GlassCard variant="panel" className="p-4 sm:p-5">
                <Phone className="h-4 w-4 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                <p className="mt-2.5 font-display text-[21px] font-semibold leading-tight text-[var(--ink-primary)]">
                  Direct Line
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="mt-1 inline-flex items-center text-[12.5px] font-semibold font-mono-num text-[var(--accent-mocha-deep)] hover:underline whitespace-nowrap"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* Common Questions */}
        <div id="faq" className="mt-20 pt-16 scroll-mt-24">
          <HairlineDraw className="mb-14" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <SectionIndexHeader label="Common Questions" className="mb-4" />
              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] leading-[1.06] text-[var(--ink-primary)]">
                Straight answers before we talk.
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                Have something specific about your business? Text or call{' '}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-semibold text-[var(--accent-mocha-deep)] hover:underline font-mono-num whitespace-nowrap"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <GlassCard variant="panel" className="lg:col-span-8 p-2 sm:p-4">
              <dl className="divide-y divide-[var(--border-hairline)]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const answerId = `faq-answer-${idx}`;

                  return (
                    <div key={item.question} className="px-4 py-4 sm:px-5 sm:py-5">
                      <dt>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={answerId}
                          onClick={() => toggleItem(idx)}
                          className="w-full flex items-start justify-between gap-4 text-left py-1 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] group"
                        >
                          <span className="font-display text-[21px] sm:text-[23px] font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-mocha-deep)] t-surface">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`h-5 w-5 shrink-0 mt-1 text-[var(--stone-deep)] transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[var(--accent-mocha-deep)]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </dt>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.dd
                            id={answerId}
                            initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: KCG_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 pr-8 text-[14.5px] leading-[1.7] text-[var(--ink-secondary)]">
                              {item.answer}
                            </p>
                          </motion.dd>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </dl>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
