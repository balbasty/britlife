// Smoke tests against a production build served from a subpath, as GitHub Pages does.
// Playwright is not a dependency: install it (npm i --no-save playwright) or have it globally.
// Usage: npm run test:e2e [-- --shots <dir>] [-- --content] (--content uses content/ instead of the test fixture)
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), args = process.argv.slice(2);
const shots = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null, real = args.includes('--content') || !!shots;
const load = () => { for (const from of [root, execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim() + '/']) { try { return createRequire(join(from, 'x.js'))('playwright'); } catch { /* try the next place */ } } throw new Error('Playwright not found. Run: npm i --no-save playwright && npx playwright install chromium'); };
const { chromium } = load();
execFileSync(process.execPath, [join(root, 'node_modules/vite/bin/vite.js'), 'build', '--outDir', 'dist-e2e', '--emptyOutDir', ...(real ? [] : ['--mode', 'fixture'])], { cwd: root, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, NODE_ENV: 'production' } });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff', '.webmanifest': 'application/manifest+json' };
const server = createServer((req, res) => {
  const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/sub\//, '/');
  try { const file = p === '/' ? '/index.html' : p, body = readFileSync(join(root, 'dist-e2e', file)); res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body); } catch { res.writeHead(404).end(); }
}).listen(0);
const base = `http://localhost:${server.address().port}/sub/`;
const SIZES = [['phone', 390, 844], ['ipad', 820, 1180], ['ipad-land', 1180, 820], ['laptop', 1440, 900]];
const KEY = 'life-in-the-uk:state';
const browser = await chromium.launch();
let checks = 0;

