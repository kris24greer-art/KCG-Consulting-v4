import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  Play,
  X,
} from 'lucide-react';
import {
  HERO_PROOF_ITEMS,
  HOW_IT_WORKS_STEPS,
  NAV_LINKS,
  SITE_CONFIG,
} from '../data/kcgSiteData';
import { BrandMark } from './BrandMark';
import { KCG_EASE, LIFT_SPRING } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

export function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('#capabilities');
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['capabilities', 'pricing', 'work', 'about'];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveNav(`#${visible.target.id}`);
        }
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen && !overviewOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setOverviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen, overviewOpen]);

  return (
    <>
      {/* Floating Apple-Style Frosted Glass Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-6xl glass-nav rounded-full px-4 sm:px-6 transition-all duration-300 ${
            scrolled ? 'py-2.5' : 'py-3'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="#top"
              aria-label="KCG Consulting home"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] rounded-full py-0.5"
            >
              <BrandMark />
            </a>

            {/* Desktop Nav Track */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-1 rounded-full apple-glass-track p-1"
            >
              {NAV_LINKS.map((link) => {
                const isExternal = 'external' in link && link.external;
                const isActive = !isExternal && activeNav === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onClick={() => {
                      if (!isExternal) setActiveNav(link.href);
                    }}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                      isActive
                        ? 'text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={LIFT_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-[rgba(255,253,250,0.88)] border border-white/85 shadow-[0_4px_12px_-6px_rgba(30,27,24,0.16)]"
                      />
                    )}
                    <span className="inline-flex items-center gap-1">
                      <span>{link.label}</span>
                      {isExternal && (
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-65" aria-hidden="true" />
                      )}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Desktop Direct Phone + Primary CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-mono-num text-[12.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] t-surface whitespace-nowrap"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { y: 0 }}
                transition={LIFT_SPRING}
                className="glass-sheen inline-flex h-10 items-center justify-center rounded-full bg-[#1E1B18] px-5 text-[13px] font-semibold text-[#F5F0EB] hover:bg-[#312C27] whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                Discovery Coffee
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden apple-glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Glass Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: KCG_EASE }}
              className="pointer-events-auto lg:hidden mx-auto mt-2.5 max-w-6xl glass-drawer rounded-[24px] p-5"
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isExternal = 'external' in link && link.external;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium text-[var(--ink-primary)] hover:bg-white/60 t-surface"
                    >
                      <span>{link.label}</span>
                      {isExternal && (
                        <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-5 text-[14px] font-semibold text-[#F5F0EB]"
                >
                  <span>{SITE_CONFIG.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="apple-glass-pill inline-flex h-11 items-center justify-center rounded-full text-[13.5px] font-mono-num font-medium text-[var(--ink-primary)]"
                >
                  Call or Text {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3-Step Overview Modal (Triggered by Centered Frosted Play Button) */}
      <AnimatePresence>
        {overviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1E1B18]/45 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="How KCG Consulting works"
            onClick={() => setOverviewOpen(false)}
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.26, ease: KCG_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="glass-drawer relative w-full max-w-2xl rounded-[28px] p-6 sm:p-8 text-[var(--ink-primary)]"
            >
              <button
                type="button"
                onClick={() => setOverviewOpen(false)}
                aria-label="Close overview"
                className="apple-glass-pill absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                2-Minute Plain-English Overview
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-[2.25rem] font-medium leading-[1.08] tracking-[-0.02em]">
                Close the Dabbling-to-Workflow Gap.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                Most teams dabble with free AI chat on their own — and nothing actually sticks. We
                build one real workflow inside your own business tools first, prove it saves hours,
                and scale only when it pays off.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {HOW_IT_WORKS_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-white/75 bg-white/55 p-4"
                  >
                    <p className="font-mono-num text-[11px] font-semibold text-[var(--accent-mocha)]">
                      {step.number}
                    </p>
                    <p className="mt-1.5 text-[14px] font-semibold text-[var(--ink-primary)]">
                      {step.title}
                    </p>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--ink-secondary)]">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-hairline)]">
                <p className="text-[12.5px] text-[var(--ink-muted)]">
                  You own 100% of your accounts, domain, data, and brand.
                </p>
                <a
                  href="#contact"
                  onClick={() => setOverviewOpen(false)}
                  className="glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-6 text-[13.5px] font-semibold text-[#F5F0EB] hover:bg-[#312C27] t-surface"
                >
                  <span>{SITE_CONFIG.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Warm Neutral Quiet Luxury Editorial Hero */}
      <section
        id="top"
        className="relative overflow-hidden bg-[var(--bg-canvas)] topo-surface text-[var(--ink-primary)] border-b border-[var(--border-hairline)] pt-24 pb-16 sm:pt-28 sm:pb-22"
      >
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
              <span>Southern Oregon &amp; Statewide Oregon</span>
            </motion.p>

            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.05, ease: KCG_EASE }}
              className="mt-5 font-display text-[clamp(2.7rem,5.4vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.025em] text-[var(--ink-primary)] text-balance"
            >
              Close the Dabbling-to-Workflow Gap.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.12, ease: KCG_EASE }}
              className="mx-auto mt-4 max-w-2xl text-[15.5px] sm:text-[16.5px] leading-[1.66] text-[var(--ink-secondary)]"
            >
              Plain-English AI workflow implementation, team training, and Operational &amp; Lead
              Flow Audits for small businesses (2–20+ active seats). Start with a $295 pilot — you
              own 100% of your accounts, domain, data, and brand.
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
                className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-7 text-[14px] font-semibold text-[#F5F0EB] hover:bg-[#312C27] whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                <span>{SITE_CONFIG.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>

              <a
                href="#pricing"
                className="apple-glass-pill inline-flex h-12 items-center justify-center rounded-full px-7 text-[14px] font-semibold text-[#1E1B18] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
              >
                See Transparent Pricing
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
                className="group relative block aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-[rgba(255,255,255,0.72)] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                style={{
                  background:
                    'linear-gradient(155deg, rgba(240,235,228,0.94) 0%, rgba(229,221,211,0.92) 56%, rgba(217,207,194,0.94) 100%)',
                }}
              >
                <MountainRidgeContours
                  variant="divider"
                  className="absolute inset-x-0 bottom-0 h-[58%] opacity-85"
                />

                {/* Centered Translucent Frosted Play Button */}
                <div className="absolute inset-0 z-10 flex items-center justify-center pb-6 sm:pb-0">
                  <span className="flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-white/80 bg-[rgba(252,249,245,0.62)] [-webkit-backdrop-filter:blur(24px)_saturate(165%)] [backdrop-filter:blur(24px)_saturate(165%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_20px_42px_-16px_rgba(30,27,24,0.18)] transition-[transform,background-color,box-shadow] duration-250 group-hover:-translate-y-1 group-hover:bg-[rgba(255,253,250,0.84)]">
                    <Play
                      className="h-5 w-5 sm:h-7 sm:w-7 translate-x-0.5 fill-[#8C7260]/20 text-[#1E1B18]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </span>
                </div>

                {/* Single Quiet Editorial Caption at Bottom */}
                <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-3 sm:px-6 sm:pb-5 pt-6 flex items-center justify-center text-center">
                  <span className="text-[11px] sm:text-[12.5px] font-medium tracking-[0.02em] text-[#5B534B]">
                    How the $295 Core-Team Pilot Works · 2-Minute Overview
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:divide-x sm:divide-[var(--border-hairline)]">
              {HERO_PROOF_ITEMS.map((item) => (
                <div key={item.metric} className="sm:px-4 first:sm:pl-0 last:sm:pr-0 text-center sm:text-left">
                  <p className="font-display text-[1.75rem] font-medium leading-none text-[var(--ink-primary)]">
                    {item.metric}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-[var(--ink-secondary)]">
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
