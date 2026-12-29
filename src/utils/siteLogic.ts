import {
  CORE_ENGINE_PRICING,
  FOUNDING_BUNDLE,
  GROWTH_MULTIPLIERS,
  SITE_CONFIG,
  type LeadRecord,
} from '../data/kcgSiteData';

export interface CoreBuildOptions {
  seats: number;
  includeWebsiteHub: boolean;
  includeSocialReviews: boolean;
  applyFoundingBundle: boolean;
  applyPilotCredit: boolean;
}

export interface CalculatedCoreSummary {
  seats: number;
  coreBuild: number;
  coreMonthly: number;
  multipliersSetup: number;
  multipliersMonthly: number;
  standardUpfront: number;
  finalUpfront: number;
  afterPilotDue: number;
  setupSavings: number;
  standardMonthly: number;
  finalMonthly: number;
  monthlySavings: number;
  label: string;
  summaryLine: string;
}

export function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 10);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function calculateCoreBuildSelection(
  options: CoreBuildOptions,
): CalculatedCoreSummary {
  const seats = Math.max(2, Math.min(50, Math.round(options.seats)));
  const coreBuild = seats * CORE_ENGINE_PRICING.buildPerSeat;
  const coreMonthly = seats * CORE_ENGINE_PRICING.monthlyPerSeat;

  const isFoundingAllIn = options.applyFoundingBundle;
  const hasWeb = isFoundingAllIn || options.includeWebsiteHub;
  const hasSocial = isFoundingAllIn || options.includeSocialReviews;

  const multipliersSetup =
    (hasWeb ? GROWTH_MULTIPLIERS.websiteHub.setupFee : 0) +
    (hasSocial ? GROWTH_MULTIPLIERS.socialReviews.setupFee : 0);

  const multipliersMonthly =
    (hasWeb ? GROWTH_MULTIPLIERS.websiteHub.monthlyRate : 0) +
    (hasSocial ? GROWTH_MULTIPLIERS.socialReviews.monthlyRate : 0);

  const standardUpfront = coreBuild + multipliersSetup;
  const setupSavings = isFoundingAllIn ? FOUNDING_BUNDLE.setupWaiver : 0;
  const finalUpfront = Math.max(0, standardUpfront - setupSavings);

  const afterPilotDue = options.applyPilotCredit
    ? Math.max(0, finalUpfront - CORE_ENGINE_PRICING.pilotFlat)
    : finalUpfront;

  const standardMonthly = coreMonthly + multipliersMonthly;
  const finalMonthly = isFoundingAllIn
    ? Math.round(standardMonthly * (1 - FOUNDING_BUNDLE.monthlyDiscountRate))
    : standardMonthly;
  const monthlySavings = standardMonthly - finalMonthly;

  const parts = [`Core AI Engine (${seats} seats)`];
  if (isFoundingAllIn) {
    parts.push('Founding All-In Bundle (Web + Social)');
  } else {
    if (hasWeb) parts.push('Website & Conversion Hub');
    if (hasSocial) parts.push('Social Content & Google Reviews');
  }

  const label = parts.join(' + ');
  const pilotNote = options.applyPilotCredit
    ? ` ($${afterPilotDue.toLocaleString()} due after $295 Pilot credit)`
    : '';
  const summaryLine = `${label} · $${finalUpfront.toLocaleString()} build${pilotNote} · $${finalMonthly.toLocaleString()}/mo`;

  return {
    seats,
    coreBuild,
    coreMonthly,
    multipliersSetup,
    multipliersMonthly,
    standardUpfront,
    finalUpfront,
    afterPilotDue,
    setupSavings,
    standardMonthly,
    finalMonthly,
    monthlySavings,
    label,
    summaryLine,
  };
}

export function formatBusinessName(customName: string, fallbackName: string): string {
  return customName.trim().replace(/\.+$/, '') || fallbackName;
}

export function getFallbackConciergeReply(prompt: string): string {
  const normalized = prompt.toLowerCase();
  if (
    normalized.includes('pilot') ||
    normalized.includes('295') ||
    normalized.includes('guarantee') ||
    normalized.includes('coffee')
  ) {
    return 'Start with a Free 30-Min Discovery Coffee, then move into the $295 Core-Team Pilot (up to 3 active seats): 2–3 hr working session (online, or on-site in Southern Oregon), your #1 headache workflow built live, and a 90-min team walkthrough. 100% of the $295 is credited toward your full build if you expand within 30 days, backed by our conditional 30-Day Time-Saved Guarantee.';
  }
  if (
    normalized.includes('founding') ||
    normalized.includes('bundle') ||
    normalized.includes('all-in')
  ) {
    return 'Founding Partner All-In Bundle (5 spots total): $1,000 in Website ($750) + Social ($250) setup waived, plus 15% off KCG monthly fees locked while active. On a 5-person team, upfront drops from $1,750 to $750 ($455 due after $295 Pilot credit) and monthly support drops from $698/mo to $593/mo (save $105/mo).';
  }
  if (
    normalized.includes('website') ||
    normalized.includes('social') ||
    normalized.includes('review') ||
    normalized.includes('multiplier')
  ) {
    return 'Growth Multipliers are optional flat add-ons once Core AI workflows prove ROI: Website & Conversion Hub is $750 build + $149/mo flat (multi-location custom from $1,500+ / $249/mo), and Social Content & Google Reviews Engine is $250 setup + $299/mo flat (higher cadence $499/mo).';
  }
  if (
    normalized.includes('price') ||
    normalized.includes('cost') ||
    normalized.includes('seat') ||
    /\bai\b/.test(normalized) ||
    normalized.includes('train')
  ) {
    return 'Core Engine AI Implementation & Team Training is $150 per active seat one-time build & training (3 = $450, 5 = $750, 10 = $1,500, 20 = $3,000) plus $50 per active seat/mo ongoing support (3 = $150/mo, 5 = $250/mo, 10 = $500/mo, 20 = $1,000/mo). Active AI users only (office, sales, front desk).';
  }
  if (
    normalized.includes('private') ||
    normalized.includes('privacy') ||
    normalized.includes('data') ||
    normalized.includes('own')
  ) {
    return 'You own 100% of your accounts, domain, data, and brand. Your team runs on client-owned paid business AI licenses (~$20–$30/user/mo paid directly to Google, OpenAI, or Anthropic) so company data stays private and never trains free consumer models.';
  }
  if (normalized.includes('refer')) {
    return SITE_CONFIG.referralCreditCopy;
  }
  return `Happy to help. You can start with a Free 30-Min Discovery Coffee or the $295 Core-Team Pilot — call or text Kris directly at ${SITE_CONFIG.phoneDisplay}.`;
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
      fetch(`${hubUrl}/api/leads`, {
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
    const raw = window.localStorage.getItem(LEADS_QUEUE_KEY);
    const queue = raw ? (JSON.parse(raw) as LeadRecord[]) : [];
    const safeQueue = Array.isArray(queue) ? queue : [];
    safeQueue.unshift(lead);
    window.localStorage.setItem(LEADS_QUEUE_KEY, JSON.stringify(safeQueue.slice(0, 100)));
  } catch {
    // Ignore storage errors
  }
}
