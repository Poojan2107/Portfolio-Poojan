// Single source of truth for portfolio content.
// Accuracy rules: no invented titles, dates, metrics or features. Client source code stays private;
// client work links only to public, live websites.

const logoFiles = import.meta.glob('../assets/logos/*.svg', { eager: true, query: '?url', import: 'default' });
export const logo = (id) => logoFiles[`../assets/logos/${id}.svg`];

export const PERSONAL_DETAILS = {
  name: 'Poojan P. Shrivastav',
  role: 'Full-Stack Product Engineer • AI Applications',
  headline: 'Building intelligent software, AI-powered applications and modern digital products.',
  email: 'poojanshrivastav21@gmail.com',
  phone: '+91 9023362134',
  location: 'Ahmedabad, Gujarat',
  social: {
    linkedin: 'https://www.linkedin.com/in/poojanshrivastav21/',
    github: 'https://github.com/Poojan2107',
  },
};

export const ABOUT = {
  // Large statement; words light up as the visitor scrolls. Words wrapped in *asterisks* are emphasised.
  statement:
    'I turn ideas into *software* people actually use: products, platforms and *AI features*, from the first commit to the live site.',
  paragraphs: [
    "I'm studying for a B.Tech in Artificial Intelligence and work as a full-stack developer. I started with web development and grew into product engineering: frontends, APIs, databases, AI integrations, deployment and production debugging.",
    'I care about software that solves a real problem for the people using it, not technology demos.',
  ],
  now: {
    label: 'Now',
    title: 'Full-Stack Developer',
    detail: '13 UTOPiA · building KaryaUP and client platforms',
  },
  degree: {
    label: 'Studying',
    title: 'B.Tech in Artificial Intelligence',
    detail: 'Gandhinagar Institute of Technology',
    start: '2024-07-01',
    end: '2028-06-30',
    span: '2024 — 2028',
  },
  cofounded: {
    label: 'Co-founded',
    title: 'Oneverce',
    detail: 'Web and AI studio · freelance client builds',
  },
  focus: {
    label: 'Focus',
    items: ['Full-stack products', 'LLM applications', 'Product engineering'],
  },
  recognition: {
    label: 'Recognition',
    title: 'Runner-up · Build with AI',
    detail: 'Ahmedabad Developer Club × Google Developer Groups',
  },
  principles: {
    label: 'How I work',
    items: [
      { title: 'Own it end to end', text: 'Design, code, deploy and fix in production.' },
      { title: 'Ship, then sharpen', text: 'Get it in front of people early, then refine.' },
      { title: 'Plain over clever', text: 'Code and words the next person can follow.' },
    ],
  },
  location: { label: 'Based in', title: 'Ahmedabad, India', timeZone: 'Asia/Kolkata' },
};

// ---------------------------------------------------------------- Tech stack

export const STACK_FILTERS = ['All', 'Languages', 'Frontend', 'Backend', 'Data', 'AI / ML', 'Cloud & DevOps', 'Testing', 'Tools'];

