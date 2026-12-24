import { useEffect, useRef, useState } from 'react';

// Ambient background. Particles run as CSS animations and the pointer light is positioned with CSS
// variables, so neither re-renders React nor keeps the main thread busy.
const ReactiveBackground = () => {
  const [particles, setParticles] = useState([]);
  const light = useRef(null);

  useEffect(() => {
    const small = window.matchMedia('(max-width: 900px)').matches;
    setParticles(
      Array.from({ length: small ? 14 : 40 }, (_, id) => ({
        id,
        size: Math.random() * 3 + 1,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * -20,
      })),
    );

    // The pointer light only makes sense with a mouse.
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        light.current?.style.setProperty('--px', `${e.clientX}px`);
        light.current?.style.setProperty('--py', `${e.clientY}px`);
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className="bg-void" />
      <div className="bg-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            style={{
              left: `${p.left}vw`,
              top: `${p.top}vh`,
              width: p.size,
              height: p.size,
              boxShadow: `0 0 ${p.size * 2}px rgba(255,255,255,0.8)`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>
      <div className="bg-light" ref={light}>
        <div className="bg-light__grid" />
        <div className="bg-light__spot" />
      </div>
    </div>
  );
};

export default ReactiveBackground;
