# Portfolio Information Architecture Proposal

**Date:** 2026-10-20  
**Status:** Proposal only — **no wholesale rewrite until you approve**  
**Depends on:** [`REPO_INVENTORY.md`](REPO_INVENTORY.md), [`CONTENT_MODEL.md`](CONTENT_MODEL.md), [`poojan_master_career_context.md`](poojan_master_career_context.md)

---

## Positioning the site must leave

A technical hiring manager or client should conclude:

1. You work **across the stack**.  
2. You reason about **real constraints** (legacy MVP, streaming, SEO, deploy), not only UI polish.  
3. You are growing through **shipped client/product work** — not a technology checklist.

Primary line: **Full-Stack Developer | AI Applications | Production-Focused Software Engineering**

---

## Recommended IA

```text
[Nav]  Poojan · Work · Experience · Approach · About · Contact · Resume

1. Hero
2. Selected Work (4–5 case entries)
3. Case study surface (drawer or /work/:slug later)
4. Experience
5. Approach (“Beyond the interface”)
6. About + capabilities (skills via evidence)
7. Education / award (compact)
8. Contact
9. Optional Archive
```

### Section jobs

| Section | Job | Content source |
|---------|-----|----------------|
| **Hero** | Brand name + one headline + one supporting sentence + CTAs (Selected Work / Get in Touch) + optional Resume | Master §19 hero copy |
| **Selected Work** | Ranked proof — problem, role, 2–3 engineering decisions, status badge, links | Content model featured set |
| **Case studies** | Full template: overview → role → problem → constraints → approach → implementation → hard part → quality → outcome → evidence → status | Master §20 |
| **Experience** | 13UTOPiA, KaryaUP track, Oneverce — verified titles/dates only | Content model experience ledger |
| **Approach** | Beyond the interface · AI with boundaries · Performance as quality · Production before polish alone | Master §19 principles |
| **About** | Short bio; B.Tech AI; progression narrative | Master about copy |
| **Capabilities** | Grouped stack by use — no ratings | Skills model |
| **Education / award** | GIT/GU (once verified), OpenBridge runner-up | |
| **Contact** | Email, GitHub, LinkedIn; phone only if opted in | |
| **Archive** | Learning projects; secondary clients after permission | |

### Explicit non-goals for v1 rebuild

- Spy/dossier/missions naming  
- Skill proficiency bars / fake counters  
- Terminal cosplay / decorative command UIs  
- Publishing TowDynamiq phases as shipped  
- Merging KaryaUP metrics into one “80% faster” claim  
- Stack migration for fashion (stay on Vite+React until justified)  
- Showing confidential AIA assistant / TowDynamiq internals  

---

## Homepage work priority (proposed)

| Order | Project | Why | Gate before coding copy |
|------|---------|-----|-------------------------|
| 1 | KaryaUP / KAI | Strongest production + AI reliability story | Strip 96%; verify which metrics publish |
| 2 | Travebie | Real client product (name resolved) | Feature/stack verify vs repo; access status |
| 3 | OpenBridge | Applied AI + award | Official runner-up wording |
| 4 | FormX or Navkar | Client delivery depth | Launch status, ownership, permission |
| 5 | AIA | Industrial complexity | In-progress honesty + public permission |
| — | NeuralCredit | Supporting AI×fullstack | Educational framing |
| — | TowDynamiq | Scoping only if disclosure OK | Never as shipped phases |

---

## Content → code mapping (when approved)

| Today | Target |
|-------|--------|
| `constants/index.js` mega-file | `src/content/profile.ts` (or .js), `projects/*.js`, `experience.js`, `skills.js` |
| Hardcoded Missions/Dossier | Driven by content modules |
| Dead intros / unused FX | Delete or quarantine after UI pass |
| Case study objects | Align to §20 template fields; drop unverified metrics |
| `resume.json` | Sync from same ledger; no conflicting claims |

**Still SPA** (hash/section nav) for v1. Optional later: Vite multi-page or light router for `/work/:slug` SEO — only if case studies need shareable URLs.

---

## Visual direction (deferred — content first)

