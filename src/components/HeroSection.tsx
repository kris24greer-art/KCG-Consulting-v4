import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, Play, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/kcgSiteData';
import { BrandMark } from './BrandMark';
import { KCG_EASE, LIFT_SPRING } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

const EXPLAINER_CHAPTERS = [
  {
    num: '01',
    title: 'The Speed Gap',
    summary: '66%–74% of U.S. small businesses use AI in some area, yet only 6% of workers automate full daily workflows.',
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
    summary: '2–3 hr working session (online, or on-site in Southern Oregon), #1 workflow built live for up to 3 seats, 100% credited within 30 days.',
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
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const ridgeY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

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
    let rafId: number | null = null;

    const computeActive = () => {
      rafId = null;
      const triggerY = window.innerHeight * 0.36;
      let current = `#${sectionIds[0]}`;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = `#${id}`;
        }
      }

      // If near the bottom of the page, highlight the final nav section (FAQ)
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 120
      ) {
        current = `#${sectionIds[sectionIds.length - 1]}`;
      }

      setActiveNav((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(computeActive);
      }
    };

    computeActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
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

  const highlightedNav = hoveredNav ?? activeNav;

  return (
    <>
      {/* Borderless Editorial Header that crystallizes into Translucent Smoked Glass on Scroll */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto max-w-6xl rounded-full px-4 sm:px-6 transition-[background-color,box-shadow,border-color,padding] duration-300 ${
            scrolled
              ? 'glass-nav py-2.5'
              : 'bg-transparent border border-transparent py-3'
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="#top"
              aria-label="KCG Consulting home"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sand)] rounded-full py-0.5"
            >
              <BrandMark />
            </a>

            {/* Single-line Translucent Smoked-Glass Nav Pill with Bouncy Hover Bubble */}
            <nav
              aria-label="Primary"
              onMouseLeave={() => setHoveredNav(null)}
              className="hidden lg:flex items-center gap-1 rounded-full apple-glass-track p-1"
            >
              {NAV_LINKS.map((link) => {
                const isExternal = 'external' in link && link.external;
                const isBubbleTarget = highlightedNav === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    onMouseEnter={() => setHoveredNav(link.href)}
                    onFocus={() => setHoveredNav(link.href)}
                    onBlur={() => setHoveredNav(null)}
                    onClick={() => {
                      if (!isExternal) setActiveNav(link.href);
                    }}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13.5px] font-medium whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sand)] ${
                      isBubbleTarget
                        ? 'text-[#F0ECE6]'
                        : 'text-[#B9AFA3] hover:text-[#F0ECE6]'
                    }`}
                  >
                    {isBubbleTarget && (
                      <motion.span
                        layoutId="nav-glass-bubble"
                        transition={{ type: 'spring', stiffness: 360, damping: 22, mass: 0.75 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[rgba(240,236,230,0.14)] border border-[rgba(212,180,131,0.42)] [-webkit-backdrop-filter:blur(14px)_saturate(170%)] [backdrop-filter:blur(14px)_saturate(170%)] shadow-[inset_0_1px_1px_rgba(255,252,246,0.34),0_6px_18px_-6px_rgba(212,180,131,0.28)]"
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

            {/* Desktop Direct Phone + Warm Ivory Pill CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={SITE_CONFIG.phoneHref}
                className="tabular text-[13.5px] font-medium text-[#B9AFA3] hover:text-[#F0ECE6] t-surface whitespace-nowrap"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
              <motion.a
                href="#contact"
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { y: 0 }}
                transition={LIFT_SPRING}
                className="glass-sheen inline-flex h-10 items-center justify-center rounded-full bg-[#F0ECE6] px-5 text-[13.5px] font-semibold text-[#0F0E0D] hover:bg-[#D4B483] whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sand)]"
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
              className="lg:hidden apple-glass-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-[#F0ECE6] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-sand)]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Smoked-Glass Drawer */}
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
                      className="flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-medium text-[#F0ECE6] hover:bg-white/10 t-surface"
                    >
                      <span>{link.label}</span>
                      {isExternal && (
                        <ArrowUpRight className="h-4 w-4 text-[#9C9184]" aria-hidden="true" />
                      )}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 pt-4 border-t border-[var(--border-hairline)] flex flex-col gap-2.5">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#D4B483] px-5 text-[14px] font-semibold text-[#0F0E0D]"
                >
                  <span>{SITE_CONFIG.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="apple-glass-pill inline-flex h-11 items-center justify-center rounded-full text-[14px] tabular font-medium text-[#F0ECE6]"
                >
                  Call or text {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cinematic v5 Explainer Video Modal */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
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
              className="glass-drawer relative w-full max-w-3xl rounded-[28px] p-5 sm:p-7 text-[#F0ECE6] my-auto"
            >
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close film overview"
                className="apple-glass-pill absolute right-5 top-5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#F0ECE6] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-[rgba(240,236,230,0.18)] bg-[#0F0E0D]">
                <img
                  src="/images/hero-obsidian-studio.webp"
                  alt="KCG Consulting 2-Minute Overview film preview"
                  width={1280}
                  height={720}
                  className="h-full w-full object-cover object-right opacity-80"
                />
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(15,14,13,0.28) 0%, rgba(15,14,13,0.72) 100%)',
                  }}
                >
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(240,236,230,0.38)] bg-[rgba(24,22,20,0.56)] [-webkit-backdrop-filter:blur(16px)] [backdrop-filter:blur(16px)] text-[#F0ECE6] shadow-lg">
                    <Play className="h-6 w-6 translate-x-0.5 fill-[#D4B483]/30 text-[#F0ECE6]" aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-display text-[1.7rem] sm:text-[2rem] font-medium text-[#F0ECE6] leading-tight">
                    2-Minute Overview Film — Rendering Soon
                  </p>
                  <p className="mt-1.5 max-w-md text-[13.5px] text-[#B9AFA3]">
                    Our narrated explainer film (1:47) will play directly here. Preview the six
                    chapters below.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {EXPLAINER_CHAPTERS.map((ch) => (
                  <div
                    key={ch.num}
                    className="border-t border-[var(--border-hairline)] pt-3"
                  >
                    <p className="tabular text-[12px] font-semibold text-[#D4B483]">
                      {ch.num} · {ch.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#B9AFA3]">
                      {ch.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[13.5px] text-[#9C9184]">
                  Want to see how this applies to your team right now?
                </span>
                <a
                  href="#contact"
                  onClick={() => setVideoModalOpen(false)}
                  className="glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#D4B483] px-6 text-[13.5px] font-semibold text-[#0F0E0D] hover:bg-[#E2C596] t-surface"
                >
                  <span>{SITE_CONFIG.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chapter 1: Warm Obsidian Full-Bleed Architectural Hero */}
      <section
        id="top"
        ref={heroRef}
        className="relative min-h-[96dvh] flex flex-col justify-between overflow-hidden bg-[#0F0E0D] text-[#F0ECE6] border-b border-[var(--border-hairline)] pt-28 pb-16 sm:pt-36 sm:pb-24"
      >
        {/* Full-Bleed Dark Honed Travertine & Misty Ridgeline Architectural Photography */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <motion.div className="absolute inset-0" style={prefersReduced ? undefined : { y: photoY }}>
            <img
              src="/images/hero-obsidian-studio.webp"
              srcSet="/images/hero-obsidian-studio.webp 1344w, /images/hero-obsidian-studio-2560.webp 2560w"
              sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
              alt=""
              width={2560}
              height={1440}
              fetchPriority="high"
              className="hero-photo h-full w-full object-cover object-[72%_center] sm:object-right"
            />
            {/* Low sun moving through the window wall */}
            <div className="hero-sunbeam absolute inset-0" />
            <div className="hero-mist absolute inset-0" />
          </motion.div>
          {/* Deep Obsidian Left Blend so Left-Anchored Ivory Type Pops at 16:1 Contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(15,14,13,0.96) 0%, rgba(15,14,13,0.86) 36%, rgba(15,14,13,0.28) 66%, rgba(15,14,13,0.12) 100%)',
            }}
          />
          {/* Extra scrim on phones, where the copy sits directly over the photo */}
          <div className="absolute inset-0 bg-[rgba(15,14,13,0.34)] sm:hidden" />
          <div
            className="absolute inset-x-0 bottom-0 h-64"
            style={{
              background:
                'linear-gradient(180deg, rgba(15,14,13,0) 0%, rgba(15,14,13,0.82) 78%, #0F0E0D 100%)',
            }}
          />
        </div>

        {/* Subtle Southern Oregon Mountain Ridge Contour Waves Gliding Along Lower Horizon */}
        <motion.div
          aria-hidden="true"
          style={prefersReduced ? undefined : { y: ridgeY }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]"
        >
          <MountainRidgeContours variant="hero" className="h-16 sm:h-28" />
        </motion.div>

        {/* Upper Editorial Composition: Monumental Left-Anchored Serif Type */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 my-auto py-8 sm:py-12">
          <div className="max-w-2xl">
            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, ease: KCG_EASE }}
              className="font-display text-[clamp(3.3rem,6.6vw,5.85rem)] font-medium leading-[0.95] tracking-[-0.03em] text-[#F0ECE6] text-balance"
            >
              Close the Dabbling-to-Workflow Gap.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.08, ease: KCG_EASE }}
              className="mt-6 max-w-xl text-[16.5px] sm:text-[18px] leading-[1.6] text-[#B9AFA3]"
            >
              Hands-on AI workflow implementation, team training, and Operational &amp; Lead Flow
              Audits for teams of 2 to 20+ active seats. Online anywhere, in person in Southern Oregon.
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
                className="glass-sheen inline-flex h-12 sm:h-13 items-center justify-center gap-2.5 rounded-full bg-[#D4B483] px-8 text-[14.5px] font-semibold text-[#0F0E0D] hover:bg-[#E3C79A] whitespace-nowrap t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0ECE6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0E0D]"
              >
                <span>{SITE_CONFIG.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Lower Horizon: Quiet Ownership Line + Translucent Smoked-Glass Film Card */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.22, ease: KCG_EASE }}
          className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 mt-6"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-sm text-[14px] leading-[1.6] text-[#B9AFA3]">
              Start with a <strong className="font-semibold text-[#F0ECE6]">$295 Core-Team Pilot</strong> —
              100% credited within 30 days. You own 100% of your accounts, domain, data, and brand.
            </p>

            {/* Film teaser: shown once SITE_CONFIG.overviewFilmReady is true */}
            {SITE_CONFIG.overviewFilmReady && <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              aria-label="Open 2-minute overview film preview"
              className="group glass-panel glass-card-surface flex items-center gap-4 rounded-[22px] p-2.5 pr-6 text-left cursor-pointer max-w-md w-full sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B483]"
            >
              <div className="relative h-[74px] w-[124px] shrink-0 overflow-hidden rounded-[15px] border border-[rgba(240,236,230,0.2)]">
                <img
                  src="/images/hero-obsidian-studio.webp"
                  alt="2-minute overview film thumbnail"
                  width={248}
                  height={148}
                  className="h-full w-full object-cover object-right transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(240,236,230,0.45)] bg-[rgba(24,22,20,0.58)] [-webkit-backdrop-filter:blur(12px)] [backdrop-filter:blur(12px)] text-[#F0ECE6] shadow-sm">
                    <Play className="h-3.5 w-3.5 translate-x-0.5 fill-[#D4B483]/35 text-[#F0ECE6]" aria-hidden="true" />
                  </span>
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-display text-[1.35rem] font-medium leading-tight text-[#F0ECE6]">
                  2-Minute Overview Film
                </p>
                <p className="mt-0.5 text-[13px] text-[#9C9184]">
                  1:47 · How the $295 Pilot works
                </p>
              </div>
            </button>}
          </div>
        </motion.div>
      </section>
    </>
  );
}
