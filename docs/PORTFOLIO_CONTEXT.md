# Portfolio Context — Source of Truth

**Last updated:** 2026-10-20  
**Status:** Living draft — content & stack first; visuals later  
**Purpose:** Single place to add/remove facts before any UI rebuild. Agents and humans edit this file first; the site reads from content derived from it later.

---

## How to use this file

| Tag | Meaning |
|-----|---------|
| `VERIFIED` | Safe to publish as written |
| `NEEDS VERIFY` | Do not invent; confirm before site copy |
| `DISPUTED` | Conflicting sources — resolve before publish |
| `INTERNAL ONLY` | True for context; do not put on the public site yet |
| `PLANNED` | Discussed or designed; not shipped — never claim as done |

**Edit rules**
1. Change facts here first; then sync site content.
2. Prefer short, accurate bullets over marketing fluff.
3. If two sources disagree, mark `DISPUTED` and ask — never silently pick.
4. Stack lists mean “used in real work,” not expert-level claims.
5. Missing URLs, screenshots, or metrics → leave blank or `TBD` — never invent.

---

## 1. Identity

| Field | Value | Status |
|-------|-------|--------|
| Full name | Poojan P. Shrivastav | `VERIFIED` |
| Location | Ahmedabad, Gujarat, India | `VERIFIED` |
| Education | B.Tech Artificial Intelligence | `VERIFIED` |
| Institution | Gandhinagar Institute of Technology (GIT) — **locked for site** | `VERIFIED` |
| Timeline | 2024–2028 (5th semester as of Oct 2026) | `VERIFIED` |
| Canonical URL | https://poojan.runs-on.dev/ | `VERIFIED` / locked |
| Email | poojanshrivastav21@gmail.com | `VERIFIED` |
| Phone | +91 9023362134 | `VERIFIED` (confirm if public on site) |
| GitHub | https://github.com/Poojan2107 | `VERIFIED` |
| LinkedIn | https://www.linkedin.com/in/poojanshrivastav21/ | `VERIFIED` |
| Live portfolio | https://poojan.runs-on.dev/ | `VERIFIED` |
| Alt / old deploy | https://portfolio-poojan.vercel.app | `NEEDS VERIFY` if still canonical |

### Primary positioning (use consistently)

**Full-Stack Developer | AI Applications | Production-Focused Software Engineering**

### One-line identity

I build production-focused web applications and AI-powered products, working across the stack from user interfaces and backend logic to data integrations and deployment.

### Supporting descriptors (do not compete with primary)

- B.Tech Artificial Intelligence Student
- Full-Stack Web Developer
- AI-Powered Product Builder
- Web Platform Engineer
- Open-Source Builder

### Defining characteristic

Cares about what happens beyond the demo: correct behavior, errors, mobile, data sources, maintainability, and the real deploy environment.

### Positioning boundaries

- Do **not** imply several years of professional experience or senior titles.
- Do **not** position as frontend-only or academic-demo-only.
- Still developing — show progression, not mastery of every domain.

---

## 2. Career narrative (for storytelling, not a timeline dump)

1. **Foundation** — HTML/CSS/JS, React, MERN fundamentals  
2. **Application development** — backend, DBs, APIs, full workflows  
3. **Client delivery** — real business requirements, deploy, SEO  
4. **AI integration** — assistants, intent, streaming, failure handling  
5. **Production engineering** — reliability, crawlability, media pipelines, debugging live systems  

**Recommended story line:** Started learning to build web apps → expanded into backend/data/deploy → now client sites, AI-enabled products, and more complex systems.

---

## 3. Experience

### 3A. KaryaUP — Developer Intern

| Field | Value | Status |
|-------|-------|--------|
| Period | July 2026 – Present | `VERIFIED` |
| Type | Product engineering on AI-enabled SaaS / work-management | `VERIFIED` |
| Site | https://www.karyaup.com/ | `VERIFIED` |
| Context | Joined existing marketing/SaaS website MVP; contributed across behavior, analytics, AI, media, routing, SEO, reliability | `VERIFIED` |

