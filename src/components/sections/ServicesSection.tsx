'use client';

import { ArrowUpRight, Globe2, LifeBuoy, Network, Wrench } from 'lucide-react';
import { services } from '../../data/services';

const icons = { globe: Globe2, network: Network, 'life-buoy': LifeBuoy, wrench: Wrench };

type ServicesSectionProps = { onConsult: (serviceId: string) => void };

export function ServicesSection({ onConsult }: ServicesSectionProps) {
  return (
    <section className="section services-section" aria-labelledby="services-title">
      <div className="container" id="services">
        <div className="section-heading services-heading">
          <div><p className="eyebrow">Layanan</p><h2 id="services-title">Teknologi yang mendukung usaha sehari-hari.</h2></div>
          <p>Kebutuhan tiap usaha berbeda. Mulai dari satu layanan atau bicarakan beberapa kebutuhan sekaligus.</p>
        </div>
        <div className="service-list">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <article className="service-row" key={service.id}>
                <div className="service-number">0{index + 1}</div>
                <div className="service-title"><span className="service-icon"><Icon size={21} aria-hidden="true" /></span><h3>{service.name}</h3></div>
                <div className="service-detail"><p>{service.shortDescription}</p><ul>{service.scope.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <button className="text-link service-cta" type="button" onClick={() => onConsult(service.id)}>Konsultasikan <ArrowUpRight size={16} aria-hidden="true" /></button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