When visuals start (after content lock):

- Premium, restrained, personal identity (not 13UTOPiA / Travebie brand clones)  
- Strong typography; real screenshots; minimal noise  
- Accessible: focus, contrast, reduced motion, mobile nav  
- Fast: image sizing, lean JS, no unused intro bundles  
- Avoid generic AI-portfolio aesthetics (glow purple, fake dashboards, skill meters)

---

## Phased delivery (after you approve this plan)

1. **Content lock** — resolve verification checklist; update `CONTENT_MODEL.md` statuses.  
2. **Content modules** — implement structured data; remove unsafe claims from constants/resume.  
3. **IA implement** — rebuild sections against IA; prune dead components.  
4. **Visual system** — tokens, type, motion, case-study presentation.  
5. **QA** — a11y, mobile, Lighthouse, every external link.  
6. **Launch** — only with empty critical checklist.

---

## Verification checklist (pre-launch)

### Identity & contact

- [ ] Institution: GIT vs Gandhinagar University — official name  
- [ ] Degree string: Artificial Intelligence vs “CS & AI”  
- [ ] Email still current  
- [ ] Phone on site: yes/no  
- [ ] Canonical portfolio URL (runs-on.dev vs vercel.app) for OG/canonical  
- [ ] Ignore old resume “3+ years” / 2020–2024 education forever  

### KaryaUP

- [ ] Formal role title and start date  
- [ ] Which change-log items still match **live** deploy  
- [ ] Asset payload 36→6.89 MB: re-verify method/date — publish as asset payload only  
- [ ] React chunk 879→550 KB: verify build artifact  
- [ ] Three.js split 1586→859 KB: verify separately  
- [ ] Do **not** publish Mongo 8s→500ms without evidence  
- [ ] ~96% commits: approve for public or keep private  
- [ ] Public GitHub link permission  

### Travebie

- [x] Public name = Travebie; Tripzy = old name/repo  
- [ ] Live URL access status (paused?)  
- [ ] Definitive stack from repo (reconcile architecture snapshots)  
- [ ] Feature checklist: planner, intents, chat cards, streaming, Playwright, PWA, RN admin — each shipped vs planned  
- [ ] Booking: real vs mock — never claim payments if mock  

### OpenBridge

- [ ] Official award title/listing (Runner-up only unless proven otherwise)  
- [ ] Current stack (Postgres vs Mongo vs GraphQL notes)  
- [ ] Live demo vs prototype framing  

### FormX

- [ ] Final domain + live state  
- [ ] Route count if cited  
- [ ] Personal vs team ownership wording  
- [ ] Screenshot/name permission  

### Navkar

- [ ] Canonical domain (Vercel vs navkartubes.com)  
- [ ] Calculator + MTC UI — accurate public description  
- [ ] Permission  

### AIA

- [ ] What is committed vs Figma vs proposal  
- [ ] Public permission / NDA limits  
- [ ] No STL→GLB / HA / unpublished assistant as shipped  

### Other

- [ ] TowDynamiq: disclosure OK? If yes, label proposal/scoping only  
- [ ] HNSafal: exact completed tasks (98/100 ≠ your score)  
- [ ] Secondary clients: domain, role, live, permission each  
- [ ] NeuralCredit: pre-trained vs trained; links  
- [ ] Certifications: only with proof links  
- [ ] Every outbound URL returns expected page  
- [ ] OG image + metadata match chosen canonical host  
- [ ] No private keys, client pricing, internal docs in repo or site  

---

## Decisions received (see LOCKED_DECISIONS.md)

- Audience/CTA inferred + locked; GIT + B.Tech AI; runs-on.dev; FormX/Navkar ownership; AIA team+WIP; Travebie live; OpenBridge award only; TowDynamiq = talks; certs optional.  
- Live/GitHub audit completed 2026-10-20.  
- Content freeze: [`SHOW_DONT_SHOW.md`](SHOW_DONT_SHOW.md)  
- Navkar live locked; KaryaUP ~96% on / size metrics off  

**Ready for next phase when you say go:** content modules → then UI. No wholesale rewrite started yet.
