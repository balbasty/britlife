# Britlife

Britlife is a free, unofficial web app for learning the *Life in the UK* test: short lessons, spaced review, map and timeline
practice, realistic 24-question practice tests, and progress tracking. It runs entirely in the browser, installs on a
phone or tablet, and works offline after the first visit. It is not a substitute for the official handbook.

## Run it

Needs Node 22 or later.

```sh
npm ci
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve that build
```

Checks: `npm run validate` (content), `npm run typecheck`, `npm test`, and two sets of browser tests at phone, tablet and
laptop sizes: `npm run test:e2e` and `npm run test:e2e:sync` (against a stand-in for Google). The browser tests need
Playwright: `npm i --no-save playwright && npx playwright install chromium`.

## Publish it

The app is at <https://britlife.pages.dev/>, on Cloudflare Pages, which builds and publishes every push to `main`. Its settings are: no
framework preset, build command `npm run build`, output directory `dist`, and `NODE_VERSION` set to `22.18.0`. Leave Cloudflare
Web Analytics off: it adds a script to the page, which the app would block and the privacy notice rules out.

`.github/workflows/check.yml` checks every push and pull request. Cloudflare does not wait for it, so run the checks before
pushing to `main`. Paths are relative, so any static host and any subpath works.

## Your data

Progress is kept in the browser's local storage. There are no cookies, analytics or third-party requests, and nothing is
sent anywhere unless you turn on sync or use **Find earlier progress**, which contacts Google even with sync off. The
address is the app's own, so no other site shares that storage.
Progress on the device, copies kept there included, is not encrypted, even when the copy in Drive is locked.

**Settings → Keep a copy** saves a file, optionally encrypted with a passphrase (AES-256-GCM, key from PBKDF2-SHA256 with
600,000 iterations). The passphrase is never stored, so a lost one cannot be recovered. Loading a copy can replace or
combine with what is on the device.

**Settings → Offline** shows whether everything is on the device. The app itself is stored on the first visit. Its pictures follow
in the background as one file (`pictures.json`, about 0.9 MB compressed), except where the browser asks to save data. An
app added to the Home Screen of an iPhone or iPad, or to the Dock from Safari, has storage of its own, so it starts empty and fetches everything once more. Removing it from
the Home Screen deletes the progress kept in it: sync or save a copy first, and check that it says "Last synced just now".

**Settings → App version** says whether the latest version is running. New ones arrive by themselves: the page reloads when that
disturbs nobody, and otherwise offers a button.

**Settings → Sync between devices** (optional) keeps a copy in a hidden folder of your own Google Drive, which is all the
app can reach there, apart from the account's name and email, shown on the device and kept only there. The sign-in is held in memory for about an hour and never saved. Google can read the copy unless you
lock it with a passphrase. **Earlier progress** below it brings back what Drive or the device still has from before. Signing out forgets the sign-in, name, email and any remembered key. [docs/GOOGLE_SYNC.md](docs/GOOGLE_SYNC.md) covers the set-up, how it works and its limits.

The [privacy notice](public/privacy.html) and [terms](public/terms.html) are published with the app.

## Content

One JSON file per topic in `content/`, described in [docs/CONTENT.md](docs/CONTENT.md). Fact ids are permanent, because
progress is stored against them.

The scheduler is [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs). Map outlines come from
[Natural Earth](https://www.naturalearthdata.com/) (public domain) via `scripts/build-map.mjs`. Fonts are Young Serif and
Cabin (SIL Open Font License).
