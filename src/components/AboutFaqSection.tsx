import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, SITE_CONFIG } from '../data/kcgSiteData';
import { EditorialReveal } from './MotionPrimitives';

export function AboutFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="about"
      className="relative lit-surface bg-[var(--bg-surface)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Calm Editorial Portrait & Grounded Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="portrait-frame relative max-w-[340px] overflow-hidden rounded-[26px]">
              <img
                src={SITE_CONFIG.founderPhotoSrc}
                alt="Kris Greer, Founder of KCG Consulting"
                width={640}
                height={896}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(15,14,13,0.9)_62%)] px-6 pb-5 pt-20">
                <h3 className="font-display text-[1.9rem] font-medium leading-tight text-[var(--ink-primary)]">
                  {SITE_CONFIG.founder}
                </h3>
                <p className="text-[14px] text-[var(--ink-secondary)]">
                  {SITE_CONFIG.name} · Central Point, OR
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-[42ch] text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
              Hands-on implementation inside the tools you already use, clear guidance without the
              buzzwords, and a real person who picks up when you call.
            </p>

            <p className="mt-5 pt-5 border-t border-[var(--border-hairline)] max-w-[42ch] text-[14.5px] text-[var(--ink-muted)]">
              Online anywhere, in person in Southern Oregon. Teams of 2 to 20+ active seats. You own 100% of your
              accounts, domain, data, and brand.
            </p>
          </div>

          {/* Right: Clean Architectural Hairline FAQ Ledger */}
          <div className="lg:col-span-7">
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Straight answers before we sit down for coffee.
              </h2>
            </EditorialReveal>

            <div className="mt-8 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                    >
                      <span className="font-display text-[1.45rem] font-medium leading-snug text-[var(--ink-primary)]">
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
                      className={`max-w-[60ch] text-[15px] leading-[1.68] text-[var(--ink-secondary)] ${
                        isOpen ? 'faq-answer pb-6 block' : 'sr-only'
                      }`}
                    >
                      {item.answer}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
