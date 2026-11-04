import { FaExternalLinkAlt, FaRocket, FaFire } from 'react-icons/fa';

const KaryaUpSpread = ({ onOpenCaseStudy }) => {
  return (
    <div className="ten-spread-inner">
      {/* Left Page: The SaaS Takeover */}
      <div className="ten-book-page left-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">YEAR 2 · 2026 · FLAGSHIP SAAS</span>
          <span className="comic-page-num">PAGE 05</span>
        </div>

        <div className="comic-grid-panels">
          <div className="comic-panel panel-hero-accent">
            <div className="stat-banner-strip">
              <FaFire className="fire-icon" />
              <span>PRIMARY CONTRIBUTOR: ~96% OF POST-JOIN COMMITS</span>
            </div>
            <h2 className="comic-panel-title">KARYAUP AI CRM & MARKETING PLATFORM</h2>
            <p className="comic-panel-body">
              Joined on July 7, 2026 on an early-stage live MVP. Stepped up to become the primary driver across the entire web stack, shipping high-velocity production code and critical infrastructure.
            </p>

            <div className="comic-img-frame">
              <img
                src="/assets/karyaup_crm.png"
                alt="KaryaUp AI CRM"
                className="comic-screenshot"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            </div>

            <div className="comic-badge-grid">
              <div className="badge-item">
                <span className="badge-val">160</span>
                <span className="badge-lbl">POST-JOIN COMMITS</span>
              </div>
              <div className="badge-item">
                <span className="badge-val">~96%</span>
                <span className="badge-lbl">REPO OWNERSHIP</span>
              </div>
              <div className="badge-item">
                <span className="badge-val">100%</span>
                <span className="badge-lbl">IN PRODUCTION</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Page: Productionizing KAI & Infrastructure */}
      <div className="comic-spine-fold" />
      <div className="ten-book-page right-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">ENGINEERING TRIUMPHS</span>
          <span className="comic-page-num">PAGE 06</span>
        </div>

        <div className="comic-grid-panels">
          <div className="comic-panel panel-tech-breakdown">
            <div className="comic-panel-label">PRODUCTION BREAKTHROUGHS</div>

            <div className="karyaup-feat-card">
              <h4 className="feat-title">🤖 KAI AGENT PRODUCTIONIZATION</h4>
              <p className="feat-desc">
                Solved buffered AI stream stalls through <strong>1KB proxy whitespace flushing</strong>, sub-second TTFB, multi-stage fallback timeouts, and silk particle agent UX.
              </p>
            </div>

            <div className="karyaup-feat-card">
              <h4 className="feat-title">📊 ANALYTICS HQ & DEMOGRAPHY</h4>
              <p className="feat-desc">
                Architected in-house first-party analytics engine with IP geo tracking, bot filtering, and live demographic conversion funnel metrics.
              </p>
            </div>

            <div className="karyaup-feat-card">
              <h4 className="feat-title">☁️ S3 / CLOUDFRONT & VERCEL MIGRATION</h4>
              <p className="feat-desc">
                Migrated entire media asset layer to AWS S3 & CloudFront CDN, cut page weight, launched IP-based geo pricing, and hardened SPA SEO.
              </p>
            </div>

            <div className="comic-action-buttons">
              <a
                href="https://karyaup.com"
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn-primary"
              >
                VISIT KARYAUP.COM <FaExternalLinkAlt size={11} />
              </a>
              <button
                type="button"
                className="comic-btn-secondary"
                onClick={() => onOpenCaseStudy && onOpenCaseStudy('KaryaUp')}
              >
                CASE STUDY LOG <FaRocket size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KaryaUpSpread;
