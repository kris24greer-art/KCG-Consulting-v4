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

test('DEMO_CATALOG registers 7 unique, non-duplicate fictional live demos with clean titles', () => {
  const expectedUrls = [
    'https://roofing-siding-tier-2-demo.kris24greer.workers.dev',
    'https://hair-salon-barber-demo.kris24greer.workers.dev',
    'https://tax-demo.kris24greer.workers.dev/',
    'https://insurance-demo.kris24greer.workers.dev',
    'https://apex-auto-demo-site.kris24greer.workers.dev/',
    'https://coffee-house-demo.kris24greer.workers.dev',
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
    assert.ok(!/Tier\s*[123]/i.test(demo.title), `Unexpected Tier label in ${demo.title}`);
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

test('getFeaturedDemos selects Roofing, Hair Salon & Barber, and Alder & Mercer CPAs', () => {
  const featured = getFeaturedDemos(DEMO_CATALOG, 3);
  assert.deepEqual(
    featured.map((d) => d.id),
    ['roofing-siding', 'hair-salon-barber', 'alder-mercer-cpa'],
  );
});

test('getCategoryPills puts All first followed by each field with accurate counts', () => {
  const pills = getCategoryPills(DEMO_CATALOG);
  assert.deepEqual(pills, [
    { label: 'All', count: 7 },
    { label: 'Roofing & Trades', count: 1 },
    { label: 'Salons & Barbers', count: 1 },
    { label: 'Tax & CPA', count: 1 },
    { label: 'Insurance', count: 1 },
    { label: 'Auto', count: 1 },
    { label: 'Coffee & Bakery', count: 2 },
  ]);
});

test('filterDemos filters cleanly by business field', () => {
  assert.equal(filterDemos(DEMO_CATALOG, 'All', 'all').length, 7);
  assert.equal(filterDemos(DEMO_CATALOG, 'Salons & Barbers', 'all').length, 1);
  assert.equal(filterDemos(DEMO_CATALOG, 'Coffee & Bakery', 'all').length, 2);
  assert.equal(filterDemos(DEMO_CATALOG, 'Tax & CPA', 'all').length, 1);
});

test('getAdjacentDemoId wraps cleanly forward and backward', () => {
  assert.equal(
    getAdjacentDemoId(DEMO_CATALOG, 'roofing-siding', 'next'),
    'hair-salon-barber',
  );
  assert.equal(
    getAdjacentDemoId(DEMO_CATALOG, 'roofing-siding', 'prev'),
    'bakery-pastry-shop',
  );
  assert.equal(
    getAdjacentDemoId(DEMO_CATALOG, 'bakery-pastry-shop', 'next'),
    'roofing-siding',
  );
});

test('isDemosRoute detects #/demos and /demos without false positives on #demos anchor', () => {
  assert.equal(isDemosRoute({ pathname: '/', hash: '#/demos' }), true);
  assert.equal(isDemosRoute({ pathname: '/demos', hash: '' }), true);
  assert.equal(isDemosRoute({ pathname: '/demos/', hash: '' }), true);
  assert.equal(isDemosRoute({ pathname: '/', hash: '#demos' }), false);
  assert.equal(isDemosRoute({ pathname: '/', hash: '' }), false);
});
