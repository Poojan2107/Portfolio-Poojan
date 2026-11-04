# Factual Portfolio Content Model

**Prepared:** 2026-10-20  
**Sources:** [`poojan_master_career_context.md`](poojan_master_career_context.md), [`PORTFOLIO_CONTEXT.md`](PORTFOLIO_CONTEXT.md), [`LOCKED_DECISIONS.md`](LOCKED_DECISIONS.md), `src/constants/*`, live/GitHub audit  
**Rule:** Knowledge base ≠ public copy. Every public claim needs a status label.  
**Locked choices:** See [`LOCKED_DECISIONS.md`](LOCKED_DECISIONS.md) — do not re-ask audience, domain, GIT, FormX/Navkar ownership, Travebie live.

### Status labels

| Label | Meaning |
|-------|---------|
| `SHIPPED / VERIFIED` | In repo or live site; contribution checked |
| `COMPLETED — NEEDS FINAL PROOF` | Recorded; still need repo/live check |
| `IN PROGRESS` | Active / under review |
| `PROPOSED / SCOPED` | Plan only — not shipped |
| `EXPOSURE / COLLABORATIVE` | Involved; not sole owner |
| `PRIVATE / CONFIDENTIAL` | Context only — never auto-publish |
| `CONFLICT / VERIFY` | Contradictory sources |
| `RESOLVED` | Conflict closed with evidence or user confirmation |

---

## Positioning (public)

| Field | Value | Status |
|-------|-------|--------|
| Name | Poojan P. Shrivastav | `SHIPPED / VERIFIED` |
| Line | Full-Stack Developer \| AI Applications \| Production-Focused Software Engineering | approved framing |
| One-liner | I build full-stack applications and AI-powered products, working across interfaces, backend logic, databases, integrations, SEO, and deployment. | approved framing |
| Education | B.Tech Artificial Intelligence, 2024–2028 | `SHIPPED / VERIFIED` timeline |
| Institution | **Gandhinagar Institute of Technology** | `RESOLVED` / locked for site |
| Location | Ahmedabad, Gujarat, India | `SHIPPED / VERIFIED` |
| Email | poojanshrivastav21@gmail.com | `SHIPPED / VERIFIED` |
| GitHub | https://github.com/Poojan2107 | `SHIPPED / VERIFIED` |
| LinkedIn | https://www.linkedin.com/in/poojanshrivastav21 | `SHIPPED / VERIFIED` |
| Canonical site | https://poojan.runs-on.dev/ | `RESOLVED` |
| Phone | optional | deferred until launch |
| Do not use | “3+ years freelance”, education 2020–2024, “senior”, OpenBridge “winner” | rejected by master doc |

---

## Conflict resolutions

### A. Tripzy vs Travebie — `RESOLVED` (user, 2026-10-20)

| Fact | Decision |
|------|----------|
| Public product name | **Travebie** |
| Former name | Tripzy (client rename) |
| GitHub | `Tripzy_Oneverce` — lazy rename; OK to link, do not brand the product as Tripzy |
| Same product? | Yes — rename, not two products |

**Live check 2026-10-20:** https://www.travebie.com/ is **LIVE** (atlas, AI planner UI, companion).  
**Repo stack (package.json):** Next 16 · React 19 · Prisma · `@google/genai` · Playwright · Leaflet · Tailwind 4 · next-auth — package name is `"travebie"`.  
**Still open:** which advanced resume claims (19 intents, 18 cards, PWA, RN admin) to emphasize in case study depth — verify feature-by-feature in repo before hard numbers.

### B. KaryaUP performance measurements — `CONFLICT / VERIFY` (do not invent)

Keep **separate** claims. Never merge into one “80% faster site” story.

| Measurement | Recorded figure | What it measures | Public decision |
|-------------|-----------------|------------------|-----------------|
| Media asset payload | 36 MB → 6.89 MB (~80%) | Image/media files on disk (WebP, downsize, orphan cleanup) | Publish only after re-verifying asset inventory / change log date. Label as **asset payload**, not Core Web Vitals. |
| Vendor React chunk | 879 KB → 550 KB (~37%) | JS chunk size | Separate claim; verify build output. |
| Core/total after Three.js split | 1,586 KB → 859 KB (−727 KB) | JS payload after code-splitting 3D | Separate claim; do not add to image %. |
| Admin query latency | ~8 s → &lt;500 ms | MongoDB list/card projections | **Do not publish** until benchmark scope + evidence. |
| Post-join commits ~96% | resume / constants | Commit attribution | `PRIVATE / CONFIDENTIAL` until repo check + disclosure approval. |

