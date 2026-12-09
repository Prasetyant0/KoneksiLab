'use client';

import { ArrowUpRight } from 'lucide-react';
import { pricingPlans } from '../../data/pricing';

type PricingSectionProps = { onConsult: (planId: string) => void };

export function PricingSection({ onConsult }: PricingSectionProps) {
  return (
    <section className="section pricing-section" aria-labelledby="pricing-title">
      <div className="container" id="pricing">
        <div className="section-heading pricing-heading">
          <div><p className="eyebrow">Harga awal</p><h2 id="pricing-title">Mulai dengan kisaran yang jelas.</h2></div>
          <p>Angka berikut membantu memberi gambaran awal. Ruang lingkup dibicarakan sebelum penawaran akhir.</p>
        </div>
        <div className="pricing-grid">
          {pricingPlans.map((plan, index) => (
            <article className={`price-plan${index === 0 ? ' plan-starter' : ' plan-growth'}`} key={plan.id}>
              <div className="plan-header"><span>{plan.name}</span><span className="plan-index">0{index + 1}</span></div>
              <p className="plan-price">{plan.projectPrice}</p>
              <p className="plan-label">Estimasi biaya pengerjaan</p>
              <div className="plan-divider" />
              <p className="maintenance-price">{plan.maintenancePrice}</p>
              <p className="plan-label">Estimasi biaya pemeliharaan</p>
              <button className={`button ${index === 0 ? 'button-dark' : 'button-primary'}`} type="button" onClick={() => onConsult(plan.id)}>Konsultasikan paket <ArrowUpRight size={16} aria-hidden="true" /></button>
            </article>
          ))}
        </div>
        <p className="pricing-note">Harga merupakan estimasi awal. Penawaran akhir disesuaikan dengan kebutuhan dan ruang lingkup proyek.</p>
      </div>
    </section>
  );
}
