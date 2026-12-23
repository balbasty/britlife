import { useState } from 'preact/hooks';
import { PERMISSIONS, available, connect, deleteCopy, disconnect, enterPassphrase, lockWith, relock, repair, startAgain, syncNow, unlock, useSync, type Status } from '../lib/sync';
import { Dialog, Icon } from '../ui/bits';

const when = (t: number) => {
  const d = new Date(t), time = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  return Date.now() - t < 90e3 ? 'just now' : d.toDateString() === new Date().toDateString() ? `today at ${time}` : `on ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })} at ${time}`;
};
const synced = (s: Status) => (s.busy ? 'Syncing…' : s.lastAt ? `Last synced ${when(s.lastAt)}` : 'Not synced yet');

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

type Open = 'lock' | 'disconnect' | 'again' | null;
export function SyncSection() {
  const s = useSync(), [wantLock, setWantLock] = useState(false), [open, setOpen] = useState<Open>(null);
  if (!available) return null;
  const { ask } = s, close = () => setOpen(null), problem = s.problem && <p class="msg bad" role="alert"><Icon name="info" size={20} /> <span>{s.problem.text}</span></p>;
  const note = <p class="msg" role="status">{s.note && <><Icon name="tick" size={20} /> <span>{s.note}</span></>}</p>;
  if (!s.connected) return (
    <section class="sync"><h2>Sync between devices</h2>
      <p>Optional. Keep a copy in your own Google Drive, so your phone, tablet and laptop share the same progress.</p>
      <ul class="bullets">
        <li>The app can use only its own hidden folder in your Drive. It cannot see your files, email, name or contacts.</li>
        <li>The copy goes straight from this browser to Google. There is no server of ours in between.</li>
        <li>Google can technically read the copy, unless you lock it with a passphrase.</li>
      </ul>
      <label class="check"><input type="checkbox" checked={wantLock} onChange={e => setWantLock(e.currentTarget.checked)} /> <span>Lock the copy with a passphrase</span></label>
      {wantLock && <p class="soft">You will choose it when you come back from Google.</p>}
      {problem}{note}
      <p class="btnrow"><button type="button" class="btn main" disabled={s.busy} onClick={() => connect(wantLock)}>Connect Google Drive</button></p>
      <p class="soft">This opens Google’s sign-in page, then brings you back here.</p>
    </section>
  );
  return (
    <section class="sync"><h2>Sync between devices</h2>
      {!ask && <>
        <p><b>{synced(s)}</b>{s.locked && !s.busy && ', locked with a passphrase'}.</p>
        <p class="soft">{s.signedIn ? 'While you are signed in, finished sessions sync by themselves.' : 'Tap Sync when you start and stop on a device. Google may ask you to confirm.'} Your progress, test date and study settings are shared. An unfinished practice test stays on its own device.</p>
      </>}
      {problem}{note}
      {ask?.kind === 'passphrase' && <div class="preview"><h3>{ask.another ? 'One more passphrase' : s.lastAt ? 'The passphrase has changed, or is needed again' : 'The copy in Drive is locked'}</h3><p>{ask.another ? 'A change of passphrase was cut short, so Drive holds two files with different ones. Enter the other passphrase and they become one again.' : 'Enter its passphrase to go on. Nothing has been changed in Drive or here.'}</p>
        <PassForm label="Passphrase for the copy in Drive" isNew={false} wait={s.busy} button="Open and sync" act={enterPassphrase} />
        <p><button type="button" class="btn small" onClick={() => setOpen('again')}>I no longer have it</button></p></div>}
      {ask?.kind === 'choose' && <div class="preview">
        <h3>{ask.found === 'open' ? 'The copy in Drive is not locked' : 'Choose a passphrase for the copy'}</h3>
        <p>{ask.found === 'open' ? 'This device expected it to be locked. Perhaps you turned that off on another device.' : 'There is no copy in Drive yet. Nothing is uploaded until you choose.'}</p>
        {ask.hasKey ? <p class="btnrow"><button type="button" class="btn main" onClick={() => void relock()}>Lock it with the same passphrase</button></p> : <PassForm label="New passphrase" isNew wait={s.busy} button="Lock and sync" act={lockWith} />}
        <p><button type="button" class="btn small" onClick={() => void unlock()}>Go on without a passphrase</button></p></div>}
      {!ask && <p class="btnrow"><button type="button" class="btn main" disabled={s.busy} onClick={syncNow}>{s.busy ? 'Syncing…' : 'Sync now'}</button>{s.problem?.startAgain && <button type="button" class="btn" disabled={s.busy} onClick={() => setOpen('again')}>Replace the copy in Drive</button>}{s.problem?.repair && <button type="button" class="btn" disabled={s.busy} onClick={() => void repair()}>Repair the copy</button>}</p>}
      {!ask && <p class="btnrow">
        <button type="button" class="btn small" disabled={s.busy} onClick={() => setOpen('lock')}>{s.locked ? 'Passphrase' : 'Add a passphrase'}</button>
        <button type="button" class="btn small" disabled={s.busy} onClick={() => setOpen('disconnect')}>Disconnect</button></p>}
      {open === 'lock' && <Dialog title={s.locked ? 'Change the passphrase' : 'Lock the copy in Drive'} onClose={close}>
        {!s.signedIn ? <><p>Sync first, so that this device has the latest copy. Then come back here.</p><p class="btnrow"><button type="button" class="btn" onClick={close}>Not now</button><button type="button" class="btn main" onClick={() => { close(); syncNow(); }}>Sync now</button></p></> : <>
          <p>Your other devices will ask for the {s.locked ? 'new ' : ''}passphrase the next time they sync.</p>
          <PassForm label="New passphrase" isNew wait={s.busy} button={s.locked ? 'Change it' : 'Lock the copy'} act={async (p, r) => { const said = await lockWith(p, r); if (!said) close(); return said; }} />
          {s.locked && <p><button type="button" class="btn small" disabled={s.busy} onClick={() => { close(); void unlock(); }}>Turn the passphrase off</button></p>}
          <p><button type="button" class="btn small" onClick={close}>Cancel</button></p></>}
      </Dialog>}
      {open === 'disconnect' && <Dialog title="Stop syncing on this device?" onClose={close}>
        <p>Your progress stays here, and so does the copy in Drive for your other devices.</p>
        <p class="btnrow"><button type="button" class="btn main" onClick={() => { close(); disconnect(); }}>Stop syncing here</button></p>
        <p>Or remove the copy and end the app’s access to your Google account, which stops syncing on every device until you connect it again. Progress on each device stays.</p>
        <p class="btnrow"><button type="button" class="btn danger" onClick={() => { close(); void deleteCopy(); }}>Delete the copy and end access</button></p>
        <p class="btnrow"><button type="button" class="btn" onClick={close}>Keep syncing</button></p>
        <p class="soft">You can check or end access at any time in <a href={PERMISSIONS} target="_blank" rel="noopener noreferrer">your Google account</a>.</p>
      </Dialog>}
      {open === 'again' && <Dialog title="Replace the copy in Drive?" onClose={close}>
        <p>This deletes the copy in Drive and makes a new one from this device. Anything that was only in the old copy is lost. Your other devices keep their progress and add it when they next sync.</p>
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
