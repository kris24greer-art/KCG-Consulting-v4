import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  PRACTICAL_WORKFLOWS,
  SITE_CONFIG,
} from '../data/kcgSiteData';
import { EditorialReveal, KCG_EASE } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';
import { WorkflowGlyph } from './WorkflowGlyph';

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
      'Automatic text checks in immediately during allowed texting hours',
      'Customer replies with what they need in plain text',
      'Clean job summary & contact details ping straight to your cell',
    ],
    afterTime: '15 sec response · Texting hours respected',
    humanControl: 'Texts go out only 8:30 AM–7:30 PM PT, inside the hours Oregon HB 3865 allows.',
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

export function CapabilitiesBentoSection() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(WORKBENCH_SCENARIOS[0].id);
  const [hoveredScenarioId, setHoveredScenarioId] = useState<string | null>(null);
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string>(PRACTICAL_WORKFLOWS[0].id);
  const prefersReduced = useReducedMotion();

  const stepsRef = useRef<HTMLOListElement | null>(null);
  const { scrollYProgress: stepsScroll } = useScroll({
    target: stepsRef,
    offset: ['start 0.75', 'end 0.55'],
  });
  const stepsProgress = useSpring(stepsScroll, { stiffness: 140, damping: 30 });

  const activeScenario =
    WORKBENCH_SCENARIOS.find((item) => item.id === activeScenarioId) ?? WORKBENCH_SCENARIOS[0];
  const highlightedScenarioId = hoveredScenarioId ?? activeScenario.id;
  const activeWorkflow =
    PRACTICAL_WORKFLOWS.find((w) => w.id === selectedWorkflowId) ?? PRACTICAL_WORKFLOWS[0];

  return (
    <section
      id="capabilities"
      className="relative lit-surface bg-[var(--bg-surface)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Chapter 2A: Verified Late-2026 "Dabbling vs. Workflow Gap" Visual Data Story */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Most businesses are dabbling. Very few have real workflows.
              </h2>
            </EditorialReveal>
            <p className="mt-4 max-w-[48ch] text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
              The opportunity right now isn&apos;t chasing shiny apps — it&apos;s turning the tools
              you already pay for into repeatable daily habits so your whole team grows together.
            </p>
          </div>

          {/* Visual Proportion Comparison Bars */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[14.5px] font-medium text-[var(--ink-primary)]">
                  Small businesses using AI in some area
                </span>
                <span className="font-display text-[2rem] sm:text-[2.6rem] font-medium leading-none whitespace-nowrap text-[var(--ink-primary)] tabular">
                  66%–74%
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[rgba(156,145,132,0.18)]">
                <motion.div
                  initial={prefersReduced ? { scaleX: 0.72 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 0.72 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, ease: KCG_EASE }}
                  className="h-full w-full origin-left rounded-full bg-[linear-gradient(90deg,#6F655B,#B9AFA3)]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[14.5px] font-medium text-[var(--ink-primary)]">
                  Workers automating full daily workflows
                </span>
                <span className="font-display text-[2rem] sm:text-[2.6rem] font-medium leading-none whitespace-nowrap text-[var(--accent-mocha-deep)] tabular">
                  Only 6%
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[rgba(156,145,132,0.18)]">
                <motion.div
                  initial={prefersReduced ? { scaleX: 0.08 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 0.08 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, delay: 0.12, ease: KCG_EASE }}
                  className="h-full w-full origin-left rounded-full bg-[#D4B483] shadow-[0_0_16px_rgba(212,180,131,0.55)]"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[var(--border-hairline)]">
              <div>
                <p className="font-display text-[1.9rem] font-medium leading-none text-[var(--ink-primary)] tabular">
                  89% vs. 82%
                </p>
                <p className="mt-1.5 text-[13.5px] leading-snug text-[var(--ink-secondary)]">
                  Sales growth for AI adopters (+7-pt lead · U.S. Chamber 2026)
                </p>
              </div>
              <div>
                <p className="font-display text-[1.9rem] font-medium leading-none text-[var(--ink-primary)] tabular">
                  4× More Hiring
                </p>
                <p className="mt-1.5 text-[13.5px] leading-snug text-[var(--ink-secondary)]">
                  Firms use AI to support &amp; grow staff (Intuit QuickBooks 2026)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter 2B: Interactive Before / After Workflow Workbench */}
        <div className="mt-12 glass-panel rounded-[28px] p-5 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-6 border-b border-[var(--border-hairline)]">
            <p className="text-[14.5px] font-medium text-[var(--ink-primary)]">
              Inspect a live daily workflow transformation:
            </p>
            <div
              role="tablist"
              aria-label="Workflow transformations"
              onMouseLeave={() => setHoveredScenarioId(null)}
              className="inline-flex flex-wrap items-center gap-1 rounded-full apple-glass-track p-1 self-start md:self-auto"
            >
              {WORKBENCH_SCENARIOS.map((scenario) => {
                const isSelected = scenario.id === activeScenario.id;
                const isBubbleTarget = scenario.id === highlightedScenarioId;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onMouseEnter={() => setHoveredScenarioId(scenario.id)}
                    onFocus={() => setHoveredScenarioId(scenario.id)}
                    onBlur={() => setHoveredScenarioId(null)}
                    onClick={() => setActiveScenarioId(scenario.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                      isBubbleTarget
                        ? 'text-[var(--ink-primary)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {isBubbleTarget && (
                      <motion.span
                        layoutId="workbench-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 22, mass: 0.75 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[rgba(240,236,230,0.14)] border border-[rgba(212,180,131,0.42)] [-webkit-backdrop-filter:blur(14px)_saturate(170%)] [backdrop-filter:blur(14px)_saturate(170%)] shadow-[inset_0_1px_1px_rgba(255,252,246,0.34),0_6px_18px_-6px_rgba(212,180,131,0.28)]"
                      />
                    )}
                    {scenario.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeScenario.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: KCG_EASE }}
              className="pt-6"
            >
              <p className="text-[14.5px] font-medium text-[var(--ink-primary)]">
                <span className="text-[var(--accent-mocha)]">Scenario:</span>{' '}
                {activeScenario.trigger}
              </p>

              <div className="mt-5 grid gap-6 md:grid-cols-2 md:divide-x md:divide-[var(--border-hairline)]">
                <div className="md:pr-6">
                  <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                    <h3 className="text-[15px] font-semibold text-[var(--ink-muted)]">
                      {activeScenario.beforeTitle}
                    </h3>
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

                <div className="md:pl-6">
                  <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-[var(--border-hairline)]">
                    <h3 className="text-[15px] font-semibold text-[var(--ink-primary)]">
                      {activeScenario.afterTitle}
                    </h3>
                    <span className="tabular text-[13px] font-semibold text-[var(--accent-mocha-deep)]">
                      {activeScenario.afterTime}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3 text-[15px] leading-[1.6] text-[var(--ink-primary)]">
                    {activeScenario.afterLines.map((line, i) => (
                      <motion.li
                        key={line}
                        initial={prefersReduced ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.45, delay: 0.12 + i * 0.12, ease: KCG_EASE }}
                        className="flex items-start gap-2.5"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-sand)]"
                          aria-hidden="true"
                        />
                        <span>{line}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="mt-6 pt-4 border-t border-[var(--border-hairline)] text-[13.5px] text-[var(--ink-secondary)]">
                {activeScenario.humanControl}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mountain Ridge Horizon Transition */}
        <MountainRidgeContours variant="divider" className="my-16 sm:my-20 h-12 opacity-80" />

        {/* Chapter 2C: Asymmetric Sticky How It Works Sequence */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Start small, prove the hours saved, scale when it pays off.
              </h2>
            </EditorialReveal>
            <p className="mt-5 max-w-[44ch] text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
              We fix your single biggest bottleneck inside the tools you already pay for, then grow
              one clean line item at a time.
            </p>
            <p className="mt-5 pt-5 border-t border-[var(--border-hairline)] max-w-[44ch] text-[14.5px] font-medium text-[var(--ink-primary)]">
              You own 100% of your accounts, domain, data, and brand.
            </p>
          </div>

          <ol
            ref={stepsRef}
            className="relative lg:col-span-7 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] pl-6 sm:pl-8"
          >
            {/* Progress rail that fills as the three steps scroll past */}
            <li aria-hidden="true" role="presentation" className="absolute inset-y-0 left-0 w-[2px] !border-0 bg-[var(--border-hairline)]">
              <motion.span
                style={prefersReduced ? undefined : { scaleY: stepsProgress }}
                className="block h-full w-full origin-top bg-[linear-gradient(180deg,#A68973,#D4B483)] shadow-[0_0_14px_rgba(212,180,131,0.4)]"
              />
            </li>
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li
                key={step.number}
                className="py-7 sm:py-8 grid gap-4 sm:grid-cols-12 sm:items-start"
              >
                <span className="sm:col-span-2 font-display text-[2.6rem] sm:text-[3rem] font-normal leading-none text-[var(--accent-mocha)] tabular">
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

        {/* Chapter 2D: Interactive 6-Workflow Folio */}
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

          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div className="glass-panel rounded-[26px] p-5 sm:p-7 lg:min-h-[520px] flex flex-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorkflow.id}
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: KCG_EASE }}
                >
                  <div className="glyph-stage mb-7 rounded-[18px] px-4 py-5 sm:px-6">
                    <WorkflowGlyph id={activeWorkflow.id} />
                  </div>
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

            <p className="px-1 text-[14.5px] leading-[1.66] text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink-primary)]">
                Private business licenses only:
              </strong>{' '}
              Your team runs on client-owned paid AI accounts (~$20–$30/user/mo paid directly to
              Google, OpenAI, or Anthropic) so company data stays private and out of free consumer
              AI tools.
            </p>
          </div>
        </div>

        {/* Chapter 3: Signature Editorial Bridge to Interactive AI Field Guide Subdomain */}
        <div className="mt-16 sm:mt-20 glass-panel rounded-[28px] p-7 sm:p-10 relative overflow-hidden">
          <MountainRidgeContours
            variant="divider"
            className="absolute inset-x-0 bottom-0 h-20 opacity-65"
          />
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-display text-[2rem] sm:text-[2.4rem] font-medium leading-[1.08] text-[var(--ink-primary)]">
                Want the full visual walkthrough? Step into the Interactive AI Field Guide.
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.66] text-[var(--ink-secondary)]">
                Explore our cinematic companion guide featuring an interactive 60-second diagnostic,
                guided workflow paths, and a custom team builder — built for owners who want to see
                how everything fits together step by step.
              </p>
            </div>
            <a
              href={SITE_CONFIG.aiFieldGuideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="apple-glass-pill shrink-0 inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-[14.5px] font-semibold text-[#F0ECE6] hover:bg-[#D4B483] hover:text-[#0F0E0D] self-start lg:self-center"
            >
              <span>Open AI Field Guide</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