for (const [size, width, height] of SIZES) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: size !== 'laptop', isMobile: size === 'phone', acceptDownloads: true });
  const page = await context.newPage(), problems = [], answers = new Map();
  page.on('console', m => { if (['error', 'warning'].includes(m.type())) problems.push(m.text()); });
  page.on('pageerror', e => problems.push(String(e)));
  page.on('request', r => { if (!/^(http:\/\/localhost|blob:|data:)/.test(r.url())) problems.push(`outside request ${r.url()}`); });
  process.once('uncaughtExceptionMonitor', () => console.error(`failed at ${size}, ${page.url()}`, problems));
  const fits = async name => {
    const over = await page.evaluate(() => [...document.querySelectorAll('html, .session-body, .panel, dialog')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => `${e.className || e.tagName} ${e.scrollWidth}>${e.clientWidth}`));
    assert.deepEqual(over, [], `${size} ${name} overflows`);
    const small = await page.evaluate(() => [...document.querySelectorAll('button, a.btn, .nav a, .rows a, select, label.option, .iconbtn')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.height < 43.5 || (r.width < 43.5 && !e.matches('.band'))); }).map(e => `${e.className}:${e.textContent.slice(0, 20)}`));
    assert.deepEqual(small, [], `${size} ${name} has small targets`);
    assert.deepEqual(problems, [], `${size} ${name} logged problems`);
    checks++;
  };
  const snap = async (name, themes = ['light']) => {
    if (!shots) return;
    mkdirSync(shots, { recursive: true });
    for (const t of themes) { await page.evaluate(x => { document.documentElement.dataset.theme = x; }, t); await page.waitForTimeout(350); await page.screenshot({ path: `${shots}/${name}-${size}-${t}.png` }); }
    await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; });
  };
  const open = async route => { await page.goto(`${base}#/${route}`); await page.waitForTimeout(80); };
  const state = () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY);
  const press = async name => page.getByRole('button', { name, exact: true }).click();
  /** Answers whatever is on screen, remembering right answers so that repeats are got right. */
  const answer = async (how = 'any') => {
    const labels = await page.locator('.option .label').allTextContents(), stem = await page.locator('.question h2').textContent();
    const key = stem + [...labels].sort().join('|'), known = answers.get(key), two = await page.locator('.howmany').count();
    const picks = known ? labels.flatMap((l, i) => (known.includes(l) ? [i] : [])) : two ? [0, 1] : [0];
    for (const i of picks) if (size === 'laptop') await page.keyboard.press(String(i + 1)); else await page.locator('.option').nth(i).click();
    if (how === 'mock') return;
    if (how === 'sure') await press('Sure');
    if (size === 'laptop') await page.keyboard.press('Enter'); else await press('Check');
    await page.locator('.feedback').waitFor();
    answers.set(key, await page.locator('.option.right .label').allTextContents());
  };
  const finishQuiz = async how => { for (let i = 0; i < 80; i++) { await answer(how); if (i === 0) { await fits('feedback'); await snap('feedback', ['light', 'dark']); } const b = page.locator('.session-actions .main'), last = (await b.textContent()) === 'Finish'; if (size === 'laptop') await page.keyboard.press('Enter'); else await b.click(); if (last || await page.locator('.finish').count()) return; } throw new Error('quiz never ended'); };

  await open('today'); await fits('welcome'); await snap('welcome');
  if (size === 'ipad') assert.equal(await page.locator('meta[http-equiv=Content-Security-Policy]').count(), 1);
  await page.locator('.hero').click();
  await fits('lesson intro'); await snap('lesson-intro');
  await press('Quiz me first'); await page.locator('.option').first().click(); if (await page.locator('.howmany').count()) await page.locator('.option').nth(1).click(); await press('Have a guess'); await fits('pretest'); await press('Show me the facts');
  for (let i = 0; i < 8; i++) { await fits('card'); if (i === 1) await snap('lesson-card', ['light', 'dark']); const b = page.locator('.session-actions .main'), last = (await b.textContent()) === 'Now remember them'; await b.click(); if (last) break; }
  await fits('question'); await snap('question', ['light', 'dark']);
  await finishQuiz(); await fits('lesson done'); await snap('lesson-done');
  const learned = Object.values((await state()).facts).filter(f => f.learned && f.m).length;
  assert.ok(learned >= 3, 'lesson facts are scheduled');

  // Make them due, then review.
  await page.evaluate(k => { const s = JSON.parse(localStorage.getItem(k)); for (const f of Object.values(s.facts)) if (f.m) { f.m.due -= 40 * 864e5; f.m.last -= 40 * 864e5; } localStorage.setItem(k, JSON.stringify(s)); }, KEY);
  await page.reload(); await open('today'); assert.match(await page.locator('.hero').textContent(), /look back/); await snap('today-review');
  await open('review'); await fits('review'); await finishQuiz('sure'); await fits('review done');
  assert.ok(Object.values((await state()).facts).some(f => f.m?.reps === 2), 'review reached the schedule');

  // Practice test, with a reload halfway.
  await open('mock'); await fits('mock intro'); await snap('mock-intro'); await press('Start the test');
  const total = (await state()).active.items.length; assert.equal(total, 24);
  for (let i = 0; i < total; i++) {
    if (i === 3) { await page.locator('.flagbtn').click(); await fits('mock'); await snap('mock', ['light', 'dark']); }
    await answer('mock');
    if (i === 11) { const before = (await state()).active; await page.reload(); await page.locator('.question').waitFor(); const after = (await state()).active; assert.deepEqual(after, before, 'test survives a reload'); assert.match(await page.locator('.mock-head .kicker').textContent(), /Question 12/); }
    if (i < total - 1) await press('Next');
  }
  if (size === 'phone') { await page.locator('.gridbtn').click(); await fits('mock grid'); await snap('mock-grid'); }
  await page.locator('.session-actions').getByRole('button', { name: 'Hand in' }).click(); await fits('hand in'); await page.locator('dialog').getByRole('button', { name: 'Hand in' }).click();
  await page.locator('.score').waitFor(); await fits('result'); await snap('result', ['light', 'dark']);
  { const s = await state(); assert.equal(s.active, null); assert.equal(s.mocks.length, 1); assert.equal(s.mocks[0].items.length, 24); assert.equal(Number((await page.locator('.score h1').textContent()).split(' ')[0]), s.mocks[0].score); }
  const missed = page.getByRole('button', { name: 'Practise what I missed' }); if (await missed.count()) { await missed.click(); await page.locator('.question').waitFor(); await fits('missed'); }

  // A test whose time ran out while the page was closed is marked on return.
  await open('mock'); await press('Start the test'); await answer('mock');
  await page.evaluate(k => { const s = JSON.parse(localStorage.getItem(k)); s.active.startedAt -= 46 * 60e3; s.active.deadline -= 46 * 60e3; localStorage.setItem(k, JSON.stringify(s)); }, KEY);
  await page.reload(); await page.locator('.score').waitFor(); assert.equal((await state()).mocks.length, 2);

  // Save a locked copy, erase, load it back.
  await open('settings'); await fits('settings'); await snap('settings', ['light', 'dark']);
  const before = await state();
  await page.getByText('Lock the file with a passphrase').click(); await page.getByLabel('Passphrase', { exact: true }).fill('four quiet otters swim');
  const [download] = await Promise.all([page.waitForEvent('download'), press('Save a copy')]), file = await download.path();
  assert.ok(!readFileSync(file, 'utf8').includes('mocks'), 'locked file does not leak contents');
  await press('Erase my progress'); await press('Erase'); assert.equal((await state()).mocks.length, 0);
  await page.locator('input[type=file]').setInputFiles({ name: 'p.json', mimeType: 'application/json', buffer: readFileSync(file) });
  await page.getByLabel('Passphrase for this file').fill('wrong'); await press('Open'); await page.getByText('does not open this file').waitFor();
  await page.getByLabel('Passphrase for this file').fill('four quiet otters swim'); await press('Open'); await fits('import preview'); await page.locator('.preview').waitFor(); await press('Load it');
  assert.deepEqual((await state()).facts, before.facts); assert.equal((await state()).mocks.length, 2);

  // Ordering and map rounds, by touch or keyboard.
  await open('timeline-quiz'); await fits('timeline quiz'); await snap('timeline-quiz'); await page.locator('.gapslot button').first().focus(); await page.keyboard.press('Enter'); await fits('timeline quiz answer'); await snap('timeline-quiz-answer'); await press('Continue');
  await open('map-quiz'); await fits('map quiz'); await snap('map-quiz'); await page.locator('.pin').first().click(); await fits('map quiz answer'); await snap('map-quiz-answer', ['light', 'dark']); await press('Continue');
  await open('mix-ups'); await fits('mix-ups'); await snap('mix-ups'); await page.locator('.rows a').first().click(); await fits('compare'); await snap('compare'); await press('Tell them apart'); await fits('drill'); await snap('drill');

  // With some history in place, look at everything else.
  await page.evaluate(k => {
    const s = JSON.parse(localStorage.getItem(k)), day = 864e5, now = Date.now(), ids = window.__ids ?? Object.keys(s.facts);
    ids.forEach((id, i) => { if (s.facts[id]?.m) { s.facts[id].m.due = now + (i % 9 + 2) * day; s.facts[id].m.s = 6 + i % 30; } });
    s.mocks = [13, 15, 17, 16, 19, 21].map((score, i) => ({ ...s.mocks[0], id: `m${i}`, at: now - (6 - i) * 3 * day, score })); s.settings.testDate = new Date(now + 24 * day).toISOString().slice(0, 10);
    for (let i = 0; i < 24; i++) if (i % 4 !== 3) { const d = new Date(now - i * day), n = (i * 7) % 41 + 4; s.days[`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`] = { n, right: n - 2, learned: 3 }; }
    localStorage.setItem(k, JSON.stringify(s));
  }, KEY);
  await page.reload();
  const topic = await page.evaluate(() => location.hash) && (real ? 'early-britain' : 'three-a');
  for (const [route, name, themes] of [['today', 'today', ['light', 'dark']], ['learn', 'learn', ['light', 'dark']], [`topic/${topic}`, 'topic'], ['practise', 'practise', ['light', 'dark']], ['explore/map', 'explore-map', ['light', 'dark']], ['explore/timeline', 'explore-timeline', ['light', 'dark']], ['explore/facts', 'explore-facts'], ['progress', 'progress', ['light', 'dark']], ['how', 'how'], ['nowhere', 'not-found']]) { await open(route); await page.waitForTimeout(150); await fits(name); await snap(name, themes); }
  await open('explore/map'); await page.waitForTimeout(150); await page.getByRole('button', { name: 'Zoom in', exact: true }).click(); await fits('map zoomed'); await page.getByRole('button', { name: 'Show the whole map' }).click();
  for (let i = 0; i < 8 && !(await page.locator('.panel:not(.idle)').count()); i++) { // clusters open up until a single place is reached
    await page.locator('.pin').evaluateAll(ps => { const m = document.querySelector('.map').getBoundingClientRect(), mid = p => { const r = p.getBoundingClientRect(); return Math.hypot(r.x - m.x - m.width / 2, r.y - m.y - m.height / 2); }; ps.sort((a, b) => mid(a) - mid(b))[0].click(); }); await page.waitForTimeout(60);
  }
  await page.locator('.panel:not(.idle)').waitFor(); await fits('map panel'); await snap('explore-map-open');
  await open('explore/timeline'); await page.locator('.band').nth(5).click(); await page.locator('.era li button').first().click(); await fits('timeline open'); await snap('explore-timeline-open');
  await open('explore/facts'); await page.locator('input[type=search]').fill(real ? 'henry' : 'item b'); assert.ok(await page.locator('.facts li').count() > 0); await page.locator('.facts summary').first().click(); await fits('fact open');
  await page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); for (const r of ['today', 'learn', 'practise', 'explore/map', 'explore/timeline', 'progress', 'settings', 'review']) { await open(r); await page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); await fits(`${r} in larger text`); }

  if (size === 'phone') { // offline after one visit
    await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(300); await context.setOffline(true); await page.reload(); await page.locator('.hero, .title').first().waitFor(); await context.setOffline(false); checks++;
  }
  // Two tabs add to each other.
  const other = await context.newPage(); await other.goto(`${base}#/settings`); await other.getByRole('button', { name: '40', exact: true }).click(); await open('settings'); await press('Fixed'); { const s = await state(); assert.equal(s.settings.goal, 40); assert.equal(s.settings.shuffle, false); }
  assert.deepEqual(problems, []);
  console.log(`ok ${size} ${width}x${height}`);
  await context.close();
}
await browser.close(); server.close();
console.log(`${checks} screen checks passed`);
