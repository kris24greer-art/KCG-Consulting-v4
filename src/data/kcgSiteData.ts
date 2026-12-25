export type CoreTierId = 'tier1' | 'tier2';
export type PricingPathId = 'websites' | 'ai-training';
export type LegalTab = 'privacy' | 'terms';
export type ThemeMode = 'light' | 'dark';

export interface PlanSelection {
  mode: 'core' | 'overhaul' | 'ai-training';
  label: string;
  summaryLine: string;
  contract6MoValue: number;
}

export interface AgentPrefill {
  name?: string;
  phone?: string;
  email?: string;
  serviceType?: string;
  notes?: string;
}

export interface LeadRecord {
  id: string;
  businessName: string;
  ownerName: string;
  phone: string;
  email?: string;
  planLabel: string;
  inquiry: 'demo' | 'audit';
  notes?: string;
  stage: string;
  contractValue6Mo: number;
  submittedAt: string;
}

export interface CoreTierConfig {
  id: CoreTierId;
  tag: string;
  name: string;
  shortName: string;
  standardSetup: number;
  foundingSetup: number;
  monthlyRate: number;
  tagline: string;
  highlights: string[];
}

export interface AiTrainingTier {
  id: 'small' | 'growing' | 'enterprise';
  teamSize: string;
  name: string;
  sprintPrice: number;
  sprintLabel: string;
  monthlyPrice: number;
  monthlyLabel: string;
  isCustomStart?: boolean;
  recommended?: boolean;
  sprintDetails: string;
  advisoryHighlights: string[];
  ctaLabel: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  caption: string;
}

export interface LiveDemoBuild {
  id: string;
  niche: string;
  title: string;
  tier: 'Tier 1 Essential' | 'Tier 2 Growth' | 'Tier 3 Authority';
  description: string;
  url: string;
  imageSrc: string;
  imageAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: 'KCG Consulting',
  founder: 'Kris Greer',
  city: 'Central Point',
  region: 'Southern Oregon',
  phoneDisplay: '(541) 414-5546',
  phoneHref: 'tel:+15414145546',
  email: 'Kris@kcgconsultingor.com',
  emailHref: 'mailto:Kris@kcgconsultingor.com',
  hours: 'Mon to Fri · 8:30 AM to 6:00 PM PT',
  heroImageSrc: '/src/assets/images/hero_warm_editorial_studio_1797500513163.jpg',
  founderPhotoSrc: '/images/kris-greer.webp',
  aiFieldGuideUrl: 'https://ai-field-guide.kris24greer.workers.dev',
  aboutAgentUrl: 'https://about-the-agent.kris24greer.workers.dev',
  workerEndpoint: 'https://kcg-agent.kris24greer.workers.dev',
  hubWorkerUrl: '',
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  web3formsAccessKey: '4993c78a-49a4-4805-b093-4295218be7e1',
  ownerHubUrl: '/owner-hub/',
  ownerPinSalt: 'kcg-owner-hub-pin-v2:',
  ownerPinHash: 'b70d3bff6ce366586c72175e5e5751994ea77860fba57ce9841961b4ce3c5ef8',
  foundingSpotsTotal: 5,
  foundingSpotsOpen: 5,
  initialCommitmentMonths: 6,
} as const;

