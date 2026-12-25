import { useEffect, useRef, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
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
  const [inquiry, setInquiry] = useState<'demo' | 'audit'>('demo');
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
        ? 'Free 15-min audit'
        : 'Request live demo';

    const summaryText = [
      `Inquiry: ${inquiry === 'audit' ? 'Free 15-min audit' : 'Request live demo'}`,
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
          subject: `[KCG Website] ${inquiry === 'audit' ? 'Free 15-Min Audit' : 'Live Demo Request'} — ${cleanBiz}`,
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
      `Hi Kris, I submitted a ${item.inquiry === 'audit' ? 'Free 15-min audit' : 'Live demo'} request on kcgconsultingor.com.`,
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
      className="relative overflow-hidden bg-[var(--bg-canvas)] py-20 sm:py-28 scroll-mt-20 t-surface"
    >
      <AmbientGlassBubbles variant="contact" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Direct local contact column */}
          <div className="lg:col-span-5">
            <SectionIndexHeader
              index="07"
              label="Start a Conversation"
              className="mb-4"
            />
            <EditorialReveal>
              <h2 className="type-heading text-[var(--ink-primary)]">
                See your concept before spending a dollar.
              </h2>
            </EditorialReveal>
            <p className="mt-4 text-[16px] leading-[1.68] text-[var(--ink-secondary)]">
              Share your business name and goals. We will craft a tailored live demo or walk
              through your current site, call flow, or AI rollout in 15 minutes—no pressure, no
              hard sell.
            </p>

            <div className="mt-8 space-y-4 border-t border-[var(--border-hairline)] pt-7">
              <a href={SITE_CONFIG.phoneHref} className="flex items-center gap-3.5 group">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] group-hover:border-[#C25E2C] group-hover:text-[var(--accent-ink)] t-surface">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[var(--ink-muted)]">
                    Call or text
                  </p>
                  <p className="text-[16px] font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface font-mono-num">
                    {SITE_CONFIG.phoneDisplay} · Call or text
                  </p>
                </div>
              </a>

              <a href={SITE_CONFIG.emailHref} className="flex items-center gap-3.5 group">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] group-hover:border-[#C25E2C] group-hover:text-[var(--accent-ink)] t-surface">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[var(--ink-muted)]">
                    Direct Email
                  </p>
                  <p className="text-[15.5px] font-semibold text-[var(--ink-primary)] group-hover:text-[var(--accent-ink)] t-surface break-all">
                    {SITE_CONFIG.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)]">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[var(--ink-muted)]">
                    Studio Hours
                  </p>
                  <p className="text-[14.5px] font-medium text-[var(--ink-primary)]">
                    {SITE_CONFIG.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Elevated Frosted-Glass Intake Card */}
          <div className="lg:col-span-7">
            <div className="glass-drawer rounded-[28px] p-6 sm:p-8 t-surface">
              {submitted ? (
                <div className="py-2">
                  <p className="text-xs font-semibold text-[var(--accent-ink)]">
                    Request received
                  </p>
                  <h3 className="mt-2 font-display font-bold text-[28px] leading-tight tracking-[-0.025em] text-[var(--ink-primary)]">
                    Thanks, {submitted.ownerName}. Kris has your details.
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                    We will reach out within one business day regarding{' '}
                    <span className="font-semibold text-[var(--ink-primary)]">
                      {submitted.businessName}
                    </span>{' '}
                    ({submitted.planLabel}). Want to connect sooner? Text or email your summary
                    below.
                  </p>

                  <div className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-[13.5px] text-[var(--ink-secondary)] space-y-1.5">
                    <p>
                      <span className="font-semibold text-[var(--ink-primary)]">Business:</span>{' '}
                      {submitted.businessName}
                    </p>
                    <p>
                      <span className="font-semibold text-[var(--ink-primary)]">Mobile phone:</span>{' '}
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
                      className="glass-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#A84E22] px-5 py-3 text-[14px] font-semibold text-white hover:bg-[#8C3F1B] t-surface"
                    >
                      <MessageSquare className="h-4 w-4" aria-hidden="true" />
                      Text Kris now
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(`KCG Inquiry — ${submitted.businessName}`)}&body=${encodeURIComponent(buildSummaryText(submitted))}`}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-[14px] font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email summary
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-3 text-[14px] font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] t-surface cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[var(--accent-ink)]" aria-hidden="true" />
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
                      className="text-[13.5px] font-semibold text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--accent-ink)] t-surface cursor-pointer"
                    >
                      Send another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Sliding Glass-Bubble Inquiry Switcher */}
                  <div
                    role="tablist"
                    aria-label="Inquiry type"
                    className="grid grid-cols-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1"
                  >
                    {(
                      [
                        { id: 'demo' as const, label: 'Request live demo' },
                        { id: 'audit' as const, label: 'Free 15-min audit' },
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
                          className={`relative rounded-full py-2.5 px-3 text-[13.5px] font-semibold t-surface cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C] ${
                            isSelected
                              ? 'text-[var(--btn-contrast-text)]'
                              : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="contact-tab-bubble"
                              transition={BUBBLE_SPRING}
                              aria-hidden="true"
                              className="absolute inset-0 rounded-full bg-[var(--btn-contrast-bg)] shadow-[0_8px_20px_-10px_rgba(24,24,27,0.45)]"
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
                        <span className="font-semibold text-[var(--accent-ink)] block text-xs">
                          Attached Plan
                        </span>
                        <span className="font-medium text-[var(--ink-primary)]">
                          {attachedSelection.summaryLine}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={onDismissSelection}
                        aria-label="Remove attached plan"
                        className="p-1 rounded-full text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] t-surface cursor-pointer"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-[13px] font-semibold text-[var(--ink-primary)] mb-1.5"
                      >
                        Business name <span className="text-[var(--accent-ink)]">*</span>
                      </label>
                      <input
                        ref={businessInputRef}
                        id="contact-business"
                        name="businessName"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Rogue Valley Plumbing"
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[#C25E2C] focus:outline-none focus:ring-2 focus:ring-[#C25E2C]/20 t-surface"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-owner"
                        className="block text-[13px] font-semibold text-[var(--ink-primary)] mb-1.5"
                      >
                        Your name <span className="text-[var(--accent-ink)]">*</span>
                      </label>
                      <input
                        id="contact-owner"
                        name="ownerName"
                        type="text"
                        required
                        value={ownerName}
                        onChange={(e) => setOwnerName(e.target.value)}
                        placeholder="First & last name"
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[#C25E2C] focus:outline-none focus:ring-2 focus:ring-[#C25E2C]/20 t-surface"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[13px] font-semibold text-[var(--ink-primary)] mb-1.5"
                      >
                        Mobile phone <span className="text-[var(--accent-ink)]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                        placeholder="(541) 555-0199"
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--ink-primary)] font-mono-num placeholder:font-sans placeholder:text-[var(--ink-muted)] focus:border-[#C25E2C] focus:outline-none focus:ring-2 focus:ring-[#C25E2C]/20 t-surface"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-semibold text-[var(--ink-primary)] mb-1.5"
                      >
                        Email <span className="text-[var(--ink-muted)] font-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@yourbusiness.com"
                        className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[#C25E2C] focus:outline-none focus:ring-2 focus:ring-[#C25E2C]/20 t-surface"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-notes"
                      className="block text-[13px] font-semibold text-[var(--ink-primary)] mb-1.5"
                    >
                      Notes{' '}
                      <span className="text-[var(--ink-muted)] font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="contact-notes"
                      name="notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Current website URL, services to highlight, or AI training goals..."
                      className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-[15px] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[#C25E2C] focus:outline-none focus:ring-2 focus:ring-[#C25E2C]/20 t-surface resize-y"
                    />
                  </div>

                  {/* Optional A2P 10DLC / TCPA SMS Consent */}
                  <div className="mt-4 flex items-start gap-2.5">
                    <input
                      id="contact-sms-consent"
                      type="checkbox"
                      checked={smsConsent}
                      onChange={(e) => setSmsConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[var(--border-hairline)] accent-[#C25E2C] focus:ring-2 focus:ring-[#C25E2C]"
                    />
                    <label
                      htmlFor="contact-sms-consent"
                      className="text-[12.5px] leading-relaxed text-[var(--ink-secondary)]"
                    >
                      I agree to receive text messages from KCG Consulting regarding my inquiry
                      (optional). Msg &amp; data rates may apply. Reply STOP to opt out or HELP for
                      help. Mobile numbers and SMS consent are never shared with third parties for
                      marketing. View{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="font-semibold text-[var(--ink-primary)] underline underline-offset-2 hover:text-[var(--accent-ink)] t-surface cursor-pointer"
                      >
                        Privacy Policy
                      </button>{' '}
                      and{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('terms')}
                        className="font-semibold text-[var(--ink-primary)] underline underline-offset-2 hover:text-[var(--accent-ink)] t-surface cursor-pointer"
                      >
                        Terms
                      </button>
                      .
                    </label>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-[#C25E2C]/45 bg-[#C25E2C]/10 px-3.5 py-2.5 text-[13.5px] font-medium text-[var(--accent-ink)]"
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
                      className="glass-sheen inline-flex items-center justify-center gap-2 rounded-full bg-[#A84E22] px-7 py-3.5 text-[14.5px] font-semibold text-white hover:bg-[#8C3F1B] disabled:opacity-60 t-surface shadow-[0_14px_32px_-14px_rgba(168,78,34,0.62)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C25E2C]"
                    >
                      {submitting
                        ? 'Sending request...'
                        : inquiry === 'audit'
                          ? 'Book Free 15-Min Audit'
                          : 'Request Live Demo'}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </motion.button>
                    <p className="text-[12.5px] text-[var(--ink-muted)]">
                      Replies within 1 business day · No obligation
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
