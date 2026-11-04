import { sound } from '../../../utils/audio';

const CoverPage = ({ onOpenBook }) => {
  return (
    <div className="ten-page-cover-inner" onClick={onOpenBook}>
      {/* Top comic header banner */}
      <div className="cover-top-strip">
        <div className="cover-issue-badge">
          <span>ISSUE #01</span>
          <span className="cover-date">2024–2028</span>
        </div>
        <div className="cover-strip-center">
          <span>STUDIO POOJAN PRESENTS</span>
        </div>
        <div className="cover-price-badge">
          <span>FREE</span>
          <span className="cover-price-sub">PURE CODE</span>
        </div>
      </div>

      {/* Main 3D Comic Title */}
      <div className="cover-title-hero">
        <div className="cover-title-bubble">THE EXTRAORDINARY SAGA OF</div>
        <h1 className="cover-giant-title">
          <span className="word-poojan">POOJAN</span>
          <span className="word-years">YEARS AWAY</span>
        </h1>
        <p className="cover-subtitle">B.TECH AI · FULL STACK DEVELOPER · SOFTWARE ENGINEER</p>
      </div>

      {/* Hero Visual Artwork / Comic Poster */}
      <div className="cover-art-container">
        <div className="cover-art-frame">
          <img
            src="/assets/poojan.png"
            alt="Poojan Shrivastav"
            className="cover-hero-photo"
            onError={(e) => {
              // Graceful fallback to hero logo if photo unavailable
              e.target.src = '/assets/hero-spiderman-logo.jpg';
            }}
          />
          <div className="cover-hero-overlay" />
          <div className="cover-halftone-burst" />

          {/* Comic floating callout badges */}
          <div className="cover-speech-balloon top-right">
            <span>&ldquo;BUILDING REAL AI AGENTS THAT ACTUALLY SHIP!&rdquo;</span>
          </div>

          <div className="cover-stat-stamp left-stamp">
            <span className="stamp-num">~96%</span>
            <span className="stamp-lbl">KARYAUP POST-JOIN COMMITS</span>
          </div>

          <div className="cover-stat-stamp right-stamp">
            <span className="stamp-num">19</span>
            <span className="stamp-lbl">INTENT GEMINI ENGINE</span>
          </div>
        </div>
      </div>

      {/* Bottom Comic Highlights */}
      <div className="cover-footer-highlights">
        <div className="cover-hl-item">
          <strong>FEATURING:</strong> KAI AGENT STREAMING · ANALYTICS HQ · OPENBRIDGE (RUNNER-UP)
        </div>
        <div className="cover-open-prompt">
          <span className="pulse-arrow">▶</span>
          <span>CLICK OR SWIPE TO TURN PAGES</span>
          <span className="pulse-arrow">◀</span>
        </div>
      </div>
    </div>
  );
};

export default CoverPage;
