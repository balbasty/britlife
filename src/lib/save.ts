import { exportState } from './backup';
import { combineWith, dayKey, type State } from './state';
import { store } from './store';

/** Saves progress to a file on this device, locked when a passphrase is given. `also` adds what is only in Drive. */
export async function saveCopy(pass?: string, also: State[] = []): Promise<void> {
  const text = await exportState(also.reduce(combineWith, store.state), pass), url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `life-in-the-uk-progress-${dayKey()}${pass ? '-locked' : ''}.json` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  store.update(x => ({ ...x, backupAt: Date.now() }));
}
