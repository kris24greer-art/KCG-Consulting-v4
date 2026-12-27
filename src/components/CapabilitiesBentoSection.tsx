import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  PRACTICAL_WORKFLOWS,
  SITE_CONFIG,
} from '../data/kcgSiteData';
import { EditorialReveal, KCG_EASE } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

export function CapabilitiesBentoSection() {
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>(PRACTICAL_WORKFLOWS[0].id);
  const prefersReduced = useReducedMotion();

  const activeWorkflow =
    PRACTICAL_WORKFLOWS.find((w) => w.id === selectedWorkflowId) ?? PRACTICAL_WORKFLOWS[0];

  return (
    <section
      id="capabilities"
      className="relative bg-[var(--bg-surface)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Part 1: Asymmetric Sticky Editorial Sequence (How It Works — 3 Simple Steps) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Start small, prove the hours saved, scale when it pays off.
              </h2>
            </EditorialReveal>
            <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
              No bloated rollouts or confusing jargon. We fix your single biggest bottleneck inside
              the tools you already pay for, then grow one clean line item at a time.
            </p>
            <p className="mt-5 pt-5 border-t border-[var(--border-hairline)] max-w-[44ch] text-[14.5px] font-medium text-[var(--ink-primary)]">
              You own 100% of your accounts, domain, data, and brand.
            </p>
          </div>

          <ol className="lg:col-span-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li
                key={step.number}
                className="py-7 sm:py-8 grid gap-4 sm:grid-cols-12 sm:items-start"
              >
                <span className="sm:col-span-2 font-display text-[2.6rem] sm:text-[3rem] font-normal leading-none text-[var(--stone-line)] tabular">
                  {step.number}
                </span>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-[1.75rem] font-medium leading-[1.12] text-[var(--ink-primary)]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15.5px] leading-[1.66] text-[var(--ink-secondary)]">
                    {step.detail}
                  </p>
                  {step.footnote && (
                    <p className="mt-3.5 text-[14px] leading-[1.6] text-[var(--ink-muted)]">
                      {step.footnote}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Mountain Ridge Horizon Transition */}
        <MountainRidgeContours variant="divider" className="my-16 sm:my-20 h-12 opacity-80" />

        {/* Part 2: Interactive Architectural Ledger of 6 Practical Workflows (Zero Icon-in-Circle Grid) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Built around the daily work your team wants off its plate.
              </h2>
            </EditorialReveal>
            <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.66] text-[var(--ink-secondary)]">
              Every workflow keeps your people in charge of judgment calls while clearing repetitive
              office friction. Select any workflow to inspect how it runs.
            </p>

            <div
              role="tablist"
              aria-label="Practical daily workflows"
              className="mt-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]"
            >
              {PRACTICAL_WORKFLOWS.map((workflow, index) => {
                const isSelected = workflow.id === activeWorkflow.id;
                return (
                  <button
                    key={workflow.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedWorkflowId(workflow.id)}
                    onMouseEnter={() => setSelectedWorkflowId(workflow.id)}
                    className={`group flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                      isSelected ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="tabular text-[13.5px] text-[var(--stone-line)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display text-[1.45rem] sm:text-[1.55rem] leading-snug ${
                          isSelected ? 'font-semibold' : 'font-medium'
                        }`}
                      >
                        {workflow.title}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-[1.5px] shrink-0 transition-[width,background-color] duration-250 ${
                        isSelected
                          ? 'w-7 bg-[var(--accent-mocha)]'
                          : 'w-3 bg-[var(--border-strong)] group-hover:w-5'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Frosted Folio Detail + Client-Owned Privacy */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div className="glass-panel rounded-[26px] p-7 sm:p-9 min-h-[260px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorkflow.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: KCG_EASE }}
                >
                  <h3 className="font-display text-[2rem] font-medium leading-[1.1] text-[var(--ink-primary)]">
                    {activeWorkflow.title}
                  </h3>
                  <p className="mt-4 text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
                    {activeWorkflow.detail}
                  </p>
                  <p className="mt-6 pt-5 border-t border-[var(--border-hairline)] text-[14.5px] font-semibold text-[var(--accent-mocha-deep)]">
                    Result: {activeWorkflow.outcome}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="px-1 space-y-4">
              <p className="text-[14.5px] leading-[1.66] text-[var(--ink-secondary)]">
                <strong className="font-semibold text-[var(--ink-primary)]">
                  Private business licenses only:
                </strong>{' '}
                Your team runs on client-owned paid AI accounts (~$20–$30/user/mo paid directly to
                Google, OpenAI, or Anthropic) so company data stays private and out of free consumer
                AI tools.
              </p>

              <a
                href={SITE_CONFIG.aiFieldGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[var(--ink-primary)] underline decoration-[var(--stone-line)] underline-offset-4 hover:decoration-[var(--ink-primary)] t-surface"
              >
                <span>Walk through our interactive AI Field Guide</span>
                <ArrowUpRight className="h-4 w-4 text-[var(--accent-mocha)]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
