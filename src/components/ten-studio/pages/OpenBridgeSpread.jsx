import { FaExternalLinkAlt, FaGithub, FaTrophy } from 'react-icons/fa';

const OpenBridgeSpread = () => {
  return (
    <div className="ten-spread-inner">
      {/* Left Page: The Hackathon Challenge */}
      <div className="ten-book-page left-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">YEAR 1 · 2025</span>
          <span className="comic-page-num">PAGE 03</span>
        </div>

        <div className="comic-grid-panels">
          <div className="comic-panel panel-trophy-highlight">
            <div className="trophy-badge-strip">
              <FaTrophy className="trophy-icon" />
              <span>RUNNER-UP AWARD · BUILD WITH AI AHMEDABAD</span>
            </div>
            <h2 className="comic-panel-title">OPENBRIDGE: THE AI ONBOARDING REVOLUTION</h2>
            <p className="comic-panel-body">
              Google for Developers ecosystem hackathon. The problem: Open source software powers the world, yet 80% of eager developers bounce on their first issue due to overwhelming repo complexity and broken setup guides.
            </p>

            <div className="comic-img-frame">
              <img
                src="/assets/openbridge.png"
                alt="OpenBridge platform preview"
                className="comic-screenshot"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right Page: The Architecture & Triumph */}
      <div className="comic-spine-fold" />
      <div className="ten-book-page right-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">THE ARCHITECTURE</span>
          <span className="comic-page-num">PAGE 04</span>
        </div>

        <div className="comic-grid-panels">
          <div className="comic-panel panel-tech-breakdown">
            <div className="comic-panel-label">HOW IT WAS BUILT</div>
            <div className="comic-tags-row">
              <span className="comic-badge">NEXT.JS</span>
              <span className="comic-badge">TYPESCRIPT</span>
              <span className="comic-badge">GEMINI AI SDK</span>
              <span className="comic-badge">GITHUB GRAPHQL API</span>
            </div>

            <ul className="comic-bullet-list">
              <li>
                <strong>Skill-Based Repository Matching:</strong> Ingests developer GitHub profile and maps optimal repos based on code vectors.
              </li>
              <li>
                <strong>Gemini Issue Translation:</strong> Parses dense multi-paragraph GitHub issues into bite-sized, beginner-friendly instructions.
              </li>
              <li>
                <strong>4-Week Roadmaps:</strong> Generates structured contribution plans leading up to Hacktoberfest and GSOC.
              </li>
            </ul>

            <div className="comic-action-buttons">
              <a
                href="https://openbridge-in.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn-primary"
              >
                LIVE DEMO <FaExternalLinkAlt size={11} />
              </a>
              <a
                href="https://github.com/Poojan2107/OpenBridge"
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn-secondary"
              >
                VIEW CODE <FaGithub size={13} />
              </a>
            </div>

            <div className="comic-speech-bubble bottom-bubble">
              &ldquo;Judge feedback: Exceptional architectural speed and practical developer utility!&rdquo;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenBridgeSpread;
