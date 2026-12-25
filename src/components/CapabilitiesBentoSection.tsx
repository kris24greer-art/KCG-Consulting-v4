import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Phone, Play } from 'lucide-react';
import { INSTANT_LEAD_STEPS, SITE_CONFIG } from '../data/kcgSiteData';
import {
  AmbientGlassBubbles,
  EditorialReveal,
  GlassTiltCard,
  KCG_EASE,
  LIFT_SPRING,
  OpticalReveal,
  SectionIndexHeader,
} from './MotionPrimitives';

const SIM_MESSAGES = [
  {
    sender: 'system',
    badge: '0:00 · Missed call',
    text: 'Incoming call from Sarah M. while your crew is on-site. No voicemail needed.',
  },
  {
    sender: 'biz',
    badge: '0:15 · Instant text-back',
    text: 'Hi! Sorry we missed your call. Text your address and what you need so we can get you scheduled today.',
  },
  {
    sender: 'owner',
    badge: '0:22 · Alert to your cell',
    text: 'Hot lead: Sarah M. replied with a same-day repair request. Full contact details ready.',
  },
  {
    sender: 'review',
    badge: 'Post-job · 1-tap review',
    text: 'Thanks for trusting us today, Sarah! Tap here if you have 15 seconds for a quick Google review.',
  },
] as const;

