// Builds the app into its own folder, serves it from a subpath as GitHub Pages does, and finds Playwright.
import { execFileSync } from 'node:child_process';
import { readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
export const option = name => (args.includes(name) ? args[args.indexOf(name) + 1] : null), flag = name => args.includes(name);
const load = () => { for (const from of [root, execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim() + '/']) { try { return createRequire(join(from, 'x.js'))('playwright'); } catch { /* try the next place */ } } throw new Error('Playwright not found. Run: npm i --no-save playwright && npx playwright install chromium'); };
const { chromium } = load();
/** A browser that cannot look up any outside name, so a missed stand-in fails instead of reaching the real service. */
export const launch = () => chromium.launch({ args: ['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE localhost'], proxy: undefined });

const ALL = [['phone', 390, 844], ['ipad', 820, 1180], ['ipad-land', 1180, 820], ['laptop', 1440, 900]];
export const SIZES = ALL.filter(([name]) => !option('--size') || option('--size') === name);
if (!SIZES.length) throw new Error(`--size takes one of ${ALL.map(s => s[0]).join(', ')}`);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };

export function serve(mode) {
  const ready = option('--dist'), out = ready ?? `dist-e2e/${process.pid}`; // --dist reuses a finished build, so that sizes can run side by side
  if (!ready) execFileSync(process.execPath, [join(root, 'node_modules/vite/bin/vite.js'), 'build', '--outDir', out, '--emptyOutDir', ...(mode ? ['--mode', mode] : [])], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, NODE_ENV: 'production' } });
  const server = createServer((req, res) => {
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/sub\//, '/');
    try { const file = p === '/' ? '/index.html' : p, body = readFileSync(join(root, out, file)); res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body); } catch { res.writeHead(404).end(); }
  }).listen(0);
  if (!ready) process.on('exit', () => rmSync(join(root, out), { recursive: true, force: true }));
  return { server, base: `http://localhost:${server.address().port}/sub/` };
}
/** Nothing scrolls sideways and every target is big enough to tap. Names inside a sentence and crowded map pins do each other's job, so they may be smaller. */
export const layoutFaults = page => page.evaluate(() => [
  ...[...document.querySelectorAll('html, .session-body, .panel, dialog')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => `overflow ${e.className || e.tagName} ${e.scrollWidth}>${e.clientWidth}`),
  ...[...document.querySelectorAll('button:not(.placelink, .spotpin), a.btn, .nav a, .rows a, select, label.option, .iconbtn')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.height < 43.5 || (r.width < 43.5 && !e.matches('.band'))); }).map(e => `small ${e.className}:${e.textContent.slice(0, 20)}`),
]);
