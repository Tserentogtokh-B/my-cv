// Prints the built CV page (dist/cv.html) to public/cv-mn.pdf and public/cv-en.pdf with headless Edge or Chrome.
// Run with `npm run pdf` (it builds first). Set EDGE_PATH or CHROME_PATH to use another browser.
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const run = promisify(execFile);

const root = resolve('dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.pdf': 'application/pdf' };

const browser = [
  process.env.EDGE_PATH,
  process.env.CHROME_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!browser) {
  console.error('No Edge or Chrome found. Set EDGE_PATH or CHROME_PATH.');
  process.exit(1);
}

// Tiny static server for dist/, so fonts and images load like on the real site.
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = resolve(join(root, path.endsWith('/') ? `${path}index.html` : path));
  if (!file.startsWith(root + sep)) return res.writeHead(403).end();
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}`;

// A throwaway browser profile, so this never collides with a browser window you have open.
const profile = await mkdtemp(join(tmpdir(), 'cv-pdf-'));
try {
  for (const lang of ['mn', 'en']) {
    const out = resolve('public', `cv-${lang}.pdf`);
    // Async on purpose: a blocking call would freeze the server above that the browser loads the page from.
    await run(browser, [
      '--headless', '--disable-gpu', '--no-first-run', '--no-pdf-header-footer', '--virtual-time-budget=8000',
      `--user-data-dir=${profile}`, `--print-to-pdf=${out}`, `${base}/cv.html?lang=${lang}`,
    ], { timeout: 90_000 });
    console.log(`✓ ${out}`);
  }
} finally {
  server.close();
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
console.log('Commit the two PDFs (public/cv-mn.pdf, public/cv-en.pdf) to publish them.');
