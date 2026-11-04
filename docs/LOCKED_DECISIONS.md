# Locked Decisions + Live Verification Log

**Updated:** 2026-10-20  
**Sources:** User answers + live fetches + public GitHub API (`Poojan2107`)

---

## 1. Audience, goal, CTA (locked)

| Field | Decision |
|-------|----------|
| Primary audience | People evaluating someone at your stage — **recruiters / hiring managers** for full-stack & AI-application roles and opportunities, plus **clients** who need shipped web/AI work |
| What one visit must do | Trust that you ship real products → **open Selected Work** → **Get in Touch** (email) and/or **Resume** |
| Secondary | Soft proof for freelance/agency-adjacent opportunities |
| Hierarchy | **Work + skillset first**; education/certs supporting; identity is “builder who ships,” not badge collector |

---

## 2. Identity (locked)

| Field | Decision | Status |
|-------|----------|--------|
| Institution | **Gandhinagar Institute of Technology** | Locked for site copy |
| Degree | **B.Tech Artificial Intelligence** | Locked |
| Phone | Optional — decide at launch | Deferred |
| Canonical portfolio URL | **https://poojan.runs-on.dev/** | Locked (OG/canonical/sitemap) |
| Email / GitHub / LinkedIn | Keep current verified contacts | Locked |

---

## 3. Featured work order (locked intent)

1. **KaryaUP** — product / production engineering  
2. **Travebie** — live AI travel product  
3. **OpenBridge** — applied AI + Runner-up award  
4. **FormX** — web developer, built by you, live  
5. **Navkar** — web developer, built by you *(live URL still needs a working public link)*  
6. **AIA** — in progress, **team**; showcase with honest status  

**NeuralCredit:** supporting / archive (not homepage hero).  
**TowDynamiq:** in talks — **omit as shipped**; optional later “engagements in discussion” only if you want.  
**Other clients:** optional light “also delivered routine client work under employment” — no fake case studies.  
**Certifications:** optional / deprioritized vs work + skills.

---

## 4. Live + GitHub verification (2026-10-20)

### Live sites

| Project | URL tried | Result |
|---------|-----------|--------|
| Travebie | https://www.travebie.com/ | **LIVE** — AI companion, atlas, planner UI; title “Travebie — #1 AI Travel Companion…” |
| KaryaUP | https://www.karyaup.com/ | **LIVE** |
| FormX | https://formxconsultants.com/ | **LIVE** |
| FormX (GH homepage) | https://form-x-puce.vercel.app/ | **404** — use formxconsultants.com |
| AIA | https://aia-engineering.vercel.app/ | **LIVE** — industrial marketing site; some metrics still `0` placeholders → fits **in progress** |
| AIA (GH homepage) | https://aia-eight-virid.vercel.app | not rechecked; prefer aia-engineering.vercel.app if stable |
| OpenBridge | https://openbridge-in.vercel.app/ | **LIVE** — OSS onboarding; “GitHub OAuth — in active development” |
| OpenBridge (GH homepage) | https://open-bridge-snowy.vercel.app | alternate; prefer openbridge-in.vercel.app if that’s the public one |
| Navkar | https://navkartube.com/ | **LIVE** (canonical — note spelling `navkartube`, not `navkartubes`) |
| Navkar (old) | https://navkar-tubes-and-pipes.vercel.app/ | **404** — do not use |
| Navkar (old) | https://navkartubes.com/ | **Forbidden** — do not use |
| Navkar (GH homepage) | https://navkar-gib9.vercel.app/ | **404** — do not use as primary |

**Canonical Navkar live URL:** https://navkartube.com/

### Public GitHub (owner Poojan2107)

| Repo | Homepage field | Language | Notes |
|------|----------------|----------|-------|
| Tripzy_Oneverce | tripzy-oneverce.vercel.app | TypeScript | `package.json` **name: `"travebie"`** — confirms rename in code |
| FormX | form-x-puce.vercel.app | TypeScript | Public |
| Navkar | navkar-gib9.vercel.app | TypeScript | Public; deploy URL broken from this audit |
| Aia | aia-eight-virid.vercel.app | TypeScript | Public |
| OpenBridge | open-bridge-snowy.vercel.app | TypeScript | Public; MIT |
| Portfolio-Poojan | portfolio-poojan.vercel.app | JavaScript | This repo |
| KaryaUp-CRM | karya-up-crm.vercel.app | JavaScript | Separate from main karyaup.com marketing site — don’t conflate |
| NeuralCredit_ | — | TypeScript | Supporting |
| OneVerce-Solutions | oneverce-solutions.vercel.app | TypeScript | Studio |

### Stack verified from package.json (safe to wire)

**Travebie** (`Tripzy_Oneverce`): Next.js 16 · React 19 · TypeScript · Prisma · `@google/genai` · Playwright (`test:e2e`) · Leaflet · Framer Motion · Tailwind 4 · next-auth · Vitest · Sentry  