export const CONCIERGE_KNOWLEDGE_BASE = `
Business: KCG Consulting (Founder: Kris Greer, Central Point / Southern Oregon). Phone/Text: (541) 414-5546. Email: Kris@kcgconsultingor.com. Hours: Mon to Fri, 8:30 AM to 6:00 PM PT.
Founding Local Partner Offer: 5 shared spots total across website tiers (Save $800 on Tier 1 or $1,000 on Tier 2 & Tier 3 setup).
Path 1 — Websites & Connected Automation (Done-For-You):
- Tier 1 — Essential Website: $1,295 standard setup -> $495 Founding Setup (Save $800) | $149/mo. Mobile-fast custom starter site, managed hosting/SSL/security, uptime monitoring, clean quote intake to inbox, up to 30 min/mo of minor text/photo swaps, Monthly Performance Recap.
- Tier 2 — Growth & Lead-Capture (Most Popular / Recommended): $1,995 standard setup -> $995 Founding Setup (Save $1,000) | $349/mo. Everything in Tier 1 + conversion-focused multi-section site, quote/booking intake, Instant Lead Reply (automatic 60-sec missed-call & web-form SMS/email reply + 1–2 polite quote nudges), Google Business Profile care, automated 1-tap Google review workflow, Monthly Performance Recap.
- Tier 3 — Full Local Authority (Custom): From $3,995 standard setup -> From $2,995 Founding Setup (Save $1,000) | From $895/mo. Multi-location or high-volume build, Operations Autopilot included, custom SOP/pricing AI assistants, local SEO campaigns, live KPI dashboards, priority support.
- Optional Add-On for Tier 1 or Tier 2: Operations Autopilot (+$500 setup · +$149/mo). Full visual deal pipeline (New -> Quoted -> Booked -> Won), unified two-way SMS/email inbox, call/task reminders, dormant quote revival, lead-source tracking (voice bots OFF by default). Example: Tier 2 + Operations Autopilot = $1,495 Founding setup + $498/mo.
Path 2 — AI Team Training & Monthly Advisory (Works With Any Existing Website):
- Requires a paid business AI plan ($20–$200/mo paid directly to Google, OpenAI, Anthropic, or Microsoft so company data stays private).
- Small Team (1–5 people): $750 1-Week AI Launch Sprint (3 live sessions across 5 days + Company Prompt Playbook) + $199/mo Monthly AI Advisory.
- Growing Team (6–15 people): $1,495 1-Week Launch Sprint + $349/mo Monthly AI Advisory.
- Larger / Multi-Location (16+ people): Custom from $2,495 Launch Sprint + from $595/mo.
- Active Website Client Perk: Active Tier 2 or Tier 3 Website clients get $250 off the 1-Week AI Launch Sprint and Small Team Monthly Advisory for $149/mo.
- Interactive AI Field Guide: https://ai-field-guide.kris24greer.workers.dev
Terms & Ownership: 100% domain & brand ownership Day 1 (optional $1,750 static code buyout after Month 6, $0 after 24 months). Simple 6-month initial term on core plans, then month-to-month with 30-day notice. No daytime voice robots. Typical launch is 5 to 7 business days (A2P 10DLC SMS registration clears in 5–14 business days).
`.trim();

export interface NavLinkItem {
  href: string;
  label: string;
  external?: boolean;
}

export const NAV_LINKS: readonly NavLinkItem[] = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#work', label: 'Work' },
  { href: '#pricing', label: 'Pricing' },
  { href: SITE_CONFIG.aiFieldGuideUrl, label: 'AI Guide', external: true },
  { href: '#about', label: 'About' },
];

export const HERO_PROOF_ITEMS = [
  { metric: 'Under 60s', label: 'Automatic missed-call text-back' },
  { metric: '100%', label: 'Domain & brand ownership Day 1' },
  { metric: '5 to 7 days', label: 'Average launch from kickoff' },
] as const;

export const INSTANT_LEAD_STEPS = [
  {
    time: '0:00',
    title: 'Missed call on a job',
    detail: 'Hands are full on-site or with a client—no voicemail black hole.',
  },
  {
    time: '0:15',
    title: 'Auto text in your business name',
    detail: 'A natural, local text checks in immediately so they stop calling competitors.',
  },
  {
    time: '0:22',
    title: 'Instant lead alert to your cell',
    detail: 'Clean contact details and job summary arrive right on your phone.',
  },
  {
    time: 'Post-job',
    title: '1-tap Google review',
    detail: 'Automated review request builds your 5-star local reputation after completion.',
  },
] as const;

export const CORE_TIERS: Record<CoreTierId, CoreTierConfig> = {
  tier1: {
    id: 'tier1',
    tag: 'Tier 1',
    name: 'Essential Website',
    shortName: 'Tier 1: Essential Website',
    standardSetup: 1295,
    foundingSetup: 495,
    monthlyRate: 149,
    tagline: 'A fast, trustworthy custom website kept secure and current every month.',
    highlights: [
      'Mobile-fast custom starter site tailored to your trade or practice',
      'Managed hosting, SSL security, and 24/7 uptime monitoring',
      'Clean quote intake delivered straight to your inbox',
      'Up to 30 min/mo of minor text or photo swaps',
      'Monthly Performance Recap (uptime, visits, top clicks & notes)',
    ],
  },
  tier2: {
    id: 'tier2',
    tag: 'Tier 2 · Recommended',
    name: 'Growth & Lead-Capture',
    shortName: 'Tier 2: Growth & Lead-Capture',
    standardSetup: 1995,
    foundingSetup: 995,
    monthlyRate: 349,
    tagline: 'Built to turn local searches into booked jobs and 5-star reviews.',
    highlights: [
      'Everything in Tier 1, plus a conversion-focused multi-section site',
      'Quote and booking intake tailored for fast local inquiries',
      'Instant Lead Reply: automatic 60-sec missed-call & web-form SMS/email reply + 1–2 polite quote nudges*',
      'Google Business Profile care & automated 1-tap Google review workflow',
      'Monthly Performance Recap (uptime, visits, top clicks & notes)',
    ],
  },
};

