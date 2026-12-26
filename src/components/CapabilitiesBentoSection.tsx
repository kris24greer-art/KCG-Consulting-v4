import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/kcgSiteData';
import { GlassCard } from './GlassCard';
import {
  EditorialReveal,
  KCG_EASE,
  SectionIndexHeader,
} from './MotionPrimitives';
import { MountainRidgeContours } from './MountainRidgeContours';

const WHY_NOW_PILLARS = [
  {
    icon: Sparkles,
    title: 'Keep your people, cut the busywork',
    detail:
      'Give your existing team simple shortcuts for estimates, emails, and daily paperwork — so good people spend less time chasing admin and get their weekends back.',
  },
  {
    icon: ShieldCheck,
    title: 'Private setup & human control',
    detail:
      'Runs on your own paid business AI plan so company data stays private. Zero daytime voice bots by default, and you approve every outgoing workflow.',
  },
  {
    icon: HeartHandshake,
    title: 'Local trust from Central Point',
    detail:
      'You own 100% of your domain and brand from Day 1, backed by straightforward honesty and a direct Southern Oregon phone number.',
  },
] as const;

export function CapabilitiesBentoSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="capabilities"
      className="relative bg-[var(--bg-surface)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Warm, Encouraging "Why Start Now" Header */}
        <div className="mx-auto max-w-2xl text-center">
          <SectionIndexHeader
            index="01"
            label="Why Start Now"
            className="justify-center mb-4"
          />
          <EditorialReveal>
            <h2 className="type-heading text-[var(--ink-primary)]">
              Help your team work calmer today — without losing the human touch.
            </h2>
          </EditorialReveal>
          <EditorialReveal delay={0.06}>
            <p className="mt-4 type-body text-[var(--ink-secondary)]">
              Starting with practical AI now isn&apos;t about replacing great people or chasing
              tech hype. It&apos;s about taking repetitive office work off your shoulders so your
              business runs smoothly in a digital age — and you keep your evenings back.
            </p>
          </EditorialReveal>
        </div>

        {/* 3 Quiet Frosted Reassurance Tiles */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {WHY_NOW_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: KCG_EASE }}
                className="flex"
              >
                <GlassCard
                  as="article"
                  variant="panel"
                  tilt
                  className="w-full p-6 sm:p-7 hover:border-[var(--stone-line)]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--accent-mocha-deep)]">
                    <Icon className="h-4.5 w-4.5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[25px] font-semibold leading-tight text-[var(--ink-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--ink-secondary)]">
                    {pillar.detail}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Subtle Southern Oregon Contour Divider */}
        <MountainRidgeContours variant="divider" className="my-12 sm:my-16" />

        {/* Two Simple Paths — Leading with Path 1 */}
        <div className="mx-auto max-w-2xl text-center mb-10">
          <p className="font-mono-num text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--accent-mocha-deep)]">
            Two Clear Ways We Help
          </p>
          <h3 className="mt-2 font-display text-3xl sm:text-[42px] font-semibold leading-[1.08] tracking-[-0.02em] text-[var(--ink-primary)]">
            Start with training, a new site, or both.
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 items-stretch">
          {/* Path 1 — LEAD OFFER */}
          <GlassCard
            as="article"
            variant="panel"
            corners
            tilt
            className="p-7 sm:p-9 border-[var(--accent-mocha)]/60 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-num text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--accent-mocha-deep)]">
                  Path 1 · Lead Focus
                </span>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-0.5 text-[11.5px] font-medium text-[var(--ink-secondary)]">
                  Works with any existing site
                </span>
              </div>

              <h3 className="mt-3 font-display text-3xl sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--ink-primary)]">
                Practical AI Team Training &amp; Workflows
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                Hands-on, plain-English training that fits how your business already works. We set
                up a private workspace, build custom prompt playbooks, and guide your team month by
                month — without confusing jargon.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-6 text-[14px] text-[var(--ink-primary)]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                  <span>1-Week AI Launch Sprint: 3 live sessions + your Company Prompt Playbook</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                  <span>Paid business AI plan billed directly to you for full data privacy</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                  <span>Monthly advisory check-ins as tools evolve — honest guidance before you buy</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
              <a
                href="#pricing-path-1"
                className="glass-sheen inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-5 text-[13.5px] font-semibold text-[#F5F0EB] hover:bg-[#342F2A] t-surface"
              >
                <span>See Path 1 Pricing</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.aiFieldGuideUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-glass-pill inline-flex h-11 items-center justify-center gap-1.5 rounded-full px-5 text-[13.5px] font-semibold text-[var(--ink-primary)]"
              >
                <span>Explore AI Field Guide</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
              </a>
            </div>
          </GlassCard>

          {/* Path 2 — COMPANION OFFER */}
          <GlassCard
            as="article"
            variant="panel"
            corners
            tilt
            className="p-7 sm:p-9 hover:border-[var(--stone-line)] flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-num text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ink-secondary)]">
                  Path 2 · Companion Service
                </span>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-0.5 text-[11.5px] font-medium text-[var(--ink-secondary)]">
                  5 to 7 day launch
                </span>
              </div>

              <h3 className="mt-3 font-display text-3xl sm:text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-[var(--ink-primary)]">
                Done-For-You Websites &amp; Lead Follow-Up
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                A calm, fast website designed around your trade or office — paired with automatic
                text-back so missed calls and quote forms get answered before callers dial the next
                listing.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-6 text-[14px] text-[var(--ink-primary)]">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                  <span>
                    Instant Lead Reply for missed calls &amp; forms — respects{' '}
                    <span className="font-semibold">Oregon HB 3865 quiet hours (8:30 AM–7:30 PM PT)</span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                  <span>Google Business Profile care &amp; automated 1-tap Google review requests</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                  <span>No autonomous daytime voice bots by default — you keep 100% ownership</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-3">
              <a
                href="#demos"
                className="apple-glass-pill inline-flex h-11 items-center justify-center gap-2 rounded-full border-[#A89880] px-5 text-[13.5px] font-semibold text-[var(--ink-primary)]"
              >
                <span>Explore 12 Live Demos</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#pricing-path-2"
                className="text-[13.5px] font-semibold text-[var(--accent-mocha-deep)] hover:underline px-2"
              >
                See Path 2 Pricing
              </a>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
