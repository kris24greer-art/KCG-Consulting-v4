export type CoreTierId = 'tier1' | 'tier2';
export type AddOnId = 'aiConcierge' | 'crmHub';
export type LegalTab = 'privacy' | 'terms';
export type ThemeMode = 'light' | 'dark';

export interface PlanSelection {
  mode: 'core' | 'overhaul';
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

export interface AddOnConfig {
  id: AddOnId;
  name: string;
  setupFee: number;
  monthlyRate: number;
  summary: string;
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
  region: 'Southern Oregon',
  phoneDisplay: '(541) 414-5546',
  phoneHref: 'tel:+15414145546',
  email: 'Kris@kcgconsultingor.com',
  emailHref: 'mailto:Kris@kcgconsultingor.com',
  hours: 'Mon–Fri · 8:30 AM – 6:00 PM PT',
  heroImageSrc: '/src/assets/images/hero_warm_editorial_studio_1797500513163.jpg',
  founderPhotoSrc: '/images/kris-greer.webp',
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
Business: KCG Consulting (Founder: Kris Greer, Southern Oregon). Phone/Text: (541) 414-5546. Email: Kris@kcgconsultingor.com. Hours: Mon–Fri, 8:30 AM – 6:00 PM PT.
Founding Local Partner Offer: 5 spots open right now with $800–$1,000 off setup.
Core Plans:
- Tier 1 — Essential Website: $1,295 standard setup -> $495 Founding Setup (Save $800) | $149/month flat. Mobile-fast starter website, managed hosting/SSL/security, uptime monitoring, up to 30 min/month of minor text or photo swaps (excludes new pages and automation), and a Monthly Performance Recap (uptime, visits, top clicks, and 1–2 simple improvement notes).
- Tier 2 — Growth & Lead-Capture (Most Popular): $1,995 standard setup -> $995 Founding Setup (Save $1,000) | $349/month. Everything in Tier 1, plus conversion-focused multi-section site, quote/booking intake form, Instant Lead Reply (automatic "got your request" email/SMS plus 1–2 polite quote nudges, no dashboard to manage; standard SMS opt-in consent applies), Google Business Profile care, automated review-request workflow, and Monthly Performance Recap.
- Tier 3 — Full Local Authority: Standard from $3,995 setup -> From $2,995 Founding Setup (Save $1,000) | From $895/month. Custom multi-location or high-volume build, full automation/AI stack, local SEO campaigns, priority support, and Monthly Performance Recap. Free 15-Min Audit available.
Optional Add-Ons (pair with Tier 1 or Tier 2 anytime):
- 24/7 AI Receptionist: $400 setup + $99/month. Answers visitor questions, captures quote details, and books inquiries around the clock.
- Lead Pipeline & Two-Way Inbox: $500 setup + $149/month. Visual deal pipeline from New to Won, two-way SMS/email inbox, call/task reminders, custom multi-step follow-up sequences, and lead-source tracking.
Terms: 100% client ownership of domain, logo, and photos Day 1. Simple 6-month initial term on core plans, then month-to-month with 30 days notice. No daytime voice robots on phone lines. Most Tier 1 and Tier 2 sites launch in 5–7 business days.
`.trim();

export const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const;

export const HERO_PROOF_ITEMS = [
  { metric: '5–7 days', label: 'Typical launch from kickoff' },
  { metric: '100%', label: 'Domain & brand ownership Day 1' },
  { metric: 'Direct', label: 'Built & supported in Southern Oregon' },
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
    tagline: 'A fast, trustworthy website kept secure and current every month.',
    highlights: [
      'Mobile-fast starter website built to load cleanly on any phone',
      'Managed hosting, SSL security, and 24/7 uptime monitoring',
      'Up to 30 min/month of minor text or photo swaps (excludes new pages & automation)',
      'Monthly Performance Recap (uptime, visits, top clicks & 1–2 improvement notes)',
    ],
  },
  tier2: {
    id: 'tier2',
    tag: 'Tier 2 · Most Popular',
    name: 'Growth & Lead-Capture',
    shortName: 'Tier 2: Growth & Lead-Capture',
    standardSetup: 1995,
    foundingSetup: 995,
    monthlyRate: 349,
    tagline: 'Built to turn local searches into booked quotes and 5-star reviews.',
    highlights: [
      'Everything in Tier 1, plus a conversion-focused multi-section site',
      'Quote and booking intake form that captures job details fast',
      'Instant Lead Reply: automatic "got your request" email/SMS plus 1–2 polite quote nudges, no dashboard to manage*',
      'Google Business Profile care & automated review-request workflow',
      'Monthly Performance Recap (uptime, visits, top clicks & 1–2 improvement notes)',
    ],
  },
};

export const OPTIONAL_ADD_ONS: Record<AddOnId, AddOnConfig> = {
  aiConcierge: {
    id: 'aiConcierge',
    name: '24/7 AI Receptionist',
    setupFee: 400,
    monthlyRate: 99,
    summary:
      'Answers visitor questions, captures quote details, and books inquiries around the clock.',
  },
  crmHub: {
    id: 'crmHub',
    name: 'Lead Pipeline & Two-Way Inbox',
    setupFee: 500,
    monthlyRate: 149,
    summary:
      'Visual deal pipeline from New to Won, two-way SMS/email inbox, call/task reminders, custom multi-step follow-up sequences, and lead-source tracking.',
  },
};

export const TIER3_OVERHAUL = {
  tag: 'Tier 3',
  name: 'Full Local Authority',
  standardSetupStart: 3995,
  foundingSetupStart: 2995,
  monthlyStart: 895,
  tagline: 'For established multi-location or high-volume teams ready to lead their market.',
  highlights: [
    'Custom multi-location or high-volume website build',
    'Full automation and AI lead-capture stack',
    'Ongoing local SEO campaigns to win more local searches',
    'Priority support & Monthly Performance Recap',
  ],
  ctaLabel: 'Book Free 15-Min Audit',
} as const;

export const PRICING_GUARANTEES = [
  {
    title: '100% domain ownership',
    detail: 'Your domain, logo, and photos stay in your name from Day 1.',
  },
  {
    title: 'Simple 6-month term',
    detail: 'Six-month initial term on core plans, then month-to-month.',
  },
  {
    title: 'No daytime voice robots',
    detail: 'Natural text-back and web chat backed by direct local support.',
  },
] as const;

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    id: 'agency-redesign',
    title: 'Insurance agency',
    beforeSrc: '/assets/aistudio/1797368688990_3f861098.jpg',
    afterSrc: '/images/ba-agency-after.webp',
    beforeAlt: 'Dated legacy insurance agency website before KCG Consulting redesign',
    afterAlt: 'Modern independent insurance agency website designed by KCG Consulting',
    caption:
      'From a cluttered legacy layout to clear carrier trust signals, fast quote intake, and mobile-first navigation.',
  },
  {
    id: 'auto-detail',
    title: 'Auto detailing studio',
    beforeSrc: '/images/ba-detail-before.webp',
    afterSrc: '/images/ba-detail-after.webp',
    beforeAlt: 'Dated desktop-only automotive shop website before KCG Consulting redesign',
    afterAlt: 'Modern KCG Consulting detailing studio website on desktop and mobile',
    caption:
      'From a pinch-to-zoom legacy template to a sharp mobile storefront built to convert quotes.',
  },
];

export const LIVE_DEMO_BUILDS: LiveDemoBuild[] = [
  {
    id: 'demo-coffee',
    niche: 'Roastery & espresso stand',
    title: 'Cedarline Coffee Co.',
    description:
      'Small-batch roastery site with a drive-thru menu, roast selector, and online bag ordering.',
    url: 'https://coffee-house-demo.kris24greer.workers.dev/',
    imageSrc: '/images/demo-coffee.webp',
    imageAlt: 'Live preview of Cedarline Coffee Co. roastery and espresso stand demo website',
  },
  {
    id: 'demo-tax',
    niche: 'Advisory & CPA practice',
    title: 'Alder & Mercer CPAs',
    description:
      'Editorial practice design with transparent fee schedules and an interactive client portal.',
    url: 'https://tax-demo.kris24greer.workers.dev/',
    imageSrc: '/images/demo-tax.webp',
    imageAlt: 'Live preview of Alder and Mercer CPAs advisory demo website',
  },
  {
    id: 'demo-insurance',
    niche: 'Independent agency',
    title: 'Cedar Ridge Insurance Group',
    description:
      'Multi-carrier agency build with carrier search, rapid SR-22 intake, and a dark theme toggle.',
    url: 'https://insurance-demo.kris24greer.workers.dev/',
    imageSrc: '/images/demo-insurance.webp',
    imageAlt: 'Live preview of Cedar Ridge Insurance Group independent agency demo website',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How fast does a new website go live?',
    answer:
      'Most Tier 1 and Tier 2 sites launch in 5–7 business days once we have your logo, photos, and business details. US carrier SMS registration for Tier 2 typically clears in 5–14 business days. Tier 3 overhauls roll out in phases over 30–45 days.',
  },
  {
    question: 'I already have a website. Will I lose my Google rankings?',
    answer:
      'No. We handle the domain cutover with proper redirects and connect your Google Business Profile so your local search history stays intact while mobile speed improves immediately.',
  },
  {
    question: 'Can I start simple and add the AI Receptionist or Lead Pipeline later?',
    answer:
      'Yes. Both optional add-ons—the 24/7 AI Receptionist ($400 setup + $99/mo) and Lead Pipeline & Two-Way Inbox ($500 setup + $149/mo)—connect cleanly to Tier 1 or Tier 2 whenever you are ready.',
  },
  {
    question: 'Do I have to manage dashboards or write code?',
    answer:
      'Never. You never need to log into software to update your site. Text Kris a new photo, updated hours, or a seasonal offer and it is handled inside your monthly plan.',
  },
];

export const CONCIERGE_STARTER_PROMPTS = [
  'How does Instant Lead Reply work?',
  'What is included in the Founding Partner rate?',
  'How fast can my new site go live?',
] as const;

export const CUSTOMER_LOSS_STATS = [
  {
    metric: '75%',
    finding: 'of consumers judge a company’s credibility based on its website design.',
    source: 'Stanford Web Credibility Research',
  },
  {
    metric: '53%',
    finding: 'of mobile visits are abandoned when a page takes longer than 3 seconds to load.',
    source: 'Think with Google',
  },
  {
    metric: '38%',
    finding: 'stop engaging with a website when the layout feels outdated or hard to use on a phone.',
    source: 'Adobe Consumer UX Study',
  },
  {
    metric: '80%+',
    finding: 'of callers hang up on service business voicemail—and 78% move on to a competitor.',
    source: 'CallRail & Industry Call Research',
  },
] as const;

export const RESPONSE_AGENT_STEPS = [
  {
    step: '01',
    title: 'Instant missed-call text-back',
    description:
      'When you are on a job or with a customer and cannot answer, a natural text goes out in your business name within 60 seconds so the caller stays engaged instead of dialing the next listing.',
  },
  {
    step: '02',
    title: '24/7 after-hours response agent',
    description:
      'Evenings, weekends, and holidays, your trained web and text agent answers common service, hours, and pricing questions—and collects the lead’s name, job details, and preferred callback window.',
  },
  {
    step: '03',
    title: 'Clean lead summary straight to your email or CRM',
    description:
      'Every conversation goes straight to your email or CRM as a concise summary with contact info and job notes, ready for you to confirm and book without sifting through voicemails.',
  },
] as const;

export const RESPONSE_AGENT_BENEFITS = [
  {
    title: 'Zero voice robots',
    detail: 'Helpful texts and web chat—never clunky automated phone trees.',
  },
  {
    title: 'Capture after-5 PM jobs',
    detail: 'Book homeowners and buyers searching on evenings and weekends.',
  },
  {
    title: 'Save hours weekly',
    detail: 'Routine questions are answered automatically before you call back.',
  },
] as const;

export const WEB_DESIGN_PROFIT_STATS = [
  {
    metric: '400%',
    prefix: 'Up to ',
    finding: 'higher visit-to-lead conversion rates from clear, modern UX—turning existing traffic into more booked jobs.',
    source: 'Forrester Research',
  },
  {
    metric: '+32%',
    prefix: '',
    finding: 'higher revenue growth over five years for top design-led businesses versus industry peers.',
    source: 'McKinsey & Company',
  },
  {
    metric: '+8.4%',
    prefix: '',
    finding: 'lift in mobile conversions—and 9.2% higher customer spend—from a 0.1-second faster mobile load.',
    source: 'Deloitte & Google',
  },
] as const;

