import { lazy, Suspense, useEffect, useState } from 'react';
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
  BUBBLE_SPRING,
  KCG_EASE,
  LIFT_SPRING,
} from './MotionPrimitives';

const StrataTerrainHero = lazy(() => import('./StrataTerrainHero'));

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
      setScrolled(window.scrollY > 24);

      const sectionIds = ['#capabilities', '#work', '#business-case', '#pricing', '#about', '#contact'];
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const id = sectionIds[i];
        const el = document.querySelector(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= scrollPos) {
          setActiveNav(id === '#business-case' ? '#work' : id);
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
      {/* Floating Translucent Frosted-Glass Pill Navbar (Strata Voxel + AI-Field-Guide) */}
      <div className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <header
          className={`pointer-events-auto mx-auto max-w-6xl rounded-full glass-nav t-surface ${
            scrolled ? 'bg-[var(--bg-glass-strong)]' : ''
          }`}
        >
          <div className="flex h-[60px] items-center justify-between gap-3 px-3.5 sm:px-5">
            {/* Brand Wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2.5 text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)] rounded-full pl-0.5 pr-1"
            >
              <BrandMark className="h-8 w-8 rounded-full" variant={isDark ? 'dark' : 'light'} />
              <span className="font-display text-[16px] sm:text-[17px] font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                {SITE_CONFIG.name}
              </span>
            </a>

            {/* Center Nav with Gliding Frosted Glass Bubble */}
            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="hidden lg:flex items-center gap-0.5 rounded-full bg-[var(--bg-glass-subtle)] border border-[var(--border-hairline)] p-1"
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
                    className={`relative px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 rounded-full t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)] ${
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
                        className="absolute inset-0 z-0 rounded-full bg-[var(--bg-glass-strong)] border border-[var(--border-hairline)] shadow-[var(--rim-specular)]"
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
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[12.5px] font-medium font-mono-num text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap shrink-0 t-surface rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="apple-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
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
                className="glass-sheen inline-flex h-9 items-center justify-center rounded-full bg-[var(--accent-copper-btn)] px-4.5 text-[13px] font-semibold text-white hover:bg-[var(--accent-copper-hover)] whitespace-nowrap shrink-0 t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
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
                className="apple-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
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
                className="apple-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
              >
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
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
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 h-[100dvh] bg-[var(--bg-canvas)]/78 backdrop-blur-xl p-4 sm:p-6 flex flex-col lg:hidden"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={BUBBLE_SPRING}
              className="glass-drawer flex-1 rounded-[28px] p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="h-8 w-8 rounded-full" variant={isDark ? 'dark' : 'light'} />
                  <span className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                    {SITE_CONFIG.name}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="apple-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex flex-col gap-2 py-6">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-3.5 py-3 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] hover:bg-[var(--bg-glass-subtle)] hover:text-[var(--accent-ink)] t-surface"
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
                  className="glass-sheen flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-copper-btn)] px-6 text-sm font-semibold text-white hover:bg-[var(--accent-copper-hover)] t-surface"
                >
                  <span>Get started</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Bleed Strata Voxel WebGL Hero Stage */}
      <section
        id="top"
        className="relative flex min-h-[100dvh] flex-col justify-end overflow-x-clip bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] t-surface"
      >
        {/* Full-bleed lazy-loaded Three.js WebGL Southern Oregon Table Rock Voxel Terrain */}
        <div className="absolute inset-0 z-0">
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="h-full w-full"
                style={{
                  background: isDark
                    ? 'linear-gradient(180deg, #07080A 0%, #0D1218 55%, #07080A 100%)'
                    : 'linear-gradient(180deg, #F4F1EA 0%, #E7E1D6 58%, #F4F1EA 100%)',
                }}
              />
            }
          >
            <StrataTerrainHero theme={theme} className="h-full w-full" />
          </Suspense>
        </div>

        {/* Restrained directional scrim for rock-solid WCAG AA legibility over 3D terrain */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background: isDark
              ? 'linear-gradient(180deg, rgba(7,8,10,0.48) 0%, rgba(7,8,10,0.08) 38%, rgba(7,8,10,0.62) 78%, rgba(7,8,10,0.92) 100%)'
              : 'linear-gradient(180deg, rgba(244,241,234,0.52) 0%, rgba(244,241,234,0.12) 40%, rgba(244,241,234,0.68) 78%, rgba(244,241,234,0.92) 100%)',
          }}
        />

        {/* Subtle Alter-style Hairline Corner Viewfinder Brackets */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-[84px] bottom-4 sm:inset-x-8 sm:top-[92px] sm:bottom-6 z-[2]"
        >
          <span className="viewfinder-bracket viewfinder-bracket-tl" style={{ top: 0, left: 0 }} />
          <span className="viewfinder-bracket viewfinder-bracket-tr" style={{ top: 0, right: 0 }} />
          <span className="viewfinder-bracket viewfinder-bracket-bl" style={{ bottom: 0, left: 0 }} />
          <span className="viewfinder-bracket viewfinder-bracket-br" style={{ bottom: 0, right: 0 }} />
        </div>

        {/* Grounded Bottom-Left Architectural Typography + Frosted Controls */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 pt-32 pb-10 sm:pt-40 sm:pb-14">
          <div className="max-w-4xl">
            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: KCG_EASE }}
              className="font-display text-[clamp(2.85rem,7.2vw,6.15rem)] font-extrabold leading-[0.94] tracking-[-0.042em] text-[var(--ink-primary)]"
            >
              <span className="block">Websites that</span>
              <span className="block">
                earn the call.{' '}
                <span className="text-stroke-architectural font-extrabold">
                  Never miss one.
                </span>
              </span>
            </motion.h1>

            {/* Grounded Frosted Glass Editorial Card */}
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: KCG_EASE }}
              className="mt-7 max-w-2xl glass-panel rounded-[22px] p-5 sm:p-6"
            >
              <p className="text-[15.5px] sm:text-[16.5px] leading-[1.62] text-[var(--ink-secondary)]">
                Stop losing jobs to missed calls, unfollowed quotes, and repetitive office admin.
                Custom mobile-first websites, automatic 60-second missed-call text-back, and
                practical office workflows crafted in {SITE_CONFIG.region}.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <motion.a
                  href="#work"
                  whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={LIFT_SPRING}
                  className="glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent-copper-btn)] px-6 text-[13.5px] font-semibold text-white hover:bg-[var(--accent-copper-hover)] whitespace-nowrap shrink-0 t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
                >
                  <span>View live builds</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>

                <a
                  href="#pricing"
                  className="apple-glass-pill inline-flex h-11 items-center justify-center rounded-full px-5 text-[13.5px] font-semibold text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
                >
                  View pricing
                </a>

                <a
                  href={SITE_CONFIG.aiFieldGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2 text-[13px] font-semibold text-[var(--accent-ink)] hover:underline whitespace-nowrap"
                >
                  <span>AI Field Guide</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* 3 Preserved HERO_PROOF_ITEMS Metrics in Frosted Horizontal Track */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: KCG_EASE }}
            className="mt-8 glass-panel rounded-[20px] px-5 py-4 sm:px-7 sm:py-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[var(--border-hairline)]">
              {HERO_PROOF_ITEMS.map((item, idx) => (
                <div
                  key={item.label}
                  className={
                    idx === 0
                      ? 'sm:pr-6'
                      : idx === 1
                        ? 'sm:px-6'
                        : 'sm:pl-6'
                  }
                >
                  <p className="font-display text-2xl sm:text-[26px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] tabular leading-none">
                    {item.metric}
                  </p>
                  <p className="mt-1.5 text-[13px] text-[var(--ink-secondary)]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
