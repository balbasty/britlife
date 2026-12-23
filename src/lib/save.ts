import { exportState } from './backup';
import { dayKey } from './state';
import { store } from './store';

/** Saves progress to a file on this device, locked when a passphrase is given. */
export async function saveCopy(pass?: string): Promise<void> {
  const text = await exportState(store.state, pass), url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `life-in-the-uk-progress-${dayKey()}${pass ? '-locked' : ''}.json` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  store.update(x => ({ ...x, backupAt: Date.now() }));
}
