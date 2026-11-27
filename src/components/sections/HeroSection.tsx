import { ArrowDown, ArrowUpRight, Globe2, Network, ShieldCheck, Wrench } from 'lucide-react';
import { business } from '../../data/business';

export function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">Pendamping digital untuk usaha lokal</p>
          <h1 id="hero-title">{business.tagline}</h1>
          <p className="hero-lede">Solusi digitalisasi UMKM mulai dari website, jaringan usaha, hingga dukungan teknis dalam satu layanan terpadu.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">Jelajahi layanan <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="button button-secondary" href="#contact">Konsultasi sekarang <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="hero-location">
            <span className="location-line" aria-hidden="true" />
            <span>Melayani {business.serviceArea.join(', ')} dan pengembangan website secara remote</span>
          </div>
        </div>
        <div className="ecosystem" aria-label="Diagram layanan digital KoneksiLab">
          <div className="ecosystem-head">
            <span className="ecosystem-label">Kebutuhan digital usaha</span>
            <span className="ecosystem-status"><span />Satu titik konsultasi</span>
          </div>
          <div className="ecosystem-core">
            <div className="core-mark"><span /><span /><span /></div>
            <strong>KoneksiLab</strong>
            <small>Solusi digital usaha</small>
          </div>
          <div className="connection connection-one" aria-hidden="true" />
          <div className="connection connection-two" aria-hidden="true" />
          <div className="connection connection-three" aria-hidden="true" />
          <div className="service-node node-web"><Globe2 size={19} aria-hidden="true" /><span>Website</span></div>
          <div className="service-node node-network"><Network size={19} aria-hidden="true" /><span>Jaringan</span></div>
          <div className="service-node node-support"><ShieldCheck size={19} aria-hidden="true" /><span>IT Support</span></div>
          <div className="service-node node-maintenance"><Wrench size={19} aria-hidden="true" /><span>Maintenance</span></div>
          <div className="ecosystem-note"><span>01</span><p>Mulai dari kebutuhan usaha, bukan dari paket yang dipaksakan.</p></div>
        </div>
      </div>
      <div className="container hero-bottom"><span>Website</span><span>Jaringan</span><span>Dukungan teknis</span><span>Di satu tempat</span></div>
    </section>
  );
}
