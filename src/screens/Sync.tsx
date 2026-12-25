import { useEffect, useState } from 'preact/hooks';
import { PERMISSIONS, available, combineAccounts, connect, deleteAside, deleteCopy, disconnect, enterPassphrase, goOnAnyway, keepAside, leaveInDrive, lockWith, otherAccount, relock, repair, startAgain, syncNow, unlock, useSync, type Status } from '../lib/sync';
import { GoogleMark } from '../ui/Account';
import { Came, EraseAsk, NewerHelp, Stray } from '../ui/SyncHelp';
import { NoRoom } from '../ui/NoRoom';
import { Dialog, Icon, amount, plural } from '../ui/bits';

const when = (t: number) => {
  const d = new Date(t), time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  return Date.now() - t < 90e3 ? 'just now' : d.toDateString() === new Date().toDateString() ? `today at ${time}` : `on ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} at ${time}`;
};
export const synced = (s: Status) => (s.busy ? 'Syncing…' : s.lastAt ? `Last synced ${when(s.lastAt)}` : 'Not synced yet');

function PassForm({ label, isNew, button, wait, act }: { label: string; isNew: boolean; button: string; wait: boolean; act: (phrase: string, remember: boolean) => Promise<string | null | void> }) {
  const [phrase, setPhrase] = useState(''), [remember, setRemember] = useState(false), [show, setShow] = useState(false), [busy, setBusy] = useState(false), [bad, setBad] = useState('');
  const send = async (e: Event) => {
    e.preventDefault();
    if (wait || busy) return;
    if (isNew && phrase.length < 10) return setBad('Use at least 10 characters. A few unrelated words work well.');
    setBusy(true); setBad('');
    try { const said = await act(phrase, remember); if (said) setBad(said); else setPhrase(''); } catch { setBad('That did not work. Encryption needs a secure (https) page.'); }
    setBusy(false);
  };
  return <form onSubmit={e => void send(e)}>
    <label class="field"><span>{label}</span><input type={(show ? 'text' : 'password') as 'password'} autocomplete={isNew ? 'new-password' : 'off'} autocapitalize="off" spellcheck={false} value={phrase} onInput={e => setPhrase(e.currentTarget.value)} /></label>
    <label class="check"><input type="checkbox" checked={show} onChange={e => setShow(e.currentTarget.checked)} /> <span>Show what I type</span></label>
    <label class="check"><input type="checkbox" checked={remember} onChange={e => setRemember(e.currentTarget.checked)} /> <span>Remember on this device</span></label>
    <p class="soft">Remembering keeps a key in this browser, never the phrase itself. {isNew && 'If you lose the passphrase, nobody can open the copy in Drive, but every device keeps its own progress and you can start a new copy.'}</p>
    <p class="msg bad" role="alert">{bad}</p>
    <p class="btnrow"><button type="submit" class="btn main" disabled={wait || busy || !phrase}>{wait ? 'Syncing…' : busy ? 'Working…' : button}</button></p>
  </form>;
}

