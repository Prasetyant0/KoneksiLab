import { z } from 'zod';
import { pricingPlans } from '../../data/pricing';
import { services } from '../../data/services';

export const consultationSchema = z.object({
  name: z.string().trim().min(2, 'Masukkan nama minimal 2 karakter.'),
  businessName: z.string().trim().min(2, 'Masukkan nama usaha minimal 2 karakter.'),
  whatsapp: z
    .string()
    .trim()
    .regex(/^(?:\+|00)?[0-9][0-9 ()-]{6,18}[0-9]$/, 'Masukkan nomor WhatsApp yang valid.')
    .refine((value) => {
      const digits = value.replace(/\D/g, '').replace(/^00/, '');
      return digits.length >= 8 && digits.length <= 15 && (value.startsWith('0') || value.startsWith('+') || value.startsWith('00'));
    }, {
      message: 'Nomor WhatsApp harus berisi 8 sampai 15 digit.',
    }),
  serviceId: z.string().refine((id) => services.some((service) => service.id === id), {
    message: 'Pilih layanan yang ingin dikonsultasikan.',
  }),
  planId: z.string().refine((id) => id === '' || pricingPlans.some((plan) => plan.id === id), {
    message: 'Pilihan paket tidak valid.',
  }),
  description: z.string().trim().min(5, 'Ceritakan kebutuhan usaha minimal 5 karakter.').max(1000, 'Deskripsi maksimal 1.000 karakter.'),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
