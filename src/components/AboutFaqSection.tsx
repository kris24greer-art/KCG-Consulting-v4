import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Phone } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/kcgSiteData';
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
      className="bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] py-20 sm:py-28 scroll-mt-20 t-surface"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* 05 · Who You Work With */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <motion.figure
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: KCG_EASE }}
              className="rounded-[26px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5 shadow-[var(--card-shadow-sm)]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[20px] bg-[var(--bg-subtle)]">
                <img
                  src={SITE_CONFIG.founderPhotoSrc}
                  alt={`${SITE_CONFIG.founder}, Founder of ${SITE_CONFIG.name} in ${SITE_CONFIG.city}, ${SITE_CONFIG.region}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_14%]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-3 pt-3.5 pb-1.5 text-xs">
                <span className="font-semibold text-[var(--ink-primary)]">
                  {SITE_CONFIG.founder} · Founder
                </span>
                <span className="font-mono-num text-[var(--ink-muted)]">
                  {SITE_CONFIG.city}, OR
                </span>
              </figcaption>
            </motion.figure>
          </div>

          <div className="lg:col-span-7">
            <SectionIndexHeader
              index="05"
              label="Who You Work With"
              className="mb-4"
            />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                One local partner. Handshake values. Plain talk.
              </h2>
            </EditorialReveal>

            <div className="mt-6 space-y-4 text-[16px] leading-[1.72] text-[var(--ink-secondary)]">
              <p>
                Based in {SITE_CONFIG.city} in the heart of {SITE_CONFIG.region}, KCG Consulting
                was built for local owners who want a website and lead system that earns its
                keep—without agency retainers, bloated software bundles, or tech jargon.
              </p>
              <p>
                You work directly with Kris from kickoff through every update. Need a new job
                photo posted, seasonal hours adjusted, or a workflow tuned for your crew? Send a
                quick text or call directly—instead of filing support tickets with an out-of-state
                agency.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--border-hairline)] grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="font-display font-bold text-lg text-[var(--ink-primary)]">
                  Local roots
                </p>
                <p className="mt-1 text-[13.5px] text-[var(--ink-secondary)]">
                  {SITE_CONFIG.city} &amp; {SITE_CONFIG.region} trades, clinics, and offices.
                </p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-[var(--ink-primary)]">
                  Direct line
                </p>
                <p className="mt-1 text-[13.5px] text-[var(--ink-secondary)]">
                  Text or call Kris straight—zero ticket queues or call centers.
                </p>
              </div>
              <div>
                <p className="font-display font-bold text-lg text-[var(--ink-primary)]">
                  Call or text
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="mt-1 inline-flex items-center gap-1.5 text-[13.5px] font-semibold font-mono-num text-[var(--accent-ink)] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 06 · Common Questions (Hairline-Ruled Editorial Accordion) */}
        <div id="faq" className="mt-20 pt-16 scroll-mt-24">
          <HairlineDraw className="mb-14" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <SectionIndexHeader
                index="06"
                label="Common Questions"
                className="mb-4"
              />
              <EditorialReveal>
                <h2 className="type-heading text-[var(--ink-primary)]">
                  Straight answers before we start.
                </h2>
              </EditorialReveal>
              <p className="mt-3 type-sm text-[var(--ink-secondary)]">
                Clear timelines, domain ownership, and what happens after launch—no fine-print
                surprises.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const panelId = `faq-panel-${idx}`;
                  return (
                    <div key={item.question} className="py-5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(idx)}
                        className="w-full flex items-start justify-between gap-4 text-left py-1 rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-surface)] group"
                      >
                        <div className="flex items-baseline gap-3.5">
                          <span className="font-mono-num text-xs font-semibold text-[var(--accent-ink)] shrink-0">
                            0{idx + 1}
                          </span>
                          <span className="text-[16px] sm:text-[17.5px] font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface">
                            {item.question}
                          </span>
                        </div>
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border t-surface ${
                            isOpen
                              ? 'border-[var(--btn-contrast-bg)] bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--ink-primary)]'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            initial={
                              prefersReduced
                                ? { opacity: 1 }
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={
                              prefersReduced
                                ? { opacity: 0 }
                                : { opacity: 0, height: 0 }
                            }
                            transition={{ duration: 0.28, ease: KCG_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 pl-8 pr-10 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
