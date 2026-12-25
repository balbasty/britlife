import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { combineWith, isBlank, lost, progressText, summarise, type State } from '../lib/state';
import { store, useStore, type Why } from '../lib/store';
import { available, broughtBack, findInDrive, openEarlier, syncNow, useSync } from '../lib/sync';
import { fullest, type Search, type Seen } from '../lib/sync/earlier';
import { built } from '../lib/update';
import { Dialog, Icon, amount, plural } from '../ui/bits';

const moment = (t: number) => { const d = new Date(t); return `${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', ...(d.getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }) })}, ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`; };
const WHY: Record<Why, string> = {
  change: 'before a change', erase: 'before you erased', sync: 'before a sync', elsewhere: 'before an erase from another device', file: 'before you loaded a file',
  restore: 'before you brought progress back', drive: 'from the copy in Drive', rescue: 'could not be read at the time',
};
interface Item { key: string; at: number; from: string; state: State }
const FEW = 5;

/** Deletes for good what was set aside on this device. */
export function DropCopies({ small, onDone }: { small?: boolean; onDone?: () => void }) {
  const [ask, setAsk] = useState(false);
  return <><button type="button" class={`btn ${small ? 'small' : ''}`} onClick={() => setAsk(true)}>Delete these copies too</button>
    {ask && <Dialog title="Delete the copies kept on this device?" onClose={() => setAsk(false)}><p>After this, progress you erased here can’t be brought back from this device. Your current progress stays.</p>
      <p class="btnrow"><button type="button" class="btn main" onClick={() => setAsk(false)}>Keep them</button><button type="button" class="btn danger" onClick={() => { setAsk(false); store.dropCopies(); onDone?.(); }}>Delete them</button></p></Dialog>}</>;
}

export function Earlier() {
  const s = useStore(), sync = useSync(), { find } = sync, search = find?.search, at = useRef<HTMLElement>(null);
  const [chosen, setChosen] = useState<Item | null>(null), [all, setAll] = useState(false), [said, setSaid] = useState<{ bad?: boolean; text: string } | null>(null);
  const kept = useMemo(() => store.copies(), [s]);
  const items = useMemo(() => {
    const seen = new Set<string>(), once = (x: State) => { const t = progressText(x); return !seen.has(t) && !!seen.add(t); };
    return [...kept.map((k): Item => ({ key: k.slot, at: k.at, from: `Kept on this device, ${WHY[k.why]}`, state: k.state })), ...(search?.versions ?? []).map((v): Item => ({ key: v.id, at: v.at, from: 'From your Drive', state: v.state }))]
      .filter(i => once(i.state)).sort((a, b) => b.at - a.at);
  }, [kept, search]);
  const best = fullest(items), list = best ? [best, ...items.filter(i => i !== best)] : [], shown = all ? list : list.slice(0, FEW);
  useEffect(() => { if (find?.returned) at.current?.scrollIntoView({ block: 'start' }); }, [find?.returned]);

  const bring = (i: Item) => {
    setChosen(null);
    let safe = false;
    try { safe = store.update(x => combineWith(x, i.state), 'restore'); } catch { return setSaid({ bad: true, text: 'That did not work, so nothing was changed.' }); }
    if (store.refused) return setSaid({ bad: true, text: 'That did not work, so nothing was changed.' });
    if (store.status !== 'ok') return setSaid({ bad: true, text: 'It is here now, but this browser could not save it. Save a copy to a file before you close the page.' });
    broughtBack();
    const now = summarise(store.state);
    setSaid({ text: `Your progress is back: ${amount(now)}.${safe ? '' : ' There was no room to keep a copy of how it was before.'}` });
  };
  return (
    <section class="earlier" ref={at}><h2>Earlier progress</h2>
      <p>If progress has gone missing, look for it here. Looking changes nothing.{available && ' Google Drive keeps earlier versions of your copy for about 30 days.'}</p>
      {available && <p class="btnrow"><button type="button" class="btn" disabled={find?.busy} onClick={() => { setSaid(null); void findInDrive(); }}>{find?.busy ? 'Looking…' : 'Find earlier progress'}</button>
        {(search || find?.problem) && !find?.busy && <button type="button" class="btn small" onClick={() => void findInDrive({ choose: true })}>Try another Google account</button>}</p>}
      {available && !find?.busy && !sync.signedIn && <p class="soft">Google will ask you to sign in. This only looks, does not start a sync, and signs out again when it is done.</p>}
      <div role="status" class="stacked">
        {find?.busy && <p>{find.total ? `Reading ${find.done} of ${plural(find.total, 'version')}…` : 'Asking Google Drive…'}</p>}
        {search && !find?.busy && <p>{search.versions.length ? `Found in ${find?.account ?? 'your Drive'}: ${plural(search.versions.length, 'different version')}.` : search.locked.length ? 'What was found is locked.' : `No earlier progress was found in ${find?.account ?? 'this Google account'}.`}
          {search.skipped > 0 && ` ${search.skipped} could not be read.`}{search.left > 0 && ` ${search.left} older ones were not looked at.`}</p>}
      </div>
      {find?.problem && <p class="msg bad" role="alert"><Icon name="info" size={20} /> <span>{find.problem}</span></p>}
      {search && !find?.busy && <Report search={search} account={find?.account ?? null} open={!search.versions.length} />}
      {!!search?.locked.length && <Unlock n={search.locked.length} />}
      {list.length > 0 && <ul class="versions">{shown.map(i => {
        const { facts, answers, mocks } = summarise(i.state), here = !lost(i.state, s);
        return <li key={i.key}><div class="grow"><b>{moment(i.at)}{i === best && list.length > 1 && <span class="tag">Fullest</span>}</b><span>{plural(facts, 'fact')}, {plural(answers, 'answer')}, {plural(mocks, 'practice test')}</span><small>{i.from}</small></div>
          {here ? <small>Already here</small> : <button type="button" class="btn small" aria-label={`Bring back ${moment(i.at)}`} onClick={() => setChosen(i)}>Bring back</button>}</li>;
      })}</ul>}
      {list.length > shown.length && <p><button type="button" class="btn small" onClick={() => setAll(true)}>Show all {list.length}</button></p>}
      {said && <p class={`msg ${said.bad ? 'bad' : ''}`} role="status"><Icon name={said.bad ? 'info' : 'tick'} size={20} /> <span>{said.text}{!said.bad && available && (sync.connected ? ' Now sync, so that Drive and your other devices have it too.' : ' To keep a copy in your Drive, sign in under Sync between devices.')}</span></p>}
      {said && !said.bad && sync.connected && <p><button type="button" class="btn main" disabled={sync.busy} onClick={syncNow}>{sync.busy ? 'Syncing…' : 'Sync now'}</button></p>}
      {kept.length > 0 && <p><DropCopies small /></p>}
      {chosen && <Dialog title="Bring this progress back?" onClose={() => setChosen(null)}>
        <p>{moment(chosen.at)}: <b>{amount(summarise(chosen.state))}</b>.</p>
        <p>{isBlank(s) ? 'It will be loaded on this device.' : 'It is combined with what is on this device. Nothing here is removed.'}</p>
        <p class="btnrow"><button type="button" class="btn main" onClick={() => bring(chosen)}>Bring it back</button><button type="button" class="btn" onClick={() => setChosen(null)}>Cancel</button></p></Dialog>}
    </section>
  );
}

