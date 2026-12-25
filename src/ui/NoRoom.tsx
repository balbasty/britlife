import type { ComponentChildren } from 'preact';
import { useState } from 'preact/hooks';
import { saveCopy } from '../lib/save';
import type { State } from '../lib/state';

/** For a step that would normally leave a way back, when this device cannot keep one. Nothing has happened yet. */
export function NoRoom({ children, stay, go, spare }: { children: ComponentChildren; stay: [string, () => void]; go: [string, () => void]; spare?: State[] }) {
  const [said, setSaid] = useState('');
  const save = () => { saveCopy(undefined, spare).then(() => setSaid('Check that the file is in your downloads, then go on.'), () => setSaid('That did not work, so no file was saved.')); };
  return <><p>{children}</p>
    <p class="btnrow stack-btns"><button type="button" class="btn main" onClick={stay[1]}>{stay[0]}</button><button type="button" class="btn" onClick={save}>Save a copy to a file</button><button type="button" class="btn danger" onClick={go[1]}>{go[0]}</button></p>
    <p role="status">{said}</p></>;
}
