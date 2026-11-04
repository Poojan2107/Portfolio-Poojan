import { PROFILE, SKILL_GROUPS, EDUCATION, ACHIEVEMENTS } from '../content';

const About = () => (
  <section id="about" className="section">
    <div className="wrap">
      <p className="section-label">About</p>
      <h2 className="section-title">AI student. Practical builder.</h2>
      <div className="about-grid">
        <div className="about-copy">
          {PROFILE.about.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
          <div className="about-edu">
            <strong>{EDUCATION.degree}</strong>
            <span>
              {' '}
              · {EDUCATION.institution} · {EDUCATION.period}
            </span>
          </div>
          {ACHIEVEMENTS.map((a) => (
            <p key={a.title} className="about-award">
              <strong>{a.title}</strong>
              <span> — {a.detail}</span>
            </p>
          ))}
        </div>
        <aside className="about-aside">
          <h3>Capabilities</h3>
          {SKILL_GROUPS.map((group) => (
            <div key={group.title} className="skill-block">
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
      </div>
    </div>
  </section>
);

export default About;
