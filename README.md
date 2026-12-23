# Life in the UK study companion

A free, unofficial web app for learning the *Life in the UK* test: short lessons, spaced review, map and timeline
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

Checks: `npm run validate` (content), `npm run typecheck`, `npm test`, and `npm run test:e2e` (browser tests at phone,
tablet and laptop sizes; needs Playwright: `npm i --no-save playwright && npx playwright install chromium`).

## Publish it

1. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to the default branch. `.github/workflows/deploy.yml` checks everything, builds and deploys.

Other branches and pull requests are checked but not deployed. Paths are relative, so any subpath works.

## Your data

Progress is kept in the browser's local storage and sent nowhere: no account, cookies, analytics or third-party
requests. **Settings → Keep a copy** saves a file, optionally encrypted with a passphrase (AES-256-GCM, key from
PBKDF2-SHA256 with 600,000 iterations). The passphrase is never stored, so a lost one cannot be recovered. Loading a
copy can replace or combine with what is on the device.

## Content

One JSON file per topic in `content/`, described in [docs/CONTENT.md](docs/CONTENT.md). Fact ids are permanent, because
progress is stored against them.

The scheduler is [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs). Map outlines come from
[Natural Earth](https://www.naturalearthdata.com/) (public domain) via `scripts/build-map.mjs`. Fonts are Young Serif and
Cabin (SIL Open Font License).
