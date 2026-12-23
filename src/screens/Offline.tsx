import { download, useOffline, type Why } from '../lib/offline';
import { Bar, Icon } from '../ui/bits';

const WHY: Partial<Record<Why, string>> = {
  failed: 'The pictures could not be downloaded. Check your connection, then try again.',
  full: 'There is not enough room on this device for all the pictures. Free some space, then try again.',
  stale: 'The app was being updated at the time. Reload the page, then try again.',
};

/** Whether everything is on this device, as counted by the service worker rather than remembered. */
export function OfflineSection() {
  const s = useOffline(), why = 'why' in s && s.why ? WHY[s.why] : undefined;
  return (
    <section class="offline"><h2>Offline</h2>
      {s.state === 'none' ? <p>This browser is not letting the app store itself, so it needs a connection.</p>
        : s.state === 'starting' ? <p>Getting ready to work without a connection…</p>
        : s.state === 'done' ? <><p class="msg"><Icon name="tick" size={20} /> <b>Everything is stored on this device</b></p><p class="soft">Lessons, questions, maps and all {s.total} pictures work without a connection.</p></>
        : s.state === 'busy' ? <><p>Storing pictures, {s.have} of {s.total}</p><Bar value={s.have / s.total} label={`${s.have} of ${s.total} pictures stored`} /><p class="soft">You can carry on in the meantime.</p></>
        : <><p>Lessons, questions and maps already work without a connection. {s.have ? `So do ${s.have} of the ${s.total} pictures.` : 'The pictures are not stored yet.'}</p>
          <p class="btnrow"><button type="button" class="btn main" onClick={download}>Download everything</button><span class="soft">Up to 1 MB</span></p></>}
      <p class="msg bad" role="status">{why && <><Icon name="info" size={20} /> <span>{why}</span></>}</p>
    </section>
  );
}
