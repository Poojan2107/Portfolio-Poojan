import { motion } from 'framer-motion';
import { ABOUT } from '../constants';
import SectionHead from './SectionHead';

const About = () => (
  <section id="about" className="section">
    <div className="container section__inner">
      <SectionHead index="01" title="About" />
      <motion.div
        className="about"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="about__text">
          {ABOUT.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <aside className="about__side">
          <img
            className="about__photo"
            src="/assets/poojan-mono.webp"
            alt="Poojan P. Shrivastav"
            width="400"
            height="400"
            loading="lazy"
            decoding="async"
          />
          <dl className="about__facts">
            {ABOUT.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </motion.div>
    </div>
  </section>
);

export default About;
