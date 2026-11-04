import { FaExternalLinkAlt } from 'react-icons/fa';

const AgencySpread = () => {
  return (
    <div className="ten-spread-inner">
      {/* Left Page: 13 UTOPIA Client Deliveries */}
      <div className="ten-book-page left-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">AGENCY TRACK · 13 UTOPIA</span>
          <span className="comic-page-num">PAGE 07</span>
        </div>

        <div className="comic-grid-panels">
          <div className="comic-panel panel-hero-accent">
            <div className="comic-panel-label">GREENFIELD CLIENT DELIVERIES FROM SCRATCH</div>
            <h3 className="comic-panel-title">13 UTOPIA ENTERPRISE WORK</h3>

            <div className="agency-cards-mini">
              {/* FormX */}
              <div className="agency-mini-item">
                <div className="agency-mini-header">
                  <strong>FORMX CONSULTANTS</strong>
                  <a href="https://formxconsultants.com" target="_blank" rel="noopener noreferrer" className="mini-link">
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
                <p>40+ page enterprise visa & migration portal. Custom brand token design system, interactive mega-menu portals, Next.js 16.</p>
              </div>

              {/* AIA Engineering */}
              <div className="agency-mini-item">
                <div className="agency-mini-header">
                  <strong>AIA ENGINEERING</strong>
                  <a href="https://aia-engineering.vercel.app" target="_blank" rel="noopener noreferrer" className="mini-link">
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
                <p>Figma-faithful corporate homepage. Synchronized background hero film playback, Framer Motion reveal animations, Next.js.</p>
              </div>

              {/* Navkar Tubes */}
              <div className="agency-mini-item">
                <div className="agency-mini-header">
                  <strong>NAVKAR TUBES & TOOLS</strong>
                  <a href="https://navkar-tubes-and-pipes.vercel.app" target="_blank" rel="noopener noreferrer" className="mini-link">
                    <FaExternalLinkAlt size={10} />
                  </a>
                </div>
                <p>Industrial B2B platform. Custom interactive pipe weight calculator, serverless inquiry forms, Zod schema validation, SEO launch.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Page: Oneverce Freelance & Travebie */}
      <div className="comic-spine-fold" />
      <div className="ten-book-page right-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">FREELANCE VENTURE · ONEVERCE</span>
          <span className="comic-page-num">PAGE 08</span>
        </div>

        <div className="comic-grid-panels">
          <div className="comic-panel panel-tech-breakdown">
            <div className="stat-banner-strip">
              <span>ONEVERCE FREELANCE CO-FOUNDER</span>
            </div>
            <h3 className="comic-panel-title">TRAVEBIE: 19-INTENT GEMINI ENGINE</h3>
            <p className="comic-panel-body">
              Engineered Travebie — an intelligent AI travel planning ecosystem with dynamic card rendering and complex natural language intent classification.
            </p>

            <div className="travebie-highlights-box">
              <div className="travebie-hl">
                <span className="hl-num">19</span>
                <div>
                  <strong>Intent Detection Engine:</strong> Maps user inquiries into 19 structured travel intents using Gemini AI structured output.
                </div>
              </div>
              <div className="travebie-hl">
                <span className="hl-num">18</span>
                <div>
                  <strong>Chat Card Components:</strong> Dynamic cards for flights, hotels, weather, itineraries, interactive maps, and budget forecasts.
                </div>
              </div>
              <div className="travebie-hl">
                <span className="hl-num">E2E</span>
                <div>
                  <strong>Production Hardening:</strong> Playwright end-to-end automated testing suites + PWA offline service workers.
                </div>
              </div>
            </div>

            <div className="comic-speech-bubble bottom-bubble">
              &ldquo;Separately co-founded with a peer. Proves applied AI integration with real-time UI card systems.&rdquo;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgencySpread;
