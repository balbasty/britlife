# Setting up Google Drive sync

Sync is optional. It needs a free Google Cloud project, set up once by whoever publishes the app, which gives the app a
**client ID**. The ID is public by design and goes in `src/config.ts`. With an empty ID the sync section does not appear.

You will never need a **client secret**. Google may offer one: do not copy it, commit it or send it to anyone.

## Google Cloud Console, step by step

Google renames these pages from time to time. If a label differs, look for the nearest match.

1. **Project.** Open <https://console.cloud.google.com/>. In the project menu at the top choose **New project**, name it
   (for example "Life in the UK study"), **Create**, then make sure it is the selected project.
2. **Drive API.** **APIs & Services → Library**, search for **Google Drive API**, open it, **Enable**.
3. **App details.** Menu **→ Google Auth Platform** (older name: OAuth consent screen).
   - New project: press **Get started** and fill in the app name and your own support email, audience **External**, and a
     contact email. Agree to the policy and **Create**.
   - No **Get started** button? The project already has these details. Check them under **Branding** and **Audience**.
4. **Audience.** Leave the publishing status on **Testing**. Under **Test users** choose **Add users** and add only the
   Google account you will sync with.
5. **Data access.** **Add or remove scopes**, tick only `https://www.googleapis.com/auth/drive.appdata` (or paste it under
   "Manually add scopes"), **Update**, **Save**. Add nothing else.
6. **Clients.** **Create client**, application type **Web application**, any name, then:
   - **Authorised JavaScript origins:** `https://balbasty.github.io` (no slash at the end, no path)
   - **Authorised redirect URIs:** `https://balbasty.github.io/life-in-the-uk/` (exactly this, with the slash at the end)

   Press **Create**. Changes can take from a few minutes to a few hours to work.
7. Copy the **Client ID**, which ends in `.apps.googleusercontent.com`, into `src/config.ts`. Leave the secret where it is.

The redirect address is always the address the app is opened at, without anything after `#` or `?`. To try sync elsewhere,
add that origin and address too, for example `http://localhost:4173` and `http://localhost:4173/`. `redirect_uri_mismatch`
from Google means the two differ, often by a slash.

## What to expect in Testing

- Google shows a warning that it has not verified the app. That is normal for your own project. Check that the project name
  is yours before you continue.
- Only listed test users can connect, at most 100. Google ends a test user's consent after seven days, so expect to confirm
  about once a week. Google counts `drive.appdata` as non-sensitive. If you later press **Publish app** the weekly limit
  should go, but read what Google says there first.
- A sign-in lasts about an hour. After that, tap **Sync** and Google asks again or passes you straight back.

## How it works, and what it protects

- **Permission.** One scope, `drive.appdata`: a hidden folder that only this app's client ID can open. No access to other
  files, name or email. No Google script is loaded.
- **Sign-in.** A full-page redirect with `response_type=token`. The reply carries a single-use 256-bit `state`, valid for ten
  minutes in the same tab. The reply is removed from the address before anything else runs. The access token is kept only in
  the page's memory and there is no refresh token.
- **Merging.** Each sync reads the copy, checks it as strictly as an imported file, merges, then writes. Merging takes a
  maximum or a union, never a sum, so order and repeats do not matter. If two devices were used on the same day before
  syncing, that day's count is the larger of the two, not the total.
- **Erasing.** Erasing leaves a dated marker, so older progress does not return from Drive or another device. Anything studied
  elsewhere before that device next syncs is cleared too. This applies only between devices that have already synced with the
  same copy, which carries a random label for the purpose. A device that is new to a copy, or was disconnected, or meets a
  replaced copy, combines instead: nothing is lost, but progress erased elsewhere can come back from it.
- **Clocks.** A copy with dates more than a day ahead is left alone, with a message to check the clock. **Repair** rewrites it
  with everything kept.
- **Passphrase (optional).** AES-256-GCM, with a key from PBKDF2-SHA256 (600,000 iterations) and a new IV for each upload.
  "Remember on this device" stores a key that scripts can use but not read out. Changing the passphrase replaces the file.
  A lost phrase makes the Drive copy unreadable. Devices keep their own progress and can start a new copy.

### Limits to know about

- **This sign-in method is the older one.** Current OAuth guidance prefers the authorisation code flow, but Google's version
  of it for web apps needs a client secret and so a server, which this app does not have. Google still documented the token
  redirect when this was written (December 2026). If it is withdrawn, sync stops and everything else carries on.
- **The browser itself sees the reply.** The app clears the address it can reach, but the browser may keep the original in
  its own records, such as history or session restore files. Chromium does so for the tab. The token in it lasts about an
  hour and opens only the hidden folder. On a shared computer, do not connect, or use a private window.
- **Shared address.** Every page under `balbasty.github.io` shares browser storage, whichever repository it comes from. Any of
  them could read or change progress, or use a remembered key. Publish only code you trust there, or use a custom domain.
- **Writes can cross.** Drive cannot refuse a write made over another. The app compares just before writing; if two devices
  still collide, the overtaken one adds its progress again when it next syncs.

## Stopping

**Settings → Sync → Disconnect** stops sync on that device, or deletes the copy and ends the app's access on all of them.
Access can also be ended at <https://myaccount.google.com/permissions>.

## Sources

- [OAuth 2.0 for client-side web apps](https://developers.google.com/identity/protocols/oauth2/javascript-implicit-flow)
- [Moving to Google Identity Services](https://developers.google.com/identity/oauth2/web/guides/migration-to-gis)
- [App data folder](https://developers.google.com/workspace/drive/api/guides/appdata) and
  [Drive scopes](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)
- [Audience and testing limits](https://support.google.com/cloud/answer/15549945) and
  [clients](https://support.google.com/cloud/answer/15549257)

## Known limit: erasing while another device joins

If you erase progress on a connected device while it is offline, and a new device connects for the first time before
the first one syncs again, the erase also clears the new device. To avoid it, tap **Sync now** straight after erasing,
or save a backup copy of the new device's progress before connecting it.
