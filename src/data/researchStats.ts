export interface ResearchCitation {
  label: string;
  url: string;
}

export interface ResearchStatCard {
  id: 'st-louis-fed' | 'us-chamber' | 'salesforce-smb' | 'lead-response';
  figure: string;
  percentValue: number;
  decimals?: number;
  accent: 'bronze' | 'slate';
  headline: string;
  detail: string;
  supportingMetrics: { value: string; label: string }[];
  localTakeaway: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface ResearchHighlight {
  id: string;
  figure: string;
  label: string;
  title: string;
  summary: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface MissedCallStep {
  id: string;
  elapsedSeconds: number;
  timestampLabel: string;
  channel: 'phone' | 'sms' | 'intake' | 'owner';
  sender: 'Caller' | 'KCG Auto-Reply' | 'System';
  title: string;
  message: string;
  detail: string;
  accent: 'bronze' | 'slate';
}

export interface MissedCallScenario {
  businessName: string;
  city: string;
  callerName: string;
  callerNumberLabel: string;
  serviceNeeded: string;
  headline: string;
  subheadline: string;
  closingNote: string;
  steps: MissedCallStep[];
}

/**
 * Primary 4 cited 2025-2026 research stat cards.
 * Figures, headlines, details, and URLs copied verbatim from
 * AI-Field-Guide/src/data/fieldGuideContent.ts.
 */
export const RESEARCH_STAT_CARDS: ResearchStatCard[] = [
  {
    id: 'st-louis-fed',
    figure: '39.2%',
    percentValue: 39.2,
    decimals: 1,
    accent: 'slate',
    headline: 'of U.S. workers used generative AI by Q2 2026',
    detail:
      'Workers report a 33% productivity boost per AI-assisted hour, and 33.5% of daily users save 4+ hours every week.',
    supportingMetrics: [
      { value: '33%', label: 'Productivity boost per AI-assisted hour' },
      { value: '33.5%', label: 'Of daily users save 4+ hrs every week' },
    ],
    localTakeaway:
      'In the Rogue Valley, reclaiming 4+ hours a week means sending estimates the same day instead of catching up Sunday night.',
    sourceLabel: 'Federal Reserve Bank of St. Louis (FRED)',
    sourceUrl: 'https://fred.stlouisfed.org/blog/2026/08/does-generative-ai-save-time-at-work',
  },
  {
    id: 'us-chamber',
    figure: '58%',
    percentValue: 58,
    accent: 'bronze',
    headline: 'of U.S. small businesses already use generative AI',
    detail:
      'Rather than shrinking headcount, 82% of AI-adopting small businesses grew their workforce as capacity expanded.',
    supportingMetrics: [
      { value: '82%', label: 'Of adopters grew their workforce' },
    ],
    localTakeaway:
      'Local crews are not replacing good tradespeople—they are clearing office bottlenecks so the same shop takes on more profitable jobs.',
    sourceLabel: 'U.S. Chamber of Commerce',
    sourceUrl:
      'https://www.uschamber.com/technology/empowering-small-business-the-impact-of-technology-on-u-s-small-business',
  },
  {
    id: 'salesforce-smb',
    figure: '85%',
    percentValue: 85,
    accent: 'bronze',
    headline: 'of SMB leaders say AI is critical to staying competitive',
    detail:
      'Yet 54% lack in-house expertise to roll it out cleanly and juggle an average of 10 disconnected apps.',
    supportingMetrics: [
      { value: '54%', label: 'Lack in-house rollout expertise' },
      { value: '10 apps', label: 'Disconnected SMB average' },
      { value: '91%', label: 'AI users report revenue lift' },
      { value: '70%', label: 'See value within 60 days' },
    ],
    localTakeaway:
      'You do not need ten shiny apps—just a calm, private setup wired into how your Southern Oregon team already quotes and schedules.',
    sourceLabel: 'Salesforce SMB Trends (2025–2026)',
    sourceUrl: 'https://www.salesforce.com/blog/small-business/tech-trends-for-startups/',
  },
  {
    id: 'lead-response',
    figure: '56%',
    percentValue: 56,
    accent: 'slate',
    headline: 'of local business phone calls are answered live',
    detail:
      '78% of callers move on after an unanswered call, and the average web lead waits 42 hours for a reply.',
    supportingMetrics: [
      { value: '78%', label: 'Callers move on after missed call' },
      { value: '42 hrs', label: 'Average web lead reply time' },
    ],
    localTakeaway:
      'When a Medford or Grants Pass homeowner requests a quote while you are on a job site, replying in seconds instead of 42 hours wins the job.',
    sourceLabel: 'HBR / MIT / Vendasta Lead Response',
    sourceUrl: 'https://www.vendasta.com/blog/lead-response-time/',
  },
];

/**
 * Additional peer-reviewed & institutional findings from AI-Field-Guide/src/data/fieldGuideContent.ts.
 */
export const ADDITIONAL_RESEARCH_HIGHLIGHTS: ResearchHighlight[] = [
  {
    id: 'stanford-mit-nber',
    figure: '+34%',
    label: 'Newer-staff productivity gain (+14% overall team lift)',
    title: 'Stanford / MIT · NBER WP 31161',
    summary:
      'A study of 5,179 real workers found AI transfers top-performer know-how directly to everyday staff—helping 2-month hires match 6-month veterans.',
    sourceLabel: 'Stanford / MIT · Quarterly Journal of Economics (NBER WP 31161)',
    sourceUrl: 'https://www.nber.org/papers/w31161',
  },
  {
    id: 'mit-science-2023',
    figure: '40% faster',
    label: 'Drafting speed (+18% measured quality)',
    title: 'MIT · Science (2023)',
    summary:
      'Controlled writing experiments show everyday proposals, follow-up emails, and SOP drafting deliver the fastest practical time savings.',
    sourceLabel: 'MIT · Science (2023) Writing & Productivity Study',
    sourceUrl:
      'https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714',
  },
  {
    id: 'hbs-bcg-2026',
    figure: 'The Jagged Frontier',
    label: 'Guardrails separate accurate help from guesswork',
    title: 'HBS / BCG · Organization Science (2026)',
    summary:
      'AI boosts accuracy inside defined workflows, and degrades output when teams guess without clear "use here / don\'t use here" guardrails.',
    sourceLabel: 'Harvard Business School / BCG · Organization Science (2026)',
    sourceUrl: 'https://pubsonline.informs.org/doi/10.1287/orsc.2025.21838',
  },
];

/**
 * Canonical 7 clickable source citations copied verbatim from
 * AI-Field-Guide/src/data/fieldGuideContent.ts.
 */
export const ALL_RESEARCH_CITATIONS: ResearchCitation[] = [
  {
    label: 'Stanford / MIT · Quarterly Journal of Economics (NBER WP 31161)',
    url: 'https://www.nber.org/papers/w31161',
  },
  {
    label: 'MIT · Science (2023) Writing & Productivity Study',
    url: 'https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714',
  },
  {
    label: 'Harvard Business School / BCG · Organization Science (2026)',
    url: 'https://pubsonline.informs.org/doi/10.1287/orsc.2025.21838',
  },
  {
    label: 'Federal Reserve Bank of St. Louis (FRED, 2026)',
    url: 'https://fred.stlouisfed.org/blog/2026/08/does-generative-ai-save-time-at-work',
  },
  {
    label: 'Salesforce SMB Trends (2025–2026)',
    url: 'https://www.salesforce.com/blog/small-business/tech-trends-for-startups/',
  },
  {
    label: 'U.S. Chamber of Commerce · Small Business Technology',
    url: 'https://www.uschamber.com/technology/empowering-small-business-the-impact-of-technology-on-u-s-small-business',
  },
  {
    label: 'Harvard Business Review / MIT Lead Response Research',
    url: 'https://www.vendasta.com/blog/lead-response-time/',
  },
];

/**
 * Realistic Southern Oregon local trade/service 60-second missed-call text-back
 * interactive preview scenario. Grounded in plain-English real operations — zero hype,
 * zero fabricated projections.
 */
export const MISSED_CALL_PREVIEW_SCENARIO: MissedCallScenario = {
  businessName: 'Applegate Ridge Plumbing',
  city: 'Medford & Central Point, OR',
  callerName: 'Dave K.',
  callerNumberLabel: '(541) 555-0194',
  serviceNeeded: 'Water heater leak in garage',
  headline: 'Watch a missed call stay booked in 60 seconds.',
  subheadline:
    'No daytime voice robot and no caller hanging up to dial the next listing on Google. Just an immediate, plain-English text while your crew finishes the job in front of them.',
  closingNote:
    'Every real reply stays under your own phone number and drops straight into your lead queue so a human takes over the moment you step off the ladder.',
  steps: [
    {
      id: 'ring-missed',
      elapsedSeconds: 0,
      timestampLabel: '0:00',
      channel: 'phone',
      sender: 'Caller',
      title: 'Incoming job call missed on-site',
      message: 'Homeowner calls from East Medford while your truck is parked at another install.',
      detail: 'Rings out to voicemail — where 78% of local callers normally hang up and call the next shop.',
      accent: 'slate',
    },
    {
      id: 'auto-text',
      elapsedSeconds: 18,
      timestampLabel: '0:18',
      channel: 'sms',
      sender: 'KCG Auto-Reply',
      title: 'Instant plain-English text sent',
      message:
        'Hi, this is Applegate Ridge Plumbing — sorry we missed your call! We are on a job right now. What can we help with today, and what town are you in? Reply with a photo if you have one.',
      detail: 'Sent automatically from your local 541 number within seconds of the missed call.',
      accent: 'bronze',
    },
    {
      id: 'caller-reply',
      elapsedSeconds: 41,
      timestampLabel: '0:41',
      channel: 'intake',
      sender: 'Caller',
      title: 'Homeowner replies with job details',
      message:
        'Water heater is dripping from the bottom valve in Central Point. Hoping someone can look at it today or tomorrow morning.',
      detail: 'Photo, address area, and urgency captured in the same SMS thread — no web form friction.',
      accent: 'slate',
    },
    {
      id: 'owner-handoff',
      elapsedSeconds: 60,
      timestampLabel: '1:00',
      channel: 'owner',
      sender: 'System',
      title: 'Queued for clean human handoff',
      message:
        'Lead summary sent to your phone: Dave K. · Central Point · Water heater valve drip · Photo attached. Tap to reply or call back directly.',
      detail: 'Caller stops dialing competitors. You step in directly between jobs with full context.',
      accent: 'bronze',
    },
  ],
};
