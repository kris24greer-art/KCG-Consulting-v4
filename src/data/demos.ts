export type DemoTier = 'Tier 1 Essential' | 'Tier 2 Growth' | 'Tier 3 Authority';

export interface DemoItem {
  id: string;
  title: string;
  category: string;
  tier: DemoTier;
  url: string;
  tagline: string;
  highlights: [string, string, string];
  previewImage?: string;
  featured?: boolean;
}

export const DEMO_CATALOG: DemoItem[] = [
  // Roofing & Exterior Trades
  {
    id: 'roofing-siding-tier-1',
    title: 'Roofing & Siding — Tier 1 Essential',
    category: 'Roofing & Trades',
    tier: 'Tier 1 Essential',
    url: 'https://roofing-siding-tier-1-demo.kris24greer.workers.dev',
    tagline:
      'Clean, mobile-fast starter site built to convert local homeowners with zero clutter.',
    highlights: [
      'Branded header & SVG tab icon',
      'Mobile-ready service overview & estimate form',
      'WCAG AA contrast & Oregon privacy modals',
    ],
    previewImage: '/images/demos/roofing-siding-tier-1.webp',
  },
  {
    id: 'roofing-siding-tier-2',
    title: 'Roofing & Siding — Tier 2 Growth',
    category: 'Roofing & Trades',
    tier: 'Tier 2 Growth',
    url: 'https://roofing-siding-tier-2-demo.kris24greer.workers.dev',
    tagline:
      'Full conversion build featuring storm prep, before/after proof, and instant lead reply.',
    highlights: [
      'Interactive before/after roof slider',
      'Instant Lead Reply & Missed-Call Text-Back preview',
      'Photo upload & storm inspection checklist',
    ],
    previewImage: '/images/demos/roofing-siding-tier-2.webp',
    featured: true,
  },

  // Salons & Barbers
  {
    id: 'mobile-hair-salon-tier-1',
    title: 'Mobile Hair Salon — Tier 1 Essential',
    category: 'Salons & Barbers',
    tier: 'Tier 1 Essential',
    url: 'https://mobile-hair-salon-tier-1-demo.kris24greer.workers.dev',
    tagline:
      'Solo and mobile hair stylist site with categorized services, lookbook, and open availability.',
    highlights: [
      'Cuts, color, styling & mobile bridal menu',
      'Interactive availability calendar preview',
      'Service area details & booking FAQ',
    ],
    previewImage: '/images/demos/mobile-hair-salon-tier-1.webp',
  },
  {
    id: 'hair-salon-barber-tier-2',
    title: 'Hair Salon & Barber — Tier 2 Growth',
    category: 'Salons & Barbers',
    tier: 'Tier 2 Growth',
    url: 'https://hair-salon-barber-demo.kris24greer.workers.dev',
    tagline:
      'Editorial salon and barbershop build that connects cleanly to existing booking tools.',
    highlights: [
      'Switchable salon & barber modes',
      'Square, Vagaro, or GlossGenius booking callout',
      'WebP-optimized lookbook',
    ],
    previewImage: '/images/demos/hair-salon-barber-tier-2.webp',
    featured: true,
  },

  // Tax & Accounting
  {
    id: 'alder-mercer-cpa-tier-1',
    title: 'Alder & Mercer CPAs — Tier 1',
    category: 'Tax & CPA',
    tier: 'Tier 1 Essential',
    url: 'https://tax-demo---tier-1.kris24greer.workers.dev/',
    tagline:
      'Trust-first starter website for solo CPAs and local tax practices with clear fee guides.',
    highlights: [
      'Clean service breakdown for individuals & small businesses',
      'Mobile-ready consultation intake form',
      'Calm editorial typography built for credibility',
    ],
    previewImage: '/images/demos/alder-mercer-cpa-tier-1.webp',
  },
  {
    id: 'alder-mercer-cpa-tier-2',
    title: 'Alder & Mercer CPAs — Tier 2',
    category: 'Tax & CPA',
    tier: 'Tier 2 Growth',
    url: 'https://tax-demo.kris24greer.workers.dev/',
    tagline:
      'Editorial advisory practice with transparent fee schedules and an interactive client portal.',
    highlights: [
      'Transparent tax & advisory fee estimator',
      'Interactive client portal & document checklist',
      'Automated consultation follow-up workflow',
    ],
    previewImage: '/images/demos/alder-mercer-cpa-tier-2.webp',
    featured: true,
  },

  // Insurance
  {
    id: 'cedar-ridge-insurance',
    title: 'Cedar Ridge Insurance Group',
    category: 'Insurance',
    tier: 'Tier 2 Growth',
    url: 'https://insurance-demo.kris24greer.workers.dev',
    tagline:
      'Multi-carrier independent agency site with carrier search, rapid SR-22 intake, and quote capture.',
    highlights: [
      'Searchable carrier directory & coverage guides',
      'Fast auto, home, commercial & SR-22 intake',
      'Light and dark editorial theme support',
    ],
    previewImage: '/images/demos/cedar-ridge-insurance.webp',
  },

  // Auto Detailing
  {
    id: 'apex-auto-ceramic',
    title: 'Apex Auto & Ceramic Studio',
    category: 'Auto',
    tier: 'Tier 2 Growth',
    url: 'https://apex-auto-demo-site.kris24greer.workers.dev/',
    tagline:
      'Architectural detailing and ceramic studio build with package selector and live booking flow.',
    highlights: [
      'Ceramic coating & PPF package comparison',
      'Visual before/after paint correction proof',
      'Fast vehicle quote intake for shop bays',
    ],
    previewImage: '/images/demos/apex-auto-ceramic.webp',
  },

  // Coffee & Bakery
  {
    id: 'cedarline-coffee-house',
    title: 'Cedarline Coffee — Cafe & Coffee House',
    category: 'Coffee & Bakery',
    tier: 'Tier 2 Growth',
    url: 'https://coffee-house-demo.kris24greer.workers.dev',
    tagline:
      'Warm neighborhood coffee house site with seasonal drink menu, hours, and mobile ordering.',
    highlights: [
      'Full cafe menu with seasonal pours',
      'Mobile-first hours, location & quick directions',
      'Warm editorial photography & brand storytelling',
    ],
    previewImage: '/images/demos/cedarline-coffee-house.webp',
  },
  {
    id: 'cedarline-coffee-stand',
    title: 'Cedarline Coffee — Drive-Thru / Espresso Stand',
    category: 'Coffee & Bakery',
    tier: 'Tier 2 Growth',
    url: 'https://coffee-house-demo.kris24greer.workers.dev/?mode=stand',
    tagline:
      'Fast-loading drive-thru espresso stand layout tailored for quick commuter drink orders.',
    highlights: [
      'Drive-thru menu built for quick phone scanning',
      'Daily specials & flavor add-on highlights',
      'One-tap directions and morning rush hours',
    ],
    previewImage: '/images/demos/cedarline-coffee-stand.webp',
  },
  {
    id: 'cedarline-coffee-roastery',
    title: 'Cedarline Coffee — Coffee Roastery',
    category: 'Coffee & Bakery',
    tier: 'Tier 2 Growth',
    url: 'https://coffee-house-demo.kris24greer.workers.dev/?mode=roastery',
    tagline:
      'Small-batch roastery storefront featuring roast profiles, bean origins, and wholesale inquiry.',
    highlights: [
      'Interactive roast profile & tasting notes',
      'Bag ordering & subscription callouts',
      'Local cafe & wholesale account inquiry flow',
    ],
    previewImage: '/images/demos/cedarline-coffee-roastery.webp',
  },
  {
    id: 'bakery-pastry-shop',
    title: 'Bakery & Pastry Shop',
    category: 'Coffee & Bakery',
    tier: 'Tier 2 Growth',
    url: 'https://bakery-demo.kris24greer.workers.dev',
    tagline:
      'Artisan bakery and pastry showcase with daily bake schedule and custom order requests.',
    highlights: [
      'Daily pastry & sourdough bake showcase',
      'Custom cake & catering inquiry form',
      'Fast mobile menu with pickup hours',
    ],
    previewImage: '/images/demos/bakery-pastry-shop.webp',
  },
];

/*
===============================================================================
HOW TO ADD A NEW LIVE DEMO (PASTE ONE OBJECT — ZERO JSX CHANGES)
-------------------------------------------------------------------------------
Paste inside DEMO_CATALOG above. Category pills, totals, and the Live Preview
modal update automatically.

  {
    id: 'your-demo-slug',
    title: 'Business Name — Tier 2 Growth',
    category: 'HVAC & Plumbing',          // Adds a category button automatically
    tier: 'Tier 2 Growth',                // 'Tier 1 Essential' | 'Tier 2 Growth'
    url: 'https://your-demo.kris24greer.workers.dev',
    tagline: 'One concise sentence explaining who this template is built for.',
    highlights: [
      'First key feature',
      'Second key feature',
      'Third key feature',
    ],
    previewImage: '/images/demos/your-demo-slug.webp', // Optional WebP landing page
    // featured: true,                    // Optional: feature in the 3 homepage cards
  },
===============================================================================
*/
