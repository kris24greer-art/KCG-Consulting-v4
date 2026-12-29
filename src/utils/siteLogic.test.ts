import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCoreBuildSelection,
  formatBusinessName,
  formatPhoneInput,
  getFallbackConciergeReply,
} from './siteLogic';
import {
  CORE_ENGINE_PRICING,
  FAQ_ITEMS,
  FOUNDING_BUNDLE,
  GROWTH_MULTIPLIERS,
  HERO_PROOF_ITEMS,
  HOW_IT_WORKS_STEPS,
  INTAKE_OPTIONS,
  NAV_LINKS,
  PRACTICAL_WORKFLOWS,
  SITE_CONFIG,
} from '../data/kcgSiteData';

test('formatPhoneInput formats partial and complete US phone numbers cleanly', () => {
  assert.equal(formatPhoneInput('541'), '541');
  assert.equal(formatPhoneInput('541414'), '(541) 414');
  assert.equal(formatPhoneInput('5414145546'), '(541) 414-5546');
  assert.equal(formatPhoneInput('(541) 555-0192 ext 99'), '(541) 555-0192');
});

test('calculateCoreBuildSelection computes per-seat Core Engine pricing accurately', () => {
  const threeSeats = calculateCoreBuildSelection({
    seats: 3,
    includeWebsiteHub: false,
    includeSocialReviews: false,
    applyFoundingBundle: false,
    applyPilotCredit: false,
  });
  assert.equal(threeSeats.coreBuild, 450);
  assert.equal(threeSeats.coreMonthly, 150);
  assert.equal(threeSeats.finalUpfront, 450);
  assert.equal(threeSeats.finalMonthly, 150);

  const tenSeats = calculateCoreBuildSelection({
    seats: 10,
    includeWebsiteHub: false,
    includeSocialReviews: false,
    applyFoundingBundle: false,
    applyPilotCredit: true,
  });
  assert.equal(tenSeats.coreBuild, 1500);
  assert.equal(tenSeats.coreMonthly, 500);
  assert.equal(tenSeats.afterPilotDue, 1205);
});

test('calculateCoreBuildSelection matches locked 5-person Founding All-In Bundle math', () => {
  const standard5 = calculateCoreBuildSelection({
    seats: 5,
    includeWebsiteHub: true,
    includeSocialReviews: true,
    applyFoundingBundle: false,
    applyPilotCredit: true,
  });
  assert.equal(standard5.standardUpfront, 1750);
  assert.equal(standard5.afterPilotDue, 1455);
  assert.equal(standard5.standardMonthly, 698);

  const founding5 = calculateCoreBuildSelection({
    seats: 5,
    includeWebsiteHub: true,
    includeSocialReviews: true,
    applyFoundingBundle: true,
    applyPilotCredit: true,
  });
  assert.equal(founding5.standardUpfront, 1750);
  assert.equal(founding5.setupSavings, 1000);
  assert.equal(founding5.finalUpfront, 750);
  assert.equal(founding5.afterPilotDue, 455);
  assert.equal(founding5.standardMonthly, 698);
  assert.equal(founding5.finalMonthly, 593);
  assert.equal(founding5.monthlySavings, 105);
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

test('getFallbackConciergeReply handles Pilot, Core seats, Founding Bundle, Multipliers, and Privacy', () => {
  assert.match(
    getFallbackConciergeReply('How does the $295 Core-Team Pilot work?'),
    /\$295.*30-Day Time-Saved Guarantee/i,
  );
  assert.match(
    getFallbackConciergeReply('Tell me about the Founding All-In Bundle'),
    /\$750.*\$455.*\$593\/mo/,
  );
  assert.match(
    getFallbackConciergeReply('What does Core AI seat pricing cost?'),
    /\$150.*\$50/,
  );
  assert.match(
    getFallbackConciergeReply('How much is the Website Multiplier?'),
    /\$750.*\$149\/mo/,
  );
  assert.match(
    getFallbackConciergeReply('How do you keep our data private?'),
    /\$20–\$30\/user\/mo/,
  );
  assert.match(getFallbackConciergeReply('Hello there'), /\(541\) 414-5546/);
});

test('AI-first data integrity: nav, steps, workflows, locked rates, intake options, and FAQs', () => {
  assert.deepEqual(
    NAV_LINKS.map((l) => l.label),
    ['Workflows', 'Pricing', 'Examples', 'AI Guide', 'FAQ'],
  );
  assert.equal(HERO_PROOF_ITEMS.length, 3);
  assert.equal(HOW_IT_WORKS_STEPS.length, 3);
  assert.equal(PRACTICAL_WORKFLOWS.length, 6);
  assert.equal(CORE_ENGINE_PRICING.pilotFlat, 295);
  assert.equal(CORE_ENGINE_PRICING.buildPerSeat, 150);
  assert.equal(CORE_ENGINE_PRICING.monthlyPerSeat, 50);
  assert.equal(GROWTH_MULTIPLIERS.websiteHub.setupFee, 750);
  assert.equal(GROWTH_MULTIPLIERS.websiteHub.monthlyRate, 149);
  assert.equal(GROWTH_MULTIPLIERS.socialReviews.setupFee, 250);
  assert.equal(GROWTH_MULTIPLIERS.socialReviews.monthlyRate, 299);
  assert.equal(FOUNDING_BUNDLE.example5Person.monthlyFounding, 593);
  assert.equal(INTAKE_OPTIONS.length, 5);
  assert.equal(FAQ_ITEMS.length, 5);
  assert.equal(
    SITE_CONFIG.aiFieldGuideUrl,
    'https://ai-field-guide.kris24greer.workers.dev',
  );
});
