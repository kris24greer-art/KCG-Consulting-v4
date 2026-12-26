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
    <footer className="relative overflow-hidden bg-[var(--footer-bg)] text-[var(--footer-text)]">
      {/* Subtle Southern Oregon Mountain Ridge Contour Waves Behind Footer */}
      <MountainRidgeContours
        variant="footer"
        className="absolute inset-x-0 bottom-0 z-0 opacity-85"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border-hairline)]">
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
              Practical AI team training, workflow implementation, and custom websites founded by
              Kris &amp; Charlie Greer in Central Point, Oregon — serving Southern Oregon and
              expanding statewide.
            </p>
            <p className="mt-3 text-[12.5px] text-[var(--footer-subtle)]">
              You own 100% of your domain and brand.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono-num text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--footer-subtle)]">
              Navigation
            </p>
            <ul className="mt-3.5 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] transition-colors"
                  >
                    <span>{link.label}</span>
                    {link.external && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#/demos"
                  className="text-[14px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] transition-colors"
                >
                  Live Demo Catalog
                </a>
              </li>
            </ul>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-4">
            <p className="font-mono-num text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--footer-subtle)]">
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
              <p className="text-[13.5px] text-[var(--footer-muted)]">@kcgconsultingor</p>
              <p className="text-[12.5px] text-[var(--footer-subtle)] pt-1">{SITE_CONFIG.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom legal & utility bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[12.5px] text-[var(--footer-muted)]">
          <div className="space-y-1">
            <p>© 2026 {SITE_CONFIG.name} · Central Point, Oregon</p>
            <p className="text-[12px] text-[var(--footer-subtle)]">
              Core website plans include a 6-month initial term, then month-to-month with 30-day
              notice. Automated SMS follows Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT).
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
    </footer>
  );
}
