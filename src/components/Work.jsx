import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub } from 'react-icons/fi';
import { CASE_STUDIES, SHIPPED_SITES, PERSONAL_DETAILS } from '../constants';
import SectionHead, { LogoRow } from './SectionHead';

const hostOf = (url) => new URL(url).hostname.replace(/^www\./, '');

const CaseStudy = ({ work, index }) => (
  <motion.article
    className={`case${work.featured ? ' case--featured' : ''}`}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.5, delay: (index % 2) * 0.08 }}
  >
    {work.image && (
      <a className="case__shot" href={work.live} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
        <img src={work.image} alt={`${work.title} homepage`} loading="lazy" width="1200" height="625" />
      </a>
    )}
    {!work.image && work.scope && (
      <div className="case__shot case__scope" aria-label={`What I built for ${work.title}`}>
        <span className="case__scope-label">What I built</span>
        <ul>
          {work.scope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    )}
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

const Work = () => (
  <section id="work" className="section">
    <div className="container section__inner">
      <SectionHead
        index="03"
        title="Selected work"
        note="Most of my professional work is for clients and my employer, so its source code stays private. Detailed walkthroughs are available on request."
      />

      <div className="cases cases--featured">
        {CASE_STUDIES.filter((w) => w.featured).map((work, i) => (
          <CaseStudy key={work.title} work={work} index={i} />
        ))}
      </div>

      <div className="cases">
        {CASE_STUDIES.filter((w) => !w.featured).map((work, i) => (
          <CaseStudy key={work.title} work={work} index={i} />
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
  </section>
);

export default Work;
