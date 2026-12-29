import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Copy, X } from 'lucide-react';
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
import { SocialLinks } from './SocialLinks';
import { EditorialReveal, LIFT_SPRING } from './MotionPrimitives';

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
          sms_consent: smsConsent ? 'Yes (texts 8:30 AM–7:30 PM PT only, Oregon HB 3865)' : 'No',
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
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Clean Editorial Contact Details (Zero Stacked Mini-Card Cages) */}
          <div className="lg:col-span-5">
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                {SITE_CONFIG.primaryCta}.
              </h2>
            </EditorialReveal>
            <p className="mt-4 max-w-[42ch] text-[15.5px] leading-[1.68] text-[var(--ink-secondary)]">
              Tell us your biggest daily bottleneck and the tools you already pay for. Zero
              pressure, clear answers, and a direct conversation with Kris.
            </p>

            <dl className="mt-8 divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] text-[15px]">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[13.5px] text-[var(--ink-muted)]">Phone / Text</dt>
                <dd>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="tabular font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] t-surface"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[13.5px] text-[var(--ink-muted)]">Email</dt>
                <dd>
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="font-medium text-[var(--ink-primary)] hover:text-[var(--accent-mocha-deep)] break-all t-surface"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[13.5px] text-[var(--ink-muted)]">Social</dt>
                <dd>
                  <SocialLinks className="justify-end font-medium text-[var(--ink-primary)]" />
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[13.5px] text-[var(--ink-muted)]">Office</dt>
                <dd className="text-[var(--ink-secondary)]">Central Point, OR</dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[13.5px] text-[var(--ink-muted)]">Hours</dt>
                <dd className="text-[var(--ink-secondary)]">{SITE_CONFIG.hours}</dd>
              </div>
            </dl>
          </div>

          {/* Right: Single Frosted Glass Intake Form */}
          <div className="lg:col-span-7 glass-panel rounded-[28px] p-6 sm:p-9">
            {submitted ? (
              <div className="space-y-5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D4B483] text-[#0F0E0D]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-[2rem] font-medium leading-tight text-[var(--ink-primary)]">
                    Request received, {submitted.ownerName}.
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    {submitted.deliveredViaWeb3Forms
                      ? 'Your note is on its way to Kris. Expect a direct reply within one business day.'
                      : 'Saved locally — you can also text or call Kris directly at (541) 414-5546.'}
                  </p>
                </div>

                <div className="border-t border-b border-[var(--border-hairline)] py-4 text-[14.5px] space-y-1.5 text-[var(--ink-secondary)]">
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

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="apple-glass-pill inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13.5px] font-semibold text-[var(--ink-primary)] cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copied ? 'Copied summary' : 'Copy summary'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="text-[13.5px] font-medium text-[var(--accent-mocha)] hover:text-[var(--ink-primary)] cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {attachedSelection && (
                  <div className="flex items-start justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 text-[14px]">
                    <div>
                      <p className="font-semibold text-[var(--accent-mocha-deep)]">
                        Attached estimate
                      </p>
                      <p className="mt-0.5 text-[var(--ink-primary)]">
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

                {/* Clean Native Select for the 5 Exact Intake Options (Zero Button-Wall Clutter) */}
                <div>
                  <label
                    htmlFor="kcg-topic"
                    className="block text-[13.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    What would you like to explore?
                  </label>
                  <select
                    id="kcg-topic"
                    value={inquiry}
                    onChange={(e) => setInquiry(e.target.value as IntakeOptionId)}
                    className="apple-glass-input w-full rounded-xl px-3.5 py-3 text-[15px] cursor-pointer"
                  >
                    {INTAKE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="kcg-business"
                      className="block text-[13.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                    >
                      Business name *
                    </label>
                    <input
                      ref={businessInputRef}
                      id="kcg-business"
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Cascade Valley Builders"
                      className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[15px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="kcg-owner"
                      className="block text-[13.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                    >
                      Your name *
                    </label>
                    <input
                      id="kcg-owner"
                      type="text"
                      required
                      value={ownerName}
                      onChange={(e) => setOwnerName(e.target.value)}
                      placeholder="Jordan Miller"
                      className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="kcg-phone"
                      className="block text-[13.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                    >
                      Phone / cell *
                    </label>
                    <input
                      id="kcg-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                      placeholder="(541) 555-0192"
                      className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[15px] tabular"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="kcg-email"
                      className="block text-[13.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                    >
                      Email (optional)
                    </label>
                    <input
                      id="kcg-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@yourbusiness.com"
                      className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[15px]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="kcg-notes"
                    className="block text-[13.5px] font-medium text-[var(--ink-secondary)] mb-1.5"
                  >
                    Biggest daily bottleneck or active team size (optional)
                  </label>
                  <textarea
                    id="kcg-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., 5 office/sales seats — we want faster quote follow-ups and cleaner client folders."
                    className="apple-glass-input w-full rounded-xl px-3.5 py-2.5 text-[15px] resize-y"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[var(--ink-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={smsConsent}
                    onChange={(e) => setSmsConsent(e.target.checked)}
                    className="kcg-check mt-1"
                  />
                  <span>
                    Okay to text me about my Discovery Coffee or inquiry (only 8:30 AM–7:30 PM
                    PT, inside the hours Oregon HB 3865 allows). Msg &amp; data rates may apply. Reply STOP to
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
                    className="rounded-xl border border-[rgba(140,114,96,0.45)] bg-[rgba(140,114,96,0.12)] px-4 py-2.5 text-[13.5px] font-medium text-[var(--ink-primary)]"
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
                    className="glass-sheen inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#D4B483] px-5 sm:px-7 text-[14px] sm:text-[14.5px] whitespace-nowrap font-semibold text-[#0F0E0D] hover:bg-[#E3C79A] disabled:opacity-60 cursor-pointer t-surface"
                  >
                    <span>{submitting ? 'Sending...' : SITE_CONFIG.primaryCta}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.button>
                  <span className="text-[13px] text-[var(--ink-muted)]">
                    No pitch · Replies within 1 business day
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
