import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Work from './components/Work';
import TechStack from './components/TechStack';
import Community from './components/Community';
import StackMarquee from './components/StackMarquee';
import { EntwicklerEgg, EntwicklerSignature } from './components/Entwickler';
import Contact from './components/Contact';
import ReactiveBackground from './components/ReactiveBackground';
import HeroicIntro from './components/HeroicIntro';
import ResumeModal from './components/ResumeModal';
import { PERSONAL_DETAILS } from './constants';
import { Analytics } from '@vercel/analytics/react';

const SectionBrackets = () => {
    return (
        <div style={{ position: 'absolute', inset: '2rem', pointerEvents: 'none', zIndex: 0 }}>
            {/* Top Left */}
            <motion.div 
                initial={{ width: 0, height: 0, opacity: 0 }}
                whileInView={{ width: '40px', height: '40px', opacity: 0.3 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'absolute', top: 0, left: 0, borderLeft: '1px solid #fff', borderTop: '1px solid #fff' }}
            />
            {/* Top Right */}
            <motion.div 
                initial={{ width: 0, height: 0, opacity: 0 }}
                whileInView={{ width: '40px', height: '40px', opacity: 0.3 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'absolute', top: 0, right: 0, borderRight: '1px solid #fff', borderTop: '1px solid #fff' }}
            />
            {/* Bottom Left */}
            <motion.div 
                initial={{ width: 0, height: 0, opacity: 0 }}
                whileInView={{ width: '40px', height: '40px', opacity: 0.3 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'absolute', bottom: 0, left: 0, borderLeft: '1px solid #fff', borderBottom: '1px solid #fff' }}
            />
            {/* Bottom Right */}
            <motion.div 
                initial={{ width: 0, height: 0, opacity: 0 }}
                whileInView={{ width: '40px', height: '40px', opacity: 0.3 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                style={{ position: 'absolute', bottom: 0, right: 0, borderRight: '1px solid #fff', borderBottom: '1px solid #fff' }}
            />
        </div>
    );
};

function App() {
  // Play the intro once per browser session, and never for reduced-motion users.
  // At build time (prerender) there is no window: render the content, not the intro.
  const [showIntro, setShowIntro] = useState(() =>
    typeof window !== 'undefined' &&
    !sessionStorage.getItem('introSeen') &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const endIntro = useCallback(() => {
    sessionStorage.setItem('introSeen', '1');
    setShowIntro(false);
  }, []);
  const [isResumeOpen, setIsResumeOpen] = useState(false);


  return (
    <div className="App">
      <Analytics />
       <AnimatePresence mode='wait'>
        {showIntro ? (
          <HeroicIntro key="intro" onComplete={endIntro} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
              <ReactiveBackground />
              
              {/* Subtle CRT / Scanline Overlay */}
              <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  width: '100vw',
                  height: '100vh',
                  background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.1) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.01), rgba(0, 255, 0, 0.01), rgba(0, 0, 255, 0.01))',
                  backgroundSize: '100% 4px, 3px 100%',
                  pointerEvents: 'none',
                  zIndex: 9999,
                  opacity: 0.3
              }}></div>

              <Navbar onOpenResume={() => setIsResumeOpen(true)} />
              <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
              
              {/* Left Persistent Socials */}
              <motion.div className="side-rail"
                 initial={{ opacity: 0, x: -50 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ duration: 1, delay: 0.5 }}
                 style={{
                     position: 'fixed',
                     left: '40px',
                     bottom: '0',
                     display: 'flex',
                     flexDirection: 'column',
                     alignItems: 'center',
                     gap: '2rem',
                     zIndex: 1000,
                     mixBlendMode: 'difference'
                 }}
              >
                 <a href={PERSONAL_DETAILS.social.github} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', fontSize: '1.2rem', transition: 'transform 0.3s' }} className="hover:scale-125">
                     <FaGithub />
                 </a>
                 <a href={PERSONAL_DETAILS.social.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#fff', fontSize: '1.2rem', transition: 'transform 0.3s' }} className="hover:scale-125">
                     <FaLinkedin />
                 </a>
                 <div style={{ width: '1px', height: '100px', background: 'rgba(255,255,255,0.4)', marginTop: '0.5rem' }}></div>
              </motion.div>

              {/* Right Persistent Email */}
              <motion.div className="side-rail"
                 initial={{ opacity: 0, x: 50 }}
                 animate={{ opacity: 1, x: 0 }}
                 transition={{ duration: 1, delay: 0.5 }}
                 style={{
                     position: 'fixed',
                     right: '40px',
                     bottom: '0',
                     display: 'flex',
                     flexDirection: 'column',
                     alignItems: 'center',
                     gap: '2rem',
                     zIndex: 1000,
                     mixBlendMode: 'difference'
                 }}
              >
                 <a href={`mailto:${PERSONAL_DETAILS.email}`} style={{ 
                     color: '#fff', 
                     fontFamily: 'var(--font-code)', 
                     fontSize: '0.8rem', 
                     letterSpacing: '2px', 
                     writingMode: 'vertical-rl', 
                     textDecoration: 'none',
                     transition: 'transform 0.3s'
                 }} className="hover:-translate-y-2">
                     {PERSONAL_DETAILS.email}
                 </a>
                 <div style={{ width: '1px', height: '100px', background: 'rgba(255,255,255,0.4)', marginTop: '0.5rem' }}></div>
              </motion.div>

              <div style={{ position: 'relative' }}>
                <Hero onOpenResume={() => setIsResumeOpen(true)} />
              </div>

              <About />

              <Experience />

              <Work />

              <TechStack />

              <Community />

              <div style={{ position: 'relative' }}>
                <Contact />
              </div>
              
              <StackMarquee />


              {/* Hyper-Cinematic Footer */}
              <footer style={{ 
                  padding: '6rem 0 4rem 0', 
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  background: 'var(--bg-primary)',
                  position: 'relative',
                  overflow: 'hidden'
              }}>
                  <div style={{ textAlign: 'center', marginBottom: '6rem', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      
                      {/* Massive Typography Name with Glow/Split effect AND Interactive Hover Reveal */}
                      <motion.div 
                        initial="idle"
                        whileHover="hover"
                        style={{ position: 'relative', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer' }}
                      >
                        
                        {/* Hidden Text Revealed on Hover */}
                        <motion.div
                           variants={{
                               idle: { opacity: 0, scale: 0.8, letterSpacing: '0vw' },
                               hover: { opacity: 1, scale: 1, letterSpacing: '0.5vw' }
                           }}
                           transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                           style={{
                               position: 'absolute',
                               zIndex: 1,
                               color: 'var(--accent-primary)',
                               fontFamily: 'var(--font-code)',
                               fontSize: 'clamp(0.8rem, 1.5vw, 2rem)',
                               fontWeight: 'bold',
                               textTransform: 'uppercase',
                               whiteSpace: 'nowrap'
                           }}
                        >
                            LET'S BUILD SOMETHING EXTRAORDINARY
                        </motion.div>

                        {/* Top Half of the text (decorative duplicate) */}
                        <motion.div aria-hidden="true" 
                            variants={{
                                idle: { y: 0 },
                                hover: { y: '-3vw' }
                            }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            style={{ 
                              fontSize: '14vw', 
                              fontWeight: '900', 
                              margin: 0, 
                              lineHeight: 0.75, 
                              fontFamily: 'var(--font-display)',
                              color: '#ffffff',
                              letterSpacing: '-1vw',
                              position: 'absolute',
                              clipPath: 'polygon(0 0%, 100% 0%, 100% 50%, 0% 50%)', // Top Half
                              whiteSpace: 'nowrap',
                              userSelect: 'none',
                              zIndex: 2
                          }}>
                              POOJAN
                          </motion.div>

                        {/* Bottom Half of the text */}
                        <motion.div 
                            variants={{
                                idle: { y: 0 },
                                hover: { y: '3vw' }
                            }}
                            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                            style={{ 
                              fontSize: '14vw', 
                              fontWeight: '900', 
                              margin: 0, 
                              lineHeight: 0.75, 
                              fontFamily: 'var(--font-display)',
                              color: 'transparent',
                              WebkitTextStroke: '2px rgba(255,255,255,0.4)',
                              letterSpacing: '-1vw',
                              position: 'relative',
                              zIndex: 2,
                              clipPath: 'polygon(0 50%, 100% 50%, 100% 100%, 0% 100%)', // Bottom Half
                              whiteSpace: 'nowrap',
                              userSelect: 'none'
                          }}>
                              POOJAN
                          </motion.div>
                      </motion.div>

                  </div>

                  <div style={{ 
                      width: '100%', 
                      maxWidth: '1600px', 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center',
                      borderTop: '1px solid rgba(255,255,255,0.1)', 
                      padding: '3rem 4rem 0 4rem',
                      color: '#666',
                      fontFamily: 'var(--font-code)',
                      flexWrap: 'wrap',
                      gap: '2rem'
                  }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span style={{ width: '10px', height: '10px', background: '#fff', borderRadius: '50%' }}></span>
                          <p style={{ fontSize: '0.9rem', letterSpacing: '1px' }}>© {new Date().getFullYear()} POOJAN SHRIVASTAV.</p>
                          <EntwicklerSignature />
                      </div>
                      
                      <div style={{ display: 'flex', gap: '3rem' }}>
                         <motion.button 
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                            whileHover={{ y: -5, color: '#fff' }}
                            style={{ color: '#888', background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.9rem', letterSpacing: '2px', fontWeight: 'bold', transition: 'color 0.3s' }}>
                            BACK TO TOP ↑
                         </motion.button>
                      </div>
                  </div>
              </footer>
              <EntwicklerEgg />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
