export type LegalTab = 'privacy' | 'terms';
export type ThemeMode = 'light' | 'dark';

export type IntakeOptionId =
  | 'Core-Team Pilot ($295)'
  | 'Core AI Team Training'
  | 'Founding All-In Bundle'
  | 'Website/Social Multiplier'
  | 'General Question';

export interface PlanSelection {
  mode: 'pilot' | 'core' | 'founding-bundle' | 'multiplier';
  intakeOption: IntakeOptionId;
  label: string;
  summaryLine: string;
  estimatedUpfront: number;
  estimatedMonthly: number;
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
  inquiry: IntakeOptionId;
  notes?: string;
  stage: string;
  estimatedValue: number;
  submittedAt: string;
}

export interface WorkflowItem {
  id: string;
  title: string;
  detail: string;
  outcome: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  subtitle: string;
  detail: string;
  footnote?: string;
}

export interface GrowthMultiplier {
  id: 'websiteHub' | 'socialReviews';
  name: string;
  setupFee: number;
  monthlyRate: number;
  summary: string;
  highlights: string[];
  scaleNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  name: 'KCG Consulting',
  founder: 'Kris Greer',
  city: 'Central Point',
  region: 'Online anywhere, in person in Southern Oregon',
  url: 'https://kcgconsultingor.com',
  handle: '@kcgconsultingor',
  /** Add a network here once its public address is confirmed; it then shows in the footer and contact list. */
  socialLinks: [
    { label: 'X', href: 'https://x.com/KCGConsultingOR' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/kcgconsultingor' },
  ],
  /** The overview film stays off the page until it is rendered and playable. */
  overviewFilmReady: false as boolean,
  phoneDisplay: '(541) 414-5546',
  phoneHref: 'tel:+15414145546',
  email: 'Kris@kcgconsultingor.com',
  emailHref: 'mailto:Kris@kcgconsultingor.com',
  hours: 'Mon to Fri · 8:30 AM to 6:00 PM PT',
  primaryCta: 'Book a Free 30-Min Discovery Coffee',
  closingQuote:
    'Skipping AI right now is like holding onto a flip phone. It still makes calls — a smartphone just plays in a whole different league.',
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
  referralCreditAmount: 100,
  referralCreditCopy:
    'Refer a business owner who books and pays for a $295 Pilot within 30 days and receive $100 off your next KCG monthly invoice.',
} as const;

export const INTAKE_OPTIONS: readonly IntakeOptionId[] = [
  'Core-Team Pilot ($295)',
  'Core AI Team Training',
  'Founding All-In Bundle',
  'Website/Social Multiplier',
  'General Question',
];

export const NAV_LINKS = [
  { href: '#capabilities', label: 'Workflows' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#work', label: 'Examples' },
  { href: SITE_CONFIG.aiFieldGuideUrl, label: 'AI Guide', external: true },
  { href: '#about', label: 'FAQ' },
] as const;

export const HERO_PROOF_ITEMS = [
  { metric: '$295 Pilot', label: '100% credited if you expand within 30 days' },
  { metric: '100% Owned', label: 'Your accounts, domain, data, and brand stay yours' },
  { metric: '2–20+ Seats', label: 'Hands-on training built for real teams' },
] as const;

export const HOW_IT_WORKS_STEPS: readonly HowItWorksStep[] = [
  {
    number: '01',
    title: 'Free 30-Min Discovery Coffee',
    subtitle: 'Zero pitch · Practical audit',
    detail:
      'We sit down over coffee or a quick call to pinpoint your #1 workflow bottleneck and review the tools you already pay for.',
  },
  {
    number: '02',
    title: 'Core-Team Pilot — $295 Flat',
    subtitle: 'Up to 3 active seats · 100% credited',
    detail:
      'A 2–3 hour working session (online, or on-site in Southern Oregon) where we build your #1 workflow live and run a 90-minute team walkthrough. 100% credited toward your full build if you expand within 30 days.',
    footnote:
      'Backed by our conditional 30-Day Time-Saved Guarantee: complete the walkthrough, provide agreed access, and use the workflow for 14 days — if the agreed target is not met, we include a 7-day tune-up window before a full refund.',
  },
  {
    number: '03',
    title: 'Scale Only When It Pays Off',
    subtitle: 'Clean line items · Zero bloat',
    detail:
      'Once your team feels the hours coming back, add active seats or optional flat Growth Multipliers (Website Hub or Social & Reviews Engine) one clean line item at a time.',
  },
];

export const PRACTICAL_WORKFLOWS: readonly WorkflowItem[] = [
  {
    id: 'lead-followup',
    title: 'Consistent sales lead follow-up & instant lead reply',
    detail:
      'New inquiries get a fast, natural reply in your business voice with polite follow-ups so good prospects stop slipping through the cracks.',
    outcome: 'Faster response times without living in your inbox',
  },
  {
    id: 'quote-requests',
    title: 'Organizing & replying to quote requests',
    detail:
      'Turn messy emails, texts, and intake notes into clean, consistent estimate drafts your team reviews and sends in minutes.',
    outcome: 'Quotes out the door the same day',
  },
  {
    id: 'file-auditing',
    title: 'Client file & folder auditing',
    detail:
      'Standardize scattered job folders, intake packets, and checklists so anyone in the office can find what is missing in seconds.',
    outcome: 'Clean records without evening catch-up',
  },
  {
    id: 'missed-call-textback',
    title: 'Missed-call text-back (respecting texting hours)',
    detail:
      'When hands are full with a customer, an automatic text checks in right away during allowed texting hours (8:30 AM–7:30 PM PT, inside Oregon HB 3865 limits).',
    outcome: 'Keep leads warm without daytime voice bots',
  },
  {
    id: 'invoices-job-notes',
    title: 'Invoice chasing & job notes',
    detail:
      'Turn quick voice memos or field notes into clean job summaries, handoff recaps, and polite payment reminders.',
    outcome: 'Cash collected faster with less office friction',
  },
  {
    id: 'google-reviews',
    title: 'Automated Google reviews',
    detail:
      'Trigger a simple 1-tap review invite after completed jobs and draft thoughtful, human-approved owner replies automatically.',
    outcome: 'Steady 5-star local proof every week',
  },
];

export const CORE_ENGINE_PRICING = {
  pilotFlat: 295,
  pilotMaxSeats: 3,
  buildPerSeat: 150,
  monthlyPerSeat: 50,
  seatExamples: [3, 5, 10, 20] as const,
  activeSeatDefinition: 'Active AI users only (office, sales, front desk). Field or non-AI staff are never charged.',
  monthlyIncludes: [
    'Ongoing workflow monitoring & reliability checks',
    'Prompt & workflow updates as AI tools evolve',
    'New-hire refreshers so habits actually stick',
    'Monthly check-ins with Kris to tune what saves the most time',
  ],
  clientAiLicenseNote:
    'Paid business AI software (~$20–$30/user/mo paid directly to Google, OpenAI, or Anthropic) stays billed directly to you so company data remains private and never trains public consumer models.',
} as const;

export const GROWTH_MULTIPLIERS: Record<'websiteHub' | 'socialReviews', GrowthMultiplier> = {
  websiteHub: {
    id: 'websiteHub',
    name: 'Website & Conversion Hub',
    setupFee: 750,
    monthlyRate: 149,
    summary:
      'A modern, mobile-fast SEO & AI-search-ready site plugged directly into your Core AI workflows — flat pricing with zero per-seat math.',
    highlights: [
      'Conversion-ready design connected to your Core lead & quote workflows',
      'Managed hosting, SSL security, and 24/7 uptime monitoring',
      'Minor text/photo edits handled for you without touching code',
      'Google Business Profile sync & clean local search structure',
    ],
    scaleNote: 'Large multi-location custom builds from $1,500+ setup / $249/mo.',
  },
  socialReviews: {
    id: 'socialReviews',
    name: 'Social Content & Google Reviews Engine',
    setupFee: 250,
    monthlyRate: 299,
    summary:
      'Turn real job photos and quick field notes into steady local visibility — zero double-charged lead messaging.',
    highlights: [
      '2–3 local posts per week crafted from your real job photos & notes',
      'Consistent Google Business Profile updates that signal local activity',
      'Automated post-job Google review requests',
      'Human-approved drafted replies to every incoming review',
    ],
    scaleNote: 'Higher-cadence publishing available at $499/mo flat.',
  },
};

export const FOUNDING_BUNDLE = {
  spotsTotal: 5,
  spotsOpen: 5,
  setupWaiver: 1000,
  monthlyDiscountRate: 0.15,
  otherSizesNote:
    'Other team sizes get the exact same Founding Partner deal: $1,000 in Website + Social setup waived and 15% off KCG monthly fees locked while active.',
  example5Person: {
    seats: 5,
    upfrontStandard: 1750,
    upfrontFounding: 750,
    upfrontSavings: 1000,
    afterPilotStandard: 1455,
    afterPilotFounding: 455,
    monthlyStandard: 698,
    monthlyFounding: 593,
    monthlySavings: 105,
  },
} as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'What happens during the $295 Core-Team Pilot?',
    answer:
      'We spend 2–3 hours with up to 3 active seats (office, sales, or front desk), online or on-site in Southern Oregon, build your #1 headache workflow live inside your own business tools, and run a 90-minute team walkthrough. If you expand to a full Core Engine build within 30 days, 100% of the $295 is credited toward your build.',
  },
  {
    question: 'How does the 30-Day Time-Saved Guarantee work?',
    answer:
      'Our guarantee is straightforward and fair: complete the 90-minute team walkthrough, provide agreed access to your tools, and use the built workflow for 14 days. If we miss the agreed time-saved target, we get a 7-day tune-up window to dial it in — and if it still falls short, we refund your $295 Pilot.',
  },
  {
    question: 'Who counts as an "active seat" for Core Engine pricing?',
    answer:
      'Only the people actively using AI workflows — typically office staff, sales, estimators, or front desk ($150/seat one-time build & training + $50/seat/mo ongoing support). Field crews or staff who do not use AI tools are never billed as seats.',
  },
  {
    question: 'How do you keep our company data private?',
    answer:
      'We never put sensitive business info into free consumer AI tools. Every team runs on client-owned paid business AI licenses (~$20–$30/user/mo paid directly to Google, OpenAI, or Anthropic) with training opt-out enabled, so your client files, quotes, and emails stay private and 100% under your control.',
  },
  {
    question: 'Do we need a new website to start, and do we own everything?',
    answer:
      'No — Core AI workflows work with whatever website and tools you already have. Website & Conversion Hub ($750 + $149/mo) and Social Content & Google Reviews Engine ($250 + $299/mo) are completely optional flat Growth Multipliers you can bolt on later. You always own 100% of your accounts, domain, data, and brand.',
  },
];

