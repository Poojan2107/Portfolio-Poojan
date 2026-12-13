import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// "Entwickler" is German for "developer" — the same sign-off as the GitHub README.
// Three small touches:
//   1. a greeting in the browser console for anyone who opens DevTools,
//   2. typing "entwickler" anywhere on the page shows a toast,
//   3. <EntwicklerSignature /> in the footer reveals the translation on hover.

const SECRET = 'entwickler';

let greeted = false;
const greetDevelopers = () => {
  if (greeted) return;
  greeted = true;
  console.log(
    '%cHallo, Entwickler 👋',
    'font: 700 20px/1.4 system-ui, sans-serif; color: #fff; background: #000; padding: 6px 12px; border-radius: 6px;'
  );
  console.log(
    "%cYou opened DevTools, so you're one of us. Psst: type \"entwickler\" anywhere on the page.\nSource: https://github.com/Poojan2107/Portfolio-Poojan",
    'font: 13px/1.6 ui-monospace, monospace; color: #888;'
  );
};

export const EntwicklerEgg = () => {
  const [found, setFound] = useState(false);

  useEffect(() => {
    greetDevelopers();

    let typed = '';
    const onKey = (e) => {
      // Ignore typing in form fields so the contact form stays untouched.
      if (e.target.closest?.('input, textarea, [contenteditable="true"]')) return;
      if (e.key.length !== 1) return;
      typed = (typed + e.key.toLowerCase()).slice(-SECRET.length);
      if (typed === SECRET) setFound(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!found) return undefined;
    const t = setTimeout(() => setFound(false), 5000);
    return () => clearTimeout(t);
  }, [found]);

  return (
    <AnimatePresence>
      {found && (
        <motion.div
          className="entwickler-toast"
          role="status"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="entwickler-toast__title">Entwickler erkannt :)</span>
          <span className="entwickler-toast__body">
            Developer detected. Danke fürs Vorbeischauen. Let&apos;s build something.
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const EntwicklerSignature = () => (
  <span className="entwickler-sign" tabIndex={0} aria-label="Entwickler, German for developer">
    <span className="entwickler-sign__de">Entwickler :)</span>
    <span className="entwickler-sign__en" aria-hidden="true">German for “developer”</span>
  </span>
);