**Work areas (publish as engineering problems, not “generic internship”)**

- Analytics HQ — first-party analytics; IP geo; bot filtering  
- Media — MongoDB → AWS S3 + CloudFront pipeline  
- Deploy / nav — Vercel SPA; deep-link routing  
- KAI assistant — streaming / proxy flush; timeouts & fallbacks; mobile guided tour; production behavior  
- Frontend reliability — React 19 / GSAP production failures; responsive behavior  
- Localization / pricing — IP-based INR/USD  
- SEO — canonicals, prerender, sitemap, SPA crawlability; lean MongoDB projections for blog  

**Suggested public blurb**

> Contribute to the engineering and production hardening of an AI-enabled SaaS platform, working across application analytics, AI assistant reliability, media delivery infrastructure, SPA routing, localization, and technical SEO.

**Potential case study title:** Beyond the MVP: Improving a SaaS Platform Across the Stack

| Claim | Status |
|-------|--------|
| Repo | https://github.com/KaryaUp/karyaUp_Website.git (org; private to unauthenticated audit) |
| Attribution (you) | Your work except **Tisha** and **Smit** | `user-attested 2026-10-20` |
| ~96% figure | Optional derived metric — recount before publish; else use qualitative primary-contributor copy |
| Specific internal analytics numbers | `INTERNAL ONLY` |
| Media assets 36 MB → 6.89 MB (~80%) | `NEEDS VERIFY` — publish only as **asset payload**, never as “site 80% faster” |
| Vendor React chunk 879 KB → 550 KB | `NEEDS VERIFY` — separate JS claim; do not merge with image % |
| Core/total after Three.js split 1,586 → 859 KB | `NEEDS VERIFY` — separate claim |
| Admin Mongo ~8 s → &lt;500 ms | `DO NOT PUBLISH` until benchmark evidence |
| Merged “one performance number” | Forbidden — keep measurements separate (see [`CONTENT_MODEL.md`](CONTENT_MODEL.md)) |

---

### 3B. 13UTOPiA — Web / Software Engineering (Internship + clients)

| Field | Value | Status |
|-------|-------|--------|
| Period | July 2026 – Present | `VERIFIED` |
| Type | Full-stack developer + client project development | `VERIFIED` |
| Site | https://13utopia.com/ | `VERIFIED` |
| Location context | Ahmedabad-based digital / technology business | `VERIFIED` |

**Nature of work**

- Design → working site; reusable layouts & nav  
- Responsive + interaction  
- API endpoints; technical SEO; dynamic routes  
- Launch blockers & deploy  
- Industry-specific functionality  
- Balance visual fidelity vs maintainable code  

**Associated client projects:** AIA Engineering, FormX Consultants, Navkar Tubes & Tools (detail in §4)

**Suggested public blurb**

> Develop business websites and platform functionality for client projects, translating design and business requirements into responsive implementations with reusable layouts, navigation, API integrations, SEO infrastructure, and deployment-focused refinements.

**Boundaries**

- Do not claim sole ownership of every client site unless confirmed.  
- Do not apply 13UTOPiA brand identity to the personal portfolio.

---

### 3C. Oneverce — Freelance / co-founder track

| Field | Value | Status |
|-------|-------|--------|
| Role framing | Co-Founder & Full Stack (freelance venture) | `NEEDS VERIFY` exact public title |
| Period | ~2026 (align with travel product dates) | `NEEDS VERIFY` |
| Separation | Separate from KaryaUP / 13UTOPiA delivery | `VERIFIED` intent |
| Product | Travebie (travel platform) — see §4.5 | `VERIFIED` |

---

## 4. Projects (featured → secondary → archive)

Featured set should be small. Depth > volume.

### 4.1 KaryaUP — SaaS product engineering

| Field | Value | Status |
|-------|-------|--------|
| Featured | Yes (priority 1) | |
| Live | https://karyaup.com | `VERIFIED` |
| GitHub | https://github.com/KaryaUp/karyaUp_Website.git | `NEEDS VERIFY` public-link permission |
| Image | `/assets/karyaup_crm.png` | present in repo |
| Ownership framing | Inherited MVP; substantial post-join engineering — not “I built the whole company site from zero” | `VERIFIED` principle |

