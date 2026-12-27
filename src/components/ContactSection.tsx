import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  AtSign,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import {
  INTAKE_OPTIONS,
  SITE_CONFIG,
  type AgentPrefill,
  type IntakeOptionId,
  type LeadRecord,
  type LegalTab,
  type PlanSelection,
} from '../data/kcgSiteData';
import { formatPhoneInput } from '../utils/siteLogic';
import { GlassCard } from './GlassCard';
import { EditorialReveal, LIFT_SPRING, SectionIndexHeader } from './MotionPrimitives';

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
  inquiry: IntakeOptionId;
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
  const [inquiry, setInquiry] = useState<IntakeOptionId>('Core-Team Pilot ($295)');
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
    if (attachedSelection?.intakeOption) {
      setInquiry(attachedSelection.intakeOption);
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
      setFormError('Please enter a 10-digit phone number.');
      return;
    }

    setSubmitting(true);
    const planLabel = attachedSelection ? attachedSelection.summaryLine : inquiry;
    const estimatedValue = attachedSelection
      ? attachedSelection.estimatedUpfront + attachedSelection.estimatedMonthly
      : inquiry === 'Core-Team Pilot ($295)'
        ? 295
        : 0;

    let deliveredViaWeb3Forms = false;
    try {
      const response = await fetch(SITE_CONFIG.web3formsEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: SITE_CONFIG.web3formsAccessKey,
          subject: `KCG Discovery Coffee Request: ${cleanBiz} (${inquiry})`,
          from_name: cleanOwner,
          business_name: cleanBiz,
          phone: cleanPhone,
          email: cleanEmail || 'Not provided',
          inquiry_topic: inquiry,
          selected_plan: planLabel,
          sms_consent: smsConsent ? 'Yes (Oregon HB 3865 quiet hours)' : 'No',
          message: cleanNotes || 'Requested a Free 30-Min Discovery Coffee.',
        }),
      });
      if (response.ok) {
        deliveredViaWeb3Forms = true;
      }
    } catch {
      deliveredViaWeb3Forms = false;
    }

    const record: LeadRecord = {
      id: `lead-${Date.now()}`,
      businessName: cleanBiz,
      ownerName: cleanOwner,
      phone: cleanPhone,
      email: cleanEmail || undefined,
      planLabel,
      inquiry,
      notes: cleanNotes || undefined,
      stage: 'New Lead',
      estimatedValue,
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

  const handleCopySummary = async () => {
    if (!submitted) return;
    const text = `KCG Consulting Inquiry\nBusiness: ${submitted.businessName}\nName: ${submitted.ownerName}\nPhone: ${submitted.phone}\nTopic: ${submitted.inquiry}\nPlan: ${submitted.planLabel}\nNotes: ${submitted.notes || 'None'}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[var(--bg-canvas)] topo-surface text-[var(--ink-primary)] border-b border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Local Contact */}
          <div className="lg:col-span-5">
            <SectionIndexHeader label="Start Here" className="mb-4" />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                {SITE_CONFIG.primaryCta}.
              </h2>
            </EditorialReveal>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--ink-secondary)]">
              Tell us your #1 daily workflow headache and what tools you already pay for. Zero
              pressure, plain English, and you talk directly with Kris in Central Point.
            </p>

            <div className="mt-7 space-y-3">
              <GlassCard variant="panel" className="p-4 flex items-center gap-3.5">
                <img
                  src={SITE_CONFIG.founderPhotoSrc}
                  alt="Kris Greer"
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 rounded-full object-cover border border-white/80 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[var(--ink-primary)]">
                    {SITE_CONFIG.founder} · {SITE_CONFIG.name}
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-1.5 font-mono-num text-[14px] font-medium text-[var(--accent-mocha-deep)] hover:text-[var(--ink-primary)] t-surface"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                </div>
              </GlassCard>

              <GlassCard variant="subtle" className="px-4 py-3 flex items-center gap-3 text-[13.5px]">
                <Mail className="h-4 w-4 text-[var(--accent-mocha)] shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.emailHref}
                  className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] break-all t-surface"
                >
                  {SITE_CONFIG.email}
                </a>
              </GlassCard>

              <GlassCard variant="subtle" className="px-4 py-3 flex items-center gap-3 text-[13.5px]">
                <AtSign className="h-4 w-4 text-[var(--accent-mocha)] shrink-0" aria-hidden="true" />
                <span className="text-[var(--ink-secondary)]">{SITE_CONFIG.handle}</span>
              </GlassCard>

              <GlassCard variant="subtle" className="px-4 py-3 flex items-center gap-3 text-[13.5px]">
                <MapPin className="h-4 w-4 text-[var(--accent-mocha)] shrink-0" aria-hidden="true" />
                <span className="text-[var(--ink-secondary)]">
                  Central Point, Oregon · Southern Oregon &amp; Statewide
                </span>
              </GlassCard>

              <GlassCard variant="subtle" className="px-4 py-3 flex items-center gap-3 text-[13.5px]">
                <Clock className="h-4 w-4 text-[var(--accent-mocha)] shrink-0" aria-hidden="true" />
                <span className="text-[var(--ink-secondary)]">{SITE_CONFIG.hours}</span>
              </GlassCard>
            </div>
          </div>

          {/* Right Column: Frosted Intake Form */}
          <div className="lg:col-span-7">
            <GlassCard variant="bordered" className="p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-5">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#1E1B18] text-[#F5F0EB]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[2rem] font-medium leading-tight text-[var(--ink-primary)]">
                      Request received, {submitted.ownerName}.
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
                      {submitted.deliveredViaWeb3Forms
                        ? 'Your note is on its way to Kris. Expect a plain-English reply within one business day.'
                        : 'Saved locally — you can also text or call Kris directly at (541) 414-5546.'}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[var(--border-hairline)] bg-[rgba(252,249,245,0.7)] p-4 text-[13.5px] space-y-1.5 text-[var(--ink-secondary)]">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Business:</strong>{' '}
                      {submitted.businessName}
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Topic:</strong>{' '}
                      {submitted.inquiry}
                    </p>
                    <p>
                      <strong className="text-[var(--ink-primary)]">Estimate:</strong>{' '}
                      {submitted.planLabel}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="apple-glass-pill inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-semibold text-[var(--ink-primary)] cursor-pointer"
                    >
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copied ? 'Copied Summary' : 'Copy Summary'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="text-[13px] font-medium text-[var(--accent-mocha)] hover:text-[var(--ink-primary)] px-2 cursor-pointer"
                    >
                      Send another note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {attachedSelection && (
                    <div className="flex items-start justify-between gap-3 rounded-2xl border border-[rgba(140,114,96,0.38)] bg-[rgba(140,114,96,0.08)] px-4 py-3 text-[13px]">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--accent-mocha-deep)]">
                          Attached Estimate
                        </p>
                        <p className="mt-0.5 font-medium text-[var(--ink-primary)]">
                          {attachedSelection.summaryLine}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onDismissSelection}
                        aria-label="Remove attached estimate"
                        className="rounded-full p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Topic Selector — Exact 5 Locked Options */}
                  <div>
                    <label className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--ink-muted)] mb-2.5">
                      What would you like to explore?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {INTAKE_OPTIONS.map((option) => {
                        const active = inquiry === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setInquiry(option)}
                            className={`rounded-full px-3.5 py-2 text-[12.5px] font-semibold cursor-pointer t-surface ${
                              active
                                ? 'bg-[#1E1B18] text-[#F5F0EB] shadow-sm'
                                : 'apple-glass-pill text-[var(--ink-primary)]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="kcg-business"
                        className="block text-[12.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                      >
                        Business Name *
                      </label>
                      <input
                        ref={businessInputRef}
                        id="kcg-business"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Rogue Valley Plumbing"
                        className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14px]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="kcg-owner"
                        className="block text-[12.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="kcg-owner"
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="Jordan Miller"
                        className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14px]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="kcg-phone"
                        className="block text-[12.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                      >
                        Phone / Cell *
                      </label>
                      <input
                        id="kcg-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                        placeholder="(541) 555-0192"
                        className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14px] font-mono-num"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="kcg-email"
                        className="block text-[12.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="kcg-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@yourbusiness.com"
                        className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="kcg-notes"
                      className="block text-[12.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                    >
                      #1 daily headache or active team size (Optional)
                    </label>
                    <textarea
                      id="kcg-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g., 5 office/sales seats — we want faster quote follow-ups and cleaner client folders."
                      className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[14px] resize-y"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[12px] leading-relaxed text-[var(--ink-secondary)] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smsConsent}
                      onChange={(e) => setSmsConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 accent-[#1E1B18]"
                    />
                    <span>
                      Okay to text me about my Discovery Coffee or inquiry (respects Oregon HB 3865
                      quiet hours: 8:30 AM–7:30 PM PT). Msg &amp; data rates may apply. Reply STOP to
                      opt out. View{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="underline hover:text-[var(--ink-primary)] cursor-pointer"
                      >
                        Privacy Policy
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('terms')}
                        className="underline hover:text-[var(--ink-primary)] cursor-pointer"
                      >
                        Terms
                      </button>
                      .
                    </span>
                  </label>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[rgba(140,114,96,0.45)] bg-[rgba(140,114,96,0.12)] px-4 py-2.5 text-[13px] font-medium text-[var(--ink-primary)]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={prefersReduced ? undefined : { y: -2 }}
                      whileTap={prefersReduced ? undefined : { y: 0 }}
                      transition={LIFT_SPRING}
                      className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1E1B18] px-7 text-[14px] font-semibold text-[#F5F0EB] hover:bg-[#312C27] disabled:opacity-60 cursor-pointer t-surface"
                    >
                      <span>{submitting ? 'Sending...' : SITE_CONFIG.primaryCta}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                    <span className="text-[12px] text-[var(--ink-muted)]">
                      No pitch · Replies within 1 business day
                    </span>
                  </div>
                </form>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
}
