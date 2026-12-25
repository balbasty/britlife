import { useState } from 'preact/hooks';
import { openFile, type Opened } from '../lib/backup';
import { MAX_FILE, StateError, changeSettings, combineWith, dayKey, erase, isBlank, replaceWith, summarise, type Settings as Prefs, type State } from '../lib/state';
import { saveCopy } from '../lib/save';
import { store, useStore } from '../lib/store';
import { available, broughtBack, deleteCopy, forgetPerson, goWithout, nudge, useSync } from '../lib/sync';
import { built, useUpdates } from '../lib/update';
import { DropCopies, Earlier } from './Earlier';
import { OfflineSection } from './Offline';
import { SyncSection } from './Sync';
import { Legal } from '../ui/Account';
import { InstallSection } from '../ui/Install';
import { NoRoom } from '../ui/NoRoom';
import { Dialog, Icon, Title, plural } from '../ui/bits';

const date = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
function Pick<T extends string | number>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return <div class="setting"><span id={`l-${label}`}>{label}</span><div class="seg" role="group" aria-labelledby={`l-${label}`}>{options.map(([v, name]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{name}</button>)}</div></div>;
}

export function Settings() {
  const s = useStore(), p = s.settings;
  const set = (change: Partial<Prefs>) => store.update(x => changeSettings(x, change));
  return (
    <div class="settings">
      <Title>Settings</Title>
      <div class="split">
        <div>
          <section><h2>Studying</h2>
            <label class="setting"><span>Test date</span><input type="date" value={p.testDate ?? ''} min={dayKey()} onChange={e => { const v = e.currentTarget.value; set({ testDate: /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null }); }} /></label>
            <p class="undersetting"><a class="textlink" href="#/test-day">{p.testDate ? 'What to expect on the day' : 'Where to book, and what to expect'}</a></p>
            <Pick label="Questions a day" value={p.goal} options={[[10, '10'], [20, '20'], [40, '40']]} onChange={goal => set({ goal })} />
            <Pick label="Session length" value={p.session} options={[[5, '5'], [10, '10'], [20, '20']]} onChange={session => set({ session })} />
            <Pick label="Order of answers" value={p.shuffle ? 1 : 0} options={[[1, 'Shuffled'], [0, 'Fixed']]} onChange={v => set({ shuffle: v === 1 })} />
          </section>
          <section><h2>Look</h2>
            <Pick label="Colours" value={p.theme} options={[['system', 'Device'], ['light', 'Light'], ['dark', 'Dark']]} onChange={theme => set({ theme })} />
            <Pick label="Text size" value={p.text} options={[['normal', 'Normal'], ['large', 'Large'], ['larger', 'Larger']]} onChange={text => set({ text })} />
            <Pick label="Movement" value={p.motion} options={[['system', 'Device'], ['reduced', 'Reduced']]} onChange={motion => set({ motion })} />
          </section>
          <InstallSection />
          <OfflineSection />
          <VersionRow />
          <p><a href="#/how">How this works, and the research behind it</a></p>
          <Legal />
        </div>
        <Data s={s} />
      </div>
    </div>
  );
}

/** Updating is automatic. This is for anyone who would like to be sure. */
function VersionRow() {
  const u = useUpdates(), at = built(), { ready, check, asked, wanted } = u?.status ?? { ready: null, check: 'unknown', asked: false, wanted: false }, busy = check === 'checking' || check === 'loading';
  const saved = store.status === 'ok' || store.status === 'newer';
  const says = ready && !saved ? 'New version ready. Your progress is not being saved here, so save a copy first' : ready ? 'New version ready' : check === 'loading' ? 'Getting a new version…' : check === 'checking' && asked ? 'Checking…' : check === 'failed' && asked ? 'Could not check. Try again when you are online' : check === 'current' ? 'Up to date' : u ? '' : 'Reload the page to get the newest version';
  return <section class="version"><h2>App version</h2><div class="setting"><span class="grow"><span>{at ? date(at) : 'In development'}</span><small role="status">{says}</small></span>
    {u && (ready ? <button type="button" class="btn main" disabled={wanted || !saved} onClick={() => u.now()}>{wanted ? 'Updating…' : 'Update'}</button> : <button type="button" class="btn" disabled={busy && asked} onClick={() => void u.look(true)}>Check for updates</button>)}</div>
    <p class="soft">Updates arrive by themselves. Your progress stays.</p></section>;
}