export const CONCIERGE_KNOWLEDGE_BASE = `
Business: KCG Consulting (Founder: Kris Greer, Central Point, Oregon — works with small businesses anywhere online, and in person in Southern Oregon).
Contact: Phone/Text (541) 414-5546 | Email Kris@kcgconsultingor.com | Web https://kcgconsultingor.com | @kcgconsultingor | Hours Mon to Fri, 8:30 AM to 6:00 PM PT.
Core Positioning: Close the Dabbling-to-Workflow Gap — plain-English AI workflow implementation, team training, and Operational & Lead Flow Audits for small businesses (2–20+ active seats). Ownership: You own 100% of your accounts, domain, data, and brand. Paid business AI licenses (~$20–$30/user/mo paid directly to Google, OpenAI, or Anthropic) keep company data private.
How It Works (3 Simple Steps):
1) Free 30-Min Discovery Coffee — spot your #1 workflow headache and review the tools you already pay for.
2) Core-Team Pilot — $295 flat upfront (up to 3 active seats): 2–3 hr working session (online, or on-site in Southern Oregon), #1 headache workflow built, 90-min team walkthrough, 100% credited toward your full build if you expand within 30 days. Backed by conditional 30-Day Time-Saved Guarantee (complete walkthrough, provide agreed access, use for 14 days; 7-day tune-up window before refund if agreed target isn't met).
3) Scale Only When It Pays Off — add active seats or optional flat Growth Multipliers one clean line item at a time.
Core Engine (AI Implementation & Team Training — active AI users only: office, sales, front desk):
- One-Time Build & Training: $150 per active seat (3 = $450 | 5 = $750 | 10 = $1,500 | 20 = $3,000).
- Monthly Support (Ongoing): $50 per active seat/mo (3 = $150/mo | 5 = $250/mo | 10 = $500/mo | 20 = $1,000/mo) — covers workflow monitoring, updates as AI tools evolve, new-hire refreshers, and monthly check-ins.
Optional Flat Growth Multipliers (zero per-seat math):
- Website & Conversion Hub: $750 one-time build + $149/mo flat (modern mobile-fast SEO/AI-search-ready site plugged into Core workflows, managed hosting/SSL/uptime, minor edits, Google Business Profile sync; large multi-location custom from $1,500+ / $249/mo).
- Social Content & Google Reviews Engine: $250 one-time setup + $299/mo flat (2–3 posts/wk from job photos/notes + GBP updates + automated review requests & drafted replies; higher cadence $499/mo).
Founding Partner — All-In Bundle (5 Spots Total):
- $1,000 setup waived (Website $750 + Social $250 waived) + 15% off KCG monthly fees locked while active.
- 5-Person Example: Upfront Standard $1,750 vs. Founding $750 (After $295 Pilot credit: Standard $1,455 vs. Founding $455 due). Monthly KCG Support: Standard $698/mo vs. Founding $593/mo (save $105/mo). Other team sizes get the exact same deal ($1,000 setup waived + 15% off monthly).
Referral Credit: Refer a business owner who books and pays for a $295 Pilot within 30 days and receive $100 off your next KCG monthly invoice.
Interactive AI Field Guide: https://ai-field-guide.kris24greer.workers.dev
`.trim();

export const CONCIERGE_STARTER_PROMPTS = [
  'How does the $295 Core-Team Pilot work?',
  'What does Core AI pricing look like for 5 seats?',
  'Tell me about the Founding All-In Bundle',
  'How do you keep our company data private?',
] as const;
