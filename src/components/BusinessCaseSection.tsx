import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  PhoneMissed,
  Play,
  RotateCcw,
  MessageSquare,
  CheckCircle2,
  UserCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/kcgSiteData';
import {
  ADDITIONAL_RESEARCH_HIGHLIGHTS,
  ALL_RESEARCH_CITATIONS,
  MISSED_CALL_PREVIEW_SCENARIO,
  RESEARCH_STAT_CARDS,
} from '../data/researchStats';
import { GlassCard } from './GlassCard';
import {
  BUBBLE_SPRING,
  EditorialReveal,
  HairlineDraw,
  KCG_EASE,
  SectionIndexHeader,
} from './MotionPrimitives';

const CHANNEL_ICON = {
  phone: PhoneMissed,
  sms: MessageSquare,
  intake: UserCheck,
  owner: CheckCircle2,
} as const;

export function BusinessCaseSection() {
  const prefersReduced = useReducedMotion();
  const [activeStepIdx, setActiveStepIdx] = useState<number>(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const [citationsOpen, setCitationsOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  const steps = MISSED_CALL_PREVIEW_SCENARIO.steps;

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopTimer();
  }, []);

  const runSimulation = () => {
    stopTimer();
    setIsPlaying(true);
    setActiveStepIdx(0);

    const scheduleNext = (idx: number) => {
      if (idx >= steps.length - 1) {
        setIsPlaying(false);
        return;
      }
      timerRef.current = window.setTimeout(() => {
        setActiveStepIdx(idx + 1);
        scheduleNext(idx + 1);
      }, 1150);
    };

    scheduleNext(0);
  };

  const handleSelectStep = (idx: number) => {
    stopTimer();
    setIsPlaying(false);
    setActiveStepIdx(idx);
  };

  const activeStep = steps[activeStepIdx] ?? steps[0];
  const progressPct = ((activeStepIdx + 1) / steps.length) * 100;

  return (
    <section
      id="business-case"
      className="relative bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28 t-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionIndexHeader
              index="(04) —"
              label="Fact-Checked Business Case"
              className="mb-4"
            />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Why fast response and plain-English systems beat hype.
              </h2>
            </EditorialReveal>
            <p className="mt-4 type-body text-[var(--ink-secondary)]">
              No fake calculators or padded agency projections. Here is what independent 2025–2026
              research actually measures about local lead response and practical small-business AI.
            </p>
          </div>

          <a
            href={SITE_CONFIG.aiFieldGuideUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="apple-glass-pill inline-flex h-11 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-[var(--ink-primary)] whitespace-nowrap shrink-0 self-start lg:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
          >
            <span>Read the AI Field Guide</span>
            <ArrowUpRight className="h-4 w-4 text-[var(--accent-ink)]" aria-hidden="true" />
          </a>
        </div>

        {/* 4 Primary Cited Research Stat Cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
          {RESEARCH_STAT_CARDS.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.16 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: KCG_EASE }}
              className="flex"
            >
              <GlassCard
                as="article"
                variant="panel"
                corners
                className="flex h-full w-full flex-col justify-between p-6 hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <p
                      className={`font-display text-4xl font-bold tracking-[-0.035em] tabular leading-none ${
                        card.accent === 'bronze'
                          ? 'text-[var(--accent-ink)]'
                          : 'text-[var(--slate-accent)]'
                      }`}
                    >
                      {card.figure}
                    </p>
                    <span className="font-mono-num text-[11px] text-[var(--ink-muted)]">
                      {card.id === 'st-louis-fed'
                        ? 'FRED'
                        : card.id === 'us-chamber'
                          ? 'USCC'
                          : card.id === 'salesforce-smb'
                            ? 'SFDC'
                            : 'HBR/MIT'}
                    </span>
                  </div>

                  <p className="mt-3 text-[15px] font-semibold leading-snug text-[var(--ink-primary)]">
                    {card.headline}
                  </p>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                    {card.detail}
                  </p>

                  <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 text-[12.5px] leading-relaxed text-[var(--ink-muted)]">
                    {card.localTakeaway}
                  </p>
                </div>

                <a
                  href={card.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-ink)] t-surface"
                >
                  <span className="truncate">{card.sourceLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* 3 Additional Peer-Reviewed Highlights Row */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {ADDITIONAL_RESEARCH_HIGHLIGHTS.map((item) => (
            <GlassCard
              key={item.id}
              as="article"
              variant="subtle"
              className="flex flex-col justify-between p-5 hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] tabular">
                    {item.figure}
                  </span>
                  <span className="font-mono-num text-[11px] text-[var(--ink-muted)]">
                    {item.title}
                  </span>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                  {item.summary}
                </p>
              </div>
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--slate-accent)] hover:text-[var(--accent-ink)] t-surface"
              >
                <span>View study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </GlassCard>
          ))}
        </div>

        {/* Collapsible Full 7-Source Citation Bar */}
        <div className="mt-5">
          <div className="glass-panel rounded-[18px] px-5 py-3.5">
            <button
              type="button"
              aria-expanded={citationsOpen}
              aria-controls="all-research-citations"
              onClick={() => setCitationsOpen((prev) => !prev)}
              className="flex w-full items-center justify-between gap-3 text-left text-[13px] font-semibold text-[var(--ink-primary)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)] rounded"
            >
              <span>
                All {ALL_RESEARCH_CITATIONS.length} verified source citations (matches AI Field
                Guide)
              </span>
              <ChevronDown
                className={`h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 ${
                  citationsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {citationsOpen && (
                <motion.div
                  id="all-research-citations"
                  initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: KCG_EASE }}
                  className="overflow-hidden"
                >
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 border-t border-[var(--border-hairline)] pt-4">
                    {ALL_RESEARCH_CITATIONS.map((cite, idx) => (
                      <li key={cite.url}>
                        <a
                          href={cite.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-baseline gap-2 text-[12.5px] text-[var(--ink-secondary)] hover:text-[var(--accent-ink)] t-surface"
                        >
                          <span className="font-mono-num text-[11px] text-[var(--ink-muted)]">
                            0{idx + 1}
                          </span>
                          <span className="underline decoration-[var(--border-hairline)] underline-offset-2">
                            {cite.label}
                          </span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 self-center" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Hairline Separator into Interactive 60-Second Missed-Call Text-Back Preview */}
        <HairlineDraw className="my-16" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Explanation + Timeline Step Controls */}
          <div className="lg:col-span-6">
            <p className="font-mono-num text-xs font-semibold text-[var(--accent-ink)]">
              Interactive Workflow Preview · {MISSED_CALL_PREVIEW_SCENARIO.businessName}
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-[34px] font-bold tracking-[-0.03em] text-[var(--ink-primary)] leading-[1.1]">
              {MISSED_CALL_PREVIEW_SCENARIO.headline}
            </h3>
            <p className="mt-3 type-sm text-[var(--ink-secondary)] max-w-xl">
              {MISSED_CALL_PREVIEW_SCENARIO.subheadline}
            </p>

            {/* Controls: Simulate / Replay */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={runSimulation}
                className="glass-sheen inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent-copper-btn)] px-5 text-[13.5px] font-semibold text-white hover:bg-[var(--accent-copper-hover)] cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
              >
                {activeStepIdx === steps.length - 1 && !isPlaying ? (
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Play className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {isPlaying
                    ? 'Simulating...'
                    : activeStepIdx === steps.length - 1
                      ? 'Replay missed call'
                      : 'Simulate missed call'}
                </span>
              </button>

              <span className="font-mono-num text-[12px] text-[var(--ink-muted)]">
                Elapsed: {activeStep.timestampLabel} / 1:00
              </span>
            </div>

            {/* Interactive Step List */}
            <ol className="mt-7 space-y-2.5" aria-label="60-second missed call response steps">
              {steps.map((step, idx) => {
                const isActive = idx === activeStepIdx;
                const isReached = idx <= activeStepIdx;
                const Icon = CHANNEL_ICON[step.channel];
                return (
                  <li key={step.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectStep(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`w-full rounded-[16px] border px-4 py-3 text-left flex items-start gap-3.5 cursor-pointer t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)] ${
                        isActive
                          ? 'glass-panel border-[var(--accent-bronze)]/70'
                          : isReached
                            ? 'border-[var(--border-hairline)] bg-[var(--bg-glass-subtle)] hover:border-[var(--border-strong)]'
                            : 'border-[var(--border-hairline)] bg-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs ${
                          isActive
                            ? 'border-[var(--accent-bronze)] bg-[var(--accent-copper-btn)] text-white'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13.5px] font-semibold text-[var(--ink-primary)]">
                            {step.title}
                          </span>
                          <span className="font-mono-num text-[11.5px] text-[var(--accent-ink)] shrink-0">
                            {step.timestampLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--ink-secondary)]">
                          {step.detail}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right Frosted Obsidian Phone Preview Frame */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <GlassCard
              variant="panel"
              corners
              className="w-full max-w-[390px] rounded-[36px] p-3.5 sm:p-4"
            >
              {/* Inner Phone Bezel */}
              <div className="rounded-[26px] border border-[var(--border-hairline)] bg-[#0A0E12] text-[#F4F6F8] overflow-hidden flex flex-col min-h-[470px]">
                {/* Phone Status Bar */}
                <div className="flex items-center justify-between px-5 pt-3.5 pb-3 border-b border-white/10">
                  <div>
                    <p className="text-[13px] font-semibold leading-tight text-[#F4F6F8]">
                      {MISSED_CALL_PREVIEW_SCENARIO.businessName}
                    </p>
                    <p className="text-[11px] text-[#8B98A5] mt-0.5">
                      {MISSED_CALL_PREVIEW_SCENARIO.city}
                    </p>
                  </div>
                  <span className="font-mono-num text-[11px] text-[#D47243]">
                    {activeStep.timestampLabel}
                  </span>
                </div>

                {/* Hairline Progress Bar */}
                <div className="h-[2px] w-full bg-white/10">
                  <motion.div
                    className="h-full origin-left bg-[#D47243]"
                    animate={{ scaleX: progressPct / 100 }}
                    transition={prefersReduced ? { duration: 0 } : { duration: 0.45, ease: KCG_EASE }}
                  />
                </div>

                {/* Live SMS Thread */}
                <div className="flex-1 px-4 py-5 space-y-3.5 flex flex-col">
                  <div className="mx-auto rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[10.5px] font-mono-num text-[#C7D0D8]">
                    Missed call · {MISSED_CALL_PREVIEW_SCENARIO.callerName}{' '}
                    {MISSED_CALL_PREVIEW_SCENARIO.callerNumberLabel}
                  </div>

                  <AnimatePresence initial={false}>
                    {steps.slice(1, activeStepIdx + 1).map((msg) => {
                      const isOutbound = msg.sender === 'KCG Auto-Reply';
                      const isSystem = msg.sender === 'System';

                      return (
                        <motion.div
                          key={msg.id}
                          initial={
                            prefersReduced
                              ? { opacity: 1 }
                              : { opacity: 0, y: 12, scale: 0.96 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={BUBBLE_SPRING}
                          className={`flex flex-col ${
                            isOutbound
                              ? 'items-end'
                              : isSystem
                                ? 'items-stretch'
                                : 'items-start'
                          }`}
                        >
                          <div
                            className={`rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                              isOutbound
                                ? 'max-w-[88%] bg-[#A84E22] text-[#F4F6F8] rounded-br-sm'
                                : isSystem
                                  ? 'border border-[#5A8FA8]/40 bg-[#5A8FA8]/14 text-[#DCE8EF]'
                                  : 'max-w-[88%] border border-white/12 bg-white/8 text-[#F4F6F8] rounded-bl-sm'
                            }`}
                          >
                            <p className="font-mono-num text-[10px] uppercase tracking-[0.06em] opacity-75 mb-1">
                              {msg.sender} · {msg.timestampLabel}
                            </p>
                            <p>{msg.message}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>

                  {activeStepIdx === 0 && (
                    <div className="my-auto rounded-2xl border border-dashed border-white/18 bg-white/4 px-4 py-6 text-center">
                      <PhoneMissed className="mx-auto h-6 w-6 text-[#7FAEC4]" aria-hidden="true" />
                      <p className="mt-2.5 text-[13px] font-semibold text-[#F4F6F8]">
                        Call rang out to voicemail
                      </p>
                      <p className="mt-1 text-[12px] text-[#8B98A5]">
                        Click &ldquo;Simulate missed call&rdquo; or step ahead to see the instant
                        text-back thread.
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Disclaimer inside Phone */}
                <div className="border-t border-white/10 px-4 py-3 text-[11px] leading-snug text-[#8B98A5]">
                  {MISSED_CALL_PREVIEW_SCENARIO.closingNote}
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Layer 2 Progressive Disclosure Bridge Card -> Interactive AI Field Guide */}
        <motion.div
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.55, ease: KCG_EASE }}
          className="mt-14"
        >
          <GlassCard
            as="aside"
            variant="panel"
            corners
            className="p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono-num text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--slate-accent)]">
                  Layer 2 · Visual Step-by-Step Guide
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                  New to AI workflows? Walk through our visual AI Field Guide.
                </h3>
                <p className="mt-2.5 type-sm text-[var(--ink-secondary)]">
                  Want to see how practical office workflows operate step-by-step before you talk to
                  anyone? Our interactive visual guide walks through both paths, honest tool costs,
                  and real local examples at your own pace.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['Two clear paths', 'Interactive path check', 'Real tool costs upfront'].map(
                    (pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-glass-subtle)] px-3 py-1 text-[11.5px] font-medium text-[var(--ink-secondary)]"
                      >
                        {pill}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <a
                href={SITE_CONFIG.aiFieldGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--btn-contrast-bg)] px-6 text-[13.5px] font-semibold text-[var(--btn-contrast-text)] hover:bg-[var(--accent-copper-btn)] hover:text-white whitespace-nowrap shrink-0 self-start lg:self-center t-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
              >
                <span>Walk through the AI Field Guide</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
