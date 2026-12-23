import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));

const CSP = [
  "default-src 'none'", "script-src 'self'", "style-src 'self'", "img-src 'self'", "font-src 'self'", "connect-src 'self' https://www.googleapis.com https://oauth2.googleapis.com",
  "manifest-src 'self'", "worker-src 'self'", "base-uri 'none'", "form-action 'none'",
].join('; ');

/** Adds the content security policy (build only: the dev server needs inline scripts) and writes the service worker. */
function production(): Plugin {
  return {
    name: 'production', apply: 'build',
    transformIndexHtml: html => html.replace('<meta charset="utf-8" />', `<meta charset="utf-8" />\n    <meta http-equiv="Content-Security-Policy" content="${CSP}" />`),
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const files = ['./', './index.html', ...Object.keys(bundle).filter(f => f !== 'index.html'), ...readdirSync(path('./public'))].map(f => (f.startsWith('./') ? f : `./${f}`));
        const hash = createHash('sha256');
        for (const [name, f] of Object.entries(bundle).sort(([a], [b]) => a.localeCompare(b))) hash.update(name).update(f.type === 'chunk' ? f.code : f.source);
        for (const f of readdirSync(path('./public'))) hash.update(readFileSync(path(`./public/${f}`)));
        const source = readFileSync(path('./src/sw.js'), 'utf8').replace('__VERSION__', hash.digest('hex').slice(0, 12)).replace('__FILES__', JSON.stringify(files));
        this.emitFile({ type: 'asset', fileName: 'sw.js', source });
      },
    },
  };
}

const testing = (mode: string) => mode === 'fixture' || mode === 'test';

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [production()],
  resolve: { alias: { '#content': path(testing(mode) ? './test/fixture.ts' : './src/content-source.ts'), '#config': path(testing(mode) || mode === 'stand-in' ? './test/config.ts' : './src/config.ts') } },
  build: { target: 'es2022', assetsInlineLimit: 0, modulePreload: { polyfill: false }, chunkSizeWarningLimit: 2000 },
  test: { setupFiles: ['./test/offline.ts'], include: ['test/**/*.test.ts'] },
}));