**Out of scope (recorded):** admin credential hardening, rate limiting, automated tests (none preexisting), GLB/WebM compression tooling, TypeScript migration, CI/CD — do not claim these as done.

---

## Experience ledger

### 13UTOPiA

| Field | Value | Status |
|-------|-------|--------|
| Period | From ~7 Jul 2026 – Present | `COMPLETED — NEEDS FINAL PROOF` exact title |
| Role | Full Stack Developer / web & software engineering | |
| Site | https://13utopia.com/ | public brand |
| Work type | Client sites + product-ish delivery | |
| Related projects | AIA, FormX, Navkar (+ others secondary) | |
| Confidentiality | No 13UTOPiA brand system on personal site; no client commercial details | |

### KaryaUP (same org product track in many records)

| Field | Value | Status |
|-------|-------|--------|
| Period | Jul 2026 – Present | align with start date |
| Role | Developer Intern — product engineering on AI SaaS site | |
| Live | https://www.karyaup.com/ | |
| Contribution framing | Inherited MVP; multi-area production hardening — **not** “sole architect of entire platform” | required honesty |
| Dual-track wording | KaryaUP SaaS + 13UTOPiA agency under one org appears in resume | `NEEDS VERIFY` how HR titles it |

### Oneverce Solutions

| Field | Value | Status |
|-------|-------|--------|
| Period | ~Jun 2026 onward | `NEEDS VERIFY` |
| Product | Travebie | `RESOLVED` name |
| Framing | Freelance / client delivery — separate from internship | |
| Confidentiality | No contracts, payments, client negotiation details | |

---

## Project content model

### 1. KaryaUP / KAI — Featured

| Field | Value |
|-------|-------|
| Verified name | KaryaUP (site/product); KAI = assistant |
| Status | Live product work — subset `COMPLETED — NEEDS FINAL PROOF` against current deploy |
| Timeline | Jul 2026 – Present |
| Stack (recorded) | React 19, Vite, Node/Express, MongoDB Atlas, AWS S3, CloudFront, Vercel, SSE/streaming AI |
| My contribution | Analytics HQ; media CDN path; SPA routing/Vercel; KAI streaming/timeouts/fallbacks; geo pricing; SEO/crawl; frontend reliability; lead endpoint notes |
| Evidence | Change summaries; live site; org repo `KaryaUp/karyaUp_Website` |
| Attribution | Your work except **Tisha** and **Smit**; aliases `karyaup-8999` / `KaryaUp` / `13 utopia` = you (Vercel identity workaround, confirmed) |
| Ownership metric | ~96% all-time commits excl. Tisha & Smit (measured 2026-10-20); OK for public if desired |
| Public links | https://www.karyaup.com/ — private org GitHub optional/omit for visitors |
| Constraints | No “I built / founded the whole SaaS”; inherited MVP honesty |
| Case angle | Making an AI-enabled SaaS website faster and more dependable |

**Ship for case study (candidates):** streaming/proxy flush + REST fallback; lead persistence path; asset payload work (if verified); code-split 3D; Reveal/Tilt consolidation — each with proof.

### 2. Travebie — Featured

| Field | Value |
|-------|-------|
| Verified name | **Travebie** (was Tripzy) |
| Status | Delivered client product; access may be paused | `NEEDS VERIFY` |
| Timeline | ~Jun 2026 |
| Stack candidates | Next.js, TS, Prisma, Postgres/Neon, Supabase, Gemini — **reconcile repo** |
| Contribution | Full-stack travel product for tourism client via Oneverce |
| Evidence | Repo `Tripzy_Oneverce`; travebie.com |
| Constraints | Distinguish shipped booking/AI planner vs V2 roadmap (maps, analytics events, DB-first retrieval, Experience model). No mock tickets as “payments.” |
| Case angle | Building a full-stack travel product for a real tourism business |

### 3. OpenBridge — Featured

| Field | Value |
|-------|-------|
| Verified name | OpenBridge |
| Status | Hackathon + ongoing — not “established production platform” |
| Timeline | ~Apr–May 2026 onward |
| Stack | Next.js, TS, Gemini, GitHub API — DB details `NEEDS VERIFY` |
| Achievement | Runner-up, Build With AI Ahmedabad 2026 | confirm official wording (not “winner”) |
| Links | https://openbridge-in.vercel.app/ · https://github.com/Poojan2107/OpenBridge |
| Case angle | Making open source more approachable with AI |

### 4. FormX Consultants — Featured

