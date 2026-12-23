// Usage: NODE_PATH=$(npm root -g) node scripts/pictures/sheet.mjs <set> <output dir> [id fragment]   writes <set>-large.png (400px) and <set>-small.png (96px)
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [set, out, only = ''] = process.argv.slice(2);
const items = (await import(`./sets/${set}.mjs`)).default.filter(x => x.id.includes(only));
const browser = await chromium.launch();
for (const [name, w, cols] of [['large', 400, 4], ['small', 96, 10]]) {
  const page = await browser.newPage({ viewport: { width: (w + 12) * Math.min(cols, items.length) + 12, height: 100 } });
  await page.setContent(`<body style="margin:0;padding:12px 0 12px 12px;display:flex;flex-wrap:wrap;gap:12px;background:#fdfcf6;font:11px sans-serif">${items.map(x => `<div style="width:${w}px"><img width="${w}" src="data:image/svg+xml;base64,${readFileSync(new URL(`../../public/pictures/${x.id}.svg`, import.meta.url)).toString('base64')}">${w > 200 ? x.id : ''}</div>`).join('')}`);
  await page.waitForTimeout(200);
  await page.screenshot({ path: `${out}/${set}-${name}.png`, fullPage: true });
}
await browser.close();