export const OPERATIONS_AUTOPILOT_ADDON = {
  id: 'operationsAutopilot',
  name: 'Operations Autopilot',
  setupFee: 500,
  monthlyRate: 149,
  summary:
    'Full visual deal pipeline (New → Quoted → Booked → Won), unified two-way SMS/email inbox, call/task reminders, dormant quote revival, and lead-source tracking (voice bots OFF by default).',
} as const;

export const TIER3_OVERHAUL = {
  tag: 'Tier 3 · Custom',
  name: 'Full Local Authority',
  standardSetupStart: 3995,
  foundingSetupStart: 2995,
  monthlyStart: 895,
  tagline: 'For established multi-location or high-volume teams ready to lead their market.',
  highlights: [
    'Multi-location or high-volume custom website architecture',
    'Operations Autopilot included out of the box',
    'Custom SOP & pricing AI assistants built around your team',
    'Ongoing local SEO campaigns & live KPI dashboards',
    'Priority local support & Monthly Performance Recap',
  ],
  ctaLabel: 'Book Free 15-Min Audit',
} as const;

export const AI_TRAINING_TIERS: readonly AiTrainingTier[] = [
  {
    id: 'small',
    teamSize: '1–5 people',
    name: 'Small Team',
    sprintPrice: 750,
    sprintLabel: '$750',
    monthlyPrice: 199,
    monthlyLabel: '$199/mo',
    sprintDetails: '1-Week AI Launch Sprint: 3 live sessions across 5 days + Company Prompt Playbook',
    advisoryHighlights: [
      'Monthly 1-hr whole-team Zoom session',
      '1-page plain-English AI updates brief',
      '1 new or tuned practical workflow per month',
      '"Before You Buy" software veto power',
    ],
    ctaLabel: 'Choose Small Team',
  },
  {
    id: 'growing',
    teamSize: '6–15 people',
    name: 'Growing Team',
    sprintPrice: 1495,
    sprintLabel: '$1,495',
    monthlyPrice: 349,
    monthlyLabel: '$349/mo',
    recommended: true,
    sprintDetails: '1-Week AI Launch Sprint: 3 tailored team sessions + role-based Prompt Playbook',
    advisoryHighlights: [
      'Monthly managers + AI champions Zoom with recording & recap',
      '1-page plain-English AI updates brief',
      '2 custom workflows built or tuned per month',
      'Priority Q&A plus "Before You Buy" software veto',
    ],
    ctaLabel: 'Choose Growing Team',
  },
  {
    id: 'enterprise',
    teamSize: '16+ people',
    name: 'Larger / Multi-Location',
    sprintPrice: 2495,
    sprintLabel: 'From $2,495',
    monthlyPrice: 595,
    monthlyLabel: 'From $595/mo',
    isCustomStart: true,
    sprintDetails: 'Custom 1-Week Launch Sprint scoped across departments & branches',
    advisoryHighlights: [
      'Department-level AI rollout & governance standards',
      'Custom workflow & SOP assistant development',
      'Leadership KPI reviews & vendor evaluation',
      'Direct priority advisory channel with Kris',
    ],
    ctaLabel: 'Book Free 15-Min Audit',
  },
];

