import { useState, useRef, useEffect } from 'react';
import CoverPage from './pages/CoverPage';
import GenesisSpread from './pages/GenesisSpread';
import OpenBridgeSpread from './pages/OpenBridgeSpread';
import KaryaUpSpread from './pages/KaryaUpSpread';
import AgencySpread from './pages/AgencySpread';
import DossierSpread from './pages/DossierSpread';
import { sound } from '../../utils/audio';

const ComicBook = ({
  currentSpread,
  onSpreadChange,
  spreadsData,
  onOpenCaseStudy,
  onOpenResume,
}) => {
  const containerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [flipDirection, setFlipDirection] = useState(null); // 'next' or 'prev'
  const [isFlipping, setIsFlipping] = useState(false);

  const isFlippingRef = useRef(false);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSpread, spreadsData.length]);

  const handleNext = () => {
    if (isFlippingRef.current || currentSpread >= spreadsData.length - 1) return;
    isFlippingRef.current = true;
    setIsFlipping(true);
    setFlipDirection('next');
    sound.playPageTurn();
    setTimeout(() => {
      onSpreadChange(currentSpread + 1);
      setIsFlipping(false);
      setFlipDirection(null);
      isFlippingRef.current = false;
    }, 380);
  };

  const handlePrev = () => {
    if (isFlippingRef.current || currentSpread <= 0) return;
    isFlippingRef.current = true;
    setIsFlipping(true);
    setFlipDirection('prev');
    sound.playPageTurn();
    setTimeout(() => {
      onSpreadChange(currentSpread - 1);
      setIsFlipping(false);
      setFlipDirection(null);
      isFlippingRef.current = false;
    }, 380);
  };

  // Touch and Mouse drag handlers
  const handleDragStart = (clientX) => {
    setIsDragging(true);
    setStartX(clientX);
    setDragOffset(0);
  };

  const handleDragMove = (clientX) => {
    if (!isDragging) return;
    const diff = clientX - startX;
    setDragOffset(diff);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -60) {
      handleNext();
    } else if (dragOffset > 60) {
      handlePrev();
    }
    setDragOffset(0);
  };

  // Render current spread content
  const renderSpreadContent = () => {
    switch (currentSpread) {
      case 0:
        return <CoverPage onOpenBook={handleNext} />;
      case 1:
        return <GenesisSpread />;
      case 2:
        return <OpenBridgeSpread />;
      case 3:
        return (
          <KaryaUpSpread
            onOpenCaseStudy={(slug) => onOpenCaseStudy && onOpenCaseStudy(slug)}
          />
        );
      case 4:
        return <AgencySpread />;
      case 5:
        return <DossierSpread onOpenResume={onOpenResume} />;
      default:
        return <CoverPage onOpenBook={handleNext} />;
    }
  };

  const currentMeta = spreadsData[currentSpread] || spreadsData[0];

  return (
    <div className="ten-book-stage">
      {/* Interactive 3D Book Container */}
      <div
        ref={containerRef}
        className={`ten-book-container ${currentSpread === 0 ? 'is-cover-mode' : 'is-spread-mode'} ${
          isFlipping ? `flipping-${flipDirection}` : ''
        }`}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => handleDragMove(e.clientX)}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
        onTouchEnd={handleDragEnd}
      >
        {/* Realistic Curved Book Drop Shadow */}
        <div className="ten-book-shadow" />

        {/* The 3D Book Paper Spread */}
        <div
          className="ten-book-spread"
          style={{
            transform: isDragging
              ? `perspective(1400px) rotateY(${dragOffset * 0.05}deg)`
              : undefined,
          }}
        >
          {renderSpreadContent()}
        </div>

        {/* Click zones for quick navigation */}
        {currentSpread > 0 && (
          <button
            type="button"
            className="ten-book-click-zone zone-left"
            onClick={handlePrev}
            aria-label="Previous page"
          />
        )}
        {currentSpread < spreadsData.length - 1 && (
          <button
            type="button"
            className="ten-book-click-zone zone-right"
            onClick={handleNext}
            aria-label="Next page"
          />
        )}
      </div>

      {/* Bottom Information & Navigation Prompt */}
      <div className="ten-book-bottom-bar">
        {/* Narrative caption */}
        <div className="ten-bottom-narrative">
          <p>{currentMeta.caption}</p>
        </div>

        {/* Swipe prompt */}
        <div className="ten-swipe-prompt">
          <span className="ten-swipe-hand">👈</span>
          <span className="ten-swipe-text">swipe to turn pages</span>
          <span className="ten-swipe-hand">👉</span>
        </div>

        {/* Watermark */}
        <div className="ten-bottom-watermark">
          <span>poojan.dev</span>
        </div>
      </div>
    </div>
  );
};

export default ComicBook;
