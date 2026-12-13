import { motion } from 'framer-motion';
import { EXPERIENCE, EDUCATION } from '../constants';
import SectionHead, { LogoRow } from './SectionHead';

const Experience = () => (
  <section id="experience" className="section">
    <div className="container section__inner">
      <SectionHead index="02" title="Experience" />

      <ol className="timeline">
        {EXPERIENCE.map((job, i) => (
          <motion.li
            key={job.org}
            className="timeline__item"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
          >
            <div className="timeline__meta">
              <span className="timeline__period">{job.period}</span>
              <span className="timeline__kind">{job.kind}</span>
            </div>
            <div className="timeline__body">
              <h3>
                {job.role} · <a href={job.url} target="_blank" rel="noopener noreferrer">{job.org}</a>
              </h3>
              {job.roleNote && <p className="timeline__note">{job.roleNote}</p>}
              <p className="timeline__summary">{job.summary}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point.slice(0, 32)}>{point}</li>
                ))}
              </ul>
              <LogoRow ids={job.logos} />
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="education">
        <h3>Education</h3>
        {EDUCATION.map((ed) => (
          <div key={ed.org} className="education__row">
            <div>
              <p className="education__org">{ed.org}</p>
              <p className="education__detail">{ed.detail}</p>
            </div>
            <span className="timeline__period">{ed.period}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
