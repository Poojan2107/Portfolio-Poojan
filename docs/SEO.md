# SEO / GEO / AEO

Canonical host: **https://poojan.runs-on.dev/**

| Layer | Files | Purpose |
|-------|-------|---------|
| **SEO** | `index.html` meta, OG/Twitter, canonical, `Person`/`WebSite`/`ProfilePage` JSON-LD, `<main>`, `noscript` crawl text | Classic search indexing & social previews |
| **Sitemap** | `public/sitemap.xml` | URL inventory for crawlers |
| **robots** | `public/robots.txt` | Allow indexing + AI bots; points to sitemap |
| **GEO** | `public/llms.txt` + `rel=alternate` in head | Machine-readable career/context for AI systems |
| **AEO** | Visible `#faq` + matching `FAQPage` JSON-LD in `src/content/seo.js` / `index.html` | Answer-engine friendly Q&A |

## After deploy

1. Confirm https://poojan.runs-on.dev/robots.txt and `/sitemap.xml` and `/llms.txt` resolve.
2. Submit sitemap in Google Search Console (and Bing if used).
3. Validate JSON-LD with Rich Results Test.
4. Keep FAQ copy in `src/content/seo.js` and `index.html` FAQPage **in sync** when editing answers.

## SPA note

This is a Vite SPA. Primary indexable URL is `/`. Section anchors (`#work`, etc.) are UX only—do not treat them as separate sitemap entries. Optional later upgrade: prerender or static HTML shells per route for deeper crawlability.
