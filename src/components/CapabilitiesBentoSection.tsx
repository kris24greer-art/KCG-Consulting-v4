import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { INSTANT_LEAD_STEPS, SITE_CONFIG } from '../data/kcgSiteData';
import { GlassCard } from './GlassCard';
import {
  EditorialReveal,
  KCG_EASE,
  LIFT_SPRING,
  SectionIndexHeader,
} from './MotionPrimitives';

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
              Practical local infrastructure—fast websites, automatic missed-call protection, and
              plain-English AI training—delivered by one Southern Oregon partner.
            </p>
          </EditorialReveal>
        </div>

        {/* 4-Tile Matte Frosted-Glass Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
          {/* Tile 1 — Featured Wide Tile: Instant Lead Reply */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.55, ease: KCG_EASE }}
            className="lg:col-span-7 flex"
          >
            <GlassCard
              as="article"
              variant="panel"
              corners
              tilt
              className="w-full p-7 sm:p-8 flex flex-col justify-between hover:border-[var(--accent-bronze)]/70"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[var(--ink-muted)]">
                  <span className="font-mono-num font-semibold text-[var(--accent-ink)]">
                    01 · Featured capability
                  </span>
                  <span>Verified local text · Zero daytime voice robots</span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-[28px] font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                  Instant Lead Reply (Under 60 Seconds)
                </h3>
                <p className="mt-3 type-sm text-[var(--ink-secondary)] max-w-xl">
                  Most local callers hang up on voicemail and dial the next listing on Google. When
                  you are on a roof, in a bay, or with a client, KCG texts back automatically in
                  your business name and puts the job details straight on your cell.
                </p>

                {/* 4 Crisp Micro-Steps */}
                <ol className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 border-t border-[var(--border-hairline)] pt-6">
                  {INSTANT_LEAD_STEPS.map((step) => (
                    <li key={step.time} className="flex items-start gap-3">
                      <span className="font-mono-num text-xs font-semibold text-[var(--accent-ink)] min-w-[60px] pt-0.5 shrink-0">
                        {step.time}
                      </span>
                      <div>
                        <p className="text-[14px] font-semibold text-[var(--ink-primary)] leading-snug">
                          {step.title}
                        </p>
                        <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs">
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
            </GlassCard>
          </motion.div>

          {/* Tile 2 — Custom Mobile-First Websites */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.55, delay: 0.06, ease: KCG_EASE }}
            className="lg:col-span-5 flex"
          >
            <GlassCard
              as="article"
              variant="panel"
              tilt
              className="w-full p-7 sm:p-8 flex flex-col justify-between hover:border-[var(--border-strong)]"
            >
              <div>
                <p className="font-mono-num text-xs font-semibold text-[var(--slate-accent)]">
                  02 · Digital foundation
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                  Custom Mobile-First Websites
                </h3>
                <p className="mt-3 type-sm text-[var(--ink-secondary)]">
                  Fast, bespoke builds engineered around your specific trade or office—never bloated
                  page-builder templates that crawl on cellular connections.
                </p>

                <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-5 text-[14px] text-[var(--ink-primary)]">
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono-num text-xs text-[var(--accent-ink)]">—</span>
                    <span>Managed hosting, SSL security, and 24/7 uptime monitoring</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono-num text-xs text-[var(--accent-ink)]">—</span>
                    <span>Clean quote intake delivered directly to your inbox</span>
                  </li>
                  <li className="flex items-baseline gap-2.5">
                    <span className="font-mono-num text-xs text-[var(--accent-ink)]">—</span>
                    <span>100% domain &amp; brand ownership in your name Day 1</span>
                  </li>
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex items-center justify-between text-xs">
                <span className="font-mono-num text-[var(--ink-muted)]">5 to 7 day launch</span>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-1.5 font-semibold text-[var(--accent-ink)] hover:underline"
                >
                  <span>View live builds</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* Tile 3 — Practical AI Team Training */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.55, delay: 0.1, ease: KCG_EASE }}
            className="lg:col-span-6 flex"
          >
            <GlassCard
              as="article"
              variant="panel"
              tilt
              className="w-full p-7 sm:p-8 flex flex-col justify-between hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="font-mono-num font-semibold text-[var(--slate-accent)]">
                    03 · AI advisory
                  </span>
                  <span>Works with any existing website</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] leading-tight">
                  Practical AI Team Training
                </h3>
                <p className="mt-3 type-sm text-[var(--ink-secondary)]">
                  Plain-English 1-Week AI Launch Sprints and Monthly AI Advisory built for real
                  Southern Oregon teams—private business AI workspaces, custom prompt playbooks, and
                  honest &ldquo;Before You Buy&rdquo; guidance on tools.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                <motion.a
                  href={SITE_CONFIG.aiFieldGuideUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={LIFT_SPRING}
                  className="apple-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-bronze)]"
                >
                  <span>Open Interactive AI Field Guide</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                </motion.a>
                <a
                  href="#pricing"
                  className="text-xs font-semibold text-[var(--accent-ink)] hover:underline"
                >
                  Compare training plans
                </a>
              </div>
            </GlassCard>
          </motion.div>

          {/* Tile 4 — Direct Local Support */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.55, delay: 0.14, ease: KCG_EASE }}
            className="lg:col-span-6 flex"
          >
            <GlassCard
              as="article"
              variant="panel"
              tilt
              className="w-full p-7 sm:p-8 flex flex-col justify-between hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="font-mono-num font-semibold text-[var(--accent-ink)]">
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
                  pricing updates, or new workflows—no ticket queues, no outsourced handoffs, and no
                  out-of-state call centers.
                </p>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3 text-xs">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono-num font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-ink)] t-surface"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent-ink)]" aria-hidden="true" />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                </a>
                <span className="text-[var(--ink-muted)]">{SITE_CONFIG.hours}</span>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
