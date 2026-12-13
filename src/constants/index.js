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
    detail: 'KaryaUp and 13UTOPiA',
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
  location: { label: 'Based in', title: 'Ahmedabad', detail: 'Gujarat, India · IST (UTC+5:30)' },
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
    body: 'Shipping and running software: AWS (S3, CloudFront, EC2), Vercel and Render deploys, Docker, CI/CD pipelines and page-weight tuning.',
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
    org: 'KaryaUp',
    url: 'https://www.karyaup.com/',
    role: 'Full-Stack Developer',
    period: 'Jul 2026 — Present',
    kind: 'Employment',
    summary: 'All-in-one business management SaaS: projects, tasks, CRM, leads, email campaigns and automation in one workspace, with an AI agent, KAI.',
    points: [
      'Main engineer on the product website: a React front end and a Node.js API with MongoDB, available in multiple languages and running on AWS.',
      'Built the content platform behind the blog: an admin editor and publishing workflow, media on AWS S3 with CloudFront, and SEO metadata and sitemaps generated on the server.',
      'Built first-party analytics with geolocation and bot filtering next to Google Analytics 4 reporting, plus region-aware pricing for Indian and international visitors.',
      'Shipped the KAI agent showcase and the site\'s AI assistant, with responses streamed from the LLM as they are generated.',
    ],
    logos: ['react', 'nodejs', 'express', 'mongodb', 'aws', 'openai'],
  },
  {
    org: '13UTOPiA',
    url: 'https://13utopia.com/',
    role: 'Full-Stack Developer',
    roleNote: 'Joined as Developer Intern',
    period: 'Jul 2026 — Present',
    kind: 'Employment',
    summary: 'Digital marketing, SEO and web development agency in Ahmedabad.',
    points: [
      'Build client websites from scratch across manufacturing, consulting and professional services, taking Figma designs to production in Next.js and React.',
      'Co-developed a corporate platform for a publicly listed industrial manufacturer, now submitted to the client\'s board, and built its grounded AI assistant, which runs on the preview site.',
      'Helped win two platform decisions with the client: Next.js over WordPress, and an in-house assistant over a third-party chatbot vendor.',
      'Structure every site for search and AI answer engines (SEO, AEO, GEO) and build validated inquiry and lead-capture APIs.',
    ],
    logos: ['nextjs', 'react', 'typescript', 'tailwind', 'nodejs', 'figma'],
  },
  {
    org: 'Oneverce',
    url: 'https://www.onevercesolution.in/',
    role: 'Co-Founder & Full-Stack Developer',
    period: 'Apr 2025 — Present',
    kind: 'Co-founded',
    summary: 'Web and AI studio co-founded with college peers, taking on freelance client builds.',
    points: [
      'Built an AI travel planning platform for a tourism client end to end: Next.js, Gemini-based intent detection, PostgreSQL with Prisma, Playwright end-to-end tests and an Expo companion app.',
      'Designed and built marketing websites for the studio and its clients, including a Gemini-powered website audit tool.',
    ],
    logos: ['nextjs', 'gemini', 'prisma', 'postgresql', 'playwright', 'expo'],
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
// Text only: no screenshots. Only link deployments that are up.
// Listed-company clients (e.g. AIA Engineering): no logos of theirs and no links.
export const CASE_STUDIES = [
  {
    title: 'KaryaUp',
    tagline: 'Product website for an all-in-one business platform',
    context: 'Product · KaryaUp',
    status: 'Live',
    body: 'Main contributor to the website that markets and sells KaryaUp: product pages in several languages, a blog platform with its own editor, first-party analytics, and an AI assistant grounded in the product.',
    logos: ['react', 'nodejs', 'express', 'mongodb', 'aws', 'openai'],
    live: 'https://www.karyaup.com/',
    study: {
      role: 'Main contributor to the website repository, from features through production fixes.',
      problem:
        'KaryaUp brings projects, CRM and leads, HR and payroll, chat and AI agents into one workspace. Its website has to explain a broad product clearly, rank in search, capture leads and let the team publish and measure content without a developer.',
      built: [
        'React and Vite front end for feature, solution, template and pricing pages, plus the KAI Agent showcase, translated with i18next.',
        'Node.js and Express API for the blog, uploads, analytics and the assistant.',
        'Blog platform: rich-text admin editor, publishing and author handling, media on AWS S3 behind CloudFront, and slugs, meta descriptions and Open Graph images generated on the server.',
        'First-party analytics: sessions and visitors, device detection, IP geolocation and cached summaries, next to Google Analytics 4 reports.',
        'Website assistant on the OpenAI API with a product-grounded prompt, replies in the visitor’s language and a hand-off to book a demo.',
        'Machine-readable discovery files (llms.txt and agent and AI catalogue cards) so AI answer engines describe the product correctly.',
      ],
      decisions: [
        { title: 'Count real visitors only', text: 'Analytics drop bots, crawlers, uptime monitors, headless browsers and local development traffic before anything is counted, so reports reflect people.' },
        { title: 'Real HTML for every route', text: 'The build generates a static fallback for each client-side route, so deep links and crawlers get a proper page instead of an error.' },
        { title: 'Content edits without deploys', text: 'Blog posts, authors and images are managed in the admin editor and stored outside the bundle, so marketing ships content on its own.' },
      ],
      challenges: [
        { title: 'Blog API crashing in production', text: 'An HTML sanitiser pulled in a DOM library that would not load in the serverless runtime. I replaced it with a dependency-free sanitiser and the API came back.' },
        { title: 'Animation flicker on the KAI page', text: 'The hero animation flickered once deployed. I isolated the layers that the browser kept recompositing and kept the animation smooth without the flashes.' },
      ],
    },
  },
  {
    title: 'AIA Engineering',
    tagline: 'Corporate platform and CMS for a listed industrial manufacturer',
    context: 'Client work · 13UTOPiA',
    status: 'Submitted to the board',
    body: 'Co-developed a full rebuild: Next.js site, an embedded CMS with role-based approval workflows, 3D product viewers, a safe migration from the old site, and an AWS deployment setup. Design was supplied; 13UTOPiA developed it.',
    logos: ['nextjs', 'typescript', 'payload', 'threejs', 'docker', 'aws'],
    study: {
      role: 'One of two 13UTOPiA developers on the platform, building from the supplied Figma designs. The design is not ours; the development is.',
      problem:
        'A publicly listed manufacturer needed its corporate website rebuilt: solutions by industry, product pages, investors, careers and sustainability. Staff had to edit content with sign-off before anything went live, and the move off the old site could not lose search traffic.',
      built: [
        'Next.js App Router site where one route registry drives routing, navigation, breadcrumbs and the sitemap; each page type renders through a template, and tests fail if content or links are missing.',
        'Payload CMS inside the same deploy, with collections for jobs, applications, investor documents, directors, committees, case studies and enquiries.',
        'A configurable approval workflow engine: multi-step sign-off by role, a review queue, an audit trail of approval events and a site refresh on publish.',
        'Interactive 3D views of grinding mills and wear parts with Three.js; models stay out of git and sync from a checksum manifest.',
        'Old-site migration: permanent redirects for moved pages, gone responses for retired ones, and an exportable redirect map.',
        'Structured data, sitemap and llms.txt for search and AI answer engines; security headers and a content security policy; a contact form with validation, a honeypot and rate limiting.',
      ],
      decisions: [
        { title: 'Content behind an adapter', text: 'Pages read content through one interface, so the source moved from local files to the CMS without touching any page.' },
        { title: 'Approval as configuration', text: 'Workflows are records, not code: which collections need sign-off, which roles approve each step, and whether self-approval is allowed.' },
        { title: 'Next.js over WordPress', text: 'The client weighed rebuilding on WordPress. We made the case for a custom Next.js platform with an embedded CMS, and won it.' },
        { title: 'Fail fast in production', text: 'The container refuses to start without required settings, and every non-production environment is hidden from search engines.' },
      ],
      challenges: [
        { title: 'Engineering accuracy in 3D', text: 'Liners and mill parts had to match the client’s own drawings. I corrected orientations, segments and lighting part by part until each view matched.' },
        { title: '3D models without a heavy repo', text: 'Model files stay out of git. A manifest of sizes and checksums lives in the repo, and every developer\'s dev server downloads and verifies only the models that changed.' },
      ],
    },
  },
  {
    title: 'Grounded AI assistant',
    tagline: 'Retrieval-augmented Q&A for an industrial company website',
    context: 'Client work · 13UTOPiA',
    status: 'In preview',
    body: 'A standalone assistant that answers only from the company’s published content, cites its sources, refuses what it must not answer and hands off to a human. It runs on the preview site; connecting it to Amazon Bedrock is next.',
    logos: ['typescript', 'nodejs', 'aws', 'claude', 'zod', 'githubactions'],
    study: {
      role: 'Built the service end to end: contract, pipeline, ingestion, evaluation and infrastructure as code. The client was considering a third-party chatbot vendor; we made the case for building it in-house, and won it.',
      problem:
        'Buyers ask detailed questions about parts, materials and compatible equipment. A wrong answer about a size, a price or a competitor is a real business risk, so the assistant must answer only from approved content and know when to stop.',
      built: [
        'A typed contract shared with the website: request schema and a Server-Sent Events stream of answer text, citations, hand-off and completion.',
        'An answer pipeline: rule checks, a model guardrail, follow-up resolution, range and coverage checks, retrieval, then an answer with source markers.',
        'An output check on every answer before it is streamed: every number must appear in the sources, with no prices, competitor judgements or internal text.',
        'Ingestion adapters that crawl the new site and the current site, add hand-curated sourced facts, and build the knowledge-base corpus.',
        'A golden question set covering facts, edge cases, boundary cases and prompt attacks, with separate runners for retrieval and for end-to-end behaviour.',
        'AWS CDK stack: corpus bucket, vector index, Bedrock Knowledge Base and Guardrail, a sessions table and a streaming Lambda.',
      ],
      decisions: [
        { title: 'Our own orchestration', text: 'Retrieval and generation are separate calls rather than one managed call, so refusals, the weak-evidence cut-off, citations and streaming stay in our code and can be tested step by step.' },
        { title: 'Rules outside the model', text: 'Prompt attacks, prices, guarantees and competitor claims are decided by deterministic rules before retrieval, so safety does not depend on the model following instructions.' },
        { title: 'Works without a model', text: 'The same pipeline runs locally with keyword search and extractive answers. It is the CI evaluation, the development server and the fallback if the model is unavailable.' },
      ],
      challenges: [
        { title: 'Comparisons versus competitor claims', text: 'Some equipment makers are also competitors. The rule: naming a maker to find a compatible part is answered; judging a competitor is refused. Boundary tests encode it.' },
        { title: 'Building before the website existed', text: 'The assistant was built against a contract and a mock server while the new site was still being designed, and citations target page IDs that get URLs later.' },
      ],
    },
  },
  {
    title: 'Retail commerce operations',
    tagline: 'Order messaging and ERP sync for a fashion retailer on Shopify',
    context: 'Client work',
    status: 'Client project',
    body: 'Node.js services that send WhatsApp order updates from Shopify events, take return and exchange requests, and turn every online order into a tax-correct sales bill in the store’s ERP.',
    logos: ['nodejs', 'express', 'shopify', 'whatsapp', 'docker', 'render'],
    study: {
      role: 'Sole developer, working directly with the store team.',
      problem:
        'The store sells online through Shopify but keeps accounts and stock in a separate ERP. Online orders had to reach the ERP as proper sales bills, and customers needed updates on WhatsApp after ordering.',
      built: [
        'Shopify webhooks for order created, fulfilled, updated and cancelled, verified with HMAC signatures.',
        'WhatsApp order updates through the Meta Cloud API using approved message templates: confirmation with invoice link, shipped, in transit, delivered, cancelled.',
        'Return and exchange intake linked from the customer’s order page, plus a team inbox with auto-replies.',
        'Middleware that turns each order into an ERP sales bill with line items, shipping and discounts, applying CGST and SGST or IGST depending on the delivery state.',
        'Product master sync from Shopify with HSN codes and GST rates from product metafields or per-SKU overrides.',
        'Preflight checks, a webhook simulator and a WhatsApp test script; deployed with Docker on Render.',
      ],
      decisions: [
        { title: 'Idempotent sync', text: 'Each order is recorded once against its ERP bill, so webhook retries never create duplicate bills.' },
        { title: 'One channel per job', text: 'Sign-in codes stay on SMS and order updates go to WhatsApp, agreed with the store so customers know where to look.' },
      ],
      challenges: [
        { title: 'Sign-in outage that was not ours', text: 'Customers could not sign in. I traced it to a third-party login app that had lost its shop access token and gave the store the exact fix.' },
      ],
    },
  },
  {
    title: '13UTOPiA website',
    tagline: 'Award-style agency site with WebGL and scroll-driven motion',
    context: 'Company · 13UTOPiA',
    status: 'In development',
    body: 'Rebuilding the agency’s own website: scroll-driven storytelling, a WebGL portfolio, service pages for each practice, and SEO built in from the start.',
    logos: ['nextjs', 'react', 'typescript', 'threejs', 'gsap', 'framer'],
    study: {
      role: 'Main developer on the repository.',
      problem:
        'An agency that sells brand, web and growth work needs a site that demonstrates the craft itself while still loading fast and ranking well.',
      built: [
        'Next.js 16 with React 19 and TypeScript; CSS Modules with design tokens instead of a utility framework.',
        'Homepage with a preloader, a 3D hero, scroll-driven sections and an outcomes and work carousel.',
        'Service overview and detail pages for each practice, generated from typed content.',
        'A WebGL portfolio showcase built with Three.js.',
        'Smooth scrolling with Lenis, motion with GSAP and Framer Motion, a magnetic cursor and an ambient background.',
        'Metadata builder, JSON-LD schema, sitemap and robots generated from the app.',
      ],
      decisions: [
        { title: 'No unverified claims', text: 'Any business fact not yet confirmed is marked in the content as needing input, so placeholder numbers can never ship by accident.' },
        { title: 'Licensed assets only', text: 'Fonts and reference material are checked before shipping, and prototype and reference folders are kept out of the build.' },
      ],
      challenges: [],
    },
  },
  {
    title: 'Travebie',
    tagline: 'AI travel companion and itinerary planner for India',
    context: 'Client work · Oneverce',
    status: 'Live',
    body: 'Replaced spreadsheet itineraries for a tourism business. Gemini-driven intent detection with chat cards, day-wise itineraries with INR budgets, Playwright end-to-end tests, PWA support and an Expo admin companion.',
    logos: ['nextjs', 'typescript', 'gemini', 'prisma', 'neon', 'expo'],
    live: 'https://www.travebie.com/',
  },
  {
    title: 'OpenBridge',
    tagline: 'AI onboarding platform for open-source newcomers',
    context: 'Hackathon · Runner-up',
    status: 'Live',
    body: 'Recommends repositories from a skill profile, explains complex GitHub issues with Gemini, reviews code and generates a step-by-step contribution roadmap.',
    logos: ['react', 'typescript', 'express', 'prisma', 'postgresql', 'gemini'],
    live: 'https://openbridgeproject.vercel.app/',
    code: 'https://github.com/Poojan2107/OpenBridge',
  },
  {
    title: 'NeuralCredit',
    tagline: 'Explainable credit-risk assessment',
    context: 'Personal · TechXtreme',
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
  { name: '13UTOPiA', sector: 'Digital agency', url: 'https://13utopia.com/' },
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
