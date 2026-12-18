import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/kcgSiteData';

export function AboutFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="about"
      className="bg-[var(--bg-surface)] border-b border-[var(--border-hairline)] py-20 sm:py-28 scroll-mt-20 t-surface"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Founder editorial column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
              <span className="h-[2px] w-5 bg-[#C25E2C]" aria-hidden="true" />
              About KCG
            </div>
            <h2 className="mt-4 font-editorial font-bold text-[32px] sm:text-[42px] leading-[1.08] tracking-[-0.02em] text-[var(--ink-primary)]">
              One local partner. No call centers.
            </h2>

            <div className="mt-7 flex items-center gap-5 sm:gap-6">
              <div className="w-32 h-40 sm:w-40 sm:h-52 shrink-0 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-[var(--card-shadow-sm)]">
                <img
                  src={SITE_CONFIG.founderPhotoSrc}
                  alt={`${SITE_CONFIG.founder}, Founder of ${SITE_CONFIG.name}`}
                  className="h-full w-full object-cover object-[50%_14%]"
                />
              </div>
              <div>
                <p className="font-editorial font-bold text-[22px] sm:text-[26px] leading-tight tracking-[-0.02em] text-[var(--ink-primary)]">
                  {SITE_CONFIG.founder}
                </p>
                <p className="mt-1.5 text-[14px] font-medium text-[var(--ink-secondary)]">
                  Founder · {SITE_CONFIG.region}
                </p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="mt-2 inline-block text-[13px] font-medium text-[var(--accent-ink)] hover:underline font-mono-num"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
              <p>
                KCG Consulting was built for Southern Oregon business owners who want a website
                that actually brings in calls—without agency retainers or cookie-cutter templates.
              </p>
              <p>
                You work directly with Kris. Need a new photo posted, seasonal hours updated, or a
                quote form adjusted? Send a quick text and it gets done—no ticket queues and no
                offshore handoffs.
              </p>
            </div>

            <div className="mt-7 pt-6 border-t border-[var(--border-hairline)] grid grid-cols-2 gap-5">
              <div>
                <p className="font-editorial font-bold text-[22px] text-[var(--ink-primary)]">
                  Local
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                  Based in {SITE_CONFIG.region}, serving Oregon trades &amp; offices.
                </p>
              </div>
              <div>
                <p className="font-editorial font-bold text-[22px] text-[var(--ink-primary)]">
                  Direct
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                  Text updates straight to your builder—no dashboards required.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ accordion */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-secondary)]">
                    Common Questions
                  </p>
                  <h3 className="mt-1 font-editorial font-bold text-[24px] sm:text-[28px] tracking-[-0.02em] text-[var(--ink-primary)]">
                    Straight answers before we start.
                  </h3>
                </div>
                <span className="font-mono-num text-[12px] font-medium text-[var(--ink-muted)] shrink-0">
                  {FAQ_ITEMS.length} Q&amp;As
                </span>
              </div>

              <div className="divide-y divide-[var(--border-hairline)]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const panelId = `faq-panel-${idx}`;
                  return (
                    <div key={item.question} className="py-4 first:pt-5 last:pb-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(idx)}
                        className="w-full flex items-start justify-between gap-4 text-left py-1 rounded-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)] group"
                      >
                        <span className="text-[16px] sm:text-[17px] font-semibold leading-snug text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] transition-colors">
                          {item.question}
                        </span>
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            isOpen
                              ? 'border-[var(--btn-contrast-bg)] bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                              : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--ink-primary)]'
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

                      {isOpen && (
                        <div
                          id={panelId}
                          className="pt-3 pr-10 text-[15px] leading-[1.68] text-[var(--ink-secondary)]"
                        >
                          {item.answer}
                        </div>
                      )}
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
