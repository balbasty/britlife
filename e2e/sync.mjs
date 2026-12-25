// Google Drive sync against a stand-in for Google: no request leaves this machine.
// Usage: npm run test:e2e:sync [-- --size phone|ipad|ipad-land|laptop] [--shots <dir>] [--content]
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { SIZES, flag, launch, layoutFaults, option, serve } from './setup.mjs';

const shots = option('--shots'), { server, site, base } = serve(flag('--content') ? 'stand-in' : 'fixture'), browser = await launch();
const KEY = 'life-in-the-uk:state', SCOPE = 'https://www.googleapis.com/auth/drive.appdata', FAKE_CLIENT = /^123456789012-/;
const PHRASE = 'four quiet otters swim', PHRASE2 = 'five loud badgers dig';
let checks = 0;

/** Google, as far as this app can see it. */
class Google {
  files = new Map(); past = new Map(); aside = new Set(); tokens = new Set(); issued = []; n = 0; reply = 'ok'; life = 3599; fail = null; keep = false; asked = []; calls = []; revoked = 0; surprises = []; person = { displayName: 'Ada Example', emailAddress: 'ada@example.org' }; about = 200; lookups = 0;
  /** Notes a version as Drive does. `ago` is in days. */
  note(id, text, ago = 0) { this.past.set(id, [...(this.past.get(id) ?? []), { id: `${id}-r${(this.past.get(id)?.length ?? 0) + 1}`, at: Date.now() - ago * 864e5, text }]); }
  async attach(context) {
    await context.route(u => u.hostname !== 'localhost', async route => {
      const r = route.request(), u = new URL(r.url()), cors = { 'access-control-allow-origin': '*' };
      const json = (status, body) => route.fulfill({ status, headers: { ...cors, 'content-type': 'application/json' }, body: JSON.stringify(body) });
      if (u.hostname === 'accounts.google.com') {
        const q = Object.fromEntries(u.searchParams); this.asked.push(q);
        assert.match(q.client_id, FAKE_CLIENT); assert.equal(q.redirect_uri, base); assert.equal(q.scope, SCOPE); assert.equal(q.response_type, 'token');
        assert.equal(r.headers().referer, undefined, 'no referrer reaches Google');
        const token = `ya29.fake-${++this.n}-token`, good = { state: q.state, access_token: token, token_type: 'Bearer', expires_in: String(this.life), scope: SCOPE };
        const back = { ok: good, denied: { error: 'access_denied', state: q.state }, forged: { ...good, state: 'f'.repeat(64) }, noscope: { ...good, scope: '' } }[this.reply];
        this.tokens.add(token); this.issued.push(token);
        return route.fulfill({ contentType: 'text/html', body: `<script>location.replace(${JSON.stringify(`${q.redirect_uri}#${new URLSearchParams(back)}`)})</script>` });
      }
      if (u.href === 'https://oauth2.googleapis.com/revoke') { this.revoked++; this.tokens.delete(new URLSearchParams(r.postData()).get('token')); return json(200, {}); }
      if (u.hostname !== 'www.googleapis.com') { this.surprises.push(u.href); return route.abort(); }
      this.calls.push(`${r.method()} ${u.pathname}`);
      assert.ok(!this.issued.some(t => u.href.includes(t)), 'token never in an address');
      if (this.fail) { if (this.fail === 'offline') return route.abort('internetdisconnected'); return json(this.fail, {}); }
      if (!this.tokens.has((r.headers().authorization ?? '').replace('Bearer ', ''))) return json(401, {});
      if (u.pathname === '/drive/v3/about') { this.lookups++; assert.equal(u.searchParams.get('fields'), 'user(displayName,emailAddress)'); return json(this.about, { user: this.person }); }
      const id = u.pathname.split('/files/')[1], sum = t => createHash('md5').update(t).digest('hex');
      if (r.method() === 'GET' && !id) { assert.equal(u.searchParams.get('spaces'), 'appDataFolder'); const q = u.searchParams.get('q'); return json(200, { files: [...this.files].filter(([k]) => q.includes('set-aside') || !this.aside.has(k)).map(([k, t]) => ({ id: k, md5Checksum: sum(t), createdTime: `2026-01-01T00:00:${k.slice(-2)}Z`, size: String(Buffer.byteLength(t)) })) }); }
      const [file, revision] = (id ?? '').split('/revisions');
      if (revision !== undefined) { const all = this.past.get(file) ?? []; if (!revision) { const page = Number(u.searchParams.get('pageToken') ?? 0); return json(200, { revisions: all.slice(page, page + 2).map(v => ({ id: v.id, modifiedTime: new Date(v.at).toISOString(), size: String(v.text.length), md5Checksum: sum(v.text) })), ...(page + 2 < all.length ? { nextPageToken: String(page + 2) } : {}) }); } return route.fulfill({ headers: cors, body: all.find(v => v.id === revision.slice(1)).text }); }
      if (r.method() === 'POST') { const parts = r.postData().split('\r\n\r\n'); assert.match(parts[1], /"parents":\["appDataFolder"\]/); const k = `file${String(++this.n).padStart(2, '0')}`; this.files.set(k, parts[2].split('\r\n--')[0]); this.note(k, this.files.get(k)); return json(200, { id: k }); }
      if (!this.files.has(id)) return json(404, {});
      if (r.method() === 'GET') return route.fulfill({ headers: cors, body: this.files.get(id) });
      if (r.method() === 'PATCH' && !u.pathname.startsWith('/upload')) { assert.deepEqual(JSON.parse(r.postData()), { name: 'progress-set-aside.json' }); this.aside.add(id); return json(200, { id }); }
      if (r.method() === 'PATCH') { this.note(id, r.postData()); this.files.set(id, r.postData()); return json(200, { id }); }
      if (r.method() === 'DELETE') { if (this.keep) return json(503, {}); this.files.delete(id); this.past.delete(id); return route.fulfill({ status: 204, headers: cors }); }
      return json(400, {});
    });
  }
  get only() { assert.equal(this.files.size, 1); return [...this.files.values()][0]; }
  get state() { return JSON.parse(this.only).state; }
}

for (const [size, width, height] of SIZES) {
  const google = new Google(), problems = [];
  process.once('uncaughtExceptionMonitor', () => console.error(`failed at ${size}`, problems, google.calls.slice(-8)));
  /** A separate device: its own storage, the same Google account. */
  const device = async facts => {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: size !== 'laptop', isMobile: size === 'phone' });
    await google.attach(context);
    const page = await context.newPage();
    page.on('pageerror', e => problems.push(String(e)));
    page.on('console', m => { const t = m.text(); if (google.issued.some(x => t.includes(x))) problems.push('token in the console'); if (/Content Security|Refused to/.test(t)) problems.push(t); });
    const d = {
      context, page,
      state: () => page.evaluate(k => JSON.parse(localStorage.getItem(k)), KEY),
      edit: (change) => page.evaluate(([k, c]) => { const s = JSON.parse(localStorage.getItem(k)); for (const id of c.facts ?? []) s.facts[id] = { learned: 5, m: { due: 9e12, last: 5, s: 3, d: 5, reps: 1, lapses: 0, st: 2 } }; if (c.theme) s.settings.theme = c.theme; if ('active' in c) s.active = c.active; if (c.resetAt !== undefined) s.resetAt = c.resetAt; localStorage.setItem(k, JSON.stringify(s)); }, [KEY, change]),
      learn: async (...facts) => { await d.edit({ facts }); await page.reload(); await page.locator('.title').first().waitFor(); },
      open: async r => { await page.goto(`${base}#/${r}`); await page.waitForTimeout(80); },
      press: name => page.getByRole('button', { name, exact: true }).click(),
      see: text => page.getByText(text).first().waitFor({ timeout: 8000 }),
      connect: () => page.locator('.sync').getByRole('button', { name: 'Sign in with Google' }).click(),
      out: () => page.locator('.sync').getByRole('button', { name: 'Sign in with Google' }).waitFor(),
      account: page.locator('.login:visible, .gear button:visible'),
      synced: async () => { await d.see(/Last synced just now/); await page.waitForTimeout(30); },
      look: async (name, themes = ['light']) => {
        assert.deepEqual(await layoutFaults(page), [], `${size} ${name}`); checks++;
        if (!shots) return;
        mkdirSync(shots, { recursive: true });
        const dialog = await page.locator('dialog[open]').count(), box = page.locator(name.startsWith('earlier') ? '.earlier' : name === 'erased' ? '.data > section:last-of-type' : '.sync');
        if (!dialog && await box.count()) await box.evaluate(e => e.scrollIntoView());
        for (const t of themes) { await page.evaluate(x => { document.documentElement.dataset.theme = x; }, t); await page.waitForTimeout(250); await page.screenshot({ path: `${shots}/${name}-${size}-${t}.png` }); }
      },
      /** The token must be nowhere a later visitor, script or page could find it. */
      clean: async () => {
        const cdp = await context.newCDPSession(page), { entries } = await cdp.send('Page.getNavigationHistory');
        const found = await page.evaluate(async () => {
          const out = [JSON.stringify(localStorage), JSON.stringify(sessionStorage), location.href, document.referrer, document.cookie, document.documentElement.outerHTML, JSON.stringify(history.state), window.name];
          for (const n of await caches.keys()) { const c = await caches.open(n); for (const r of await c.keys()) out.push(r.url); }
          for (const { name: n, version } of await indexedDB.databases()) out.push(await new Promise(ok => { const r = indexedDB.open(n, version); r.onsuccess = () => { const db = r.result, q = db.transaction('keys').objectStore('keys').getAll(); q.onsuccess = () => { db.close(); ok(JSON.stringify(q.result)); }; }; }));
          return out.join('\n');
        });
        // Chromium also keeps the address a tab entry was first loaded with (userTypedURL). No page can read or clear it: see docs/GOOGLE_SYNC.md.
        const all = found + JSON.stringify(entries.map(e => [e.url, e.title]));
        assert.ok(google.issued.length); for (const t of [...google.issued, 'access_token', 'ya29.', PHRASE, PHRASE2]) assert.ok(!all.includes(t), `${t} left behind`);
        assert.deepEqual(google.surprises, []); assert.deepEqual(problems, []); checks++;
        await cdp.detach();
      },
    };
    await d.open('settings');
    await page.getByRole('button', { name: '20', exact: true }).first().click(); // writes a first state
    if (facts) await d.learn(...facts);
    return d;
  };

