import { useMemo, useState, type CSSProperties } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import {
  CORE_ENGINE_PRICING,
  FOUNDING_BUNDLE,
  GROWTH_MULTIPLIERS,
  SITE_CONFIG,
  type PlanSelection,
} from '../data/kcgSiteData';
import { calculateCoreBuildSelection } from '../utils/siteLogic';
import { EditorialReveal, LIFT_SPRING } from './MotionPrimitives';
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
      label: `Founding Partner — All-In Bundle (${ex.seats} Seats)`,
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
        {/* Direct Editorial Heading — Zero Eyebrow */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-[var(--border-hairline)]">
          <div className="max-w-2xl">
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Start with a $295 Pilot. Scale one clean line item at a time.
              </h2>
            </EditorialReveal>
          </div>
          <p className="max-w-md text-[15px] leading-[1.64] text-[var(--ink-secondary)]">
            Every dollar maps to active AI seats or optional flat Growth Multipliers — never
            bundled bloat or surprise retainers.
          </p>
        </div>

        {/* 1. Core-Team Pilot Architectural Band */}
        <div className="py-10 border-b border-[var(--border-hairline)] grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-display text-[2.1rem] sm:text-[2.5rem] font-medium leading-tight text-[var(--ink-primary)]">
                Core-Team Pilot
              </h3>
              <span className="tabular text-[1.5rem] font-semibold text-[var(--accent-mocha-deep)]">
                ${CORE_ENGINE_PRICING.pilotFlat} flat upfront
              </span>
              <span className="text-[14px] text-[var(--ink-muted)]">
                Up to {CORE_ENGINE_PRICING.pilotMaxSeats} active seats
              </span>
            </div>
            <p className="mt-3 max-w-2xl text-[15.5px] leading-[1.66] text-[var(--ink-secondary)]">
              A 2–3 hour working session (online, or on-site in Southern Oregon) where we build your #1 workflow bottleneck live inside your
              own tools and lead a 90-minute team walkthrough. Expand within 30 days and 100% of
              your $295 is credited toward your full build.
            </p>
            <p className="mt-3 max-w-2xl text-[14px] leading-[1.6] text-[var(--ink-muted)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                Conditional 30-Day Time-Saved Guarantee:
              </strong>{' '}
              Complete the walkthrough, provide agreed access, and use the workflow for 14 days — if
              the agreed target isn&apos;t met, we include a 7-day tune-up window before a full
              refund.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <motion.button
              type="button"
              onClick={handleSelectPilot}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { y: 0 }}
              transition={LIFT_SPRING}
              className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#D4B483] px-7 text-[14.5px] font-semibold text-[#0F0E0D] hover:bg-[#E3C79A] cursor-pointer t-surface"
            >
              <span>Book the $295 Pilot</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        {/* 2. Core Engine + Tactile Seat Slider Estimator */}
        <div className="py-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Core Engine Reference Ledger */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-[2rem] sm:text-[2.25rem] font-medium leading-[1.08] text-[var(--ink-primary)]">
              Core Engine: AI Implementation &amp; Team Training
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.64] text-[var(--ink-secondary)]">
              {CORE_ENGINE_PRICING.activeSeatDefinition}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-6 py-5 border-t border-b border-[var(--border-hairline)]">
              <div>
                <p className="text-[13.5px] font-medium text-[var(--ink-muted)]">
                  One-time build &amp; training
                </p>
                <p className="mt-1 font-display text-[2.3rem] font-medium leading-none text-[var(--ink-primary)] tabular">
                  ${CORE_ENGINE_PRICING.buildPerSeat}
                  <span className="font-body text-[14px] font-normal text-[var(--ink-secondary)]">
                    {' '}
                    / active seat
                  </span>
                </p>
              </div>
              <div>
                <p className="text-[13.5px] font-medium text-[var(--ink-muted)]">
                  Ongoing monthly support
                </p>
                <p className="mt-1 font-display text-[2.3rem] font-medium leading-none text-[var(--ink-primary)] tabular">
                  ${CORE_ENGINE_PRICING.monthlyPerSeat}
                  <span className="font-body text-[14px] font-normal text-[var(--ink-secondary)]">
                    {' '}
                    / active seat / mo
                  </span>
                </p>
              </div>
            </div>

            {/* Clean Semantic HTML Reference Table */}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-hairline)] text-[13px] font-semibold text-[var(--ink-muted)]">
                    <th className="py-3 pr-4">Active seats</th>
                    <th className="py-3 px-4">One-time build &amp; training</th>
                    <th className="py-3 pl-4">Ongoing monthly support</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-hairline)] text-[15px]">
                  {CORE_ENGINE_PRICING.seatExamples.map((count) => {
                    const isSelected = seats === count;
                    return (
                      <tr
                        key={count}
                        onClick={() => setSeats(count)}
                        className={`cursor-pointer t-surface ${
                          isSelected ? 'bg-[rgba(212,180,131,0.10)]' : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <td className="py-3.5 pr-4 font-semibold text-[var(--ink-primary)]">
                          {count} active seats
                        </td>
                        <td className="py-3.5 px-4 tabular text-[var(--ink-primary)]">
                          ${(count * CORE_ENGINE_PRICING.buildPerSeat).toLocaleString()}
                        </td>
                        <td className="py-3.5 pl-4 tabular font-medium text-[var(--accent-mocha-deep)]">
                          ${(count * CORE_ENGINE_PRICING.monthlyPerSeat).toLocaleString()}/mo
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 text-[14.5px] leading-[1.55] text-[var(--ink-secondary)]">
              {CORE_ENGINE_PRICING.monthlyIncludes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-mocha)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
              {CORE_ENGINE_PRICING.clientAiLicenseNote}
            </p>
          </div>

          {/* Right: Single Frosted Tactile Estimator Panel (Range Slider + Clean Switches) */}
          <div className="lg:col-span-5 glass-panel rounded-[26px] p-6 sm:p-8">
            <h4 className="font-display text-[1.75rem] font-medium leading-tight text-[var(--ink-primary)]">
              Estimate your exact build
            </h4>

            {/* Smooth Tactile Range Slider */}
            <div className="mt-6">
              <div className="flex items-baseline justify-between">
                <label htmlFor="seat-range" className="text-[14px] font-medium text-[var(--ink-secondary)]">
                  Active AI seats
                </label>
                <span className="font-display text-[2rem] font-medium leading-none text-[var(--ink-primary)] tabular">
                  {seats}
                </span>
              </div>
              <input
                id="seat-range"
                type="range"
                min={2}
                max={25}
                value={seats}
                onChange={(e) => setSeats(Number(e.target.value))}
                style={{ '--fill': `${((seats - 2) / 23) * 100}%` } as CSSProperties}
                className="kcg-range mt-3 w-full cursor-pointer"
              />
              <div className="relative mt-2 flex justify-between text-[12.5px] text-[var(--ink-muted)] tabular">
                <span>2 seats</span>
                <span className="absolute left-[34.8%] -translate-x-1/2">10 seats</span>
                <span>25 seats</span>
              </div>
            </div>

            {/* Clean Hairline Switches (Zero Nested Boxes) */}
            <div className="mt-6 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] text-[14.5px]">
              <label className="flex items-center justify-between gap-3 py-3.5 cursor-pointer">
                <span className="flex items-center gap-3 text-[var(--ink-primary)]">
                  <input
                    type="checkbox"
                    checked={applyFoundingBundle || includeWebsiteHub}
                    disabled={applyFoundingBundle}
                    onChange={(e) => setIncludeWebsiteHub(e.target.checked)}
                    className="kcg-switch"
                  />
                  Website &amp; Conversion Hub
                </span>
                <span className="tabular text-[13.5px] text-[var(--ink-muted)]">+$750 · $149/mo</span>
              </label>

              <label className="flex items-center justify-between gap-3 py-3.5 cursor-pointer">
                <span className="flex items-center gap-3 text-[var(--ink-primary)]">
                  <input
                    type="checkbox"
                    checked={applyFoundingBundle || includeSocialReviews}
                    disabled={applyFoundingBundle}
                    onChange={(e) => setIncludeSocialReviews(e.target.checked)}
                    className="kcg-switch"
                  />
                  Social &amp; Reviews Engine
                </span>
                <span className="tabular text-[13.5px] text-[var(--ink-muted)]">+$250 · $299/mo</span>
              </label>

              <label className="flex items-center justify-between gap-3 py-3.5 cursor-pointer">
                <span className="flex items-center gap-3 font-semibold text-[var(--ink-primary)]">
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
                    className="kcg-switch"
                  />
                  Founding All-In Bundle
                </span>
                <span className="tabular text-[13.5px] font-semibold text-[var(--accent-mocha-deep)]">
                  -$1,000 · -15%/mo
                </span>
              </label>

              <label className="flex items-center justify-between gap-3 py-3.5 cursor-pointer">
                <span className="flex items-center gap-3 text-[var(--ink-primary)]">
                  <input
                    type="checkbox"
                    checked={applyPilotCredit}
                    onChange={(e) => setApplyPilotCredit(e.target.checked)}
                    className="kcg-switch"
                  />
                  Apply $295 Pilot credit
                </span>
                <span className="tabular text-[13.5px] text-[var(--ink-muted)]">-$295 upfront</span>
              </label>
            </div>

            {/* Live Totals */}
            <div className="mt-6 space-y-2">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[14px] text-[var(--ink-secondary)]">
                  {applyPilotCredit ? 'Upfront due after Pilot credit' : 'One-time build'}
                </span>
                <span className="font-display text-[2rem] font-medium text-[var(--ink-primary)] tabular">
                  ${(applyPilotCredit ? summary.afterPilotDue : summary.finalUpfront).toLocaleString()}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[14px] text-[var(--ink-secondary)]">
                  Monthly KCG support
                </span>
                <span className="font-display text-[1.6rem] font-medium text-[var(--accent-mocha-deep)] tabular">
                  ${summary.finalMonthly.toLocaleString()}/mo
                </span>
              </div>
              {applyFoundingBundle && (
                <p className="pt-2 text-[13px] font-medium text-[var(--accent-mocha-deep)]">
                  Founding savings: ${summary.setupSavings.toLocaleString()} setup waived + $
                  {summary.monthlySavings.toLocaleString()}/mo locked while active.
                </p>
              )}
            </div>

            <motion.button
              type="button"
              onClick={handleContinueEstimate}
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { y: 0 }}
              transition={LIFT_SPRING}
              className="mt-6 glass-sheen inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D4B483] px-6 text-[14.5px] font-semibold text-[#0F0E0D] hover:bg-[#E3C79A] cursor-pointer t-surface"
            >
              <span>Attach Estimate &amp; Book Coffee</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>

        {/* Mountain Ridge Horizon */}
        <MountainRidgeContours variant="divider" className="my-10 h-12 opacity-80" />

        {/* 3. Optional Flat Growth Multipliers — Clean Two-Column Architectural Split */}
        <div className="py-6">
          <div className="max-w-2xl">
            <h3 className="font-display text-[2rem] sm:text-[2.35rem] font-medium leading-[1.08] text-[var(--ink-primary)]">
              Optional flat Growth Multipliers
            </h3>
            <p className="mt-2.5 text-[15px] leading-[1.64] text-[var(--ink-secondary)]">
              Bolt onto your Core AI workflows once they prove ROI — flat monthly pricing with zero
              per-seat math and zero double-charged lead messaging.
            </p>
          </div>

          <div className="mt-8 grid gap-10 md:grid-cols-2 md:divide-x md:divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] py-8">
            {Object.values(GROWTH_MULTIPLIERS).map((mult, idx) => (
              <div key={mult.id} className={idx === 1 ? 'md:pl-10' : 'md:pr-10'}>
                <h4 className="font-display text-[1.75rem] font-medium leading-tight text-[var(--ink-primary)]">
                  {mult.name}
                </h4>
                <p className="mt-2 tabular text-[1.35rem] font-semibold text-[var(--ink-primary)]">
                  ${mult.setupFee.toLocaleString()}{' '}
                  <span className="text-[14px] font-normal text-[var(--ink-secondary)]">
                    one-time build +
                  </span>{' '}
                  <span className="text-[var(--accent-mocha-deep)]">${mult.monthlyRate}/mo</span>{' '}
                  <span className="text-[14px] font-normal text-[var(--ink-secondary)]">flat</span>
                </p>
                <p className="mt-3 text-[15px] leading-[1.64] text-[var(--ink-secondary)]">
                  {mult.summary}
                </p>
                <ul className="mt-4 space-y-2 text-[14.5px] leading-[1.55] text-[var(--ink-secondary)]">
                  {mult.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-mocha)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[13.5px] text-[var(--ink-muted)]">{mult.scaleNote}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Founding Partner — All-In Bundle (5 Spots Total) */}
        <div className="mt-10 glass-panel rounded-[28px] p-6 sm:p-9">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h3 className="font-display text-[2rem] sm:text-[2.25rem] font-medium leading-[1.08] text-[var(--ink-primary)]">
                Founding Partner: All-In Bundle ({FOUNDING_BUNDLE.spotsOpen} of{' '}
                {FOUNDING_BUNDLE.spotsTotal} spots)
              </h3>
              <p className="mt-2 max-w-2xl text-[15px] leading-[1.62] text-[var(--ink-secondary)]">
                5-person example combining Core AI + Website Hub + Social &amp; Reviews Engine:
                both Multiplier setup fees ($1,000) waived and 15% off KCG monthly fees locked while
                active.
              </p>
            </div>
            <button
              type="button"
              onClick={handleSelectFounding5}
              className="apple-glass-pill shrink-0 inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-[14px] font-semibold text-[#F0ECE6] cursor-pointer"
            >
              <span>Claim a Founding Spot</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6">
            <table className="bundle-table w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] text-[13px] font-semibold text-[var(--ink-muted)]">
                  <th className="py-3 pr-4">5-person team (Core + Web + Social)</th>
                  <th className="py-3 px-4">Standard</th>
                  <th className="py-3 px-4 text-[var(--ink-primary)]">Founding Partner</th>
                  <th className="py-3 pl-4">Savings</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)] text-[15px]">
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[var(--ink-primary)]">
                    Upfront build (Core + Web + Social)
                  </td>
                  <td data-label="Standard" className="py-3.5 px-4 tabular text-[var(--ink-muted)]">
                    <s>${ex.upfrontStandard.toLocaleString()}</s>
                  </td>
                  <td data-label="Founding Partner" className="py-3.5 px-4 tabular font-semibold text-[var(--ink-primary)]">
                    ${ex.upfrontFounding.toLocaleString()}
                  </td>
                  <td data-label="Savings" className="py-3.5 pl-4 text-[14px] text-[var(--accent-mocha-deep)] font-medium">
                    Web $750 + Social $250 setup waived — save $1,000
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[var(--ink-primary)]">
                    After $295 Pilot credit
                  </td>
                  <td data-label="Standard" className="py-3.5 px-4 tabular text-[var(--ink-muted)]">
                    ${ex.afterPilotStandard.toLocaleString()}
                  </td>
                  <td data-label="Founding Partner" className="py-3.5 px-4 tabular font-semibold text-[var(--ink-primary)]">
                    ${ex.afterPilotFounding.toLocaleString()} due
                  </td>
                  <td data-label="Savings" className="py-3.5 pl-4 text-[14px] text-[var(--ink-secondary)]">
                    100% of Pilot credited within 30 days
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-semibold text-[var(--ink-primary)]">
                    Monthly KCG support
                  </td>
                  <td data-label="Standard" className="py-3.5 px-4 tabular text-[var(--ink-muted)]">
                    <s>${ex.monthlyStandard}/mo</s>
                  </td>
                  <td data-label="Founding Partner" className="py-3.5 px-4 tabular font-semibold text-[var(--ink-primary)]">
                    ${ex.monthlyFounding}/mo
                  </td>
                  <td data-label="Savings" className="py-3.5 pl-4 text-[14px] text-[var(--accent-mocha-deep)] font-medium">
                    15% off KCG monthly fees locked while active — save ${ex.monthlySavings}/mo
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="mt-4 pt-4 border-t border-[var(--border-hairline)] text-[14px] text-[var(--ink-secondary)]">
            {FOUNDING_BUNDLE.otherSizesNote}
          </p>
        </div>

        {/* 5. Referral Credit Editorial Note */}
        <p className="mt-8 text-center text-[15px] leading-[1.64] text-[var(--ink-secondary)]">
          <strong className="font-semibold text-[var(--ink-primary)]">Referral credit:</strong>{' '}
          {SITE_CONFIG.referralCreditCopy}
        </p>
      </div>
    </section>
  );
}
