// Smoke tests against a production build served from a subpath, as some hosts do.
// Playwright is not a dependency: install it (npm i --no-save playwright) or have it globally.
// Usage: npm run test:e2e [-- --size phone|ipad|ipad-land|laptop] [--shots <dir>] [--content|--fixture] (--content uses content/ instead of the test fixture, and so do screenshots unless --fixture is given)
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { SIZES, flag, launch, layoutFaults, option, serve } from './setup.mjs';

const shots = option('--shots'), real = flag('--content') || (!!shots && !flag('--fixture'));
const { server, site, base } = serve(real ? null : 'fixture');
const KEY = 'life-in-the-uk:state', lessonFacts = real ? JSON.parse(readFileSync(new URL('../content/early-britain.json', import.meta.url), 'utf8')).topic.lessons[0].facts : Array.from({ length: 5 }, (_, i) => `one.fact-${i}`);
const browser = await launch();
let checks = 0;

const kept = page => page.evaluate(async () => (await (await caches.open('life-in-the-uk-pictures')).keys()).map(r => new URL(r.url).pathname.split('/').pop()));
const shoot = async (page, name) => { if (!shots) return; mkdirSync(shots, { recursive: true }); for (const t of ['light', 'dark']) { await page.evaluate(x => { document.documentElement.dataset.theme = x; }, t); await page.waitForTimeout(350); await page.screenshot({ path: `${shots}/${name}-${t}.png` }); } };
/** One visit, nothing pressed: every picture arrives in one file and is there without a connection. With data saving on, it waits to be asked. */
async function everything(size, viewport) {
  const asked = [], note = r => asked.push(r.url); server.on('request', note); const packs = () => asked.filter(u => u.endsWith('/pictures.json')).length;
  const done = page => page.getByText('Everything is stored on this device').waitFor({ timeout: 30000 });
  const context = await browser.newContext({ viewport }), page = await context.newPage(); await page.goto(`${base}#/settings`); await done(page); assert.equal(packs(), 1);
  const have = await kept(page), total = Number((await page.locator('.offline .soft').textContent()).match(/all (\d+) pictures/)[1]); assert.equal(have.length, total); assert.ok(total >= 608);
  assert.ok(!await page.evaluate(async () => (await Promise.all((await caches.keys()).map(async n => (await (await caches.open(n)).keys()).map(r => r.url)))).flat().some(u => u.includes('pictures.json'))), 'the pack itself is not stored');
  assert.deepEqual(await layoutFaults(page), []); await page.locator('.offline').scrollIntoViewIfNeeded(); await shoot(page, `offline-done-${size}`);
  await page.reload(); await done(page); await page.waitForTimeout(2500); assert.equal(packs(), 1, 'not fetched again');
  await context.setOffline(true); await page.reload(); await page.locator('.offline').waitFor(); const viewed = asked.filter(u => /\/pictures\/.+\.svg/.test(u)).length; assert.equal(viewed, 0, 'no picture was looked at');
  assert.ok(await page.evaluate(async file => { const i = new Image(); i.src = `./pictures/${file}`; await i.decode(); return i.naturalWidth > 0; }, have.at(-1)));
  await page.goto(`${base}#/lesson/${real ? 'early-britain' : 'two'}/0`); await page.getByRole('button', { name: 'Start', exact: true }).click(); await page.locator('.enlarge img').waitFor(); assert.ok(await page.locator('.enlarge img').evaluate(async i => { await i.decode(); return i.naturalWidth > 0; })); await shoot(page, `offline-lesson-${size}`); await context.close();

  const saver = await browser.newContext({ viewport }); await saver.addInitScript(() => { Object.defineProperty(navigator, 'connection', { value: { saveData: true } }); });
  const slow = await saver.newPage(), press = () => slow.getByRole('button', { name: 'Download everything' }).click(); await slow.goto(`${base}#/settings`); await slow.getByRole('button', { name: 'Download everything' }).waitFor(); await slow.waitForTimeout(2500); assert.equal(packs(), 1, 'waits to be asked'); assert.deepEqual(await layoutFaults(slow), []);
  await saver.setOffline(true); await press(); await slow.getByText('could not be downloaded').waitFor(); assert.deepEqual(await layoutFaults(slow), []); await slow.locator('.offline').scrollIntoViewIfNeeded(); await shoot(slow, `offline-failed-${size}`); await saver.setOffline(false); await slow.waitForTimeout(400); // it looks again once back online
  const says = data => slow.evaluate(d => navigator.serviceWorker.dispatchEvent(new MessageEvent('message', { data: { pictures: d } })), data);
  await says({ have: 312, total, state: 'busy' }); await slow.getByText(`Storing pictures, 312 of ${total}`).waitFor(); assert.deepEqual(await layoutFaults(slow), []); await shoot(slow, `offline-busy-${size}`); await says({ have: 0, total, state: 'part', why: 'full' }); await slow.getByText('not enough room').waitFor();
  await press(); await done(slow); assert.equal(packs(), 2); assert.equal((await kept(slow)).length, total); await saver.close(); server.off('request', note); checks++;
}
/** Without a prompt, numbered steps for the device in hand, and for any other. */
async function steps(size, viewport) {
  const kit = 'AppleWebKit/605.1.15 (KHTML, like Gecko)', mac = `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ${kit} Version/18.6 Safari/605.1.15`, ios = size !== 'laptop';
  const context = await browser.newContext({ viewport, acceptDownloads: true, hasTouch: ios, userAgent: size === 'phone' ? `Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) ${kit} Version/18.6 Mobile/15E148 Safari/604.1` : mac });
  await context.addInitScript(n => { Object.defineProperty(navigator, 'maxTouchPoints', { value: n }); }, ios ? 5 : 0);
  const page = await context.newPage(), fits = async name => { assert.deepEqual(await layoutFaults(page), [], `${size} ${name}`); checks++; };
  const show = () => page.getByRole('button', { name: 'Show me how' }).click(), pick = page.getByLabel('Different device?');
  await page.goto(`${base}#/settings`); await page.locator('.install').scrollIntoViewIfNeeded(); await shoot(page, `install-section-${size}`); await show(); await page.locator('dialog .steps').waitFor(); assert.equal(await pick.inputValue(), size === 'phone' ? 'iphone' : ios ? 'ipad' : 'mac'); assert.equal(await page.locator('.takealong').count(), 0, 'nothing to take along yet'); await fits('install steps'); await shoot(page, `install-steps-new-${size}`);
  await page.getByRole('button', { name: 'Close' }).click();
  // With a lesson behind them, the card appears, and on an iPhone or iPad progress comes first.
  await page.getByRole('button', { name: '40', exact: true }).click(); await page.evaluate(([k, ids]) => { const s = JSON.parse(localStorage.getItem(k)); for (const id of ids) s.facts[id] = { learned: 5, m: { due: 9e12, last: 5, s: 3, d: 5, reps: 1, lapses: 0, st: 2 } }; localStorage.setItem(k, JSON.stringify(s)); }, [KEY, lessonFacts]);
  await page.goto(`${base}#/today`); await page.reload(); await page.locator('.installcard').waitFor(); await fits('install card'); await page.locator('.installcard').scrollIntoViewIfNeeded(); await shoot(page, `install-card-${size}`);
  await show(); await page.locator('dialog .steps').waitFor(); assert.equal(await page.locator('.takealong').count(), 1); await shoot(page, `install-steps-${size}`);
  if (ios) { const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a copy' }).click()]); assert.match(file.suggestedFilename(), /progress/); await page.getByText('Saved to your downloads').waitFor(); await fits('progress saved first'); }
  for (const id of await pick.locator('option').evaluateAll(os => os.map(o => o.value))) { await pick.selectOption(id); assert.ok(await page.locator('.steps li').count() >= 2); await fits(`install steps ${id}`); if (['samsung', 'computer', 'computer-firefox', 'inside'].includes(id)) await shoot(page, `install-${id}-${size}`); }
  await page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); await fits('install steps in larger text'); await page.keyboard.press('Escape'); await page.locator('dialog').waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Not now' }).click(); await page.reload(); await page.locator('.hero').waitFor(); assert.equal(await page.locator('.installcard').count(), 0, 'put away for good');
  await context.addInitScript(() => { Object.defineProperty(navigator, 'standalone', { value: true }); }); await page.goto(`${base}#/settings`); await page.reload(); await page.locator('.offline').waitFor(); assert.equal(await page.getByRole('button', { name: 'Show me how' }).count(), 0, 'nothing to install once installed'); assert.equal(await page.getByText('the progress kept in it is deleted').count(), ios ? 1 : 0, 'what removing it would do'); await fits('installed'); await context.close();
}

