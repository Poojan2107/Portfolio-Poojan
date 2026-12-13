import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ABOUT } from '../constants';
import SectionHead from './SectionHead';

// ------------------------------------------------------------ Statement
// Each word brightens as the statement scrolls through the viewport.

const Word = ({ word, range, progress, emphasis }) => {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span className={`about-statement__word${emphasis ? ' is-em' : ''}`} style={{ opacity }}>
      {word}
    </motion.span>
  );
};

const Statement = ({ text }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });

  const words = text.split(' ').map((raw) => ({
    word: raw.replace(/\*/g, ''),
    emphasis: raw.includes('*'),
  }));

  return (
    <p ref={ref} className="about-statement" aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) =>
        reduce ? (
          <span key={i} className={`about-statement__word${w.emphasis ? ' is-em' : ''}`}>{w.word}</span>
        ) : (
          <Word
            key={i}
            word={w.word}
            emphasis={w.emphasis}
            progress={scrollYProgress}
            range={[i / words.length, (i + 1) / words.length]}
          />
        )
      )}
    </p>
  );
};

// ------------------------------------------------------------ Tiles

// Soft light that follows the cursor inside a tile.
const Tile = ({ className = '', children, delay = 0 }) => {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      className={`about-tile ${className}`}
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

const Label = ({ children, live }) => (
  <span className="about-tile__label">
    {live && <span className="about-tile__pulse" aria-hidden="true" />}
    {children}
  </span>
);

const LocalTime = ({ timeZone }) => {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone }).format(new Date());
  const [time, setTime] = useState(format);
  useEffect(() => {
    const t = setInterval(() => setTime(format()), 15000);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);
  return <span className="about-clock">{time} <small>IST</small></span>;
};

// Share of the degree completed, drawn as a line with no number on it.
const degreeProgress = ({ start, end }) => {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  return Math.min(1, Math.max(0, (Date.now() - s) / (e - s)));
};

const About = () => {
  const { statement, paragraphs, now, degree, cofounded, focus, recognition, principles, location } = ABOUT;
  const progress = degreeProgress(degree);

  return (
    <section id="about" className="section about-section">
      <div className="container section__inner">
        <SectionHead index="01" title="About" />

        <Statement text={statement} />

        <div className="about-intro">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <div className="about-bento">
          <Tile className="about-tile--now">
            <Label live>{now.label}</Label>
            <h3>{now.title}</h3>
            <p>{now.detail}</p>
          </Tile>

          <Tile className="about-tile--place" delay={0.05}>
            <Label>{location.label}</Label>
            <LocalTime timeZone={location.timeZone} />
            <p>{location.title}</p>
          </Tile>

          <Tile className="about-tile--degree" delay={0.1}>
            <Label>{degree.label}</Label>
            <h3>{degree.title}</h3>
            <p>{degree.detail}</p>
            <div className="about-progress" aria-hidden="true">
              <motion.span
                className="about-progress__bar"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: progress }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              />
            </div>
            <span className="about-progress__span">{degree.span}</span>
          </Tile>

          <Tile className="about-tile--cofounded" delay={0.05}>
            <Label>{cofounded.label}</Label>
            <h3>{cofounded.title}</h3>
            <p>{cofounded.detail}</p>
          </Tile>

          <Tile className="about-tile--recognition" delay={0.1}>
            <Label>{recognition.label}</Label>
            <h3>{recognition.title}</h3>
            <p>{recognition.detail}</p>
          </Tile>

          <Tile className="about-tile--focus" delay={0.15}>
            <Label>{focus.label}</Label>
            <ul className="about-focus">
              {focus.items.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </Tile>

          <Tile className="about-tile--principles" delay={0.1}>
            <Label>{principles.label}</Label>
            <ol className="about-principles">
              {principles.items.map((p, i) => (
                <li key={p.title}>
                  <span className="about-principles__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{p.title}</h4>
                    <p>{p.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Tile>
        </div>
      </div>
    </section>
  );
};

export default About;
