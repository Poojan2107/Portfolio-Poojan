import { useState, useEffect } from 'react';
import { sound } from '../../utils/audio';

const IntroScreen = ({ onEnter }) => {
  const [year, setYear] = useState(2020);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Accelerating year counter up to 2026
    let currentYear = 2020;
    const interval = setInterval(() => {
      currentYear += 1;
      setYear(currentYear);
      if (currentYear >= 2026) {
        clearInterval(interval);
        setIsReady(true);
      }
    }, 180);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = (withSound) => {
    sound.init();
    if (withSound) {
      sound.setMuted(false);
      sound.playClick();
      sound.startAmbient();
    } else {
      sound.setMuted(true);
    }
    onEnter(withSound);
  };

  return (
    <div className="ten-intro-screen">
      <div className="ten-intro-vignette" />
      <div className="ten-intro-halftone" />

      <div className="ten-intro-content">
        <p className="ten-intro-top-note">enable sound for a better experience</p>

        <div className="ten-intro-year-display">
          <span className="ten-intro-year-num">{year}</span>
        </div>

        <div className={`ten-intro-actions ${isReady ? 'visible' : ''}`}>
          <button
            type="button"
            className="ten-retro-btn ten-btn-sound"
            onClick={() => handleEnter(true)}
            onMouseEnter={() => sound.playHover()}
          >
            ENTER WITH SOUND
          </button>
          <button
            type="button"
            className="ten-retro-btn ten-btn-silent"
            onClick={() => handleEnter(false)}
            onMouseEnter={() => sound.playHover()}
          >
            ENTER WITHOUT SOUND
          </button>
        </div>

        <p className="ten-intro-subtext">yess... a comic of a true story, ours.</p>
      </div>
    </div>
  );
};

export default IntroScreen;