/** Another page on this address swaps the stored script. The app does not run it, and mends its store. */
async function swapped(viewport) {
  const context = await browser.newContext({ viewport }), page = await context.newPage(); await page.goto(base); await page.waitForFunction(() => navigator.serviceWorker.controller);
  const swap = () => page.evaluate(async () => { const c = await caches.open((await caches.keys()).find(k => !k.endsWith('pictures'))); for (const r of await c.keys()) if (/assets\/index.*\.js$/.test(r.url)) await c.put(r, new Response('window.swapped = true;', { headers: { 'content-type': 'text/javascript' } })); });
  await swap(); await page.reload(); await page.locator('.title').first().waitFor(); assert.equal(await page.evaluate(() => window.swapped), undefined);
  await context.setOffline(true); await page.reload(); await page.locator('.title').first().waitFor(); assert.equal(await page.evaluate(() => window.swapped), undefined); await context.close(); checks++;
  // A first visit while the site is being published: nothing is stored yet, and asking again once it is all there works without a reload.
  const early = await browser.newContext({ viewport }), first = await early.newPage(); site.worker = 2; await first.goto(`${base}#/settings`); await first.waitForTimeout(1500); assert.equal(await first.evaluate(() => !!navigator.serviceWorker.controller), false);
  site.worker = 1; await first.locator('.version').getByRole('button').click(); await first.waitForFunction(() => navigator.serviceWorker.controller); await first.locator('.version').getByText('Up to date').waitFor(); await early.close(); checks++;
}

