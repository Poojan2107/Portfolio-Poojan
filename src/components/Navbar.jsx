import { useState } from 'react';
import { NAV_LINKS, PROFILE } from '../content';
import SpideyMark from './SpideyMark';

const Navbar = ({ onOpenResume }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (e, href, isResume) => {
    e.preventDefault();
    setMobileOpen(false);
    if (isResume) {
      onOpenResume?.();
      return;
    }
    const el = document.getElementById(href.replace('#', ''));
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 52;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <a href="#home" className="site-nav-brand" onClick={(e) => go(e, '#home')}>
          <SpideyMark className="site-nav-mark" size={20} />
          <span>{PROFILE.shortName}</span>
        </a>
        <nav className="site-nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <button key={link.href} type="button" onClick={(e) => go(e, link.href)}>
              {link.name}
            </button>
          ))}
          <button type="button" className="nav-resume" onClick={(e) => go(e, '#resume', true)}>
            Resume
          </button>
        </nav>
        <button
          type="button"
          className="nav-burger"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      <nav className={`nav-mobile${mobileOpen ? ' open' : ''}`} aria-label="Mobile">
        {NAV_LINKS.map((link) => (
          <button key={link.href} type="button" onClick={(e) => go(e, link.href)}>
            {link.name}
          </button>
        ))}
        <button type="button" onClick={(e) => go(e, '#resume', true)}>
          Resume
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
