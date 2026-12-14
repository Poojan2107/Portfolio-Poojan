// Runs after the client and server builds (see "build" in package.json).
// 1. Renders the page to HTML inside #root, so crawlers and AI agents that do not run JavaScript
//    still read every section. The browser app mounts with createRoot and replaces this markup.
// 2. Writes llms.txt / llms-full.txt (plain-text summaries for AI agents) and sitemap.xml
//    from the same content constants, so they never drift from the site.
// Plain Node only: works on Vercel's build machines.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const SITE = 'https://poojan.runs-on.dev';
const server = await import(pathToFileURL(resolve('dist-server/entry-server.js')).href);
const { PERSONAL_DETAILS: P, ABOUT, EXPERIENCE, EDUCATION, CASE_STUDIES, CAPABILITIES, COMMUNITY } = server.content;

// ---- 1. HTML
const file = 'dist/index.html';
const page = readFileSync(file, 'utf-8');
if (!page.includes('<div id="root"></div>')) throw new Error('prerender: root placeholder not found');
const html = server.render();
writeFileSync(file, page.replace('<div id="root"></div>', `<div id="root">${html}</div>`));

// ---- 2. Text for agents
const plain = (s = '') => s.replace(/\*/g, '');
const list = (items) => items.map((i) => `- ${i}`).join('\n');

const header = `# ${P.name}

> Full-stack product engineer in ${P.location}, India. Builds web platforms and AI features end to end at KaryaUp and 13UTOPiA, and co-founded the web and AI studio Oneverce. B.Tech in Artificial Intelligence student.

${plain(ABOUT.statement)}

- Website: ${SITE}/
- Resume (PDF): ${SITE}/Poojan-Shrivastav-Resume.pdf
- Email: ${P.email}
- LinkedIn: ${P.social.linkedin}
- GitHub: ${P.social.github}
`;

const experience = EXPERIENCE.map((e) =>
  `### ${e.role}, ${e.org} (${e.period})\n${e.summary}${e.url ? `\nWebsite: ${e.url}` : ''}\n\n${list(e.points)}`,
).join('\n\n');

const workShort = CASE_STUDIES.map((w) =>
  `- ${w.title} (${w.context}; ${w.status}): ${w.body}${w.live ? ` ${w.live}` : ''}`,
).join('\n');

const workFull = CASE_STUDIES.map((w) => {
  const s = w.study;
  let out = `### ${w.title}\n${w.tagline}. ${w.context}. Status: ${w.status}.${w.live ? `\nLive: ${w.live}` : ''}\n\n${w.body}`;
  if (s) {
    out += `\n\nRole: ${s.role}\n\nProblem: ${s.problem}`;
    if (s.built?.length) out += `\n\nWhat was built:\n${list(s.built)}`;
    if (s.decisions?.length) out += `\n\nDecisions:\n${list(s.decisions.map((d) => `${d.title}: ${d.text}`))}`;
    if (s.challenges?.length) out += `\n\nProblems solved:\n${list(s.challenges.map((d) => `${d.title}: ${d.text}`))}`;
  }
  return out;
}).join('\n\n');

const education = EDUCATION.map((e) => `- ${e.detail}, ${e.org} (${e.period})`).join('\n');
const capabilities = CAPABILITIES.map((c) => `- ${c.title}: ${c.body}`).join('\n');
const community = COMMUNITY.map((c) => `- ${c.title}: ${c.detail}`).join('\n');
const note = 'Client and company source code is private; case studies describe the work in text only.';

writeFileSync('dist/llms.txt', `${header}
## Experience

${EXPERIENCE.map((e) => `- ${e.role}, ${e.org} (${e.period}): ${e.summary}`).join('\n')}

## Selected work

${workShort}

## Education

${education}

## More

- Full profile with case studies: ${SITE}/llms-full.txt
- ${note}
`);

writeFileSync('dist/llms-full.txt', `${header}
## About

${ABOUT.paragraphs.join('\n\n')}

## Experience

${experience}

## Selected work

${workFull}

## What I do

${capabilities}

## Education

${education}

## Community and recognition

${community}

${note}
`);

// ---- 3. Sitemap, dated by this build
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', '/Poojan-Shrivastav-Resume.pdf'];
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);

rmSync('dist-server', { recursive: true, force: true });
console.log(`prerender: ${Math.round(html.length / 1024)} KB HTML, llms.txt, llms-full.txt, sitemap.xml`);