export function CapabilitiesBentoSection() {
  const [activeBeat, setActiveBeat] = useState(1);
  const [playing, setPlaying] = useState(false);
  const timersRef = useRef<number[]>([]);
  const prefersReduced = useReducedMotion();

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const handlePreviewFlow = () => {
    clearTimers();
    setPlaying(true);
    setActiveBeat(0);
    [950, 2000, 3150].forEach((delay, idx) => {
      const id = window.setTimeout(() => {
        setActiveBeat(idx + 1);
        if (idx === 2) setPlaying(false);
      }, delay);
      timersRef.current.push(id);
    });
  };

  const activeMessage = SIM_MESSAGES[activeBeat];

  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-[var(--bg-elevated)] text-[var(--ink-primary)] py-20 sm:py-28 t-surface"
    >
      <AmbientGlassBubbles variant="capabilities" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <SectionIndexHeader
            index="02"
            label="Core Capabilities"
            className="mb-4"
          />
          <EditorialReveal>
            <h2 className="type-heading text-[var(--ink-primary)]">
              Built to win the click, answer first, and work for your team.
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.07}>
            <p className="mt-4 type-body text-[var(--ink-secondary)]">
              Practical local infrastructure, fast websites, automatic missed-call protection, and
              plain-English AI training delivered by one Southern Oregon partner.
            </p>
          </EditorialReveal>
        </div>

        {/* 4-Tile Orbital Frosted Apple-Glass Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
          {/* Tile 1 — Featured Wide Tile: Interactive Instant Lead Reply */}
          <OpticalReveal className="lg:col-span-7 flex">
            <GlassTiltCard
              accent="copper"
              className="rounded-[28px] p-7 sm:p-8 flex flex-col justify-between w-full hover:border-[#E0633C]/45"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)]">
                  <span className="font-mono-num font-semibold text-[var(--accent-ink)]">
                    01 · Featured capability
                  </span>
                  <span>Verified local text · Zero daytime voice robots</span>
                </div>

                <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
                  <h3 className="font-display text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                    Instant Lead Reply (Under 60 Seconds)
                  </h3>
                  <button
                    type="button"
                    onClick={handlePreviewFlow}
                    disabled={playing}
                    className="apple-glass-pill inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-[var(--ink-primary)] cursor-pointer disabled:opacity-65 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
                  >
                    <Play className="h-3 w-3 fill-current text-[var(--accent-copper-bright)]" aria-hidden="true" />
                    <span>{playing ? 'Playing...' : 'Preview 60s flow'}</span>
                  </button>
                </div>

                <p className="mt-3 type-sm text-[var(--ink-secondary)] max-w-xl">
                  When you are on a roof, in a bay, or with a client, KCG texts back automatically
                  in your business name and puts the job details straight on your cell.
                </p>

                {/* Interactive Beat Selector */}
                <div
                  role="tablist"
                  aria-label="Instant Lead Reply timeline"
                  className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2"
                >
                  {INSTANT_LEAD_STEPS.map((step, idx) => {
                    const isSelected = activeBeat === idx;
                    return (
                      <button
                        key={step.time}
                        role="tab"
                        type="button"
                        aria-selected={isSelected}
                        onClick={() => {
                          clearTimers();
                          setPlaying(false);
                          setActiveBeat(idx);
                        }}
                        className={`rounded-2xl border px-3 py-2.5 text-left t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0] ${
                          isSelected
                            ? 'border-[#E0633C]/65 bg-[#E0633C]/14 text-[var(--ink-primary)] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                            : 'border-[var(--border-hairline)] bg-white/[0.03] text-[var(--ink-secondary)] hover:border-[var(--border-glass-hover)]'
                        }`}
                      >
                        <span className="block font-mono-num text-[11px] font-semibold text-[var(--accent-ink)]">
                          {step.time}
                        </span>
                        <span className="mt-0.5 block text-[12px] font-semibold leading-snug text-[var(--ink-primary)]">
                          {step.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Animated Frosted SMS Preview Bubble */}
                <div className="mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-glass-track)] p-4 min-h-[86px] flex items-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeBeat}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.28, ease: KCG_EASE }}
                      className="w-full"
                    >
                      <span
                        className={`inline-block font-mono-num text-[11px] font-semibold ${
                          activeMessage.sender === 'owner'
                            ? 'text-[var(--accent-alpine-soft)]'
                            : 'text-[var(--accent-ink)]'
                        }`}
                      >
                        {activeMessage.badge}
                      </span>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--ink-primary)]">
                        {activeMessage.text}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[var(--ink-secondary)]">
                  Included in Tier 2 Growth &amp; Lead-Capture
                </span>
                <a
                  href="#pricing"
                  className="group inline-flex items-center gap-1.5 font-semibold text-[var(--accent-ink)] hover:underline"
                >
                  <span>See Tier 2 details</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </GlassTiltCard>
          </OpticalReveal>

          {/* Tile 2 — Custom Mobile-First Websites */}
          <OpticalReveal delay={0.07} className="lg:col-span-5 flex">
            <GlassTiltCard
              accent="alpine"
              className="rounded-[28px] p-7 sm:p-8 flex flex-col justify-between w-full hover:border-[#3AA7D6]/45"
            >
              <div>
                <p className="font-mono-num text-xs font-semibold text-[var(--accent-alpine-soft)]">
                  02 · Digital foundation
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                  Custom Mobile-First Websites
                </h3>
                <p className="mt-3 type-sm text-[var(--ink-secondary)]">
                  Fast, bespoke builds engineered around your specific trade or office instead of
                  bloated page-builder templates that stall on cellular connections.
                </p>

                <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-5 text-[14px] text-[var(--ink-primary)]">
                  <li className="flex items-baseline gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3AA7D6] shrink-0 translate-y-[-2px]" aria-hidden="true" />
                    <span>Managed hosting, SSL security, and 24/7 uptime monitoring</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3AA7D6] shrink-0 translate-y-[-2px]" aria-hidden="true" />
                    <span>Clean quote intake delivered directly to your inbox</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#3AA7D6] shrink-0 translate-y-[-2px]" aria-hidden="true" />
                    <span>100% domain &amp; brand ownership in your name Day 1</span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs">
                <span className="font-mono-num text-[var(--ink-muted)]">5 to 7 day launch</span>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-1.5 font-semibold text-[var(--accent-alpine-soft)] hover:underline"
                >
                  <span>View live builds</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </GlassTiltCard>
          </OpticalReveal>

          {/* Tile 3 — Practical AI Team Training */}
          <OpticalReveal delay={0.1} className="lg:col-span-6 flex">
            <GlassTiltCard
              accent="copper"
              className="rounded-[28px] p-7 sm:p-8 flex flex-col justify-between w-full hover:border-[#E0633C]/45"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="font-mono-num font-semibold text-[var(--accent-ink)]">
                    03 · AI advisory
                  </span>
                  <span>Works with any existing website</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                  Practical AI Team Training
                </h3>
                <p className="mt-3 type-sm text-[var(--ink-secondary)]">
                  Plain-English 1-Week AI Launch Sprints and Monthly AI Advisory built for real
                  Southern Oregon teams: private business AI workspaces, custom prompt playbooks,
                  and honest Before You Buy guidance on tools.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                <motion.a
                  href={SITE_CONFIG.aiFieldGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -1, scale: 1.03 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  transition={LIFT_SPRING}
                  className="apple-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#64C8F0]"
                >
                  <span>Open AI Field Guide</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-alpine-bright)]" aria-hidden="true" />
                </motion.a>
                <a
                  href="#pricing"
                  className="text-xs font-semibold text-[var(--accent-ink)] hover:underline"
                >
                  Compare training plans
                </a>
              </div>
            </GlassTiltCard>
          </OpticalReveal>

          {/* Tile 4 — Direct Local Support */}
          <OpticalReveal delay={0.14} className="lg:col-span-6 flex">
            <GlassTiltCard
              accent="alpine"
              className="rounded-[28px] p-7 sm:p-8 flex flex-col justify-between w-full hover:border-[#3AA7D6]/45"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="font-mono-num font-semibold text-[var(--accent-alpine-soft)]">
                    04 · Hands-off partnership
                  </span>
                  <span>
                    {SITE_CONFIG.city} · {SITE_CONFIG.region}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                  Direct Local Support
                </h3>
                <p className="mt-3 type-sm text-[var(--ink-secondary)]">
                  Text or call Kris directly in Southern Oregon for quick photo swaps, seasonal
                  pricing updates, or new workflows with zero ticket queues, zero outsourced
                  handoffs, and zero out-of-state call centers.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono-num font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-alpine-soft)] t-surface"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent-alpine-soft)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <span className="text-[var(--ink-muted)]">{SITE_CONFIG.hours}</span>
              </div>
            </GlassTiltCard>
          </OpticalReveal>
        </div>
      </div>
    </section>
  );
}
