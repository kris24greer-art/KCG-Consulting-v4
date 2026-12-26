import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  Phone,
  Play,
  X,
} from 'lucide-react';
import {
  HERO_PROOF_ITEMS,
  NAV_LINKS,
  SITE_CONFIG,
} from '../data/kcgSiteData';
import { BrandMark } from './BrandMark';
import {
  AmbientGlassBubbles,
  BUBBLE_SPRING,
  KCG_EASE,
  LIFT_SPRING,
} from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

const OVERVIEW_SLIDES = [
  {
    index: '01',
    title: 'Practical AI Team Training',
    summary:
      'We help your existing team turn repetitive emails, quotes, and daily admin into simple, private shortcuts so people get more done and keep their weekends back.',
    note: 'Works with any website · Private business AI plans',
  },
  {
    index: '02',
    title: 'Websites & Instant Lead Reply',
    summary:
      'Fast custom websites built in 5 to 7 days with automatic missed-call text-back (respecting Oregon HB 3865 quiet hours: 8:30 AM–7:30 PM PT), Google profile care, and review capture.',
    note: 'No daytime voice bots by default · You approve every message',
  },
  {
    index: '03',
    title: 'Direct Local Partnership',
    summary:
      'Built by Kris Greer in Central Point, Oregon with plain-English honesty and handshake trust. You own 100% of your domain and brand from Day 1.',
    note: '(541) 414-5546 · Kris@kcgconsultingor.com',
  },
] as const;