  // Not wanting to: nothing goes out, and saying no at Google changes nothing.
  const a = await device(['three-a.a']);
  await a.see('Sync between devices'); await a.look('sync-off', ['light', 'dark']); assert.equal(google.asked.length, 0); assert.equal(google.calls.length, 0);
  await a.open('today'); assert.equal(await a.page.locator('.syncline').count(), 0); await a.open('settings');
  google.reply = 'denied'; await a.connect(); await a.see(/You did not give access/); await a.look('sync-denied'); assert.equal(new URL(a.page.url()).hash, '#/settings');
  google.reply = 'forged'; await a.connect(); await a.see(/could not be matched/);
  google.reply = 'noscope'; await a.connect(); await a.see(/did not grant access/);
  assert.equal(google.calls.length, 0, 'no call without a good reply'); assert.equal(await a.page.evaluate(() => localStorage.getItem('life-in-the-uk:sync')), null); await a.clean();

  // A reply nobody asked for, arriving fresh or in an open page.
  google.reply = 'ok';
  for (const h of ['#access_token=ya29.planted-token&token_type=Bearer&expires_in=3599&state=x', '#error=access_denied&state=x']) {
    await a.page.goto('about:blank'); await a.page.goto(base + h); await a.page.locator('.title').waitFor(); assert.equal(a.page.url(), base); await a.see(/This window did not ask to sign in/); await a.look('stray');
    await a.page.evaluate(x => { location.hash = x; }, h); await a.page.waitForTimeout(50); assert.equal(a.page.url(), base);
  }
  assert.equal(google.calls.length, 0);

