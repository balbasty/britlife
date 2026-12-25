import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import { testPictures } from './test/pictures.ts';
import { BUILT, worker } from './scripts/worker.ts';

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));

const CSP = [
  "default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self'", "font-src 'self'", "connect-src 'self' https://www.googleapis.com https://oauth2.googleapis.com",
  "manifest-src 'self'", "worker-src 'self'", "base-uri 'none'", "form-action 'none'",
].join('; ');

const plainFiles = (dir: string) => (existsSync(path(dir)) ? readdirSync(path(dir), { withFileTypes: true }).filter(e => e.isFile()).map(e => e.name).sort() : []);

/** When this version was made: the date of its last commit, so that building the same thing twice gives the same files. */
function made(): string {
  try { return new Date(execFileSync('git', ['log', '-1', '--format=%cI'], { cwd: path('.'), encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()).toISOString(); } catch { return new Date().toISOString(); }
}

/** Adds the content security policy (build only: the dev server needs inline scripts) and writes the service worker. */
function production(mode: string): Plugin {
  return {
    name: 'production', apply: 'build',
    transformIndexHtml: html => html.replace('<meta charset="utf-8" />', `<meta charset="utf-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />\n    <meta name="built" content="${made()}" />`),
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const files = ['./', './index.html', ...Object.keys(bundle).filter(f => f !== 'index.html'), ...plainFiles('./public')].map(f => (f.startsWith('./') ? f : `./${f}`));
        const hash = createHash('sha256');
        for (const [name, f] of Object.entries(bundle).sort(([a], [b]) => a.localeCompare(b))) hash.update(name).update(f.type === 'chunk' ? f.code : name === 'index.html' ? String(f.source).replace(BUILT, '') : f.source); // a new date alone is not a new version
        for (const f of plainFiles('./public')) hash.update(readFileSync(path(`./public/${f}`)));
        // The worker checks these before it hands them out.
        const checked: Record<string, string | Uint8Array> = {};
        for (const [name, f] of Object.entries(bundle)) if (/\.(js|css|html)$/.test(name)) checked[`./${name}`] = f.type === 'chunk' ? f.code : f.source;
        for (const f of plainFiles('./public')) if (/\.(js|css|html)$/.test(f)) checked[`./${f}`] = readFileSync(path(`./public/${f}`));
        checked['./'] = checked['./index.html']!;
        // Pictures are many, so installing does not wait for them. Each has its own fingerprint, which lets an update keep the unchanged ones.
        const pictures: Record<string, string> = Object.fromEntries(plainFiles('./public/pictures').filter(f => f.endsWith('.svg')).map(f => [f, readFileSync(path(`./public/pictures/${f}`), 'utf8')]));
        if (testing(mode)) for (const [f, svg] of Object.entries(testPictures())) { pictures[f] = svg; this.emitFile({ type: 'asset', fileName: `pictures/${f}`, source: svg }); }
        // All of them again as one file, which compresses far better. The worker unpacks it in the background; it is not itself stored.
        this.emitFile({ type: 'asset', fileName: 'pictures.json', source: JSON.stringify(pictures) });
        this.emitFile({ type: 'asset', fileName: 'sw.js', source: worker(readFileSync(path('./src/sw.js'), 'utf8'), hash.digest('hex').slice(0, 12), files, pictures, checked) });
      },
    },
  };
}

const testing = (mode: string) => mode === 'fixture' || mode === 'test';

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [production(mode)],
  resolve: { alias: { '#content': path(testing(mode) ? './test/fixture.ts' : './src/content-source.ts'), '#config': path(testing(mode) || mode === 'stand-in' ? './test/config.ts' : './src/config.ts') } },
  build: { target: 'es2022', assetsInlineLimit: 0, modulePreload: { polyfill: false }, chunkSizeWarningLimit: 2000 },
  test: { setupFiles: ['./test/offline.ts'], include: ['test/**/*.test.ts'] },
}));
