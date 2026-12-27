import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '../data/kcgSiteData';
import { BrandMark } from './BrandMark';
import { KCG_EASE, LIFT_SPRING } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

interface WorkbenchScenario {
  id: string;
  label: string;
  trigger: string;
  beforeTitle: string;
  beforeLines: string[];
  beforeTime: string;
  afterTitle: string;
  afterLines: string[];
  afterTime: string;
  humanControl: string;
}

const WORKBENCH_SCENARIOS: readonly WorkbenchScenario[] = [
  {
    id: 'leads',
    label: 'Lead Follow-Up',
    trigger: 'New web inquiry arrives at 2:14 PM while your team is with clients',
    beforeTitle: 'Before: Manual inbox scramble',
    beforeLines: [
      'Inquiry sits unread in a shared inbox until 7:30 PM',
      'Owner types a rushed reply from the couch after dinner',
      'No follow-up reminder set if the prospect goes quiet',
    ],
    beforeTime: '5+ hours delay · 25 min admin',
    afterTitle: 'After: Core Workflow active',
    afterLines: [
      'Instant natural reply sent in your voice within 60 seconds',
      'Lead summary & next step organized into your team tracker',
      'Polite 48-hour follow-up drafted for one-click approval',
    ],
    afterTime: 'Under 60 sec · Zero evening catch-up',
    humanControl: 'You approve outgoing templates; zero daytime voice bots.',
  },
  {
    id: 'quotes',
    label: 'Quote Requests',
    trigger: 'Customer sends 4 photos, a voicemail, and two scattered texts',
    beforeTitle: 'Before: Re-typing from scratch',
    beforeLines: [
      'Office staff hunts across email, texts, and sticky notes',
      'Estimate rebuilt manually in Word or a spreadsheet',
      'Quote goes out 3 days later after a competitor already booked',
    ],
    beforeTime: '45 min per quote · 3-day lag',
    afterTitle: 'After: Core Workflow active',
    afterLines: [
      'Notes & details extracted into your exact estimate format',
      'Scope, line items, and follow-up email drafted in 2 minutes',
      'Estimator reviews numbers, adjusts if needed, and sends same day',
    ],
    afterTime: '4 min review · Same-day turnaround',
    humanControl: 'Runs inside your paid business AI account; pricing stays human-checked.',
  },
  {
    id: 'missed-call',
    label: 'Missed-Call Text',
    trigger: 'Prospect calls while hands are full on a job or in a meeting',
    beforeTitle: 'Before: Voicemail dead end',
    beforeLines: [
      'Caller hits voicemail and immediately dials the next company',
      'Owner listens to muffled message hours later on the drive home',
      'Callback goes unanswered and the job quietly disappears',
    ],
    beforeTime: 'Lost lead · Manual callback tag',
    afterTitle: 'After: Core Workflow active',
    afterLines: [
      'Automatic local text checks in immediately during quiet hours',
      'Customer replies with what they need in plain text',
      'Clean job summary & contact details ping straight to your cell',
    ],
    afterTime: '15 sec response · Quiet hours respected',
    humanControl: 'Strictly respects Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT).',
  },
  {
    id: 'files',
    label: 'Client File Audit',
    trigger: 'Monthly intake packets, invoices, and job folders pile up',
    beforeTitle: 'Before: Digging through folders',
    beforeLines: [
      'Missing signatures or unpaid invoices caught weeks too late',
      'Every team member names and files documents differently',
      'Friday afternoon disappears into tedious folder checks',
    ],
    beforeTime: '3+ hours weekly admin',
    afterTitle: 'After: Core Workflow active',
    afterLines: [
      'Standardized naming & checklist audit flags missing items fast',
      'Polite invoice reminders & handoff notes drafted automatically',
      'Anyone in the office sees job status in 10 seconds flat',
    ],
    afterTime: '12 min weekly review',
    humanControl: '100% inside your own business workspace; data never trains public AI.',
  },
];

