import assert from 'node:assert/strict';
import test from 'node:test';
import { navigation } from './navigation';
import { services } from './services';
import { pricingPlans } from './pricing';

test('navigation targets existing page sections', () => {
  const sectionIds = new Set(['home', 'services', 'pricing', 'about', 'contact']);
  assert.deepEqual(navigation.map((item) => item.href), ['#services', '#about', '#pricing', '#contact']);
  for (const item of navigation) assert.ok(sectionIds.has(item.href.slice(1)));
});

test('consultation selections use IDs present in form options', () => {
  assert.deepEqual(services.map((service) => service.id), [
    'website-development', 'network-solutions', 'it-support', 'maintenance-support',
  ]);
  assert.deepEqual(pricingPlans.map((plan) => plan.id), ['starter', 'growth']);
});