/** New versions arrive by themselves, at a moment when nobody is in the middle of something. */
async function updates(size, viewport) {
  const context = await browser.newContext({ viewport }), topic = real ? 'early-britain' : 'three-a';
  const tab = async route => { const page = await context.newPage(), t = { page, loads: 0, errors: [] }; page.on('load', () => t.loads++); page.on('pageerror', e => t.errors.push(String(e))); await page.goto(`${base}#/${route}`); await page.locator('.title, .question').first().waitFor(); return t; };
  const publish = async (page, n, lag) => { site.worker = n; if (!lag) site.page = n; await page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())); await page.waitForFunction(async v => (await caches.keys()).some(k => k.endsWith(`e${v}`)) && (await navigator.serviceWorker.getRegistration()).active?.state === 'activated', n); };
  const edition = page => page.evaluate(() => Number(document.querySelector('script[src]').src.match(/\.e(\d+)\.js/)?.[1] ?? 1)), fits = async (page, name) => { assert.deepEqual(await layoutFaults(page), [], `${size} ${name}`); checks++; };
  const back = page => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))), note = page => page.locator('.strip-note.update');
  const a = await tab('settings'), row = a.page.locator('.version');
  // The first visit stores the app and does not reload.
  await a.page.waitForFunction(() => navigator.serviceWorker.controller); await row.getByText('Up to date').waitFor({ timeout: 15000 }); await a.page.waitForTimeout(1500); assert.equal(a.loads, 1); assert.match(await row.textContent(), /\d+ \w+ 20\d\d/); await row.scrollIntoViewIfNeeded(); await fits(a.page, 'version'); await shoot(a.page, `version-${size}`);
  site.down = true; await row.getByRole('button').click(); await row.getByText('Could not check').waitFor(); site.down = false; await row.getByRole('button').click(); await row.getByText('Up to date').waitFor();
  // In a quiz: nothing happens until it is over, and then it asks. Another tab with half-typed text waits too.
  await a.page.goto(`${base}#/quiz/${topic}`); await a.page.locator('.option').first().click(); const b = await tab('explore/facts'); await b.page.locator('input[type=search]').fill('half a w');
  await publish(a.page, 2); await a.page.waitForTimeout(2500); assert.deepEqual([a.loads, b.loads], [1, 1]); assert.equal(await a.page.locator('.option.on').count(), 1); assert.equal(await b.page.locator('input[type=search]').inputValue(), 'half a w');
  await a.page.locator('.session-top .iconbtn').click(); await note(a.page).waitFor(); await fits(a.page, 'update note'); await shoot(a.page, `update-note-${size}`); assert.equal(a.loads, 1);
  await a.page.goto(`${base}#/settings`); await row.getByText('New version ready').waitFor(); assert.equal(await note(a.page).count(), 0); await row.scrollIntoViewIfNeeded(); await fits(a.page, 'version ready'); await shoot(a.page, `version-ready-${size}`); await a.page.goto(`${base}#/learn`);
  const was = await a.page.evaluate(k => localStorage.getItem(k), KEY); await Promise.all([a.page.waitForEvent('load'), note(a.page).getByRole('button', { name: 'Update' }).click()]); await a.page.locator('.title').waitFor(); assert.equal(await edition(a.page), 2); assert.match(a.page.url(), /#\/learn$/); assert.equal(await a.page.evaluate(k => localStorage.getItem(k), KEY), was); await a.page.waitForTimeout(2500); assert.equal(a.loads, 2); assert.equal(await note(a.page).count(), 0);
  // Put away, it is not mentioned again.
  await b.page.goto(`${base}#/today`); await note(b.page).getByRole('button', { name: 'Not now' }).click(); await b.page.goto(`${base}#/learn`); await b.page.locator('.chapters').waitFor(); assert.equal(await note(b.page).count(), 0); assert.equal(b.loads, 1);
  // Coming back to a plain page: it reloads itself, once, and stays where it was.
  await b.page.goto(`${base}#/lesson/${topic}/0`); await b.page.locator('.session').waitFor(); await a.page.bringToFront(); await a.page.goto(`${base}#/how`); await a.page.locator('.how').waitFor(); await a.page.mouse.move(300, 400); await a.page.mouse.wheel(0, 300); await a.page.waitForFunction(() => scrollY > 100); await a.page.waitForTimeout(500); const y = await a.page.evaluate(() => scrollY); await back(a.page);
  await Promise.all([a.page.waitForEvent('load'), publish(a.page, 3).catch(() => { /* the page went away under it */ })]); await a.page.locator('.title').waitFor(); assert.equal(await edition(a.page), 3); await a.page.waitForFunction(y => Math.abs(scrollY - y) < 150, y); await a.page.waitForTimeout(2500); assert.deepEqual([a.loads, b.loads], [3, 1]); assert.equal(await b.page.locator('.session').count(), 1);
  // While the server still sends the old page, the new version is not taken: what is stored stays whole. It comes once the page has arrived too.
  await back(a.page); site.worker = 4; await a.page.evaluate(() => navigator.serviceWorker.getRegistration().then(r => r.update())); await a.page.waitForTimeout(3500); assert.equal(a.loads, 3); assert.equal(await note(a.page).count(), 0); assert.ok(!(await a.page.evaluate(() => caches.keys())).some(k => k.endsWith('e4')));
  await Promise.all([a.page.waitForEvent('load'), publish(a.page, 4).catch(() => { /* as above */ })]); await a.page.locator('.title').waitFor(); assert.equal(await edition(a.page), 4); await a.page.waitForTimeout(2500); assert.equal(a.loads, 4); assert.equal(await note(a.page).count(), 0); await a.page.goto(`${base}#/today`); await a.page.waitForTimeout(1500); assert.equal(a.loads, 4);
  assert.deepEqual([...a.errors, ...b.errors], []); await context.close(); site.page = site.worker = 1; checks++;
}