**Stack (wired)**

React 19 · Vite · Node.js · Express · MongoDB Atlas · AWS S3 · CloudFront · Vercel · KAI / Gemini-oriented assistant UX · first-party analytics · SPA SEO

**Case study angle:** production hardening across the stack after joining an existing MVP.

---

### 4.2 AIA Engineering — Industrial showcase

| Field | Value | Status |
|-------|-------|--------|
| Featured | Yes (priority 2) | |
| Client | AIA Engineering Limited | `VERIFIED` |
| Delivery | 13UTOPiA client | `VERIFIED` |
| Status | In progress / Present-complete homepage work | `NEEDS VERIFY` current public status |
| Live | https://aia-engineering.vercel.app/ | `NEEDS VERIFY` if final public URL |
| GitHub | https://github.com/Poojan2107/Aia.git | `NEEDS VERIFY` if public OK |
| Image | `/assets/aia_engineering.jpg` | present |
| Local workspace | `D:\aia\Aia` | context only |

**Stack (wired)**

Next.js (App Router) · React · TypeScript (hardening) · motion / Reveal · film/video heroes · Tailwind (confirm) · SEO / sitemap

**Ship-only claims:** Figma-faithful UI, mega-menu, hero mill footage, MetricGauge / Reveal, palette prototypes, layout/typecheck hardening.

**Do not claim unless implemented:** STL→GLB pipeline, interactive 3D viewer, managed AWS HA / 99.9% uptime, global CDN architecture — mark `PLANNED` if discussed only.

**Case study title idea:** Engineering an Industrial Digital Showcase

---

### 4.3 FormX Consultants — Multi-route consultancy site

| Field | Value | Status |
|-------|-------|--------|
| Featured | Yes | |
| Client | FormX Consultants LLP | `VERIFIED` |
| Delivery | 13UTOPiA | `VERIFIED` |
| Period | Aug 2026 – Present (project record) | `NEEDS VERIFY` |
| Live | https://formxconsultants.com/ | `NEEDS VERIFY` final launch status |
| GitHub | https://github.com/Poojan2107/FormX.git | `NEEDS VERIFY` |
| Image | `/assets/formx_consultants.png` | present |
| Route count “40+” | From project record | `NEEDS VERIFY` before publishing number |

**Stack (wired)**

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion 12 · SEO / sitemap · contact API fail-safes

**Case study title idea:** From Blank Repository to a Multi-Route Business Website

---

### 4.4 Navkar Tubes & Tools — Industrial B2B

| Field | Value | Status |
|-------|-------|--------|
| Featured | Yes | |
| Client | Navkar Tubes & Tools | `VERIFIED` |
| Delivery | 13UTOPiA | `VERIFIED` |
| Period | Jul–Aug 2026 | `NEEDS VERIFY` |
| Live (canonical) | https://navkartube.com/ | `VERIFIED` (live 2026-10-20; pipe weight calculator present) |
| Do not use | navkartubes.com, old Vercel URLs | dead / wrong |
| GitHub | https://github.com/Poojan2107/Navkar.git | `NEEDS VERIFY` |
| Image | `/assets/navkar_tubes.png` | present |

**Stack (wired)**

React 19 · Vite 7 · TypeScript · Tailwind CSS 4 · Express serverless · Zod · Vercel · dynamic sitemap / SEO

**Standout feature:** interactive pipe-weight calculator; MTC / technical inspection surfaces (`NEEDS VERIFY` exact MTC UI wording); inquiry APIs.

**Do not invent:** inquiry volume, conversion, revenue.

**Case study title idea:** A Business Website Built Around Industrial Functionality

---

### 4.5 Travebie — AI travel platform

