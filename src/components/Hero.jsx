import { PERSONAL_DETAILS } from '../constants';
import { motion } from 'framer-motion';

const Hero = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
        padding: '6rem 0 4rem',
      }}
    >
      {/* Massive Abstract Typography Background */}
      <div aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '100vw',
          zIndex: 0,
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 0.04,
        }}
      >
        <div
          style={{
            fontSize: '25vw',
            margin: '-5vw 0',
            fontWeight: '900',
            lineHeight: 0.8,
            color: '#ffffff',
            fontFamily: 'var(--font-display)',
            whiteSpace: 'nowrap',
          }}
        >
          POOJAN
        </div>
        <div
          style={{
            fontSize: '25vw',
            margin: '-5vw 0',
            fontWeight: '900',
            lineHeight: 0.8,
            fontFamily: 'var(--font-display)',
            whiteSpace: 'nowrap',
            WebkitTextStroke: '2px #fff',
            color: 'transparent',
          }}
        >
          SHRIVASTAV
        </div>
      </div>

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.12, delayChildren: 0.2 },
            },
          }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Designation */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } },
            }}
            style={{
              fontFamily: 'var(--font-code)',
              color: '#888888',
              fontSize: 'clamp(0.75rem, 1.2vw, 0.9rem)',
              letterSpacing: '0.32em',
              textTransform: 'uppercase',
              marginBottom: '1.5rem',
            }}
          >
            Full-Stack Product Engineer · AI
          </motion.p>

          {/* Name: one heading, two animated lines */}
          <h1 style={{ margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ overflow: 'hidden', padding: '0 1rem', position: 'relative' }}>
            <motion.span
              variants={{
                hidden: { y: '100%', opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
              }}
              style={{
                fontSize: 'clamp(4rem, 12vw, 10rem)',
                fontWeight: '900',
                lineHeight: '0.9',
                margin: 0,
                letterSpacing: '-0.03em',
                fontFamily: 'var(--font-display)',
                position: 'relative',
                textTransform: 'uppercase',
                WebkitTextStroke: '1.5px rgba(255,255,255,0.45)',
                color: 'transparent',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <motion.span
                aria-hidden="true"
                className="hero-shimmer"
                data-text="POOJAN"
                animate={{ backgroundPosition: ['200% 0%', '-200% 0%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background:
                    'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), rgba(255,255,255,0.5), rgba(255,255,255,0.2), transparent)',
                  backgroundSize: '200% 100%',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  WebkitTextStroke: '0px',
                  zIndex: 2,
                  pointerEvents: 'none',
                }}
              />
              POOJAN
            </motion.span>
          </div>{' '}
          <div style={{ overflow: 'hidden', padding: '0 1rem', position: 'relative' }}>
            <motion.span
              variants={{
                hidden: { y: '100%', opacity: 0 },
                visible: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } },
              }}
              style={{
                fontSize: 'clamp(2.8rem, 7vw, 6rem)',
                fontWeight: '900',
                lineHeight: '0.95',
                margin: 0,
                letterSpacing: '-2px',
                color: '#ffffff',
                fontFamily: 'var(--font-display)',
                position: 'relative',
                display: 'inline-block',
              }}
            >
              P. SHRIVASTAV
            </motion.span>
          </div>
          </h1>

          {/* Short Description */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.4 } },
            }}
            style={{
              marginTop: '2rem',
              maxWidth: '540px',
              color: '#999999',
              fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
              lineHeight: '1.6',
              fontFamily: 'var(--font-main)',
              padding: '0 1rem',
            }}
          >
            {PERSONAL_DETAILS.headline}
          </motion.p>

          <motion.div
            className="hero-cta"
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, delay: 0.55 } },
            }}
          >
            <a className="hero-cta__primary" href="#work">View my work</a>
            <button type="button" className="hero-cta__secondary" onClick={onOpenResume}>Resume</button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
