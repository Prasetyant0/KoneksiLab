import { processSteps } from '../../data/content';

export function ProcessSection() {
  return (
    <section className="section process-section" aria-labelledby="process-title">
      <div className="container process-grid">
        <div className="process-heading"><p className="eyebrow">Alur kerja</p><h2 id="process-title">Dari obrolan awal sampai dukungan setelah pengerjaan.</h2><p>Setiap pekerjaan dimulai dengan memahami kebutuhan, lalu menyepakati ruang lingkup sebelum mulai dikerjakan.</p></div>
        <ol className="process-list">
          {processSteps.map((step, index) => <li key={step}><span className="process-number">0{index + 1}</span><span className="process-step">{step}</span></li>)}
        </ol>
      </div>
    </section>
  );
}
