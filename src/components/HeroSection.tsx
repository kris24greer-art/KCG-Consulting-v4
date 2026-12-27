import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, Play, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/kcgSiteData';
import { BrandMark } from './BrandMark';
import { KCG_EASE, LIFT_SPRING } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

const EXPLAINER_CHAPTERS = [
  {
    num: '01',
    title: 'The Speed Gap',
    summary: '77% of U.S. businesses now use AI regularly, yet very few local teams have real daily workflows.',
  },
  {
    num: '02',
    title: 'Sales & Lead Reply',
    summary: 'Leads get a natural reply in seconds instead of hours — saving 4.8 hours per week (Gartner 2026).',
  },
  {
    num: '03',
    title: 'Check & Approve Office Admin',
    summary: 'Workflows draft replies and update notes so your staff simply review and click approve.',
  },
  {
    num: '04',
    title: 'Built to Grow Your Team',
    summary: '4× more businesses use AI to support and hire staff than cut jobs (Intuit QuickBooks 2026).',
  },
  {
    num: '05',
    title: '$295 Core-Team Pilot',
    summary: '2–3 hr on-site visit, #1 workflow built live for up to 3 seats, 100% credited within 30 days.',
  },
  {
    num: '06',
    title: 'Free 30-Min Discovery Coffee',
    summary: 'Sit down with Kris, review the tools you already pay for, and spot your #1 bottleneck.',
  },
] as const;

