import { FAQS } from '../content';

/** Visible FAQ for AEO — mirrors FAQPage JSON-LD in index.html */
const FAQ = () => (
  <section id="faq" className="section" aria-labelledby="faq-heading">
    <div className="wrap">
      <p className="section-label">FAQ</p>
      <h2 id="faq-heading" className="section-title">
        Quick answers
      </h2>
      <div className="faq-list">
        {FAQS.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;
