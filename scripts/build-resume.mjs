// Renders resume/resume.html to public/Poojan-Shrivastav-Resume.pdf with headless Chrome.
// Usage: npm run resume   (set CHROME to the browser path if it is not found)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const candidates = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error('Chrome not found. Set CHROME to its path.');
  process.exit(1);
}

const input = pathToFileURL(resolve('resume/resume.html')).href;
const output = resolve('public/Poojan-Shrivastav-Resume.pdf');

execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--print-to-pdf=${output}`,
  input,
], { stdio: 'inherit' });

console.log(`Wrote ${output}`);