for (const [size, width, height] of SIZES) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: size !== 'laptop', isMobile: size === 'phone', acceptDownloads: true });
  const page = await context.newPage(), problems = [], answers = new Map();
  page.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/fact-6\.svg$/.test(m.location().url)) problems.push(m.text()); });
  page.on('pageerror', e => problems.push(String(e)));
  page.on('request', r => { if (!/^(http:\/\/localhost|blob:|data:)/.test(r.url())) problems.push(`outside request ${r.url()}`); });
  process.once('uncaughtExceptionMonitor', () => console.error(`failed at ${size}, ${page.url()}`, problems));
  const fits = async name => {
    assert.deepEqual(await layoutFaults(page), [], `${size} ${name}`);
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
    const two = await page.locator('.howmany').count(), known = labels.flatMap((l, i) => (answers.get(stem)?.has(l) ? [i] : [])); // the wrong options differ from one time to the next
    assert.equal(labels.length, labels.includes('True') || await page.locator('.option').count() === 2 ? 2 : 4); assert.equal(await page.getByText(/^(Easy|Medium|Hard)$/).count(), 0, 'no level beside a question');
    const picks = known.length === (two ? 2 : 1) ? known : two ? [0, 1] : [0];
    for (const i of picks) if (size === 'laptop') await page.keyboard.press(String(i + 1)); else await page.locator('.option').nth(i).click();
    if (how === 'mock') return;
    if (how === 'sure') await press('Sure');
    if (size === 'laptop') await page.keyboard.press('Enter'); else await press('Check');
    await page.locator('.feedback').waitFor();
    answers.set(stem, new Set([...(answers.get(stem) ?? []), ...await page.locator('.option.right .label').allTextContents()]));
  };
  /** The note on what has changed is folded away, opens by keyboard, and is shown on demand only. */
  let notes = 0;
  const folded = async where => {
    const note = page.locator(`${where} .note`); if (!await note.count() || notes++ > 1) return;
    assert.equal(await note.locator('p').isVisible(), false); await note.locator('summary').focus(); await page.keyboard.press('Enter'); await note.locator('p').waitFor(); await fits('note opened'); await note.scrollIntoViewIfNeeded(); await snap(`note-open${where.replace('.', '-')}`, ['light', 'dark']); await page.keyboard.press('Enter'); assert.equal(await note.locator('p').isVisible(), false); await page.locator('.session-actions .main').focus();
  };
  const finishQuiz = async how => { for (let i = 0; i < 80; i++) { await answer(how); if (i === 0) { await fits('feedback'); await snap('feedback', ['light', 'dark']); } assert.equal(await page.locator('.feedback .tell, .feedback figcaption:not(.visuals figcaption)').count(), 0); await folded('.feedback'); const b = page.locator('.session-actions .main'), last = (await b.textContent()) === 'Finish'; if (size === 'laptop') await page.keyboard.press('Enter'); else await b.click(); if (last || await page.locator('.finish').count()) return; } throw new Error('quiz never ended'); };

  await open('today'); await fits('welcome'); await snap('welcome'); assert.equal(await page.locator('.installcard').count(), 0, 'no install card before a lesson');
  if (size === 'ipad') assert.equal(await page.locator('meta[http-equiv=Content-Security-Policy]').count(), 1);
  await page.locator('.hero').click();
  await fits('lesson intro'); await snap('lesson-intro');
  await press('Quiz me first'); await page.locator('.option').first().click(); if (await page.locator('.howmany').count()) await page.locator('.option').nth(1).click(); await press('Have a guess'); await fits('pretest'); await press('Show me the facts');
  for (let i = 0; i < 8; i++) { await fits('card'); assert.equal(await page.locator('.factcard .tell, .pic figcaption').count(), 0); await folded('.factcard'); if (i === 1) await snap('lesson-card', ['light', 'dark']); const b = page.locator('.session-actions .main'), last = (await b.textContent()) === 'Now remember them'; await b.click(); if (last) break; }
  await fits('question'); await snap('question', ['light', 'dark']);
  await finishQuiz(); await fits('lesson done'); await snap('lesson-done');
  const learned = Object.values((await state()).facts).filter(f => f.learned && f.m).length;
  assert.ok(learned >= 3, 'lesson facts are scheduled');

  // Make them due, then review.
  await page.evaluate(k => { const s = JSON.parse(localStorage.getItem(k)); for (const f of Object.values(s.facts)) if (f.m) { f.m.due -= 40 * 864e5; f.m.last -= 40 * 864e5; } localStorage.setItem(k, JSON.stringify(s)); }, KEY);
  await page.reload(); await open('today'); assert.match(await page.locator('.hero').textContent(), /look back/); await snap('today-review', ['light', 'dark']);
  // The browser's own install prompt, held back until the button is pressed. Afterwards the card stays away.
  await page.locator('.installcard').waitFor(); await fits('install card');
  await page.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = async () => { window.__asked = (window.__asked ?? 0) + 1; }; e.userChoice = Promise.resolve({ outcome: 'dismissed' }); dispatchEvent(e); window.__held = e.defaultPrevented; });
  await page.locator('.installcard').getByRole('button', { name: 'Add it' }).click(); await page.locator('.installcard').waitFor({ state: 'detached' });
  assert.deepEqual(await page.evaluate(() => [window.__asked, window.__held, document.querySelectorAll('dialog').length]), [1, true, 0]); await page.reload(); await page.locator('.hero').waitFor(); assert.equal(await page.locator('.installcard').count(), 0); assert.ok(!JSON.stringify(await state()).includes('dismissed'));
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
  // Which level each was, and filters by level and by right or wrong. Every question shows what was on screen.
  { const list = page.locator('.marked > li'), n = () => list.count(), shown = (await state()).mocks[0].items; const all = page.locator('.filters').getByRole('button', { name: 'All', exact: true });
    if (await all.count()) await all.click(); assert.equal(await n(), 24); assert.deepEqual(await list.evaluateAll(ls => ls.map(l => l.querySelectorAll('.seen li').length)), shown.map(i => i.order.length)); assert.ok(shown.every(i => i.a.every(k => i.order.includes(k))));
    if (!real) assert.ok(shown.filter(i => /\.t\d+$/.test(i.q)).length >= 19, 'questions kept for tests');
    if (await page.locator('.breakdown.three').count()) { const sums = await page.locator('.breakdown.three b').allTextContents(); let total = 0; for (const [i, name] of (await page.locator('.breakdown.three li > span:first-child').allTextContents()).entries()) { await press(name); total += await n(); assert.equal(await n(), Number(sums[i].split('/')[1])); await press('Right'); assert.equal(await n(), Number(sums[i].split('/')[0])); await fits(`${name}, right`); await all.click(); } assert.equal(total, 24); }
    else assert.ok(real, 'the fixture has levels');
    await page.locator('.filters').scrollIntoViewIfNeeded(); await fits('all answers'); await snap('result-list', ['light', 'dark']); await page.evaluate(() => scrollTo(0, 0)); }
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
  await open('mix-ups'); await fits('mix-ups'); await snap('mix-ups'); await page.locator(`.linecards a[href$="/${real ? 'monarchs' : 'four'}"]`).click(); await page.locator('.session .members').waitFor(); await fits('compare'); await snap('compare'); await press('Tell them apart'); await fits('drill'); await snap('drill');
  if (!real) for (const r of ['mix-ups/one', 'mix-ups/one/drill', 'explore/line-ups/one']) { await open(r); await page.locator('.members').waitFor(); assert.equal(await page.getByText('Tell them apart').count(), 0, 'no practice without material'); if (r.startsWith('mix')) assert.equal(await page.locator('.session-actions .main').textContent(), 'Test questions'); }

  // Several places in one fact: names and pins point at each other, by mouse, touch and keyboard.
  if (!real) {
    const lit = async () => [await page.locator('.placelink[data-on]').allTextContents(), await page.locator('.spotpin[data-on]').evaluateAll(ps => ps.map(p => p.getAttribute('aria-label'))), await page.locator('.beyond .on').allTextContents()].map(x => x.join().trim());
    const tap = l => (size === 'laptop' ? l.click() : l.tap());
    await open('lesson/one/0'); await press('Start'); await page.locator('.placemap').waitFor(); await page.locator('.spotpin').nth(3).waitFor();
    assert.equal(await page.locator('.spotpin').count(), 4); assert.deepEqual(await page.locator('.placelink').allTextContents(), ['Exampleton', 'Testbury', 'York New', 'York', 'book']);
    assert.deepEqual(await page.locator('.spotpin').evaluateAll(ps => ps.filter(p => p.getBoundingClientRect().width < 24)), []);
    await tap(page.locator('.placelink').nth(1)); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['Testbury', 'Testbury', '']); await page.waitForTimeout(500); assert.ok(await page.locator('.spotpin[data-on]').evaluate(p => { const r = p.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return p.contains(e); }), 'the chosen pin is in sight'); await fits('places'); await snap('places', ['light', 'dark']);
    await tap(page.locator('.spotpin').nth(2)); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['York', 'York', '']); assert.equal(await page.locator('.placelink', { hasText: /^York$/ }).getAttribute('aria-pressed'), 'true');
    await tap(page.locator('.spotpin').nth(2)); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['', '', '']);
    await tap(page.locator('.placelink').nth(4)); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['book', '', 'Overseas Isle']); await tap(page.locator('.placelink').nth(4)); await page.mouse.move(2, 2);
    if (size === 'laptop') { await page.locator('.placelink').first().hover(); assert.deepEqual(await lit(), ['Exampleton', 'Exampleton one', '']); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['', '', '']); }
    await page.locator('.placelink').first().focus(); await page.keyboard.press('Tab'); assert.deepEqual(await lit(), ['Testbury', 'Testbury', '']); await page.keyboard.press('Enter'); await page.keyboard.press('Tab'); assert.equal((await lit())[0], 'York New');
    // Its picture opens large; Escape and the cross put it away and the lesson stays where it was.
    await page.locator('.enlarge').click(); await page.locator('dialog.picture img').waitFor(); assert.match(await page.locator('dialog.picture p').textContent(), /Count the dots/); await fits('enlarged'); await snap('enlarged'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('Escape'); await page.locator('dialog').waitFor({ state: 'detached' }); assert.equal(await page.locator('.count').textContent(), '1/4');
    assert.match(await page.locator('.enlarge img').getAttribute('alt'), /one dots/); assert.ok(await page.locator('.enlarge img').evaluate(i => i.naturalWidth > 0 && Math.abs(i.width / i.height - 4 / 3) < 0.02));
    // The line-up opens over the lesson.
    await page.locator('.lookalikes').click(); await page.locator('dialog .members').waitFor(); await fits('line-up over a lesson'); await page.locator('dialog .check input').nth(3).check(); await page.getByRole('button', { name: 'Compare these 2' }).click(); assert.equal(await page.locator('.close > li').count(), 2); assert.deepEqual(await page.locator('.close mark').allTextContents(), ['one', 'three']); await fits('compare two'); await snap('compare-two', ['light', 'dark']);
    await page.getByRole('button', { name: 'The whole line-up' }).click(); await page.locator('dialog .member-open').nth(1).click(); await page.locator('dialog .factcard').waitFor(); await fits('fact in a line-up'); await page.getByRole('button', { name: 'The whole line-up' }).click(); await page.locator('dialog .check input').nth(1).check(); await page.getByRole('button', { name: 'Compare these 3' }).click(); await fits('compare three'); await snap('compare-three'); await page.getByRole('button', { name: 'Close' }).click(); await page.locator('dialog').waitFor({ state: 'detached' }); assert.equal(await page.locator('.count').textContent(), '1/4');
    // A missing picture gives way to the emoji.
    await open('lesson/three-a/1'); await press('Start'); await press('Next fact'); await press('Next fact'); await page.locator('.factcard .cue .emoji').waitFor(); await fits('missing picture'); await snap('missing-picture');
  }
  // Picture rounds: nothing is recorded, and the answer is not given away beforehand.
  if (await page.evaluate(async () => (await (await fetch('./sw.js')).text()).includes('.svg":'))) {
    await open('mix-ups'); await open(real ? 'mix-ups/monarchs' : 'mix-ups/four'); await page.locator('.members').waitFor(); await fits('line-up'); await snap('line-up', ['light', 'dark']);
    const was = JSON.stringify(await state()), kinds = new Set(), main = page.locator('.session-actions .main'), mixups = real ? JSON.parse(readFileSync(new URL('../content/mixups/monarchs.json', import.meta.url), 'utf8')) : null;
    const groups = mixups?.groups ?? [{ ask: 'Which tree?', items: ['Alder', 'Birch', 'Cedar', 'The Damson', 'Elm'].map((label, i) => ({ label, fact: `four.fact-${i}`, clues: [] })) }];
    // Two runs: in the first the wrong answer is sought out, in the second it is the first one offered.
    for (const run of [1, 2]) {
      if (run === 1) await press('Tell them apart'); else await press('Once more');
      const clues = [], start = Number((await page.locator('.count').textContent()).split('/')[1]); let missed = 0, back = false; assert.ok(start >= 8 && start <= 10, `${start} rounds`);
      for (let i = 0; i < 30 && await main.textContent() === 'Continue'; i++) {
        if (await page.locator('.match').count()) {
          const n = await page.locator('.clue-card').count(); assert.ok(n === 4 || n === 5); clues.push(...await page.locator('.clue-card').allTextContents()); await fits('match'); await snap('mix-match', ['light', 'dark']);
          for (let a = 0; a < n; a++) {
            await page.locator('.name').first().click(); // a name goes once it is matched
            for (let b = 0; b < n; b++) {
              const card = page.locator('.clue-card').nth(b); if (await card.evaluate(c => c.classList.contains('right'))) continue;
              await card.click(); const right = await card.evaluate(c => c.classList.contains('right')); assert.match(await page.locator('.say').textContent(), right ? /^That’s right/ : /^Not /);
              assert.ok(await page.locator('.say').evaluate(e => { const r = e.getBoundingClientRect(), v = document.querySelector('.session-body').getBoundingClientRect(); return r.top >= v.top && r.bottom <= v.bottom; }), 'the verdict is in view');
              if (right) { assert.equal(await page.locator('.match li').nth(b).locator('.recap').count(), 1); break; } assert.equal(await page.locator('.clue-card.wrong').count(), 1);
            }
          } await fits('match done'); await snap('mix-match-done'); kinds.add('match');
        } else {
          const pic = await page.locator('.picture-q').count(), gallery = await page.locator('.gallery').count(), kind = gallery ? 'picture' : pic ? 'name' : 'which', title = await page.locator('.question h2').textContent(), options = page.locator('.option');
          await page.waitForFunction(() => document.activeElement?.matches('.question h2'), null, { timeout: 3000 }).catch(() => assert.fail('the question has the focus')); assert.equal(await page.locator('.tell, .hook, .feedback').count(), 0);
          if (pic) {
            assert.equal(await page.locator('.option img').count(), gallery ? 4 : 0); assert.ok(await page.locator('.picture-q img').evaluateAll(is => is.every(x => x.alt && !x.title)));
            if (gallery) for (const alt of await page.locator('.option img').evaluateAll(is => is.map(x => x.alt))) assert.ok(!title.includes(alt));
          } else { const clue = await page.locator('.clue').textContent(); assert.ok(!clues.includes(clue), `asked twice: ${clue}`); clues.push(clue); assert.equal(await page.locator('.gap').count(), 0); }
          if (!kinds.has(`${kind}${run}`)) { await page.waitForTimeout(80); await fits(`${kind} question`); await snap(`mix-${kind}`, ['light', 'dark']); }
          const right = async () => (await page.locator('.option.right .label').textContent()).trim(); let at = 0;
          if (run === 1 && real && kind === 'which') { const clue = clues.at(-1), wrong = await options.locator('.label').evaluateAll((ls, own) => ls.findIndex(l => l.textContent !== own), groups.flatMap(g => g.items).find(x => x.clues.some(c => (c.text ?? c) === clue)).label); at = wrong; }
          if (size === 'laptop') await page.keyboard.press(String(at + 1)); else await options.nth(at).click();
          await page.locator('.feedback').waitFor(); const labels = (await options.locator('.label').allTextContents()).map(l => l.trim());
          assert.ok(groups.some(g => labels.every(l => g.items.some(x => x.label === l)) && (gallery || title === g.ask)), `answers of one group: ${labels.join(', ')}`);
          const wrongly = await page.locator('.mixed').count(); assert.equal((await page.locator('.verdict-line').textContent()).trim(), wrongly ? `It’s ${(await right()).replace(/^The /, 'the ')}` : 'That’s right'); assert.equal(await page.locator('.feedback .visuals').count(), 0);
          if (kind === 'which') assert.equal(await page.locator('.asked').textContent(), `${await right()}: ${clues.at(-1)}`);
          if (wrongly) { missed++; assert.ok((await page.locator('.mixed p').textContent()).startsWith(`You chose ${labels[at].replace(/^The /, 'the ')}. `)); }
          if (!kinds.has(`${kind}${wrongly ? 'wrong' : 'right'}`)) { kinds.add(`${kind}${wrongly ? 'wrong' : 'right'}`); await fits(`${kind} answer`); await page.waitForTimeout(400); await snap(`mix-${kind}-${wrongly ? 'wrong' : 'right'}`, ['light', 'dark']); }
          if (Number((await page.locator('.count').textContent()).split('/')[1]) > start) back = true;
          if (wrongly && await page.locator('.mixed button').count() && !kinds.has('compared')) { await page.locator('.mixed button').click(); assert.equal(await page.locator('dialog .close > li').count(), 2); await fits('compare after a mix-up'); await snap('mixed-up'); await page.keyboard.press('Escape'); await page.locator('dialog').waitFor({ state: 'detached' }); kinds.add('compared'); }
          kinds.add(kind).add(`${kind}${run}`);
        }
        await main.click();
      }
      await page.getByRole('heading', { name: 'Nicely sorted' }).waitFor(); if (missed > 2) assert.ok(back, 'a miss comes back');
    }
    for (const kind of ['match', 'which', 'name', 'picture']) assert.ok(kinds.has(kind), `a ${kind} round`); assert.equal(JSON.stringify(await state()), was, 'these rounds are not recorded');
    // In a longer review they turn up now and then, outside the count.
    await page.evaluate(([k, real]) => { const s = JSON.parse(localStorage.getItem(k)), m = Object.values(s.facts).find(f => f.m).m, ids = real ? [] : ['three-a', 'three-b', 'four'].flatMap(t => Array.from({ length: 5 }, (_, i) => `${t}.fact-${i}`)); for (const id of ids) s.facts[id] = { learned: 1, m: { ...m, due: Date.now() - 1e6, last: Date.now() - 5e8 } }; localStorage.setItem(k, JSON.stringify(s)); }, [KEY, real]);
    if (!real) {
      await page.reload(); await open('review'); let pics = 0; const total = Number((await page.locator('.count').textContent()).split('/')[1]), start = Object.values((await state()).days).reduce((n, d) => n + d.n, 0); let texts = 0;
      for (let i = 0; i < 90; i++) {
        if (await page.locator('.picture-q').count()) { pics++; await page.locator('.option').first().click(); await fits('picture in review'); if (pics === 1) await snap('review-picture'); }
        else { texts++; await answer(); }
        const b = page.locator('.session-actions .main'), last = (await b.textContent()) === 'Finish'; await b.click(); if (last) break;
      }
      await page.locator('.finish').waitFor(); assert.ok(pics >= 1 && pics <= 3, `${pics} picture rounds in ${total}`); assert.equal(Object.values((await state()).days).reduce((n, d) => n + d.n, 0) - start, texts); assert.match(await page.locator('.finish h1').textContent(), new RegExp(`of ${total} first`));
    }
  }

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
  for (const [route, name, themes] of [['today', 'today', ['light', 'dark']], ['learn', 'learn', ['light', 'dark']], [`topic/${topic}`, 'topic'], ['practise', 'practise', ['light', 'dark']], ['explore/map', 'explore-map', ['light', 'dark']], ['explore/timeline', 'explore-timeline', ['light', 'dark']], ['explore/facts', 'explore-facts'], ['progress', 'progress', ['light', 'dark']], ['how', 'how'], ['test-day', 'test-day', ['light', 'dark']], ['nowhere', 'not-found']]) { await open(route); await page.waitForTimeout(150); await fits(name); await snap(name, themes); }
  // Practise: every way in is in sight at once, and so is the start of the mixed quiz. A level is kept to, or the page says there is none.
  { await page.evaluate(() => scrollTo(0, 0)); await open('practise'); const inSight = async l => { const r = await l.boundingBox(); return r.y >= 0 && r.y + r.height <= height - (size === 'phone' ? 66 : 0); };
    assert.equal(await page.locator('.tile').count(), 4); for (const l of [...await page.locator('.tile').all(), page.getByRole('heading', { name: 'Mixed quiz' })]) assert.ok(await inSight(l), 'in sight without scrolling');
    const go = page.locator('.startbar .btn'); await page.locator('.themes label').first().click();
    if (!real) { await press('Hard'); assert.match(await go.textContent(), /^Start \d hard questions? on 1 theme$/); assert.match(await page.locator('.startbar .soft').textContent(), /^Only \d facts? there/); await fits('few hard ones'); await snap('practise-hard', ['light', 'dark']);
      const n = Number((await go.textContent()).match(/\d+/)[0]); await go.click(); await page.locator('.question').waitFor(); assert.match(page.url(), /\/hard$/); assert.equal(await page.locator('.count').textContent(), `0/${n}`); assert.doesNotMatch(await page.locator('.session').textContent(), /hard/i); await fits('hard quiz'); }
    await open('quiz/nothing/easy'); await page.getByText('There are no easy questions there').waitFor(); await open('quiz/four/nonsense'); await page.locator('.title').waitFor(); assert.equal(await page.locator('.question').count(), 0); }
  // Test day: outside links open safely, and Today brings the page forward in the last week.
  await open('test-day'); for (const d of await page.locator('.testday summary').all()) await d.click(); await fits('test day opened'); await snap('test-day-open');
  { const out = await page.locator('.testday a[href^="http"]').evaluateAll(as => as.map(a => [a.target, a.rel, new URL(a.href).hostname])); assert.equal(out.length, 7); for (const [target, rel, host] of out) { assert.equal(target, '_blank'); assert.equal(rel, 'noopener noreferrer'); assert.ok(['www.gov.uk', 'www.lituktestbooking.co.uk', 'www.officiallifeintheuk.co.uk'].includes(host)); } }
  await open('today'); assert.equal(await page.locator('.dayahead').count(), 0);
  await page.evaluate(k => { const s = JSON.parse(localStorage.getItem(k)), d = new Date(); d.setDate(d.getDate() + 3); s.settings.testDate = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; localStorage.setItem(k, JSON.stringify(s)); }, KEY);
  await page.reload(); await page.getByText('Your test is in 3 days').waitFor(); await fits('today, test near'); await snap('today-near', ['light', 'dark']); await page.locator('.dayahead').click(); await page.locator('.testday').waitFor();
  await open('explore/map'); await page.waitForTimeout(150); await page.getByRole('button', { name: 'Zoom in', exact: true }).click(); await fits('map zoomed'); await page.getByRole('button', { name: 'Show the whole map' }).click();
  for (let i = 0; i < 8 && !(await page.locator('.panel:not(.idle)').count()); i++) { // clusters open up until a single place is reached
    await page.locator('.pin').evaluateAll(ps => { const m = document.querySelector('.map').getBoundingClientRect(), mid = p => { const r = p.getBoundingClientRect(); return Math.hypot(r.x - m.x - m.width / 2, r.y - m.y - m.height / 2); }; ps.sort((a, b) => mid(a) - mid(b))[0].click(); }); await page.waitForTimeout(60);
  }
  await page.locator('.panel:not(.idle)').waitFor(); await fits('map panel'); await snap('explore-map-open');
  await open('explore/timeline'); await page.locator('.band').nth(5).click(); await page.locator('.era li button').first().click(); await fits('timeline open'); await snap('explore-timeline-open');
  await open('explore/facts'); await page.locator('input[type=search]').fill(real ? 'henry' : 'item b'); assert.ok(await page.locator('.facts li').count() > 0); await page.locator('.facts summary').first().click(); await fits('fact open');
  await page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); for (const r of ['today', 'learn', 'practise', 'explore/map', 'explore/timeline', 'explore/line-ups', `explore/line-ups/${real ? 'monarchs' : 'four'}`, 'progress', 'settings', 'review', 'test-day']) { await open(r); await page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); await fits(`${r} in larger text`); }

  // Line-ups in Explore: a list that keeps its place, each one on a page of its own, and practice that leads back to it.
  await page.evaluate(() => { document.documentElement.dataset.text = 'normal'; }); await open('explore/map'); await page.locator('.tabs a', { hasText: 'Line-ups' }).click(); await page.locator('.linecards').first().waitFor();
  const rows = () => page.locator('.tabs a').evaluateAll(as => new Set(as.map(a => Math.round(a.getBoundingClientRect().top))).size), hash = () => new URL(page.url()).hash, at = () => page.evaluate(() => scrollY);
  assert.equal(await page.locator('.tabs a').count(), 4); assert.equal(await rows(), 1, 'the tabs share one row'); assert.ok(await page.locator('.linepics img').evaluateAll(is => is.every(i => i.loading === 'lazy'))); assert.deepEqual(await page.locator('.linepics .thumb').evaluateAll(ts => ts.filter(t => { const r = t.getBoundingClientRect(); return Math.abs(r.width / r.height - 4 / 3) > 0.05; }).length), 0, 'pictures keep their shape'); await fits('line-ups'); await snap('explore-line-ups', ['light', 'dark']);
  const cards = page.locator('.linecards a'), pick = await cards.count() - 2, second = await cards.nth(pick).getAttribute('href'), name = await cards.nth(pick).locator('b').textContent(); await cards.nth(pick).evaluate(e => e.scrollIntoView({ block: 'center' })); await page.waitForTimeout(100); const y = await at(); if (real) assert.ok(y > 100, 'scrolled down');
  const returned = async how => { await page.locator('.linecards').first().waitFor(); await page.waitForTimeout(150); assert.ok(Math.abs(await at() - y) < 3, `${how} returns to ${y}, not ${await at()}`); };
  const opened = async () => { await page.waitForFunction(n => document.title.startsWith(`${n} ·`), name); await page.locator('.lineup-page .members').waitFor(); assert.equal(hash(), second); assert.equal(await page.locator('.frame').count(), 1); assert.equal(await at(), 0); };
  await cards.nth(pick).click(); await opened(); await fits('open line-up'); await page.goBack(); await returned('the browser');
  await cards.nth(pick).click(); await opened(); await page.locator('.lineup-page > .backlink').click(); await returned('the link');
  await cards.nth(pick).click(); await opened(); await page.getByRole('link', { name: 'Tell them apart' }).click(); await page.locator('.session').waitFor(); assert.equal(await page.locator('.members').count(), 0, 'straight into practice'); await fits('practice from Explore'); await page.locator('.session-top .iconbtn').click(); await opened(); await page.locator('.lineup-page > .backlink').click(); await returned('the link after practice');
  await cards.nth(pick).click(); await opened(); await page.locator('.turn .after').click(); await page.waitForFunction(h => location.hash !== h, second); assert.notEqual(hash(), second); await page.locator('.turn a').first().click(); await page.waitForFunction(h => location.hash === h, second); await opened();
  await open(`explore/line-ups/${real ? 'monarchs' : 'four'}`); await fits('line-up page'); await snap('explore-line-up', ['light', 'dark']); await page.locator('.members .check input').nth(0).check(); await page.locator('.members .check input').nth(1).check(); await page.getByRole('button', { name: 'Compare these 2' }).click(); await fits('compare in Explore'); await snap('explore-compare'); await page.getByRole('button', { name: 'The whole line-up' }).click(); await page.locator('.member-open').first().click(); await page.locator('.lineup .factcard').waitFor(); await fits('fact in Explore'); await snap('explore-line-up-fact');
  await open('explore/line-ups/nowhere'); assert.ok(await cards.count() > 1, 'an unknown one gives the list');
  if (size === 'phone') { await page.setViewportSize({ width: 320, height: 640 }); for (const text of ['normal', 'larger']) for (const r of ['explore/line-ups', `explore/line-ups/${real ? 'henry-wives' : 'four'}`, 'explore/map']) { await open(r); await page.evaluate(t => { document.documentElement.dataset.text = t; }, text); await fits(`${r} at 320, ${text} text`); await snap(`narrow-${text}-${r.replace(/\//g, '-')}`); } await page.setViewportSize({ width, height }); await open('explore/line-ups'); await page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); assert.equal(await rows(), 1, 'one row in larger text'); await page.evaluate(() => { document.documentElement.dataset.text = 'normal'; }); }

  // Terms and privacy are plain pages of their own, with links both ways.
  for (const [name, h1] of [['privacy', 'Privacy'], ['terms', 'Terms']]) {
    await open('settings'); await page.locator('.legal a', { hasText: h1 }).first().click(); await page.getByRole('heading', { level: 1, name: h1 }).waitFor();
    assert.equal(page.url(), `${base}${name}.html`); assert.equal(await page.locator('script').count(), 0); assert.match(await page.locator('meta[http-equiv=Content-Security-Policy]').getAttribute('content'), /default-src 'none'/); assert.notEqual(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgba(0, 0, 0, 0)');
    assert.doesNotMatch(await page.content(), /[\w.]+@[\w.]+/, 'no email address that a robot could collect'); assert.match(await page.locator('main').innerText(), /balbasty\.web at gmail\.com/, 'a private contact'); await fits(name);
    if (shots) for (const colorScheme of ['light', 'dark']) { await page.emulateMedia({ colorScheme }); await page.screenshot({ path: `${shots}/${name}-${size}-${colorScheme}.png`, fullPage: true }); }
    await page.emulateMedia({ colorScheme: 'light' }); await page.locator('.home').click(); await page.locator('.hero, .title').first().waitFor();
  }
  if (size === 'phone') { // offline in a browser that has been used
    await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(300); await context.setOffline(true); await page.reload(); await page.locator('.hero, .title').first().waitFor(); for (const [n, h] of [['privacy', 'Privacy'], ['terms', 'Terms']]) { await page.goto(`${base}${n}.html`); await page.getByRole('heading', { level: 1, name: h }).waitFor(); assert.ok(await page.evaluate(() => document.styleSheets.length)); } await open('today'); await page.locator('.hero').waitFor();
    if (!real) { // a picture not seen so far is there too
      await open('lesson/two/0'); await press('Start'); await page.locator('.enlarge img').waitFor(); assert.ok(await page.locator('.enlarge img').evaluate(async i => { await i.decode(); return i.naturalWidth > 0; }));
    }
    await context.setOffline(false); checks++;
  }
  // Two tabs add to each other.
  const other = await context.newPage(); await other.goto(`${base}#/settings`); await other.getByRole('button', { name: '40', exact: true }).click(); await open('settings'); await press('Fixed'); { const s = await state(); assert.equal(s.settings.goal, 40); assert.equal(s.settings.shuffle, false); }
  assert.deepEqual(problems, []);
  await everything(size, { width, height }); await steps(size, { width, height }); await swapped({ width, height }); await updates(size, { width, height });
  console.log(`ok ${size} ${width}x${height}`);
  await context.close();
}
await browser.close(); server.close();
console.log(`${checks} screen checks passed`);
