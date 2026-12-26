import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  AtSign,
  Check,
  Clock,
  Copy,
  Mail,
  MessageSquare,
  Phone,
  X,
} from 'lucide-react';
import {
  SITE_CONFIG,
  type AgentPrefill,
  type LeadRecord,
  type LegalTab,
  type PlanSelection,
} from '../data/kcgSiteData';
import { formatPhoneInput } from '../utils/siteLogic';
import { GlassCard } from './GlassCard';
import {
  AmbientGlassBubbles,
  BUBBLE_SPRING,
  EditorialReveal,
  LIFT_SPRING,
  SectionIndexHeader,
} from './MotionPrimitives';

interface ContactSectionProps {
  attachedSelection: PlanSelection | null;
  agentPrefill: AgentPrefill | null;
  focusNonce: number;
  onDismissSelection: () => void;
  onNewLeadRecorded: (lead: LeadRecord) => void;
  onOpenLegal: (tab: LegalTab) => void;
}

interface SubmittedLeadSummary {
  businessName: string;
  ownerName: string;
  phone: string;
  email: string;
  inquiry: 'demo' | 'audit';
  planLabel: string;
  notes: string;
  deliveredViaWeb3Forms: boolean;
}

export function ContactSection({
  attachedSelection,
  agentPrefill,
  focusNonce,
  onDismissSelection,
  onNewLeadRecorded,
  onOpenLegal,
}: ContactSectionProps) {
  const [inquiry, setInquiry] = useState<'demo' | 'audit'>('audit');
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedLeadSummary | null>(null);
  const [copied, setCopied] = useState(false);
  const prefersReduced = useReducedMotion();

  const businessInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (attachedSelection?.mode === 'overhaul' || attachedSelection?.mode === 'ai-training') {
      setInquiry('audit');
    } else if (attachedSelection?.mode === 'core') {
      setInquiry('demo');
    }
  }, [attachedSelection]);

  useEffect(() => {
    if (!agentPrefill) return;
    if (agentPrefill.name) setOwnerName(agentPrefill.name);
    if (agentPrefill.phone) setPhone(formatPhoneInput(agentPrefill.phone));
    if (agentPrefill.email) setEmail(agentPrefill.email);
    if (agentPrefill.serviceType && !businessName.trim()) {
      setBusinessName(agentPrefill.serviceType);
    }
    if (agentPrefill.notes) {
      setNotes(agentPrefill.notes);
    }
  }, [agentPrefill, businessName]);

  useEffect(() => {
    if (focusNonce > 0) {
      const timer = window.setTimeout(() => {
        businessInputRef.current?.focus({ preventScroll: true });
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [focusNonce]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const cleanBiz = businessName.trim();
    const cleanOwner = ownerName.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanNotes = notes.trim();

    if (!cleanBiz) {
      setFormError('Please enter your business name.');
      return;
    }
    if (!cleanOwner) {
      setFormError('Please enter your name.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a 10-digit mobile or office phone number.');
      return;
    }

    setSubmitting(true);

    const planLabel = attachedSelection
      ? attachedSelection.label
      : inquiry === 'audit'
        ? 'Book a Quick Chat'
        : 'Request Free Demo';

    const summaryText = [
      `Inquiry: ${inquiry === 'audit' ? 'Quick Chat' : 'Request Free Demo'}`,
      `Business: ${cleanBiz}`,
      `Owner: ${cleanOwner}`,
      `Mobile Phone: ${cleanPhone}`,
      cleanEmail ? `Email: ${cleanEmail}` : null,
      attachedSelection ? `Selected Plan: ${attachedSelection.summaryLine}` : `Plan: ${planLabel}`,
      `SMS Consent: ${smsConsent ? 'Yes' : 'No'}`,
      cleanNotes ? `Notes: ${cleanNotes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    let deliveredViaWeb3Forms = false;
    try {
      const response = await fetch(SITE_CONFIG.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: SITE_CONFIG.web3formsAccessKey,
          subject: `[KCG Website] ${inquiry === 'audit' ? 'Quick Chat Request' : 'Live Demo Request'} — ${cleanBiz}`,
          from_name: `${cleanOwner} (${cleanBiz})`,
          replyto: cleanEmail || undefined,
          business_name: cleanBiz,
          owner_name: cleanOwner,
          phone: cleanPhone,
          email: cleanEmail || 'Not provided',
          inquiry_type: inquiry,
          selected_plan: attachedSelection ? attachedSelection.summaryLine : planLabel,
          sms_consent: smsConsent ? 'Opted in' : 'Not opted in',
          message: summaryText,
        }),
      });
      if (response.ok) {
        const result = (await response.json()) as { success?: boolean };
        deliveredViaWeb3Forms = Boolean(result.success);
      }
    } catch {
      deliveredViaWeb3Forms = false;
    }

    const record: LeadRecord = {
      id: `lead_${Date.now()}`,
      businessName: cleanBiz,
      ownerName: cleanOwner,
      phone: cleanPhone,
      email: cleanEmail || undefined,
      planLabel,
      inquiry,
      notes: cleanNotes || undefined,
      stage: 'New Lead',
      contractValue6Mo: attachedSelection?.contract6MoValue ?? 3089,
      submittedAt: new Date().toISOString(),
    };

    onNewLeadRecorded(record);
    setSubmitted({
      businessName: cleanBiz,
      ownerName: cleanOwner,
      phone: cleanPhone,
      email: cleanEmail,
      inquiry,
      planLabel,
      notes: cleanNotes,
      deliveredViaWeb3Forms,
    });
    setSubmitting(false);
  };

  const buildSummaryText = (item: SubmittedLeadSummary) =>
    [
      `Hi Kris, I submitted a ${item.inquiry === 'audit' ? 'Quick Chat' : 'Live Demo'} request on kcgconsultingor.com.`,
      `Business: ${item.businessName}`,
      `Name: ${item.ownerName}`,
      `Mobile Phone: ${item.phone}`,
      item.email ? `Email: ${item.email}` : null,
      `Interest: ${item.planLabel}`,
      item.notes ? `Notes: ${item.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submitted));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setNotes('');
    setFormError(null);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--bg-surface)] py-20 sm:py-28 scroll-mt-20 border-b border-[var(--border-hairline)]"
    >
      <AmbientGlassBubbles variant="contact" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Direct Local Human Contact Column */}
          <div className="lg:col-span-5">
            <SectionIndexHeader
              index="06"
              label="Book a Quick Chat"
              className="mb-4"
            />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                Let&apos;s have a quick, plain-English chat.
              </h2>
            </EditorialReveal>
            <p className="mt-4 text-[16px] leading-[1.68] text-[var(--ink-secondary)]">
              Tell us a little about your business and what takes up too much of your week. No
              pressure, no corporate scripts — just an honest conversation with Kris.
            </p>

            {/* Real Human Credibility Card */}
            <GlassCard variant="panel" corners className="mt-7 p-4 sm:p-5">
              <div className="flex items-start gap-4">
                <img
                  src={SITE_CONFIG.founderPhotoSrc}
                  alt={`${SITE_CONFIG.founder}, Founder of ${SITE_CONFIG.name}`}
                  referrerPolicy="no-referrer"
                  className="h-20 w-20 rounded-2xl object-cover object-[50%_14%] shrink-0 border border-[var(--border-hairline)]"
                />
                <div className="min-w-0">
                  <p className="text-[14.5px] font-semibold text-[var(--ink-primary)] leading-snug">
                    {SITE_CONFIG.founder} · Founder
                  </p>
                  <p className="mt-0.5 text-[12px] text-[var(--ink-muted)]">
                    Central Point, OR · Serving Southern Oregon &amp; Statewide
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold font-mono-num text-[var(--accent-mocha-deep)] hover:underline whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </GlassCard>

            <div className="mt-6 space-y-3.5 border-t border-[var(--border-hairline)] pt-6 text-[14.5px]">
              <a href={SITE_CONFIG.emailHref} className="flex items-center gap-3 group">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white/80 text-[var(--ink-primary)] group-hover:border-[var(--accent-mocha)] t-surface">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-medium text-[var(--ink-primary)] group-hover:text-[var(--accent-mocha-deep)] t-surface break-all">
                  {SITE_CONFIG.email}
                </span>
              </a>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white/80 text-[var(--ink-primary)]">
                  <AtSign className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-medium text-[var(--ink-secondary)]">
                  @kcgconsultingor
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-white/80 text-[var(--ink-primary)]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[14px] text-[var(--ink-secondary)]">
                  {SITE_CONFIG.hours}
                </span>
              </div>
            </div>
          </div>

          {/* Frosted-Glass Intake Card */}
          <div className="lg:col-span-7">
            <div className="glass-drawer rounded-[28px] p-6 sm:p-8">
              {submitted ? (
                <div className="py-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--accent-mocha-deep)]">
                    Request received
                  </p>
                  <h3 className="mt-2 font-display font-semibold text-3xl leading-tight text-[var(--ink-primary)]">
                    Thanks, {submitted.ownerName}. Kris has your details.
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    Expect a plain-English reply within one business day regarding{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {submitted.businessName}
                    </span>{' '}
                    ({submitted.planLabel}).
                  </p>

                  <div className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-[13.5px] text-[var(--ink-secondary)] space-y-1.5">
                    <p>
                      <span className="font-semibold text-[var(--ink-primary)]">Business:</span>{' '}
                      {submitted.businessName}
                    </p>
                    <p>
                      <span className="font-semibold text-[var(--ink-primary)]">Phone:</span>{' '}
                      <span className="font-mono-num">{submitted.phone}</span>
                    </p>
                    <p>
                      <span className="font-semibold text-[var(--ink-primary)]">Interest:</span>{' '}
                      {submitted.planLabel}
                    </p>
                    {submitted.notes && (
                      <p>
                        <span className="font-semibold text-[var(--ink-primary)]">Notes:</span>{' '}
                        {submitted.notes}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={`sms:+15414145546?&body=${encodeURIComponent(buildSummaryText(submitted))}`}
                      className="glass-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-5 py-3 text-[13.5px] font-semibold text-[#F5F0EB] hover:bg-[#342F2A] t-surface"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Text Kris now
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`KCG Inquiry — ${submitted.businessName}`)}&body=${encodeURIComponent(buildSummaryText(submitted))}`}
                      className="apple-glass-pill inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold text-[var(--ink-primary)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email summary
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="apple-glass-pill inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[13.5px] font-semibold text-[var(--ink-primary)] cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[var(--accent-mocha-deep)]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-4 w-4" aria-hidden="true" />
                      )}
                      {copied ? 'Copied' : 'Copy details'}
                    </button>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-[13.5px] font-semibold text-[var(--accent-mocha-deep)] underline underline-offset-4 cursor-pointer"
                    >
                      Send another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Pill Switcher */}
                  <div
                    role="tablist"
                    aria-label="Inquiry type"
                    className="apple-glass-track grid grid-cols-2 rounded-full p-1"
                  >
                    {(
                      [
                        { id: 'audit' as const, label: 'Book a Quick Chat' },
                        { id: 'demo' as const, label: 'Request Free Demo' },
                      ] as const
                    ).map((tab) => {
                      const isSelected = inquiry === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setInquiry(tab.id)}
                          className={`relative rounded-full py-2.5 px-3 text-[13.5px] font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)] ${
                            isSelected
                              ? 'text-[#F5F0EB]'
                              : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="contact-tab-bubble"
                              transition={BUBBLE_SPRING}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-full bg-[#1E1B18] shadow-[0_8px_18px_-10px_rgba(30,27,24,0.4)]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dismissible Attached Plan Summary */}
                  {attachedSelection && (
                    <div className="mt-5 flex items-start justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3">
                      <div className="text-[13px] leading-snug">
                        <span className="font-semibold text-[var(--accent-mocha-deep)] block text-xs">
                          Selected Plan
                        </span>
                        <span className="font-medium text-[var(--ink-primary)]">
                          {attachedSelection.summaryLine}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={onDismissSelection}
                        aria-label="Remove selected plan"
                        className="p-1 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] t-surface cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="kcg-business"
                        className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5"
                      >
                        Business name <span className="text-[var(--accent-mocha-deep)]">*</span>
                      </label>
                      <input
                        ref={businessInputRef}
                        id="kcg-business"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Rogue Valley Plumbing"
                        className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14.5px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="kcg-owner"
                        className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5"
                      >
                        Your name <span className="text-[var(--accent-mocha-deep)]">*</span>
                      </label>
                      <input
                        id="kcg-owner"
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="First & last name"
                        className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14.5px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="kcg-phone"
                        className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5"
                      >
                        Mobile phone <span className="text-[var(--accent-mocha-deep)]">*</span>
                      </label>
                      <input
                        id="kcg-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                        placeholder="(541) 555-0199"
                        className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14.5px] font-mono-num"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="kcg-email"
                        className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5"
                      >
                        Email <span className="text-[var(--ink-muted)] font-normal">(optional)</span>
                      </label>
                      <input
                        id="kcg-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@yourbusiness.com"
                        className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14.5px]"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="kcg-notes"
                      className="block text-[13px] font-medium text-[var(--ink-primary)] mb-1.5"
                    >
                      What would help your business most?{' '}
                      <span className="text-[var(--ink-muted)] font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="kcg-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="AI team training, a new website, missed-call follow-up, or just a quick question..."
                      className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14.5px] resize-y"
                    />
                  </div>

                  <label className="mt-4 flex items-start gap-2.5 text-[12px] leading-relaxed text-[var(--ink-secondary)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smsConsent}
                      onChange={(e) => setSmsConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[var(--border-strong)] accent-[#8C7260]"
                    />
                    <span>
                      I agree to receive text messages from KCG Consulting regarding my inquiry
                      (optional, sent within Oregon HB 3865 quiet hours: 8:30 AM–7:30 PM PT). Msg
                      &amp; data rates may apply. Reply STOP to opt out. View{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="underline underline-offset-2 text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] cursor-pointer"
                      >
                        Privacy Policy
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('terms')}
                        className="underline underline-offset-2 text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] cursor-pointer"
                      >
                        Terms
                      </button>
                      .
                    </span>
                  </label>

                  {formError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-[var(--accent-mocha)]/60 bg-[var(--accent-mocha-tint)] px-3.5 py-2.5 text-[13.5px] font-medium text-[var(--ink-primary)]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={prefersReduced ? undefined : { y: -1, scale: 1.02 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                      transition={LIFT_SPRING}
                      className="glass-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-7 py-3.5 text-[14.5px] font-semibold text-[#F5F0EB] hover:bg-[#342F2A] disabled:opacity-60 whitespace-nowrap t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-mocha)]"
                    >
                      <span>
                        {submitting
                          ? 'Sending...'
                          : inquiry === 'audit'
                            ? 'Book a Quick Chat'
                            : 'Request Free Demo'}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </motion.button>
                    <p className="text-[12.5px] text-[var(--ink-muted)]">
                      No pitch · Replies within 1 business day
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
