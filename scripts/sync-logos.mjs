// Copies the official brand logos used by the Tech Stack section into src/assets/logos.
// Sources: devicon (full-colour marks), @lobehub/icons-static-svg (AI brands),
// simple-icons (single-colour marks, tinted with the brand's official hex).
// Run after changing the list: `node scripts/sync-logos.mjs`
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'src', 'assets', 'logos');
const devicon = (name, variant = 'original') => join(root, 'node_modules/devicon/icons', name, `${name}-${variant}.svg`);
const lobe = (file) => join(root, 'node_modules/@lobehub/icons-static-svg/icons', `${file}.svg`);
const simple = (file) => join(root, 'node_modules/simple-icons/icons', `${file}.svg`);

// id -> [source path, optional fill colour for single-colour marks]
const LOGOS = {
  typescript: [devicon('typescript')],
  javascript: [devicon('javascript')],
  python: [devicon('python')],
  cplusplus: [devicon('cplusplus')],
  c: [devicon('c')],
  html5: [devicon('html5')],
  css3: [devicon('css3')],
  react: [devicon('react')],
  nextjs: [devicon('nextjs')],
  vite: [devicon('vitejs')],
  tailwind: [devicon('tailwindcss')],
  shadcn: [devicon('shadcn'), '#ffffff'],
  redux: [devicon('redux')],
  framer: [simple('framer'), '#ffffff'],
  gsap: [simple('gsap'), '#0AE448'],
  bootstrap: [devicon('bootstrap')],
  reactnative: [devicon('reactnative')],
  expo: [devicon('expo'), '#ffffff'],
  nodejs: [devicon('nodejs')],
  express: [devicon('express'), '#ffffff'],
  flask: [devicon('flask'), '#ffffff'],
  socketio: [devicon('socketio'), '#ffffff'],
  zod: [simple('zod'), '#3E67B1'],
  postgresql: [devicon('postgresql')],
  mongodb: [devicon('mongodb')],
  prisma: [devicon('prisma'), '#ffffff'],
  supabase: [devicon('supabase')],
  neon: [simple('neon'), '#00E599'],
  firebase: [devicon('firebase')],
  openai: [lobe('openai'), '#ffffff'],
  gemini: [lobe('gemini-color')],
  claude: [lobe('claude-color')],
  scikitlearn: [devicon('scikitlearn')],
  aws: [devicon('amazonwebservices', 'plain'), '#FF9900'],
  vercel: [devicon('vercel'), '#ffffff'],
  render: [simple('render'), '#ffffff'],
  docker: [devicon('docker')],
  kubernetes: [devicon('kubernetes')],
  githubactions: [devicon('githubactions')],
  nginx: [devicon('nginx')],
  jest: [devicon('jest', 'plain')],
  playwright: [devicon('playwright')],
  postman: [devicon('postman')],
  git: [devicon('git')],
  threejs: [devicon('threejs'), '#ffffff'],
  payload: [simple('payloadcms'), '#ffffff'],
  shopify: [simple('shopify'), '#7AB55C'],
  whatsapp: [simple('whatsapp'), '#25D366'],
  i18next: [simple('i18next'), '#26A69A'],
  github: [devicon('github'), '#ffffff'],
  vscode: [devicon('vscode')],
  cursor: [lobe('cursor'), '#ffffff'],
  claudecode: [lobe('claudecode-color')],
  antigravity: [lobe('antigravity-color')],
  figma: [devicon('figma')],
};

// Recolour a single-colour mark: drop explicit fills and set one on the root.
const tint = (svg, colour) =>
  svg
    .replace(/fill="(?!none)[^"]*"/g, '')
    .replace(/fill:\s*#[0-9a-fA-F]{3,6}/g, '')
    .replace(/<svg\b/, `<svg fill="${colour}"`);

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const [id, [src, colour]] of Object.entries(LOGOS)) {
  let svg = readFileSync(src, 'utf8');
  if (colour) svg = tint(svg, colour);
  writeFileSync(join(out, `${id}.svg`), svg);
}
console.log(`Wrote ${Object.keys(LOGOS).length} logos to src/assets/logos`);
