import { APPROACH } from '../content';

const Approach = () => (
  <section id="approach" className="section">
    <div className="wrap">
      <p className="section-label">Approach</p>
      <h2 className="section-title">{APPROACH.heading}</h2>
      <p className="section-intro">{APPROACH.intro}</p>
      <div className="approach-grid">
        {APPROACH.principles.map((p) => (
          <article key={p.title} className="approach-card">
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Approach;