| Field | Value | Status |
|-------|-------|--------|
| Featured | Yes | |
| Public name | **Travebie** | `VERIFIED` |
| Former internal / code name | Tripzy (client renamed product to Travebie) | `VERIFIED` |
| Client / studio | Oneverce Solutions | `VERIFIED` |
| GitHub | https://github.com/Poojan2107/Tripzy_Oneverce.git — repo name never updated; still says Tripzy | `VERIFIED` (link OK; do not present “Tripzy” as the product name on the site) |
| Live | https://www.travebie.com/ | `NEEDS VERIFY` access / payment-pause status |
| Delivery | ~June 2026; delivered; access may be paused pending client payment | `NEEDS VERIFY` current access |
| Framing | Freelance / Oneverce — **not** KaryaUP / 13UTOPiA internship | `VERIFIED` |

**Naming rule for the site**

- Always say **Travebie**.  
- Mention Tripzy only if needed as “former project/code name” or when linking the GitHub repo — never as the public product title.

**Stack (wired — confirm each before locking case-study depth)**

Next.js (App Router) · TypeScript · Prisma · Neon / PostgreSQL · Supabase · Gemini API · Playwright E2E · PWA · React Native companion (`NEEDS VERIFY` how prominently to show)

**Features**

| Feature | Status |
|---------|--------|
| AI travel planner / itinerary | `NEEDS VERIFY` depth for case study |
| 19-intent detection engine | `NEEDS VERIFY` |
| 18 chat card components | `NEEDS VERIFY` |
| Gemini streaming + fallbacks | `NEEDS VERIFY` |
| Playwright E2E | `NEEDS VERIFY` |
| PWA offline caching | `NEEDS VERIFY` |
| React Native admin | `NEEDS VERIFY` |
| Payments | `PLANNED` unless proven |

**Case study title idea:** Building an AI-Assisted Travel Product

---

### 4.6 OpenBridge — AI open-source onboarding

| Field | Value | Status |
|-------|-------|--------|
| Featured | Yes | |
| Period | April 2026 | `VERIFIED` approx |
| Achievement | Runner-up — Build With AI Ahmedabad 2026 (Google for Developers ecosystem) | `VERIFIED` event framing; confirm official award wording |
| Live | https://openbridge-in.vercel.app/ | `VERIFIED` |
| GitHub | https://github.com/Poojan2107/OpenBridge | `VERIFIED` |
| Image | `/assets/openbridge.png` | present |
| Maturity | Concept / hackathon + active development — **not** an established production platform | `VERIFIED` framing |

**Stack (wired)**

Next.js · TypeScript · Gemini AI SDK · GitHub GraphQL / OAuth · MongoDB · TailwindCSS · AES-256 token handling (implementation detail — keep high-level on site)

**Core flows to show:** discover repo → understand issue → guided path / 4-week roadmap → fellowship discovery (GSoC/LFX/Outreachy)

**Case study title idea:** Making Open Source More Approachable with AI

---

### 4.7 NeuralCredit — Full-stack + ML

| Field | Value | Status |
|-------|-------|--------|
| Featured | Optional / secondary featured | |
| Period | February 2026 | `NEEDS VERIFY` |
| Type | Educational / demonstrative fintech + ML app | `VERIFIED` framing |
| Live / GitHub | TBD | `NEEDS VERIFY` |

**Stack (wired)**

React · Node.js · Python child process · Random Forest classifier · explainability-oriented UI · Open Banking simulator · PDF generation · SQL analytics

**Boundaries:** Not regulated lending advice; no fake accuracy/fairness claims; not “used by a bank” unless true.

**Case study title idea:** Connecting a Machine-Learning Model to a Full-Stack Application

---

### 4.8 Additional client / site work (secondary index only)

Add to site only after domain + role + permission check.

| Name | Domain notes | Status |
|------|--------------|--------|
| Keshav Clothing | keshavclothing.com | `NEEDS VERIFY` |
| Rayon Lab Tech | rayonlabtech.in | `NEEDS VERIFY` |
| Zersey | zersey.in | `NEEDS VERIFY` |
| Tanya's Dental House | .com / .in unclear | `NEEDS VERIFY` |
| TQS Bearings | domain TBD | `NEEDS VERIFY` |
| Navkar / FormX | see featured | — |

---

### 4.9 Archive (low prominence)

