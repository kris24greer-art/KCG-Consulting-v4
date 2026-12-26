import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileCheck2,
  KeyRound,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  AI_TRAINING_TIERS,
  CORE_TIERS,
  OPERATIONS_AUTOPILOT_ADDON,
  SITE_CONFIG,
  TIER3_OVERHAUL,
  type AiTrainingTier,
  type CoreTierId,
  type PlanSelection,
} from '../data/kcgSiteData';
import { calculatePlanSelection } from '../utils/siteLogic';
import { GlassCard } from './GlassCard';
import {
  AmbientGlassBubbles,
  EditorialReveal,
  LIFT_SPRING,
  SectionIndexHeader,
} from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

interface PricingSectionProps {
  onSelectPlan: (selection: PlanSelection) => void;
}

const TERMS_CARDS = [
  {
    icon: KeyRound,
    title: '100% Ownership Day 1',
    detail:
      'You own 100% of your domain and brand from day one. Optional $1,750 static code buyout after Month 6 ($0 after 24 months).',
  },
  {
    icon: FileCheck2,
    title: 'Plain-English Agreement',
    detail:
      'Simple 6-month initial term on core website plans, then month-to-month with 30-day written notice. No surprise agency fees.',
  },
  {
    icon: ShieldCheck,
    title: 'Oregon SMS & Privacy',
    detail:
      'Automated text follow-ups respect Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT), and AI training uses paid business plans so data stays private.',
  },
] as const;

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [selectedTier, setSelectedTier] = useState<CoreTierId>('tier2');
  const [includeAutopilot, setIncludeAutopilot] = useState(false);
  const prefersReduced = useReducedMotion();

  const summary = useMemo(
    () =>
      calculatePlanSelection(selectedTier, {
        operationsAutopilot: includeAutopilot,
      }),
    [selectedTier, includeAutopilot],
  );

  const handleContinueCore = () => {
    onSelectPlan({
      mode: 'core',
      label: summary.label,
      summaryLine: summary.summaryLine,
      contract6MoValue: summary.contract6MoValue,
    });
  };

  const handleSelectOverhaul = () => {
    onSelectPlan({
      mode: 'overhaul',
      label: 'Tier 3: Full Local Authority',
      summaryLine:
        'Tier 3: Full Local Authority · From $2,995 Founding setup (Save $1,000) · From $895/mo',
      contract6MoValue:
        TIER3_OVERHAUL.foundingSetupStart +
        TIER3_OVERHAUL.monthlyStart * SITE_CONFIG.initialCommitmentMonths,
    });
  };

  const handleSelectAiTraining = (tier: AiTrainingTier) => {
    onSelectPlan({
      mode: 'ai-training',
      label: `AI Team Training: ${tier.name} (${tier.teamSize})`,
      summaryLine: `AI Team Training — ${tier.name} (${tier.teamSize}) · ${tier.sprintLabel} 1-Week Launch Sprint + ${tier.monthlyLabel} Monthly Advisory`,
      contract6MoValue:
        tier.sprintPrice + tier.monthlyPrice * SITE_CONFIG.initialCommitmentMonths,
    });
  };

  const tier1Savings = CORE_TIERS.tier1.standardSetup - CORE_TIERS.tier1.foundingSetup;
  const tier2Savings = CORE_TIERS.tier2.standardSetup - CORE_TIERS.tier2.foundingSetup;
  const tier3Savings =
    TIER3_OVERHAUL.standardSetupStart - TIER3_OVERHAUL.foundingSetupStart;

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[var(--bg-surface)] topo-surface text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <AmbientGlassBubbles variant="pricing" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Approved Slogan */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <SectionIndexHeader label="Transparent Pricing" className="mb-4" />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Clear scope. Straightforward pricing.
              </h2>
            </EditorialReveal>
          </div>

          <GlassCard as="aside" variant="panel" className="max-w-md px-6 py-5">
            <blockquote className="text-[15px] leading-relaxed text-[var(--ink-primary)] font-medium">
              <p className="font-display text-[22px] italic font-medium leading-snug">
                &ldquo;If that catches just one job per month that you would have missed, doesn&apos;t
                Tier 2 pay for itself?&rdquo;
              </p>
              <footer className="mt-2 text-xs font-mono-num text-[var(--ink-muted)]">
                — {SITE_CONFIG.founder}, {SITE_CONFIG.name}
              </footer>
            </blockquote>
          </GlassCard>
        </div>

        {/* PATH 1 (LEAD OFFER) */}
        <div id="pricing-path-1" className="mt-14 scroll-mt-28">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-6">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-mocha-deep)]">
                Path 1 · Lead Offer
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-[38px] font-medium leading-[1.06] tracking-[-0.02em] text-[var(--ink-primary)]">
                AI Team Training &amp; Monthly Advisory
              </h3>
            </div>
            <p className="max-w-sm text-[13px] leading-relaxed text-[var(--ink-secondary)]">
              Works with any existing website. Requires a paid business AI plan billed directly to
              your business (~$20–$200/mo) for full data privacy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 items-stretch">
            {AI_TRAINING_TIERS.map((tier) => (
              <GlassCard
                key={tier.id}
                as="article"
                variant={tier.recommended ? 'bordered' : 'panel'}
                className="p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span className="font-mono-num text-[var(--ink-muted)]">
                      {tier.teamSize}
                    </span>
                    {tier.recommended && (
                      <span className="rounded-full bg-[var(--accent-mocha-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-mocha-deep)]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h4 className="mt-2.5 font-display text-[28px] font-semibold leading-tight text-[var(--ink-primary)]">
                    {tier.name}
                  </h4>

                  <div className="mt-5 border-y border-[var(--border-hairline)] py-4 tabular">
                    <p className="font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] leading-none">
                      {tier.sprintLabel}
                      <span className="ml-2 font-body text-xs font-medium text-[var(--ink-muted)]">
                        {tier.isCustomStart ? 'starting sprint' : '1-Week Launch Sprint'}
                      </span>
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[var(--accent-mocha-deep)]">
                      + {tier.monthlyLabel} Monthly Advisory
                    </p>
                  </div>

                  <p className="mt-4 text-[13.5px] font-medium text-[var(--ink-primary)]">
                    {tier.sprintDetails}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {tier.advisoryHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-[var(--ink-secondary)]"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-mocha-deep)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  type="button"
                  onClick={() => handleSelectAiTraining(tier)}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { y: 0 }}
                  transition={LIFT_SPRING}
                  className={`mt-7 flex h-11 w-full items-center justify-center gap-2 rounded-full text-[13.5px] font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                    tier.recommended
                      ? 'glass-sheen bg-[#1B4D3E] text-[#F2F6F4] hover:bg-[#13392E]'
                      : 'apple-glass-pill text-[var(--ink-primary)]'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </GlassCard>
            ))}
          </div>

          {/* Active Tier 2/3 Website Client Perk */}
          <GlassCard variant="panel" className="mt-6 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[14px] leading-relaxed text-[var(--ink-primary)]">
                <span className="font-semibold text-[var(--accent-mocha-deep)]">
                  Active Tier 2 / Tier 3 Website Client Perk:
                </span>{' '}
                Get <span className="font-semibold">$250 off</span> the 1-Week AI Launch Sprint and
                Small Team Advisory for <span className="font-mono-num font-semibold">$149/mo</span>.
              </p>
              <a
                href={SITE_CONFIG.aiFieldGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-glass-pill inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-5 text-[13px] font-semibold text-[var(--ink-primary)] whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <span>Explore AI Field Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
              </a>
            </div>
          </GlassCard>
        </div>

        <MountainRidgeContours variant="divider" className="my-14 sm:my-18" />

        {/* PATH 2 (COMPANION SERVICE) */}
        <div id="pricing-path-2" className="scroll-mt-28">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-5">
            <div>
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-secondary)]">
                Path 2 · Companion Service
              </p>
              <h3 className="mt-1 font-display text-3xl sm:text-[38px] font-medium leading-[1.06] tracking-[-0.02em] text-[var(--ink-primary)]">
                Done-For-You Websites &amp; Lead Follow-Up
              </h3>
            </div>
            <p className="max-w-sm text-[13px] leading-relaxed text-[var(--ink-secondary)]">
              Automated SMS respects{' '}
              <span className="font-semibold">Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT)</span>.
              Zero daytime voice bots by default.
            </p>
          </div>

          {/* Founding Local Partner Pool Notice (frosted glass) */}
          <GlassCard variant="subtle" className="mb-6 px-5 py-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[13.5px]">
              <p className="font-semibold text-[var(--ink-primary)]">
                Founding Local Partner Pool —{' '}
                <span className="text-[var(--accent-mocha-deep)]">
                  {SITE_CONFIG.foundingSpotsOpen}/{SITE_CONFIG.foundingSpotsTotal} spots open total
                </span>{' '}
                <span className="font-normal text-[var(--ink-secondary)]">
                  (shared across website tiers, not per tier)
                </span>
              </p>
              <p className="font-mono-num text-[12px] text-[var(--ink-secondary)]">
                Save ${tier1Savings} on Tier 1 · Save ${tier2Savings.toLocaleString()} on Tier 2 / 3
              </p>
            </div>
          </GlassCard>

          {/* 3 Website Tier Cards */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 items-stretch">
            {(['tier1', 'tier2'] as const).map((tierId) => {
              const tier = CORE_TIERS[tierId];
              const isSelected = selectedTier === tierId;
              const isPopular = tierId === 'tier2';
              const setupSavings = tier.standardSetup - tier.foundingSetup;

              return (
                <button
                  key={tierId}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedTier(tierId)}
                  className={`glass-card-surface glass-panel relative text-left rounded-[24px] p-7 flex flex-col justify-between cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                    isSelected
                      ? 'border-white/90 ring-1 ring-[var(--accent-mocha)]/55'
                      : isPopular
                        ? 'border-white/70'
                        : ''
                  }`}
                >
                  <div className="relative z-[2] w-full flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-medium">
                        <span
                          className={
                            isPopular
                              ? 'rounded-full bg-[var(--accent-mocha-tint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-mocha-deep)]'
                              : 'text-[var(--ink-muted)]'
                          }
                        >
                          {tier.tag}
                        </span>
                        <span className="font-mono-num text-[11px] text-[var(--accent-mocha-deep)]">
                          {isSelected ? 'Selected' : 'Select'}
                        </span>
                      </div>

                      <h4 className="mt-2.5 font-display text-[28px] font-semibold leading-tight text-[var(--ink-primary)]">
                        {tier.name}
                      </h4>
                      <p className="mt-2 text-[13.5px] text-[var(--ink-secondary)]">
                        {tier.tagline}
                      </p>

                      <div className="mt-5 border-y border-[var(--border-hairline)] py-4 tabular">
                        <p className="font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] leading-none">
                          ${tier.monthlyRate}
                          <span className="ml-1 font-body text-xs font-medium text-[var(--ink-muted)]">
                            /mo
                          </span>
                        </p>
                        <p className="mt-2 text-[13px] text-[var(--ink-secondary)]">
                          <span className="line-through text-[var(--ink-muted)]">
                            ${tier.standardSetup.toLocaleString()} std
                          </span>{' '}
                          <span className="font-semibold text-[var(--ink-primary)]">
                            ${tier.foundingSetup.toLocaleString()} Founding
                          </span>{' '}
                          <span className="font-medium text-[var(--accent-mocha-deep)]">
                            (Save ${setupSavings.toLocaleString()})
                          </span>
                        </p>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {tier.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-[13.5px] text-[var(--ink-secondary)]"
                          >
                            <Check
                              className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-mocha-deep)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-6 pt-4 border-t border-[var(--border-hairline)] text-[12px] font-medium text-[var(--accent-mocha-deep)]">
                      {isSelected
                        ? 'Selected — confirm below or add Operations Autopilot'
                        : 'Click to select this tier'}
                    </p>
                  </div>
                </button>
              );
            })}

            {/* Tier 3 Full Local Authority */}
            <GlassCard
              as="article"
              variant="panel"
              className="p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[var(--ink-muted)]">
                  {TIER3_OVERHAUL.tag}
                </p>
                <h4 className="mt-2.5 font-display text-[28px] font-semibold leading-tight text-[var(--ink-primary)]">
                  {TIER3_OVERHAUL.name}
                </h4>
                <p className="mt-2 text-[13.5px] text-[var(--ink-secondary)]">
                  {TIER3_OVERHAUL.tagline}
                </p>

                <div className="mt-5 border-y border-[var(--border-hairline)] py-4 tabular">
                  <p className="font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] leading-none">
                    From ${TIER3_OVERHAUL.monthlyStart}
                    <span className="ml-1 font-body text-xs font-medium text-[var(--ink-muted)]">
                      /mo
                    </span>
                  </p>
                  <p className="mt-2 text-[13px] text-[var(--ink-secondary)]">
                    <span className="line-through text-[var(--ink-muted)]">
                      From ${TIER3_OVERHAUL.standardSetupStart.toLocaleString()} std
                    </span>{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      From ${TIER3_OVERHAUL.foundingSetupStart.toLocaleString()} Founding
                    </span>{' '}
                    <span className="font-medium text-[var(--accent-mocha-deep)]">
                      (Save ${tier3Savings.toLocaleString()})
                    </span>
                  </p>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {TIER3_OVERHAUL.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] text-[var(--ink-secondary)]"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-mocha-deep)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={handleSelectOverhaul}
                className="mt-7 apple-glass-pill flex h-11 w-full items-center justify-center gap-2 rounded-full text-[13.5px] font-semibold text-[var(--ink-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
              >
                <span>Inquire About Tier 3</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </GlassCard>
          </div>

          {/* Optional Operations Autopilot Add-On + Live Summary Bar */}
          <GlassCard variant="panel" className="mt-6 p-6 sm:p-7">
            <div className="space-y-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-mocha-deep)]">
                    Optional Add-On for Tier 1 or Tier 2 · Voice Bots OFF by Default
                  </p>
                  <h4 className="mt-1 font-display text-2xl font-semibold text-[var(--ink-primary)]">
                    {OPERATIONS_AUTOPILOT_ADDON.name} (+${OPERATIONS_AUTOPILOT_ADDON.setupFee} setup +
                    ${OPERATIONS_AUTOPILOT_ADDON.monthlyRate}/mo)
                  </h4>
                  <p className="mt-1.5 text-[13.5px] text-[var(--ink-secondary)]">
                    {OPERATIONS_AUTOPILOT_ADDON.summary} Respects Oregon HB 3865 quiet hours
                    (8:30 AM–7:30 PM PT).
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={includeAutopilot}
                  onClick={() => setIncludeAutopilot((prev) => !prev)}
                  className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer t-surface self-start md:self-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                    includeAutopilot
                      ? 'bg-[#1B4D3E] text-[#F2F6F4]'
                      : 'apple-glass-pill text-[var(--ink-primary)]'
                  }`}
                >
                  {includeAutopilot ? (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{includeAutopilot ? 'Autopilot Added' : 'Add Operations Autopilot'}</span>
                </button>
              </div>

              <div className="border-t border-[var(--border-hairline)] pt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="tabular">
                  <p className="text-[14px] font-semibold text-[var(--ink-primary)]">
                    {summary.label}
                  </p>
                  <p className="mt-0.5 text-[13px] text-[var(--ink-secondary)]">
                    Founding Setup:{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      ${summary.setupTotal.toLocaleString()}
                    </span>{' '}
                    <span className="font-medium text-[var(--accent-mocha-deep)]">
                      (Save ${summary.setupSavings.toLocaleString()})
                    </span>{' '}
                    · Monthly:{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      ${summary.monthlyTotal}/mo
                    </span>
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={handleContinueCore}
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { y: 0 }}
                  transition={LIFT_SPRING}
                  className="glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1B4D3E] px-6 text-[13.5px] font-semibold text-[#F2F6F4] hover:bg-[#13392E] whitespace-nowrap shrink-0 cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                >
                  <span>Choose this plan</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* 3 Cohesive Bottom Frosted-Glass Ownership & Agreement Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {TERMS_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <GlassCard key={card.title} as="article" variant="panel" className="p-6">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-[rgba(248,252,250,0.62)] text-[var(--accent-mocha-deep)]">
                  <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <p className="mt-3.5 text-[14.5px] font-semibold text-[var(--ink-primary)]">
                  {card.title}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  {card.detail}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
