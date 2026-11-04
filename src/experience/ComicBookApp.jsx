import { useCallback, useEffect, useRef, useState } from 'react';
import { useDrag } from '@use-gesture/react';
import * as THREE from 'three';
import IntroGate from './IntroGate';
import FlipBook from './FlipBook';
import { buildBookPages } from './bookPages';
import { buildTextures } from './drawPageTexture';
import SpideyMark from '../components/SpideyMark';
import { PROFILE } from '../content';

const ComicBookApp = ({ onOpenResume, onClassic }) => {
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [canvases, setCanvases] = useState(null);
  const [pages, setPages] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loadError, setLoadError] = useState(null);
  const dragProgress = useRef(0);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = buildBookPages();
        const built = await buildTextures(data);
        if (cancelled) return;
        setPages(data);
        setCanvases(built.map((b) => b.canvas));
      } catch (err) {
        if (!cancelled) setLoadError(err?.message || 'Failed to build comic');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const bind = useDrag(
    ({ active, movement: [mx], last }) => {
      if (!entered || !canvases) return;
      if (active) {
        dragProgress.current = THREE.MathUtils.clamp((-mx / 260) * Math.PI, -Math.PI, 0);
      }
      if (last) {
        const shouldNext = dragProgress.current < -Math.PI * 0.32;
        const shouldPrev = mx > 55 && dragProgress.current > -0.2;
        dragProgress.current = 0;
        setCurrent((c) => {
          if (shouldNext) return Math.min(c + 1, canvases.length - 1);
          if (shouldPrev) return Math.max(c - 1, 0);
          return c;
        });
      }
    },
    { axis: 'x', filterTaps: true, pointer: { touch: true } }
  );

  const enter = useCallback((withSound) => {
    setSoundOn(Boolean(withSound));
    setEntered(true);
  }, []);

  useEffect(() => {
    if (!entered || !canvases) return undefined;
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        setCurrent((c) => Math.min(c + 1, canvases.length - 1));
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrent((c) => Math.max(c - 1, 0));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [entered, canvases]);

  const label = pages[current];

  if (!entered) {
    return <IntroGate onEnter={enter} />;
  }

  return (
    <div className="comic-book-app">
      <header className="comic-book-chrome">
        <button type="button" className="comic-chrome-pill" onClick={() => setCurrent(0)}>
          Issues
        </button>
        <div className="comic-chrome-brand">
          <SpideyMark size={22} />
          <span>{PROFILE.shortName.toUpperCase()}</span>
        </div>
        <div className="comic-chrome-right">
          <button
            type="button"
            className="comic-chrome-link"
            aria-pressed={soundOn}
            onClick={() => setSoundOn((v) => !v)}
          >
            {soundOn ? 'Sound on' : 'Sound off'}
          </button>
          <button type="button" className="comic-chrome-link" onClick={onOpenResume}>
            Resume
          </button>
          <button type="button" className="comic-chrome-link" onClick={onClassic}>
            Classic
          </button>
        </div>
      </header>

      <div className="comic-book-stage" {...bind()}>
        {loadError && <p className="comic-book-error">{loadError}</p>}
        {!canvases && !loadError && <p className="comic-book-loading">Printing pages…</p>}
        {canvases && (
          <FlipBook canvases={canvases} current={current} dragProgress={dragProgress} />
        )}
      </div>

      <footer className="comic-book-foot">
        <p className="comic-swipe-hint">swipe to turn pages</p>
        <div className="comic-page-controls">
          <button
            type="button"
            className="comic-chrome-link"
            disabled={current <= 0}
            onClick={() => setCurrent((c) => Math.max(c - 1, 0))}
          >
            Prev
          </button>
          <p className="comic-page-meta">
            {label ? (
              <>
                <span>{label.issue || label.title || label.kind}</span>
                <span>
                  {current + 1} / {pages.length}
                </span>
              </>
            ) : null}
          </p>
          <button
            type="button"
            className="comic-chrome-link"
            disabled={!canvases || current >= canvases.length - 1}
            onClick={() => setCurrent((c) => Math.min(c + 1, canvases.length - 1))}
          >
            Next
          </button>
        </div>
      </footer>
    </div>
  );
};

export default ComicBookApp;