export function HeroSection() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeNav, setActiveNav] = useState<string>('#capabilities');
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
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
    if (!mobileMenuOpen && !overviewOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setOverviewOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen, overviewOpen]);

  const highlightedNav = hoveredNav ?? activeNav;

  return (
    <>
      {/* Floating Apple Frosted-Glass Pill Navigation */}
      <div className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <header
          className={`pointer-events-auto mx-auto max-w-6xl rounded-full glass-nav t-surface ${
            scrolled ? 'border-white/75' : ''
          }`}
        >
          <div className="flex h-[62px] items-center justify-between gap-3 px-4 sm:px-6">
            <a
              href="#top"
              aria-label="KCG Consulting Home"
              className="inline-flex items-center rounded-full py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
            >
              <BrandMark />
            </a>

            {/* Center Nav with Gliding Frosted Bubble */}
            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredNav(null)}
              className="hidden lg:flex items-center gap-0.5 rounded-full apple-glass-track p-1"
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
                    className={`relative px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 rounded-full t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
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
                        className="absolute inset-0 z-0 rounded-full bg-[rgba(252,250,246,0.82)] border border-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_4px_12px_-6px_rgba(30,27,24,0.18)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1">
                      {link.label}
                      {link.external && (
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                      )}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Right Phone & Primary Espresso CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href={SITE_CONFIG.phoneHref}
                className="hidden xl:inline-flex items-center gap-1.5 text-[12.5px] font-medium font-mono-num text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] whitespace-nowrap shrink-0 t-surface rounded-full px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>

              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { y: 0 }}
                transition={LIFT_SPRING}
                className="glass-sheen inline-flex h-10 items-center justify-center rounded-full bg-[#1E1B18] px-5 text-[13px] font-semibold text-[#EFEAE1] hover:bg-[#342F2A] whitespace-nowrap shrink-0 t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                Book a Quick Chat
              </motion.a>
            </div>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="apple-glass-pill flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-primary)] lg:hidden cursor-pointer"
            >
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </header>
      </div>

      {/* Frosted-Glass Mobile Drawer */}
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
            className="fixed inset-0 z-50 h-[100dvh] bg-[#1E1B18]/28 backdrop-blur-lg p-4 sm:p-6 flex flex-col lg:hidden"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={BUBBLE_SPRING}
              className="glass-drawer flex-1 rounded-[28px] p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <BrandMark />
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
                    className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-[28px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)] hover:bg-white/35 t-surface"
                  >
                    <span>{link.label}</span>
                    {link.external ? (
                      <ArrowUpRight className="h-5 w-5 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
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
                  <Phone className="h-4 w-4 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="glass-sheen flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-6 text-sm font-semibold text-[#EFEAE1] hover:bg-[#342F2A] t-surface"
                >
                  <span>Book a Quick Chat</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Overview Lightbox Modal */}
      <AnimatePresence>
        {overviewOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="overview-modal-title"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOverviewOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/45 backdrop-blur-md p-4 sm:p-6"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
              transition={BUBBLE_SPRING}
              onClick={(event) => event.stopPropagation()}
              className="glass-drawer w-full max-w-3xl rounded-[28px] p-6 sm:p-9 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha-deep)]">
                    KCG Consulting · Overview
                  </p>
                  <h2
                    id="overview-modal-title"
                    className="mt-1.5 font-display text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--ink-primary)]"
                  >
                    Calm tools built for real local teams.
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOverviewOpen(false)}
                  aria-label="Close overview"
                  className="apple-glass-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {OVERVIEW_SLIDES.map((slide) => (
                  <div
                    key={slide.index}
                    className="glass-panel rounded-[20px] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="font-mono-num text-[11px] font-medium text-[var(--accent-mocha-deep)]">
                        {slide.index}
                      </span>
                      <h3 className="mt-2 font-display text-[22px] font-semibold leading-tight text-[var(--ink-primary)]">
                        {slide.title}
                      </h3>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                        {slide.summary}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[var(--border-hairline)] text-[11.5px] font-medium text-[var(--ink-muted)]">
                      {slide.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-[var(--border-hairline)]">
                <a
                  href={SITE_CONFIG.aiFieldGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-glass-pill inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-5 text-[13.5px] font-semibold text-[var(--ink-primary)]"
                >
                  <span>Walk through the AI Field Guide</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onClick={() => setOverviewOpen(false)}
                  className="glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-6 text-[13.5px] font-semibold text-[#EFEAE1] hover:bg-[#342F2A] t-surface"
                >
                  <span>Book a Quick Chat</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dimmed Open-View Editorial Hero */}
      <section
        id="top"
        className="relative overflow-hidden bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] pt-24 pb-16 sm:pt-28 sm:pb-22"
      >
        <AmbientGlassBubbles variant="hero" />

        <MountainRidgeContours
          variant="hero"
          className="absolute inset-x-0 bottom-0 z-0 opacity-85"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: KCG_EASE }}
              className="eyebrow-glass-pill inline-flex items-center gap-2 px-4 py-1.5 text-[12px] font-medium text-[var(--ink-secondary)]"
            >
              <span>Central Point, Oregon</span>
              <span aria-hidden="true" className="text-[var(--stone-line)]">·</span>
              <span>Southern Oregon &amp; Statewide</span>
            </motion.p>

            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.05, ease: KCG_EASE }}
              className="mt-5 font-display text-[clamp(2.7rem,5.4vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.025em] text-[var(--ink-primary)] text-balance"
            >
              Practical AI training and sites built to book more work.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.12, ease: KCG_EASE }}
              className="mx-auto mt-4 max-w-2xl text-[15.5px] sm:text-[16.5px] leading-[1.66] text-[var(--ink-secondary)]"
            >
              Plain-English AI training that helps your team get more done and keep their weekends
              back, paired with fast websites and instant lead follow-up. You own 100% of your
              domain and brand.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: KCG_EASE }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
            >
              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { y: 0 }}
                transition={LIFT_SPRING}
                className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-7 text-[14px] font-semibold text-[#EFEAE1] hover:bg-[#342F2A] whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                <span>Book a Quick Chat</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <a
                href="#demos"
                className="apple-glass-pill inline-flex h-12 items-center justify-center rounded-full px-7 text-[14px] font-semibold text-[#1E1B18] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
              >
                Explore Demos
              </a>
            </motion.div>
          </div>

          {/* Widescreen 16:9 Frosted-Glass Preview Frame with Centered Play Button */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.24, ease: KCG_EASE }}
            className="mx-auto mt-9 sm:mt-11 max-w-3xl"
          >
            <div className="glass-panel rounded-[30px] p-2.5 sm:p-3">
              <button
                type="button"
                onClick={() => setOverviewOpen(true)}
                aria-label="Open 2-minute overview of how KCG Consulting works"
                className="group relative block aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[rgba(255,252,247,0.52)] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                style={{
                  background:
                    'linear-gradient(155deg, rgba(226,219,208,0.88) 0%, rgba(208,198,184,0.84) 55%, rgba(194,181,164,0.86) 100%)',
                }}
              >
                <MountainRidgeContours
                  variant="divider"
                  className="absolute inset-x-0 bottom-0 h-[58%] opacity-85"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 right-[18%] h-52 w-52 rounded-full opacity-55"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,253,248,0.75) 0%, rgba(255,253,248,0) 74%)',
                  }}
                />

                {/* Centered Translucent Frosted Play Button */}
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                  <span className="flex h-20 w-20 sm:h-22 sm:w-22 items-center justify-center rounded-full border border-white/75 bg-[rgba(250,247,242,0.46)] backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_42px_-16px_rgba(30,27,24,0.28)] transition-[transform,background-color,box-shadow] duration-250 group-hover:-translate-y-1 group-hover:bg-[rgba(252,250,246,0.68)]">
                    <Play
                      className="h-7 w-7 sm:h-8 sm:w-8 translate-x-0.5 fill-[#1E1B18]/12 text-[#1E1B18]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Single Quiet Editorial Caption at Bottom */}
                <div className="absolute inset-x-0 bottom-0 z-10 px-6 pb-5 pt-10 flex items-center justify-center">
                  <span className="text-[12.5px] font-medium tracking-[0.02em] text-[#3A332C]">
                    How KCG Consulting Works · 2-Minute Overview
                  </span>
                </div>
              </button>
            </div>
          </motion.div>

          {/* Quiet 3-Column Frosted Proof Strip */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: KCG_EASE }}
            className="mx-auto mt-8 max-w-3xl glass-panel rounded-[24px] px-6 py-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[var(--border-hairline)]">
              {HERO_PROOF_ITEMS.map((item, idx) => (
                <div
                  key={item.label}
                  className={
                    idx === 0
                      ? 'sm:pr-6 sm:text-center'
                      : idx === 1
                        ? 'sm:px-6 sm:text-center'
                        : 'sm:pl-6 sm:text-center'
                  }
                >
                  <p className="font-display text-3xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] tabular leading-none">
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
