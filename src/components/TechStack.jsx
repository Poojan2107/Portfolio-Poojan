import { forwardRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STACK, STACK_FILTERS, CAPABILITIES, logo } from '../constants';
import SectionHead, { LogoRow } from './SectionHead';

// forwardRef: AnimatePresence's popLayout mode measures each tile through a ref.
const AppIcon = forwardRef(({ tool }, ref) => (
  <motion.div
    ref={ref}
    layout
    className={`tech-app${tool.core ? ' tech-app--core' : ''}`}
    initial={{ opacity: 0, scale: 0.85 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.85 }}
    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
  >
    <div className="tech-app__tile">
      <img src={logo(tool.id)} alt="" loading="lazy" />
    </div>
    <span className="tech-app__label">{tool.name}</span>
  </motion.div>
));
AppIcon.displayName = 'AppIcon';

const TechStack = () => {
  const [filter, setFilter] = useState('All');
  const tools = filter === 'All'
    ? [...STACK.filter((t) => t.core), ...STACK.filter((t) => !t.core)]
    : STACK.filter((t) => t.group === filter);

  return (
    <section id="skills" className="section">
      <div className="container section__inner">
        <SectionHead index="04" title="What I do" />

        <div className="capabilities">
          {CAPABILITIES.map((cap, i) => (
            <motion.article
              key={cap.title}
              className="capability"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <h3>{cap.title}</h3>
              <p>{cap.body}</p>
              <LogoRow ids={cap.logos} size={22} />
            </motion.article>
          ))}
        </div>

        <div className="stack-head">
          <h3>Tech stack</h3>
          <div className="stack-filters" role="tablist" aria-label="Filter tech stack">
            {STACK_FILTERS.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`stack-filter${filter === f ? ' is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="stack-grid">
          <AnimatePresence mode="popLayout">
            {tools.map((tool) => (
              <AppIcon key={tool.id} tool={tool} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
