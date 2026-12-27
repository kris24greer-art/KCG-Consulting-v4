import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Gift,
  Layers,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  CORE_ENGINE_PRICING,
  FOUNDING_BUNDLE,
  GROWTH_MULTIPLIERS,
  SITE_CONFIG,
  type PlanSelection,
} from '../data/kcgSiteData';
import { calculateCoreBuildSelection } from '../utils/siteLogic';
import { GlassCard } from './GlassCard';
import { EditorialReveal, LIFT_SPRING, SectionIndexHeader } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

interface PricingSectionProps {
  onSelectPlan: (selection: PlanSelection) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [seats, setSeats] = useState<number>(5);
  const [includeWebsiteHub, setIncludeWebsiteHub] = useState<boolean>(false);
  const [includeSocialReviews, setIncludeSocialReviews] = useState<boolean>(false);
  const [applyFoundingBundle, setApplyFoundingBundle] = useState<boolean>(false);
  const [applyPilotCredit, setApplyPilotCredit] = useState<boolean>(true);
  const prefersReduced = useReducedMotion();

  const summary = useMemo(
    () =>
      calculateCoreBuildSelection({
        seats,
        includeWebsiteHub,
        includeSocialReviews,
        applyFoundingBundle,
        applyPilotCredit,
      }),
    [seats, includeWebsiteHub, includeSocialReviews, applyFoundingBundle, applyPilotCredit],
  );

  const handleSelectPilot = () => {
    onSelectPlan({
      mode: 'pilot',
      intakeOption: 'Core-Team Pilot ($295)',
      label: 'Core-Team Pilot ($295 Flat · Up to 3 Active Seats)',
      summaryLine:
        'Core-Team Pilot · $295 flat upfront (up to 3 active seats, 100% credited within 30 days)',
      estimatedUpfront: CORE_ENGINE_PRICING.pilotFlat,
      estimatedMonthly: 0,
    });
  };

  const handleSelectFounding5 = () => {
    const ex = FOUNDING_BUNDLE.example5Person;
    onSelectPlan({
      mode: 'founding-bundle',
      intakeOption: 'Founding All-In Bundle',
      label: `Founding Local Partner — All-In Bundle (${ex.seats} Seats)`,
      summaryLine: `Founding All-In Bundle (${ex.seats} seats) · $${ex.upfrontFounding} upfront ($${ex.afterPilotFounding} due after $295 Pilot credit) · $${ex.monthlyFounding}/mo (Save $1,000 setup + 15% monthly)`,
      estimatedUpfront: ex.upfrontFounding,
      estimatedMonthly: ex.monthlyFounding,
    });
  };

  const handleContinueEstimate = () => {
    const mode = applyFoundingBundle
      ? 'founding-bundle'
      : includeWebsiteHub || includeSocialReviews
        ? 'multiplier'
        : 'core';
    const intakeOption = applyFoundingBundle
      ? 'Founding All-In Bundle'
      : includeWebsiteHub || includeSocialReviews
        ? 'Website/Social Multiplier'
        : 'Core AI Team Training';

    onSelectPlan({
      mode,
      intakeOption,
      label: summary.label,
      summaryLine: summary.summaryLine,
      estimatedUpfront: applyPilotCredit ? summary.afterPilotDue : summary.finalUpfront,
      estimatedMonthly: summary.finalMonthly,
    });
  };

  const ex = FOUNDING_BUNDLE.example5Person;

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[var(--bg-canvas)] topo-surface text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionIndexHeader label="Transparent Pricing" className="mb-4" />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Start with a $295 Pilot. Scale one clean line item at a time.
              </h2>
            </EditorialReveal>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
            Every dollar is mapped to active AI seats or optional flat Growth Multipliers — never
            bundled bloat or surprise agency retainers.
          </p>
        </div>