// core: the tools I reach for daily; shown first and larger.
export const STACK = [
  { id: 'typescript', name: 'TypeScript', group: 'Languages', core: true },
  { id: 'javascript', name: 'JavaScript', group: 'Languages', core: true },
  { id: 'python', name: 'Python', group: 'Languages', core: true },
  { id: 'cplusplus', name: 'C++', group: 'Languages' },
  { id: 'c', name: 'C', group: 'Languages' },
  { id: 'html5', name: 'HTML5', group: 'Languages' },
  { id: 'css3', name: 'CSS3', group: 'Languages' },

  { id: 'react', name: 'React', group: 'Frontend', core: true },
  { id: 'nextjs', name: 'Next.js', group: 'Frontend', core: true },
  { id: 'tailwind', name: 'Tailwind CSS', group: 'Frontend', core: true },
  { id: 'vite', name: 'Vite', group: 'Frontend' },
  { id: 'shadcn', name: 'shadcn/ui', group: 'Frontend' },
  { id: 'redux', name: 'Redux', group: 'Frontend' },
  { id: 'framer', name: 'Framer Motion', group: 'Frontend' },
  { id: 'gsap', name: 'GSAP', group: 'Frontend' },
  { id: 'bootstrap', name: 'Bootstrap', group: 'Frontend' },
  { id: 'reactnative', name: 'React Native', group: 'Frontend' },
  { id: 'expo', name: 'Expo', group: 'Frontend' },

  { id: 'nodejs', name: 'Node.js', group: 'Backend', core: true },
  { id: 'express', name: 'Express', group: 'Backend', core: true },
  { id: 'flask', name: 'Flask', group: 'Backend' },
  { id: 'socketio', name: 'WebSockets', group: 'Backend' },
  { id: 'zod', name: 'Zod', group: 'Backend' },

  { id: 'postgresql', name: 'PostgreSQL', group: 'Data', core: true },
  { id: 'mongodb', name: 'MongoDB', group: 'Data', core: true },
  { id: 'prisma', name: 'Prisma', group: 'Data', core: true },
  { id: 'supabase', name: 'Supabase', group: 'Data' },
  { id: 'neon', name: 'Neon', group: 'Data' },
  { id: 'firebase', name: 'Firebase', group: 'Data' },

  { id: 'openai', name: 'OpenAI API', group: 'AI / ML', core: true },
  { id: 'gemini', name: 'Gemini API', group: 'AI / ML', core: true },
  { id: 'claude', name: 'Claude API', group: 'AI / ML' },
  { id: 'scikitlearn', name: 'scikit-learn', group: 'AI / ML' },

  { id: 'aws', name: 'AWS', group: 'Cloud & DevOps', core: true },
  { id: 'vercel', name: 'Vercel', group: 'Cloud & DevOps', core: true },
  { id: 'docker', name: 'Docker', group: 'Cloud & DevOps' },
  { id: 'githubactions', name: 'GitHub Actions', group: 'Cloud & DevOps' },
  { id: 'kubernetes', name: 'Kubernetes', group: 'Cloud & DevOps' },
  { id: 'render', name: 'Render', group: 'Cloud & DevOps' },
  { id: 'nginx', name: 'Nginx', group: 'Cloud & DevOps' },

  { id: 'playwright', name: 'Playwright', group: 'Testing' },
  { id: 'jest', name: 'Jest', group: 'Testing' },
  { id: 'postman', name: 'Postman', group: 'Testing' },

  { id: 'git', name: 'Git', group: 'Tools', core: true },
  { id: 'github', name: 'GitHub', group: 'Tools' },
  { id: 'vscode', name: 'VS Code', group: 'Tools' },
  { id: 'cursor', name: 'Cursor', group: 'Tools' },
  { id: 'claudecode', name: 'Claude Code', group: 'Tools' },
  { id: 'antigravity', name: 'Antigravity', group: 'Tools' },
  { id: 'figma', name: 'Figma', group: 'Tools' },
];

export const CAPABILITIES = [
  {
    title: 'Full-Stack Product Engineering',
    body: 'Complete web products: React and Next.js frontends, Node and Flask APIs, authentication, and SQL and NoSQL data models.',
    logos: ['nextjs', 'react', 'nodejs', 'postgresql', 'prisma'],
  },
  {
    title: 'AI & LLM Applications',
    body: 'LLM features inside real products: agents, streaming chat, intent detection, prompt design and retrieval-augmented generation.',
    logos: ['openai', 'gemini', 'claude', 'python', 'scikitlearn'],
  },
  {
    title: 'Cloud, DevOps & Performance',
    body: 'Shipping and running software: Vercel and Render deploys, S3 and CloudFront media, Docker, CI/CD pipelines and page-weight tuning.',
    logos: ['aws', 'vercel', 'docker', 'githubactions', 'kubernetes'],
  },
  {
    title: 'Quality & Search Visibility',
    body: 'End-to-end and API testing, production debugging, and technical SEO with answer- and generative-engine optimisation (AEO / GEO).',
    logos: ['playwright', 'jest', 'postman', 'github'],
  },
];

