import { EXPERIENCE } from '../content';

const Experience = () => (
  <section id="experience" className="section exp-band">
    <div className="wrap">
      <p className="section-label">Experience</p>
      <h2 className="section-title">Where I&apos;ve worked</h2>
      <div>
        {EXPERIENCE.map((item, i) => (
          <article key={item.id} className="exp-item">
            <span className="exp-num">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <p className="exp-role">
                {item.role} · {item.track}
              </p>
              <h3 className="exp-title">
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    {item.org} ↗
                  </a>
                ) : (
                  item.org
                )}
              </h3>
              <p className="work-meta">{item.period}</p>
              <p className="exp-body">{item.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