/** Something is about to go from Drive that could not be opened, or could not be set aside here. */
function DriveAsk({ ask }: { ask: Extract<NonNullable<Status['ask']>, { kind: 'room' | 'shut' }> }) {
  if (ask.kind === 'room') return <div class="preview" role="alert"><h3>No copy can be kept here</h3>
    {ask.doing === 'sync' ? <NoRoom spare={ask.spare} stay={['Keep that progress', () => void leaveInDrive()]} go={['Go on without it', () => void goOnAnyway()]}>This sync would remove <b>{amount(ask.gone)}</b> from Drive, and this browser cannot keep a copy of it. Drive has not been changed yet.</NoRoom>
      : <NoRoom spare={ask.spare} stay={['Leave it in Drive', () => void leaveInDrive()]} go={['Delete it anyway', () => void goOnAnyway()]}>Drive holds <b>{amount(ask.gone)}</b> that this browser cannot keep a copy of, so nothing has been deleted. Bring it back first with Find earlier progress, or save it to a file.</NoRoom>}</div>;
  const { locked, damaged } = ask, n = locked + damaged, are = (k: number) => (n === 1 ? 'It is' : `${k} ${k === 1 ? 'is' : 'are'}`);
  return <div class="preview" role="alert"><h3>{n === 1 ? 'One file can’t be opened' : `${n} files can’t be opened`}</h3>
    <p>{[locked && `${are(locked)} locked with a passphrase this device does not have.`, damaged && `${are(damaged)} damaged, or from a newer version of the app.`].filter(Boolean).join(' ')} Progress that is only in {n === 1 ? 'it' : 'them'} would be lost for good. Nothing has been deleted yet.</p>
    <p class="btnrow stack-btns"><button type="button" class="btn main" onClick={() => void leaveInDrive()}>Leave everything in Drive</button><button type="button" class="btn danger" onClick={() => void goOnAnyway()}>{ask.doing === 'delete' ? 'Delete everything anyway' : 'Delete anyway'}</button></p>
    {locked > 0 && <p class="soft">If you know the passphrase, Find earlier progress can open {locked === 1 ? 'it' : 'them'}.</p>}</div>;
}

type Open = 'lock' | 'disconnect' | 'again' | null;
const Apart = () => <p class="soft">On an iPhone or iPad, the app on your Home Screen and the browser keep separate progress until you have synced both.</p>;