**FormX:** Next.js 16 · React 19 · TypeScript · Framer Motion 12 · Tailwind 4 · lucide  

**Navkar:** Vite 7 · React 19 · TypeScript · Express · Zod · Tailwind 4 · Framer Motion · Radix UI  

---

## 5. Role wording (locked from you)

| Project | Public role line |
|---------|------------------|
| FormX | Web developer — built by you; live |
| Navkar | Web developer — built by you |
| AIA | In progress; **team** (you + others) — showcase with that framing |
| OpenBridge | Runner-up — Build With AI Ahmedabad (award only; not “winner”) |
| TowDynamiq | In talks — not a shipped case study |

---

## 6. KaryaUP attribution (user + local git audit 2026-10-20)

| Field | Value |
|-------|-------|
| Repo | https://github.com/KaryaUp/karyaUp_Website.git |
| Visibility | Private to anonymous API; **reachable with your machine credentials** (`git ls-remote` / clone OK) |
| Your statement | All commit identities are your work **except Tisha and Smit** |
| Live product | https://www.karyaup.com/ — prefer this over private GitHub CTA |

### Measured `git shortlog` (full history on clone)

**All-time authors**

| Author | Commits | Notes |
|--------|---------|-------|
| Poojan P Shrivastav | 196 | `poojanshrivastav21@gmail.com` |
| karyaup-8999 | 175 | `karyaaup@gmail.com` / `karyaup@gmail.com` |
| KaryaUp | 16 | `karyaaup@gmail.com` |
| 13 utopia | 15 | `13utopiaa@gmail.com` |
| smitradadiya001 | 11 | Smit — **excluded** |
| Tishapatel54 | 7 | Tisha — **excluded** |

**Since 2026-07-07 (post-join window)**

| Author | Commits |
|--------|---------|
| Poojan P Shrivastav | 180 |
| karyaup-8999 | 40 |
| KaryaUp | 16 |
| 13 utopia | 2 |
| Smit / Tisha | **0** |

**Aliases confirmed yours (2026-10-20):** `karyaup-8999`, `KaryaUp`, and `13 utopia` were used because the personal Git identity conflicted with Vercel deploys; switched to keep the site alive. Issue resolved now — still count those commits as yours.

- **All-time excl. Tisha+Smit:** 402 / 420 ≈ **95.7%** (~96%)  
- **Post-join (since 2026-07-07):** 238 / 238 under your identities (Tisha/Smit absent in that window)  

Old resume “154/160” is a **stale snapshot** — if publishing a %, prefer “~96% of commits on the website repo (excl. Tisha & Smit)” or refresh counts at launch.

### Public copy (locked default)

**Primary engineering contributor** on `karyaUp_Website` after joining Jul 2026; inherited MVP; ~**96%** of repo commits excluding Tisha & Smit.  
Do **not** claim you founded / solely created the whole SaaS product.

Optional softer line if you want less number-forward: drop the % and keep “primary contributor after joining.”

---

## 7. Show policy (locked)

See [`SHOW_DONT_SHOW.md`](SHOW_DONT_SHOW.md).

User direction: **only what you can do / did**; no risky client exposition; remaining facts verified live/repos.

| Decision | Lock |
|----------|------|
| KaryaUP ~96% | **Show** (excl. Tisha & Smit) |
| KaryaUP asset/JS size metrics | **Hide** v1 |
| Phone / certs / secondary clients / TowDynamiq | **Hide** v1 |
| Travebie counts | No “19 intents / 18 cards” — repo shows **15** intent types, **16** chat cards; say intent engine + chat cards + Playwright + PWA |
| FormX “40+ routes” | **Hide** number — say multi-route |
| IA | Hero → Work → Experience → Approach → About → Contact | 

---

## 8. Changelog

| Date | Change |
|------|--------|
| 2026-10-20 | Locked audience, GIT, B.Tech AI, runs-on.dev, featured set, FormX/Navkar/AIA ownership, live+GitHub audit |
| 2026-10-20 | Navkar canonical live URL = https://navkartube.com/ |
| 2026-10-20 | KaryaUP repo + attribution excl. Tisha & Smit; git shortlog measured (~96% all-time excl. those two; 100% post-join under claimed IDs) |
| 2026-10-20 | Confirmed karyaup-8999 / KaryaUp / 13 utopia = you (Vercel deploy identity workaround; resolved) |
| 2026-10-20 | Show/don’t-show freeze: capability-first, no risky client expo; live/repo verify Travebie/FormX counts |
| 2026-10-20 | Content modules wired (`src/content/*`); dead components removed; visuals still deferred |
| 2026-10-20 | Non-visual complete: SEO/GEO/AEO, vercel.json, resume without framer, a11y basics, STATUS.md |