// ---------------------------------------------------------------- Experience

export const EXPERIENCE = [
  {
    org: '13 UTOPiA',
    url: 'https://13utopia.com/',
    role: 'Full-Stack Developer',
    roleNote: 'Joined as Developer Intern',
    period: 'Jul 2026 — Present',
    kind: 'Employment',
    summary: 'Product and client engineering at a digital agency, including its SaaS product KaryaUP.',
    points: [
      'KaryaUP: main contributor to the product website after joining. Built a first-party analytics dashboard, moved media storage to AWS S3 + CloudFront, migrated hosting to Vercel, and productionised the KAI agent\'s streaming chat, blog, pricing and SEO.',
      'Built client websites from scratch, including FormX Consultants (multi-page Next.js site), Navkar Tubes & Tools (React + Express inquiry APIs) and the AIA Engineering rebuild (Next.js, Figma-to-code, AI assistant).',
    ],
    logos: ['react', 'nextjs', 'typescript', 'nodejs', 'mongodb', 'aws', 'vercel'],
  },
  {
    org: 'Oneverce',
    url: 'https://www.onevercesolution.in/',
    role: 'Co-Founder & Full-Stack Developer',
    period: 'Apr 2025 — Present',
    kind: 'Co-founded',
    summary: 'Web and AI studio co-founded with college peers. I still take on freelance client builds through it, alongside my role at 13 UTOPiA.',
    points: [
      'Travebie: AI travel planner for a tourism business. Next.js, Gemini-based intent detection, PostgreSQL via Prisma on Neon / Supabase, Playwright tests and an Expo companion app.',
      'Built the parArc Design Studio and OneVerce Solutions websites.',
    ],
    logos: ['nextjs', 'gemini', 'prisma', 'neon', 'supabase', 'expo'],
  },
];

export const EDUCATION = [
  {
    org: 'Gandhinagar Institute of Technology',
    detail: 'B.Tech in Artificial Intelligence · Gandhinagar University',
    period: '2024 — 2028',
  },
];

// ---------------------------------------------------------------- Work

// context: who the work was for. status: honest delivery state.
// featured: shown large with a screenshot of the public homepage. Only link deployments that are up.
// Listed-company clients (e.g. AIA Engineering): text only, no screenshots, logos or links; use `scope` instead.
export const CASE_STUDIES = [
  {
    title: 'KaryaUP',
    tagline: 'AI-powered project management and team collaboration SaaS',
    context: 'Company product · 13 UTOPiA',
    status: 'Live',
    body: 'Joined a live MVP and became the main contributor to its product website. Added first-party analytics, an S3 + CloudFront media pipeline and the Vercel migration, and made the KAI agent\'s chat stream responses instead of buffering them.',
    logos: ['react', 'nodejs', 'mongodb', 'aws', 'vercel', 'openai'],
    live: 'https://karyaup.com/',
    image: '/work/karyaup.webp',
    featured: true,
  },
  {
    title: 'AIA Engineering',
    tagline: 'Corporate website rebuild for a listed industrial manufacturer',
    context: 'Client work · 13 UTOPiA',
    status: 'Client project',
    body: 'Built from scratch at 13 UTOPiA, from Figma designs to production-ready Next.js pages. I owned the site architecture and navigation, the Home, Quarry and Mining sections, the AI assistant interface, and a page structure designed for search and AI answer engines.',
    scope: ['Figma → Next.js App Router', 'Navigation & mega-menu architecture', 'Home, Quarry & Mining sections', 'AI assistant interface', 'SEO · AEO · GEO structure', 'Responsive enterprise layouts'],
    logos: ['nextjs', 'typescript', 'react', 'tailwind', 'figma'],
    featured: true,
  },
  {
    title: 'Travebie',
    tagline: 'AI travel companion and itinerary planner for India',
    context: 'Client work · Oneverce',
    status: 'Live',
    body: 'Replaced spreadsheet itineraries for a tourism business. Gemini-driven intent detection with chat cards, day-wise itineraries with INR budgets, Playwright end-to-end tests, PWA support and an Expo admin companion.',
    logos: ['nextjs', 'typescript', 'gemini', 'prisma', 'neon', 'expo'],
    live: 'https://www.travebie.com/',
    image: '/work/travebie.webp',
    featured: true,
  },
  {
    title: 'OpenBridge',
    tagline: 'AI onboarding platform for open-source newcomers',
    context: 'Runner-up · Build with AI (ADC × GDG)',
    status: 'Live',
    body: 'Recommends repositories from a skill profile, explains complex GitHub issues with Gemini, reviews code and generates a step-by-step contribution roadmap.',
    logos: ['react', 'typescript', 'express', 'prisma', 'postgresql', 'gemini'],
    live: 'https://openbridgeproject.vercel.app/',
    code: 'https://github.com/Poojan2107/OpenBridge',
  },
  {
    title: 'NeuralCredit',
    tagline: 'Explainable credit-risk assessment',
    context: 'Personal · TechXtreme 2025',
    status: 'Live',
    body: 'Random Forest credit-risk model served from Python behind an Express API, with a React dashboard showing which inputs drove each assessment.',
    logos: ['python', 'scikitlearn', 'react', 'express'],
    live: 'https://neuralcredit.onrender.com/',
    code: 'https://github.com/Poojan2107/NeuralCredit',
  },
  {
    title: 'ProductNexus',
    tagline: 'Keyboard-first inventory manager',
    context: 'Personal',
    status: 'Project',
    body: 'MERN inventory app with a Ctrl+K command palette, role-based access, Cloudinary image uploads and an activity log of every change.',
    logos: ['react', 'redux', 'nodejs', 'express', 'mongodb'],
    code: 'https://github.com/Poojan2107/Product-Nexus',
  },
];

