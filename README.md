# Poojan P. Shrivastav — Portfolio

Personal portfolio for **Poojan P. Shrivastav** — full-stack developer & AI applications builder.

**Live:** [https://poojan.runs-on.dev/](https://poojan.runs-on.dev/)

## Stack

- React 18 + Vite 7
- Content modules in `src/content/` (edit facts there; visuals deferred)
- Deploy: Vercel (canonical) · optional `gh-pages`

## Scripts

```bash
npm install
npm run dev      # local
npm run build    # production → dist/
npm run preview  # preview dist
npm run lint     # eslint src (see eslint.config.js ignores)
```

## Content & policy

| Doc | Purpose |
|-----|---------|
| `docs/SHOW_DONT_SHOW.md` | What is public vs omitted |
| `docs/LOCKED_DECISIONS.md` | Locked product decisions |
| `docs/CONTENT_MODULES.md` | Content file map |
| `docs/SEO.md` | Sitemap / robots / GEO / AEO |
| `docs/STATUS.md` | What’s done vs deferred (visuals) |

## SEO endpoints

- `/sitemap.xml`
- `/robots.txt`
- `/llms.txt`

## Structure

```
src/content/     # source of truth for copy
src/components/  # section UI
src/constants/resume.json
public/          # static assets + SEO files
```
