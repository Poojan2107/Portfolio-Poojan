import { FaTimes, FaLinkedin, FaGithub, FaEnvelope, FaFileDownload } from 'react-icons/fa';
import { PERSONAL_DETAILS } from '../../constants';
import { sound } from '../../utils/audio';

const AboutModal = ({ isOpen, onClose, onOpenResume }) => {
  if (!isOpen) return null;

  return (
    <div className="ten-modal-overlay" onClick={onClose} role="presentation">
      <div className="ten-modal-dialog about-modal" onClick={(e) => e.stopPropagation()} role="dialog">
        <div className="ten-modal-header">
          <div className="modal-title-wrap">
            <span className="modal-kicker">DOSSIER // CONFIDENTIAL</span>
            <h2 className="modal-title">ABOUT POOJAN P. SHRIVASTAV</h2>
          </div>
          <button
            type="button"
            className="ten-modal-close"
            onClick={() => {
              sound.playClick();
              onClose();
            }}
            aria-label="Close about modal"
          >
            <FaTimes />
          </button>
        </div>

        <div className="about-modal-body">
          <div className="about-hero-grid">
            <div className="about-photo-wrap">
              <img
                src="/assets/poojan.png"
                alt="Poojan Shrivastav"
                className="about-photo"
                onError={(e) => {
                  e.target.src = '/assets/hero-spiderman-logo.jpg';
                }}
              />
              <div className="about-photo-stamp">AI BUILDER</div>
            </div>

            <div className="about-intro-copy">
              <h3 className="about-lead">
                AI Engineering Student. Full-Stack Systems Builder.
              </h3>
              <p>
                Currently in third year of <strong>B.Tech in Artificial Intelligence</strong> at Gandhinagar Institute of Technology (2024–2028).
              </p>
              <p>
                I specialize in taking complex LLM models (Gemini & OpenAI) and turning them into resilient, high-speed production products with instant streaming UX, prompt architecture, and solid full-stack engineering around them.
              </p>
            </div>
          </div>

          <div className="about-proven-track">
            <h4>THE PROVEN TRACK RECORD</h4>
            <div className="about-stats-row">
              <div className="about-stat-box">
                <span className="stat-big">~96%</span>
                <span className="stat-desc">Post-join commits on KaryaUp AI CRM & Marketing Platform</span>
              </div>
              <div className="about-stat-box">
                <span className="stat-big">RUNNER-UP</span>
                <span className="stat-desc">Build With AI Ahmedabad (Google for Developers ecosystem)</span>
              </div>
              <div className="about-stat-box">
                <span className="stat-big">3 TITANS</span>
                <span className="stat-desc">FormX (40+ pages), AIA Engineering, and Navkar built from scratch</span>
              </div>
            </div>
          </div>

          <div className="about-philosophy-card">
            <h4>CORE PHILOSOPHY</h4>
            <p>
              &ldquo;AI should never be an afterthought or a superficial marketing gimmick. It has to solve real bottlenecks, stream predictably with resilient fallbacks, and live inside blazing fast, beautiful interfaces.&rdquo;
            </p>
          </div>

          <div className="about-footer-actions">
            <button
              type="button"
              className="comic-btn-primary"
              onClick={() => {
                sound.playClick();
                onClose();
                onOpenResume();
              }}
            >
              <FaFileDownload /> VIEW FULL RESUME
            </button>

            <div className="about-socials">
              <a href={PERSONAL_DETAILS.social.github} target="_blank" rel="noopener noreferrer">
                <FaGithub size={18} /> GitHub
              </a>
              <a href={PERSONAL_DETAILS.social.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin size={18} /> LinkedIn
              </a>
              <a href={`mailto:${PERSONAL_DETAILS.email}`}>
                <FaEnvelope size={18} /> Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutModal;
