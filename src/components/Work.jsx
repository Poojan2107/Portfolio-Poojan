import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { CASE_STUDIES, SHIPPED_SITES, PERSONAL_DETAILS } from '../constants';
import SectionHead, { LogoRow } from './SectionHead';
import CaseStudyPanel from './CaseStudyPanel';

const hostOf = (url) => new URL(url).hostname.replace(/^www\./, '');

const CaseStudy = ({ work, index, onOpen }) => (
  <motion.article
    className="case"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
  >
    <div className="case__top">
      <span className="case__context">{work.context}</span>
      <span className="case__status">{work.status}</span>
    </div>
    <h3>{work.title}</h3>
    <p className="case__tagline">{work.tagline}</p>
    <p className="case__body">{work.body}</p>
    <div className="case__foot">
      <LogoRow ids={work.logos} />
      <div className="case__links">
        {work.study && (
          <button type="button" className="case__study" onClick={() => onOpen(work)}>
            Case study <FiArrowUpRight />
          </button>
        )}
        {work.live && (
          <a href={work.live} target="_blank" rel="noopener noreferrer">
            {work.status === 'Development preview' ? 'Preview' : 'Live'} <FiArrowUpRight />
          </a>
        )}
        {work.code ? (
          <a href={work.code} target="_blank" rel="noopener noreferrer">
            Code <FiGithub />
          </a>
        ) : (
          <span className="case__private">Private code</span>
        )}
      </div>
    </div>
  </motion.article>
);

const Work = () => {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
  <section id="work" className="section">
    <div className="container section__inner">
      <SectionHead
        index="03"
        title="Selected work"
        note="Most of my professional work is for clients and my employer, so its source code stays private. Detailed walkthroughs are available on request."
      />

      <div className="cases">
        {CASE_STUDIES.map((work, i) => (
          <CaseStudy key={work.title} work={work} index={i} onOpen={setOpen} />
        ))}
      </div>

      <a className="github-more" href={PERSONAL_DETAILS.social.github} target="_blank" rel="noopener noreferrer">
        <FiGithub /> More of my code on GitHub <FiArrowUpRight />
      </a>

      <div className="sites">
        <h3>Websites I&apos;ve worked on</h3>
        <ul>
          {SHIPPED_SITES.map((site) => (
            <li key={site.url}>
              <a href={site.url} target="_blank" rel="noopener noreferrer">
                <span className="sites__name">{site.name}</span>
                <span className="sites__sector">{site.sector}</span>
                <span className="sites__host">
                  {hostOf(site.url)} <FiArrowUpRight />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
    <AnimatePresence>{open && <CaseStudyPanel key={open.title} work={open} onClose={close} />}</AnimatePresence>
  </section>
  );
};

export default Work;
