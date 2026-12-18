import {
  CORE_TIERS,
  OPTIONAL_ADD_ONS,
  SITE_CONFIG,
  type CoreTierId,
  type LeadRecord,
} from '../data/kcgSiteData';

export interface SelectedAddOns {
  aiConcierge: boolean;
  crmHub: boolean;
}

export interface CalculatedPlanSummary {
  setupTotal: number;
  setupSavings: number;
  monthlyTotal: number;
  label: string;
  summaryLine: string;
  contract6MoValue: number;
}

export function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function calculatePlanSelection(
  tierId: CoreTierId,
  addOns: SelectedAddOns,
): CalculatedPlanSummary {
  const tier = CORE_TIERS[tierId];
  const baseSetup = tier.foundingSetup;
  const setupSavings = tier.standardSetup - tier.foundingSetup;
  const conciergeSetup = addOns.aiConcierge ? OPTIONAL_ADD_ONS.aiConcierge.setupFee : 0;
  const crmSetup = addOns.crmHub ? OPTIONAL_ADD_ONS.crmHub.setupFee : 0;
  const setupTotal = baseSetup + conciergeSetup + crmSetup;

  const monthlyTotal =
    tier.monthlyRate +
    (addOns.aiConcierge ? OPTIONAL_ADD_ONS.aiConcierge.monthlyRate : 0) +
    (addOns.crmHub ? OPTIONAL_ADD_ONS.crmHub.monthlyRate : 0);

  const parts = [tier.shortName];
  if (addOns.aiConcierge) parts.push('24/7 AI Receptionist');
  if (addOns.crmHub) parts.push('Lead Pipeline & Two-Way Inbox');

  const label = parts.join(' + ');
  const summaryLine = `${label} · $${setupTotal.toLocaleString()} setup (Save $${setupSavings.toLocaleString()}) + $${monthlyTotal}/mo`;
  const contract6MoValue = setupTotal + monthlyTotal * SITE_CONFIG.initialCommitmentMonths;

  return {
    setupTotal,
    setupSavings,
    monthlyTotal,
    label,
    summaryLine,
    contract6MoValue,
  };
}

export function formatBusinessName(customName: string, fallbackName: string): string {
  return customName.trim().replace(/\.+$/, '') || fallbackName;
}

export function getFallbackConciergeReply(prompt: string): string {
  const normalized = prompt.toLowerCase();
  if (
    normalized.includes('founding') ||
    normalized.includes('price') ||
    normalized.includes('cost') ||
    normalized.includes('add-on') ||
    normalized.includes('crm') ||
    normalized.includes('pipeline') ||
    normalized.includes('inbox') ||
    normalized.includes('receptionist')
  ) {
    return 'We currently have 5 Founding Local Partner spots open: Tier 1 Essential Website is $495 setup (save $800) + $149/mo, Tier 2 Growth & Lead-Capture is $995 setup (save $1,000) + $349/mo, and Tier 3 Full Local Authority starts at $2,995 setup (save $1,000) + from $895/mo. Optional add-ons are the 24/7 AI Receptionist ($400 setup + $99/mo) and Lead Pipeline & Two-Way Inbox ($500 setup + $149/mo).';
  }
  if (
    normalized.includes('fast') ||
    normalized.includes('launch') ||
    normalized.includes('live') ||
    normalized.includes('long')
  ) {
    return 'Most Tier 1 and Tier 2 websites launch within 5 to 7 business days once we have your logo, photos, and business details. Tier 2 US carrier SMS registration typically clears in 5 to 14 business days.';
  }
  if (
    normalized.includes('own') ||
    normalized.includes('cancel') ||
    normalized.includes('term')
  ) {
    return 'You own 100% of your domain, logo, and photos from Day 1. Core plans carry a simple 6-month initial term, then roll month-to-month with 30 days notice.';
  }
  if (
    normalized.includes('60') ||
    normalized.includes('missed') ||
    normalized.includes('reply') ||
    normalized.includes('follow') ||
    normalized.includes('text') ||
    normalized.includes('robot')
  ) {
    return 'Tier 2 Growth & Lead-Capture includes Instant Lead Reply: an automatic "got your request" email/SMS plus 1–2 polite quote nudges with no dashboard to manage (standard SMS opt-in consent applies), and every lead summary goes straight to your email or CRM. We never put daytime voice robots on your phone line.';
  }
  return `Happy to help. You can compare all plans right in the Pricing section, or call or text Kris directly at ${SITE_CONFIG.phoneDisplay} for a quick live walkthrough.`;
}

const ANALYTICS_KEY = 'kcg_site_analytics_v1';
const HUB_WORKER_KEY = 'kcg_hub_worker_url_v1';
const LEADS_QUEUE_KEY = 'kcg_website_leads_queue_v1';