| Field | Value |
|-------|-------|
| Status | **LIVE** at https://formxconsultants.com/ (audited) |
| Stack | Next.js 16 · React 19 · TS · Tailwind 4 · Framer Motion 12 (from repo `package.json`) |
| Contribution | **Web developer — built by you** (user locked) · via 13UTOPiA delivery context |
| Links | Live: formxconsultants.com · GitHub: https://github.com/Poojan2107/FormX |
| Constraints | Avoid unverified “40+ routes” until counted; GH vercel homepage 404 — use custom domain |

### 5. Navkar Tubes & Tools — Featured

| Field | Value |
|-------|-------|
| Status | Built by you as web developer · **LIVE** at https://navkartube.com/ |
| Stack | Vite 7 · React 19 · TS · Express · Zod · Tailwind 4 · Radix (from repo) |
| Contribution | **Web developer — built by you** (user locked) |
| Links | Live: https://navkartube.com/ · GitHub: https://github.com/Poojan2107/Navkar |
| Constraints | No invented conversion metrics; do not use old `navkartubes.com` / dead Vercel URLs |

### 6. AIA Engineering — Featured carefully (team + in progress)

| Field | Value |
|-------|-------|
| Status | **IN PROGRESS** · live preview https://aia-engineering.vercel.app/ (some placeholder metrics) |
| Stack | Next.js App Router, React, TypeScript, motion, film heroes |
| Contribution | **Team project** — you are part of the team (user locked); showcase with that honesty |
| Do not claim | STL→GLB pipeline, 99.9% uptime, full AWS HA, unpublished AI assistant architecture, sole ownership |
| Constraints | High confidentiality on Vega/assistant plans |

### 7. NeuralCredit — Supporting

| Field | Value |
|-------|-------|
| Status | Educational / demonstrative |
| Stack | React, Node, Python RF classifier, etc. |
| Constraints | Not regulated lending; clarify pre-trained vs trained-in-repo |
| Asset | `neural_credit.png` in public |

### 8. TowDynamiq — Not featured (in talks)

| Field | Value |
|-------|-------|
| Status | **In talks** (user) — `PROPOSED / SCOPED`; omit as shipped case study |
| Constraints | Never present backlog as delivered |

### 9. Secondary clients (index only after verify)

Keshav Clothing · Rayon Lab Tech · Zersey · Tanya’s Dental · TQS Bearings · HNSafal (WordPress audit — 98/100 is report score, not your result) · Shopify catalog (ops deliverable)

### 10. Archive only

Translator, Product Nexus, CRUD apps, early e-commerce/travel sites.  
**Do not re-add** Ledger AI or Travelling Tent without explicit confirmation.

---

## Skills model (for site)

Group by **evidence of use**, not ratings:

1. Frontend engineering  
2. Backend & APIs  
3. Databases & data access  
4. Applied AI integrations  
5. Performance, reliability, SEO, deployment  

Omit proficiency bars. C/C++ secondary. Do not brand as DevOps/cloud architect.

---

## Claim ledger (high-risk public claims)

| Claim | Source | Status | Publish? |
|-------|--------|--------|----------|
| ~96% excl. Tisha & Smit | git shortlog 2026-10-20 + alias confirm | `SHIPPED / VERIFIED` for attribution story | Yes (default) — refresh count at launch if citing exact fraction |
| Founded entire KaryaUP SaaS | — | false | Never |
| Media 36→6.89 MB | KaryaUP change log | `NEEDS FINAL PROOF` | Only as asset payload if re-verified |
| React chunk 879→550 KB | change log | `NEEDS FINAL PROOF` | Separate claim only |
| Three.js split 1586→859 KB | change log | `NEEDS FINAL PROOF` | Separate claim only |
| Mongo ~8s→500ms | resume | `CONFLICT / VERIFY` | No until evidence |
| FormX 40+ routes | project notes | `NEEDS VERIFY` | Placeholder until counted |
| OpenBridge Runner-up | award record | confirm wording | Yes if official |
| OpenBridge “winner” | old resume | rejected | Never |
| Travebie 19 intents / 18 cards / Playwright / PWA / RN | resume/constants | `NEEDS VERIFY` each | Feature-by-feature |
| AIA 3D / HA hosting | proposals | `PROPOSED` | No as shipped |
| TowDynamiq phases | proposal | `PROPOSED` | No as shipped |
| 3+ years experience | old resume | rejected | Never |

---

## Recommended featured set (homepage) — locked intent

1. KaryaUP / KAI  
2. Travebie (live)  
3. OpenBridge (+ Runner-up)  
4. FormX (live; built by you)  
5. Navkar (built by you; fix live URL)  
6. AIA (in progress; team)  

NeuralCredit → supporting/archive. Other clients → optional one-liner under employment. Certs → optional, below work/skills.
