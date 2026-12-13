import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiX } from 'react-icons/fi';
import { LogoRow } from './SectionHead';

// Full case study for one project, opened from its card. Slides in from the right;
// Esc, the close button or a click on the backdrop closes it.
const CaseStudyPanel = ({ work, onClose }) => {
  const panelRef = useRef(null);
  const { study } = work;

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="study-backdrop"
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.article
        ref={panelRef}
        className="study"
        role="dialog"
        aria-modal="true"
        aria-labelledby="study-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <button type="button" className="study__close" onClick={onClose} aria-label="Close case study">
          <FiX />
        </button>

        <header className="study__head">
          <div className="case__top">
            <span className="case__context">{work.context}</span>
            <span className="case__status">{work.status}</span>
          </div>
          <h2 id="study-title">{work.title}</h2>
          <p className="study__tagline">{work.tagline}</p>
          <p className="study__role">{study.role}</p>
          <div className="study__meta">
            <LogoRow ids={work.logos} />
            {work.live && (
              <a href={work.live} target="_blank" rel="noopener noreferrer">
                Live site <FiArrowUpRight />
              </a>
            )}
          </div>
        </header>

        <section className="study__section">
          <h3>The problem</h3>
          <p>{study.problem}</p>
        </section>

        <section className="study__section">
          <h3>What I built</h3>
          <ul className="study__built">
            {study.built.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {study.decisions.length > 0 && (
          <section className="study__section">
            <h3>Decisions</h3>
            <div className="study__cards">
              {study.decisions.map((d) => (
                <div key={d.title} className="study__card">
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {study.challenges.length > 0 && (
          <section className="study__section">
            <h3>Problems solved</h3>
            <div className="study__cards">
              {study.challenges.map((c) => (
                <div key={c.title} className="study__card">
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <p className="study__note">The code is private to the company or client. I&apos;m happy to walk through it on a call.</p>
      </motion.article>
    </motion.div>,
    document.body
  );
};

export default CaseStudyPanel;
