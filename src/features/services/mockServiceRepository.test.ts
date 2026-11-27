import assert from 'node:assert/strict';
import test from 'node:test';
import { mockServiceRepository } from './mockServiceRepository';
import { services } from '../../data/services';

test('mock repository returns static services and resolves IDs', async () => {
  assert.deepEqual(await mockServiceRepository.list(), services);
  assert.deepEqual(await mockServiceRepository.getById('website-development'), services[0]);
  assert.equal(await mockServiceRepository.getById('missing'), null);
});
