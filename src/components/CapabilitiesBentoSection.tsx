import {
  ArrowRight,
  ArrowUpRight,
  FileCheck2,
  FolderSearch,
  MessageSquareText,
  PhoneMissed,
  ReceiptText,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  HOW_IT_WORKS_STEPS,
  PRACTICAL_WORKFLOWS,
  SITE_CONFIG,
} from '../data/kcgSiteData';
import { GlassCard } from './GlassCard';
import { EditorialReveal, SectionIndexHeader } from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

const WORKFLOW_ICONS = {
  'lead-followup': MessageSquareText,
  'quote-requests': FileCheck2,
  'file-auditing': FolderSearch,
  'missed-call-textback': PhoneMissed,
  'invoices-job-notes': ReceiptText,
  'google-reviews': Star,
} as const;

export function CapabilitiesBentoSection() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-[var(--bg-surface)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* How It Works — 3 Simple Steps */}
        <div className="max-w-3xl mx-auto text-center">
          <SectionIndexHeader label="How It Works" className="justify-center mb-4" />
          <EditorialReveal>
            <h2 className="type-heading text-[var(--ink-primary)]">
              Start small, prove the hours saved, and scale only when it pays off.
            </h2>
          </EditorialReveal>
          <p className="mt-4 text-[16px] leading-[1.7] text-[var(--ink-secondary)]">
            No bloated enterprise contracts or confusing buzzwords. We fix one real daily headache
            first inside the tools your team already uses, then grow one clean line item at a time.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <GlassCard
              key={step.number}
              variant={index === 1 ? 'bordered' : 'panel'}
              className="p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-[12px] font-semibold tracking-[0.08em] text-[var(--accent-mocha)]">
                    STEP {step.number}
                  </span>
                  <span className="rounded-full border border-[var(--border-hairline)] bg-[rgba(252,249,245,0.72)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)]">
                    {step.subtitle}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-[1.65rem] font-medium leading-[1.12] text-[var(--ink-primary)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  {step.detail}
                </p>
              </div>

              {step.footnote && (
                <p className="mt-5 pt-4 border-t border-[var(--border-hairline)] text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                  {step.footnote}
                </p>
              )}
            </GlassCard>
          ))}
        </div>

        {/* Mountain Ridge Transition */}
        <MountainRidgeContours variant="divider" className="my-14 sm:my-16 h-12 opacity-80" />

        {/* Practical Day-to-Day Workflows Owners Recognize Immediately */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionIndexHeader label="Practical Daily Workflows" className="mb-4" />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Built around the daily busywork your team already hates.
              </h2>
            </EditorialReveal>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[var(--ink-secondary)]">
            Every workflow keeps real humans in charge of judgment calls — helping your existing
            people finish faster without fear-mongering or losing your local voice.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRACTICAL_WORKFLOWS.map((workflow) => {
            const Icon =
              WORKFLOW_ICONS[workflow.id as keyof typeof WORKFLOW_ICONS] ?? FileCheck2;
            return (
              <GlassCard
                key={workflow.id}
                variant="panel"
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/75 bg-white/60 text-[var(--accent-mocha)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[1.45rem] font-medium leading-tight text-[var(--ink-primary)]">
                    {workflow.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {workflow.detail}
                  </p>
                </div>
                <p className="mt-5 pt-3.5 border-t border-[var(--border-hairline)] text-[12.5px] font-medium text-[var(--accent-mocha)]">
                  {workflow.outcome}
                </p>
              </GlassCard>
            );
          })}
        </div>

        {/* Privacy, Ownership & AI Field Guide Bridge */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <GlassCard variant="bordered" className="lg:col-span-7 p-6 sm:p-7">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/75 bg-white/65 text-[var(--accent-mocha)]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                  Private Business AI &amp; 100% Ownership
                </p>
                <h3 className="mt-1.5 font-display text-[1.6rem] font-medium leading-tight text-[var(--ink-primary)]">
                  You own 100% of your accounts, domain, data, and brand.
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                  We set your team up on client-owned paid business AI licenses (~$20–$30/user/mo
                  paid directly to Google, OpenAI, or Anthropic). Your quotes, client files, and
                  company data stay private and never go into free consumer AI tools.
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard
            variant="subtle"
            className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-4"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-mocha)]">
                Plain-English Companion Resource
              </p>
              <h3 className="mt-1.5 font-display text-[1.5rem] font-medium leading-tight text-[var(--ink-primary)]">
                New to AI workflows? Walk through our AI Field Guide.
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                Explore step-by-step examples of how local small businesses organize leads, quotes,
                and office admin at their own pace.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.aiFieldGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-glass-pill inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-5 text-[13px] font-semibold text-[#1E1B18]"
              >
                <span>Open AI Field Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--accent-mocha)] hover:text-[var(--ink-primary)] t-surface"
              >
                <span>Compare pricing</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
