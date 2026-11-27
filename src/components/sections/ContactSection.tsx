'use client';

import { useState } from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { business } from '../../data/business';
import { ConsultationForm } from '../forms/ConsultationForm';

type ContactSectionProps = {
  initialService?: string;
  initialPlan?: string;
};

export function ContactSection({ initialService = '', initialPlan = '' }: ContactSectionProps) {
  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedPlan, setSelectedPlan] = useState(initialPlan);
  const [selectionFeedback, setSelectionFeedback] = useState('');

  function updateService(serviceId: string) {
    setSelectedService(serviceId);
    setSelectionFeedback('Layanan pilihan sudah diterapkan pada form konsultasi.');
  }

  function updatePlan(planId: string) {
    setSelectedPlan(planId);
    setSelectionFeedback('Paket pilihan sudah diterapkan pada form konsultasi.');
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Konsultasi</p>
          <h2 id="contact-title">Ceritakan apa yang sedang dibutuhkan usaha Anda.</h2>
          <p>Mulai dari website, jaringan, sampai dukungan teknis. Isi kebutuhan Anda untuk menyiapkan pesan konsultasi.</p>
          <div className="contact-meta"><MapPin size={18} aria-hidden="true" /><p><strong>Wilayah layanan</strong><br />{business.serviceArea.join(', ')}<br />Website dapat dikerjakan secara remote.</p></div>
          <div className="contact-meta"><MessageCircle size={18} aria-hidden="true" /><p><strong>Kontak WhatsApp</strong><br />{business.whatsappNumber ? 'Nomor konsultasi telah dikonfigurasi.' : 'Nomor WhatsApp belum dikonfigurasi.'}</p></div>
        </div>
        <div className="contact-form-wrap">
          {selectionFeedback && <p className="selection-feedback" role="status">{selectionFeedback}</p>}
          <ConsultationForm selectedService={selectedService} selectedPlan={selectedPlan} onServiceChange={updateService} onPlanChange={updatePlan} />
        </div>
      </div>
    </section>
  );
}
