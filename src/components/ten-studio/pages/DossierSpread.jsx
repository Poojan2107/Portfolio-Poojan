import { useState } from 'react';
import { FaLinkedin, FaGithub, FaEnvelope, FaFileDownload, FaCheck, FaPaperPlane } from 'react-icons/fa';
import { PERSONAL_DETAILS } from '../../../constants';
import { sound } from '../../../utils/audio';

const DossierSpread = ({ onOpenResume }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    sound.playClick();
    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PERSONAL_DETAILS.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Comic Portfolio Transmission from ${formData.name}`,
        }),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setStatus(''), 6000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="ten-spread-inner">
      {/* Left Page: System Specifications & Tech Matrix */}
      <div className="ten-book-page left-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">SYSTEM SPECS</span>
          <span className="comic-page-num">PAGE 09</span>
        </div>

        <div className="comic-grid-panels">
          <div className="comic-panel panel-tech-breakdown">
            <div className="comic-panel-label">TECHNICAL ARSENAL</div>
            <h3 className="comic-panel-title">ENGINEERING CAPABILITIES</h3>

            <div className="dossier-skills-categories">
              <div className="dossier-cat-row">
                <span className="dossier-cat-name">AI & LLM:</span>
                <span className="dossier-cat-pills">
                  Gemini API · OpenAI · Prompt Arch · Streaming UX · 19-Intent Engine · RAG
                </span>
              </div>
              <div className="dossier-cat-row">
                <span className="dossier-cat-name">LANGUAGES:</span>
                <span className="dossier-cat-pills">TypeScript · JavaScript (ES6+) · Python · C++ · SQL</span>
              </div>
              <div className="dossier-cat-row">
                <span className="dossier-cat-name">FRONTEND:</span>
                <span className="dossier-cat-pills">React 19 · Next.js 16 · Tailwind CSS · Framer Motion · Vite 7</span>
              </div>
              <div className="dossier-cat-row">
                <span className="dossier-cat-name">BACKEND:</span>
                <span className="dossier-cat-pills">Node.js · Express.js · REST APIs · Serverless · Reverse Proxies</span>
              </div>
              <div className="dossier-cat-row">
                <span className="dossier-cat-name">STORAGE & CLOUD:</span>
                <span className="dossier-cat-pills">MongoDB Atlas · PostgreSQL · Supabase · Prisma · AWS S3 & CloudFront</span>
              </div>
            </div>

            <div className="dossier-edu-card">
              <div className="edu-icon">🎓</div>
              <div>
                <strong>GANDHINAGAR INSTITUTE OF TECHNOLOGY</strong>
                <p>B.Tech Artificial Intelligence · 2024–2028 · Ahmedabad, Gujarat</p>
              </div>
            </div>

            <button
              type="button"
              className="comic-btn-primary full-width"
              onClick={() => {
                sound.playClick();
                onOpenResume();
              }}
            >
              <FaFileDownload size={14} /> VIEW COMPLETE RESUME DOSSIER
            </button>
          </div>
        </div>
      </div>

      {/* Right Page: Transmission Dispatch / Contact */}
      <div className="comic-spine-fold" />
      <div className="ten-book-page right-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">TRANSMISSION DISPATCH</span>
          <span className="comic-page-num">PAGE 10</span>
        </div>

        <div className="comic-grid-panels">
          <div className="comic-panel panel-hero-accent">
            <div className="comic-panel-label">GET IN TOUCH</div>
            <h3 className="comic-panel-title">OPEN TO AI & FULL-STACK ROLES</h3>
            <p className="comic-panel-body-sm">
              Available for applied AI / LLM engineering roles and high-impact full-stack software engineering opportunities.
            </p>

            <form className="ten-contact-form" onSubmit={handleSubmit}>
              <div className="ten-form-group">
                <label>CALLSIGN / NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sarah Connor"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="ten-form-group">
                <label>TRANSMISSION FREQUENCY (EMAIL)</label>
                <input
                  type="email"
                  required
                  placeholder="sarah@resistance.ai"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="ten-form-group">
                <label>MESSAGE DISPATCH</label>
                <textarea
                  required
                  rows="3"
                  placeholder="Let's build something remarkable together..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <button
                type="submit"
                className="comic-btn-primary full-width"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? (
                  'TRANSMITTING...'
                ) : status === 'success' ? (
                  <>
                    <FaCheck /> TRANSMISSION SENT!
                  </>
                ) : (
                  <>
                    <FaPaperPlane /> SEND TRANSMISSION
                  </>
                )}
              </button>
            </form>

            <div className="ten-social-links-row">
              <a href={`mailto:${PERSONAL_DETAILS.email}`} className="ten-social-item" title="Email">
                <FaEnvelope /> {PERSONAL_DETAILS.email}
              </a>
              <a href={PERSONAL_DETAILS.social.github} target="_blank" rel="noopener noreferrer" className="ten-social-item">
                <FaGithub /> GitHub
              </a>
              <a href={PERSONAL_DETAILS.social.linkedin} target="_blank" rel="noopener noreferrer" className="ten-social-item">
                <FaLinkedin /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DossierSpread;