  // Two devices end up the same.
  await a.open('settings'); await a.connect(); await a.synced(); await a.look('sync-on', ['light', 'dark']); await a.clean();
  assert.equal(google.asked.at(-1).prompt, undefined); assert.ok(!/example\.org|Ada/.test(google.only), 'nobody is named in the copy'); assert.ok(!/ya29/.test(google.only)); assert.equal(google.state.active, null);
  const b = await device(['three-a.b']);
  await b.edit({ theme: 'dark', active: { id: 'mine', startedAt: Date.now(), deadline: Date.now() + 1e6, cur: 0, items: [{ q: 'three-a.q1', a: [], order: [0, 1], flag: false }] } }); await b.page.reload();
  await b.connect(); await b.synced(); assert.equal((await b.state()).active.id, 'mine'); assert.equal(google.state.active, null); assert.equal(google.state.settings.theme, 'system');
  await a.press('Sync now'); await a.page.waitForFunction(k => Object.keys(JSON.parse(localStorage.getItem(k)).facts).length === 2, KEY);
  assert.deepEqual((await a.state()).facts, (await b.state()).facts); assert.equal((await a.state()).active, null);
  await b.edit({ active: null }); await b.page.reload();
  // Moving to the Home Screen of an iPhone: with sync on, it is offered in place of a file.
  { const p = a.page; await p.evaluate(() => { Object.defineProperty(navigator, 'userAgent', { configurable: true, value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1' }); });
    await a.press('Show me how'); const box = p.locator('.takealong'); await box.getByText('You have Google sync').waitFor(); assert.equal(await box.getByRole('button', { name: 'Save a copy' }).count(), 0); await a.look('sync-install', ['light', 'dark']);
    const n = google.calls.length; await box.getByRole('button', { name: 'Sync now' }).click(); await box.getByRole('button', { name: 'Sync now' }).waitFor(); await a.press('Close'); assert.ok(google.calls.length > n); await p.evaluate(() => { delete navigator.userAgent; }); }

  // A finished session syncs by itself while signed in.
  { const n = google.calls.length, p = a.page; await p.evaluate(() => { location.hash = '#/today'; }); await p.locator('.syncline').waitFor(); await a.look('sync-today', ['light', 'dark']);
    await p.evaluate(t => { location.hash = t; }, `#/quiz/${flag('--content') ? 'early-britain' : 'three-a'}`); await p.locator('.option').first().waitFor();
    const known = new Map();
    for (let i = 0; i < 80; i++) {
      const stem = await p.locator('.question h2').textContent(), labels = await p.locator('.option .label').allTextContents(), two = await p.locator('.howmany').count(), sure = labels.flatMap((l, j) => (known.get(stem)?.has(l) ? [j] : []));
      const picks = sure.length === (two ? 2 : 1) ? sure : two ? [0, 1] : [0];
      for (const j of picks) await p.locator('.option').nth(j).click();
      await a.press('Check'); await p.locator('.feedback').waitFor(); known.set(stem, new Set([...(known.get(stem) ?? []), ...await p.locator('.option.right .label').allTextContents()]));
      const m = p.locator('.session-actions .main'), last = await m.textContent() === 'Finish'; await m.click(); if (last) break;
    }
    await p.locator('.finish').waitFor(); assert.equal(google.calls.length, n); await p.waitForTimeout(4000); assert.ok(google.calls.length > n, 'quiet sync'); assert.deepEqual(google.state.questions, (await a.state()).questions); }

  // An expired token: nothing is lost, one tap signs in again, and the person returns to where they were.
  google.tokens.clear(); await a.page.evaluate(() => { location.hash = '#/settings'; }); await a.press('Sync now'); await a.see(/permission has run out/); await a.look('sync-expired'); const asked = google.asked.length;
  await a.page.evaluate(() => { location.hash = '#/today'; }); await a.see(/needs a hand/); await a.page.waitForTimeout(100); assert.equal(google.asked.length, asked, 'no trip to Google without a tap');
  await a.page.reload(); await a.press('Sync'); await a.synced(); assert.equal(new URL(a.page.url()).hash, '#/today'); assert.equal(google.asked.at(-1).prompt, undefined); assert.equal(google.asked.at(-1).login_hint, 'ada@example.org');
  await a.page.evaluate(() => { location.hash = '#/settings'; });
  for (const [fail, text] of [[503, /is busy just now/], ['offline', /could not be reached/]]) { google.fail = fail; await a.press('Sync now'); await a.see(text); } google.fail = null;

  // Files the app cannot use are left exactly as they are.
  { const [id, good] = [...google.files][0];
    for (const [text, says] of [['{"app":"life-in-the-uk-progress","format":1,"state":{"v":3}}', /could not be read/], ['not json', /could not be read/], [good.replace('"v":3', '"v":4'), /newer version/]]) {
      google.files.set(id, text); const was = await a.state(); await a.press('Sync now'); await a.press('Sync now').catch(() => {}); await a.see(says); assert.equal(google.only, text); assert.deepEqual(await a.state(), was);
      if (text === 'not json') { await a.look('sync-damaged'); await a.press('Replace the copy in Drive'); await a.look('sync-replace'); await a.press('Leave it'); }
      else if (/v":4/.test(text)) assert.equal(await a.page.getByRole('button', { name: 'Replace the copy in Drive' }).count(), 0);
    }
    google.files.set(id, good); await a.press('Sync now'); await a.synced(); await a.page.locator('.sync .msg.bad').waitFor({ state: 'detached' }); }

  // Passphrase on; the other device is asked, gets it wrong, then right, and remembers.
  await a.press('Add a passphrase'); await a.page.getByLabel('New passphrase').fill('short'); await a.look('sync-lock', ['light', 'dark']); await a.press('Lock the copy'); await a.see(/at least 10/);
  await a.page.getByLabel('New passphrase').fill(PHRASE); await a.press('Lock the copy'); await a.see(/, locked with a passphrase/); assert.ok(JSON.parse(google.only).sealed); assert.ok(!google.only.includes('three-a'));
  { const was = google.only; await b.open('settings'); await b.press('Sync now'); await b.see(/passphrase has changed/); await b.look('sync-ask', ['light', 'dark']);
    await b.page.getByLabel('Passphrase for the copy in Drive').fill('wrong one here'); await b.press('Open and sync'); await b.see(/does not open the copy/); assert.equal(google.only, was);
    await b.page.getByLabel('Remember on this device').check(); await b.page.getByLabel('Passphrase for the copy in Drive').fill(PHRASE); await b.press('Open and sync'); await b.synced(); await b.clean(); }
  await b.learn('three-a.c'); await b.press('Sync now'); await b.synced(); assert.equal(await b.page.getByLabel('Passphrase for the copy in Drive').count(), 0, 'remembered'); assert.ok(JSON.parse(google.only).sealed);
  assert.equal(await b.page.evaluate(() => new Promise(ok => { const r = indexedDB.open('life-in-the-uk'); r.onsuccess = () => { const q = r.result.transaction('keys').objectStore('keys').getAll(); q.onsuccess = () => { r.result.close(); ok(String(q.result.map(v => v.key.extractable))); }; }; })), 'false');
  // Changed on one device, asked for on the other; then turned off, and the other has to agree.
  { const was = google.only; await b.press('Passphrase'); await b.look('sync-change'); await b.page.getByLabel('New passphrase').fill(PHRASE2); await b.press('Change it'); await b.page.locator('dialog').waitFor({ state: 'detached' }); await b.synced(); assert.notEqual(JSON.parse(google.only).sealed.salt, JSON.parse(was).sealed.salt); }
  await a.press('Sync now'); await a.see(/passphrase has changed/); await a.page.getByLabel('Passphrase for the copy in Drive').fill(PHRASE2); await a.press('Open and sync'); await a.synced(); assert.ok((await a.state()).facts['three-a.c']);
  await a.press('Passphrase'); await a.press('Turn the passphrase off'); await a.page.waitForTimeout(400); assert.ok(google.state.facts['three-a.c']);
  await b.press('Sync now'); await b.see(/copy in Drive is not locked/); await b.look('sync-choose'); await b.press('Go on without a passphrase'); await b.synced(); assert.ok(google.state); await b.clean();

  // A change of passphrase cut short leaves two files. Each device is asked for what it lacks, once, and one file remains.
  await a.press('Add a passphrase'); await a.page.getByLabel('New passphrase').fill(PHRASE); await a.press('Lock the copy'); await a.page.locator('dialog').waitFor({ state: 'detached' }); await a.see(/, locked with a passphrase/);
  await b.press('Sync now'); await b.page.getByLabel('Remember on this device').check(); await b.page.getByLabel('Passphrase for the copy in Drive').fill(PHRASE); await b.press('Open and sync'); await b.synced();
  google.keep = true; await a.press('Passphrase'); await a.page.getByLabel('New passphrase').fill(PHRASE2); await a.press('Change it'); await a.see(/is busy just now/); google.keep = false; assert.equal(google.files.size, 2);
  await b.press('Sync now'); await b.see('One more passphrase'); await b.look('sync-another'); await b.page.getByLabel('Passphrase for the copy in Drive').fill(PHRASE2); await b.press('Open and sync'); await b.synced(); assert.ok(JSON.parse(google.only).sealed);
  await a.press('Sync now'); await a.synced(); assert.equal(await a.page.getByLabel('Passphrase for the copy in Drive').count(), 0); await b.clean();
  await a.press('Passphrase'); await a.press('Turn the passphrase off'); await a.page.waitForTimeout(400); await b.press('Sync now'); await b.press('Go on without a passphrase'); await b.synced();

  // Dates from the future: left alone, explained, and repaired without loss.
  { const [id, good] = [...google.files][0], x = JSON.parse(good); x.state.resetAt = Date.UTC(2100, 0, 1); google.files.set(id, JSON.stringify(x)); const was = await b.state();
    await b.press('Sync now'); await b.see(/a date in the future/); await b.look('sync-future'); assert.equal(google.only, JSON.stringify(x)); assert.deepEqual(await b.state(), was);
    await b.press('Repair the copy'); await b.synced(); await b.page.locator('.sync .msg.bad').waitFor({ state: 'detached' }); assert.equal(google.state.resetAt, 0); assert.deepEqual((await b.state()).facts, was.facts); await a.press('Sync now'); await a.page.waitForTimeout(400); }

  // Erased means erased, everywhere.
  await a.press('Erase my progress'); await a.look('sync-erase'); await a.press('Erase'); assert.deepEqual((await a.state()).facts, {}); await a.press('Sync now'); await a.page.waitForTimeout(400); assert.deepEqual(google.state.facts, {});
  { const was = await b.state(), copy = google.only, stale = () => google.past.get([...google.files.keys()][0]).length;
    const n = stale(); await b.press('Sync now'); const box = b.page.locator('dialog'); await box.getByText('Progress was erased on another device').waitFor(); await b.look('erase-ask', ['light', 'dark']); assert.equal(await b.page.evaluate(() => document.activeElement.textContent), 'Keep my progress');
    assert.deepEqual(await b.state(), was); assert.equal(google.only, copy); assert.equal(stale(), n); await b.page.keyboard.press('Escape'); await box.waitFor({ state: 'detached' }); await b.look('erase-later');
    await b.press('Keep my progress'); await b.synced(); assert.deepEqual((await b.state()).facts, was.facts); assert.deepEqual(google.state.facts, was.facts); await a.press('Sync now'); await a.page.waitForFunction(k => Object.keys(JSON.parse(localStorage.getItem(k)).facts).length, KEY); assert.deepEqual((await a.state()).facts, was.facts);
    await a.press('Erase my progress'); await a.press('Erase'); await a.press('Sync now'); await a.synced(); await a.page.waitForTimeout(300); await b.press('Sync now'); await box.getByRole('button', { name: 'Erase here too' }).click(); }
  await b.page.waitForFunction(k => !Object.keys(JSON.parse(localStorage.getItem(k)).facts).length, KEY);

  // A device new to the copy keeps its progress, though the copy was erased since; and the others keep theirs.
  { const c = await device(['three-a.b']); await a.learn('three-a.a'); await a.press('Sync now'); await a.synced(); await a.page.waitForTimeout(300); await c.connect(); await c.synced();
    assert.deepEqual(Object.keys((await c.state()).facts).sort(), ['three-a.a', 'three-a.b']); await a.press('Sync now'); await a.page.waitForFunction(k => Object.keys(JSON.parse(localStorage.getItem(k)).facts).length === 2, KEY); await c.context.close(); }

  // Disconnecting one device leaves the copy; deleting it ends access.
  await b.press('Sign out'); await b.look('sync-disconnect', ['light', 'dark']); await b.page.locator('dialog').getByRole('button', { name: 'Sign out', exact: true }).click(); await b.out(); assert.equal(google.files.size, 1); assert.equal(google.revoked, 0);
  await a.learn('three-a.a'); // the reload also drops the sign-in, so the deletion goes by way of Google
  await a.press('Erase my progress'); await a.page.getByText('Also delete the copy').click(); await a.press('Erase'); await a.see(/is deleted and the app’s access has ended/); await a.look('sync-deleted');
  assert.equal(google.files.size, 0); assert.equal(google.revoked, 1); await a.out(); assert.deepEqual((await a.state()).facts, {}); await a.clean();

  // Locked from the start: nothing is uploaded before there is a passphrase.
  await a.page.getByText('Lock the copy with a passphrase').click(); await a.connect(); await a.see('Choose a passphrase for the copy'); await a.look('sync-first-lock'); assert.equal(google.files.size, 0);
  await a.page.getByLabel('New passphrase').fill(PHRASE); await a.press('Lock and sync'); await a.see(/, locked with a passphrase/); assert.ok(JSON.parse(google.only).sealed); await a.clean();
  if (size === 'phone') { await a.page.evaluate(() => { document.documentElement.dataset.text = 'larger'; }); await a.look('sync-larger'); }
  // One tap from any page: back to that page, synced, and named. An open practice test is untouched.
  google.files.clear(); google.fail = null;
  const c = await device(['three-a.a']), config = () => c.page.evaluate(() => JSON.parse(localStorage.getItem('life-in-the-uk:sync'))), says = t => c.page.waitForFunction(x => [...document.querySelectorAll('.login, .gear button')].some(e => e.checkVisibility() && e.getAttribute('aria-label').includes(x)), t);
  const live = { id: 'open', startedAt: Date.now(), deadline: Date.now() + 2e6, cur: 0, items: [{ q: 'three-a.q1', a: [], order: [0, 1], flag: true }] }; await c.edit({ active: live }); await c.open('learn'); await c.page.reload(); await c.look('account-out', ['light', 'dark']);
  assert.equal(await c.account.getAttribute('aria-label'), 'Sign in with Google');
  if (size === 'phone') { const n = google.asked.length, box = c.page.locator('dialog'); await c.account.click(); await box.getByText('Signing in is optional and does one thing').waitFor(); await c.look('account-why', ['light', 'dark']); await c.press('Not now'); await box.waitFor({ state: 'detached' }); assert.equal(google.asked.length, n, 'nothing goes to Google yet'); await c.account.click(); await box.getByRole('button', { name: 'Sign in with Google' }).click(); }
  else { await c.page.locator('.login').getByText('Only to sync your progress').waitFor(); await c.account.click(); }
  await says('Ada Example, ada@example.org, Signed in'); assert.equal(new URL(c.page.url()).hash, '#/learn'); assert.equal(google.files.size, 1); assert.deepEqual((await c.state()).active, live); assert.equal(google.state.active, null);
  await c.look('account-in', ['light', 'dark']); await c.account.click(); await c.page.locator('dialog').getByText('ada@example.org').waitFor(); await c.look('account-panel', ['light', 'dark']); { const n = google.calls.length; await c.page.locator('dialog').getByRole('button', { name: 'Sync now' }).click(); await c.page.locator('dialog').getByText('Last synced just now').waitFor(); assert.ok(google.calls.length > n); } await c.press('Close');
  assert.ok(!JSON.stringify([await c.state(), google.only]).includes('example.org')); await c.clean();
  // After a reload the sign-in is gone, and it says so; one tap brings it back without choosing an account.
  await c.page.reload(); await says('Ada Example, ada@example.org, Sign in again'); await c.look('account-lapsed'); await c.account.click(); await says('Signed in'); assert.equal(google.asked.at(-1).login_hint, 'ada@example.org'); assert.equal(new URL(c.page.url()).hash, '#/learn');
  // The lookup can fail or misbehave without harm to sync.
  google.about = 403; await c.page.reload(); await c.learn('three-a.b'); await c.account.click(); await says('Ada Example'); await c.page.waitForFunction(() => document.querySelector('.syncline') || true); await c.page.waitForTimeout(400); assert.ok(google.state.facts['three-a.b']); assert.equal((await config()).account.email, 'ada@example.org');
  google.about = 200; google.person = { displayName: '\u202e<img src=x onerror=alert(1)>' + 'W'.repeat(3000), emailAddress: 'ADA@example.org' }; await c.page.reload(); await c.account.click(); await says('<img src=x'); await c.page.waitForTimeout(300); await c.look('account-long'); assert.equal(await c.page.locator('img[src=x]').count(), 0); assert.ok((await config()).account.name.length <= 80);
  // Someone else's account: nothing is read into this device or written to theirs before the person decides.
  { const mine = new Map(google.files), theirs = google.only.replaceAll(/"copies":\[[^\]]*\]/g, `"copies":["${'e'.repeat(32)}"]`).replaceAll('three-a.a', 'three-a.z'); google.person = { displayName: 'Bob', emailAddress: 'bob@example.org' }; google.files = new Map([['file90', theirs]]); const was = await c.state();
    await c.page.reload(); await c.account.click(); await c.see(/One more step/); await c.look('account-notice'); await says('Needs a look'); assert.equal(google.only, theirs); assert.deepEqual((await c.state()).facts, was.facts); assert.equal((await config()).account.email, 'ADA@example.org');
    await c.page.evaluate(() => { location.hash = '#/settings'; }); await c.see('Is this the right account?'); await c.see('bob@example.org'); await c.look('account-other', ['light', 'dark']);
    google.person = { displayName: 'Ada Example', emailAddress: 'ada@example.org' }; google.files = mine; await c.press('Choose another account'); await c.synced(); assert.equal(google.asked.at(-1).prompt, 'select_account'); assert.equal(google.asked.at(-1).login_hint, undefined);
    // Signing out forgets the person, yet a stranger's copy is still noticed afterwards.
    await c.press('Sign out'); await c.page.locator('dialog').getByRole('button', { name: 'Sign out', exact: true }).click(); await c.out(); assert.ok(!(await c.page.evaluate(() => JSON.stringify(localStorage))).includes('example.org')); assert.equal(await c.account.getAttribute('aria-label'), 'Sign in with Google');
    google.person = { displayName: 'Bob', emailAddress: 'bob@example.org' }; google.files = new Map([['file90', theirs]]); await c.connect(); await c.see('Is this the right account?'); assert.equal(google.only, theirs); await c.press('It’s mine, combine them'); await c.synced(); assert.ok((await c.state()).facts['three-a.z']); assert.equal((await config()).account.email, 'bob@example.org');
    // Deleting by way of the wrong account deletes nothing.
    google.person = { displayName: 'Ada Example', emailAddress: 'ada@example.org' }; google.files = mine; const revoked = google.revoked; await c.page.reload(); await c.press('Sign out'); await c.press('Delete the copy and end access'); await c.see(/so nothing was deleted/); assert.equal(google.files.size, 1); assert.equal(google.revoked, revoked);
    google.person = { displayName: 'Bob', emailAddress: 'bob@example.org' }; }
  // Erasing forgets the name and email too.
  await c.page.reload(); await c.press('Sync now'); await c.synced(); await c.press('Sign out'); await c.press('Stay signed in'); await c.press('Erase my progress'); await c.press('Erase'); assert.equal((await config()).account, null); await c.page.waitForTimeout(3800); assert.equal((await config()).account, null); await c.clean(); await c.context.close();

  // A browser that never had any progress. Looking through Drive changes nothing and starts no sync.
  { google.files.clear(); google.past.clear(); google.aside.clear(); google.person = { displayName: 'Ada Example', emailAddress: 'ada@example.org' };
    const state = (n, more = {}) => ({ v: 3, createdAt: 1, updatedAt: 1, backupAt: null, resetAt: 0, prefsAt: 0, facts: Object.fromEntries(Array.from({ length: n }, (_, i) => [`three-a.f${i}`, { learned: 5, m: { due: 9e12, last: 5, s: 3, d: 5, reps: 1, lapses: 0, st: 2 } }])), questions: n ? { 'three-a.q1': { n: n * 2, right: n, last: 5 } } : {}, fresh: { n: 0, right: 0 }, days: n ? { '2026-01-01': { n: n * 2, right: n, learned: n } } : {}, mocks: n > 5 ? [{ id: 'm1', at: 5, secs: 60, score: 0, items: [{ q: 'three-a.q1', a: [] }] }] : [], active: null, settings: { testDate: null, goal: 20, session: 10, theme: 'system', text: 'normal', motion: 'system', shuffle: true }, ...more });
    const file = (st, label = 'c') => JSON.stringify({ app: 'life-in-the-uk-progress', format: 1, exportedAt: '2026-01-01T00:00:00Z', copies: [label.repeat(32)], state: st }), count = async d => Object.keys((await d.state()).facts).length;
    const put = (text) => { google.files = new Map([['file80', text]]); google.past.clear(); };
    const now = file(state(0, { resetAt: 1000 })); put(now); for (const [t, ago] of [[file(state(12)), 9], [file(state(40)), 6.2], [file(state(40, { prefsAt: 1 })), 6], ['broken', 5], [now, 1]]) google.note('file80', t, ago);
    const d = await device(), earlier = d.page.locator('.earlier'), find = () => earlier.getByRole('button', { name: 'Find earlier progress' }).click(); await find(); await earlier.getByText('Fullest').waitFor(); await d.look('earlier', ['light', 'dark']);
    assert.deepEqual(await earlier.locator('li .grow > span').allTextContents(), ['40 facts, 80 answers, 1 practice test', '12 facts, 24 answers, 1 practice test']); assert.match(await earlier.textContent(), /1 could not be read/);
    await d.page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async t => { window.copied = t; } } }); }); assert.equal(await d.page.getByText('Google will ask you to sign in').count(), 1, 'signed out again after looking');
    await earlier.locator('summary').click(); const told = await earlier.locator('.report').innerText(); for (const x of [/ada@example\.org/, /Files in Drive: 1/, /current copy, .* KB, 0 facts, 0 answers, 0 practice tests, erased on/, /could not be read/, /40 facts, 80 answers/]) assert.match(told, x); assert.ok(!/ya29|file80|cccc/.test(told)); await d.look('earlier-report'); await d.press('Copy this list'); await d.see(/without your email/); const copied = await d.page.evaluate(() => window.copied); assert.match(copied, /Files in Drive: 1/); assert.ok(!/@/.test(copied)); await earlier.locator('summary').click();
    assert.equal(await d.page.evaluate(() => localStorage.getItem('life-in-the-uk:sync')), null); assert.equal(google.only, now); assert.equal(await count(d), 0); await d.clean();
    await earlier.getByRole('button', { name: /^Bring back/ }).first().click(); await d.look('earlier-confirm'); await d.press('Bring it back'); await d.see(/Your progress is back/); assert.equal(await count(d), 40); assert.equal(google.only, now); await d.look('earlier-back');
    await d.connect(); await d.synced(); assert.equal(await count(d), 40); assert.equal(Object.keys(google.state.facts).length, 40); assert.equal(google.state.resetAt, 1000); await d.press('Sync now'); await d.synced(); assert.equal(await count(d), 40);
    // Erased by mistake: it is kept here, until that is deleted too.
    await d.press('Erase my progress'); await d.press('Erase'); await d.see(/You can bring it back under Earlier progress/); await d.page.getByText('Kept on this device').first().waitFor(); await d.page.getByText('Start over').scrollIntoViewIfNeeded(); await d.look('erased', ['light']); assert.equal(await count(d), 0);
    await earlier.getByRole('button', { name: /^Bring back/ }).first().click(); await d.press('Bring it back'); await d.press('Sync now').catch(() => {}); await d.page.waitForTimeout(400); assert.equal(await count(d), 40);
    await d.press('Erase my progress'); await d.press('Erase'); await earlier.getByRole('button', { name: 'Delete these copies too' }).click(); await d.look('delete-copies'); await d.press('Delete them'); await d.page.waitForTimeout(50); assert.ok(!(await d.page.evaluate(() => Object.keys(localStorage))).some(k => /kept|unreadable/.test(k))); await d.context.close();

