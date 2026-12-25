import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import {
  CORE_TIERS,
  OPTIONAL_ADD_ONS,
  PRICING_GUARANTEES,
  SITE_CONFIG,
  TIER3_OVERHAUL,
  type AddOnId,
  type CoreTierId,
  type PlanSelection,
} from '../data/kcgSiteData';
import { calculatePlanSelection, type SelectedAddOns } from '../utils/siteLogic';

interface PricingSectionProps {
  onSelectPlan: (selection: PlanSelection) => void;
}

export function PricingSection({ onSelectPlan }: PricingSectionProps) {
  const [selectedTier, setSelectedTier] = useState<CoreTierId>('tier2');
  const [addOns, setAddOns] = useState<SelectedAddOns>({
    aiConcierge: false,
    crmHub: false,
  });

  const toggleAddOn = (id: AddOnId) => {
    setAddOns((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const summary = useMemo(
    () => calculatePlanSelection(selectedTier, addOns),
    [selectedTier, addOns],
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
        'Tier 3: Full Local Authority · From $2,995 Founding Setup (Save $1,000) + From $895/mo',
      contract6MoValue:
        TIER3_OVERHAUL.foundingSetupStart +
        TIER3_OVERHAUL.monthlyStart * SITE_CONFIG.initialCommitmentMonths,
    });
  };

  const tier3Savings =
    TIER3_OVERHAUL.standardSetupStart - TIER3_OVERHAUL.foundingSetupStart;

  return (
    <section
      id="pricing"
      className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28 t-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-6 bg-[#C25E2C] shrink-0"
              />
              <p className="type-sm font-medium text-[var(--ink-secondary)]">
                Plans &amp; Pricing
              </p>
            </div>
            <h2 className="type-heading text-[var(--ink-primary)]">
              Clear scope. Straightforward pricing.
            </h2>
            <p className="mt-3 type-body text-[var(--ink-secondary)]">
              Pick the plan that matches your stage, lock in Founding Partner setup savings, and add
              optional AI or CRM tools anytime.
            </p>
          </div>

          <div className="type-sm tabular text-[var(--ink-secondary)] border-t lg:border-t-0 lg:border-l border-[var(--border-hairline)] pt-4 lg:pt-0 lg:pl-6">
            <span className="font-semibold text-[var(--ink-primary)]">
              Founding Local Partner Rate:
            </span>{' '}
            <span className="font-semibold text-[var(--accent-ink)]">
              {SITE_CONFIG.foundingSpotsOpen} spots open
            </span>{' '}
            <span>· Save $800–$1,000 on setup</span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 items-stretch">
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
                className={`relative overflow-hidden rounded-xl border text-left p-7 flex flex-col justify-between bg-[var(--bg-surface)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                  isPopular
                    ? isSelected
                      ? 'border-[#C25E2C] shadow-[var(--card-shadow)]'
                      : 'border-[#C25E2C]/70 hover:border-[#C25E2C] shadow-[var(--card-shadow-sm)]'
                    : isSelected
                      ? 'border-[var(--border-strong)] shadow-[var(--card-shadow-sm)]'
                      : 'border-[var(--border-hairline)] hover:border-[var(--ink-secondary)]'
                }`}
              >
                {isPopular && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-[#C25E2C]"
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.12em] ${
                        isPopular
                          ? 'text-[var(--accent-ink)]'
                          : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {tier.tag}
                    </p>
                    <span
                      className={`text-xs font-semibold ${
                        isSelected
                          ? 'text-[var(--accent-ink)]'
                          : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select'}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                    {tier.name}
                  </h3>
                  <p className="mt-2 type-sm text-[var(--ink-secondary)]">
                    {tier.tagline}
                  </p>

                  <div className="mt-6 border-y border-[var(--border-hairline)] py-5 tabular">
                    <p className="font-display text-4xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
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
                      *Standard SMS opt-in consent applies to automated text follow-ups.
                    </p>
                  )}
                </div>

                <div className="mt-8 pt-4">
                  <span
                    className={`flex h-11 w-full items-center justify-center gap-2 rounded-md type-sm font-semibold t-surface ${
                      isPopular
                        ? isSelected
                          ? 'bg-[#A84E22] text-white'
                          : 'border border-[#C25E2C] text-[var(--accent-ink)] bg-[var(--bg-canvas)]'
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
              </button>
            );
          })}

          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {TIER3_OVERHAUL.tag}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                {TIER3_OVERHAUL.name}
              </h3>
              <p className="mt-2 type-sm text-[var(--ink-secondary)]">
                {TIER3_OVERHAUL.tagline}
              </p>

              <div className="mt-6 border-y border-[var(--border-hairline)] py-5 tabular">
                <p className="font-display text-4xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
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
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-transparent type-sm font-semibold text-[var(--ink-primary)] hover:bg-[var(--btn-contrast-bg)] hover:text-[var(--btn-contrast-text)] t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
              >
                <span>{TIER3_OVERHAUL.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
              Optional Add-Ons
            </h3>
            <p className="type-sm text-[var(--ink-secondary)]">
              Add to Tier 1 or Tier 2 at launch or anytime later
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {(['aiConcierge', 'crmHub'] as const).map((addOnId) => {
              const addOn = OPTIONAL_ADD_ONS[addOnId];
              const isAdded = addOns[addOnId];

              return (
                <div
                  key={addOnId}
                  className={`relative rounded-lg border p-5 text-left flex flex-col justify-between t-surface ${
                    isAdded
                      ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--ink-secondary)]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="block type-subhead text-[var(--ink-primary)]">
                          {addOn.name}
                        </span>
                        <span className="block text-xs text-[var(--ink-muted)] tabular mt-0.5">
                          ${addOn.setupFee} setup
                        </span>
                      </div>
                      <span className="shrink-0 font-display text-xl font-bold text-[var(--ink-primary)] tabular">
                        +${addOn.monthlyRate}/mo
                      </span>
                    </div>
                    <p className="mt-3 type-sm text-[var(--ink-secondary)]">
                      {addOn.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-2.5 text-xs font-semibold">
                    <span
                      className={
                        isAdded
                          ? 'text-[var(--accent-ink)]'
                          : 'text-[var(--ink-muted)]'
                      }
                    >
                      {isAdded ? 'Included in estimate' : 'Optional add-on'}
                    </span>
                    <div className="flex items-center gap-3">
                      <a
                        href="https://about-the-agent.kris24greer.workers.dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Learn more about ${addOn.name}`}
                        className="relative z-10 inline-flex items-center gap-1 rounded-md border border-[#A84E22]/55 bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-primary)] hover:border-[#A84E22] hover:bg-[#A84E22] hover:text-white t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        aria-pressed={isAdded}
                        aria-label={`${isAdded ? 'Remove' : 'Add'} ${addOn.name}`}
                        onClick={() => toggleAddOn(addOnId)}
                        className="inline-flex items-center gap-1 rounded text-[var(--ink-primary)] cursor-pointer after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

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
                  ${summary.monthlyTotal}/month
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleContinueCore}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#A84E22] px-6 type-sm font-semibold text-white hover:bg-[#8C3F1B] whitespace-nowrap shrink-0 t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
              >
                <span>Continue with this plan</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-[var(--border-hairline)] pt-8">
          {PRICING_GUARANTEES.map((item) => (
            <div key={item.title}>
              <p className="type-sm font-semibold text-[var(--ink-primary)]">
                {item.title}
              </p>
              <p className="mt-1 type-sm text-[var(--ink-secondary)]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
