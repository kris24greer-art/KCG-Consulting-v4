import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BellRing,
  BookOpen,
  ClipboardCheck,
  Clock,
  FileText,
  Lock,
  MessageSquare,
  PhoneMissed,
  RefreshCw,
  Send,
  Smartphone,
  Star,
  XCircle,
  type LucideIcon,
} from 'lucide-react';
import { GlassCard } from './GlassCard';
import {
  EditorialReveal,
  KCG_EASE,
  SectionIndexHeader,
} from './MotionPrimitives';
import { TrustGuardrailsStrip } from './TrustGuardrailsStrip';

interface WorkflowStep {
  icon: LucideIcon;
  tag: string;
  label: string;
}

interface WorkflowComparisonCard {
  id: string;
  index: string;
  category: string;
  title: string;
  oldWay: string;
  steps: [WorkflowStep, WorkflowStep, WorkflowStep];
  footerNote: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

const WORKFLOW_CARDS: WorkflowComparisonCard[] = [
  {
    id: 'missed-calls',
    index: '01 · Missed-Call Follow-Up',
    category: 'Customer communication',
    title: 'Turn missed calls into booked jobs',
    oldWay: 'Caller hits voicemail → Dials next Google listing → Lost job',
    steps: [
      { icon: PhoneMissed, tag: '0:00', label: 'Missed call' },
      { icon: MessageSquare, tag: '0:15', label: 'Local text in your name' },
      { icon: BellRing, tag: '0:45', label: 'Alert on your cell' },
    ],
    footerNote: 'Included in Tier 2 Growth',
    primaryHref: '#business-case',
    primaryLabel: 'Watch 60s preview',
    secondaryHref: '#pricing',
    secondaryLabel: 'See pricing',
  },
  {
    id: 'quote-intake',
    index: '02 · Quote Intake & Scheduling',
    category: 'Scheduling & intake',
    title: 'Clean quote briefs without phone tag',
    oldWay: 'Scattered texts & sticky notes → 42-hour wait → Phone tag',
    steps: [
      { icon: Smartphone, tag: 'Step 1', label: 'Fast mobile quote form' },
      { icon: Send, tag: 'Step 2', label: 'Instant text & email confirm' },
      { icon: ClipboardCheck, tag: 'Step 3', label: 'Clean brief in your inbox' },
    ],
    footerNote: '5 to 7 day custom launch',
    primaryHref: '#work',
    primaryLabel: 'View 12 live builds',
  },
  {
    id: 'quote-revival',
    index: '03 · Quote Revival & Google Reviews',
    category: 'Follow-up & marketing',
    title: 'Keep estimates warm & capture reviews',
    oldWay: 'Sent estimates go cold → No time to nudge → Forgotten reviews',
    steps: [
      { icon: FileText, tag: 'Step 1', label: 'Estimate sent' },
      { icon: RefreshCw, tag: 'Step 2', label: '1–2 polite check-in texts' },
      { icon: Star, tag: 'Step 3', label: '1-tap Google review link' },
    ],
    footerNote: 'Tier 2 + Operations Autopilot',
    primaryHref: '#pricing',
    primaryLabel: 'Compare website plans',
  },
  {
    id: 'office-admin',
    index: '04 · Repetitive Office Admin',
    category: 'Team admin',
    title: 'Reclaim Sunday paperwork hours',
    oldWay: 'Rewriting emails & SOPs → Sunday paperwork → 10 disconnected apps',
    steps: [
      { icon: Lock, tag: 'Step 1', label: 'Private business workspace' },
      { icon: BookOpen, tag: 'Step 2', label: 'Saved team playbooks' },
      { icon: Clock, tag: 'Step 3', label: '4+ hrs reclaimed weekly' },
    ],
    footerNote: 'Works with any existing site',
    primaryHref: '#pricing',
    primaryLabel: 'Compare training plans',
  },
];

export function CapabilitiesBentoSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="capabilities"
      className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28 t-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <SectionIndexHeader
            index="(02) —"
            label="Everyday Workflows"
            className="mb-4"
          />
          <EditorialReveal>
            <h2 className="type-heading text-[var(--ink-primary)]">
              How daily busywork gets fixed — Old Way vs. Workflow Way.
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.07}>
            <p className="mt-4 type-body text-[var(--ink-secondary)]">
              Concrete before-and-after workflows for the four bottlenecks Southern Oregon owners
              hand off first—zero jargon, zero decorative clutter.
            </p>
          </EditorialReveal>
        </div>

        {/* 4 Compact Dual-Coding "Old Way vs. Workflow Way" Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2 items-stretch">
          {WORKFLOW_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.14 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: KCG_EASE }}
              className="flex"
            >
              <GlassCard
                as="article"
                variant="panel"
                corners
                tilt
                className="w-full p-6 sm:p-7 flex flex-col justify-between hover:border-[var(--accent-bronze)]/70"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)]">
                    <span className="font-mono-num font-semibold text-[var(--accent-ink)]">
                      {card.index}
                    </span>
                    <span>{card.category}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-[22px] sm:text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                    {card.title}
                  </h3>

                  {/* Old Way Strip */}
                  <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/75 px-3.5 py-2.5">
                    <XCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink-muted)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 text-[12.5px] leading-snug">
                      <span className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] mr-2">
                        Old Way
                      </span>
                      <span className="text-[var(--ink-secondary)]">{card.oldWay}</span>
                    </div>
                  </div>

                  {/* Workflow Way 3-Step Dual-Coding Flow */}
                  <div className="mt-4">
                    <p className="font-mono-num text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[var(--slate-accent)] mb-2.5">
                      Workflow Way
                    </p>
                    <ol
                      aria-label={`${card.title} 3-step workflow`}
                      className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch sm:items-center gap-2"
                    >
                      {card.steps.map((step, stepIdx) => {
                        const Icon = step.icon;
                        return (
                          <li key={step.label} className="contents">
                            <div className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-glass-subtle)] px-3 py-2.5 sm:p-3 h-full">
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--accent-bronze)]/45 bg-[var(--bg-surface)] text-[var(--accent-ink)]">
                                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                                </span>
                                <span className="font-mono-num text-[11px] font-semibold text-[var(--accent-ink)] sm:inline hidden">
                                  {step.tag}
                                </span>
                              </div>
                              <div className="min-w-0">
                                <span className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-ink)] sm:hidden block">
                                  {step.tag}
                                </span>
                                <p className="text-[12.5px] font-semibold leading-snug text-[var(--ink-primary)]">
                                  {step.label}
                                </p>
                              </div>
                            </div>

                            {stepIdx < 2 && (
                              <span
                                aria-hidden="true"
                                className="flex items-center justify-center text-[var(--ink-muted)] py-0.5 sm:py-0"
                              >
                                <ArrowDown className="h-3.5 w-3.5 sm:hidden" />
                                <ArrowRight className="h-3.5 w-3.5 hidden sm:block" />
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>

                {/* Footer Row */}
                <div className="mt-6 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-[var(--ink-secondary)]">
                    {card.footerNote}
                  </span>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={card.primaryHref}
                      className="group inline-flex items-center gap-1 font-semibold text-[var(--accent-ink)] hover:underline"
                    >
                      <span>{card.primaryLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    {card.secondaryHref && card.secondaryLabel && (
                      <a
                        href={card.secondaryHref}
                        className="font-semibold text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:underline t-surface"
                      >
                        {card.secondaryLabel}
                      </a>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Contextual Privacy, Control & Ownership Guardrails Directly Beside Workflows */}
        <TrustGuardrailsStrip className="mt-8" />
      </div>
    </section>
  );
}
