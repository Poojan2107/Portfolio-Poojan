import { PROFILE } from '../content';

const Hero = ({ onOpenResume }) => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 56;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero hero-spidey" aria-label="Introduction">
      <div className="hero-spidey-stage">
        <h1 className="sr-only">
          {PROFILE.name} — Full-Stack Developer
        </h1>
        <img
          className="hero-spidey-logo"
          src="/assets/hero-spiderman-logo.jpg"
          alt="Poojan Shrivastav — Full-Stack Developer"
          width={1600}
          height={900}
          decoding="async"
          fetchPriority="high"
        />

        <div className="hero-spidey-ctas">
          <button type="button" className="btn btn-spidey-primary" onClick={() => scrollTo('work')}>
            {PROFILE.ctaPrimary}
          </button>
          <button type="button" className="btn btn-spidey-ghost" onClick={() => scrollTo('contact')}>
            {PROFILE.ctaSecondary}
          </button>
          <button type="button" className="btn btn-spidey-ghost" onClick={onOpenResume}>
            Resume
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