export const PRICING_GUARANTEES = [
  {
    title: '100% domain & brand ownership',
    detail:
      'Your domain, logo, and photos stay in your name from Day 1. Optional $1,750 static code buyout after Month 6, or $0 after 24 months.',
  },
  {
    title: 'Simple 6-month initial term',
    detail:
      'Six-month initial term on core plans to cover custom build and onboarding, then month-to-month with 30-day written notice.',
  },
  {
    title: 'No daytime voice robots',
    detail:
      'Natural local text-back and clean web intake backed by direct Southern Oregon support—never clunky phone trees.',
  },
] as const;

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'agency-redesign',
    title: 'Independent insurance agency',
    beforeSrc: '/assets/aistudio/1797368688990_3f861098.jpg',
    afterSrc: '/images/ba-agency-after.webp',
    beforeAlt: 'Dated legacy independent insurance agency website before KCG Consulting redesign',
    afterAlt: 'Modern independent insurance agency website redesigned by KCG Consulting',
    caption:
      'From a cluttered legacy layout to clear carrier trust signals, rapid quote intake, and mobile-first clarity.',
  },
  {
    id: 'auto-detail',
    title: 'Auto detailing studio',
    beforeSrc: '/images/ba-detail-before.webp',
    afterSrc: '/images/ba-detail-after.webp',
    beforeAlt: 'Dated desktop-only automotive detailing website before KCG Consulting redesign',
    afterAlt: 'Modern KCG Consulting auto detailing studio website on desktop and mobile',
    caption:
      'From a pinch-to-zoom legacy template to an architectural storefront built to convert bay bookings.',
  },
];

export const LIVE_DEMO_BUILDS: LiveDemoBuild[] = [
  {
    id: 'apex-motorworks',
    niche: 'Visual craft studio',
    title: 'Apex Motorworks',
    tier: 'Tier 2 Growth',
    description:
      'Dark architectural layout, interactive coverage map, and a frictionless live quote flow.',
    url: 'https://apex-auto-demo-site.kris24greer.workers.dev/',
    imageSrc: '/images/demo-apex.webp',
    imageAlt: 'Live preview of Apex Motorworks visual craft studio demo website',
  },
  {
    id: 'alder-mercer-cpas',
    niche: 'Advisory & CPA practice',
    title: 'Alder & Mercer CPAs',
    tier: 'Tier 2 Growth',
    description:
      'Calm editorial design, transparent fee schedules, and an interactive client vault.',
    url: 'https://tax-demo.kris24greer.workers.dev/',
    imageSrc: '/images/demo-tax.webp',
    imageAlt: 'Live preview of Alder and Mercer CPAs advisory practice demo website',
  },
  {
    id: 'cascade-valley-insurance',
    niche: 'Independent agency',
    title: 'Cascade Valley Insurance',
    tier: 'Tier 2 Growth',
    description:
      'Multi-carrier build, policyholder portal, Oregon wildfire guide, and built-in AI concierge.',
    url: '/demos/cascade-insurance/',
    imageSrc: '/images/demo-agency.webp',
    imageAlt: 'Live preview of Cascade Valley Insurance independent agency demo website',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How fast does a new website go live?',
    answer:
      'Most Tier 1 and Tier 2 websites launch in 5–7 business days once we have your logo, photos, and business details. US carrier A2P 10DLC SMS registration for Tier 2 typically clears in 5–14 business days. Tier 3 builds roll out in planned phases.',
  },
  {
    question: 'I already have a website. Will I lose my Google rankings?',
    answer:
      'No. We handle the domain cutover with clean 301 redirects, preserve your existing URL authority, and keep your Google Business Profile aligned so your local search history stays intact while mobile speed improves immediately.',
  },
  {
    question: 'Can I start simple and add Operations Autopilot or AI Training later?',
    answer:
      'Yes. You can start with Tier 1 or Tier 2 today and plug in Operations Autopilot (+$500 setup · +$149/mo) or AI Team Training anytime. Active Tier 2 and Tier 3 Website clients also receive $250 off the 1-Week AI Launch Sprint and Small Team Monthly Advisory for $149/mo.',
  },
  {
    question: 'Do I have to manage dashboards or write code?',
    answer:
      'Never. KCG is built for busy owners who do not want another piece of software to babysit. Text or call Kris with a new photo, updated hours, or a seasonal offer and it is handled inside your monthly plan.',
  },
  {
    question: 'How do domain ownership, static code buyouts, and the 6-month term work?',
    answer:
      'Your domain name, logo, and photos stay 100% in your name from Day 1. Core website plans carry a straightforward 6-month initial term to cover custom build and launch, then move to month-to-month with 30 days written notice. If you ever want a portable static code copy of your site, buyout is $1,750 after Month 6—and $0 after 24 months.',
  },
];

export const CONCIERGE_STARTER_PROMPTS = [
  'How does Instant Lead Reply work?',
  'What is included in Operations Autopilot?',
  'Tell me about AI Team Training & pricing',
] as const;
