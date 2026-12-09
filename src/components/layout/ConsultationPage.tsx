'use client';

import { useState } from 'react';

import { SiteFooter } from './SiteFooter';
import { ContactSection } from '../sections/ContactSection';
import { PricingSection } from '../sections/PricingSection';
import { ServicesSection } from '../sections/ServicesSection';
import { AboutSection } from '../sections/AboutSection';
import { ProcessSection } from '../sections/ProcessSection';
import { FaqSection } from '../sections/FaqSection';

export function ConsultationPage() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');

  function openContact(selection: { serviceId?: string; planId?: string }) {
    if (selection.serviceId) setSelectedService(selection.serviceId);
    if (selection.planId) setSelectedPlan(selection.planId);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <ServicesSection onConsult={(serviceId) => openContact({ serviceId })} />
      <AboutSection />
      <ProcessSection />
      <PricingSection onConsult={(planId) => openContact({ planId })} />
      <FaqSection />
      <ContactSection initialService={selectedService} initialPlan={selectedPlan} />
      <SiteFooter onConsultService={(serviceId) => openContact({ serviceId })} />
    </>
  );
}
