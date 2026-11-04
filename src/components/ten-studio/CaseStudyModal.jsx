import { FaTimes, FaExternalLinkAlt, FaGithub, FaCheckCircle } from 'react-icons/fa';
import { PROJECTS } from '../../constants';
import { sound } from '../../utils/audio';

const CaseStudyModal = ({ projectSlug, isOpen, onClose }) => {
  if (!isOpen || !projectSlug) return null;

  const project =
    PROJECTS.find((p) => p.title.toLowerCase().includes(projectSlug.toLowerCase())) ||
    PROJECTS[0];

  return (
    <div className="ten-modal-overlay" onClick={onClose} role="presentation">
      <div className="ten-modal-dialog case-study-modal" onClick={(e) => e.stopPropagation()} role="dialog">
        <div className="ten-modal-header">
          <div className="modal-title-wrap">
            <span className="modal-kicker">ENGINEERING CASE LOG // {project.period || '2026'}</span>
            <h2 className="modal-title">{project.title}</h2>
          </div>
          <button
            type="button"
            className="ten-modal-close"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            aria-label="Close case study"
          >
            <FaTimes />
          </button>
        </div>

        <div className="case-study-body">
          <p className="case-subtitle">{project.subtitle}</p>

          <div className="case-challenge-grid">
            <div className="case-block challenge-block">
              <span className="block-tag">[ CORE CHALLENGE ]</span>
              <p>{project.problem}</p>
            </div>
            <div className="case-block resolution-block">
              <span className="block-tag">[ RESOLUTION PATHWAY ]</span>
              <p>{project.solution}</p>
            </div>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="case-highlights-section">
              <span className="block-tag">[ KEY IMPLEMENTATIONS ]</span>
              <ul className="case-highlights-list">
                {project.highlights.map((h, i) => (
                  <li key={i}>
                    <FaCheckCircle className="check-bullet" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="case-footer-actions">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="comic-btn-primary">
                OPEN LIVE PLATFORM <FaExternalLinkAlt size={12} />
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="comic-btn-secondary">
                VIEW SOURCE ON GITHUB <FaGithub size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;
