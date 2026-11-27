import { ArrowUpRight } from 'lucide-react';
import { business } from '../../data/business';
import { navigation } from '../../data/navigation';
import { services } from '../../data/services';

type SiteFooterProps = { onConsultService: (serviceId: string) => void };

export function SiteFooter({ onConsultService }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <a className="brand brand-light" href="#home">
            <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
            <span>{business.name}</span>
          </a>
          <p>{business.description}</p>
        </div>
        <div className="footer-links">
          <h2>Navigasi</h2>
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </div>
        <div className="footer-links">
          <h2>Layanan</h2>
          {services.map((service) => <a key={service.id} href="#contact" onClick={() => onConsultService(service.id)}>{service.name}</a>)}
        </div>
        <div className="footer-links footer-area">
          <h2>Wilayah layanan</h2>
          <p>{business.serviceArea.join(', ')}</p>
          <p>Pengembangan website tersedia secara remote.</p>
          {business.whatsappNumber ? (
            <a href={`https://wa.me/${business.whatsappNumber}`} target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ) : <p>Kontak WhatsApp belum dikonfigurasi.</p>}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {business.copyrightYear} KoneksiLab</span>
        <span>Bisnis Lokal, Naik Kelas Digital.</span>
      </div>
    </footer>
  );
}