export function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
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
    if (!mobileMenuOpen && !videoModalOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        setVideoModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen, videoModalOpen]);

  return (
    <>
      {/* Borderless Editorial Header that crystallizes into Apple Frosted Glass on Scroll */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-6xl rounded-full px-4 sm:px-6 transition-[background-color,box-shadow,border-color,padding] duration-300 ${
            scrolled
              ? 'glass-nav py-2.5'
              : 'bg-[rgba(245,240,235,0.42)] [-webkit-backdrop-filter:blur(16px)] [backdrop-filter:blur(16px)] border border-white/50 py-3'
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

            {/* Single-line Desktop Navigation */}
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
                    className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                      isActive
                        ? 'text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={LIFT_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-[rgba(255,253,250,0.92)] border border-white/85 shadow-[0_4px_12px_-6px_rgba(30,27,24,0.16)]"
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
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="tabular text-[13.5px] font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] t-surface whitespace-nowrap"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { y: 0 }}
                transition={LIFT_SPRING}
                className="glass-sheen inline-flex h-10 items-center justify-center rounded-full bg-[#1E1B18] px-5 text-[13.5px] font-semibold text-[#F5F0EB] hover:bg-[#312C27] whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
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
                  className="apple-glass-pill inline-flex h-11 items-center justify-center rounded-full text-[14px] tabular font-medium text-[var(--ink-primary)]"
                >
                  Call or text {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cinematic v5 Explainer Video Modal (Ready for final MP4 drop-in) */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#1E1B18]/55 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="KCG Consulting 2-Minute Film Overview"
            onClick={() => setVideoModalOpen(false)}
          >
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.26, ease: KCG_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="glass-drawer relative w-full max-w-3xl rounded-[28px] p-5 sm:p-7 text-[var(--ink-primary)] my-auto"
            >
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close film overview"
                className="apple-glass-pill absolute right-5 top-5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* 16:9 Cinema Frame — Ready for /media/kcg-explainer-v5.mp4 */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-white/75 bg-[#EAE4DC]">
                <img
                  src="/images/explainer-poster.webp"
                  alt="KCG Consulting Quiet Luxury 2-Minute Overview poster frame"
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(30,27,24,0.18) 0%, rgba(30,27,24,0.52) 100%)',
                  }}
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-[rgba(245,240,235,0.85)] text-[#1E1B18] shadow-lg">
                    <Play className="h-6 w-6 translate-x-0.5 fill-[#1E1B18]/15" aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-display text-[1.7rem] sm:text-[2rem] font-medium text-[#F5F0EB] leading-tight">
                    2-Minute Overview Film — Final Render In Progress
                  </p>
                  <p className="mt-1.5 max-w-md text-[13.5px] text-[#F5F0EB]/88">
                    Our narrated Quiet Luxury walkthrough (1:47) is currently rendering and will play
                    directly here. Preview the six chapters below.
                  </p>
                </div>
              </div>

              {/* 6-Chapter Script Preview */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {EXPLAINER_CHAPTERS.map((ch) => (
                  <div
                    key={ch.num}
                    className="border-t border-[var(--border-hairline)] pt-3"
                  >
                    <p className="tabular text-[12px] font-semibold text-[var(--accent-mocha)]">
                      {ch.num} · {ch.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                      {ch.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13.5px] text-[var(--ink-secondary)]">
                  Want to see how this applies to your team right now?
                </span>
                <a
                  href="#contact"
                  onClick={() => setVideoModalOpen(false)}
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

      {/* Chapter 1: Full-Bleed Sunlit Architectural Editorial Hero */}
      <section
        id="top"
        className="relative min-h-[92dvh] flex flex-col justify-between overflow-hidden bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] pt-28 pb-12 sm:pt-36 sm:pb-16"
      >
        {/* Full-Bleed Art-Directed Architectural Photography */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <img
            src="/images/hero-quiet-luxury.webp"
            alt=""
            width={1920}
            height={1080}
            fetchPriority="high"
            className="h-full w-full object-cover object-[24%_center] sm:object-center"
          />
          {/* Subtle Warm Linen Atmospheric Veil for Effortless Typography Contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(245,240,235,0.88) 0%, rgba(245,240,235,0.68) 46%, rgba(245,240,235,0.16) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                'linear-gradient(180deg, rgba(245,240,235,0) 0%, rgba(245,240,235,0.92) 85%, #F5F0EB 100%)',
            }}
          />
        </div>

        {/* Subtle Signature Southern Oregon Ridge Contours Along Lower Horizon */}
        <MountainRidgeContours
          variant="hero"
          className="absolute inset-x-0 bottom-0 z-[1] opacity-75"
        />

        {/* Upper Editorial Composition: Monumental Left-Anchored Serif Type */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 my-auto py-8 sm:py-12">
          <div className="max-w-3xl">
            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, ease: KCG_EASE }}
              className="font-display text-[clamp(3.2rem,6.5vw,5.75rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[var(--ink-primary)] text-balance"
            >
              Close the Dabbling-to-Workflow Gap.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.08, ease: KCG_EASE }}
              className="mt-6 max-w-xl text-[16.5px] sm:text-[18px] leading-[1.58] text-[var(--ink-secondary)]"
            >
              Hands-on AI workflow implementation, team training, and Operational &amp; Lead Flow
              Audits for teams of 2 to 20+ active seats.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.62, delay: 0.14, ease: KCG_EASE }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { y: 0 }}
                transition={LIFT_SPRING}
                className="glass-sheen inline-flex h-12 sm:h-13 items-center justify-center gap-2.5 rounded-full bg-[#1E1B18] px-8 text-[14.5px] font-semibold text-[#F5F0EB] hover:bg-[#312C27] whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                <span>{SITE_CONFIG.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Lower Horizon: Floating Frosted v5 Explainer Video Teaser Card */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.22, ease: KCG_EASE }}
          className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 mt-6"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-[14px] leading-[1.6] text-[var(--ink-secondary)]">
              Start with a <strong className="font-semibold text-[var(--ink-primary)]">$295 Core-Team Pilot</strong> —
              100% credited within 30 days. You own 100% of your accounts, domain, data, and brand.
            </p>

            {/* Bespoke Frosted Video Teaser Card */}
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              aria-label="Open 2-minute overview film preview"
              className="group glass-panel glass-card-surface flex items-center gap-4 rounded-[22px] p-2.5 pr-5 text-left cursor-pointer max-w-md w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
            >
              <div className="relative h-[74px] w-[124px] shrink-0 overflow-hidden rounded-[15px] border border-white/75">
                <img
                  src="/images/explainer-poster.webp"
                  alt="2-minute overview film thumbnail"
                  width={248}
                  height={148}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-[#1E1B18]/18">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-[rgba(252,249,245,0.88)] text-[#1E1B18] shadow-sm">
                    <Play className="h-3.5 w-3.5 translate-x-0.5 fill-[#1E1B18]/20" aria-hidden="true" />
                  </span>
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display text-[1.35rem] font-medium leading-tight text-[var(--ink-primary)]">
                  2-Minute Overview Film
                </p>
                <p className="mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                  1:47 · How the $295 Pilot works
                </p>
              </div>
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
