// Smoke tests against a production build served from a subpath, as GitHub Pages does.
// Playwright is not a dependency: install it (npm i --no-save playwright) or have it globally.
// Usage: npm run test:e2e [-- --size phone|ipad|ipad-land|laptop] [--shots <dir>] [--content|--fixture] (--content uses content/ instead of the test fixture, and so do screenshots unless --fixture is given)
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync } from 'node:fs';
import { SIZES, flag, launch, layoutFaults, option, serve } from './setup.mjs';

const shots = option('--shots'), real = flag('--content') || (!!shots && !flag('--fixture'));
const { server, base } = serve(real ? null : 'fixture');
const KEY = 'life-in-the-uk:state';
const browser = await launch();
let checks = 0;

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

  // Several places in one fact: names and pins point at each other, by mouse, touch and keyboard.
  if (!real) {
    const lit = async () => [await page.locator('.placelink[data-on]').allTextContents(), await page.locator('.spotpin[data-on]').evaluateAll(ps => ps.map(p => p.getAttribute('aria-label'))), await page.locator('.beyond .on').allTextContents()].map(x => x.join().trim());
    const tap = l => (size === 'laptop' ? l.click() : l.tap());
    await open('lesson/one/0'); await press('Start'); await page.locator('.placemap').waitFor();
    assert.equal(await page.locator('.spotpin').count(), 4); assert.deepEqual(await page.locator('.placelink').allTextContents(), ['Exampleton', 'Testbury', 'York New', 'York', 'book']);
    assert.deepEqual(await page.locator('.spotpin').evaluateAll(ps => ps.filter(p => p.getBoundingClientRect().width < 24)), []);
    await tap(page.locator('.placelink').nth(1)); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['Testbury', 'Testbury', '']); await page.waitForTimeout(500); assert.ok(await page.locator('.spotpin[data-on]').evaluate(p => { const r = p.getBoundingClientRect(), e = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return p.contains(e); }), 'the chosen pin is in sight'); await fits('places'); await snap('places', ['light', 'dark']);
    await tap(page.locator('.spotpin').nth(2)); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['York', 'York', '']); assert.equal(await page.locator('.placelink', { hasText: /^York$/ }).getAttribute('aria-pressed'), 'true');
    await tap(page.locator('.spotpin').nth(2)); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['', '', '']);
    await tap(page.locator('.placelink').nth(4)); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['book', '', 'Overseas Isle']); await tap(page.locator('.placelink').nth(4)); await page.mouse.move(2, 2);
    if (size === 'laptop') { await page.locator('.placelink').first().hover(); assert.deepEqual(await lit(), ['Exampleton', 'Exampleton one', '']); await page.mouse.move(2, 2); assert.deepEqual(await lit(), ['', '', '']); }
    await page.locator('.placelink').first().focus(); await page.keyboard.press('Tab'); assert.deepEqual(await lit(), ['Testbury', 'Testbury', '']); await page.keyboard.press('Enter'); await page.keyboard.press('Tab'); assert.equal((await lit())[0], 'York New');
    // Its picture opens large; Escape and the cross put it away and the lesson stays where it was.
    await page.locator('.enlarge').click(); await page.locator('dialog.picture img').waitFor(); await fits('enlarged'); await snap('enlarged'); await page.keyboard.press('ArrowRight'); await page.keyboard.press('Escape'); await page.locator('dialog').waitFor({ state: 'detached' }); assert.equal(await page.locator('.count').textContent(), '1/4');
    assert.match(await page.locator('.enlarge img').getAttribute('alt'), /one dots/); assert.ok(await page.locator('.enlarge img').evaluate(i => i.naturalWidth > 0 && Math.abs(i.width / i.height - 4 / 3) < 0.02));
    // The line-up opens over the lesson.
    await page.locator('.lookalikes').click(); await page.locator('dialog .members').waitFor(); await fits('line-up over a lesson'); await page.locator('dialog .check input').nth(3).check(); await page.getByRole('button', { name: 'Compare these 2' }).click(); assert.equal(await page.locator('.close > li').count(), 2); assert.deepEqual(await page.locator('.close mark').allTextContents(), ['one', 'three']); await fits('compare two'); await snap('compare-two', ['light', 'dark']);
    await page.getByRole('button', { name: 'The whole line-up' }).click(); await page.locator('dialog .member-open').nth(1).click(); await page.locator('dialog .factcard').waitFor(); await fits('fact in a line-up'); await page.getByRole('button', { name: 'The whole line-up' }).click(); await page.locator('dialog .check input').nth(1).check(); await page.getByRole('button', { name: 'Compare these 3' }).click(); await fits('compare three'); await snap('compare-three'); await page.getByRole('button', { name: 'Close' }).click(); await page.locator('dialog').waitFor({ state: 'detached' }); assert.equal(await page.locator('.count').textContent(), '1/4');
    // A missing picture gives way to the emoji.
    await open('lesson/three-a/1'); await press('Start'); await press('Next fact'); await press('Next fact'); await page.locator('.factcard .cue .emoji').waitFor(); await fits('missing picture'); await snap('missing-picture');
  }
  // Picture rounds: nothing is recorded, and the answer is not given away beforehand.
  if (await page.evaluate(async () => (await (await fetch('./sw.js')).text()).includes('.svg":'))) {
    await open(real ? 'mix-ups/monarchs' : 'mix-ups/four'); await page.locator('.members').waitFor(); await fits('line-up'); await snap('line-up', ['light', 'dark']);
    const was = JSON.stringify(await state()); await press('Tell them apart'); const kinds = new Set();
    for (let i = 0; i < 12 && await page.locator('.session-actions .main').textContent() === 'Continue'; i++) {
      if (await page.locator('.match').count()) { const n = await page.locator('.clue-card').count(); for (let a = 0; a < n; a++) { await page.locator('.name').nth(a).click(); for (let b = 0; b < n; b++) await page.locator('.clue-card').nth(b).click({ force: true }); } }
      else {
        if (await page.locator('.picture-q').count()) {
          const gallery = await page.locator('.gallery').count(), title = await page.locator('.picture-q h2').textContent(); kinds.add(gallery ? 'picture' : 'name');
          assert.equal(await page.locator('.option img').count(), gallery ? 4 : 0); assert.ok(await page.locator('.picture-q img').evaluateAll(is => is.every(x => x.alt && !x.title))); assert.equal(await page.locator('.tell, .hook').count(), 0);
          if (gallery) for (const alt of await page.locator('.option img').evaluateAll(is => is.map(x => x.alt))) assert.ok(!title.includes(alt));
          await page.waitForTimeout(80); await fits('picture question'); await snap(`picture-${gallery ? 'which' : 'name'}`, ['light', 'dark']);
        }
        const pic = await page.locator('.picture-q').count(); if (size === 'laptop') await page.keyboard.press('1'); else await page.locator('.option').first().click(); await page.locator('.feedback').waitFor(); if (pic) { await fits('picture answer'); await snap('picture-answer', ['light', 'dark']); }
        if (await page.locator('.mixed button').count() && !kinds.has('compared')) { await page.locator('.mixed button').click(); assert.equal(await page.locator('dialog .close > li').count(), 2); await fits('compare after a mix-up'); await snap('mixed-up'); await page.keyboard.press('Escape'); await page.locator('dialog').waitFor({ state: 'detached' }); kinds.add('compared'); }
      }
      await page.locator('.session-actions .main').click();
    }
    assert.ok(kinds.has('name') && kinds.has('picture'), 'both kinds of picture round'); assert.equal(JSON.stringify(await state()), was, 'picture rounds are not recorded');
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
  await page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); for (const r of ['today', 'learn', 'practise', 'explore/map', 'explore/timeline', 'progress', 'settings', 'review', 'test-day']) { await open(r); await page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); await fits(`${r} in larger text`); }

  // Terms and privacy are plain pages of their own, with links both ways.
  for (const [name, h1] of [['privacy', 'Privacy'], ['terms', 'Terms']]) {
    await open('settings'); await page.locator('.legal a', { hasText: h1 }).first().click(); await page.getByRole('heading', { level: 1, name: h1 }).waitFor();
    assert.equal(page.url(), `${base}${name}.html`); assert.equal(await page.locator('script').count(), 0); assert.match(await page.locator('meta[http-equiv=Content-Security-Policy]').getAttribute('content'), /default-src 'none'/); assert.notEqual(await page.evaluate(() => getComputedStyle(document.body).backgroundColor), 'rgba(0, 0, 0, 0)');
    assert.doesNotMatch(await page.locator('body').innerText(), /[\w.]+@[\w.]+/, 'no email address'); await fits(name);
    if (shots) for (const colorScheme of ['light', 'dark']) { await page.emulateMedia({ colorScheme }); await page.screenshot({ path: `${shots}/${name}-${size}-${colorScheme}.png`, fullPage: true }); }
    await page.emulateMedia({ colorScheme: 'light' }); await page.locator('.home').click(); await page.locator('.hero, .title').first().waitFor();
  }
  if (size === 'phone') { // offline after one visit
    await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(300); await context.setOffline(true); await page.reload(); await page.locator('.hero, .title').first().waitFor(); for (const [n, h] of [['privacy', 'Privacy'], ['terms', 'Terms']]) { await page.goto(`${base}${n}.html`); await page.getByRole('heading', { level: 1, name: h }).waitFor(); assert.ok(await page.evaluate(() => document.styleSheets.length)); } await open('today'); await page.locator('.hero').waitFor();
    if (!real) { // pictures used so far and those of the next lesson are there, the others fall back
      const kept = await page.evaluate(async () => (await (await caches.open('life-in-the-uk-pictures')).keys()).map(r => new URL(r.url).pathname.split('/').pop())); assert.ok(kept.includes('two.fact-0.svg') && kept.length < 36, kept.join());
      await open('lesson/two/0'); await press('Start'); await page.locator('.enlarge img').waitFor(); assert.ok(await page.locator('.enlarge img').evaluate(async i => { await i.decode(); return i.naturalWidth > 0; }));
    }
    await context.setOffline(false); checks++;
  }
  // Two tabs add to each other.
  const other = await context.newPage(); await other.goto(`${base}#/settings`); await other.getByRole('button', { name: '40', exact: true }).click(); await open('settings'); await press('Fixed'); { const s = await state(); assert.equal(s.settings.goal, 40); assert.equal(s.settings.shuffle, false); }
  assert.deepEqual(problems, []);
  console.log(`ok ${size} ${width}x${height}`);
  await context.close();
}
await browser.close(); server.close();
console.log(`${checks} screen checks passed`);
