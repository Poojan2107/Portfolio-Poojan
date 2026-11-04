import { useState, useEffect } from 'react';
import IntroScreen from './components/ten-studio/IntroScreen';
import Header from './components/ten-studio/Header';
import ComicBook from './components/ten-studio/ComicBook';
import SideRails from './components/ten-studio/SideRails';
import YearsDrawer from './components/ten-studio/YearsDrawer';
import AboutModal from './components/ten-studio/AboutModal';
import CaseStudyModal from './components/ten-studio/CaseStudyModal';
import ResumeModal from './components/ResumeModal';
import { sound } from './utils/audio';

const SPREADS_DATA = [
  {
    id: 'cover',
    romanOrNum: 'COVER',
    year: '2024–2028',
    label: 'PROLOGUE',
    caption: 'TEN YEARS AWAY... A COMIC OF A TRUE STORY, OURS. POOJAN P. SHRIVASTAV EDITION.',
  },
  {
    id: 'genesis',
    romanOrNum: 'YEAR 0',
    year: '2024',
    label: 'THE GENESIS',
    caption: 'YEAR 0: ADMITTED TO B.TECH ARTIFICIAL INTELLIGENCE @ GIT. MASTERING ALGORITHMS & SYSTEMS.',
  },
  {
    id: 'openbridge',
    romanOrNum: 'YEAR 1',
    year: '2025',
    label: 'OPENBRIDGE',
    caption: 'YEAR 1: RUNNER-UP AT BUILD WITH AI AHMEDABAD (GOOGLE FOR DEVELOPERS ECOSYSTEM).',
  },
  {
    id: 'karyaup',
    romanOrNum: 'YEAR 2',
    year: '2026',
    label: 'KARYAUP SAAS',
    caption: 'YEAR 2: PRIMARY CONTRIBUTOR (~96% POST-JOIN COMMITS), KAI STREAMING AGENT & ANALYTICS HQ.',
  },
  {
    id: 'agency',
    romanOrNum: 'YEAR 2.5',
    year: '2026',
    label: 'AGENCY & FREELANCE',
    caption: 'YEAR 2: 13 UTOPIA CLIENT TITANS (FORMX, AIA, NAVKAR) + TRAVEBIE 19-INTENT GEMINI ENGINE.',
  },
  {
    id: 'dossier',
    romanOrNum: 'EPILOGUE',
    year: '2026+',
    label: 'DOSSIER & CONTACT',
    caption: 'EPILOGUE: TECHNICAL ARSENAL, COMPLETE SYSTEM SPECS & TRANSMISSION DISPATCH.',
  },
];

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [currentSpread, setCurrentSpread] = useState(0);

  // Modals state
  const [isYearsOpen, setIsYearsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const handleEnter = (withSound) => {
    setIsAudioMuted(!withSound);
    setHasEntered(true);
  };

  const handleToggleAudio = () => {
    sound.init();
    const nextState = !isAudioMuted;
    setIsAudioMuted(nextState);
    sound.setMuted(nextState);
    if (!nextState) {
      sound.playClick();
      sound.startAmbient();
    } else {
      sound.stopAmbient();
    }
  };

  const handleSpreadChange = (newIndex) => {
    if (newIndex >= 0 && newIndex < SPREADS_DATA.length) {
      setCurrentSpread(newIndex);
    }
  };

  return (
    <div className="ten-app-container">
      {/* Intro Overlay */}
      {!hasEntered && <IntroScreen onEnter={handleEnter} />}

      {/* Main Comic Studio Experience */}
      <div className={`ten-main-layout ${hasEntered ? 'is-active' : 'is-hidden'}`}>
        {/* Glow vignette perimeter */}
        <div className="ten-vignette-glow" />

        {/* Top Header */}
        <Header
          onOpenYears={() => setIsYearsOpen(true)}
          onOpenAbout={() => setIsAboutOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
          isAudioMuted={isAudioMuted}
          onToggleAudio={handleToggleAudio}
        />

        {/* Side Typography Rails */}
        <SideRails
          currentSpread={currentSpread}
          totalSpreads={SPREADS_DATA.length}
          spreadsData={SPREADS_DATA}
          onPrev={() => handleSpreadChange(currentSpread - 1)}
          onNext={() => handleSpreadChange(currentSpread + 1)}
        />

        {/* Main 3D Comic Book Reader */}
        <ComicBook
          currentSpread={currentSpread}
          onSpreadChange={handleSpreadChange}
          spreadsData={SPREADS_DATA}
          onOpenCaseStudy={(slug) => setActiveCaseStudy(slug)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        {/* Modals & Drawers */}
        <YearsDrawer
          isOpen={isYearsOpen}
          onClose={() => setIsYearsOpen(false)}
          currentSpread={currentSpread}
          onSelectSpread={(idx) => handleSpreadChange(idx)}
          spreadsData={SPREADS_DATA}
        />

        <AboutModal
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
          onOpenResume={() => setIsResumeOpen(true)}
        />

        <CaseStudyModal
          projectSlug={activeCaseStudy}
          isOpen={Boolean(activeCaseStudy)}
          onClose={() => setActiveCaseStudy(null)}
        />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </div>
  );
}

export default App;