export function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('#capabilities');
  const [scrolled, setScrolled] = useState(false);
  const [activeScenarioId, setActiveScenarioId] = useState<string>(WORKBENCH_SCENARIOS[0].id);
  const prefersReduced = useReducedMotion();

  const activeScenario =
    WORKBENCH_SCENARIOS.find((item) => item.id === activeScenarioId) ?? WORKBENCH_SCENARIOS[0];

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
    if (!mobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Borderless Editorial Header that crystallizes into Frosted Glass on Scroll */}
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
                        className="absolute inset-0 -z-10 rounded-full bg-[rgba(255,253,250,0.9)] border border-white/85 shadow-[0_4px_12px_-6px_rgba(30,27,24,0.16)]"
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
                className="tabular text-[13.5px] font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] t-surface whitespace-nowrap"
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

      {/* Monumental Editorial Hero + Live Interactive Workflow Workbench */}
      <section
        id="top"
        className="relative overflow-hidden bg-[var(--bg-canvas)] topo-surface text-[var(--ink-primary)] border-b border-[var(--border-hairline)] pt-28 pb-16 sm:pt-32 sm:pb-24"
      >
        <MountainRidgeContours
          variant="hero"
          className="absolute inset-x-0 bottom-0 z-0 opacity-80"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          {/* Monumental Centered Display Typography — Zero Eyebrow, Single Primary CTA */}
          <div className="mx-auto max-w-4xl text-center">
            <motion.h1
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, ease: KCG_EASE }}
              className="font-display text-[clamp(3.15rem,6.6vw,5.65rem)] font-medium leading-[0.97] tracking-[-0.03em] text-[var(--ink-primary)] text-balance"
            >
              Close the Dabbling-to-Workflow Gap.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: KCG_EASE }}
              className="mx-auto mt-5 max-w-2xl text-[16px] sm:text-[17.5px] leading-[1.6] text-[var(--ink-secondary)]"
            >
              Practical AI workflow implementation, team training, and Operational &amp; Lead Flow
              Audits for teams of 2 to 20+ active seats.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: KCG_EASE }}
              className="mt-7 flex justify-center"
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

          {/* Wide Interactive Workflow Workbench — Immediate Proof Above the Fold */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.2, ease: KCG_EASE }}
            className="mx-auto mt-11 sm:mt-14 max-w-5xl"
          >
            <div className="glass-panel rounded-[28px] p-5 sm:p-8">
              {/* Connected Segmented Scenario Switcher */}
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-6 border-b border-[var(--border-hairline)]">
                <p className="text-[14px] font-medium text-[var(--ink-secondary)]">
                  Inspect a live daily workflow transformation:
                </p>
                <div
                  role="tablist"
                  aria-label="Workflow examples"
                  className="inline-flex flex-wrap items-center gap-1 rounded-full apple-glass-track p-1 self-start md:self-auto"
                >
                  {WORKBENCH_SCENARIOS.map((scenario) => {
                    const isSelected = scenario.id === activeScenario.id;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveScenarioId(scenario.id)}
                        className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                          isSelected
                            ? 'text-[var(--ink-primary)]'
                            : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="workbench-tab-pill"
                            transition={LIFT_SPRING}
                            className="absolute inset-0 -z-10 rounded-full bg-[rgba(255,253,250,0.92)] border border-white/85 shadow-[0_4px_12px_-6px_rgba(30,27,24,0.16)]"
                          />
                        )}
                        {scenario.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Before / After Split Canvas */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeScenario.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: KCG_EASE }}
                  className="pt-6"
                >
                  <p className="text-[14px] font-medium text-[var(--ink-primary)]">
                    <span className="text-[var(--accent-mocha)]">Scenario:</span>{' '}
                    {activeScenario.trigger}
                  </p>

                  <div className="mt-5 grid gap-6 md:grid-cols-2 md:divide-x md:divide-[var(--border-hairline)]">
                    {/* Before Column */}
                    <div className="md:pr-6">
                      <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                        <h2 className="text-[15px] font-semibold text-[var(--ink-muted)]">
                          {activeScenario.beforeTitle}
                        </h2>
                        <span className="tabular text-[13px] text-[var(--ink-muted)]">
                          {activeScenario.beforeTime}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[var(--ink-muted)]">
                        {activeScenario.beforeLines.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--stone-line)]"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* After Column */}
                    <div className="md:pl-6">
                      <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                        <h2 className="text-[15px] font-semibold text-[var(--ink-primary)]">
                          {activeScenario.afterTitle}
                        </h2>
                        <span className="tabular text-[13px] font-semibold text-[var(--accent-mocha-deep)]">
                          {activeScenario.afterTime}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[var(--ink-primary)]">
                        {activeScenario.afterLines.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-mocha)]"
                              aria-hidden="true"
                            />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[13.5px] text-[var(--ink-secondary)]">
                    <span>{activeScenario.humanControl}</span>
                    <span className="font-medium text-[var(--ink-primary)]">
                      Start with a $295 Core-Team Pilot · 100% credited within 30 days
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
