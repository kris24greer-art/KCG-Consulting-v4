import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_CATALOG } from '../data/demos';
import {
  filterDemos,
  getAdjacentDemoId,
  getCategoryPills,
  getFeaturedDemos,
  isDemosRoute,
} from './demoCatalog';

test('DEMO_CATALOG registers every provided live demo URL exactly as written', () => {
  const expectedUrls = [
    'https://roofing-siding-tier-1-demo.kris24greer.workers.dev',
    'https://roofing-siding-tier-2-demo.kris24greer.workers.dev',
    'https://mobile-hair-salon-tier-1-demo.kris24greer.workers.dev',
    'https://hair-salon-barber-demo.kris24greer.workers.dev',
    'https://tax-demo---tier-1.kris24greer.workers.dev/',
    'https://tax-demo.kris24greer.workers.dev/',
    'https://insurance-demo.kris24greer.workers.dev',
    'https://apex-auto-demo-site.kris24greer.workers.dev/',
    'https://coffee-house-demo.kris24greer.workers.dev',
    'https://coffee-house-demo.kris24greer.workers.dev/?mode=stand',
    'https://coffee-house-demo.kris24greer.workers.dev/?mode=roastery',
    'https://bakery-demo.kris24greer.workers.dev',
  ];

  assert.equal(DEMO_CATALOG.length, expectedUrls.length);
  assert.deepEqual(
    DEMO_CATALOG.map((demo) => demo.url),
    expectedUrls,
  );

  for (const demo of DEMO_CATALOG) {
    assert.ok(demo.id.length > 0);
    assert.ok(demo.title.length > 0);
    assert.ok(demo.category.length > 0);
    assert.ok(demo.tagline.length > 0);
    assert.equal(demo.highlights.length, 3);
    assert.ok(
      demo.previewImage?.startsWith('/images/demos/') &&
        demo.previewImage.endsWith('.webp'),
      `Expected WebP previewImage for ${demo.id}`,
    );
  }
});

test('getFeaturedDemos selects Roofing Tier 2, Hair Salon & Barber Tier 2, and Alder & Mercer CPAs Tier 2', () => {
  const featured = getFeaturedDemos(DEMO_CATALOG, 3);
  assert.deepEqual(
    featured.map((d) => d.id),
    ['roofing-siding-tier-2', 'hair-salon-barber-tier-2', 'alder-mercer-cpa-tier-2'],
  );
});

test('getCategoryPills puts All first followed by each field with accurate counts', () => {
  const pills = getCategoryPills(DEMO_CATALOG);
  assert.deepEqual(pills, [
    { label: 'All', count: 12 },
    { label: 'Roofing & Trades', count: 2 },
    { label: 'Salons & Barbers', count: 2 },
    { label: 'Tax & CPA', count: 2 },
    { label: 'Insurance', count: 1 },
    { label: 'Auto', count: 1 },
    { label: 'Coffee & Bakery', count: 4 },
  ]);
});

test('filterDemos filters cleanly by field and Tier 1, 2, or 3', () => {
  assert.equal(filterDemos(DEMO_CATALOG, 'All', 'all').length, 12);
  assert.equal(filterDemos(DEMO_CATALOG, 'All', '1').length, 3);
  assert.equal(filterDemos(DEMO_CATALOG, 'All', '2').length, 9);
  assert.equal(filterDemos(DEMO_CATALOG, 'All', '3').length, 0);
  assert.equal(filterDemos(DEMO_CATALOG, 'Salons & Barbers', '1').length, 1);
  assert.equal(filterDemos(DEMO_CATALOG, 'Salons & Barbers', '2').length, 1);
  assert.equal(filterDemos(DEMO_CATALOG, 'Coffee & Bakery', 'all').length, 4);
  assert.equal(filterDemos(DEMO_CATALOG, 'Tax & CPA', '1').length, 1);
});

test('getAdjacentDemoId wraps cleanly forward and backward', () => {
  assert.equal(
    getAdjacentDemoId(DEMO_CATALOG, 'roofing-siding-tier-1', 'next'),
    'roofing-siding-tier-2',
  );
  assert.equal(
    getAdjacentDemoId(DEMO_CATALOG, 'roofing-siding-tier-1', 'prev'),
    'bakery-pastry-shop',
  );
  assert.equal(
    getAdjacentDemoId(DEMO_CATALOG, 'bakery-pastry-shop', 'next'),
    'roofing-siding-tier-1',
  );
});

test('isDemosRoute detects #/demos and /demos without false positives on #demos anchor', () => {
  assert.equal(isDemosRoute({ pathname: '/', hash: '#/demos' }), true);
  assert.equal(isDemosRoute({ pathname: '/demos', hash: '' }), true);
  assert.equal(isDemosRoute({ pathname: '/demos/', hash: '' }), true);
  assert.equal(isDemosRoute({ pathname: '/', hash: '#demos' }), false);
  assert.equal(isDemosRoute({ pathname: '/', hash: '' }), false);
});
