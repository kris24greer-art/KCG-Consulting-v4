import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Plus } from 'lucide-react';
import {
  AI_TRAINING_TIERS,
  CORE_TIERS,
  OPERATIONS_AUTOPILOT_ADDON,
  PRICING_GUARANTEES,
  SITE_CONFIG,
  TIER3_OVERHAUL,
  type AiTrainingTier,
  type CoreTierId,
  type PlanSelection,
  type PricingPathId,
} from '../data/kcgSiteData';
import { calculatePlanSelection } from '../utils/siteLogic';
import { GlassCard } from './GlassCard';
import {
  AmbientGlassBubbles,
  BUBBLE_SPRING,
  EditorialReveal,
  HairlineDraw,
  KCG_EASE,
  LIFT_SPRING,
  SectionIndexHeader,
} from './MotionPrimitives';
import { TrustGuardrailsStrip } from './TrustGuardrailsStrip';

interface PricingSectionProps {
  onSelectPlan: (selection: PlanSelection) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [activePath, setActivePath] = useState<PricingPathId>('websites');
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

  const tier3Savings =
    TIER3_OVERHAUL.standardSetupStart - TIER3_OVERHAUL.foundingSetupStart;

  const jumpToPath = (path: PricingPathId) => {
    setActivePath(path);
    document.getElementById('pricing-configurator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const smallTeamTier = AI_TRAINING_TIERS[0];
  const growingTeamTier = AI_TRAINING_TIERS[1];

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28 t-surface"
    >
      <AmbientGlassBubbles variant="pricing" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Row + Kris's Callout Quote */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <SectionIndexHeader
              index="(05) —"
              label="Plans & Pricing"
              className="mb-4"
            />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Clear scope. Straightforward pricing.
              </h2>
            </EditorialReveal>
          </div>

          <blockquote className="max-w-md glass-panel rounded-[20px] px-5 py-4 text-[14.5px] leading-relaxed text-[var(--ink-primary)] font-medium">
            &ldquo;If that catches just one job per month that you would have missed, doesn&apos;t
            Tier 2 pay for itself?&rdquo;
            <footer className="mt-1.5 text-xs font-mono-num text-[var(--ink-muted)]">
              — {SITE_CONFIG.founder}, {SITE_CONFIG.name}
            </footer>
          </blockquote>
        </div>

        {/* Transparent Side-by-Side Path 1 vs Path 2 Comparison (Always Visible Upfront) */}
        <div
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2 items-stretch"
          aria-label="Side-by-side comparison of Path 1 and Path 2"
        >
          {/* Path 1 — AI Team Training & Monthly Advisory */}
          <GlassCard
            as="article"
            variant="panel"
            corners
            className={`p-6 sm:p-7 flex flex-col justify-between transition-colors ${
              activePath === 'ai-training'
                ? 'border-[var(--accent-bronze)]'
                : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
            }`}
          >
            <div>
              <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--slate-accent)]">
                Path 1 · Works with any existing website
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                AI Team Training &amp; Monthly Advisory
              </h3>
              <p className="mt-2.5 type-sm text-[var(--ink-secondary)]">
                For owners who already have a site and want their crew saving 4+ hrs/week on admin,
                quotes, and repetitive follow-ups.
              </p>

              <ul className="mt-5 space-y-2.5 border-y border-[var(--border-hairline)] py-4 text-[13.5px] text-[var(--ink-primary)] tabular">
                <li className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>Small Team ({smallTeamTier.teamSize})</span>
                  <span className="font-mono-num text-[12.5px] font-semibold">
                    {smallTeamTier.sprintLabel} Sprint + {smallTeamTier.monthlyLabel}
                  </span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>Growing Team ({growingTeamTier.teamSize})</span>
                  <span className="font-mono-num text-[12.5px] font-semibold">
                    {growingTeamTier.sprintLabel} Sprint + {growingTeamTier.monthlyLabel}
                  </span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-2 text-[var(--accent-ink)]">
                  <span>Active Website Clients</span>
                  <span className="font-mono-num text-[12.5px] font-semibold">
                    $250 off Sprint + $149/mo Small Team
                  </span>
                </li>
              </ul>

              <p className="mt-3.5 text-[12.5px] text-[var(--ink-muted)]">
                Uses your own paid business AI plan ($20–$200/mo direct to provider).
              </p>
            </div>