interface SiteAnalytics {
  pageViews: number;
  demoClicks: Record<string, number>;
  simulatorPlays: number;
  simulatorNiches: Record<string, number>;
  pricingSelections: Record<string, number>;
  conciergeOpens: number;
  formSubmissions: number;
  utmSources: Record<string, number>;
  lastEventAt: string | null;
}

export type AnalyticsEventType =
  | 'page_view'
  | 'simulator_play'
  | 'concierge_open'
  | 'form_submit'
  | 'demo_click'
  | 'simulator_niche'
  | 'pricing_select'
  | 'utm_visit';

function getHubWorkerUrl(): string {
  try {
    const stored = window.localStorage.getItem(HUB_WORKER_KEY);
    if (stored && stored.trim()) {
      return stored.trim().replace(/\/+$/, '');
    }
  } catch {
    // Ignore storage errors
  }
  return SITE_CONFIG.hubWorkerUrl.trim().replace(/\/+$/, '');
}

function readAnalytics(): SiteAnalytics {
  try {
    const raw = window.localStorage.getItem(ANALYTICS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SiteAnalytics>;
      return {
        pageViews: parsed.pageViews ?? 0,
        demoClicks: parsed.demoClicks ?? {},
        simulatorPlays: parsed.simulatorPlays ?? 0,
        simulatorNiches: parsed.simulatorNiches ?? {},
        pricingSelections: parsed.pricingSelections ?? {},
        conciergeOpens: parsed.conciergeOpens ?? 0,
        formSubmissions: parsed.formSubmissions ?? 0,
        utmSources: parsed.utmSources ?? {},
        lastEventAt: parsed.lastEventAt ?? null,
      };
    }
  } catch {
    // Ignore storage errors
  }
  return {
    pageViews: 0,
    demoClicks: {},
    simulatorPlays: 0,
    simulatorNiches: {},
    pricingSelections: {},
    conciergeOpens: 0,
    formSubmissions: 0,
    utmSources: {},
    lastEventAt: null,
  };
}

export function trackSiteEvent(type: AnalyticsEventType, label?: string): void {
  if (typeof window === 'undefined') return;
  const cleanLabel = (label ?? '').trim().slice(0, 80);

  try {
    const stats = readAnalytics();
    if (type === 'page_view') stats.pageViews += 1;
    else if (type === 'simulator_play') stats.simulatorPlays += 1;
    else if (type === 'concierge_open') stats.conciergeOpens += 1;
    else if (type === 'form_submit') stats.formSubmissions += 1;
    else if (type === 'demo_click' && cleanLabel) {
      stats.demoClicks[cleanLabel] = (stats.demoClicks[cleanLabel] ?? 0) + 1;
    } else if (type === 'simulator_niche' && cleanLabel) {
      stats.simulatorNiches[cleanLabel] = (stats.simulatorNiches[cleanLabel] ?? 0) + 1;
    } else if (type === 'pricing_select' && cleanLabel) {
      stats.pricingSelections[cleanLabel] = (stats.pricingSelections[cleanLabel] ?? 0) + 1;
    } else if (type === 'utm_visit' && cleanLabel) {
      stats.utmSources[cleanLabel] = (stats.utmSources[cleanLabel] ?? 0) + 1;
    }

    stats.lastEventAt = new Date().toISOString();
    window.localStorage.setItem(ANALYTICS_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage errors
  }

  const hubUrl = getHubWorkerUrl();
  if (hubUrl) {
    try {
      fetch(`${hubUrl}/api/analytics/event`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, label: cleanLabel }),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Ignore network errors
    }
  }
}

export function trackInitialVisit(): void {
  if (typeof window === 'undefined') return;
  trackSiteEvent('page_view');
  try {
    const params = new URLSearchParams(window.location.search);
    const source = params.get('utm_source')?.trim();
    const campaign = params.get('utm_campaign')?.trim();
    if (source || campaign) {
      const combined = [source, campaign].filter(Boolean).join(' / ');
      trackSiteEvent('utm_visit', combined);
    }
  } catch {
    // Ignore URL errors
  }
}

export function persistLeadLocally(lead: LeadRecord): void {
  if (typeof window === 'undefined') return;
  const hubUrl = getHubWorkerUrl();
  if (hubUrl) {
    try {
      fetch(`${hubUrl}/api/leads/intake`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
        keepalive: true,
      }).catch(() => {});
    } catch {
      // Ignore network errors
    }
  }

  try {
    const existing = window.localStorage.getItem(LEADS_QUEUE_KEY);
    const parsed = existing ? JSON.parse(existing) : [];
    const nextQueue = Array.isArray(parsed) ? [...parsed, lead] : [lead];
    window.localStorage.setItem(LEADS_QUEUE_KEY, JSON.stringify(nextQueue));
  } catch {
    // Ignore storage errors
  }
}
