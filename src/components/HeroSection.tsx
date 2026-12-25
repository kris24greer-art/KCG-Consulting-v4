import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  Moon,
  Pause,
  Play,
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
import { LiquidOrbCanvas } from './LiquidOrbCanvas';
import {
  AmbientGlassBubbles,
  BUBBLE_SPRING,
  KCG_EASE,
  LIFT_SPRING,
  ViewfinderCorners,
} from './MotionPrimitives';

interface HeroSectionProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const CAPABILITY_TICKER = [
  '60-second missed-call text-back',
  'Custom mobile-first websites',
  'Day-1 domain ownership',
  'Practical AI team training',
  'Operations Autopilot CRM',
  '5 to 7 business day launch',
  'Direct Southern Oregon support',
];

export function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>('#capabilities');
  const [marqueePaused, setMarqueePaused] = useState(false);
  const prefersReduced = useReducedMotion();

  const portalRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const { scrollYProgress: portalProgress } = useScroll({
    target: portalRef,
    offset: ['start 95%', 'center 42%'],
  });

  const portalRotateX = useTransform(portalProgress, [0, 1], [9, 0]);
  const portalScale = useTransform(portalProgress, [0, 1], [0.94, 1]);
  const portalY = useTransform(portalProgress, [0, 1], [22, 0]);

  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sectionIds = ['#capabilities', '#work', '#pricing', '#about', '#contact'];
      const scrollPos = window.scrollY + 200;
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
      {/* Floating Apple Liquid-Glass Pill Navbar (Strata Voxel + Alter scroll progress) */}
      <div className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <header
          className={`pointer-events-auto relative mx-auto max-w-6xl overflow-hidden rounded-full apple-glass-nav t-surface ${
            scrolled ? 'scale-[0.992]' : ''
          }`}
        >
          <div className="flex h-[58px] items-center justify-between gap-3 px-3.5 sm:px-5">
            {/* Brand Wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2.5 text-[var(--ink-primary)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0] rounded-full pr-2"
            >
              <BrandMark className="h-7.5 w-7.5" variant={isDark ? 'dark' : 'light'} />
              <span className="font-display text-[16px] sm:text-[17px] font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                {SITE_CONFIG.name}
              </span>
            </a>

            {/* Center Nav with Sliding Bubbly Glass Highlight Pill */}
            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="hidden lg:flex items-center gap-0.5 rounded-full bg-white/[0.04] dark:bg-white/[0.05] border border-[var(--border-hairline)] p-1"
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
                    className={`relative px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0] ${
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
                        className="absolute inset-0 -z-10 rounded-full border border-[var(--border-glass)] bg-[var(--bg-glass-pill-hover)] shadow-[inset_0_1px_0_var(--glass-rim)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1">
                      {link.label}
                      {link.external && (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[var(--accent-alpine-bright)]"
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="hidden xl:inline-flex items-center px-2.5 py-1.5 text-[13px] font-medium font-mono-num text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap shrink-0 t-surface rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>

              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="apple-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              <a
                href="#contact"
                className="apple-bubble-btn glass-sheen inline-flex h-9 items-center justify-center rounded-full bg-[var(--btn-contrast-bg)] px-4.5 text-[13px] font-semibold text-[var(--btn-contrast-text)] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
              >
                Get started
              </a>
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
                className="apple-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)]"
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
                className="apple-glass-pill flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)]"
              >
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Alter Scroll-Linked Telemetry Progress Hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: pageProgress }}
            className="h-[2px] w-full origin-left bg-gradient-to-r from-[#E0633C] via-[#F2845C] to-[#3AA7D6]"
          />
        </header>
      </div>

      {/* Translucent Frosted-Glass Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-md flex justify-end lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { x: '100%' }}
              animate={{ x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
              transition={BUBBLE_SPRING}
              className="glass-drawer h-full w-[min(340px,88vw)] p-6 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <BrandMark className="h-7.5 w-7.5" variant={isDark ? 'dark' : 'light'} />
                    <span className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      {SITE_CONFIG.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="apple-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-primary)]"
                  >
                    <X className="h-4.5 w-4.5" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-10 flex flex-col gap-2">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-lg font-semibold text-[var(--ink-primary)] hover:bg-white/[0.08] t-surface"
                    >
                      <span>{link.label}</span>
                      {link.external && (
                        <ArrowUpRight className="h-4 w-4 text-[var(--accent-alpine-bright)]" />
                      )}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 border-t border-[var(--border-hairline)] pt-5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="block text-center font-mono-num text-sm font-medium text-[var(--ink-secondary)]"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="apple-bubble-btn flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--btn-contrast-bg)] px-6 text-sm font-semibold text-[var(--btn-contrast-text)]"
                >
                  Get started
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Monumental Full-Bleed Spatial Hero (Nocturno Orb + Solid/Outlined Type + Cubo Portal Stage) */}
      <section
        id="top"
        className="relative min-h-[100dvh] w-full overflow-hidden bg-[var(--bg-canvas)] text-[var(--ink-primary)] pt-[92px] sm:pt-[104px] pb-16 sm:pb-24 t-surface"
      >
        <AmbientGlassBubbles variant="hero" />

        {/* Nocturno Procedural Liquid Obsidian & Caustic Glass Orb */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[18px] left-1/2 -translate-x-1/2 z-0 h-[380px] w-[380px] sm:h-[520px] sm:w-[520px] lg:h-[620px] lg:w-[620px] opacity-90"
        >
          <LiquidOrbCanvas theme={theme} className="h-full w-full" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative pt-10 pb-10 sm:pt-14 sm:pb-12 text-center flex flex-col items-center">
            <ViewfinderCorners className="hidden sm:block opacity-75" />

            <h1 className="font-display text-[clamp(2.35rem,5.2vw,4.55rem)] font-extrabold leading-[1.01] tracking-[-0.04em] text-[var(--ink-primary)] max-w-5xl">
              <span className="block">Websites that earn the call.</span>
              <span className="block mt-1">
                Systems that{' '}
                <span className="display-outline">never miss one.</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[16px] sm:text-[18px] leading-[1.62] text-[var(--ink-body)]">
              Custom mobile-first websites, 60-second missed-call text-back, and practical AI
              training crafted in {SITE_CONFIG.region}.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              <motion.a
                href="#work"
                whileHover={prefersReduced ? undefined : { y: -2, scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                transition={LIFT_SPRING}
                className="glass-sheen inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--accent-copper-btn)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-copper-hover)] shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_14px_34px_-12px_rgba(224,99,60,0.62)] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
              >
                <span>View live builds</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <a
                href={SITE_CONFIG.aiFieldGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-glass-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[var(--ink-primary)] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
              >
                <span>Explore AI Field Guide</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent-alpine-bright)]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Cubo Agency 3D Scroll-Tilting Obsidian Portal Stage */}
          <div ref={portalRef} className="mt-2 sm:mt-4">
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : {
                      rotateX: portalRotateX,
                      scale: portalScale,
                      y: portalY,
                      transformPerspective: 1200,
                    }
              }
              className="apple-glass-card relative overflow-hidden rounded-[30px] p-2.5 sm:p-3.5 shadow-[var(--card-shadow)]"
            >
              <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden rounded-[22px] bg-[#0A0E12]">
                <img
                  src={SITE_CONFIG.heroImageSrc}
                  alt="KCG Consulting architectural studio workspace crafting bespoke Southern Oregon websites"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0E12]/80 via-[#0A0E12]/12 to-transparent"
                />

                {/* Desktop/Tablet: Floating Translucent Proof Pills over lower photo */}
                <div className="hidden sm:grid absolute inset-x-6 bottom-6 grid-cols-3 gap-2.5">
                  {HERO_PROOF_ITEMS.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.25 + idx * 0.08, ease: KCG_EASE }}
                      className="rounded-2xl border border-white/20 bg-[#0A0E12]/66 px-4 py-3 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                    >
                      <p className="font-display text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#F4F7FA] tabular leading-none">
                        {item.metric}
                      </p>
                      <p className="mt-1 text-[12.5px] leading-snug text-[#DCE5EE]">
                        {item.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Mobile: Crisp unclipped stacked proof pills right below the studio photo */}
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:hidden">
                {HERO_PROOF_ITEMS.map((item) => (
                  <div
                    key={`mobile-${item.label}`}
                    className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-glass-track)] px-4 py-2.5 flex items-baseline justify-between gap-3"
                  >
                    <p className="font-display text-base font-bold tracking-[-0.02em] text-[var(--ink-primary)] tabular shrink-0">
                      {item.metric}
                    </p>
                    <p className="text-[12.5px] leading-snug text-[var(--ink-secondary)] text-right">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Strata Voxel Live Capability Ticker with Accessible Pause/Play Toggle */}
              <div className="mt-2.5 flex items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-glass-track)] px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => setMarqueePaused((p) => !p)}
                  aria-label={
                    marqueePaused
                      ? 'Play capability ticker'
                      : 'Pause capability ticker'
                  }
                  className="apple-glass-pill flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
                >
                  {marqueePaused ? (
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  )}
                </button>

                <div
                  className="relative flex-1 overflow-hidden"
                  style={{
                    maskImage:
                      'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
                  }}
                >
                  <div
                    className={`kcg-marquee-track ${marqueePaused ? 'marquee-paused' : ''}`}
                  >
                    {[...CAPABILITY_TICKER, ...CAPABILITY_TICKER].map((label, idx) => (
                      <span
                        key={`${label}-${idx}`}
                        className="inline-flex items-center gap-3 px-5 text-[13px] font-medium text-[var(--ink-secondary)] whitespace-nowrap"
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            idx % 2 === 0 ? 'bg-[#E0633C]' : 'bg-[#3AA7D6]'
                          }`}
                        />
                        <span>{label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