Translator (React + RapidAPI) · Product Nexus (React + Firebase) · CRUD / user management · e-commerce cart · early travel website  

Only include if they add timeline depth. Never equal weight to featured work.

---

## 5. Skills stack (wired — no proficiency ratings)

Presence = learned / used in real work. Not expertise scores.

### Frontend

HTML5 · CSS3 · JavaScript · React · Next.js · Vite · Bootstrap · Tailwind CSS · jQuery (legacy) · responsive layouts · reusable components · interactive UI · GSAP (project work) · Framer Motion · Figma implementation · client routing / deep links

### Backend / application

Node.js · Express · REST APIs · serverless API routes · validation / error handling · external APIs · Node ↔ Python process integration

### Data

MongoDB · MongoDB Atlas · PostgreSQL · Neon · Prisma · Firebase · Supabase

### AI / ML (applied integration)

Gemini API · generative AI integrations · conversational UI · streaming + fallbacks · intent detection · GitHub API + AI workflows · OpenAI API · Python · Random Forest integration · explainability-oriented features · RAG basics  

→ Frame as **applied product integration**, not research scientist.

### Infra / delivery

Git / GitHub · Vercel · Render · AWS S3 · CloudFront · env config · deploy debugging · SPA deep links · technical SEO / sitemaps · production investigation  

→ Not “DevOps engineer” / “cloud architect” from this alone.

### Testing / reliability

Playwright E2E · TypeScript / typecheck hardening · API failure handling · streaming timeouts · mobile debugging · performance-minded data access

### Languages (secondary for C/C++)

JavaScript · TypeScript · Python · SQL · C · C++

---

## 6. Education & credentials

### Education

| Field | Value | Status |
|-------|-------|--------|
| Degree | B.Tech — Artificial Intelligence | `VERIFIED` |
| School | Gandhinagar Institute of Technology | `VERIFIED` |
| Period | 2024–2028 | `VERIFIED` |

Note: `resume.json` once said “Computer Science & Artificial Intelligence” — prefer **Artificial Intelligence** unless official degree name differs (`DISPUTED` wording).

### Credentials (compact section only; projects > badges)

Verify before linking certificates:

**Google Cloud:** Intro to Generative AI · Intro to LLMs · Intro to Responsible AI · Applying AI Principles  

**Coursera:** GenAI for Front-End Developers · Build Your First React Website  

**LetsUpgrade:** React Bootcamp · Bootstrap Bootcamp  

**Other:** AI Tools Workshop — Be10x · ROBO AI — My Equation · Full-stack / MERN — Red & White Multimedia Institute  

---

## 7. Portfolio-ready copy (starting point)

### Hero

- **Name:** Poojan P. Shrivastav  
- **Headline:** Full-stack developer building real-world software and AI-powered products.  
- **Supporting:** I work across the stack—from interfaces and application logic to databases, AI integrations, and deployment—to turn real problems into useful software.  
- **Secondary:** B.Tech Artificial Intelligence · Full-Stack Development · AI Applications  
- **Primary CTA:** View Selected Work  
- **Secondary CTA:** Get in Touch  

No fake availability counters or fabricated stats.

### About (long)

I'm Poojan, a B.Tech Artificial Intelligence student and full-stack developer based in Ahmedabad, India.

My work spans modern web applications, client websites, AI-powered features, backend integrations, and production-focused engineering.

I enjoy understanding the whole system behind a product: how the interface connects to the backend, how data moves through an application, how external services fail, and what needs to happen before a feature is ready for real users.

Through production engineering, client projects, and independent product development, I've worked on everything from industrial B2B websites and multi-route platforms to AI-assisted applications and machine-learning integrations.

I'm interested in engineering software that is technically sound, commercially useful, and carefully executed—not just visually impressive in a demo.

### About (short)

I build full-stack applications and AI-powered experiences, with a focus on real business problems and production-ready implementation. My work spans frontend engineering, backend systems, data integrations, technical SEO, and deployment, alongside my B.Tech in Artificial Intelligence.

### Selected Work intro

