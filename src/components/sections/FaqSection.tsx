'use client';

import { useState } from 'react';
import { faqs } from '../../data/content';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-heading"><p className="eyebrow">Pertanyaan umum</p><h2 id="faq-title">Sebelum mulai konsultasi.</h2><p>Hal-hal yang sering perlu diketahui sebelum membicarakan kebutuhan usaha.</p></div>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;
            return (
              <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={faq.question}>
                <h3>
                  <button className="faq-question" type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpenIndex(isOpen ? null : index)}>
                    {faq.question}<span className="faq-toggle" aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq-answer" id={answerId} hidden={!isOpen}>
                  <p>{faq.answer}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
