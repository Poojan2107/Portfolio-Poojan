import { useState } from 'react';
import { sound } from '../../utils/audio';

const Header = ({ onOpenYears, onOpenAbout, onOpenResume, isAudioMuted, onToggleAudio }) => {
  return (
    <header className="ten-header">
      {/* Top bar container */}
      <div className="ten-header-inner">
        {/* Left: YEARS button */}
        <div className="ten-header-left">
          <button
            type="button"
            className="ten-nav-tab ten-nav-years"
            onClick={() => {
              sound.playClick();
              onOpenYears();
            }}
            onMouseEnter={() => sound.playHover()}
          >
            YEARS
          </button>
        </div>

        {/* Center: Iconic Retro Comic Sunburst Badge */}
        <div className="ten-header-center">
          <div className="ten-comic-badge">
            <div className="ten-badge-rays">
              <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                <polygon points="100,60 0,0 200,0" fill="rgba(255,255,255,0.85)" stroke="#111" strokeWidth="1.5" />
                <line x1="100" y1="60" x2="20" y2="0" stroke="#111" strokeWidth="1" />
                <line x1="100" y1="60" x2="45" y2="0" stroke="#111" strokeWidth="1" />
                <line x1="100" y1="60" x2="70" y2="0" stroke="#111" strokeWidth="1" />
                <line x1="100" y1="60" x2="100" y2="0" stroke="#111" strokeWidth="1" />
                <line x1="100" y1="60" x2="130" y2="0" stroke="#111" strokeWidth="1" />
                <line x1="100" y1="60" x2="155" y2="0" stroke="#111" strokeWidth="1" />
                <line x1="100" y1="60" x2="180" y2="0" stroke="#111" strokeWidth="1" />
              </svg>
            </div>
            <div className="ten-badge-title-wrap">
              <span className="ten-badge-tag">STUDIO POOJAN</span>
              <h1 className="ten-badge-title">
                <span className="line1">YEARS</span>
                <span className="line2">AWAY</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Right: ABOUT & Controls */}
        <div className="ten-header-right">
          <button
            type="button"
            className="ten-nav-tab ten-nav-about"
            onClick={() => {
              sound.playClick();
              onOpenAbout();
            }}
            onMouseEnter={() => sound.playHover()}
          >
            ABOUT
          </button>

          <div className="ten-header-controls">
            <button
              type="button"
              className="ten-resume-btn"
              onClick={() => {
                sound.playClick();
                onOpenResume();
              }}
              onMouseEnter={() => sound.playHover()}
            >
              RESUME
            </button>

            <span className="ten-lang-switch">
              <span className="ten-lang-active">EN</span>
            </span>

            <button
              type="button"
              className={`ten-audio-toggle ${isAudioMuted ? 'muted' : 'active'}`}
              onClick={() => {
                onToggleAudio();
              }}
              onMouseEnter={() => sound.playHover()}
              aria-label={isAudioMuted ? 'Enable Audio' : 'Mute Audio'}
            >
              {isAudioMuted ? (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
                  <line x1="23" y1="9" x2="17" y2="15" />
                  <line x1="17" y1="9" x2="23" y2="15" />
                </svg>
              ) : (
                <div className="ten-equalizer-bars">
                  <span className="bar bar-1" />
                  <span className="bar bar-2" />
                  <span className="bar bar-3" />
                  <span className="bar bar-4" />
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