    // Where this browser cannot keep a copy, nothing is erased or deleted before the person has said so.
    { put(file(state(6))); const j = await device(['three-a.a']), kept = () => j.page.evaluate(() => Object.keys(localStorage).filter(k => k.includes('kept')).length), box = j.page.locator('dialog');
      const fill = on => j.page.evaluate(on => { if (!on) { for (const k of Object.keys(localStorage)) if (k.startsWith('fill')) localStorage.removeItem(k); return; } for (let n = 1 << 21, i = 0; n >= 1;) try { localStorage.setItem(`fill${i++}`, 'x'.repeat(n)); } catch { n >>= 1; } }, on);
      await j.connect(); await j.synced(); assert.equal(await count(j), 7); const full = state(9); google.files.set('file80', file({ ...full, facts: { ...full.facts, ...(await j.state()).facts } }, JSON.parse(google.only).copies[0][0]));
      await fill(true); await j.press('Erase my progress'); await j.look('erase-dialog'); await j.press('Erase'); await box.getByText('No copy can be kept here').waitFor(); await j.look('erase-bare', ['light', 'dark']); assert.equal(await count(j), 7); await box.getByRole('button', { name: 'Keep my progress' }).click(); await box.waitFor({ state: 'detached' });
      const gone = async () => { await j.press('Sign out'); await j.press('Delete the copy and end access'); };
      await gone(); await j.see('No copy can be kept here'); await j.look('delete-bare', ['light', 'dark']); assert.equal(google.files.size, 1); const [saved] = await Promise.all([j.page.waitForEvent('download'), j.press('Save a copy to a file')]); assert.equal(Object.keys(JSON.parse(readFileSync(await saved.path(), 'utf8')).state.facts).length, 10); await j.press('Leave it in Drive'); assert.equal(google.files.size, 1);
      await fill(false); google.files.set('file81', 'broken'); google.aside.add('file81'); await gone(); await j.see('One file can’t be opened'); await j.look('delete-shut', ['light', 'dark']); assert.equal(google.files.size, 2); await j.press('Leave everything in Drive'); google.files.delete('file81');
      // A passphrase does not cover what was set aside before. Keeping it comes first.
      google.files.set('file82', file(state(3))); google.aside.add('file82'); await j.press('Sync now'); await j.synced(); await j.press('Add a passphrase'); await j.page.getByLabel('New passphrase').fill(PHRASE); await j.press('Lock the copy'); await j.see('Older copies without a passphrase'); await j.look('sync-aside', ['light', 'dark']); assert.equal(google.files.size, 2); await j.press('Delete it'); await j.see(/are deleted from Drive/); assert.ok(JSON.parse(google.only).sealed);
      await gone(); await j.see(/is deleted and the app’s access has ended/); assert.equal(google.files.size, 0); assert.equal(await count(j), 10); assert.equal(await kept(), 0); await j.clean(); await j.context.close(); }

