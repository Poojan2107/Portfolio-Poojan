# Existing Portfolio Repository Inventory

**Audited:** 2026-10-20  
**Repo:** `d:\portfolio-poojan`  
**Remote:** https://github.com/Poojan2107/Portfolio-Poojan.git  
**Note:** Master knowledge base path is [`docs/poojan_master_career_context.md`](poojan_master_career_context.md) (not `POOJAN_MASTER_CONTEXT.md`). Living working copy: [`docs/PORTFOLIO_CONTEXT.md`](PORTFOLIO_CONTEXT.md).

---

## Stack & tooling

| Item | Reality |
|------|---------|
| Framework | React 18.3 + Vite 7 |
| Language | JavaScript (JSX), not TypeScript |
| Routing | **None** — single-page scroll sections in `App.jsx` |
| Styling | Global CSS in `src/index.css` (+ unused `App.css`); CSS variables; Manrope + JetBrains Mono |
| Motion | `framer-motion` (used heavily in unused intros; lightly/absent in current live sections) |
| Icons | `react-icons` |
| Package manager | npm (`package-lock.json`) |
| Lint | ESLint 9 flat config |
| Deploy scripts | `gh-pages` via `npm run deploy` (`predeploy` → `build`); `base: "/"` in Vite |
| Branches | `main`, remote `gh-pages` |
| CI | No `.github` workflows |
| Vercel config | No `vercel.json` in repo; live site also at https://poojan.runs-on.dev/ (and older https://portfolio-poojan.vercel.app/) |

**Implication:** Keep Vite+React unless a deliberate migration is justified. Content is centralized in `src/constants/`; UI is section components mounted once.

---

## Application structure (what actually mounts)

```
main.jsx → App.jsx
  ├── Navbar (+ ResumeModal)
  ├── Hero
  ├── Projects (case-study overlay)
  ├── Missions (experience)
  ├── Dossier (about + focus list)
  ├── Contact
  └── footer
```

No React Router. Anchors: `#home`, `#projects`, `#experience`, `#about`, `#contact`.

---

## Component inventory

### Active (imported by App)

| File | Role |
|------|------|
| `Navbar.jsx` | Sticky nav, mobile menu, resume open |
| `Hero.jsx` | Name, bio, CTAs, project thumbs |
| `Projects.jsx` | Selected work rows + case-study modal |
| `Missions.jsx` | Experience list (hardcoded, not from constants) |
| `Dossier.jsx` | About + focus stack (hardcoded list) |
| `Contact.jsx` | Mailto / form-style contact |
| `ResumeModal.jsx` | Printable resume from `resume.json` |

### Present but unused by App (dead / experiment weight)

| File | Notes |
|------|------|
| `BigBangIntro.jsx` | Framer intro |
| `CyberShutterIntro.jsx` | Framer intro |
| `TerminalIntro.jsx` | Framer intro |
| `HeroicIntro.jsx` | Framer intro |
| `CustomCursor.jsx` | Cursor FX |
| `MagneticButton.jsx` | Magnetic CTA |
| `ReactiveBackground.jsx` | Background FX |
| `TechStack.jsx` | Skill category UI (uses `SKILL_CATEGORIES`) |
| `Education.jsx` | Education section |
| `Philosophy.jsx` | Principles |
| `Playbook.jsx` | Principles/playbook |

Local light theme in `index.css` (`--bg: #F3F3F1`, accent `#1F6F78`) diverges from the darker live site at poojan.runs-on.dev — **deployed and local are out of sync**.

---

## Content sources today

| Source | Contents | Risks |
|--------|----------|-------|
| `src/constants/index.js` | `PERSONAL_DETAILS`, `SOCIAL_PROOF_BADGES`, `SKILL_CATEGORIES`, `PROJECTS` (deep caseStudy objects) | Publishes ~96% KaryaUp claims; Travebie features not all verified |
| `src/constants/resume.json` | Resume modal data | Same inflated/unverified metrics; degree wording “CS & AI” vs AI |
| Hardcoded in `Missions.jsx` / `Dossier.jsx` | Experience & about | Duplicated / drift vs constants |

### Projects currently in `PROJECTS` array

1. KaryaUp AI CRM  
2. FormX Consultants  
3. AIA Engineering  
4. Navkar Tubes & Tools  
5. Travebie  
6. OpenBridge  

`Projects.jsx` featured order: OpenBridge, KaryaUp, FormX, AIA, Navkar (+ Travebie called out separately).

Images referenced: `/assets/karyaup_crm.png`, `formx_consultants.png`, `aia_engineering.jpg`, `navkar_tubes.png`, `traveling_tent.png` (Travebie), `openbridge.png`.

### Assets in `public/assets/` (including unused on current App)

Also present: `13utopia_portal.png`, `neural_credit.png`, `nexus_pos.png`, `oneverce_studio.png`, `pararc_studio.png`, `poojan.png`, `product_nexus.png`, `sportivo.png`, plus `og-image.png`, `favicon.svg`, `linkedin-banner.png`.

---

## SEO / meta (index.html)

- Title/description/keywords for AI + full-stack positioning  
- OG/Twitter cards → `og-image.png`, URL `portfolio-poojan.vercel.app`  
- JSON-LD `Person` schema  
- Theme color `#F3F3F1`  
- Fonts loaded via Google Fonts (also re-imported in CSS)

---

## Dependencies (runtime)

`react`, `react-dom`, `framer-motion`, `react-icons`  
Dev: Vite, ESLint, `@vitejs/plugin-react`, `gh-pages`

---

## Inventory conclusion

- Solid SPA shell + rich (but partially unverified) project data.  
- Significant unused component debt and naming leftover (“Missions”, “Dossier”).  
- Content duplication across constants, resume JSON, and hardcoded sections.  
- **Do not wholesale rewrite yet** — replace content model + IA first; then prune dead code and redesign.
