const GenesisSpread = () => {
  return (
    <div className="ten-spread-inner">
      {/* Left Page: The Genesis */}
      <div className="ten-book-page left-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">YEAR 0 · 2024</span>
          <span className="comic-page-num">PAGE 01</span>
        </div>

        <div className="comic-grid-panels">
          {/* Panel 1: Gandhinagar Institute of Technology */}
          <div className="comic-panel panel-hero-accent">
            <div className="comic-panel-label">ORIGIN STORY</div>
            <h2 className="comic-panel-title">GANDHINAGAR INSTITUTE OF TECHNOLOGY</h2>
            <p className="comic-panel-body">
              Admitted to the <strong>B.Tech Artificial Intelligence</strong> program (2024–2028).
              Driven by a simple obsession: bridge academic machine learning theory with high-performance production engineering.
            </p>
            <div className="comic-speech-bubble">
              &ldquo;No toy tutorials. Every line of code should be built for real scale.&rdquo;
            </div>
          </div>

          {/* Panel 2: Foundations & Low-Level Rigor */}
          <div className="comic-panel panel-sub">
            <div className="comic-panel-label">ALGORITHMIC FOUNDATIONS</div>
            <div className="comic-tags-row">
              <span className="comic-badge">C++</span>
              <span className="comic-badge">PYTHON</span>
              <span className="comic-badge">DATA STRUCTURES</span>
              <span className="comic-badge">OBJECT-ORIENTED DESIGN</span>
            </div>
            <p className="comic-panel-body-sm">
              Deep dive into algorithmic complexity, memory management, and neural network fundamentals. Built algorithmic intuition that makes high-throughput web architectures second nature.
            </p>
          </div>
        </div>
      </div>

      {/* Right Page: The Awakening */}
      <div className="comic-spine-fold" />
      <div className="ten-book-page right-page">
        <div className="comic-page-header">
          <span className="comic-chapter-tag">THE AWAKENING</span>
          <span className="comic-page-num">PAGE 02</span>
        </div>

        <div className="comic-grid-panels">
          {/* Panel 3: Moving into Modern Full Stack */}
          <div className="comic-panel panel-split">
            <div className="comic-panel-label">EVOLUTION TO FULL STACK</div>
            <h3 className="comic-panel-subhead">TURNING MATHEMATICS INTO INTERFACES</h3>
            <p className="comic-panel-body">
              Mastered the modern web ecosystem: <strong>React, Node.js, Express, TypeScript, and Tailwind CSS</strong>.
              Bridging the gap between raw backend compute and buttery 60fps frontend user experiences.
            </p>

            <div className="comic-callout-box">
              <div className="callout-icon">⚡</div>
              <div className="callout-text">
                <strong>THE CRITICAL REALIZATION:</strong> An AI model is only as powerful as the architecture surrounding it — streaming UX, caching, latency budgets, and seamless integration.
              </div>
            </div>
          </div>

          {/* Panel 4: Looking ahead to 2025 */}
          <div className="comic-panel panel-footer-note">
            <div className="comic-teaser-strip">
              <span>NEXT MISSION: THE ARENA BECKONS...</span>
              <span className="teaser-arrow">→</span>
            </div>
            <p className="comic-panel-body-sm">
              With foundational skills forged, 2025 marks the entrance into high-stakes hackathons, competitive LLM building, and real-world client platforms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GenesisSpread;
