import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePlanSelection,
  formatBusinessName,
  formatPhoneInput,
  getFallbackConciergeReply,
} from './siteLogic';
import {
  AI_TRAINING_TIERS,
  BEFORE_AFTER_CASES,
  CORE_TIERS,
  FAQ_ITEMS,
  HERO_PROOF_ITEMS,
  INSTANT_LEAD_STEPS,
  LIVE_DEMO_BUILDS,
  NAV_LINKS,
  OPERATIONS_AUTOPILOT_ADDON,
  SITE_CONFIG,
  TIER3_OVERHAUL,
} from '../data/kcgSiteData';

test('formatPhoneInput formats partial and complete US phone numbers cleanly', () => {
  assert.equal(formatPhoneInput('541'), '541');
  assert.equal(formatPhoneInput('541414'), '(541) 414');
  assert.equal(formatPhoneInput('5414145546'), '(541) 414-5546');
  assert.equal(formatPhoneInput('(541) 555-0192 ext 99'), '(541) 555-0192');
});

test('calculatePlanSelection computes Tier 1 Essential Website Founding pricing and $800 savings accurately', () => {
  const result = calculatePlanSelection('tier1', {
    operationsAutopilot: false,
  });
  assert.equal(CORE_TIERS.tier1.standardSetup, 1295);
  assert.equal(result.setupTotal, 495);
  assert.equal(result.setupSavings, 800);
  assert.equal(result.monthlyTotal, 149);
  assert.equal(result.contract6MoValue, 495 + 149 * 6);
  assert.equal(result.label, 'Tier 1: Essential Website');
});

test('calculatePlanSelection computes Tier 2 + Operations Autopilot = $1,495 Founding setup and $498/mo', () => {
  const result = calculatePlanSelection('tier2', {
    operationsAutopilot: true,
  });
  assert.equal(CORE_TIERS.tier2.standardSetup, 1995);
  assert.equal(result.setupTotal, 1495);
  assert.equal(result.setupSavings, 1000);
  assert.equal(result.monthlyTotal, 498);
  assert.equal(result.contract6MoValue, 1495 + 498 * 6);
  assert.equal(result.label, 'Tier 2: Growth & Lead-Capture + Operations Autopilot');
  assert.equal(OPERATIONS_AUTOPILOT_ADDON.setupFee, 500);
  assert.equal(OPERATIONS_AUTOPILOT_ADDON.monthlyRate, 149);
  assert.equal(
    TIER3_OVERHAUL.standardSetupStart - TIER3_OVERHAUL.foundingSetupStart,
    1000,
  );
});

test('formatBusinessName strips trailing dots and falls back cleanly', () => {
  assert.equal(
    formatBusinessName('  Rogue Valley Plumbing... ', 'Fallback'),
    'Rogue Valley Plumbing',
  );
  assert.equal(
    formatBusinessName('   ', 'Table Rock Heating & Cooling'),
    'Table Rock Heating & Cooling',
  );
});

test('getFallbackConciergeReply handles AI training, founding pricing, launch, ownership, and Instant Lead Reply', () => {
  assert.match(
    getFallbackConciergeReply('Tell me about AI Team Training'),
    /\$750.*\$199\/mo/,
  );
  assert.match(
    getFallbackConciergeReply('Tell me about Founding Partner pricing and Operations Autopilot'),
    /Operations Autopilot.*\$1,495/,
  );
  assert.match(
    getFallbackConciergeReply('How fast can we launch live?'),
    /5 to 7 business days/,
  );
  assert.match(
    getFallbackConciergeReply('Do I own my domain or buyout code?'),
    /\$1,750.*\$0 after 24 months/,
  );
  assert.match(
    getFallbackConciergeReply('How does Instant Lead Reply work?'),
    /Instant Lead Reply/i,
  );
  assert.match(getFallbackConciergeReply('Hello there'), /\(541\) 414-5546/);
});

test('flagship data integrity: nav links, hero metrics, 4 micro-steps, 3 fictional builds, AI training tiers, and 5 FAQs', () => {
  assert.deepEqual(
    NAV_LINKS.map((l) => l.label),
    ['Capabilities', 'Work', 'Pricing', 'AI Guide', 'About'],
  );
  assert.equal(HERO_PROOF_ITEMS.length, 3);
  assert.equal(INSTANT_LEAD_STEPS.length, 4);
  assert.equal(BEFORE_AFTER_CASES.length, 2);
  assert.equal(LIVE_DEMO_BUILDS.length, 3);
  assert.deepEqual(
    LIVE_DEMO_BUILDS.map((b) => b.title),
    ['Apex Motorworks', 'Alder & Mercer CPAs', 'Cascade Valley Insurance'],
  );
  assert.equal(AI_TRAINING_TIERS.length, 3);
  assert.equal(FAQ_ITEMS.length, 5);
  assert.equal(
    SITE_CONFIG.aiFieldGuideUrl,
    'https://ai-field-guide.kris24greer.workers.dev',
  );
});
