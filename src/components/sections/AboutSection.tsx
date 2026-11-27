import { Check } from 'lucide-react';
import { business } from '../../data/business';
import { reasons } from '../../data/content';

export function AboutSection() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-statement">
          <p className="eyebrow">Tentang KoneksiLab</p>
          <h2 id="about-title">Usaha lokal punya banyak hal untuk dikerjakan. Urusan digital seharusnya lebih terarah.</h2>
          <a className="text-link" href="#contact">Diskusikan kebutuhan usaha</a>
        </div>
        <div className="about-copy">
          <p className="about-lede">{business.name} membantu UMKM mengatur kebutuhan digital yang sering berjalan sendiri-sendiri: website, koneksi jaringan, dan bantuan teknis.</p>
          <p>Pemilik usaha dapat memulai dari kebutuhan yang paling dekat. Setelah memahami kondisi operasional, solusi dan ruang lingkup dibicarakan sebelum pekerjaan dimulai.</p>
          <div className="about-principle"><span className="principle-mark" aria-hidden="true"><Check size={18} /></span><p>Solusi digital yang terjangkau dan sesuai kebutuhan usaha.</p></div>
        </div>
      </div>
      <div className="container reasons-wrap">
        <div className="reasons-intro"><p className="eyebrow">Cara kami bekerja</p><h3>Satu percakapan untuk kebutuhan yang saling terhubung.</h3></div>
        <div className="reasons-list">
          {reasons.map((reason) => <article key={reason.title}><h4>{reason.title}</h4><p>{reason.text}</p></article>)}
        </div>
      </div>
    </section>
  );
}
