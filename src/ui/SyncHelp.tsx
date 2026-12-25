import { useEffect } from 'preact/hooks';
import { here } from '../lib/install';
import { isBlank } from '../lib/state';
import { useStore } from '../lib/store';
import { eraseToo, findInDrive, keepProgress, otherAccount, syncAfterReload, syncNow, useSync, type Status } from '../lib/sync';
import { useUpdates } from '../lib/update';
import { NoRoom } from './NoRoom';
import { Dialog, Icon, amount } from './bits';

/** The copy in Drive needs a newer version of the app. Looks for it at once, then updates and carries on with one tap. */
export function NewerHelp() {
  const u = useUpdates(), check = u?.status.check, ready = !!u?.status.ready;
  useEffect(() => { void u?.look(true); }, []);
  if (u && !ready && (check === 'checking' || check === 'loading')) return <p role="status">Getting the newest version…</p>;
  const go = () => { syncAfterReload(); if (ready) u!.now(); else location.reload(); };
  return <><p>{ready || !u ? 'Update the app, and it will sync again.' : check === 'failed' ? 'The update could not be fetched. Try again when you are online.' : 'The update may take a few minutes to arrive.'}</p>
    <p class="btnrow"><button type="button" class="btn main" disabled={u?.status.wanted} onClick={go}>{u?.status.wanted ? 'Updating…' : ready ? 'Update and sync again' : 'Reload and sync again'}</button></p></>;
}

/** What the first sync brought to a device without progress. Finding nothing is not a success, so it says what to try. */
export function Came({ s }: { s: Status }) {
  if (!s.came) return null;
  const { facts, mocks, answers, email } = s.came;
  if (facts || mocks || answers) return <p class="msg" role="status"><Icon name="tick" size={20} /> <span>{amount(facts || mocks ? { facts, mocks, answers: 0 } : { facts, mocks, answers })} came from your Drive.</span></p>;
  return <div class="strip-note" role="status"><Icon name="info" size={20} /><div class="grow stacked"><p><b>No saved progress was found in {email ?? 'this Google account'}.</b> It may be in another account, or still on another device or in another window that has not synced.</p>
    <p class="btnrow"><button type="button" class="btn small" onClick={otherAccount}>Try another account</button><button type="button" class="btn small" onClick={() => { location.hash = '#/settings'; void findInDrive({ returned: true }); }}>Find earlier progress</button></p></div></div>;
}

export function Stray() {
  const browser = here().ios ? 'Safari' : 'your browser';
  return <div class="strip-note" role="status"><Icon name="info" size={20} /><p class="grow"><b>This window did not ask to sign in, so nothing was synced.</b> It keeps its own progress. Go back to where you started, the app on your Home Screen or {browser}, and sign in there.</p></div>;
}

/** What an open question is about, in a line. */
export const asks = (a: NonNullable<Status['ask']>) => ((a.kind === 'room' || a.kind === 'shut') && a.doing !== 'sync' ? 'Nothing has been deleted from Drive yet. There is a question first. ' : 'One more step before this device can sync. ');

/** Above every page but Settings, which shows all of this in place. On an empty Today it is there until sync has finished. */
export function SyncNotice({ page }: { page: string }) {
  const s = useSync(), empty = isBlank(useStore());
  if (page === 'settings') return null;
  if (s.stray) return <Stray />;
  if (page === 'today' && empty && s.connected && (s.busy || s.ask || s.problem || !s.lastAt)) return (
    <section class="strip-note unfinished" aria-label="Sync is not finished"><Icon name="info" size={20} /><div class="grow stacked" role="status">
      {s.busy ? <p><b>Looking for your progress in your Drive…</b></p> : s.problem?.newer ? <><p><b>Your progress is not loaded yet.</b> {s.problem.text}</p><NewerHelp /></>
        : <><p><b>Sync is not finished, so any saved progress is not here yet.</b> {s.ask ? 'It needs an answer from you.' : s.problem?.text}</p>
          <p class="btnrow">{s.ask || s.problem?.startAgain || s.problem?.repair ? <a class="btn main" href="#/settings">Go on</a> : <button type="button" class="btn main" onClick={syncNow}>{s.problem ? 'Try again' : 'Sync now'}</button>}</p></>}
    </div></section>
  );
  if (s.asked && s.came && !s.busy) return <Came s={s} />;
  if (!s.asked || s.busy || !(s.ask || s.problem)) return null;
  return <p class="strip-note" role="status"><Icon name="info" size={20} /> <span>{s.ask ? asks(s.ask) : `${s.problem!.text} `}{(s.ask || s.connected) && <a href="#/settings">Open Settings</a>}</span></p>;
}

/** An erase is about to take progress away. The choice that keeps it comes first, and so has the focus. */
export function EraseAsk({ ask, onClose }: { ask: Extract<NonNullable<Status['ask']>, { kind: 'erase' }>; onClose?: () => void }) {
  const title = ask.here ? 'Progress was erased on another device' : 'Drive has newer progress than your erase', what = amount(ask.gone);
  if (ask.bare) {
    const no = <NoRoom stay={['Keep my progress', () => void keepProgress()]} go={['Erase without a copy', () => void eraseToo(true)]}>This browser cannot keep a copy of <b>{what}</b>, so you could not bring it back on this device. Nothing has been erased here yet.</NoRoom>;
    return onClose ? <Dialog title="No copy can be kept here" onClose={onClose}>{no}</Dialog> : <div class="preview"><h3>No copy can be kept here</h3>{no}</div>;
  }
  const text = <>
    <p>{ask.here ? <>Syncing would remove it from this device too: <b>{what}</b>.</> : <>You erased your progress on this device, and more was saved in Drive after that: <b>{what}</b>.</>} Nothing has been changed yet.</p>
    <p class="btnrow stack-btns"><button type="button" class="btn main" onClick={() => void keepProgress()}>{ask.here ? 'Keep my progress' : 'Keep that progress'}</button><button type="button" class="btn danger" onClick={() => void eraseToo()}>{ask.here ? 'Erase here too' : 'Erase it in Drive too'}</button></p>
    <p class="soft">Keeping it puts it back on your other devices when they sync. If you erase it, you can still bring it back from Settings on this device.</p>
  </>;
  return onClose ? <Dialog title={title} onClose={onClose}>{text}</Dialog> : <div class="preview"><h3>{title}</h3>{text}</div>;
}
