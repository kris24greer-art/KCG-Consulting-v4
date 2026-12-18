import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import {
  HERO_PROOF_ITEMS,
  NAV_LINKS,
  SITE_CONFIG,
  type ThemeMode,
} from '../data/kcgSiteData';
import { BrandMark } from './BrandMark';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 t-surface backdrop-blur-md border-b ${
          scrolled
            ? 'bg-[var(--bg-header)] border-[var(--border-hairline)]'
            : 'bg-[var(--bg-header)] border-[var(--border-hairline)]/75'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-3 text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded"
          >
            <BrandMark className="h-8 w-8" variant={isDark ? 'dark' : 'light'} />
            <span className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
              {SITE_CONFIG.name}
            </span>
          </a>

          {/* Zone 2: Clean single-line navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="type-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] whitespace-nowrap shrink-0 t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Theme Toggle + Compact Primary CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] hover:text-[var(--accent-ink)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#contact"
              className="inline-flex h-10 items-center justify-center rounded-md bg-[#C25E2C] px-5 type-sm font-semibold text-white hover:bg-[#A84E22] whitespace-nowrap shrink-0 t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
            >
              Get Free Concept
            </a>
          </div>

          {/* Mobile utility controls: Theme toggle + Menu */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface"
            >
              {isDark ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-[var(--bg-canvas)] flex flex-col justify-between p-6 lg:hidden"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <BrandMark className="h-8 w-8" variant={isDark ? 'dark' : 'light'} />
              <span className="font-display text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                {SITE_CONFIG.name}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 py-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-display text-3xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] hover:text-[var(--accent-ink)] t-surface"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-[var(--border-hairline)] pt-6">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-2.5 type-body tabular font-medium text-[var(--ink-primary)]"
            >
              <Phone className="h-4 w-4 text-[var(--ink-secondary)]" aria-hidden="true" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#C25E2C] px-6 type-sm font-semibold text-white hover:bg-[#A84E22] t-surface"
            >
              <span>Get Free Concept</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      <section
        id="top"
        className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] pt-[74px] border-b border-[var(--border-hairline)] t-surface"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left column: Editorial Value Proposition */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-5">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 bg-[#C25E2C] shrink-0"
                />
                <p className="type-sm font-medium text-[var(--ink-secondary)]">
                  {SITE_CONFIG.region} · Web Design &amp; Lead Systems
                </p>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,5.1vw,4.25rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[var(--ink-primary)] [text-wrap:balance]">
                Turn Local Clicks Into Booked Jobs.
              </h1>

              <p className="mt-6 max-w-xl type-body text-[var(--ink-secondary)]">
                Custom mobile-first websites and practical lead systems built for Southern Oregon
                businesses.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#C25E2C] px-7 type-sm font-semibold text-white hover:bg-[#A84E22] whitespace-nowrap shrink-0 t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
                >
                  <span>Get Free Concept</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#work"
                  className="inline-flex h-12 items-center type-sm font-medium text-[var(--ink-primary)] underline decoration-[var(--border-hairline)] underline-offset-4 hover:text-[var(--accent-ink)] hover:decoration-[var(--accent-ink)] whitespace-nowrap shrink-0 t-surface"
                >
                  Explore live builds
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs text-[var(--ink-muted)]">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)] hover:text-[var(--accent-ink)] tabular t-surface"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span>Direct with {SITE_CONFIG.founder}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="w-full sm:w-auto">Zero agency bloat</span>
              </div>
            </div>

            {/* Right column: Clean Boutique Studio Showcase Frame */}
            <div className="lg:col-span-6">
              <figure className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--card-shadow)] overflow-hidden t-surface">
                <div className="aspect-[16/11] w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <img
                    src={SITE_CONFIG.heroImageSrc}
                    alt="Warm sunlit design studio desk crafting custom Southern Oregon business websites"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] px-5 py-4 text-xs">
                  <span className="font-medium text-[var(--ink-primary)]">
                    Bespoke builds for Oregon trades, shops &amp; local offices
                  </span>
                  <span className="font-mono-num text-[var(--ink-muted)]">
                    5–7 day launch
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Full-width Editorial Proof Strip */}
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] t-surface">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:divide-x sm:divide-[var(--border-hairline)]">
            {HERO_PROOF_ITEMS.map((item, idx) => (
              <div
                key={item.label}
                className={
                  idx > 0
                    ? 'sm:pl-8 flex items-baseline gap-3'
                    : 'flex items-baseline gap-3'
                }
              >
                <span className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] tabular whitespace-nowrap shrink-0">
                  {item.metric}
                </span>
                <span className="type-sm text-[var(--ink-secondary)]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