// Public, live websites I've worked on. Source code for client work is not shared.
export const SHIPPED_SITES = [
  { name: 'Navkar Tubes & Tools', sector: 'Industrial B2B', url: 'https://navkartube.com/' },
  { name: 'FormX Consultants', sector: 'Architecture & engineering', url: 'https://formxconsultants.com/' },
  { name: 'Rayon Lab Tech', sector: 'Laboratory furniture', url: 'https://www.rayonlabtech.in/' },
  { name: 'HN Safal', sector: 'Real estate', url: 'https://www.hnsafal.com/' },
  { name: 'Zersey', sector: 'Fashion e-commerce', url: 'https://zersey.in/' },
  { name: 'The Diet Diary', sector: 'Nutrition & health', url: 'https://thedietdiary.in/' },
  { name: 'Valeris Taxes', sector: 'US tax advisory', url: 'https://valeris-taxes.vercel.app/' },
  { name: '13 UTOPiA', sector: 'Digital agency', url: 'https://13utopia.com/' },
  { name: 'parArc Design Studio', sector: 'Architecture & interiors', url: 'https://www.pararcdesignstudio.in/' },
  { name: 'OneVerce Solutions', sector: 'Web & AI agency', url: 'https://www.onevercesolution.in/' },
  { name: 'Keshav Clothing', sector: 'Streetwear e-commerce', url: 'https://keshavclothing.com/' },
  { name: 'Bhagyashri Soni', sector: 'Fashion designer portfolio', url: 'https://bhagyashrisoni.com/' },
];

// ---------------------------------------------------------------- Community

export const COMMUNITY = [
  { title: 'Runner-up · Build with AI', detail: 'Ahmedabad Developer Club × Google Developer Groups. Built OpenBridge with a team under hackathon constraints.' },
  { title: 'TechXtreme 2025', detail: 'Presented NeuralCredit, an applied machine-learning project.' },
  { title: 'GIT Tech Community', detail: 'Core team member of the college technology community.' },
  { title: 'College annual hackathon', detail: 'Helped organise and run the event with the senior organising team.' },
  { title: 'Google Developer Groups', detail: 'Active in GDG community events and builds.' },
  { title: 'Bits & Bytes', detail: 'Collaborator in the student tech initiative.' },
];
