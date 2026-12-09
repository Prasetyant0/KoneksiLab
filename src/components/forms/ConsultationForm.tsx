'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { pricingPlans } from '../../data/pricing';
import { services } from '../../data/services';
import { siteConfig } from '../../lib/config/site';
import { buildWhatsAppUrl } from '../../lib/utils/whatsapp';
import { consultationSchema, type ConsultationInput } from '../../lib/validations/consultation';

type FormErrors = Partial<Record<keyof ConsultationInput, string>>;
type ConsultationFormProps = {
  selectedService: string;
  selectedPlan: string;
  onServiceChange: (serviceId: string) => void;
  onPlanChange: (planId: string) => void;
};

export function ConsultationForm({ selectedService, selectedPlan, onServiceChange, onPlanChange }: ConsultationFormProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [feedback, setFeedback] = useState('');
  const [isPreparing, setIsPreparing] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const input = Object.fromEntries(formData.entries());
    const result = consultationSchema.safeParse(input);

    if (!result.success) {
      const nextErrors: FormErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ConsultationInput;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      setFeedback('Periksa kembali bagian yang ditandai.');
      return;
    }

    setErrors({});
    if (!siteConfig.whatsappNumber) {
      setFeedback('Nomor WhatsApp belum dikonfigurasi. Pesan belum dikirim. Silakan hubungi pengelola website untuk meminta kontak konsultasi.');
      return;
    }

    setIsPreparing(true);
    setFeedback('Membuka WhatsApp dengan draf pesan konsultasi. Pesan belum dikirim.');
    window.location.assign(buildWhatsAppUrl(siteConfig.whatsappNumber, result.data));
    window.setTimeout(() => setIsPreparing(false), 1200);
  }

  return (
    <form className="consultation-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">Nama lengkap <span>(wajib)</span></label>
          <input id="name" name="name" autoComplete="name" placeholder="Nama Anda" aria-required="true" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
          {errors.name && <span className="field-error" id="name-error">{errors.name}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="businessName">Nama usaha <span>(wajib)</span></label>
          <input id="businessName" name="businessName" autoComplete="organization" placeholder="Contoh: Kedai Rasa" aria-required="true" aria-invalid={Boolean(errors.businessName)} aria-describedby={errors.businessName ? 'business-error' : undefined} />
          {errors.businessName && <span className="field-error" id="business-error">{errors.businessName}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="whatsapp">Nomor WhatsApp <span>(wajib)</span></label>
          <input id="whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="Contoh: 081234567890" aria-required="true" aria-invalid={Boolean(errors.whatsapp)} aria-describedby={errors.whatsapp ? 'whatsapp-error' : undefined} />
          {errors.whatsapp && <span className="field-error" id="whatsapp-error">{errors.whatsapp}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="serviceId">Layanan yang dibutuhkan <span>(wajib)</span></label>
          <select id="serviceId" name="serviceId" value={selectedService} onChange={(event) => onServiceChange(event.target.value)} aria-required="true" aria-invalid={Boolean(errors.serviceId)} aria-describedby={errors.serviceId ? 'service-error' : undefined}>
            <option value="">Pilih layanan</option>
            {services.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}
          </select>
          {errors.serviceId && <span className="field-error" id="service-error">{errors.serviceId}</span>}
        </div>
        <div className={`form-field${selectedPlan ? ' field-selected' : ''}`}>
          <label htmlFor="planId">Pilihan paket <span>(opsional)</span></label>
          <select id="planId" name="planId" value={selectedPlan} onChange={(event) => onPlanChange(event.target.value)}>
            <option value="">Belum menentukan</option>
            {pricingPlans.map((plan) => <option key={plan.id} value={plan.id}>{plan.name}</option>)}
          </select>
        </div>
        <div className="form-field form-field-wide">
          <label htmlFor="description">Ceritakan kebutuhan usaha <span>(wajib)</span></label>
          <textarea id="description" name="description" rows={4} maxLength={1000} placeholder="Contoh: Saya ingin membuat website katalog untuk kedai saya." aria-required="true" aria-invalid={Boolean(errors.description)} aria-describedby={errors.description ? 'description-error' : undefined} />
          {errors.description && <span className="field-error" id="description-error">{errors.description}</span>}
        </div>
      </div>
      <p className="privacy-note">Informasi ini digunakan untuk menyusun pesan konsultasi WhatsApp. Data tidak disimpan di website ini.</p>
      <div className="form-submit-row">
        <button className="button button-primary" type="submit" disabled={isPreparing}>{isPreparing ? 'Membuka WhatsApp...' : 'Submit pesan konsultasi'} <ArrowUpRight size={16} aria-hidden="true" /></button>

      </div>
      {feedback && <p className="form-feedback" role="status"><MessageCircle size={17} aria-hidden="true" />{feedback}</p>}
    </form>
  );
}
