import { Fragment, type ComponentChildren } from 'preact';
import { useLayoutEffect, useState } from 'preact/hooks';
import { RESCUE_KEY, store } from '../lib/store';
import { useUpdates } from '../lib/update';
import { AccountButton, AccountPanel, SignInNotice } from './Account';
import { Icon, type IconName } from './bits';

export const NAV: { path: string; name: string; icon: IconName; also?: string[]; extra?: boolean }[] = [
  { path: 'today', name: 'Today', icon: 'today' }, { path: 'learn', name: 'Learn', icon: 'learn', also: ['topic'] }, { path: 'practise', name: 'Practise', icon: 'practise', also: ['mix-ups'] },
  { path: 'explore', name: 'Explore', icon: 'explore' }, { path: 'progress', name: 'Progress', icon: 'progress', also: ['result'] },
  { path: 'mock', name: 'Practice test', icon: 'mock', also: ['test-day'], extra: true }, { path: 'settings', name: 'Settings', icon: 'settings', also: ['how'], extra: true },
];

/** Navigation around an ordinary page: tabs at the bottom on phones, a rail on tablets, a labelled sidebar on laptops. */
export function Frame({ page, children }: { page: string; children: ComponentChildren }) {
  const [panel, setPanel] = useState(false), open = () => setPanel(true);
  return (
    <div class="frame">
      <nav class="nav" aria-label="Main">
        <a class="brand" href="#/today"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" class="b-sky" /><circle cx="14" cy="14" r="5" class="b-sun" /><path class="b-far" d="M1.500 24c7-7 13-7 19-2s12 3 18.200-2A19 19 0 0 1 2 26Z" /><path class="b-near" d="M3 28c9-5 22-4 34 1A19 19 0 0 1 3 28Z" /></svg><span>Life in the UK<small>study companion</small></span></a>
        <ul>{NAV.map(n => <Fragment key={n.path}>{n.path === 'settings' && <li class="extra account"><AccountButton onOpen={open} /></li>}<li class={`${n.extra ? 'extra' : ''} nav-${n.path}`}><a href={`#/${n.path}`} aria-current={page === n.path || n.also?.includes(page) ? 'page' : undefined}><Icon name={n.icon} /><span>{n.name}</span></a></li></Fragment>)}</ul>
      </nav>
      <div class="gear"><AccountButton small onOpen={open} /><a class="iconbtn" href="#/settings" aria-label="Settings" aria-current={page === 'settings' ? 'page' : undefined}><Icon name="settings" /></a></div>
      <main id="main"><SaveNotice /><UpdateNotice page={page} /><SignInNotice page={page} /><div class="page">{children}</div></main>
      {panel && <AccountPanel onClose={() => setPanel(false)} />}
    </div>
  );
}

function SaveNotice() {
  const text = store.status === 'newer' ? 'A newer version of the app saved your progress. Reload the page to catch up; nothing you do here is being saved.'
    : store.status === 'full' ? 'This browser has run out of storage, so new progress is not being saved. Save a copy from Settings before you close the page.'
    : store.status === 'unavailable' ? 'This browser is not letting the app save, perhaps because of private browsing. Progress lasts until you close the page.'
    : store.rescued ? 'Your saved progress could not be read, so you are starting fresh. The unreadable data has been kept in this browser under ' + RESCUE_KEY + '. If you have a copy, load it from Settings.' : null;
  return text && <p class="strip-note" role="alert"><Icon name="info" size={20} /> <span class="grow">{text}{store.status === 'newer' && <> <button type="button" class="btn small" onClick={() => location.reload()}>Reload</button></>}</span></p>;
}
/** Decided as a page opens, so that nothing moves under a finger. Most of the time the app updates unseen and this never shows. */
function UpdateNotice({ page }: { page: string }) {
  const u = useUpdates(), [show, setShow] = useState(false);
  useLayoutEffect(() => { setShow(page !== 'settings' && !!u?.offer()); }, []);
  return u && show && <div class="strip-note update" role="status"><p class="grow"><b>New version ready</b></p><button type="button" class="btn small" disabled={u.status.wanted} onClick={() => u.now()}>{u.status.wanted ? 'Updating…' : 'Update'}</button><button type="button" class="iconbtn" aria-label="Not now" onClick={() => { u.close(); setShow(false); }}><Icon name="close" size={20} /></button></div>;
}
