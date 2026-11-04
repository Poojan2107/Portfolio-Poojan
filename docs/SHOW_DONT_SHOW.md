# Show / Don’t Show Matrix

**Policy (locked 2026-10-20):** Portfolio shows **what you can do and what you did** — engineering capability, your role, shipped/live proof.  
**No risky client exposition:** no commercial internals, no private analytics, no NDA/proposal dump, no laundry list of minor clients, nothing that can go wrong if a client or employer reads it.

Verified live/repos same day where possible. Prefer under-claiming over over-claiming.

---

## Global rules

| Show | Don’t show |
|------|------------|
| Your role + what you built | Client contracts, payments, internal politics |
| Live public URLs | Private org repos as primary CTAs (e.g. KaryaUP GitHub) |
| Accurate stacks from `package.json` / live | Invented metrics, stale counts |
| Engineering problems you solved | Confidential architecture / unpublished assistant plans |
| Award with correct wording | “Winner” if it was Runner-up |
| Team credit when true (AIA) | Sole ownership of collaborative/in-progress work |
| Work + skills first | Cert walls, phone (default off), secondary client parade |

---

## Featured projects — what goes on the site

### KaryaUP — SHOW

- Live: https://www.karyaup.com/  
- Role: Full Stack Developer · **primary engineering contributor** after joining Jul 2026 on inherited MVP  
- Ownership: **~96% of commits excl. Tisha & Smit** (measured; aliases confirmed yours)  
- Themes: KAI reliability (streaming/fallbacks), analytics/media/SEO/deploy hardening — **high-level**, no internal schemas/keys  
- Stack family: React/Vite, Node, MongoDB, S3/CloudFront, Vercel  

### KaryaUP — DON’T

- Private repo link as main CTA  
- Mongo “8s → 500ms” (unverified)  
- Asset 36→6.89 MB / JS chunk figures until re-measured in a controlled build (skip for v1)  
- “I founded / built the entire SaaS alone”  
- Internal product/competitor prompt dumps, lead DB details  

### Travebie — SHOW

- Live: https://www.travebie.com/ (verified live)  
- Role: full-stack delivery with Oneverce (freelance — **not** internship)  
- Evidence from repo (2026-10-20): Next 16 · React 19 · Prisma · `@google/genai` · Playwright · Leaflet · PWA (`sw.js` + manifest) · intent detection + chat UI cards  
- Case angle: AI travel companion / itinerary product for a real tourism client  

### Travebie — DON’T

- Hardcode **“19 intents”** — current `Intent` union has **15** types  
- Hardcode **“18 chat cards”** — chat folder has **16** `*Card.tsx` files (+ other cards elsewhere)  
- Claim React Native admin unless a separate repo is verified (not in this web repo)  
- Client payment / access-dispute drama  
- Mock booking as real payments  

**Safe copy:** “Intent-based AI planner, structured chat cards, Playwright E2E, PWA” — no inflated counts.

### FormX — SHOW

- Live: https://formxconsultants.com/  
- Role: **Web developer — built by you**  
- Stack: Next 16 · React 19 · TS · Tailwind 4 · Framer Motion  
- Structure: multi-route App Router site (sectors / services / projects / content) + mega-menu style IA  

### FormX — DON’T

- **“40+ routes”** as a hard claim — repo has **16** `page.tsx` templates; content slugs ≈ sectors 13 + services 11 + projects 10 (dynamic). Say **multi-route** / “sectors, services, and project pages” instead.  
- Client commercial/contact spam beyond what’s already public on their site  

### Navkar — SHOW

- Live: https://navkartube.com/ (verified; pipe **weight calculator** live)  
- Role: **Web developer — built by you**  
- Stack: Vite 7 · React 19 · Express · Zod · Tailwind · Radix  
- Angle: industrial B2B site + useful calculator / inquiry flows  

### Navkar — DON’T

- Old dead URLs (`navkartubes.com`, broken Vercel homepages)  
- Invented inquiry/revenue metrics  

### OpenBridge — SHOW

- Live: https://openbridge-in.vercel.app/  
- GitHub: https://github.com/Poojan2107/OpenBridge  
- **Runner-up — Build With AI Ahmedabad 2026**  
- AI OSS onboarding (repo match, issue help, roadmaps) — frame as product/hackathon depth, not enterprise SaaS  

### OpenBridge — DON’T

- “Winner”  
- Overstate production maturity (OAuth still called active development on live)  

### AIA — SHOW (careful)

- Live preview: https://aia-engineering.vercel.app/  
- Status: **in progress · team**  
- Your part: high-fidelity web implementation / motion / industrial marketing UI  

### AIA — DON’T

- Sole ownership  
- STL→GLB, HA/CDN SLAs, unpublished AI assistant plans as shipped  
- Placeholder “0%” metrics as real KPIs  

---

## Experience / extras

| Item | Decision |
|------|----------|
| 13UTOPiA + KaryaUP | Show as full-stack developer / dual delivery context — titles honest |
| Oneverce | Show as freelance full-stack for Travebie (Oneverce landing 404 at audit — don’t depend on it) |
| TowDynamiq | **Omit** (in talks) |
| Secondary clients | **Omit** laundry list — optional future one-liner only if you insist later |
| NeuralCredit | Archive / omit homepage |
| Certifications | **Omit v1** (work + skills first) |
| Phone | **Omit v1** (email + LinkedIn + GitHub) |
| KaryaUP private GitHub | **Omit** public CTA |

---

## IA (locked for content phase)

Hero → Selected Work → Experience → Approach → About/Skills → Education/Award → Contact (+ Resume)  
Case studies: in-page depth first (SPA drawer).  
Canonical host: https://poojan.runs-on.dev/

---

## Defaults applied without further questions

Per your direction (“check live ASAP” + “only what I did / nothing that can go wrong”):

- ~96% KaryaUP **on** (attested + measured)  
- KaryaUP asset/JS size metrics **off** until re-proof  
- FormX/Navkar/Travebie/OpenBridge/AIA as above  
- No secondary clients, no phone, no cert wall, no TowDynamiq  
- Numbers only when repo/live match  

If anything above is wrong, correct the matrix — otherwise this is the content freeze for “what to show.”