export function SyncSection() {
  const s = useSync(), [wantLock, setWantLock] = useState(false), [open, setOpen] = useState<Open>(null), [later, setLater] = useState(false);
  useEffect(() => { if (s.ask?.kind !== 'erase') setLater(false); }, [s.ask]);
  if (!available) return null;
  const { ask } = s, close = () => setOpen(null), problem = s.problem && <p class="msg bad" role="alert"><Icon name="info" size={20} /> <span>{s.problem.text}</span></p>;
  const note = <><p class="msg" role="status">{s.note && <><Icon name="tick" size={20} /> <span>{s.note}</span></>}</p>{s.problem?.newer && <NewerHelp />}{s.stray && <Stray />}<Came s={s} /></>;
  if (!s.connected) return (
    <section class="sync"><h2>Sync between devices</h2>
      <p>Optional. Keep a copy in your own Google Drive, so your phone, tablet and laptop share the same progress. Signing in is for this and nothing else.</p>
      <ul class="bullets">
        <li>The app can use only its own hidden folder in your Drive. It cannot see your files or contacts.</li>
        <li>It can see the name and email of the account you sign in with, and shows them so you know which one it is. They stay on this device.</li>
        <li>The copy goes straight from this browser to Google. There is no server of ours in between.</li>
        <li>Google can technically read the copy, unless you lock it with a passphrase.</li>
      </ul>
      <label class="check"><input type="checkbox" checked={wantLock} onChange={e => setWantLock(e.currentTarget.checked)} /> <span>Lock the copy with a passphrase</span></label>
      {wantLock && <p class="soft">You will choose it when you come back from Google.</p>}
      {problem}{note}
      <p class="btnrow"><button type="button" class="btn main" disabled={s.busy} onClick={() => connect(wantLock)}><GoogleMark /> Sign in with Google</button></p>
      <Apart />
      <p class="soft">This opens Google’s sign-in page, then brings you back here. <a href="./privacy.html">Privacy</a> and <a href="./terms.html">terms</a>.</p>
    </section>
  );
  return (
    <section class="sync"><h2>Sync between devices</h2>
      {s.account && <p class="person"><b>{s.account.name}</b>{s.account.name !== s.account.email && <span>{s.account.email}</span>}{!s.signedIn && <span class="soft">Signed in here before. Syncing asks Google again.</span>}</p>}
      {!ask && <>
        <p><b>{synced(s)}</b>{s.locked && !s.busy && ', locked with a passphrase'}.</p>
        <p class="soft">{s.signedIn ? 'While you are signed in, finished sessions sync by themselves.' : 'Tap Sync when you start and stop on a device. Google may ask you to confirm.'} Your progress, test date and study settings are shared. An unfinished practice test stays on its own device.</p>
        <Apart />
      </>}
      {problem}{note}
      {ask?.kind === 'passphrase' && <div class="preview"><h3>{ask.another ? 'One more passphrase' : s.lastAt ? 'The passphrase has changed, or is needed again' : 'The copy in Drive is locked'}</h3><p>{ask.another ? 'A change of passphrase was cut short, so Drive holds two files with different ones. Enter the other passphrase and they become one again.' : 'Enter its passphrase to go on. Nothing has been changed in Drive or here.'}</p>
        <PassForm label="Passphrase for the copy in Drive" isNew={false} wait={s.busy} button="Open and sync" act={enterPassphrase} />
        <p><button type="button" class="btn small" onClick={() => setOpen('again')}>I no longer have it</button></p></div>}
      {ask?.kind === 'erase' && <EraseAsk key={`${later}`} ask={ask} onClose={later ? undefined : () => setLater(true)} />}
      {ask?.kind === 'account' && <div class="preview"><h3>Is this the right account?</h3>
        <p>{ask.was && ask.now && ask.was.toLowerCase() !== ask.now.toLowerCase() ? <>This device was syncing with <b>{ask.was}</b>, and you have signed in as <b>{ask.now}</b>.</> : <>{ask.now ? <b>{ask.now}</b> : 'This Google account'} does not hold the copy this device was syncing with.</>} Nothing has been combined or uploaded.</p>
        <p class="btnrow"><button type="button" class="btn main" onClick={otherAccount}>Choose another account</button><button type="button" class="btn" onClick={combineAccounts}>It’s mine, combine them</button></p>
        <p class="soft">Combining adds the progress on this device to that account, and the other way round. It can’t be undone. If this is someone else’s account, sign out.</p>
        <p><button type="button" class="btn small" onClick={disconnect}>Sign out</button></p></div>}
      {(ask?.kind === 'room' || ask?.kind === 'shut') && <DriveAsk ask={ask} />}
      {!ask && s.aside && <div class="preview"><h3>Older copies without a passphrase</h3>
        <p>Drive still holds {plural(s.aside.length, 'older file')} that you replaced earlier. {s.aside.length === 1 ? 'It is' : 'They are'} not locked, so Google can still read {s.aside.length === 1 ? 'it' : 'them'}. Find earlier progress can look inside for as long as you keep {s.aside.length === 1 ? 'it' : 'them'}.</p>
        <p class="btnrow"><button type="button" class="btn main" disabled={s.busy} onClick={keepAside}>{s.aside.length === 1 ? 'Keep it' : 'Keep them'}</button><button type="button" class="btn danger" disabled={s.busy} onClick={() => void deleteAside()}>{s.aside.length === 1 ? 'Delete it' : 'Delete them'}</button></p></div>}
      {ask?.kind === 'choose' && <div class="preview">
        <h3>{ask.found === 'open' ? 'The copy in Drive is not locked' : 'Choose a passphrase for the copy'}</h3>
        <p>{ask.found === 'open' ? 'This device expected it to be locked. Perhaps you turned that off on another device.' : 'There is no copy in Drive yet. Nothing is uploaded until you choose.'}</p>
        {ask.hasKey ? <p class="btnrow"><button type="button" class="btn main" onClick={() => void relock()}>Lock it with the same passphrase</button></p> : <PassForm label="New passphrase" isNew wait={s.busy} button="Lock and sync" act={lockWith} />}
        <p><button type="button" class="btn small" onClick={() => void unlock()}>Go on without a passphrase</button></p></div>}
      {!ask && <p class="btnrow"><button type="button" class="btn main" disabled={s.busy} onClick={syncNow}>{s.busy ? 'Syncing…' : 'Sync now'}</button>{s.problem?.startAgain && <button type="button" class="btn" disabled={s.busy} onClick={() => setOpen('again')}>Replace the copy in Drive</button>}{s.problem?.repair && <button type="button" class="btn" disabled={s.busy} onClick={() => void repair()}>Repair the copy</button>}</p>}
      {!ask && <p class="btnrow">
        <button type="button" class="btn small" disabled={s.busy} onClick={() => setOpen('lock')}>{s.locked ? 'Passphrase' : 'Add a passphrase'}</button>
        <button type="button" class="btn small" disabled={s.busy} onClick={() => setOpen('disconnect')}>Sign out</button></p>}
      {open === 'lock' && <Dialog title={s.locked ? 'Change the passphrase' : 'Lock the copy in Drive'} onClose={close}>
        {!s.signedIn ? <><p>Sync first, so that this device has the latest copy. Then come back here.</p><p class="btnrow"><button type="button" class="btn" onClick={close}>Not now</button><button type="button" class="btn main" onClick={() => { close(); syncNow(); }}>Sync now</button></p></> : <>
          <p>Your other devices will ask for the {s.locked ? 'new ' : ''}passphrase the next time they sync.</p>
          <PassForm label="New passphrase" isNew wait={s.busy} button={s.locked ? 'Change it' : 'Lock the copy'} act={async (p, r) => { const said = await lockWith(p, r); if (!said) close(); return said; }} />
          {s.locked && <p><button type="button" class="btn small" disabled={s.busy} onClick={() => { close(); void unlock(); }}>Turn the passphrase off</button></p>}
          <p><button type="button" class="btn small" onClick={close}>Cancel</button></p></>}
      </Dialog>}
      {open === 'disconnect' && <Dialog title="Sign out on this device?" onClose={close}>
        <p>Your progress stays here, and so does the copy in Drive for your other devices. Your name and email are forgotten.</p>
        <p class="btnrow"><button type="button" class="btn main" onClick={() => { close(); disconnect(); }}>Sign out</button></p>
        <p>Or delete the copy, with its earlier versions, and end the app’s access to your Google account, which stops syncing on every device until you sign in again. Progress on each device stays. Anything that is only in Drive is kept on this device first. If that is not possible, you are asked.</p>
        <p class="btnrow"><button type="button" class="btn danger" onClick={() => { close(); void deleteCopy(); }}>Delete the copy and end access</button></p>
        <p class="btnrow"><button type="button" class="btn" onClick={close}>Stay signed in</button></p>
        <p class="soft">You can check or end access at any time in <a href={PERMISSIONS} target="_blank" rel="noopener noreferrer">your Google account</a>.</p>
      </Dialog>}
      {open === 'again' && <Dialog title="Replace the copy in Drive?" onClose={close}>
        <p>This makes a new copy in Drive from this device. The old one is set aside in the same hidden folder, where Find earlier progress can still open it if that becomes possible. Your other devices keep their progress and add it when they next sync.</p>
        <p class="btnrow"><button type="button" class="btn main" onClick={close}>Leave it</button><button type="button" class="btn danger" disabled={s.busy} onClick={() => { close(); void startAgain(); }}>{s.busy ? 'Syncing…' : 'Replace it'}</button></p>
      </Dialog>}
    </section>
  );
}

/** One quiet line on Today, and only for someone who has connected. */
export function SyncLine() {
  const s = useSync();
  if (!s.connected) return null;
  const stuck = !s.busy && (s.ask || s.problem);
  return <div class="syncline" role="status"><span>{stuck ? <>Sync needs a hand. <a href="#/settings">See Settings</a></> : synced(s)}</span>{!stuck && <button type="button" class="btn small" disabled={s.busy} onClick={syncNow}>Sync</button>}</div>;
}