A selection of client projects, product engineering, and AI applications—each built around a specific problem, set of constraints, and technical approach.

### Approach

**Heading:** I Think Beyond the Interface  

Good software requires more than a polished interface. It needs clear architecture, reliable data flows, sensible API behavior, useful error handling, responsive experiences, and careful deployment.

My approach is to understand the requirement, choose a practical implementation, build the complete workflow, test the important paths, and refine the result against real-world constraints.

The objective is not complexity for its own sake. It is to build something that works, serves its users, and can be maintained.

### Contact

**Heading:** Have a Problem Worth Building For?  

I'm interested in thoughtful engineering, useful products, and opportunities to work on real technical problems.

Let's talk about what you're building.

---

## 8. Case study template (every featured project)

1. Overview — product, audience, role  
2. Problem  
3. My responsibility  
4. Technical approach (stack + key decisions)  
5. Key challenges (2–3 real ones)  
6. Implementation (how major pieces connect)  
7. Reliability / quality (failures, mobile, SEO, tests, deploy)  
8. Outcome (honest; only real metrics)  
9. Links (live / repo / screenshots)  

---

## 9. Site IA (content structure — visuals later)

1. Home / hero  
2. Featured work  
3. Case studies (depth)  
4. Experience  
5. Approach  
6. About + skills (via work)  
7. Education / achievements (compact)  
8. Contact  
9. Optional archive  

**Repo stack for rebuild (tentative until visual phase):** keep existing Vite + React + Framer Motion; rewrite content/IA/UI — do not churn stack for fashion.

---

## 10. Do not publish

- Family / health / finances / unrelated personal life  
- Academic backlogs or private grades (unless you explicitly opt in)  
- Invented years of experience, titles, dates, testimonials  
- Invented traffic, revenue, conversions, AI accuracy, uptime SLAs  
- Invented certificates, awards, repos, live URLs  
- Sole ownership of collaborative or agency work without confirmation  
- Confidential client internals, keys, private analytics  
- Planned features described as shipped  
- Expert-level claims for every tool tried  
- Public ~96% KaryaUp commit claim until approved  

---

## 11. Open questions (resolve before visual + launch)

- [x] Tripzy → Travebie rename; package name `travebie`; live at travebie.com  
- [x] Institution = GIT; degree = B.Tech AI; canonical = poojan.runs-on.dev  
- [x] Audience = evaluators for roles + clients; work/skills > certs  
- [x] FormX live (formxconsultants.com); built by you as web dev  
- [x] Navkar built by you as web dev — live **https://navkartube.com/**  
- [x] AIA in progress + team — showcase with honesty  
- [x] OpenBridge = Runner-up only  
- [x] TowDynamiq = in talks — not shipped case study  
- [x] KaryaUp aliases = you; ~96% show; asset/JS metrics hide v1  
- [x] Show policy = capability + shipped work only — see `SHOW_DONT_SHOW.md`  
- [x] Travebie: live; show intent engine + cards + Playwright + PWA; **not** 19/18 hard counts  
- [x] FormX: no “40+” hard count (16 page templates; content slugs)  
- [x] Phone / certs / secondary clients / TowDynamiq / NeuralCredit homepage — omit v1  
- [x] Navkar live navkartube.com 

---

## 12. Change log

| Date | Change |
|------|--------|
| 2026-10-20 | Initial living doc from master career context + current `src/constants` / `resume.json` reconciliation |
| 2026-10-20 | Resolved naming: product is **Travebie**; Tripzy was prior name; GitHub repo `Tripzy_Oneverce` left unrenamed |
| 2026-10-20 | Audit package added: `REPO_INVENTORY.md`, `CONTENT_MODEL.md`, `IA_PROPOSAL.md` — no site rewrite yet |
| 2026-10-20 | User decisions + live/GitHub audit → `LOCKED_DECISIONS.md` |

---

## 13. Next phase (after this doc is solid)

1. Walk open questions; edit this file until featured projects + stacks are exact.  
2. Derive a clean `src/content/*` (or equivalent) from this doc.  
3. Only then: visual system, layout, motion, rebuild UI.