    // Which first sync brought what, and when it brought nothing.
    put(file(state(12))); const e = await device(); await e.open('today'); await e.account.click(); if (size === 'phone') await e.page.locator('dialog').getByRole('button', { name: 'Sign in with Google' }).click();
    await e.see(/12 facts and 1 practice test came from your Drive/); await e.look('came', ['light']); await e.context.close();
    google.files.clear(); google.past.clear(); const f = await device(); await f.connect(); await f.see(/No saved progress was found in ada@example.org/); await f.look('came-nothing', ['light', 'dark']); await f.page.evaluate(() => { location.hash = '#/today'; }); await f.see(/No saved progress was found/); await f.look('came-nothing-today');
    await f.page.evaluate(() => { location.hash = '#/settings'; }); await f.page.locator('.earlier').getByRole('button', { name: 'Find earlier progress' }).click(); await f.see(/No earlier progress was found in ada@example\.org/); await f.see('Files in Drive: 1'); await f.look('earlier-none', ['light']);
    google.person = { displayName: 'Bob', emailAddress: 'bob@example.org' }; put(file(state(12))); await f.press('Try another Google account'); await f.see(/Found in bob@example\.org: 1/); assert.equal(google.asked.at(-1).prompt, 'select_account'); assert.equal(await count(f), 0); await f.context.close(); google.person = { displayName: 'Ada Example', emailAddress: 'ada@example.org' };

