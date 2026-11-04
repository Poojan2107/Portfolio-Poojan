const SideRails = ({ currentSpread, totalSpreads, spreadsData, onPrev, onNext }) => {
  const prevChapter = currentSpread > 0 ? spreadsData[currentSpread - 1] : null;
  const nextChapter = currentSpread < totalSpreads - 1 ? spreadsData[currentSpread + 1] : null;

  return (
    <>
      {/* Left Rail */}
      <div className={`ten-rail ten-rail-left ${currentSpread === 0 ? 'is-first' : ''}`}>
        <div className="ten-rail-content" onClick={onPrev} role="button" tabIndex={0}>
          <div className="ten-rail-vertical-text">
            <span className="ten-rail-year-label">
              {prevChapter ? prevChapter.romanOrNum : 'COVER'}
            </span>
          </div>
          <div className="ten-rail-meta">
            <span className="ten-rail-title">{prevChapter ? prevChapter.label : 'THE PROLOGUE'}</span>
            <span className="ten-rail-year">{prevChapter ? prevChapter.year : '2024'}</span>
          </div>
        </div>

        {/* Halftone dot decoration */}
        <div className="ten-halftone-dots left" />
      </div>

      {/* Right Rail */}
      <div className={`ten-rail ten-rail-right ${currentSpread === totalSpreads - 1 ? 'is-last' : ''}`}>
        <div className="ten-rail-content" onClick={onNext} role="button" tabIndex={0}>
          <div className="ten-rail-meta">
            <span className="ten-rail-title">{nextChapter ? nextChapter.label : 'THE EPILOGUE'}</span>
            <span className="ten-rail-year">{nextChapter ? nextChapter.year : '2026+'}</span>
          </div>
          <div className="ten-rail-vertical-text">
            <span className="ten-rail-year-label">
              {nextChapter ? nextChapter.romanOrNum : 'FINALE'}
            </span>
          </div>
        </div>

        {/* Halftone dot decoration */}
        <div className="ten-halftone-dots right" />
      </div>
    </>
  );
};

export default SideRails;
