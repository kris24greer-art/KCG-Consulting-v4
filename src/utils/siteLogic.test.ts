import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculatePlanSelection,
  formatBusinessName,
  formatPhoneInput,
  getFallbackConciergeReply,
} from './siteLogic';
import {
  BEFORE_AFTER_CASES,
  CORE_TIERS,
  CUSTOMER_LOSS_STATS,
  FAQ_ITEMS,
  LIVE_DEMO_BUILDS,
  NAV_LINKS,
  OPTIONAL_ADD_ONS,
  RESPONSE_AGENT_BENEFITS,
  RESPONSE_AGENT_STEPS,
  TIER3_OVERHAUL,
  WEB_DESIGN_PROFIT_STATS,
} from '../data/kcgSiteData';

test('formatPhoneInput formats partial and complete US phone numbers cleanly', () => {
  assert.equal(formatPhoneInput('541'), '541');
  assert.equal(formatPhoneInput('541414'), '(541) 414');
  assert.equal(formatPhoneInput('5414145546'), '(541) 414-5546');
  assert.equal(formatPhoneInput('(541) 555-0192 ext 99'), '(541) 555-0192');
});

test('calculatePlanSelection computes Tier 1 Essential Website Founding pricing and $800 savings accurately', () => {
  const result = calculatePlanSelection('tier1', {
    aiConcierge: false,
    crmHub: false,
  });
  assert.equal(CORE_TIERS.tier1.standardSetup, 1295);
  assert.equal(result.setupTotal, 495);
  assert.equal(result.setupSavings, 800);
  assert.equal(result.monthlyTotal, 149);
  assert.equal(result.contract6MoValue, 495 + 149 * 6);
  assert.equal(result.label, 'Tier 1: Essential Website');
});

test('calculatePlanSelection computes Tier 2 Growth & Lead-Capture with single add-on accurately', () => {
  const result = calculatePlanSelection('tier2', {
    aiConcierge: true,
    crmHub: false,
  });
  assert.equal(CORE_TIERS.tier2.standardSetup, 1995);
  assert.equal(result.setupTotal, 1395);
  assert.equal(result.setupSavings, 1000);
  assert.equal(result.monthlyTotal, 448);
  assert.equal(result.label, 'Tier 2: Growth & Lead-Capture + 24/7 AI Receptionist');
});

test('calculatePlanSelection sums Tier 2 and both optional add-ons cleanly without Smart Bundle override', () => {
  const result = calculatePlanSelection('tier2', {
    aiConcierge: true,
    crmHub: true,
  });
  assert.equal(result.setupTotal, 995 + 400 + 500);
  assert.equal(result.setupSavings, 1000);
  assert.equal(result.monthlyTotal, 349 + 99 + 149);
  assert.equal(result.contract6MoValue, 1895 + 597 * 6);
  assert.equal(
    result.label,
    'Tier 2: Growth & Lead-Capture + 24/7 AI Receptionist + Lead Pipeline & Two-Way Inbox',
  );
  assert.equal(TIER3_OVERHAUL.standardSetupStart - TIER3_OVERHAUL.foundingSetupStart, 1000);
  assert.equal(OPTIONAL_ADD_ONS.aiConcierge.setupFee, 400);
  assert.equal(OPTIONAL_ADD_ONS.crmHub.setupFee, 500);
  assert.equal(OPTIONAL_ADD_ONS.crmHub.name, 'Lead Pipeline & Two-Way Inbox');
});

test('formatBusinessName strips trailing dots and falls back cleanly', () => {
  assert.equal(formatBusinessName('  Rogue Valley Plumbing... ', 'Fallback'), 'Rogue Valley Plumbing');
  assert.equal(formatBusinessName('   ', 'Table Rock Heating & Cooling'), 'Table Rock Heating & Cooling');
});

test('getFallbackConciergeReply handles founding pricing, launch, ownership, instant lead reply, and general questions', () => {
  assert.match(getFallbackConciergeReply('Tell me about the Founding Partner pricing'), /Lead Pipeline & Two-Way Inbox/);
  assert.match(getFallbackConciergeReply('How fast can we launch live?'), /5 to 7 business days/);
  assert.match(getFallbackConciergeReply('Do I own my domain or can I cancel?'), /100% of your domain/);
  assert.match(getFallbackConciergeReply('How does Instant Lead Reply work?'), /Instant Lead Reply/i);
  assert.match(getFallbackConciergeReply('Hello there'), /\(541\) 414-5546/);
});

test('live demo builds include updated coffee and insurance demos and published research citations', () => {
  assert.equal(BEFORE_AFTER_CASES.length, 2);
  assert.equal(LIVE_DEMO_BUILDS.length, 3);
  assert.equal(FAQ_ITEMS.length, 4);

  const urls = LIVE_DEMO_BUILDS.map((b) => b.url);
  assert.ok(urls.includes('https://coffee-house-demo.kris24greer.workers.dev/'));
  assert.ok(urls.includes('https://insurance-demo.kris24greer.workers.dev/'));
  assert.ok(!urls.some((u) => u.includes('apex-auto')));
  assert.ok(!NAV_LINKS.some((l) => String(l.href) === '#demo'));
  assert.equal(CUSTOMER_LOSS_STATS.length, 4);
  assert.equal(RESPONSE_AGENT_STEPS.length, 3);
  assert.match(RESPONSE_AGENT_STEPS[2].title, /email or CRM/i);
  assert.match(RESPONSE_AGENT_STEPS[2].description, /email or CRM/i);
  assert.equal(RESPONSE_AGENT_BENEFITS.length, 3);
  assert.equal(WEB_DESIGN_PROFIT_STATS.length, 3);
  for (const stat of CUSTOMER_LOSS_STATS) {
    assert.ok(stat.source.length > 0, 'Every published loss stat must include a source');
  }
  for (const stat of WEB_DESIGN_PROFIT_STATS) {
    assert.ok(stat.source.length > 0, 'Every published profit stat must include a source');
    assert.ok(stat.metric.length > 0 && stat.finding.length > 0);
  }
});
