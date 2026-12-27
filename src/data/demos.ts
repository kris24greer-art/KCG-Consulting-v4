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

/**
 * Curated, non-duplicate fictional Website & Conversion Hub examples.
 * Strictly fictional brands only — zero legacy starters, zero duplicate variants.
 */
export const DEMO_CATALOG: DemoItem[] = [
  {
    id: 'roofing-siding',
    title: 'Roofing & Siding',
    category: 'Roofing & Trades',
    tier: 'Tier 2 Growth',
    url: 'https://roofing-siding-tier-2-demo.kris24greer.workers.dev',
    tagline:
      'Conversion-focused exterior contractor hub featuring storm prep, before/after proof, and instant lead reply.',
    highlights: [
      'Interactive before/after roof slider',
      'Instant Lead Reply & Missed-Call Text-Back flow',
      'Photo upload & storm inspection checklist',
    ],
    previewImage: '/images/demos/roofing-siding-tier-2.webp',
    featured: true,
  },
  {
    id: 'hair-salon-barber',
    title: 'Hair Salon & Barber',
    category: 'Salons & Barbers',
    tier: 'Tier 2 Growth',
    url: 'https://hair-salon-barber-demo.kris24greer.workers.dev',
    tagline:
      'Editorial salon and barbershop hub that plugs cleanly into existing booking tools.',
    highlights: [
      'Switchable salon & barber experience',
      'Square, Vagaro, or GlossGenius booking connection',
      'WebP-optimized lookbook',
    ],
    previewImage: '/images/demos/hair-salon-barber-tier-2.webp',
    featured: true,
  },
  {
    id: 'alder-mercer-cpa',
    title: 'Alder & Mercer CPAs',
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
  {
    id: 'apex-auto-ceramic',
    title: 'Apex Auto & Ceramic Studio',
    category: 'Auto',
    tier: 'Tier 2 Growth',
    url: 'https://apex-auto-demo-site.kris24greer.workers.dev/',
    tagline:
      'Architectural detailing and ceramic studio hub with package selector and live booking flow.',
    highlights: [
      'Ceramic coating & PPF package comparison',
      'Visual before/after paint correction proof',
      'Fast vehicle quote intake for shop bays',
    ],
    previewImage: '/images/demos/apex-auto-ceramic.webp',
  },
  {
    id: 'cedarline-coffee-house',
    title: 'Cedarline Coffee House',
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