const SAYS: Record<Seen['is'], string> = { open: '', locked: 'locked with a passphrase', unreadable: 'could not be read', newer: 'from a newer version of the app', unread: 'not read' };
/** Everything there was to see, in words that can be read out or passed on. No file names, labels, keys or email. */
function report(search: Search): string[] {
  const at = built();
  return [
    `Files in Drive: ${search.files}`, `Versions looked at: ${search.seen.length}${search.left ? `, and ${search.left} older ones not` : ''}`,
    ...(search.noHistory ? [`Earlier versions could not be listed for ${plural(search.noHistory, 'file')}`] : []),
    ...search.seen.map(v => `${moment(v.at)}: ${[search.files > 1 && `file ${v.file}`, v.current && 'current copy', `${(v.size / 1000).toFixed(1)} KB`, SAYS[v.is], v.holds && `${plural(v.holds.facts, 'fact')}, ${plural(v.holds.answers, 'answer')}, ${plural(v.holds.mocks, 'practice test')}`, v.erased && `erased on ${moment(v.erased)}`].filter(Boolean).join(', ')}`),
    `App version: ${at ? moment(at) : 'in development'}`,
  ];
}
function Report({ search, account, open }: { search: Search; account: string | null; open: boolean }) {
  const [copied, setCopied] = useState(''), lines = report(search);
  const copy = () => { navigator.clipboard?.writeText(lines.join('\n')).then(() => setCopied('Copied, without your email.'), () => setCopied('That did not work. Take a screenshot instead.')) ?? setCopied('Take a screenshot instead.'); };
  return <details class="report" open={open}><summary>What is in Drive, in detail</summary><ul><li>Google account: {account ?? 'not known'}</li>{lines.map((l, i) => <li key={i}>{l}</li>)}</ul>
    <p class="btnrow"><button type="button" class="btn small" onClick={copy}>Copy this list</button><span role="status">{copied}</span></p></details>;
}

function Unlock({ n }: { n: number }) {
  const [phrase, setPhrase] = useState(''), [busy, setBusy] = useState(false), [bad, setBad] = useState('');
  const send = async (e: Event) => {
    e.preventDefault();
    if (busy || !phrase) return;
    setBusy(true); setBad('');
    try { const said = await openEarlier(phrase); if (said) setBad(said); else setPhrase(''); } catch { setBad('That did not work. Opening locked copies needs a secure (https) page.'); }
    setBusy(false);
  };
  return <form class="preview" onSubmit={e => void send(e)}><p>{plural(n, 'version')} {n === 1 ? 'is' : 'are'} locked. If you changed the passphrase, older ones need the one from that time.</p>
    <label class="field"><span>Passphrase for earlier progress</span><input type="password" autocomplete="off" value={phrase} onInput={e => setPhrase(e.currentTarget.value)} /></label>
    <p class="msg bad" role="alert">{bad}</p>
    <button type="submit" class="btn main" disabled={busy || !phrase}>{busy ? 'Opening…' : 'Open them'}</button></form>;
}
