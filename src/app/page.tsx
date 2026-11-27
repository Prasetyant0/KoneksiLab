'use client';

import { useState } from 'react';
import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { FaqSection } from '../components/sections/FaqSection';
import { HeroSection } from '../components/sections/HeroSection';
import { PricingSection } from '../components/sections/PricingSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteHeader } from '../components/layout/SiteHeader';

export default function Home() {
  const [selectedService, setSelectedService] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');

  function openContact(selection: { serviceId?: string; planId?: string }) {
    if (selection.serviceId) setSelectedService(selection.serviceId);
    if (selection.planId) setSelectedPlan(selection.planId);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <ServicesSection onConsult={(serviceId) => openContact({ serviceId })} />
        <AboutSection />
        <PricingSection onConsult={(planId) => openContact({ planId })} />
        <ProcessSection />
        <FaqSection />
        <ContactSection initialService={selectedService} initialPlan={selectedPlan} />
      </main>
      <SiteFooter onConsultService={(serviceId) => openContact({ serviceId })} />
    </>
  );
}
