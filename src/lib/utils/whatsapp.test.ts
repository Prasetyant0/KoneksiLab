import assert from 'node:assert/strict';
import test from 'node:test';
import { buildWhatsAppMessage, buildWhatsAppUrl } from './whatsapp';
import type { ConsultationInput } from '../validations/consultation';

const input: ConsultationInput = {
  name: 'Rani',
  businessName: 'Kedai Rani & Co',
  whatsapp: '08123456789',
  serviceId: 'website-development',
  planId: 'starter',
  description: 'Katalog kopi susu',
};

test('WhatsApp message includes all required consultation details', () => {
  const message = buildWhatsAppMessage(input);
  assert.match(message, /Kedai Rani & Co/);
  assert.match(message, /Website Development/);
  assert.match(message, /Starter/);
  assert.match(message, /Katalog kopi susu/);
  assert.match(message, /Mohon informasi lebih lanjut/);
});

test('WhatsApp URL normalizes destination and encodes message', () => {
  const url = buildWhatsAppUrl('+62 (812) 345-6789', input);
  assert.match(url, /^https:\/\/wa\.me\/628123456789\?text=/);
  assert.ok(url.includes(encodeURIComponent('Kedai Rani & Co')));
});

test('WhatsApp URL rejects a missing or malformed destination', () => {
  assert.throws(() => buildWhatsAppUrl('', input), /Nomor WhatsApp tujuan belum dikonfigurasi/);
  assert.throws(() => buildWhatsAppUrl('nomor', input), /Nomor WhatsApp tujuan tidak valid/);
});
