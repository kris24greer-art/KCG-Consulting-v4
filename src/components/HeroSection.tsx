import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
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
import {
  AmbientGlassBubbles,
  BUBBLE_SPRING,
  EditorialReveal,
  HairlineDraw,
  KCG_EASE,
  LIFT_SPRING,
  SectionIndexHeader,
} from './MotionPrimitives';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>('#capabilities');
  const prefersReduced = useReducedMotion();

  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sectionIds = ['#capabilities', '#work', '#pricing', '#about', '#contact'];
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const id = sectionIds[i];
        const el = document.querySelector(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollPos) {
          setActiveNav(id);
          return;
        }
      }
      setActiveNav('#capabilities');
    };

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

  const highlightedNav = hoveredNav ?? activeNav;

  return (
    <>
      {/* Floating Translucent Frosted-Glass Top Navigation */}
      <div className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <header
          className={`pointer-events-auto mx-auto max-w-6xl rounded-2xl glass-nav t-surface ${
            scrolled ? 'shadow-[0_18px_46px_-18px_rgba(24,24,27,0.18)]' : ''
          }`}
        >
          <div className="flex h-[66px] items-center justify-between gap-4 px-4 sm:px-5 lg:px-6">
            {/* Brand Wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2.5 text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] rounded-lg"
            >
              <BrandMark className="h-8 w-8" variant={isDark ? 'dark' : 'light'} />
              <span className="font-display text-[17px] sm:text-[18px] font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                {SITE_CONFIG.name}
              </span>
            </a>

            {/* Center Nav with Liquid Sliding Glass Bubble */}
            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="hidden lg:flex items-center gap-0.5 rounded-full bg-[var(--bg-surface)]/45 border border-[var(--border-hairline)]/80 p-1"
            >
              {NAV_LINKS.map((link) => {
                const isPillTarget = highlightedNav === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    onMouseEnter={() => setHoveredNav(link.href)}
                    onFocus={() => setHoveredNav(link.href)}
                    onClick={() => {
                      if (!link.external) setActiveNav(link.href);
                    }}
                    className={`relative px-3.5 py-1.5 text-[13.5px] font-medium whitespace-nowrap shrink-0 rounded-full t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                      isPillTarget
                        ? 'text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isPillTarget && (
                      <motion.span
                        layoutId="nav-glass-bubble"
                        transition={BUBBLE_SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 rounded-full bg-[var(--bg-surface)]/92 border border-[var(--border-hairline)] shadow-[0_6px_18px_-8px_rgba(24,24,27,0.18),inset_0_1px_0_rgba(255,255,255,0.85)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1">
                      {link.label}
                      {link.external && (
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                      )}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Right Utility & Primary CTA */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[13px] font-medium font-mono-num text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap shrink-0 t-surface rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { y: -1, scale: 1.025 }}
                whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                transition={LIFT_SPRING}
                className="glass-sheen inline-flex h-10 items-center justify-center rounded-full bg-[#A84E22] px-5 text-[13.5px] font-semibold text-white hover:bg-[#8C3F1B] whitespace-nowrap shrink-0 t-surface shadow-[0_10px_24px_-12px_rgba(168,78,34,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                Get started
              </motion.a>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--ink-primary)]"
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
                aria-expanded={mobileMenuOpen}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 text-[var(--ink-primary)]"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Transparent Frosted-Glass Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 h-[100dvh] bg-[var(--bg-canvas)]/75 backdrop-blur-xl p-4 sm:p-6 flex flex-col lg:hidden"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
              transition={BUBBLE_SPRING}
              className="glass-drawer flex-1 rounded-3xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-8 w-8" variant={isDark ? 'dark' : 'light'} />
                  <span className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                    {SITE_CONFIG.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex flex-col gap-3 py-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-3 py-3 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] hover:bg-[var(--bg-surface)]/80 hover:text-[var(--accent-ink)] t-surface"
                  >
                    <span>{link.label}</span>
                    {link.external ? (
                      <ArrowUpRight className="h-5 w-5 text-[var(--accent-ink)]" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                    )}
                  </a>
                ))}
              </nav>

              <div className="space-y-4 border-t border-[var(--border-hairline)] pt-5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2.5 text-[15px] font-mono-num font-medium text-[var(--ink-primary)]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-ink)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="glass-sheen flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#A84E22] px-6 text-sm font-semibold text-white hover:bg-[#8C3F1B] t-surface"
                >
                  <span>Get started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 01 · Hero — Executive Editorial Opening */}
      <section
        id="top"
        className="relative overflow-hidden bg-[var(--bg-canvas)] text-[var(--ink-primary)] pt-[106px] sm:pt-[118px] border-b border-[var(--border-hairline)] t-surface"
      >
        <AmbientGlassBubbles variant="hero" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 pt-8 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Column: Executive Editorial Statement */}
            <div className="lg:col-span-6">
              <SectionIndexHeader
                index="01"
                label={`${SITE_CONFIG.region} · Websites, Automation & AI Advisory`}
                className="mb-6"
              />

              <EditorialReveal>
                <h1 className="font-display text-[clamp(2.35rem,4.6vw,3.95rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[var(--ink-primary)] [text-wrap:balance]">
                  Websites that earn the call. Systems that never miss one.
                </h1>
              </EditorialReveal>

              <EditorialReveal delay={0.08}>
                <p className="mt-6 max-w-xl text-[17px] leading-[1.68] text-[var(--ink-secondary)]">
                  Custom mobile-first websites, automatic 60-second missed-call text-back, and
                  practical AI team training crafted in Southern Oregon—with zero agency bloat.
                </p>
              </EditorialReveal>

              {/* Primary CTAs with Elastic Bubble-Lift */}
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: KCG_EASE }}
                className="mt-9 flex flex-wrap items-center gap-3.5"
              >
                <motion.a
                  href="#work"
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.025 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={LIFT_SPRING}
                  className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#A84E22] px-7 text-sm font-semibold text-white hover:bg-[#8C3F1B] whitespace-nowrap shrink-0 t-surface shadow-[0_14px_32px_-14px_rgba(168,78,34,0.62)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
                >
                  <span>View live builds</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>

                <motion.a
                  href="#pricing"
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.025 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={LIFT_SPRING}
                  className="glass-sheen glass-panel inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] whitespace-nowrap shrink-0 t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
                >
                  View pricing
                </motion.a>
              </motion.div>

              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: KCG_EASE }}
                className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px]"
              >
                <a
                  href={SITE_CONFIG.aiFieldGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-semibold text-[var(--accent-ink)] underline decoration-[#C25E2C]/40 underline-offset-4 hover:decoration-[var(--accent-ink)] t-surface"
                >
                  <span>Explore the AI Field Guide</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <span aria-hidden="true" className="text-[var(--border-hairline)]">
                  |
                </span>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono-num text-[13px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] t-surface"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
              </motion.div>
            </div>

            {/* Right Column: Clean Museum-Grade Architectural Frame */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.14, ease: KCG_EASE }}
              className="lg:col-span-6"
            >
              <figure className="rounded-[28px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 sm:p-3 shadow-[var(--card-shadow)] t-surface">
                <div className="aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-[var(--bg-subtle)]">
                  <img
                    src={SITE_CONFIG.heroImageSrc}
                    alt="Warm sunlit architectural studio desk where KCG Consulting crafts bespoke Southern Oregon websites"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3.5 pb-1.5 text-xs">
                  <span className="font-semibold text-[var(--ink-primary)]">
                    Bespoke builds for Oregon trades, shops &amp; offices
                  </span>
                  <span className="font-mono-num text-[var(--ink-muted)]">
                    Direct with {SITE_CONFIG.founder} · {SITE_CONFIG.city}, OR
                  </span>
                </figcaption>
              </figure>
            </motion.div>
          </div>

          {/* Three Crisp Editorial Proof Metrics Separated by Hairline Rules */}
          <div className="mt-14 sm:mt-16">
            <HairlineDraw />
            <div className="grid grid-cols-1 gap-6 pt-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[var(--border-hairline)]">
              {HERO_PROOF_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: KCG_EASE }}
                  className={
                    idx === 0
                      ? 'sm:pr-8'
                      : idx === 1
                        ? 'sm:px-8'
                        : 'sm:pl-8'
                  }
                >
                  <p className="font-display text-3xl sm:text-[32px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] tabular leading-none">
                    {item.metric}
                  </p>
                  <p className="mt-2 type-sm text-[var(--ink-secondary)]">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
