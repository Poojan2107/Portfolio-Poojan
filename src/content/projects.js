/**
 * Featured work — SHOW_DONT_SHOW.md
 * Order: KaryaUP → Travebie → OpenBridge → FormX → Navkar → AIA
 */

export const PROJECTS = [
  {
    id: 'karyaup',
    title: 'KaryaUP',
    subtitle: 'AI-enabled SaaS website · primary engineering contributor after joining',
    status: 'In production',
    statusKind: 'shipped',
    role: 'Full Stack Developer · primary contributor on inherited MVP',
    ownership:
      '~96% of commits on the website repo excluding Tisha & Smit (aliases used for Vercel deploys counted as mine).',
    problem:
      'Joined a live marketing/SaaS MVP that needed production hardening across AI assistant behavior, media delivery, analytics, routing, and crawlability—not a greenfield rewrite of the whole product.',
    approach:
      'Owned day-to-day engineering on the website: diagnose production failures, ship fixes, add missing systems, and keep the live surface shipping.',
    highlights: [
      'Productionized KAI assistant reliability: streaming/proxy flush behavior, timeouts, and REST fallbacks when streams stall',
      'First-party analytics surface (Analytics HQ), media path via object storage/CDN, Vercel SPA routing',
      'Geo-aware pricing behavior and technical SEO / SPA crawl improvements',
      'Frontend reliability work on React 19 production issues and mobile behavior',
    ],
    stack: ['React', 'Vite', 'Node.js', 'MongoDB', 'AWS S3', 'CloudFront', 'Vercel'],
    live: 'https://www.karyaup.com/',
    github: null, // private org repo — do not CTA
    image: '/assets/karyaup_crm.png',
    featured: true,
  },
  {
    id: 'travebie',
    title: 'Travebie',
    subtitle: 'AI travel companion & itinerary product',
    status: 'Live',
    statusKind: 'shipped',
    role: 'Full Stack Developer · freelance with Oneverce',
    ownership: 'Full-stack product delivery for a tourism client.',
    problem:
      'A tourism business needed a modern platform for destination discovery and AI-assisted itinerary planning—beyond static brochure pages.',
    approach:
      'Built a Next.js full-stack app with Prisma-backed data, Gemini-powered planning, structured chat UI, maps, Playwright E2E, and PWA support.',
    highlights: [
      'Intent-based AI travel planner with composable prompt modules',
      'Structured chat cards for itinerary-oriented UI (hotels, timeline, budget, and more)',
      'Playwright end-to-end tests and PWA service worker + web manifest',
      'Prisma data layer with Gemini integration (@google/genai)',
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Prisma',
      'Gemini',
      'Playwright',
      'PWA',
      'Leaflet',
    ],
    live: 'https://www.travebie.com/',
    github: 'https://github.com/Poojan2107/Tripzy_Oneverce',
    image: '/assets/traveling_tent.png',
    featured: true,
    note: 'GitHub repo still named Tripzy_Oneverce; product name is Travebie.',
  },
  {
    id: 'openbridge',
    title: 'OpenBridge',
    subtitle: 'AI-powered open-source onboarding',
    status: 'Active development · Runner-up award',
    statusKind: 'shipped',
    role: 'Builder · hackathon + ongoing product',
    ownership: 'Personal / team hackathon project — not an enterprise production platform.',
    problem:
      'New contributors struggle to find suitable repos, understand issues, and form a clear path into open source.',
    approach:
      'Gemini-assisted repository matching, issue translation, and guided contribution roadmaps with GitHub integration.',
    highlights: [
      'Runner-up — Build With AI Ahmedabad 2026',
      'Skill-based repo recommendations and issue simplification',
      'Structured contribution roadmaps and fellowship discovery (GSoC / LFX / Outreachy)',
    ],
    stack: ['Next.js', 'TypeScript', 'Gemini', 'GitHub API', 'Prisma'],
    live: 'https://openbridge-in.vercel.app/',
    github: 'https://github.com/Poojan2107/OpenBridge',
    image: '/assets/openbridge.png',
    featured: true,
    award: 'Runner-up — Build With AI Ahmedabad 2026',
  },
  {
    id: 'formx',
    title: 'FormX Consultants',
    subtitle: 'Multi-route structural engineering consultancy site',
    status: 'Live',
    statusKind: 'shipped',
    role: 'Web developer — built end-to-end',
    ownership: 'Greenfield client delivery via 13UTOPiA.',
    problem:
      'FormX needed a credible digital presence reflecting structural engineering services, sectors, and projects—not a single-page brochure.',
    approach:
      'Next.js App Router site with reusable page architecture across sectors, services, and projects, custom visual system, mega-menu navigation, and technical SEO.',
    highlights: [
      'Multi-route architecture for sectors, services, and project case content',
      'Brand system and responsive layouts from design requirements',
      'Production SEO and contact flow hardening',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Framer Motion'],
    live: 'https://formxconsultants.com/',
    github: 'https://github.com/Poojan2107/FormX',
    image: '/assets/formx_consultants.png',
    featured: true,
  },
  {
    id: 'navkar',
    title: 'Navkar Tubes & Tools',
    subtitle: 'Industrial B2B site with pipe weight calculator',
    status: 'Live',
    statusKind: 'shipped',
    role: 'Web developer — built end-to-end',
    ownership: 'Greenfield client delivery via 13UTOPiA.',
    problem:
      'An industrial pipes dealer needed more than a profile site—buyers need specs, credibility, and fast quote workflows.',
    approach:
      'React/Vite platform with an interactive pipe weight calculator, product ranges, inquiry flows, and SEO/launch hardening.',
    highlights: [
      'Interactive pipe weight calculator used on the live site',
      'Express inquiry APIs with validation',
      'Industrial product IA and mobile-ready layouts',
    ],
    stack: ['React 19', 'Vite 7', 'TypeScript', 'Express', 'Zod', 'Tailwind CSS'],
    live: 'https://navkartube.com/',
    github: 'https://github.com/Poojan2107/Navkar',
    image: '/assets/navkar_tubes.png',
    featured: true,
  },
  {
    id: 'aia',
    title: 'AIA Engineering',
    subtitle: 'Industrial wear-solutions digital showcase',
    status: 'In progress · team',
    statusKind: 'wip',
    role: 'Web engineering · team delivery via 13UTOPiA',
    ownership: 'Collaborative — not sole ownership. Public preview; still evolving.',
    problem:
      'Rebuild a substantial industrial corporate/marketing website with high-fidelity UI, complex navigation, and production considerations.',
    approach:
      'Figma-faithful Next.js implementation with motion systems, film heroes, and structured industry content—shipped incrementally with the team.',
    highlights: [
      'High-fidelity homepage and industrial storytelling surfaces',
      'Motion / reveal systems and mega-menu style navigation',
      'Honest status: in progress with teammates',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Motion'],
    live: 'https://aia-engineering.vercel.app/',
    github: 'https://github.com/Poojan2107/Aia',
    image: '/assets/aia_engineering.jpg',
    featured: true,
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