    // A copy from a newer version: an empty Today says so, and one button updates and syncs again.
    const newer = file({ ...state(12), v: 4 }); put(newer); const g = await device(); await g.page.waitForFunction(() => navigator.serviceWorker.controller); /* a worker that starts while the page is on its way to Google and back can miss it */ await g.connect(); await g.see(/saved by a newer version/); await g.page.getByRole('button', { name: 'Reload and sync again' }).waitFor(); site.worker = ++site.page; await g.page.evaluate(() => { location.hash = '#/today'; }); await g.see(/Your progress is not loaded yet/); await g.page.getByRole('button', { name: 'Update and sync again' }).waitFor({ timeout: 20000 }); await g.look('newer-today', ['light', 'dark']); assert.equal(google.only, newer);
    put(file(state(12))); await g.page.getByRole('button', { name: 'Update and sync again' }).click(); await g.see(/12 facts and 1 practice test came from your Drive/); assert.equal(await count(g), 12); await g.clean(); await g.context.close();

    // A question left open: an empty Today keeps saying so, after a reload too. Looking works meanwhile and leaves the question.
    const h = await device(['three-a.a']); google.files.clear(); await h.page.getByText('Lock the copy with a passphrase').click(); await h.connect(); await h.page.getByLabel('New passphrase').fill(PHRASE); await h.press('Lock and sync'); await h.see(/, locked with a passphrase/); await h.context.close();
    const i = await device(); await i.connect(); await i.see('The copy in Drive is locked'); await i.page.evaluate(() => { location.hash = '#/today'; }); await i.see(/Sync is not finished/); await i.look('unfinished', ['light', 'dark']); await i.page.locator('.unfinished').getByRole('link', { name: 'Go on' }).click();
    const drawer = i.page.locator('.earlier'); await drawer.getByRole('button', { name: 'Find earlier progress' }).click(); await drawer.getByLabel('Passphrase for earlier progress').waitFor(); await i.see('The copy in Drive is locked'); await i.look('earlier-locked');
    await drawer.getByLabel('Passphrase for earlier progress').fill('not this one'); await drawer.getByRole('button', { name: 'Open them' }).click(); await drawer.getByText(/does not open any/).waitFor(); await drawer.getByLabel('Passphrase for earlier progress').fill(PHRASE); await drawer.getByRole('button', { name: 'Open them' }).click(); await drawer.getByRole('button', { name: /^Bring back/ }).waitFor(); assert.equal(await count(i), 0); await i.see('The copy in Drive is locked');
    await i.page.evaluate(() => { location.hash = '#/today'; }); await i.page.reload(); await i.see(/Sync is not finished/); await i.clean(); await i.context.close(); }

  assert.deepEqual(problems, []); assert.deepEqual(google.surprises, []);
  await a.context.close(); await b.context.close();
  console.log(`ok sync ${size}`);
}
await browser.close(); server.close();
console.log(`${checks} sync checks passed`);
