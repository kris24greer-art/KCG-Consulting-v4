import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Phone } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/kcgSiteData';
import { GlassCard } from './GlassCard';
import {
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
      className="bg-[var(--bg-canvas)] border-b border-[var(--border-hairline)] py-20 sm:py-28 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Meet Kris & Charlie's KCG Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <motion.figure
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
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
            <SectionIndexHeader
              index="04"
              label="Who You Work With"
              className="mb-4"
            />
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
                while expanding statewide — KCG was built on Mississippi roots, plain-English
                honesty, and treating every local business owner like a neighbor.
              </p>
              <p>
                We aren&apos;t a loud agency full of buzzwords or high-pressure pitches. Whether we
                are training your crew to save hours each week with practical AI or building a fast
                website that catches missed calls, you work directly with Kris from the first
                conversation onward.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Central Point, OR
                </p>
                <p className="mt-1 text-[13px] text-[var(--ink-secondary)]">
                  Southern Oregon roots, serving statewide.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  @kcgconsultingor
                </p>
                <p className="mt-1 text-[13px] text-[var(--ink-secondary)]">
                  Plain-English tips for local owners.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
                  Direct Line
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold font-mono-num text-[var(--accent-mocha-deep)] hover:underline whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Common Questions */}
        <div id="faq" className="mt-20 pt-16 scroll-mt-24">
          <HairlineDraw className="mb-14" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <SectionIndexHeader
                index="05"
                label="Common Questions"
                className="mb-4"
              />
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] leading-[1.08] text-[var(--ink-primary)]">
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
