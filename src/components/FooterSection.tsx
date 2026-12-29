import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MountainRidgeContours } from './MountainRidgeContours';
import { SocialLinks } from './SocialLinks';
import { NAV_LINKS, SITE_CONFIG, type LegalTab } from '../data/kcgSiteData';

interface FooterSectionProps {
  onOpenOwnerHub: () => void;
  onOpenLegal: (tab: LegalTab) => void;
}

export function FooterSection({ onOpenOwnerHub, onOpenLegal }: FooterSectionProps) {
  return (
    <footer className="relative overflow-hidden bg-[var(--footer-bg)] text-[var(--footer-text)] pt-16 pb-20 sm:pt-24 sm:pb-24">
      <MountainRidgeContours
        variant="footer"
        className="absolute inset-x-0 bottom-0 z-0 h-14 sm:h-20 opacity-85"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        {/* Breathable Editorial Closing Quote */}
        <div className="pb-14 sm:pb-18 text-center border-b border-[var(--border-hairline)]">
          <blockquote className="mx-auto max-w-4xl font-display text-[clamp(1.75rem,3.4vw,2.75rem)] italic font-medium leading-[1.18] tracking-[-0.015em] text-[var(--ink-primary)]">
            &ldquo;{SITE_CONFIG.closingQuote}&rdquo;
          </blockquote>
          <p className="mt-4 text-[14px] font-medium text-[var(--accent-mocha-deep)]">
            {SITE_CONFIG.founder}, {SITE_CONFIG.name}
          </p>
        </div>

        {/* Poised Editorial Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 py-12 border-b border-[var(--border-hairline)]">
          <div className="md:col-span-5">
            <a
              href="#top"
              aria-label="KCG Consulting Home"
              className="inline-flex items-center rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
            >
              <BrandMark />
            </a>
            <p className="mt-4 max-w-[38ch] text-[14.5px] leading-[1.66] text-[var(--footer-muted)]">
              Practical AI workflow implementation, hands-on team training, and Operational &amp;
              Lead Flow Audits led by {SITE_CONFIG.founder}. Online anywhere, in person in Southern Oregon.
            </p>
            <p className="mt-3 text-[13.5px] font-medium text-[var(--accent-mocha-deep)]">
              You own 100% of your accounts, domain, data, and brand.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-semibold text-[var(--footer-subtle)]">Navigation</p>
            <ul className="mt-3.5 space-y-2.5">
              {NAV_LINKS.map((link) => {
                const isExternal = 'external' in link && link.external;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-[14.5px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] t-surface"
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
                  className="text-[14.5px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] t-surface"
                >
                  Website Hub Examples
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[13px] font-semibold text-[var(--footer-subtle)]">Direct contact</p>
            <div className="mt-3.5 space-y-2 text-[14.5px]">
              <p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="tabular font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] t-surface"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.emailHref}
                  className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] t-surface break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <SocialLinks className="font-medium text-[var(--ink-primary)]" />
              <p className="text-[13.5px] text-[var(--footer-subtle)] pt-1">{SITE_CONFIG.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom legal & utility bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13px] text-[var(--footer-muted)]">
          <div className="space-y-1">
            <p>© 2026 {SITE_CONFIG.name} · Central Point, OR</p>
            <p className="text-[12.5px] text-[var(--footer-subtle)]">
              Automated texts go out only 8:30 AM–7:30 PM PT, inside the hours Oregon HB 3865 allows.
              Client-owned paid business AI licenses keep company data private.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[var(--accent-mocha-deep)] t-surface cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[var(--accent-mocha-deep)] t-surface cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={onOpenOwnerHub}
              className="hover:text-[var(--accent-mocha-deep)] t-surface cursor-pointer"
            >
              Owner Hub
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
