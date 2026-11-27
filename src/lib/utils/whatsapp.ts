import { pricingPlans } from '../../data/pricing';
import { services } from '../../data/services';
import type { ConsultationInput } from '../validations/consultation';

export function buildWhatsAppMessage(input: ConsultationInput): string {
  const serviceName = services.find((service) => service.id === input.serviceId)?.name ?? input.serviceId;
  const planName = pricingPlans.find((plan) => plan.id === input.planId)?.name;

  return [
    'Halo KoneksiLab, saya ingin konsultasi.',
    '',
    `Nama: ${input.name}`,
    `Nama usaha: ${input.businessName}`,
    `Nomor WhatsApp: ${input.whatsapp}`,
    `Layanan: ${serviceName}`,
    ...(planName ? [`Paket: ${planName}`] : []),
    `Kebutuhan:\n${input.description}`,
    '',
    'Mohon informasi lebih lanjut. Terima kasih.',
  ].join('\n');
}

export function buildWhatsAppUrl(number: string, input: ConsultationInput): string {
  if (!number.trim()) throw new Error('Nomor WhatsApp tujuan belum dikonfigurasi.');

  const normalizedNumber = number.replace(/\D/g, '').replace(/^0/, '62');
  if (normalizedNumber.length < 8 || normalizedNumber.length > 15) {
    throw new Error('Nomor WhatsApp tujuan tidak valid.');
  }

  return `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(buildWhatsAppMessage(input))}`;
}
