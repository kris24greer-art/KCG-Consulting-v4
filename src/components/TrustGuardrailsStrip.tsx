import { KeyRound, ShieldCheck, UserCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/kcgSiteData';
import { GlassCard } from './GlassCard';

export interface TrustGuardrailsStripProps {
  compact?: boolean;
  className?: string;
  heading?: string;
}

const GUARDRAILS = [
  {
    id: 'privacy',
    icon: ShieldCheck,
    title: 'Your company data stays private',
    detail:
      'Paid business AI plans (Google, OpenAI, Anthropic, Microsoft) with public training turned off — never free consumer tools.',
  },
  {
    id: 'control',
    icon: UserCheck,
    title: 'Humans stay in control',
    detail:
      'Zero daytime voice robots. You review and approve every message template, quote nudge, and outgoing workflow.',
  },
  {
    id: 'ownership',
    icon: KeyRound,
    title: 'You own your domain & brand',
    detail: `Registered in your name Day 1 with plain-English terms and direct support from ${SITE_CONFIG.city} (${SITE_CONFIG.phoneDisplay}).`,
  },
] as const;

export function TrustGuardrailsStrip({
  compact = false,
  className = '',
  heading = 'Built-in guardrails · Privacy & control upfront',
}: TrustGuardrailsStripProps) {
  return (
    <GlassCard
      as="aside"
      variant={compact ? 'subtle' : 'panel'}
      className={`${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'} ${className}`}
      aria-label="Privacy, control, and ownership guardrails"
    >
      {heading && (
        <p className="font-mono-num text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--slate-accent)] mb-4">
          {heading}
        </p>
      )}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6 md:divide-x md:divide-[var(--border-hairline)]">
        {GUARDRAILS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={`flex items-start gap-3 ${idx > 0 ? 'md:pl-6' : ''}`}
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--accent-ink)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-semibold leading-snug text-[var(--ink-primary)]">
                  {item.title}
                </p>
                <p
                  className={`mt-1 leading-relaxed text-[var(--ink-secondary)] ${
                    compact ? 'text-[12px]' : 'text-[12.5px]'
                  }`}
                >
                  {item.detail}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}

export default TrustGuardrailsStrip;