function Data({ s }: { s: State }) {
  const [pass, setPass] = useState(''), [lock, setLock] = useState(false), [busy, setBusy] = useState(false), [msg, setMsg] = useState<{ bad?: boolean; text: string } | null>(null);
  const [opened, setOpened] = useState<Opened | null>(null), [found, setFound] = useState<State | null>(null), [ask, setAsk] = useState(false), [key, setKey] = useState(''), sync = useSync(), [alsoDrive, setAlsoDrive] = useState(false), [erased, setErased] = useState<'kept' | 'gone' | null>(null), [bare, setBare] = useState<'erase' | 'load' | null>(null); // bare: no copy can be kept first
  const mine = summarise(s), empty = !mine.facts && !mine.mocks;
  const save = async () => {
    if (lock && pass.length < 10) return setMsg({ bad: true, text: 'Use at least 10 characters. A few unrelated words work well.' });
    setBusy(true);
    try {
      await saveCopy(lock ? pass : undefined);
      setPass(''); setMsg({ text: 'Copy saved to your downloads.' });
    } catch { setMsg({ bad: true, text: 'The copy could not be made. Encryption needs a secure (https) page.' }); }
    setBusy(false);
  };
  const fail = (e: unknown) => setMsg({ bad: true, text: e instanceof StateError ? e.message : 'That file could not be read.' });
  const choose = async (input: HTMLInputElement) => {
    const file = input.files?.[0];
    input.value = '';
    setFound(null); setOpened(null); setMsg(null); setBare(null);
    if (!file) return;
    try {
      if (file.size > MAX_FILE) throw new StateError('That file is too large to be a progress file.');
      const o = openFile(await file.text());
      setOpened(o);
      if (!o.locked) setFound(o.state);
    } catch (e) { fail(e); }
  };
  const unlock = async () => {
    if (!opened?.locked) return;
    setBusy(true); setMsg(null);
    try { setFound(await opened.unlock(key)); setKey(''); } catch (e) { fail(e); }
    setBusy(false);
  };
  /** Whether to go on: only with a copy kept here, or without one if the person says so. */
  const ready = (why: 'erase' | 'load', anyway: boolean) => {
    if (anyway) goWithout([store.state]); else if (!store.setAside(why === 'load' ? 'file' : why)) { setBare(why); return false; }
    setBare(null);
    return true;
  };
  const wipe = (anyway = false) => {
    if (!ready('erase', anyway)) return;
    setErased(store.update(erase, 'erase') && !anyway ? 'kept' : 'gone'); setAsk(false); setMsg(null);
    if (alsoDrive) void deleteCopy(); else nudge();
    forgetPerson();
  };
  const load = (merge: boolean, anyway = false) => {
    const f = found!;
    if (!merge && !ready('load', anyway)) return;
    try { store.update(x => (merge ? combineWith(x, f) : replaceWith(x, f)), 'file'); } catch (e) { return fail(e); }
    if (merge || empty) broughtBack(); // this is the person's latest word, so an earlier erase elsewhere does not undo it
    nudge();
    setFound(null); setOpened(null); setMsg({ text: merge ? 'The two histories are now combined.' : 'Your progress has been replaced with the copy.' });
  };
  const got = found && summarise(found);
  return (
    <div class="data">
      <SyncSection />
      <Earlier />
      <section><h2>Keep a copy of your progress</h2>
        <p>{sync.connected ? 'Your progress is stored in this browser and in your Google Drive. A file of your own is a spare in case something goes wrong with either.' : `Your progress is stored only in this browser${available ? ' unless you turn on sync' : ' and is never sent anywhere'}. Clearing browser data erases it, so save a copy now and then, or use one to move to another device.`}</p>
        <p class="soft">{s.backupAt ? `Last copy: ${date(s.backupAt)}.` : 'No copy saved yet.'}</p>
        <label class="check"><input type="checkbox" checked={lock} onChange={e => setLock(e.currentTarget.checked)} /> <span>Lock the file with a passphrase</span></label>
        {lock && <form onSubmit={e => { e.preventDefault(); void save(); }}><label class="field"><span>Passphrase</span><input type="password" autocomplete="new-password" value={pass} onInput={e => setPass(e.currentTarget.value)} /></label><p class="soft">Write it down somewhere safe. It is not stored, so a file with a lost passphrase cannot be opened by anyone.</p></form>}
        <p class="btnrow"><button type="button" class="btn main" disabled={busy} onClick={() => void save()}>{busy ? 'Working…' : 'Save a copy'}</button></p>
      </section>
      <section><h2>Load a copy</h2>
        <label class="btn filebtn"><input type="file" accept=".json,application/json" onChange={e => void choose(e.currentTarget)} /> Choose a file</label>
        {opened?.locked && !found && <form onSubmit={e => { e.preventDefault(); void unlock(); }}><label class="field"><span>Passphrase for this file</span><input type="password" autocomplete="off" value={key} onInput={e => setKey(e.currentTarget.value)} /></label><button type="submit" class="btn main" disabled={busy || !key}>{busy ? 'Opening…' : 'Open'}</button></form>}
        {found && got && <div class="preview"><h3>In this file</h3><ul class="bullets"><li>{plural(got.facts, 'fact')} in review</li><li>{plural(got.answers, 'answer')} given</li><li>{plural(got.mocks, 'practice test')}</li><li>Last used {date(got.updatedAt)}</li></ul>
          {!empty && <p>On this device you have {plural(mine.facts, 'fact')} and {plural(mine.mocks, 'practice test')}. Combining keeps the most recent record of each. Replacing sets aside what is here{sync.connected && ', and your other devices ask before they follow'}.</p>}
          {bare === 'load' ? <NoRoom stay={['Keep mine', () => setBare(null)]} go={['Replace without a copy', () => load(false, true)]}>This browser cannot keep a copy of your progress, so you could not bring it back later. Nothing has been replaced yet.</NoRoom> : <p class="btnrow"><button type="button" class="btn" onClick={() => load(false)}>{empty ? 'Load it' : 'Replace mine'}</button>{!empty && <button type="button" class="btn main" onClick={() => load(true)}>Combine</button>}</p>}</div>}
        <p class={`msg ${msg?.bad ? 'bad' : ''}`} role="status">{msg && <><Icon name={msg.bad ? 'info' : 'tick'} size={20} /> {msg.text}</>}</p>
      </section>
      <section><h2>Start over</h2><button type="button" class="btn" onClick={() => { setAlsoDrive(false); setBare(null); setAsk(true); }}>Erase my progress</button>
        <div role="status" class="stacked">{erased && isBlank(s) && <p>{erased === 'kept' ? 'Erased. You can bring it back under Earlier progress, from a copy kept on this device.' : 'Erased.'}</p>}</div>
        {erased === 'kept' && isBlank(s) && <p><DropCopies onDone={() => setErased('gone')} /></p>}</section>
      {ask && bare === 'erase' && <Dialog key="bare" title="No copy can be kept here" onClose={() => setAsk(false)}>
        <NoRoom stay={['Keep my progress', () => setAsk(false)]} go={['Erase without a copy', () => wipe(true)]}>This browser cannot keep a copy of your progress, so you could not bring it back on this device. Nothing has been erased yet.</NoRoom></Dialog>}
      {ask && bare !== 'erase' && <Dialog title="Erase your progress?" onClose={() => setAsk(false)}><p>This removes {plural(mine.facts, 'fact')} in review and {plural(mine.mocks, 'practice test')}. Your settings stay. A copy is kept on this device, so you can bring it back until you delete that too.</p>
        {sync.connected && <>{sync.lastAt && <p>The next sync clears the copy in Drive too, but Drive keeps earlier versions for about 30 days. Deleting the copy removes those as well. Each of your other devices asks before it erases anything there.</p>}
          <label class="check"><input type="checkbox" checked={alsoDrive} onChange={e => setAlsoDrive(e.currentTarget.checked)} /> <span>Also delete the copy in Google Drive now and stop syncing</span></label></>}
        <p class="btnrow"><button type="button" class="btn main" onClick={() => setAsk(false)}>Keep it</button><button type="button" class="btn danger" onClick={() => wipe()}>Erase</button></p></Dialog>}
    </div>
  );
}
