import assert from 'node:assert/strict';
import test from 'node:test';
import { consultationSchema } from './consultation';

const validInput = {
  name: 'Rani Putri',
  businessName: 'Kedai Rani',
  whatsapp: '08123456789',
  serviceId: 'website-development',
  planId: '',
  description: 'Saya membutuhkan katalog produk.',
};

test('consultation schema trims required values', () => {
  const result = consultationSchema.safeParse({ ...validInput, name: '  Rani Putri  ' });
  assert.equal(result.success, true);
  if (result.success) assert.equal(result.data.name, 'Rani Putri');
});

test('consultation schema rejects blank required fields', () => {
  const result = consultationSchema.safeParse({ ...validInput, name: '  ', description: '  ' });
  assert.equal(result.success, false);
});

test('consultation schema rejects invalid service and package values', () => {
  assert.equal(consultationSchema.safeParse({ ...validInput, serviceId: '' }).success, false);
  assert.equal(consultationSchema.safeParse({ ...validInput, planId: 'unknown' }).success, false);
});

test('consultation schema rejects malformed WhatsApp numbers', () => {
  for (const whatsapp of ['12345678', '+62 812 abc', '081234567890123456789']) {
    assert.equal(consultationSchema.safeParse({ ...validInput, whatsapp }).success, false);
  }
});
