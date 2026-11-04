import { useEffect, useState } from 'react';
import { FaExternalLinkAlt, FaGithub, FaTimes } from 'react-icons/fa';
import { FEATURED_PROJECTS } from '../content';

const Projects = () => {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  return (
    <section id="work" className="section">
      <div className="wrap">
        <p className="section-label">Selected work</p>
        <h2 className="section-title">Projects that show how I build</h2>
        <p className="section-intro">
          Client delivery, full-stack development, and applied AI—each with a clear problem, my role,
          and what actually shipped.
        </p>

        {FEATURED_PROJECTS.map((project) => (
          <article key={project.id} className="work-row">
            <div className="work-thumb">
              <img src={project.image} alt={`${project.title} preview`} loading="lazy" />
            </div>
            <div>
              <p className="work-status">{project.status}</p>
              <h3 className="work-title">{project.title}</h3>
              <p className="work-meta">{project.subtitle}</p>
              <p className="work-blurb">{project.problem}</p>
              <div className="work-actions">
                <button type="button" className="btn-text" onClick={() => setSelected(project)}>
                  Case study
                </button>
                {project.live && (
                  <a
                    className="btn-text"
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live <FaExternalLinkAlt size={10} />
                  </a>
                )}
                {project.github && (
                  <a
                    className="btn-text"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Code <FaGithub size={12} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="case-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
          onClick={() => setSelected(null)}
          onKeyDown={(e) => e.key === 'Escape' && setSelected(null)}
        >
          <div
            className="case-panel"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => e.stopPropagation()}
          >
            <header>
              <div>
                <p className="work-status">{selected.status}</p>
                <h3 id="case-title">{selected.title}</h3>
                <p className="work-meta">{selected.role}</p>
              </div>
              <button type="button" className="case-close" onClick={() => setSelected(null)}>
                <FaTimes />
              </button>
            </header>
            <p>
              <strong>Ownership — </strong>
              {selected.ownership}
            </p>
            <p>
              <strong>Problem — </strong>
              {selected.problem}
            </p>
            <p>
              <strong>Approach — </strong>
              {selected.approach}
            </p>
            <ul>
              {selected.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="case-tags">
              {selected.stack.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {selected.award && <p className="case-award">{selected.award}</p>}
            {selected.note && <p className="work-meta">{selected.note}</p>}
            <div className="work-actions">
              {selected.live && (
                <a
                  className="btn btn-solid"
                  href={selected.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live site
                </a>
              )}
              {selected.github && (
                <a
                  className="btn btn-line"
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Repository
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
