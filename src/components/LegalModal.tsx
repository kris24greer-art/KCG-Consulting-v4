import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SITE_CONFIG, type LegalTab, type ThemeMode } from '../data/kcgSiteData';

interface LegalModalProps {
  openTab: LegalTab | null;
  theme: ThemeMode;
  onChangeTab: (tab: LegalTab) => void;
  onClose: () => void;
}

export function LegalModal({ openTab, theme, onChangeTab, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!openTab) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openTab, onClose]);

  if (!openTab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={openTab === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="glass-drawer w-full max-w-[640px] max-h-[85vh] flex flex-col rounded-[24px] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-6 py-4 bg-[var(--bg-canvas)]">
          <div className="flex items-center gap-3">
            <BrandMark variant={theme === 'dark' ? 'dark' : 'light'} className="h-8 w-8" />
            <div>
              <h2 className="font-editorial font-bold text-[19px] leading-tight text-[var(--ink-primary)]">
                {SITE_CONFIG.name} Legal
              </h2>
              <p className="text-[12px] text-[var(--ink-muted)]">
                Effective 2026 · {SITE_CONFIG.region}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal dialog"
            className="rounded-md p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-3 flex gap-2">
          <button
            type="button"
            onClick={() => onChangeTab('privacy')}
            className={`rounded-md px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              openTab === 'privacy'
                ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onChangeTab('terms')}
            className={`rounded-md px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
              openTab === 'terms'
                ? 'bg-[var(--btn-contrast-bg)] text-[var(--btn-contrast-text)]'
                : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Terms of Service
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5 text-[14px] leading-[1.68] text-[var(--ink-secondary)] space-y-4">
          {openTab === 'privacy' ? (
            <>
              <div>
                <h3 className="font-semibold text-[15px] text-[var(--ink-primary)]">
                  1. Information We Collect
                </h3>
                <p className="mt-1">
                  When you submit a concept request, 15-minute audit form, or chat inquiry on
                  kcgconsultingor.com, we collect only the contact details you provide (name,
                  business name, phone number, email address, and project notes) to respond to your
                  request.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[15px] text-[var(--ink-primary)]">
                  2. SMS &amp; Mobile Privacy (A2P 10DLC)
                </h3>
                <p className="mt-1">
                  Mobile information and SMS opt-in consent will never be shared with, sold to, or
                  rented to third parties or affiliates for marketing or promotional purposes. Text
                  messages are sent strictly for requested concepts, audit scheduling, and direct
                  project support. Reply STOP at any time to opt out, or HELP for assistance.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[15px] text-[var(--ink-primary)]">
                  3. Data Ownership &amp; Contact
                </h3>
                <p className="mt-1">
                  You may request deletion of your inquiry details at any time by emailing{' '}
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="font-semibold text-[var(--ink-primary)] underline hover:text-[var(--accent-ink)]"
                  >
                    {SITE_CONFIG.email}
                  </a>{' '}
                  or calling {SITE_CONFIG.phoneDisplay}.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 className="font-semibold text-[15px] text-[var(--ink-primary)]">
                  1. Ownership of Accounts, Domains, Data &amp; Brand
                </h3>
                <p className="mt-1">
                  Clients retain 100% ownership of their accounts, domains, data, logos,
                  photographs, and brand assets from Day 1. Client-owned paid business AI licenses
                  (~$20–$30/user/mo paid directly to Google, OpenAI, or Anthropic) keep company
                  data private and out of free consumer AI models.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[15px] text-[var(--ink-primary)]">
                  2. Core-Team Pilot &amp; Conditional 30-Day Time-Saved Guarantee
                </h3>
                <p className="mt-1">
                  The $295 flat Core-Team Pilot covers up to 3 active seats, a 2–3 hour online or on-site
                  visit, building your #1 headache workflow, and a 90-minute team walkthrough. If
                  you expand to a full build within 30 days, 100% of the $295 is credited. Under our
                  conditional 30-Day Time-Saved Guarantee, complete the walkthrough, provide agreed
                  access, and use the workflow for 14 days; if the agreed target is not met, we
                  include a 7-day tune-up window before issuing a refund.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-[15px] text-[var(--ink-primary)]">
                  3. SMS Messaging Terms (Oregon HB 3865)
                </h3>
                <p className="mt-1">
                  By checking the SMS consent box on our inquiry form, you authorize KCG Consulting
                  to send conversational text messages about your inquiry only between 8:30 AM
                  and 7:30 PM PT, inside the hours Oregon HB 3865 allows. Message frequency varies. Message and data rates
                  may apply. Reply STOP to unsubscribe.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-6 py-3.5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-[var(--btn-contrast-bg)] px-4 py-2 text-[13.5px] font-semibold text-[var(--btn-contrast-text)] hover:bg-[#D4B483] hover:text-[#0F0E0D] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
