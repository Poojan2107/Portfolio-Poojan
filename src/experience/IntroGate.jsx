import { useEffect, useState } from 'react';

const IntroGate = ({ onEnter }) => {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(100, Math.floor(((now - start) / 1400) * 100));
      setProgress(p);
      if (p < 100) {
        frame = requestAnimationFrame(tick);
      } else {
        setReady(true);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="comic-gate">
      <div className="comic-gate-year">2026</div>
      {!ready ? (
        <p className="comic-gate-pct">{progress}%</p>
      ) : (
        <div className="comic-gate-actions">
          <p className="comic-gate-hint">enable sound for a better experience</p>
          <button type="button" className="comic-gate-btn" onClick={() => onEnter(true)}>
            enter with sound
          </button>
          <button type="button" className="comic-gate-btn" onClick={() => onEnter(false)}>
            enter without sound
          </button>
        </div>
      )}
    </div>
  );
};

export default IntroGate;
