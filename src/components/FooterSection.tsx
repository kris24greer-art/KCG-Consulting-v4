import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MountainRidgeContours } from './MountainRidgeContours';
import { NAV_LINKS, SITE_CONFIG, type LegalTab } from '../data/kcgSiteData';

interface FooterSectionProps {
  onOpenOwnerHub: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function FooterSection({ onOpenOwnerHub, onOpenLegal }: FooterSectionProps) {
  return (
    <footer className="relative overflow-hidden bg-[var(--footer-bg)] text-[var(--footer-text)] py-12 sm:py-16">
      <MountainRidgeContours
        variant="footer"
        className="absolute inset-x-0 bottom-0 z-0 opacity-85"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
        {/* Closing Editorial Quote Band */}
        <div className="glass-panel rounded-[26px] px-6 py-7 sm:px-10 sm:py-8 text-center">
          <blockquote className="mx-auto max-w-3xl font-display text-[1.6rem] sm:text-[2rem] italic font-medium leading-[1.24] text-[var(--ink-primary)]">
            &ldquo;{SITE_CONFIG.closingQuote}&rdquo;
          </blockquote>
          <p className="mt-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
            — {SITE_CONFIG.founder}, {SITE_CONFIG.name}
          </p>
        </div>

        {/* Frosted Glass Footer Panel */}
        <div className="glass-panel rounded-[28px] p-7 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-9 border-b border-[var(--border-hairline)]">
            {/* Brand block */}
            <div className="md:col-span-5">
              <a
                href="#top"
                aria-label="KCG Consulting Home"
                className="inline-flex items-center rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
              >
                <BrandMark />
              </a>
              <p className="mt-4 max-w-[380px] text-[14px] leading-relaxed text-[var(--footer-muted)]">
                Plain-English AI workflow implementation, team training, and Operational &amp; Lead
                Flow Audits led by {SITE_CONFIG.founder} in Central Point, Oregon — serving Southern
                Oregon and statewide Oregon.
              </p>
              <p className="mt-3 text-[12.5px] font-medium text-[var(--accent-mocha-deep)]">
                You own 100% of your accounts, domain, data, and brand.
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--footer-subtle)]">
                Navigation
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {NAV_LINKS.map((link) => {
                  const isExternal = 'external' in link && link.external;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] transition-colors"
                      >
                        <span>{link.label}</span>
                        {isExternal && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a
                    href="#/demos"
                    className="text-[14px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] transition-colors"
                  >
                    Website Hub Examples
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct contact */}
            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--footer-subtle)]">
                Direct Contact
              </p>
              <div className="mt-3.5 space-y-2 text-[14px]">
                <p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="font-mono-num font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] transition-colors break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p className="text-[13.5px] text-[var(--footer-muted)]">{SITE_CONFIG.handle}</p>
                <p className="text-[12.5px] text-[var(--footer-subtle)] pt-1">{SITE_CONFIG.hours}</p>
              </div>
            </div>
          </div>

          {/* Bottom legal & utility bar */}
          <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[12.5px] text-[var(--footer-muted)]">
            <div className="space-y-1">
              <p>© 2026 {SITE_CONFIG.name} · Central Point, Oregon</p>
              <p className="text-[12px] text-[var(--footer-subtle)]">
                Automated SMS workflows respect Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT).
                Client-owned paid business AI licenses keep company data private.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[var(--accent-mocha-deep)] transition-colors cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[var(--accent-mocha-deep)] transition-colors cursor-pointer"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={onOpenOwnerHub}
                className="hover:text-[var(--accent-mocha-deep)] transition-colors cursor-pointer"
              >
                Owner Hub
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
