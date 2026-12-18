import { ArrowRight, Check } from 'lucide-react';
import {
  CUSTOMER_LOSS_STATS,
  RESPONSE_AGENT_BENEFITS,
  RESPONSE_AGENT_STEPS,
  WEB_DESIGN_PROFIT_STATS,
} from '../data/kcgSiteData';

export function LeadLossAndAgentSection() {
  return (
    <section
      id="why-it-works"
      className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28 t-surface"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3">
            <span
              aria-hidden="true"
              className="h-[2px] w-6 bg-[#C25E2C] shrink-0"
            />
            <p className="type-sm font-medium text-[var(--ink-secondary)]">
              Why It Matters
            </p>
          </div>
          <h2 className="type-heading text-[var(--ink-primary)]">
            What an outdated site and missed calls really cost.
          </h2>
          <p className="mt-3 type-body text-[var(--ink-secondary)]">
            Local customers decide fast. Here is what published research shows about why ready-to-buy
            prospects leave—and how updated design plus automated text-back turns them into profit.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-12 items-stretch">
          {/* Card 1: Real Published Data on Outdated Sites & Missed Calls */}
          <article className="lg:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 sm:p-8 flex flex-col justify-between shadow-[var(--card-shadow-sm)] t-surface">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                Published Research
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                Customers lost before you ever speak
              </h3>
              <p className="mt-2 type-sm text-[var(--ink-secondary)]">
                An aging site or an unanswered phone quietly sends high-intent local buyers to the
                next listing on Google.
              </p>

              <div className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {CUSTOMER_LOSS_STATS.map((stat) => (
                  <div
                    key={stat.metric}
                    className="py-5 grid grid-cols-[88px_1fr] gap-4 items-start"
                  >
                    <span className="font-display text-3xl sm:text-4xl font-bold leading-none tracking-[-0.02em] text-[var(--ink-primary)] tabular">
                      {stat.metric}
                    </span>
                    <div>
                      <p className="type-sm font-medium text-[var(--ink-primary)] leading-snug">
                        {stat.finding}
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        Source: {stat.source}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-ink)]">
                The Bottom Line
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Upgrading your site fixes the first impression and mobile speed; pairing it with
                automatic response protects every inquiry that arrives when you are busy or closed.
              </p>
            </div>
          </article>

          {/* Card 2: How Auto Text-Back Works + How Updated Web Design Boosts Profits */}
          <article className="lg:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-7 sm:p-8 flex flex-col justify-between shadow-[var(--card-shadow-sm)] t-surface">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                Automated Lead Capture &amp; Design ROI
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                How auto text-back works &amp; why updated design lifts profit
              </h3>
              <p className="mt-2 type-sm text-[var(--ink-secondary)]">
                Built for trades, clinics, and local teams who cannot sit by the phone all day—or
                answer quote requests at 9:00 PM.
              </p>

              <ol className="mt-5 space-y-3">
                {RESPONSE_AGENT_STEPS.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:p-4 flex items-start gap-3.5"
                  >
                    <span className="font-mono-num text-xs font-semibold text-[var(--accent-ink)] pt-0.5 shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="type-subhead text-[var(--ink-primary)]">
                        {item.title}
                      </h4>
                      <p className="mt-1 type-sm text-[var(--ink-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-5 pt-5 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                  Key Benefits For Your Business
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {RESPONSE_AGENT_BENEFITS.map((benefit) => (
                    <div key={benefit.title} className="flex items-start gap-2">
                      <Check
                        className="h-4 w-4 shrink-0 text-[var(--accent-ink)] mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13.5px] font-semibold text-[var(--ink-primary)] leading-snug">
                          {benefit.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[var(--ink-secondary)] leading-relaxed">
                          {benefit.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3.5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
                    How Updated Web Design Boosts Profits
                  </p>
                  <p className="text-[11px] font-medium text-[var(--ink-muted)]">
                    Published Industry Data
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {WEB_DESIGN_PROFIT_STATS.map((stat) => (
                    <div
                      key={stat.source}
                      className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between"
                    >
                      <div>
                        <p className="font-display text-2xl sm:text-[26px] font-bold leading-none tracking-[-0.02em] text-[var(--ink-primary)] tabular">
                          {stat.prefix ? (
                            <span className="font-sans text-xs font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)] mr-1 align-middle">
                              {stat.prefix}
                            </span>
                          ) : null}
                          {stat.metric}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                          {stat.finding}
                        </p>
                      </div>
                      <p className="mt-2.5 pt-2 border-t border-[var(--border-hairline)] text-[11px] font-medium text-[var(--ink-muted)]">
                        Source: {stat.source}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-xs text-[var(--ink-muted)]">
                Included in Tier 2 (Growth &amp; Lead-Capture) and the optional 24/7 AI Receptionist add-on.
              </p>
              <a
                href="#pricing"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-ink)] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Compare plans</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