            <button
              type="button"
              onClick={() => jumpToPath('ai-training')}
              className="mt-5 apple-glass-pill inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-[var(--ink-primary)] self-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
            >
              <span>Explore Path 1 tiers below</span>
              <ArrowRight className="h-4 w-4 text-[var(--accent-ink)]" aria-hidden="true" />
            </button>
          </GlassCard>

          {/* Path 2 — Websites & Connected Automation */}
          <GlassCard
            as="article"
            variant="panel"
            corners
            className={`p-6 sm:p-7 flex flex-col justify-between transition-colors ${
              activePath === 'websites'
                ? 'border-[var(--accent-bronze)]'
                : 'border-[var(--accent-bronze)]/70 hover:border-[var(--accent-bronze)]'
            }`}
          >
            <div>
              <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--accent-ink)]">
                Path 2 · Done-For-You · 5–7 Day Launch
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                Websites &amp; Connected Automation
              </h3>
              <p className="mt-2.5 type-sm text-[var(--ink-secondary)]">
                For owners who want a fast custom website plus automatic 60-second missed-call
                text-back and review capture built end-to-end.
              </p>

              <ul className="mt-5 space-y-2.5 border-y border-[var(--border-hairline)] py-4 text-[13.5px] text-[var(--ink-primary)] tabular">
                <li className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>Tier 1 Essential</span>
                  <span className="font-mono-num text-[12.5px] font-semibold">
                    ${CORE_TIERS.tier1.foundingSetup.toLocaleString()} Founding setup + ${CORE_TIERS.tier1.monthlyRate}/mo
                  </span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-2 text-[var(--accent-ink)]">
                  <span>Tier 2 Growth (Most Popular)</span>
                  <span className="font-mono-num text-[12.5px] font-semibold">
                    ${CORE_TIERS.tier2.foundingSetup.toLocaleString()} Founding setup + ${CORE_TIERS.tier2.monthlyRate}/mo
                  </span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-2">
                  <span>Tier 3 Full Authority</span>
                  <span className="font-mono-num text-[12.5px] font-semibold">
                    From ${TIER3_OVERHAUL.foundingSetupStart.toLocaleString()} + From ${TIER3_OVERHAUL.monthlyStart}/mo
                  </span>
                </li>
                <li className="flex flex-wrap items-baseline justify-between gap-2 text-[var(--ink-secondary)]">
                  <span>Optional Operations Autopilot</span>
                  <span className="font-mono-num text-[12.5px] font-semibold">
                    +${OPERATIONS_AUTOPILOT_ADDON.setupFee} setup + ${OPERATIONS_AUTOPILOT_ADDON.monthlyRate}/mo
                  </span>
                </li>
              </ul>

              <p className="mt-3.5 text-[12.5px] text-[var(--ink-muted)]">
                100% domain &amp; brand ownership Day 1 · {SITE_CONFIG.foundingSpotsOpen} Founding
                spots total.
              </p>
            </div>

            <button
              type="button"
              onClick={() => jumpToPath('websites')}
              className="mt-5 glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#A84E22] px-5 text-[13.5px] font-semibold text-white hover:bg-[#8C3F1B] self-start cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
            >
              <span>Configure Path 2 tiers below</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </GlassCard>
        </div>

        {/* Contextual Privacy, Control & Ownership Guardrails Directly Beside Pricing */}
        <TrustGuardrailsStrip compact className="mt-6" />

        {/* Prominent Transparent Glass Sliding-Bubble Path Switcher */}
        <div id="pricing-configurator" className="mt-12 scroll-mt-28 flex flex-col items-center">
          <div
            role="tablist"
            aria-label="Choose KCG service path"
            className="apple-glass-track inline-grid grid-cols-1 sm:grid-cols-2 rounded-3xl sm:rounded-full p-1.5 gap-1.5 w-full max-w-2xl"
          >
            {(
              [
                {
                  id: 'websites' as const,
                  title: 'Path 2: Websites & Connected Automation',
                  sub: 'Done-For-You',
                },
                {
                  id: 'ai-training' as const,
                  title: 'Path 1: AI Team Training & Monthly Advisory',
                  sub: 'Works With Any Existing Website',
                },
              ] as const
            ).map((tab) => {
              const isSelected = activePath === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActivePath(tab.id)}
                  className={`relative rounded-2xl sm:rounded-full px-5 py-3 text-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                    isSelected
                      ? 'text-[var(--btn-contrast-text)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="pricing-path-bubble"
                      transition={BUBBLE_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl sm:rounded-full bg-[var(--btn-contrast-bg)] shadow-[0_12px_28px_-14px_rgba(24,24,27,0.5)]"
                    />
                  )}
                  <span className="relative z-10 block text-[13.5px] font-semibold leading-snug">
                    {tab.title}
                  </span>
                  <span
                    className={`relative z-10 block text-[11.5px] mt-0.5 ${
                      isSelected
                        ? 'text-[var(--btn-contrast-text)]/80'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {tab.sub}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Path Content */}
        <AnimatePresence mode="wait">
          {activePath === 'websites' ? (
            <motion.div
              key="websites-path"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: KCG_EASE }}
              className="mt-9"
            >
              {/* Founding Local Partner Rate Notice */}
              <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-2xl glass-panel px-5 py-3.5 text-sm">
                <p className="font-semibold text-[var(--ink-primary)]">
                  Founding Local Partner Rate —{' '}
                  <span className="text-[var(--accent-ink)]">
                    {SITE_CONFIG.foundingSpotsOpen} shared spots total across website tiers
                  </span>
                </p>
                <p className="text-xs font-mono-num text-[var(--ink-secondary)]">
                  Save $800 on Tier 1 · Save $1,000 on Tier 2 &amp; Tier 3 setup
                </p>
              </div>

              {/* 3-Column Website Tiers */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
                {(['tier1', 'tier2'] as const).map((tierId) => {
                  const tier = CORE_TIERS[tierId];
                  const isSelected = selectedTier === tierId;
                  const isPopular = tierId === 'tier2';
                  const setupSavings = tier.standardSetup - tier.foundingSetup;

                  return (
                    <motion.button
                      key={tierId}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTier(tierId)}
                      whileHover={prefersReduced ? undefined : { y: -3 }}
                      transition={LIFT_SPRING}
                      className={`relative overflow-hidden rounded-[24px] border text-left p-7 flex flex-col justify-between glass-panel t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)] ${
                        isPopular
                          ? isSelected
                            ? 'border-[var(--accent-bronze)]'
                            : 'border-[var(--accent-bronze)]/65 hover:border-[var(--accent-bronze)]'
                          : isSelected
                            ? 'border-[var(--border-strong)]'
                            : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {isPopular && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-1 bg-[#C25E2C]"
                        />
                      )}

                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                          <span
                            className={
                              isPopular
                                ? 'text-[var(--accent-ink)]'
                                : 'text-[var(--ink-muted)]'
                            }
                          >
                            {tier.tag}
                          </span>
                          <span
                            className={
                              isSelected
                                ? 'text-[var(--accent-ink)]'
                                : 'text-[var(--ink-muted)]'
                            }
                          >
                            {isSelected ? 'Selected' : 'Select'}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                          {tier.name}
                        </h3>
                        <p className="mt-2 type-sm text-[var(--ink-secondary)]">
                          {tier.tagline}
                        </p>

                        <div className="mt-6 border-y border-[var(--border-hairline)] py-5 tabular">
                          <p className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
                            ${tier.monthlyRate}
                            <span className="type-sm font-body font-normal text-[var(--ink-muted)]">
                              {' '}
                              / month
                            </span>
                          </p>
                          <div className="mt-2 space-y-0.5 text-[13.5px] text-[var(--ink-secondary)]">
                            <p>
                              Setup:{' '}
                              <span className="line-through text-[var(--ink-muted)] mr-1.5">
                                ${tier.standardSetup.toLocaleString()}
                              </span>
                              <span className="text-[var(--ink-primary)] font-semibold">
                                ${tier.foundingSetup.toLocaleString()} Founding
                              </span>
                            </p>
                            <p className="text-xs font-semibold text-[var(--accent-ink)]">
                              Save ${setupSavings.toLocaleString()} · Founding Local Partner rate
                            </p>
                          </div>
                        </div>

                        <ul className="mt-6 space-y-3">
                          {tier.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 type-sm text-[var(--ink-primary)]"
                            >
                              <Check
                                className={`h-4 w-4 shrink-0 mt-0.5 ${
                                  isPopular
                                    ? 'text-[var(--accent-ink)]'
                                    : 'text-[var(--ink-secondary)]'
                                }`}
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {isPopular && (
                          <p className="mt-4 text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
                            *Standard SMS opt-in consent applies to automated text replies and nudges.
                          </p>
                        )}
                      </div>

                      <div className="mt-8 pt-4">
                        <span
                          className={`flex h-11 w-full items-center justify-center gap-2 rounded-full type-sm font-semibold t-surface ${
                            isPopular
                              ? isSelected
                                ? 'bg-[#A84E22] text-white'
                                : 'border border-[#A84E22] text-[var(--accent-ink)] bg-[var(--bg-canvas)]'
                              : isSelected
                                ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                                : 'border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span>Selected plan</span>
                            </>
                          ) : (
                            <span>
                              Choose {tierId === 'tier1' ? 'Tier 1' : 'Tier 2'}
                            </span>
                          )}
                        </span>
                      </div>
                    </motion.button>
                  );
                })}

                {/* Tier 3 — Full Local Authority */}
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -3 }}
                  transition={LIFT_SPRING}
                  className="glass-panel rounded-[24px] p-7 flex flex-col justify-between hover:border-[var(--border-strong)] t-surface"
                >
                  <div>
                    <p className="text-xs font-semibold text-[var(--ink-muted)]">
                      {TIER3_OVERHAUL.tag}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                      {TIER3_OVERHAUL.name}
                    </h3>
                    <p className="mt-2 type-sm text-[var(--ink-secondary)]">
                      {TIER3_OVERHAUL.tagline}
                    </p>

                    <div className="mt-6 border-y border-[var(--border-hairline)] py-5 tabular">
                      <p className="font-display text-4xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
                        From ${TIER3_OVERHAUL.monthlyStart}
                        <span className="type-sm font-body font-normal text-[var(--ink-muted)]">
                          {' '}
                          / month
                        </span>
                      </p>
                      <div className="mt-2 space-y-0.5 text-[13.5px] text-[var(--ink-secondary)]">
                        <p>
                          Setup:{' '}
                          <span className="line-through text-[var(--ink-muted)] mr-1.5">
                            From ${TIER3_OVERHAUL.standardSetupStart.toLocaleString()}
                          </span>
                          <span className="text-[var(--ink-primary)] font-semibold">
                            From ${TIER3_OVERHAUL.foundingSetupStart.toLocaleString()} Founding
                          </span>
                        </p>
                        <p className="text-xs font-semibold text-[var(--accent-ink)]">
                          Save ${tier3Savings.toLocaleString()} · Founding Local Partner rate
                        </p>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {TIER3_OVERHAUL.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 type-sm text-[var(--ink-primary)]"
                        >
                          <Check
                            className="h-4 w-4 shrink-0 text-[var(--ink-secondary)] mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <button
                      type="button"
                      onClick={handleSelectOverhaul}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-transparent type-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--btn-contrast-bg)] hover:text-[var(--btn-contrast-text)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
                    >
                      <span>{TIER3_OVERHAUL.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Optional Add-On Toggle: Operations Autopilot + Dynamic Frosted-Glass Summary Bar */}
              <div className="mt-8 glass-panel rounded-[24px] p-6 sm:p-8">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold text-[var(--accent-ink)]">
                      Optional Add-On for Tier 1 or Tier 2
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                        {OPERATIONS_AUTOPILOT_ADDON.name}
                      </h3>
                      <span className="font-mono-num text-sm font-semibold text-[var(--ink-primary)]">
                        +${OPERATIONS_AUTOPILOT_ADDON.setupFee} setup · +$
                        {OPERATIONS_AUTOPILOT_ADDON.monthlyRate}/mo
                      </span>
                    </div>
                    <p className="mt-2.5 type-sm text-[var(--ink-secondary)]">
                      {OPERATIONS_AUTOPILOT_ADDON.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <a
                      href={SITE_CONFIG.aboutAgentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#A84E22]/55 bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--ink-primary)] hover:border-[#A84E22] hover:bg-[#A84E22] hover:text-white t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={includeAutopilot}
                      onClick={() => setIncludeAutopilot((prev) => !prev)}
                      className={`inline-flex h-11 items-center gap-2 rounded-full px-5 text-xs font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                        includeAutopilot
                          ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                          : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      {includeAutopilot ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Operations Autopilot Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Add Operations Autopilot</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Live Glass Summary Bar */}
                <div className="mt-6 border-t border-[var(--border-hairline)] pt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="space-y-1 tabular">
                    <p className="type-subhead text-[var(--ink-primary)]">
                      {summary.label}
                    </p>
                    <p className="type-sm text-[var(--ink-secondary)]">
                      Founding Setup:{' '}
                      <span className="font-semibold text-[var(--ink-primary)]">
                        ${summary.setupTotal.toLocaleString()}
                      </span>{' '}
                      <span className="font-semibold text-[var(--accent-ink)]">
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
                    whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                    transition={LIFT_SPRING}
                    className="glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#A84E22] px-6 type-sm font-semibold text-white hover:bg-[#8C3F1B] whitespace-nowrap shrink-0 t-surface cursor-pointer shadow-[0_12px_28px_-14px_rgba(168,78,34,0.62)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
                  >
                    <span>Continue with this plan</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ai-training-path"
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: KCG_EASE }}
              className="mt-9"
            >
              {/* Plain-English Business AI Plan Note */}
              <div className="mb-8 rounded-2xl glass-panel px-5 py-4 text-sm text-[var(--ink-secondary)]">
                <span className="font-semibold text-[var(--ink-primary)]">
                  Works with any existing website.
                </span>{' '}
                Requires a paid business AI plan ($20–$200/mo paid directly to Google, OpenAI,
                Anthropic, or Microsoft so your company data stays private).
              </div>

              {/* 3-Column AI Training Tiers */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
                {AI_TRAINING_TIERS.map((tier) => (
                  <motion.div
                    key={tier.id}
                    whileHover={prefersReduced ? undefined : { y: -3 }}
                    transition={LIFT_SPRING}
                    className={`relative overflow-hidden rounded-[24px] border p-7 flex flex-col justify-between glass-panel t-surface ${
                      tier.recommended
                        ? 'border-[var(--accent-bronze)]'
                        : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {tier.recommended && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 bg-[#C25E2C]"
                      />
                    )}

                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                        <span className="font-mono-num text-[var(--ink-muted)]">
                          {tier.teamSize}
                        </span>
                        {tier.recommended && (
                          <span className="text-[var(--accent-ink)]">Most Popular</span>
                        )}
                      </div>

                      <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)]">
                        {tier.name}
                      </h3>

                      <div className="mt-5 border-y border-[var(--border-hairline)] py-5 tabular">
                        <p className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
                          {tier.sprintLabel}
                          <span className="block sm:inline type-sm font-body font-normal text-[var(--ink-muted)] sm:ml-1.5">
                            1-Week Launch Sprint
                          </span>
                        </p>
                        <p className="mt-2 text-sm font-semibold text-[var(--accent-ink)]">
                          + {tier.monthlyLabel} Monthly AI Advisory
                        </p>
                      </div>

                      <p className="mt-5 type-sm font-medium text-[var(--ink-primary)]">
                        {tier.sprintDetails}
                      </p>

                      <ul className="mt-4 space-y-2.5">
                        {tier.advisoryHighlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 type-sm text-[var(--ink-secondary)]"
                          >
                            <Check
                              className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent-ink)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-4">
                      <button
                        type="button"
                        onClick={() => handleSelectAiTraining(tier)}
                        className={`glass-sheen flex h-11 w-full items-center justify-center gap-2 rounded-full type-sm font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                          tier.recommended
                            ? 'bg-[#A84E22] text-white hover:bg-[#8C3F1B]'
                            : 'border border-[var(--border-strong)] bg-transparent text-[var(--ink-primary)] hover:bg-[var(--btn-contrast-bg)] hover:text-[var(--btn-contrast-text)]'
                        }`}
                      >
                        <span>{tier.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Active Website Client Perk + AI Field Guide CTA */}
              <div className="mt-8 glass-panel rounded-[24px] p-6 sm:p-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold text-[var(--accent-ink)]">
                    Active Website Client Perk
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--ink-primary)]">
                    Active Tier 2 or Tier 3 Website clients get{' '}
                    <span className="font-bold">$250 off</span> the 1-Week AI Launch Sprint and
                    Small Team Monthly Advisory for{' '}
                    <span className="font-bold font-mono-num">$149/mo</span>.
                  </p>
                </div>

                <motion.a
                  href={SITE_CONFIG.aiFieldGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={LIFT_SPRING}
                  className="glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#A84E22] px-6 type-sm font-semibold text-white hover:bg-[#8C3F1B] whitespace-nowrap shrink-0 t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
                >
                  <span>Explore the Interactive AI Field Guide</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3 Trust Pillars Directly Underneath */}
        <div className="mt-12">
          <HairlineDraw />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {PRICING_GUARANTEES.map((item) => (
              <div key={item.title}>
                <p className="type-sm font-semibold text-[var(--ink-primary)]">
                  {item.title}
                </p>
                <p className="mt-1.5 type-sm text-[var(--ink-secondary)]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
