import { useEffect, useState } from 'react';
import { FaPrint, FaCopy, FaTimes, FaCheck } from 'react-icons/fa';
import resumeData from '../constants/resume.json';

const ResumeModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyText = () => {
    const contactLine = [resumeData.basics.email, resumeData.basics.location]
      .filter(Boolean)
      .join(' | ');
    const rawText = `
${resumeData.basics.name}
${resumeData.basics.label}
${contactLine ? `${contactLine}\n` : ''}LinkedIn: ${resumeData.basics.profiles.linkedin} | GitHub: ${resumeData.basics.profiles.github} | Portfolio: ${resumeData.basics.website}

PROFESSIONAL SUMMARY
${resumeData.basics.summary}

SKILLS
• Languages: ${resumeData.skills.languages.join(', ')}
• Frontend: ${resumeData.skills.frontend.join(', ')}
• Backend & Infrastructure: ${resumeData.skills.backend.join(', ')}
• Databases & Cloud: ${resumeData.skills.databases_cloud.join(', ')}
• AI & Machine Learning: ${resumeData.skills.ai_ml.join(', ')}
• Tools & QA: ${resumeData.skills.tools_qa.join(', ')}

WORK EXPERIENCE
${resumeData.experience
  .map(
    (exp) => `
${exp.position} — ${exp.company} | ${exp.period}${exp.location ? ` | ${exp.location}` : ''}
${exp.bullets.map((b) => `• ${b}`).join('\n')}`
  )
  .join('\n')}

PROJECTS
${resumeData.projects
  .map(
    (proj) => `
${proj.name} | ${proj.period} (${proj.link})
Tech Stack: ${proj.tech}
• ${proj.description}`
  )
  .join('\n')}

EDUCATION
${resumeData.education.degree} — ${resumeData.education.institution} | ${resumeData.education.period}

HONORS & ACHIEVEMENTS
${resumeData.achievements.map((a) => `• ${a}`).join('\n')}
`.trim();

    navigator.clipboard.writeText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="resume-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
      onClick={onClose}
    >
      <div
        className="no-print resume-modal-bar"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="btn btn-solid" onClick={() => window.print()}>
          <FaPrint /> Print / PDF
        </button>
        <button type="button" className="btn btn-line" onClick={handleCopyText}>
          {copied ? <FaCheck /> : <FaCopy />} {copied ? 'Copied' : 'Copy text'}
        </button>
        <button type="button" className="case-close" aria-label="Close resume" onClick={onClose}>
          <FaTimes />
        </button>
      </div>

      <div
        id="printable-resume"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="resume-doc-header">
          <h1>{resumeData.basics.name}</h1>
          <div className="resume-label">{resumeData.basics.label}</div>
          <div className="resume-contact-line">
            {resumeData.basics.email && <span>{resumeData.basics.email}</span>}
            {resumeData.basics.location && <span>{resumeData.basics.location}</span>}
          </div>
          <div className="resume-links">
            <a href={resumeData.basics.profiles.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={resumeData.basics.profiles.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={resumeData.basics.website} target="_blank" rel="noreferrer">
              Portfolio
            </a>
          </div>
        </div>

        <section>
          <h2>Professional summary</h2>
          <p>{resumeData.basics.summary}</p>
        </section>

        <section>
          <h2>Technical skills</h2>
          <p>
            <strong>Languages:</strong> {resumeData.skills.languages.join(', ')}
          </p>
          <p>
            <strong>Frontend:</strong> {resumeData.skills.frontend.join(', ')}
          </p>
          <p>
            <strong>Backend &amp; cloud:</strong>{' '}
            {resumeData.skills.backend.concat(resumeData.skills.databases_cloud).join(', ')}
          </p>
          <p>
            <strong>AI &amp; delivery:</strong>{' '}
            {resumeData.skills.ai_ml.concat(resumeData.skills.tools_qa).join(', ')}
          </p>
        </section>

        <section>
          <h2>Work experience</h2>
          {resumeData.experience.map((exp) => (
            <div key={`${exp.company}-${exp.period}`} className="resume-block">
              <div className="resume-block-head">
                <strong>
                  {exp.position} — {exp.company}
                </strong>
                <span>
                  {exp.period}
                  {exp.location ? ` | ${exp.location}` : ''}
                </span>
              </div>
              <ul>
                {exp.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section>
          <h2>Key projects</h2>
          {resumeData.projects.map((proj) => (
            <div key={proj.name} className="resume-block">
              <div className="resume-block-head">
                <strong>
                  {proj.name} <span className="resume-tech">({proj.tech})</span>
                </strong>
                <span>{proj.period}</span>
              </div>
              <p>{proj.description}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          <div className="resume-block-head">
            <strong>
              {resumeData.education.degree} — {resumeData.education.institution}
            </strong>
            <span>{resumeData.education.period}</span>
          </div>
        </section>

        <section>
          <h2>Honors &amp; achievements</h2>
          <ul>
            {resumeData.achievements.map((ach) => (
              <li key={ach}>{ach}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default ResumeModal;
