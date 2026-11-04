import { PROFILE } from '../content/profile';
import { FEATURED_PROJECTS } from '../content/projects';
import { EXPERIENCE } from '../content/experience';
import { APPROACH } from '../content/approach';

/** Sheets for the flipbook — front/back pairs (cover → issues → back) */
export function buildBookPages() {
  const pages = [];

  pages.push({
    id: 'cover',
    kind: 'cover',
    title: 'ISSUE #1',
    headline: PROFILE.shortName.toUpperCase(),
    sub: 'FULL-STACK DEVELOPER',
    tag: 'A comic of real work',
    image: '/assets/hero-spiderman-logo.jpg',
    year: '2026',
  });

  FEATURED_PROJECTS.forEach((p, i) => {
    pages.push({
      id: p.id,
      kind: 'project',
      issue: `ISSUE #${i + 2}`,
      title: p.title,
      subtitle: p.subtitle,
      status: p.status,
      body: p.problem,
      stack: p.stack.slice(0, 5).join(' · '),
      image: p.image,
      live: p.live,
    });
  });

  pages.push({
    id: 'experience',
    kind: 'experience',
    issue: 'EXPERIENCE',
    title: "Where I've worked",
    items: EXPERIENCE.map((e) => ({
      org: e.org,
      role: e.role,
      period: e.period,
      track: e.track,
    })),
  });

  pages.push({
    id: 'approach',
    kind: 'approach',
    issue: 'APPROACH',
    title: APPROACH.heading,
    intro: APPROACH.intro,
    items: APPROACH.principles.map((p) => ({ title: p.title, body: p.body })),
  });

  pages.push({
    id: 'about',
    kind: 'about',
    issue: 'ORIGIN',
    title: PROFILE.name,
    body: PROFILE.about[0],
    body2: PROFILE.about[1],
    meta: `${PROFILE.education.degree} · ${PROFILE.location}`,
    image: '/assets/poojan.png',
  });

  pages.push({
    id: 'contact',
    kind: 'contact',
    issue: 'NEXT ISSUE',
    title: PROFILE.contactHeading,
    body: PROFILE.contactLead,
    email: PROFILE.email,
    github: PROFILE.social.github,
    linkedin: PROFILE.social.linkedin,
  });

  pages.push({
    id: 'back',
    kind: 'back',
    title: 'THE END?',
    sub: 'Or just the first issue.',
    tag: `© ${new Date().getFullYear()} ${PROFILE.shortName} Shrivastav`,
  });

  return pages;
}