        {/* 1. Core-Team Pilot Spotlight Card */}
        <GlassCard variant="bordered" className="mt-10 p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1B18] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F5F0EB]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Recommended Starting Point
                </span>
                <span className="text-[12px] font-medium text-[var(--accent-mocha)]">
                  Up to {CORE_ENGINE_PRICING.pilotMaxSeats} active seats · 100% credited within 30 days
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-[2rem] sm:text-[2.35rem] font-medium leading-[1.08] text-[var(--ink-primary)]">
                Core-Team Pilot —{' '}
                <span className="font-mono-num">${CORE_ENGINE_PRICING.pilotFlat}</span> Flat Upfront
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                A 2–3 hour on-site visit where we build your #1 headache workflow live inside your
                own tools and lead a 90-minute plain-English team walkthrough. Expand within 30 days
                and 100% of your $295 is credited toward your full build.
              </p>

              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[rgba(252,249,245,0.65)] px-4 py-3 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha)]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-[var(--ink-primary)]">
                    Conditional 30-Day Time-Saved Guarantee:
                  </strong>{' '}
                  Complete the walkthrough, provide agreed access, and use the workflow for 14 days
                  — if the agreed time-saved target isn&apos;t met, we include a 7-day tune-up
                  window before a full refund.
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
              <motion.button
                type="button"
                onClick={handleSelectPilot}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { y: 0 }}
                transition={LIFT_SPRING}
                className="glass-sheen w-full lg:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-7 text-[14px] font-semibold text-[#F5F0EB] hover:bg-[#312C27] cursor-pointer t-surface"
              >
                <span>Book the $295 Pilot</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
              <a
                href="#contact"
                className="text-[12.5px] font-medium text-[var(--accent-mocha)] hover:text-[var(--ink-primary)] t-surface text-center lg:text-right"
              >
                Or start with a Free 30-Min Discovery Coffee →
              </a>
            </div>
          </div>
        </GlassCard>

        {/* 2. Core Engine — Per-Seat AI Implementation & Team Training */}
        <div className="mt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                Core Engine · Active AI Users Only
              </p>
              <h3 className="mt-1.5 font-display text-[2rem] sm:text-[2.35rem] font-medium leading-[1.08] text-[var(--ink-primary)]">
                AI Implementation &amp; Team Training
              </h3>
            </div>
            <p className="max-w-md text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
              {CORE_ENGINE_PRICING.activeSeatDefinition}
            </p>
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {/* Rate Structure & Seat Reference Table */}
            <GlassCard variant="panel" className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="grid gap-4 sm:grid-cols-2 pb-5 border-b border-[var(--border-hairline)]">
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      One-Time Build &amp; Training
                    </p>
                    <p className="mt-1.5 font-display text-[2.25rem] font-medium leading-none text-[var(--ink-primary)]">
                      <span className="font-mono-num">${CORE_ENGINE_PRICING.buildPerSeat}</span>
                      <span className="font-body text-[14px] font-normal text-[var(--ink-secondary)]">
                        {' '}
                        / active seat
                      </span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      Monthly Support (Ongoing)
                    </p>
                    <p className="mt-1.5 font-display text-[2.25rem] font-medium leading-none text-[var(--ink-primary)]">
                      <span className="font-mono-num">${CORE_ENGINE_PRICING.monthlyPerSeat}</span>
                      <span className="font-body text-[14px] font-normal text-[var(--ink-secondary)]">
                        {' '}
                        / active seat / mo
                      </span>
                    </p>
                  </div>
                </div>

                {/* Semantic HTML Seat Reference Table */}
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        <th className="py-2.5 pr-4">Active Seats</th>
                        <th className="py-2.5 px-4">One-Time Build &amp; Training</th>
                        <th className="py-2.5 pl-4">Ongoing Monthly Support</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)] text-[14px]">
                      {CORE_ENGINE_PRICING.seatExamples.map((count) => {
                        const isSelected = seats === count;
                        return (
                          <tr
                            key={count}
                            onClick={() => setSeats(count)}
                            className={`cursor-pointer t-surface ${
                              isSelected ? 'bg-[rgba(140,114,96,0.10)]' : 'hover:bg-white/40'
                            }`}
                          >
                            <td className="py-3 pr-4 font-semibold text-[var(--ink-primary)]">
                              {count} active seats
                            </td>
                            <td className="py-3 px-4 font-mono-num text-[var(--ink-primary)]">
                              ${(count * CORE_ENGINE_PRICING.buildPerSeat).toLocaleString()}
                            </td>
                            <td className="py-3 pl-4 font-mono-num font-medium text-[var(--accent-mocha-deep)]">
                              ${(count * CORE_ENGINE_PRICING.monthlyPerSeat).toLocaleString()}/mo
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2 text-[13.5px] text-[var(--ink-secondary)]">
                  {CORE_ENGINE_PRICING.monthlyIncludes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 pt-4 border-t border-[var(--border-hairline)] text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                {CORE_ENGINE_PRICING.clientAiLicenseNote}
              </p>
            </GlassCard>

            {/* Interactive Estimator Card */}
            <GlassCard variant="bordered" className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                  Quick Team Estimator
                </p>
                <h4 className="mt-1.5 font-display text-[1.6rem] font-medium text-[var(--ink-primary)]">
                  Build your exact line items
                </h4>

                {/* Active Seats Stepper */}
                <div className="mt-4 flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[rgba(252,249,245,0.72)] px-4 py-3">
                  <div>
                    <p className="text-[12.5px] font-semibold text-[var(--ink-primary)]">
                      Active AI Seats
                    </p>
                    <p className="text-[11.5px] text-[var(--ink-muted)]">
                      Office, sales &amp; front desk
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSeats((s) => Math.max(2, s - 1))}
                      aria-label="Decrease active seats"
                      className="apple-glass-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="font-mono-num w-8 text-center text-[16px] font-semibold text-[var(--ink-primary)]">
                      {seats}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSeats((s) => Math.min(30, s + 1))}
                      aria-label="Increase active seats"
                      className="apple-glass-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-primary)] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Optional Stackable Toggles */}
                <div className="mt-3 space-y-2">
                  <label className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-white/45 px-3.5 py-2.5 cursor-pointer">
                    <span className="flex items-center gap-2.5 text-[13px] font-medium text-[var(--ink-primary)]">
                      <input
                        type="checkbox"
                        checked={applyFoundingBundle || includeWebsiteHub}
                        disabled={applyFoundingBundle}
                        onChange={(e) => setIncludeWebsiteHub(e.target.checked)}
                        className="h-4 w-4 accent-[#1E1B18]"
                      />
                      Website &amp; Conversion Hub
                    </span>
                    <span className="font-mono-num text-[12px] text-[var(--ink-secondary)]">
                      +$750 · $149/mo
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-white/45 px-3.5 py-2.5 cursor-pointer">
                    <span className="flex items-center gap-2.5 text-[13px] font-medium text-[var(--ink-primary)]">
                      <input
                        type="checkbox"
                        checked={applyFoundingBundle || includeSocialReviews}
                        disabled={applyFoundingBundle}
                        onChange={(e) => setIncludeSocialReviews(e.target.checked)}
                        className="h-4 w-4 accent-[#1E1B18]"
                      />
                      Social &amp; Reviews Engine
                    </span>
                    <span className="font-mono-num text-[12px] text-[var(--ink-secondary)]">
                      +$250 · $299/mo
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(140,114,96,0.4)] bg-[rgba(140,114,96,0.08)] px-3.5 py-2.5 cursor-pointer">
                    <span className="flex items-center gap-2.5 text-[13px] font-semibold text-[var(--ink-primary)]">
                      <input
                        type="checkbox"
                        checked={applyFoundingBundle}
                        onChange={(e) => {
                          const next = e.target.checked;
                          setApplyFoundingBundle(next);
                          if (next) {
                            setIncludeWebsiteHub(true);
                            setIncludeSocialReviews(true);
                          }
                        }}
                        className="h-4 w-4 accent-[#1E1B18]"
                      />
                      Founding All-In Bundle
                    </span>
                    <span className="font-mono-num text-[11.5px] font-semibold text-[var(--accent-mocha-deep)]">
                      -$1,000 &amp; -15%/mo
                    </span>
                  </label>

                  <label className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-white/45 px-3.5 py-2.5 cursor-pointer">
                    <span className="flex items-center gap-2.5 text-[13px] font-medium text-[var(--ink-primary)]">
                      <input
                        type="checkbox"
                        checked={applyPilotCredit}
                        onChange={(e) => setApplyPilotCredit(e.target.checked)}
                        className="h-4 w-4 accent-[#1E1B18]"
                      />
                      Apply $295 Pilot Credit
                    </span>
                    <span className="font-mono-num text-[12px] text-[var(--ink-secondary)]">
                      -$295 upfront
                    </span>
                  </label>
                </div>

                {/* Live Computed Summary */}
                <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[rgba(252,249,245,0.82)] p-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[12.5px] font-medium text-[var(--ink-secondary)]">
                      {applyPilotCredit ? 'Upfront due after $295 Pilot credit' : 'Total one-time build'}
                    </span>
                    <span className="font-mono-num text-[1.45rem] font-semibold text-[var(--ink-primary)]">
                      ${(applyPilotCredit ? summary.afterPilotDue : summary.finalUpfront).toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-3">
                    <span className="text-[12.5px] font-medium text-[var(--ink-secondary)]">
                      Monthly KCG support
                    </span>
                    <span className="font-mono-num text-[1.25rem] font-semibold text-[var(--accent-mocha-deep)]">
                      ${summary.finalMonthly.toLocaleString()}/mo
                    </span>
                  </div>
                  {applyFoundingBundle && (
                    <p className="mt-2 pt-2 border-t border-[var(--border-hairline)] text-[11.5px] font-medium text-[var(--accent-mocha-deep)]">
                      Founding savings: ${summary.setupSavings.toLocaleString()} setup waived + $
                      {summary.monthlySavings.toLocaleString()}/mo locked discount.
                    </p>
                  )}
                </div>
              </div>

              <motion.button
                type="button"
                onClick={handleContinueEstimate}
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { y: 0 }}
                transition={LIFT_SPRING}
                className="mt-5 glass-sheen inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-6 text-[14px] font-semibold text-[#F5F0EB] hover:bg-[#312C27] cursor-pointer t-surface"
              >
                <span>Attach Estimate &amp; Book Coffee</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </GlassCard>
          </div>
        </div>

        {/* Mountain Ridge Divider */}
        <MountainRidgeContours variant="divider" className="my-14 sm:my-16 h-12 opacity-80" />

        {/* 3. Optional Flat Growth Multipliers */}
        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                Optional Flat Stackable Add-Ons
              </p>
              <h3 className="mt-1.5 font-display text-[2rem] sm:text-[2.35rem] font-medium leading-[1.08] text-[var(--ink-primary)]">
                Growth Multipliers
              </h3>
            </div>
            <p className="max-w-md text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
              Bolt onto your Core AI workflows once they prove ROI — flat monthly pricing with zero
              per-seat math and zero double-charged lead messaging.
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {Object.values(GROWTH_MULTIPLIERS).map((mult) => (
              <GlassCard
                key={mult.id}
                variant="panel"
                className="p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-mocha)]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Optional Flat Multiplier
                    </span>
                    <span className="font-mono-num text-[12px] text-[var(--ink-muted)]">
                      No per-seat fees
                    </span>
                  </div>

                  <h4 className="mt-3 font-display text-[1.75rem] font-medium leading-tight text-[var(--ink-primary)]">
                    {mult.name}
                  </h4>

                  <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 pb-4 border-b border-[var(--border-hairline)]">
                    <span className="font-mono-num text-[1.75rem] font-semibold text-[var(--ink-primary)]">
                      ${mult.setupFee.toLocaleString()}
                    </span>
                    <span className="text-[13px] text-[var(--ink-secondary)]">one-time build</span>
                    <span className="text-[var(--stone-line)]">+</span>
                    <span className="font-mono-num text-[1.35rem] font-semibold text-[var(--accent-mocha-deep)]">
                      ${mult.monthlyRate}/mo
                    </span>
                    <span className="text-[13px] text-[var(--ink-secondary)]">flat</span>
                  </div>

                  <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                    {mult.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-[13.5px] text-[var(--ink-secondary)]">
                    {mult.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-5 pt-4 border-t border-[var(--border-hairline)] text-[12.5px] text-[var(--ink-muted)]">
                  {mult.scaleNote}
                </p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* 4. Founding Local Partner — All-In Bundle (5 Spots Total) */}
        <GlassCard variant="bordered" className="mt-10 p-6 sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                Founding Local Partner · {FOUNDING_BUNDLE.spotsOpen} of {FOUNDING_BUNDLE.spotsTotal}{' '}
                Spots Open Total
              </p>
              <h3 className="mt-1.5 font-display text-[2rem] sm:text-[2.25rem] font-medium leading-[1.08] text-[var(--ink-primary)]">
                All-In Bundle — 5-Person Example
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                Combine Core AI + Website Hub + Social &amp; Reviews Engine: both Multiplier setup
                fees ($1,000 total) are waived and 15% off KCG monthly fees is locked while active.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSelectFounding5}
              className="apple-glass-pill shrink-0 inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[13.5px] font-semibold text-[#1E1B18] cursor-pointer"
            >
              <span>Claim a Founding Spot</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  <th className="py-3 pr-4">5-Person Team (Core + Web + Social)</th>
                  <th className="py-3 px-4">Standard</th>
                  <th className="py-3 px-4 text-[var(--ink-primary)]">Founding Partner</th>
                  <th className="py-3 pl-4">Your Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)] text-[14.5px]">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[var(--ink-primary)]">
                    Upfront Build (Core + Web + Social)
                  </td>
                  <td className="py-3.5 px-4 font-mono-num text-[var(--ink-muted)] line-through">
                    ${ex.upfrontStandard.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 font-mono-num font-semibold text-[var(--ink-primary)]">
                    ${ex.upfrontFounding.toLocaleString()}
                  </td>
                  <td className="py-3.5 pl-4 text-[13px] text-[var(--accent-mocha-deep)] font-medium">
                    Web $750 + Social $250 setup waived — save $1,000
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[var(--ink-primary)]">
                    After $295 Pilot Credit
                  </td>
                  <td className="py-3.5 px-4 font-mono-num text-[var(--ink-muted)]">
                    ${ex.afterPilotStandard.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 font-mono-num font-semibold text-[var(--ink-primary)]">
                    ${ex.afterPilotFounding.toLocaleString()} due
                  </td>
                  <td className="py-3.5 pl-4 text-[13px] text-[var(--ink-secondary)]">
                    100% of Pilot credited within 30 days
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[var(--ink-primary)]">
                    Monthly KCG Support
                  </td>
                  <td className="py-3.5 px-4 font-mono-num text-[var(--ink-muted)] line-through">
                    ${ex.monthlyStandard}/mo
                  </td>
                  <td className="py-3.5 px-4 font-mono-num font-semibold text-[var(--ink-primary)]">
                    ${ex.monthlyFounding}/mo
                  </td>
                  <td className="py-3.5 pl-4 text-[13px] text-[var(--accent-mocha-deep)] font-medium">
                    15% off KCG monthly fees locked while active — save ${ex.monthlySavings}/mo
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 pt-4 border-t border-[var(--border-hairline)] text-[13px] text-[var(--ink-secondary)]">
            {FOUNDING_BUNDLE.otherSizesNote}
          </p>
        </GlassCard>

        {/* 5. Referral Credit Banner */}
        <GlassCard variant="subtle" className="mt-6 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/75 bg-white/65 text-[var(--accent-mocha)]">
              <Gift className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                Local Referral Credit
              </p>
              <p className="mt-1 text-[14.5px] leading-relaxed text-[var(--ink-primary)]">
                {SITE_CONFIG.referralCreditCopy}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
