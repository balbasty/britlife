import { PERMISSIONS, available, disconnect, signIn, syncNow, useSync } from '../lib/sync';
import { synced } from '../screens/Sync';
import { Dialog, Icon } from './bits';

/** Google's mark in its own colours, on white, as its guidelines for sign-in buttons ask. Drawn here, so nothing is fetched. */
export const GoogleMark = () => (
  <span class="gmark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 48 48">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg></span>
);
export const Legal = () => <p class="legal"><a href="./privacy.html">Privacy</a><a href="./terms.html">Terms</a></p>;

/** One tap to sign in, or to sign in again. The bare icon says what it is for first. With a live sign-in it opens the account panel. */
export function AccountButton({ small, onOpen }: { small?: boolean; onOpen: () => void }) {
  const s = useSync();
  if (!available) return null;
  if (!s.connected) return <button type="button" class={small ? 'iconbtn' : 'login'} aria-label="Sign in with Google" aria-haspopup={small ? 'dialog' : undefined} title={small ? 'Sign in with Google' : 'Only to sync your progress between devices'} onClick={small ? onOpen : signIn}><GoogleMark />{!small && <span>Sign in with Google<small>Only to sync your progress</small></span>}</button>;
  const live = s.signedIn || s.busy, name = s.account?.name ?? 'Google account', email = s.account && s.account.email !== name ? s.account.email : null;
  const state = s.busy ? 'Syncing…' : !live ? 'Sign in again' : s.ask || s.problem ? 'Needs a look' : null;
  const says = [name, email, state ?? 'Signed in'].filter(Boolean).join(', ');
  return (
    <button type="button" class={small ? 'iconbtn' : 'login'} aria-label={says} title={says} aria-haspopup={live ? 'dialog' : undefined} onClick={live ? onOpen : signIn}>
      <span class={`who ${live ? '' : 'idle'}`} aria-hidden="true">{[...name][0]!.toUpperCase()}</span>
      {!small && <span><b>{name}</b>{state ? <small>{state}</small> : email && <small class="mail">{email}</small>}</span>}
    </button>
  );
}

export function AccountPanel({ onClose }: { onClose: () => void }) {
  const s = useSync(), stuck = !s.busy && !!(s.ask || s.problem);
  if (!s.connected) return (
    <Dialog title="Sync your progress" onClose={onClose}>
      <p>Signing in is optional and does one thing: it keeps your progress the same on all your devices.</p>
      <p class="btnrow stack-btns"><button type="button" class="btn main" onClick={signIn}><GoogleMark /> Sign in with Google</button><button type="button" class="btn" onClick={onClose}>Not now</button></p>
    </Dialog>
  );
  return (
    <Dialog title="Your account" onClose={onClose}>
      <div class="account-panel">
        {s.account ? <p class="person"><b>{s.account.name}</b>{s.account.email !== s.account.name && <span>{s.account.email}</span>}</p> : <p>Signed in with Google.</p>}
        <p class="soft" role="status">{s.ask ? 'There is one more step before this device can sync.' : s.problem ? s.problem.text : s.busy || s.signedIn ? `${synced(s)}.` : 'The sign-in has run out.'}</p>
      </div>
      <p class="btnrow">{s.ask ? <a class="btn main" href="#/settings" onClick={onClose}>Continue in Settings</a> : <button type="button" class="btn main" disabled={s.busy} onClick={syncNow}>{s.busy ? 'Syncing…' : s.signedIn ? 'Sync now' : 'Sign in again'}</button>}
        <button type="button" class="btn" onClick={() => { onClose(); disconnect(); }}>Sign out</button></p>
      <p class="soft">Signing out stops syncing here. Your progress stays on this device, and the copy stays in your Drive.</p>
      <p class="legal"><a href="#/settings" onClick={onClose}>{stuck ? 'Sort it out in Settings' : 'More in Settings'}</a><a href={PERMISSIONS} target="_blank" rel="noopener noreferrer">Google permissions</a><a href="./privacy.html">Privacy</a><a href="./terms.html">Terms</a></p>
      <p class="btnrow"><button type="button" class="btn small" onClick={onClose}>Close</button></p>
    </Dialog>
  );
}

/** After a tap on Sign in from any page, says there what stands in the way. Settings shows it in full already. */
export function SignInNotice({ page }: { page: string }) {
  const s = useSync();
  if (!s.asked || s.busy || page === 'settings' || !(s.ask || s.problem)) return null;
  return <p class="strip-note" role="status"><Icon name="info" size={20} /> <span>{s.ask ? 'One more step before this device can sync. ' : `${s.problem!.text} `}{(s.ask || s.connected) && <a href="#/settings">Open Settings</a>}</span></p>;
}
